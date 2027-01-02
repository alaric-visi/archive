/** Checks that the API functions refuse bad input and only ever send keys to the service they belong to. */
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import http from 'node:http';
import type { AddressInfo } from 'node:net';
import { gzipSync } from 'node:zlib';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import airQuality from '../functions/air-quality-proxy.mts';
import crux from '../functions/crux-proxy.mts';
import currency from '../functions/currency.mts';
import geoDb from '../functions/geo-db.mts';
import gutenberg from '../functions/gutenberg.mts';
import host from '../functions/host-proxy.mts';
import logoDev from '../functions/logo-dev-proxy.mts';
import weather from '../functions/weather-proxy.mts';
import horoscope from '../functions/horoscope.mts';
import { fetchPage } from '../lib/page-proxy';

const KEY = 'test-key';
const fetchStub = vi.fn<(url: URL, init?: RequestInit) => Promise<Response>>();

const get = (path: string, headers: Record<string, string> = {}) =>
  new Request(`https://archive.test${path}`, { headers });
const upstreamUrl = () => new URL(fetchStub.mock.calls[0][0]);

beforeEach(() => {
  vi.stubGlobal('fetch', fetchStub);
  for (const name of ['CURRENCY_FREAKS_API_KEY', 'RAPIDAPI_KEY', 'OPENWEATHER_API_KEY', 'AIR_QUALITY_OPEN_DATA_API', 'CRUX_API', 'HOST_TOKEN', 'LOGO_DEV_SECRET']) {
    vi.stubEnv(name, KEY);
  }
  fetchStub.mockImplementation(async () => Response.json({ ok: true }));
});

afterEach(() => {
  fetchStub.mockReset();
  vi.unstubAllGlobals();
  vi.unstubAllEnvs();
});

const endpoints = [
  { name: 'currency', handler: currency, path: '/api/currency?base=USD', host: 'api.currencyfreaks.com' },
  { name: 'geo-db', handler: geoDb, path: '/api/geo-db?q=Leeds', host: 'wft-geo-db.p.rapidapi.com' },
  { name: 'weather', handler: weather, path: '/api/weather-tile?layer=clouds_new&z=3&x=1&y=2', host: 'tile.openweathermap.org' },
  { name: 'air quality', handler: airQuality, path: '/api/air-quality-tile?aqi=usepa-aqi&z=3&x=1&y=2', host: 'tiles.aqicn.org' },
  { name: 'horoscope', handler: horoscope, path: '/api/horoscope?sign=aries', host: 'freehoroscopeapi.com' },
  { name: 'gutenberg', handler: gutenberg, path: '/api/gutenberg?url=https://www.gutenberg.org/ebooks/84.txt.utf-8', host: 'www.gutenberg.org' },
];

describe.each(endpoints)('$name', ({ handler, path, host }) => {
  it('calls only its own service, without following redirects', async () => {
    expect((await handler(get(path))).status).toBe(200);
    expect(fetchStub).toHaveBeenCalledTimes(1);
    expect(upstreamUrl().protocol).toBe('https:');
    expect(upstreamUrl().host).toBe(host);
    expect(fetchStub.mock.calls[0][1]?.redirect).toBe('manual');
  });

  it('refuses requests made by other websites', async () => {
    expect((await handler(get(path, { 'sec-fetch-site': 'cross-site' }))).status).toBe(403);
    expect(fetchStub).not.toHaveBeenCalled();
  });

  it('does not reveal the key when the service fails', async () => {
    fetchStub.mockRejectedValue(new Error(`failed: https://${host}/?key=${KEY}`));
    const response = await handler(get(path));
    expect(response.status).toBe(502);
    expect(await response.text()).not.toContain(KEY);
  });
});

const post = (body: unknown, headers: Record<string, string> = {}) =>
  new Request('https://archive.test/api', { method: 'POST', headers, body: JSON.stringify(body) });

describe.each([
  { name: 'crux', handler: crux, body: { target: 'example.com' }, host: 'chromeuxreport.googleapis.com' },
  { name: 'host', handler: host, body: { domain: 'example.com' }, host: 'host.io' },
  { name: 'logo-dev search', handler: logoDev, body: { action: 'search', q: 'example' }, host: 'api.logo.dev' },
  { name: 'logo-dev describe', handler: logoDev, body: { action: 'describe', domain: 'example.com' }, host: 'api.logo.dev' },
  { name: 'logo-dev download', handler: logoDev, body: { action: 'download', url: 'https://img.logo.dev/x' }, host: 'img.logo.dev' },
])('$name', ({ handler, body, host }) => {
  it('calls only its own service, with a time limit and without following redirects', async () => {
    expect((await handler(post(body))).status).toBe(200);
    for (const [url, init] of fetchStub.mock.calls) {
      expect(new URL(url).host).toBe(host);
      expect(init?.redirect).toBe('manual');
      expect(init?.signal).toBeInstanceOf(AbortSignal);
    }
  });

  it('refuses requests made by other websites', async () => {
    expect((await handler(post(body, { 'sec-fetch-site': 'cross-site' }))).status).toBe(403);
    expect(fetchStub).not.toHaveBeenCalled();
  });

  it('does not reveal the key when the service fails', async () => {
    fetchStub.mockRejectedValue(new Error(`failed: https://${host}/?key=${KEY}`));
    const response = await handler(post(body));
    expect(response.status).toBe(502);
    expect(await response.text()).not.toContain(KEY);
  });
});

