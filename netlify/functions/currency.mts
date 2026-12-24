/**
 * Netlify Function: CurrencyFreaks proxy. Keeps CURRENCY_FREAKS_API_KEY server-side.
 * GET /api/currency?endpoint=latest|supported|symbols|hist_limits[&base=USD][&symbols=GBP,EUR]
 */
import type { Config } from '@netlify/functions';
import { json, rejectCrossSite, relayJson } from '../lib/upstream';

const API_BASE = 'https://api.currencyfreaks.com/v2.0';

const ENDPOINTS = new Map([
  ['latest', '/rates/latest'],
  ['supported', '/supported-currencies'],
  ['symbols', '/currency-symbols'],
  ['hist_limits', '/historical-data-limits'],
]);

export default async (req: Request): Promise<Response> => {
  const blocked = rejectCrossSite(req);
  if (blocked) return blocked;

  const params = new URL(req.url).searchParams;
  const endpoint = params.get('endpoint') ?? 'latest';
  const path = ENDPOINTS.get(endpoint);
  if (!path) return json({ message: 'Unknown endpoint.' }, 400);

  const target = new URL(API_BASE + path);
  if (endpoint === 'latest') {
    const base = (params.get('base') ?? '').trim();
    const symbols = (params.get('symbols') ?? '').replace(/\s/g, '');
    if (base && !/^[A-Za-z0-9]{2,10}$/.test(base)) return json({ message: 'Invalid base currency.' }, 400);
    if (symbols && (symbols.length > 500 || !/^[A-Za-z0-9]{2,10}(,[A-Za-z0-9]{2,10})*$/.test(symbols))) {
      return json({ message: 'Symbols must be a comma-separated list of currency codes.' }, 400);
    }

    const apiKey = process.env.CURRENCY_FREAKS_API_KEY;
    if (!apiKey) return json({ message: 'CURRENCY_FREAKS_API_KEY is not configured on the server.' }, 503);
    target.searchParams.set('apikey', apiKey);
    if (base) target.searchParams.set('base', base);
    if (symbols) target.searchParams.set('symbols', symbols);
  }

  return relayJson(target);
};

export const config: Config = {
  path: '/api/currency',
  method: 'GET',
  rateLimit: { windowLimit: 60, windowSize: 60, aggregateBy: ['ip', 'domain'] },
};
