/**
 * Netlify Function: server-side proxy for Google's Chrome UX Report (CrUX) API
 * and CrUX History API. Keeps CRUX_API strictly server-side.
 *
 * POST /api/crux
 * Body: { target: string, scope?: 'url' | 'origin', formFactor?: '' | 'PHONE' | 'DESKTOP' | 'TABLET', includeHistory?: boolean }
 */
import type { Config } from '@netlify/functions';
import { errorJson, fetchUpstream, json, readBody, rejectCrossSite, textOf } from '../lib/upstream';

const RECORD_ENDPOINT = 'https://chromeuxreport.googleapis.com/v1/records:queryRecord';
const HISTORY_ENDPOINT = 'https://chromeuxreport.googleapis.com/v1/records:queryHistoryRecord';

const CORE_AND_DIAGNOSTIC_METRICS = [
  'largest_contentful_paint',
  'interaction_to_next_paint',
  'cumulative_layout_shift',
  'first_contentful_paint',
  'experimental_time_to_first_byte',
  'round_trip_time',
];

const LCP_SUBPART_METRICS = [
  'largest_contentful_paint_resource_type',
  'largest_contentful_paint_image_time_to_first_byte',
  'largest_contentful_paint_image_resource_load_delay',
  'largest_contentful_paint_image_resource_load_duration',
  'largest_contentful_paint_image_element_render_delay',
];

const VALID_FORM_FACTORS = new Set(['', 'PHONE', 'DESKTOP', 'TABLET']);

function normalizeTarget(raw: string): URL | null {
  const trimmed = raw.trim();
  if (!trimmed) return null;
  const withProtocol = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
  try {
    const parsed = new URL(withProtocol);
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') return null;
    if (!parsed.hostname || !parsed.hostname.includes('.')) return null;
    return parsed;
  } catch {
    return null;
  }
}

export default async (req: Request): Promise<Response> => {
  const blocked = rejectCrossSite(req);
  if (blocked) return blocked;

  const apiKey = process.env.CRUX_API;
  if (!apiKey) {
    return errorJson('MISSING_API_KEY', 'Server configuration error: CRUX_API environment variable is not set.', 503);
  }

  const payload = await readBody(req);
  if (!payload) return errorJson('BAD_REQUEST', 'Request body must be a JSON object.', 400);

  const parsedUrl = normalizeTarget(textOf(payload.target));
  if (!parsedUrl) {
    return errorJson('INVALID_URL', 'Please enter a valid http(s) URL or domain.', 400);
  }

  const scope: 'url' | 'origin' = payload.scope === 'origin' ? 'origin' : 'url';
  const formFactor = textOf(payload.formFactor).toUpperCase();
  if (!VALID_FORM_FACTORS.has(formFactor)) {
    return errorJson('INVALID_FORM_FACTOR', 'Invalid formFactor value.', 400);
  }

  const includeHistory = payload.includeHistory !== false;

  const keyField = scope === 'origin' ? { origin: parsedUrl.origin } : { url: parsedUrl.toString() };

  // Note: CrUX API rejects requesting `form_factors` when a specific `formFactor` filter is set.
  const recordMetrics = [
    ...CORE_AND_DIAGNOSTIC_METRICS,
    ...LCP_SUBPART_METRICS,
    'navigation_types',
    ...(formFactor ? [] : ['form_factors']),
  ];

  const recordBody: Record<string, unknown> = {
    ...keyField,
    metrics: recordMetrics,
    ...(formFactor ? { formFactor } : {}),
  };

  const historyBody: Record<string, unknown> = {
    ...keyField,
    collectionPeriodCount: 40,
    metrics: CORE_AND_DIAGNOSTIC_METRICS,
    ...(formFactor ? { formFactor } : {}),
  };

  const query = (endpoint: string, body: unknown) => {
    const url = new URL(endpoint);
    url.searchParams.set('key', apiKey);
    const headers = { 'Content-Type': 'application/json', Accept: 'application/json' };
    return fetchUpstream(url, headers, { method: 'POST', body: JSON.stringify(body) });
  };

  try {
    const [recordRes, historyRes] = await Promise.all([
      query(RECORD_ENDPOINT, recordBody),
      includeHistory ? query(HISTORY_ENDPOINT, historyBody).catch(() => null) : null,
    ]);

    if (!recordRes.ok) {
      let upstreamMessage = `CrUX API returned HTTP ${recordRes.status}`;
      try {
        const errJson = await recordRes.json();
        if (errJson?.error?.message) upstreamMessage = errJson.error.message;
      } catch {
        // ignore JSON parse errors
      }

      if (recordRes.status === 404) {
        const message =
          scope === 'url'
            ? `No Chrome UX Report field data found for this specific URL. Try querying origin-level data for ${parsedUrl.origin} instead.`
            : `No Chrome UX Report field data found for origin ${parsedUrl.origin}${formFactor ? ` on ${formFactor.toLowerCase()}` : ''}.`;
        return errorJson('NOT_FOUND', message, 404, { canFallbackToOrigin: scope === 'url', suggestedOrigin: parsedUrl.origin });
      }

      if (recordRes.status === 401 || recordRes.status === 403) {
        return errorJson('AUTH_ERROR', 'CrUX API authentication failed. Please check the server CRUX_API token.', recordRes.status);
      }

      return errorJson('UPSTREAM_ERROR', upstreamMessage, recordRes.status);
    }

    const recordData = await recordRes.json();
    let historyRecord: unknown = null;
    if (historyRes && historyRes.ok) {
      try {
        const historyData = await historyRes.json();
        historyRecord = historyData?.record ?? null;
      } catch {
        historyRecord = null;
      }
    }

    return json(
      {
        record: recordData.record,
        urlNormalizationDetails: recordData.urlNormalizationDetails ?? null,
        history: historyRecord,
        meta: {
          scope,
          requestedTarget: scope === 'origin' ? parsedUrl.origin : parsedUrl.toString(),
          formFactor: formFactor || 'ALL',
          queriedAt: new Date().toISOString(),
        },
      },
      200,
      'public, max-age=3600'
    );
  } catch {
    // The error can include the request URL, and with it a key, so it is never relayed.
    return errorJson('PROXY_ERROR', 'CrUX could not be reached.', 502);
  }
};

export const config: Config = {
  path: '/api/crux',
  method: 'POST',
  rateLimit: { windowLimit: 60, windowSize: 60, aggregateBy: ['ip', 'domain'] },
};