it.each(['.', '..', 'x'.repeat(301)])('refuses a Host.io lookup that would reach another address: %.5s', async (value) => {
  expect((await host(post({ action: 'domains', field: 'ip', value }))).status).toBe(400);
  expect(fetchStub).not.toHaveBeenCalled();
});

it('reports a page whose connection drops part-way, instead of waiting for ever', async () => {
  const server = http.createServer((_request, response) => {
    response.writeHead(200, { 'content-type': 'text/html', 'content-encoding': 'gzip' });
    response.write(gzipSync('x'.repeat(500_000)).subarray(0, 200), () => response.destroy());
  });
  await new Promise<void>((resolve) => server.listen(0, '127.0.0.1', resolve));
  const port = String((server.address() as AddressInfo).port);
  const page = fetchPage(`http://127.0.0.1:${port}/`, { isAddressAllowed: () => true, allowedPorts: [port] });
  await expect(page).rejects.toMatchObject({ code: 'upstream_error' });
  server.close();
});

describe('bad input is refused before any request is sent', () => {
  it.each([
    ['unknown currency endpoint', currency, '/api/currency?endpoint=../admin'],
    ['malformed base currency', currency, '/api/currency?base=US%26apikey%3Dx'],
    ['empty city search', geoDb, '/api/geo-db?q='],
    ['city id with a path', geoDb, '/api/geo-db?id=1/../../x'],
    ['unknown weather layer', weather, '/api/weather-tile?layer=../../data&z=3&x=1&y=2'],
    ['missing weather layer', weather, '/api/weather-tile?z=3&x=1&y=2'],
    ['non-numeric tile', weather, '/api/weather-tile?layer=clouds_new&z=3&x=1&y=2.png%3Fa'],
    ['tile outside the map', weather, '/api/weather-tile?layer=clouds_new&z=1&x=5&y=0'],
    ['unknown air quality index', airQuality, '/api/air-quality-tile?aqi=secret&z=3&x=1&y=2'],
    ['air quality tile with a path', airQuality, '/api/air-quality-tile?aqi=usepa-aqi&z=3&x=..&y=2'],
    ['unknown star sign', horoscope, '/api/horoscope?sign=../x'],
    ['book from another site', gutenberg, '/api/gutenberg?url=https://example.com/book.txt'],
    ['lookalike book address', gutenberg, '/api/gutenberg?url=https://www.gutenberg.org.example.com/'],
    ['book address with a login', gutenberg, '/api/gutenberg?url=https://a:b@www.gutenberg.org/'],
  ])('%s', async (_name, handler, path) => {
    expect((await handler(get(path))).status).toBe(400);
    expect(fetchStub).not.toHaveBeenCalled();
  });
});

it('does not follow a Project Gutenberg redirect to another site', async () => {
  fetchStub.mockResolvedValue(new Response(null, { status: 302, headers: { location: 'https://example.com/' } }));
  expect((await gutenberg(get('/api/gutenberg?url=https://www.gutenberg.org/ebooks/84'))).status).toBe(400);
  expect(fetchStub).toHaveBeenCalledTimes(1);
});

it('reports a missing key instead of calling the service', async () => {
  vi.stubEnv('OPENWEATHER_API_KEY', '');
  expect((await weather(get('/api/weather-tile?layer=clouds_new&z=3&x=1&y=2'))).status).toBe(503);
  expect(fetchStub).not.toHaveBeenCalled();
});

it('gives every function its own path and a rate limit', () => {
  const folder = new URL('../functions/', import.meta.url);
  for (const file of readdirSync(folder)) {
    const source = readFileSync(new URL(file, folder), 'utf8');
    expect(source, file).toMatch(/path: '\/api\//);
    expect(source, file).toContain('rateLimit:');
  }
});

it('keeps the retired open proxies out of the site', () => {
  for (const name of ['proxy.mts', 'proxy-request.mts']) {
    expect(existsSync(new URL(`../functions/${name}`, import.meta.url)), name).toBe(false);
  }
});
