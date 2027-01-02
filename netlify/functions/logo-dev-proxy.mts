/**
 * Netlify Function: server-side proxy for Logo.dev API.
 * Keeps LOGO_DEV_SECRET strictly server-side and supports:
 *   - action: 'search'   -> GET https://api.logo.dev/search?q=<query>
 *   - action: 'describe' -> GET https://api.logo.dev/describe/<domain>
 *   - action: 'download' -> Proxies an img.logo.dev URL as a clean file download (no CORS issues)
 *
 * POST /api/logo-dev
 */
import type { Config } from '@netlify/functions';
import { errorJson, fetchUpstream, json, readBody, rejectCrossSite, textOf } from '../lib/upstream';

export default async (req: Request): Promise<Response> => {
  const blocked = rejectCrossSite(req);
  if (blocked) return blocked;

  const secretKey = process.env.LOGO_DEV_SECRET;
  if (!secretKey) {
    return errorJson('MISSING_API_KEY', 'Server configuration error: LOGO_DEV_SECRET environment variable is not set.', 503);
  }

  const payload = await readBody(req);
  if (!payload) return errorJson('BAD_REQUEST', 'Request body must be a JSON object.', 400);

  const action = textOf(payload.action) || 'search';
  const askApi = (path: string) =>
    fetchUpstream(new URL(path, 'https://api.logo.dev'), { Authorization: `Bearer ${secretKey}`, Accept: 'application/json' });

  if (action === 'download') {
    const rawUrl = textOf(payload.url);
    let parsed: URL;
    try {
      parsed = new URL(rawUrl);
    } catch {
      return errorJson('INVALID_URL', 'Invalid image URL.', 400);
    }
    if (parsed.protocol !== 'https:' || parsed.hostname !== 'img.logo.dev') {
      return errorJson('FORBIDDEN_HOST', 'Only img.logo.dev URLs may be downloaded.', 403);
    }

    try {
      const imgRes = await fetchUpstream(parsed);
      if (!imgRes.ok) {
        return errorJson('UPSTREAM_ERROR', `Logo CDN returned HTTP ${imgRes.status}`, imgRes.status);
      }
      const contentType = imgRes.headers.get('content-type') || 'image/png';
      const buffer = await imgRes.arrayBuffer();
      const safeName = (textOf(payload.filename) || 'logo.png').replace(/[^a-zA-Z0-9._-]/g, '-');
      return new Response(buffer, {
        status: 200,
        headers: {
          'Content-Type': contentType,
          'Content-Disposition': `attachment; filename="${safeName}"`,
          'Cache-Control': 'public, max-age=86400',
          'X-Content-Type-Options': 'nosniff',
        },
      });
    } catch {
      return errorJson('PROXY_ERROR', 'Logo.dev could not be reached.', 502);
    }
  }

  if (action === 'describe') {
    const allowedTypes = new Set(['domain', 'ticker', 'isin', 'crypto', 'name']);
    const askedType = textOf(payload.identifierType);
    const idType = allowedTypes.has(askedType) ? askedType : 'domain';
    const rawVal = textOf(payload.identifierValue) || textOf(payload.domain);
    const cleanVal =
      idType === 'domain'
        ? rawVal.toLowerCase().replace(/^https?:\/\//i, '').replace(/^www\./, '').split('/')[0]
        : rawVal;

    if (!cleanVal || (idType === 'domain' && !cleanVal.includes('.'))) {
      return errorJson('INVALID_IDENTIFIER', 'Please provide a valid brand identifier.', 400);
    }

    try {
      // Try v2 Brand API first (returns brandmark, HEX/RGB/OKLCH colors, socials, description)
      const v2Res = await askApi(`/v2/brands?${idType}=${encodeURIComponent(cleanVal)}`);

      if (v2Res.ok) {
        const v2Json = await v2Res.json();
        const brand = v2Json?.brand || v2Json?.data || v2Json;
        return json({ brand }, 200, 'public, max-age=3600');
      }

      // Fallback to legacy /describe/{domain} if domain lookup and v2 unavailable
      if (idType === 'domain') {
        const legacyRes = await askApi(`/describe/${encodeURIComponent(cleanVal)}`);
        if (legacyRes.ok) {
          const legacyJson = await legacyRes.json();
          return json({ brand: legacyJson }, 200, 'public, max-age=3600');
        }
      }

      return errorJson('DESCRIBE_UNAVAILABLE', `Brand API returned HTTP ${v2Res.status}`, v2Res.status);
    } catch {
      return errorJson('PROXY_ERROR', 'Logo.dev could not be reached.', 502);
    }
  }

  // Default: action === 'search'
  const q = textOf(payload.q);
  if (!q) {
    return errorJson('EMPTY_QUERY', 'Please enter a company name to search.', 400);
  }

  try {
    const res = await askApi(`/search?q=${encodeURIComponent(q)}`);

    if (!res.ok) {
      if (res.status === 401 || res.status === 403) {
        return errorJson('AUTH_ERROR', 'Logo.dev authentication failed. Check LOGO_DEV_SECRET.', res.status);
      }
      return errorJson('UPSTREAM_ERROR', `Logo.dev API returned HTTP ${res.status}`, res.status);
    }

    const results = await res.json();
    return json({ results: Array.isArray(results) ? results : [] }, 200, 'public, max-age=3600');
  } catch {
    return errorJson('PROXY_ERROR', 'Logo.dev could not be reached.', 502);
  }
};

export const config: Config = {
  path: '/api/logo-dev',
  method: 'POST',
  rateLimit: { windowLimit: 60, windowSize: 60, aggregateBy: ['ip', 'domain'] },
};
