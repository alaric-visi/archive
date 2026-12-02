/**
 * Netlify Function: server-side proxy for Host.io Domain Intelligence API.
 * Keeps HOST_TOKEN strictly server-side and supports both full domain reports
 * and reverse-lookup domain pivoting.
 *
 * POST /api/host
 * Body:
 *   { action?: 'full', domain: string }
 *   { action: 'domains', field: string, value: string, limit?: number, page?: number }
 */
import type { Config } from '@netlify/functions';

const API_BASE = 'https://host.io';

const ALLOWED_PIVOT_FIELDS = new Set([
  'ip',
  'asn',
  'ns',
  'mx',
  'backlinks',
  'redirects',
  'adsense',
  'googleanalytics',
  'gtm',
  'email',
  'facebook',
  'twitter',
  'instagram',
  'linkedin',
  'youtube',
  'links',
]);

function jsonResponse(body: unknown, status = 200, cacheControl = 'no-store'): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': cacheControl,
    },
  });
}

function normalizeDomain(raw: string): string | null {
  const trimmed = raw.trim().toLowerCase();
  if (!trimmed) return null;
  const withProtocol = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
  try {
    const parsed = new URL(withProtocol);
    const host = parsed.hostname.replace(/^www\./, '');
    if (!host || !host.includes('.') || /[^a-z0-9.-]/.test(host)) return null;
    return host;
  } catch {
    return null;
  }
}

export default async (req: Request): Promise<Response> => {
  const token = process.env.HOST_TOKEN;
  if (!token) {
    return jsonResponse(
      {
        error: {
          code: 'MISSING_API_KEY',
          message: 'Server configuration error: HOST_TOKEN environment variable is not set.',
        },
      },
      503
    );
  }

  let payload: {
    action?: 'full' | 'domains';
    domain?: string;
    field?: string;
    value?: string;
    limit?: number;
    page?: number;
  };

  try {
    payload = await req.json();
  } catch {
    return jsonResponse(
      { error: { code: 'BAD_REQUEST', message: 'Request body must be valid JSON.' } },
      400
    );
  }

  const action = payload.action === 'domains' ? 'domains' : 'full';
  let upstreamUrl = '';
  let requestedLabel = '';

  if (action === 'full') {
    const clean = normalizeDomain(payload.domain || '');
    if (!clean) {
      return jsonResponse(
        { error: { code: 'INVALID_DOMAIN', message: 'Please enter a valid domain name (e.g. github.com).' } },
        400
      );
    }
    upstreamUrl = `${API_BASE}/api/full/${encodeURIComponent(clean)}`;
    requestedLabel = clean;
  } else {
    const field = (payload.field || '').trim().toLowerCase();
    const value = (payload.value || '').trim();
    if (!ALLOWED_PIVOT_FIELDS.has(field) || !value) {
      return jsonResponse(
        { error: { code: 'INVALID_PIVOT', message: 'Invalid reverse-lookup field or value.' } },
        400
      );
    }
    const limit = Math.min(Math.max(1, Number(payload.limit) || 20), 50);
    const page = Math.max(0, Number(payload.page) || 0);
    upstreamUrl = `${API_BASE}/api/domains/${encodeURIComponent(field)}/${encodeURIComponent(value)}?limit=${limit}&page=${page}`;
    requestedLabel = `${field}:${value}`;
  }

  try {
    const res = await fetch(upstreamUrl, {
      method: 'GET',
      headers: {
        Accept: 'application/json',
        Authorization: `Bearer ${token}`,
      },
    });

    if (!res.ok) {
      let errMsg = `Host.io API returned HTTP ${res.status}`;
      try {
        const errJson = await res.json();
        if (errJson?.error) {
          errMsg = typeof errJson.error === 'string' ? errJson.error : errJson.error.message || errMsg;
        }
      } catch {
        // ignore JSON parse error
      }

      if (res.status === 404) {
        return jsonResponse(
          { error: { code: 'NOT_FOUND', message: `No Host.io intelligence found for ${requestedLabel}.` } },
          404
        );
      }
      if (res.status === 401 || res.status === 403) {
        return jsonResponse(
          { error: { code: 'AUTH_ERROR', message: 'Host.io authentication failed. Please check HOST_TOKEN.' } },
          res.status
        );
      }
      if (res.status === 429) {
        return jsonResponse(
          { error: { code: 'RATE_LIMIT', message: 'Host.io API rate limit reached. Please try again shortly.' } },
          429
        );
      }

      return jsonResponse({ error: { code: 'UPSTREAM_ERROR', message: errMsg } }, res.status);
    }

    const data = await res.json();
    return jsonResponse(
      {
        ...data,
        _meta: {
          action,
          requested: requestedLabel,
          queriedAt: new Date().toISOString(),
        },
      },
      200,
      'public, max-age=3600'
    );
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Unexpected network error';
    return jsonResponse(
      { error: { code: 'PROXY_ERROR', message: `Failed to reach Host.io API: ${message}` } },
      502
    );
  }
};

export const config: Config = {
  path: '/api/host',
  method: 'POST',
  rateLimit: { windowLimit: 60, windowSize: 60, aggregateBy: ['ip', 'domain'] },
};
