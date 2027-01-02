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
import { errorJson, fetchUpstream, json, readBody, rejectCrossSite, textOf } from '../lib/upstream';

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
  const blocked = rejectCrossSite(req);
  if (blocked) return blocked;

  const token = process.env.HOST_TOKEN;
  if (!token) {
    return errorJson('MISSING_API_KEY', 'Server configuration error: HOST_TOKEN environment variable is not set.', 503);
  }

  const payload = await readBody(req);
  if (!payload) return errorJson('BAD_REQUEST', 'Request body must be a JSON object.', 400);

  const action = payload.action === 'domains' ? 'domains' : 'full';
  let upstreamUrl = '';
  let requestedLabel = '';

  if (action === 'full') {
    const clean = normalizeDomain(textOf(payload.domain));
    if (!clean) {
      return errorJson('INVALID_DOMAIN', 'Please enter a valid domain name (e.g. github.com).', 400);
    }
    upstreamUrl = `${API_BASE}/api/full/${encodeURIComponent(clean)}`;
    requestedLabel = clean;
  } else {
    const field = textOf(payload.field).toLowerCase();
    const value = textOf(payload.value);
    // A value of dots alone would climb to another Host.io address
    if (!ALLOWED_PIVOT_FIELDS.has(field) || !value || value.length > 300 || /^\.+$/.test(value)) {
      return errorJson('INVALID_PIVOT', 'Invalid reverse-lookup field or value.', 400);
    }
    const limit = Math.min(Math.max(1, Number(payload.limit) || 20), 50);
    const page = Math.max(0, Number(payload.page) || 0);
    upstreamUrl = `${API_BASE}/api/domains/${encodeURIComponent(field)}/${encodeURIComponent(value)}?limit=${limit}&page=${page}`;
    requestedLabel = `${field}:${value}`;
  }

  try {
    const res = await fetchUpstream(new URL(upstreamUrl), { Accept: 'application/json', Authorization: `Bearer ${token}` });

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
        return errorJson('NOT_FOUND', `No Host.io intelligence found for ${requestedLabel}.`, 404);
      }
      if (res.status === 401 || res.status === 403) {
        return errorJson('AUTH_ERROR', 'Host.io authentication failed. Please check HOST_TOKEN.', res.status);
      }
      if (res.status === 429) {
        return errorJson('RATE_LIMIT', 'Host.io API rate limit reached. Please try again shortly.', 429);
      }

      return errorJson('UPSTREAM_ERROR', errMsg, res.status);
    }

    const data = await res.json();
    return json(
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
  } catch {
    // The error can include the request URL, and with it a key, so it is never relayed.
    return errorJson('PROXY_ERROR', 'Host.io could not be reached.', 502);
  }
};

export const config: Config = {
  path: '/api/host',
  method: 'POST',
  rateLimit: { windowLimit: 60, windowSize: 60, aggregateBy: ['ip', 'domain'] },
};
