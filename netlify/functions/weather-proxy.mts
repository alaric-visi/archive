/**
 * Netlify Function: OpenWeather map tiles. Keeps OPENWEATHER_API_KEY server-side.
 * GET /api/weather-tile?layer=clouds_new&z=3&x=1&y=2
 */
import type { Config } from '@netlify/functions';
import { json, rejectCrossSite, relayTile, tilePath } from '../lib/upstream';

const LAYERS = new Set(['clouds_new', 'precipitation_new', 'temp_new', 'wind_new']);

export default async (req: Request): Promise<Response> => {
  const blocked = rejectCrossSite(req);
  if (blocked) return blocked;

  const params = new URL(req.url).searchParams;
  const layer = params.get('layer') ?? '';
  const tile = tilePath(params);
  if (!LAYERS.has(layer) || !tile) return json({ message: 'Unknown map layer or tile.' }, 400);

  const apiKey = process.env.OPENWEATHER_API_KEY;
  if (!apiKey) return json({ message: 'OPENWEATHER_API_KEY is not configured on the server.' }, 503);

  const target = new URL(`https://tile.openweathermap.org/map/${layer}/${tile}.png`);
  target.searchParams.set('appid', apiKey);
  return relayTile(target, 86_400);
};

export const config: Config = {
  path: '/api/weather-tile',
  method: 'GET',
  // One screen of map is dozens of tiles, so this allows far more than the single-request tools.
  rateLimit: { windowLimit: 600, windowSize: 60, aggregateBy: ['ip', 'domain'] },
};
