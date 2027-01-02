/**
 * Shared helpers for the small fixed-destination API functions.
 *
 * Each function builds its own upstream URL from validated input. Callers never supply a URL,
 * header or method, so a server-side key can only ever be sent to the service it belongs to.
 */

const TIMEOUT_MS = 10_000;

export function json(body: unknown, status = 200, cacheControl = 'no-store'): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': cacheControl,
      'X-Content-Type-Options': 'nosniff',
    },
  });
}

/** Browsers label cross-site requests; reject them so other websites can't spend our API quota. */
export function rejectCrossSite(req: Request): Response | null {
  const site = req.headers.get('sec-fetch-site');
  return !site || ['same-origin', 'same-site', 'none'].includes(site)
    ? null
    : json({ message: 'Cross-site requests are not allowed.' }, 403);
}

/** An error in the shape the CrUX, Host.io and Logo.dev tools expect. */
export function errorJson(code: string, message: string, status: number, extra: object = {}): Response {
  return json({ error: { code, message, ...extra } }, status);
}

/** Reads a JSON request body. Null if it isn't a JSON object. */
export async function readBody(req: Request): Promise<Record<string, unknown> | null> {
  const body: unknown = await req.json().catch(() => null);
  return body && typeof body === 'object' ? (body as Record<string, unknown>) : null;
}

/** A field of a request body as trimmed text. Anything but text counts as empty. */
export const textOf = (value: unknown): string => (typeof value === 'string' ? value.trim() : '');

/** Fetches a fixed upstream without following redirects, so keys can't be forwarded elsewhere. */
export function fetchUpstream(
  url: URL,
  headers: Record<string, string> = {},
  init: Pick<RequestInit, 'method' | 'body'> = {}
): Promise<Response> {
  return fetch(url, { ...init, headers, redirect: 'manual', signal: AbortSignal.timeout(TIMEOUT_MS) });
}

/** Fetches JSON from a fixed upstream and relays its status and body. */
export async function relayJson(
  url: URL,
  headers: Record<string, string> = {},
  cacheControl = 'public, max-age=300'
): Promise<Response> {
  try {
    const res = await fetchUpstream(url, { Accept: 'application/json', ...headers });
    if (res.status >= 300 && res.status < 400) return json({ message: 'Unexpected upstream redirect.' }, 502);
    return json(await res.json(), res.status, res.ok ? cacheControl : 'no-store');
  } catch {
    // Upstream errors can include the request URL, and with it a key, so they are never relayed.
    return json({ message: 'The upstream service could not be reached.' }, 502);
  }
}

/** Parses XYZ map tile coordinates. Returns "z/x/y", or null if any part is out of range. */
export function tilePath(params: URLSearchParams): string | null {
  const parts = ['z', 'x', 'y'].map((name) => params.get(name) ?? '');
  if (!parts.every((part) => /^\d{1,8}$/.test(part))) return null;
  const [z, x, y] = parts.map(Number);
  return z <= 22 && x < 2 ** z && y < 2 ** z ? `${z}/${x}/${y}` : null;
}

/** Fetches a PNG map tile from a fixed upstream. */
export async function relayTile(url: URL, maxAgeSeconds: number): Promise<Response> {
  try {
    const res = await fetchUpstream(url);
    if (!res.ok) return json({ message: `Upstream error (${res.status}).` }, res.status >= 400 ? res.status : 502);
    return new Response(await res.arrayBuffer(), {
      headers: {
        'Content-Type': 'image/png',
        'Cache-Control': `public, max-age=${maxAgeSeconds}`,
        'X-Content-Type-Options': 'nosniff',
      },
    });
  } catch {
    return json({ message: 'The tile could not be fetched.' }, 502);
  }
}
