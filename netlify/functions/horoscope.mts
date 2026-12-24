/**
 * Netlify Function: daily horoscope proxy. The upstream sends no CORS headers.
 * GET /api/horoscope?sign=aries
 */
import type { Config } from '@netlify/functions';
import { json, rejectCrossSite, relayJson } from '../lib/upstream';

const SIGNS = new Set([
  'aries', 'taurus', 'gemini', 'cancer', 'leo', 'virgo',
  'libra', 'scorpio', 'sagittarius', 'capricorn', 'aquarius', 'pisces',
]);

export default async (req: Request): Promise<Response> => {
  const blocked = rejectCrossSite(req);
  if (blocked) return blocked;

  const sign = new URL(req.url).searchParams.get('sign') ?? '';
  if (!SIGNS.has(sign)) return json({ message: 'Unknown star sign.' }, 400);

  const target = new URL('https://freehoroscopeapi.com/api/v1/get-horoscope/daily');
  target.search = new URLSearchParams({ sign, day: 'today' }).toString();
  return relayJson(target);
};

export const config: Config = {
  path: '/api/horoscope',
  method: 'GET',
  rateLimit: { windowLimit: 60, windowSize: 60, aggregateBy: ['ip', 'domain'] },
};
