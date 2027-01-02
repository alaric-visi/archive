/**
 * Netlify Function: World Air Quality Index map tiles. Keeps AIR_QUALITY_OPEN_DATA_API server-side.
 * GET /api/air-quality-tile?aqi=usepa-aqi&z=3&x=1&y=2
 */
import type { Config } from '@netlify/functions';
import { json, rejectCrossSite, relayTile, tilePath } from '../lib/upstream';

const INDEXES = new Set(['usepa-aqi', 'usepa-pm25', 'usepa-o3']);

export default async (req: Request): Promise<Response> => {
  const blocked = rejectCrossSite(req);
  if (blocked) return blocked;

  const params = new URL(req.url).searchParams;
  const index = params.get('aqi') ?? '';
  const tile = tilePath(params);
  if (!INDEXES.has(index) || !tile) return json({ message: 'Unknown air quality index or tile.' }, 400);

  const token = process.env.AIR_QUALITY_OPEN_DATA_API;
  if (!token) return json({ message: 'AIR_QUALITY_OPEN_DATA_API is not configured on the server.' }, 503);

  const target = new URL(`https://tiles.aqicn.org/tiles/${index}/${tile}.png`);
  target.searchParams.set('token', token);
  return relayTile(target, 3_600);
};

export const config: Config = {
  path: '/api/air-quality-tile',
  method: 'GET',
  // One screen of map is dozens of tiles, so this allows far more than the single-request tools.
  rateLimit: { windowLimit: 600, windowSize: 60, aggregateBy: ['ip', 'domain'] },
};
