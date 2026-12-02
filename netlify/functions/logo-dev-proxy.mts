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

function jsonResponse(body: unknown, status = 200, cacheControl = 'no-store'): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': cacheControl,
    },
  });
}

export default async (req: Request): Promise<Response> => {
  const secretKey = process.env.LOGO_DEV_SECRET;
  if (!secretKey) {
    return jsonResponse(
      {
        error: {
          code: 'MISSING_API_KEY',
          message: 'Server configuration error: LOGO_DEV_SECRET environment variable is not set.',
        },
      },
      503
    );
  }

  let payload: {
    action?: 'search' | 'describe' | 'download';
    q?: string;
    domain?: string;
    url?: string;
    filename?: string;
  };

  try {
    payload = await req.json();
  } catch {
    return jsonResponse(
      { error: { code: 'BAD_REQUEST', message: 'Request body must be valid JSON.' } },
      400
    );
  }

  const action = payload.action || 'search';

  if (action === 'download') {
    const rawUrl = (payload.url || '').trim();
    let parsed: URL;
    try {
      parsed = new URL(rawUrl);
    } catch {
      return jsonResponse({ error: { code: 'INVALID_URL', message: 'Invalid image URL.' } }, 400);
    }
    if (parsed.protocol !== 'https:' || parsed.hostname !== 'img.logo.dev') {
      return jsonResponse(
        { error: { code: 'FORBIDDEN_HOST', message: 'Only img.logo.dev URLs may be downloaded.' } },
        403
      );
    }

    try {
      const imgRes = await fetch(parsed.toString());
      if (!imgRes.ok) {
        return jsonResponse(
          { error: { code: 'UPSTREAM_ERROR', message: `Logo CDN returned HTTP ${imgRes.status}` } },
          imgRes.status
        );
      }
      const contentType = imgRes.headers.get('content-type') || 'image/png';
      const buffer = await imgRes.arrayBuffer();
      const safeName = (payload.filename || 'logo.png').replace(/[^a-zA-Z0-9._-]/g, '-');
      return new Response(buffer, {
        status: 200,
        headers: {
          'Content-Type': contentType,
          'Content-Disposition': `attachment; filename="${safeName}"`,
          'Cache-Control': 'public, max-age=86400',
        },
      });
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Download failed';
      return jsonResponse({ error: { code: 'PROXY_ERROR', message } }, 502);
    }
  }

  if (action === 'describe') {
    const cleanDomain = (payload.domain || '')
      .trim()
      .toLowerCase()
      .replace(/^https?:\/\//i, '')
      .replace(/^www\./, '')
      .split('/')[0];

    if (!cleanDomain || !cleanDomain.includes('.')) {
      return jsonResponse(
        { error: { code: 'INVALID_DOMAIN', message: 'Please provide a valid domain.' } },
        400
      );
    }

    try {
      const res = await fetch(`https://api.logo.dev/describe/${encodeURIComponent(cleanDomain)}`, {
        method: 'GET',
        headers: {
          Authorization: `Bearer ${secretKey}`,
          Accept: 'application/json',
        },
      });
      if (!res.ok) {
        return jsonResponse(
          { error: { code: 'DESCRIBE_UNAVAILABLE', message: `Brand describe returned HTTP ${res.status}` } },
          res.status
        );
      }
      const data = await res.json();
      return jsonResponse({ brand: data }, 200, 'public, max-age=3600');
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Network error';
      return jsonResponse({ error: { code: 'PROXY_ERROR', message } }, 502);
    }
  }

  // Default: action === 'search'
  const q = (payload.q || '').trim();
  if (!q) {
    return jsonResponse(
      { error: { code: 'EMPTY_QUERY', message: 'Please enter a company name to search.' } },
      400
    );
  }

  try {
    const res = await fetch(`https://api.logo.dev/search?q=${encodeURIComponent(q)}`, {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${secretKey}`,
        Accept: 'application/json',
      },
    });

    if (!res.ok) {
      if (res.status === 401 || res.status === 403) {
        return jsonResponse(
          { error: { code: 'AUTH_ERROR', message: 'Logo.dev authentication failed. Check LOGO_DEV_SECRET.' } },
          res.status
        );
      }
      return jsonResponse(
        { error: { code: 'UPSTREAM_ERROR', message: `Logo.dev API returned HTTP ${res.status}` } },
        res.status
      );
    }

    const results = await res.json();
    return jsonResponse({ results: Array.isArray(results) ? results : [] }, 200, 'public, max-age=3600');
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Unexpected network error';
    return jsonResponse(
      { error: { code: 'PROXY_ERROR', message: `Failed to reach Logo.dev API: ${message}` } },
      502
    );
  }
};

export const config: Config = {
  path: '/api/logo-dev',
  method: 'POST',
  rateLimit: { windowLimit: 60, windowSize: 60, aggregateBy: ['ip', 'domain'] },
};
