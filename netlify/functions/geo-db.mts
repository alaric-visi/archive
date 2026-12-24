/**
 * Netlify Function: GeoDB Cities proxy (via RapidAPI). Keeps RAPIDAPI_KEY server-side.
 * GET /api/geo-db?q=<city name prefix>   search, largest cities first
 * GET /api/geo-db?id=<city id>           details for one city
 */
import type { Config } from '@netlify/functions';
import { json, rejectCrossSite, relayJson } from '../lib/upstream';

const API_HOST = 'wft-geo-db.p.rapidapi.com';
const CITIES_URL = `https://${API_HOST}/v1/geo/cities`;

export default async (req: Request): Promise<Response> => {
  const blocked = rejectCrossSite(req);
  if (blocked) return blocked;

  const params = new URL(req.url).searchParams;
  const id = params.get('id');
  const query = (params.get('q') ?? '').trim();

  let target: URL;
  if (id !== null) {
    if (!/^\d{1,12}$/.test(id)) return json({ message: 'Invalid city id.' }, 400);
    target = new URL(`${CITIES_URL}/${id}`);
  } else {
    if (!query || query.length > 100) return json({ message: 'Enter a city name of up to 100 characters.' }, 400);
    target = new URL(CITIES_URL);
    target.search = new URLSearchParams({ namePrefix: query, limit: '10', sort: '-population' }).toString();
  }

  const apiKey = process.env.RAPIDAPI_KEY;
  if (!apiKey) return json({ message: 'RAPIDAPI_KEY is not configured on the server.' }, 503);
  return relayJson(target, { 'x-rapidapi-host': API_HOST, 'x-rapidapi-key': apiKey }, 'public, max-age=3600');
};

export const config: Config = {
  path: '/api/geo-db',
  method: 'GET',
  rateLimit: { windowLimit: 60, windowSize: 60, aggregateBy: ['ip', 'domain'] },
};
