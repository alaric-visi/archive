/**
 * Netlify Function: Project Gutenberg book text for the Gutindex reader.
 * GET /api/gutenberg?url=https://www.gutenberg.org/ebooks/84.txt.utf-8
 */
import type { Config } from '@netlify/functions';
import { fetchUpstream, json, rejectCrossSite } from '../lib/upstream';

const HOSTS = new Set(['www.gutenberg.org', 'gutenberg.org']);
const MAX_REDIRECTS = 5;

function gutenbergUrl(raw: string, base?: URL): URL | null {
  try {
    const url = new URL(raw, base);
    if (url.protocol === 'http:') url.protocol = 'https:';
    return url.protocol === 'https:' && HOSTS.has(url.hostname) && !url.port && !url.username ? url : null;
  } catch {
    return null;
  }
}

export default async (req: Request): Promise<Response> => {
  const blocked = rejectCrossSite(req);
  if (blocked) return blocked;

  let target = gutenbergUrl(new URL(req.url).searchParams.get('url') ?? '');
  try {
    // Redirects are followed by hand so that every hop stays on Project Gutenberg.
    for (let hop = 0; target && hop <= MAX_REDIRECTS; hop++) {
      const res = await fetchUpstream(target, { 'User-Agent': 'Mozilla/5.0 (compatible; NetlifyProxy/1.0)' });
      const location = res.headers.get('location');
      if (res.status >= 300 && res.status < 400 && location) {
        target = gutenbergUrl(location, target);
        continue;
      }
      if (!res.ok) return json({ message: `Project Gutenberg returned HTTP ${res.status}.` }, res.status);
      return new Response(await res.text(), {
        headers: {
          'Content-Type': 'text/plain; charset=utf-8',
          'Cache-Control': 'public, max-age=31536000',
          'X-Content-Type-Options': 'nosniff',
        },
      });
    }
  } catch {
    return json({ message: 'Project Gutenberg could not be reached.' }, 502);
  }
  return json({ message: 'Only Project Gutenberg URLs are allowed.' }, 400);
};

export const config: Config = {
  path: '/api/gutenberg',
  method: 'GET',
  rateLimit: { windowLimit: 60, windowSize: 60, aggregateBy: ['ip', 'domain'] },
};
