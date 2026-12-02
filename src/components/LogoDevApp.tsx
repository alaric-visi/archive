import React, { useState, useEffect, useCallback } from 'react';

type LogoFormat = 'png' | 'webp' | 'jpg';
type LogoTheme = 'auto' | 'light' | 'dark';
type LogoFallback = 'monogram' | '404';
type LogoRedirect = 'follow' | '404';
type Backdrop = 'checker' | 'white' | 'black' | 'slate';
type LookupMode = 'search' | 'direct' | 'bulk';
type DirectKind = 'domain' | 'ticker' | 'crypto' | 'isin' | 'name';

interface LogoSearchResult {
  name?: string;
  domain?: string;
  logo_url?: string;
  identifierType?: DirectKind;
  identifierValue?: string;
}

interface OklchColor {
  l?: number;
  c?: number;
  h?: number;
}

interface BrandColorEntry {
  hex?: string;
  rgb?: string;
  oklch?: string | OklchColor;
  name?: string;
}

function formatOklch(val?: string | OklchColor): string {
  if (!val) return '';
  if (typeof val === 'string') return val;
  if (typeof val === 'object') {
    const l = typeof val.l === 'number' ? val.l.toFixed(2) : '0';
    const c = typeof val.c === 'number' ? val.c.toFixed(2) : '0';
    const h = typeof val.h === 'number' ? Math.round(val.h) : '0';
    return `oklch(${l} ${c} ${h})`;
  }
  return '';
}

interface BrandDescribeData {
  name?: string;
  domain?: string;
  description?: string;
  brandmark?: string | { url?: string };
  colors?: Array<BrandColorEntry | string>;
  socials?: Record<string, string>;
}

const PRESETS = ['Stripe', 'GitHub', 'Spotify', 'Apple', 'Figma', 'OpenAI', 'Cloudflare'];
const DIRECT_PRESETS: Array<{ kind: DirectKind; value: string; label: string }> = [
  { kind: 'domain', value: 'stripe.com', label: 'stripe.com' },
  { kind: 'ticker', value: 'AAPL', label: 'Ticker: AAPL' },
  { kind: 'crypto', value: 'BTC', label: 'Crypto: BTC' },
  { kind: 'isin', value: 'US0378331005', label: 'ISIN: US0378331005' },
  { kind: 'name', value: 'Figma', label: 'Name: Figma' },
];
const DEFAULT_BULK_DOMAINS = 'stripe.com\ngithub.com\nfigma.com\nlinear.app\nvercel.com\nnetlify.com\ncloudflare.com\nnotion.so';
const RECENT_KEY = 'logodev_recent_queries_v1';

interface CdnOptions {
  size: number;
  format: LogoFormat;
  theme: LogoTheme;
  greyscale: boolean;
  retina: boolean;
  fallback: LogoFallback;
  redirect: LogoRedirect;
}

function buildCustomizedLogoUrl(baseUrl: string, opts: CdnOptions): string {
  if (!baseUrl) return '';
  try {
    const parsed = new URL(baseUrl);
    parsed.searchParams.set('size', String(opts.size));
    parsed.searchParams.set('format', opts.format);
    if (opts.theme !== 'auto') {
      parsed.searchParams.set('theme', opts.theme);
    } else {
      parsed.searchParams.delete('theme');
    }
    if (opts.greyscale) {
      parsed.searchParams.set('greyscale', 'true');
    } else {
      parsed.searchParams.delete('greyscale');
    }
    if (opts.retina) {
      parsed.searchParams.set('retina', 'true');
    } else {
      parsed.searchParams.delete('retina');
    }
    parsed.searchParams.set('fallback', opts.fallback);
    if (opts.redirect === '404') {
      parsed.searchParams.set('redirect', '404');
    } else {
      parsed.searchParams.delete('redirect');
    }
    return parsed.toString();
  } catch {
    return baseUrl;
  }
}

function extractPublishableToken(results: LogoSearchResult[]): string | null {
  for (const r of results) {
    if (!r.logo_url) continue;
    try {
      const parsed = new URL(r.logo_url);
      const token = parsed.searchParams.get('token');
      if (token) return token;
    } catch {
      // ignore
    }
  }
  return null;
}

function buildDirectBaseUrl(kind: DirectKind, rawValue: string, pkToken: string): string {
  const clean = rawValue.trim();
  if (!clean) return '';
  if (kind === 'ticker') {
    return `https://img.logo.dev/ticker/${encodeURIComponent(clean.toUpperCase())}?token=${encodeURIComponent(pkToken)}`;
  }
  if (kind === 'crypto') {
    return `https://img.logo.dev/crypto/${encodeURIComponent(clean.toUpperCase())}?token=${encodeURIComponent(pkToken)}`;
  }
  if (kind === 'isin') {
    return `https://img.logo.dev/isin/${encodeURIComponent(clean.toUpperCase())}?token=${encodeURIComponent(pkToken)}`;
  }
  if (kind === 'name') {
    return `https://img.logo.dev/name/${encodeURIComponent(clean)}?token=${encodeURIComponent(pkToken)}`;
  }
  const domain = clean.toLowerCase().replace(/^https?:\/\//i, '').replace(/^www\./, '').split('/')[0];
  return `https://img.logo.dev/${encodeURIComponent(domain)}?token=${encodeURIComponent(pkToken)}`;
}

function backdropStyle(backdrop: Backdrop): React.CSSProperties {
  if (backdrop === 'white') return { backgroundColor: '#ffffff' };
  if (backdrop === 'black') return { backgroundColor: '#09090b' };
  if (backdrop === 'slate') return { backgroundColor: '#1e293b' };
  return {
    backgroundColor: '#e5e7eb',
    backgroundImage:
      'linear-gradient(45deg, #cbd5e1 25%, transparent 25%), linear-gradient(-45deg, #cbd5e1 25%, transparent 25%), linear-gradient(45deg, transparent 75%, #cbd5e1 75%), linear-gradient(-45deg, transparent 75%, #cbd5e1 75%)',
    backgroundSize: '16px 16px',
    backgroundPosition: '0 0, 0 8px, 8px -8px, -8px 0px',
  };
}

export const LogoDevApp: React.FC = () => {
  const [lookupMode, setLookupMode] = useState<LookupMode>('search');
  const [query, setQuery] = useState('');
  const [directKind, setDirectKind] = useState<DirectKind>('domain');
  const [directValue, setDirectValue] = useState('stripe.com');
  const [bulkInput, setBulkInput] = useState(DEFAULT_BULK_DOMAINS);
  const [publishableToken, setPublishableToken] = useState<string | null>(null);

  const [size, setSize] = useState<number>(128);
  const [format, setFormat] = useState<LogoFormat>('png');
  const [theme, setTheme] = useState<LogoTheme>('auto');
  const [greyscale, setGreyscale] = useState<boolean>(false);
  const [retina, setRetina] = useState<boolean>(true);
  const [fallback, setFallback] = useState<LogoFallback>('monogram');
  const [redirectMode, setRedirectMode] = useState<LogoRedirect>('follow');
  const [backdrop, setBackdrop] = useState<Backdrop>('checker');

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [results, setResults] = useState<LogoSearchResult[]>([]);
  const [selected, setSelected] = useState<LogoSearchResult | null>(null);
  const [brandDetail, setBrandDetail] = useState<BrandDescribeData | null>(null);
  const [brandLoading, setBrandLoading] = useState(false);
  const [downloadingUrl, setDownloadingUrl] = useState<string | null>(null);

  const [recent, setRecent] = useState<string[]>([]);
  const [notice, setNotice] = useState<string | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const cdnOpts: CdnOptions = { size, format, theme, greyscale, retina, fallback, redirect: redirectMode };

  const flash = (msg: string) => {
    setNotice(msg);
    setTimeout(() => setNotice(null), 2200);
  };

  const copyText = (text: string, label = 'Copied') => {
    navigator.clipboard.writeText(text);
    flash(label);
  };

  const saveRecent = useCallback((q: string) => {
    setRecent((prev) => {
      const next = [q, ...prev.filter((x) => x.toLowerCase() !== q.toLowerCase())].slice(0, 6);
      try {
        localStorage.setItem(RECENT_KEY, JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  }, []);

  const performSearch = useCallback(
    async (searchQuery?: string) => {
      const clean = (searchQuery ?? query).trim();
      if (!clean) {
        setError('Please enter a company name to search.');
        return;
      }

      setQuery(clean);
      setLoading(true);
      setError(null);
      setSelected(null);
      setBrandDetail(null);
      setFailedImages({});

      if (typeof window !== 'undefined') {
        const params = new URLSearchParams();
        params.set('q', clean);
        window.history.replaceState(window.history.state, '', `${window.location.pathname}?${params.toString()}`);
      }

      saveRecent(clean);

      try {
        const res = await fetch('/api/logo-dev', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({ action: 'search', q: clean }),
        });
        const data = await res.json();
        if (!res.ok || data.error) {
          throw new Error(data?.error?.message || `HTTP ${res.status}`);
        }
        const list: LogoSearchResult[] = Array.isArray(data.results) ? data.results : [];
        setResults(list);
        const pk = extractPublishableToken(list);
        if (pk) setPublishableToken(pk);
      } catch (err: unknown) {
        setResults([]);
        setError(err instanceof Error ? err.message : 'Failed to fetch logos');
      } finally {
        setLoading(false);
      }
    },
    [query, saveRecent]
  );

  const ensurePublishableToken = useCallback(async (): Promise<string> => {
    if (publishableToken) return publishableToken;
    const bootRes = await fetch('/api/logo-dev', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ action: 'search', q: 'stripe' }),
    });
    const bootData = await bootRes.json();
    if (!bootRes.ok || bootData.error) {
      throw new Error(bootData?.error?.message || 'Unable to initialize Logo.dev CDN token');
    }
    const pk = extractPublishableToken(bootData.results || []);
    if (!pk) throw new Error('Could not resolve Logo.dev publishable CDN token.');
    setPublishableToken(pk);
    return pk;
  }, [publishableToken]);

  const inspectBrand = useCallback(async (item: LogoSearchResult) => {
    setSelected(item);
    setBrandDetail(null);

    const identifierType: DirectKind = item.identifierType || 'domain';
    const identifierValue = item.identifierValue || item.domain || '';
    if (!identifierValue) return;
    if (identifierType === 'domain' && !identifierValue.includes('.')) return;

    setBrandLoading(true);
    try {
      const res = await fetch('/api/logo-dev', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          action: 'describe',
          domain: item.domain,
          identifierType,
          identifierValue,
        }),
      });
      if (res.ok) {
        const data = await res.json();
        if (data.brand) setBrandDetail(data.brand);
      }
    } catch {
      // Optional enrichment — fail silently if plan doesn't include Brand API
    } finally {
      setBrandLoading(false);
    }
  }, []);

  const performDirectLookup = useCallback(
    async (kind?: DirectKind, rawVal?: string) => {
      const activeKind = kind ?? directKind;
      const activeVal = (rawVal ?? directValue).trim();
      if (!activeVal) {
        setError('Please enter a domain, stock ticker, crypto symbol, ISIN, or brand name.');
        return;
      }

      setLoading(true);
      setError(null);
      setFailedImages({});

      try {
        const pk = await ensurePublishableToken();
        const baseUrl = buildDirectBaseUrl(activeKind, activeVal, pk);
        const cleanDomain =
          activeKind === 'domain'
            ? activeVal.toLowerCase().replace(/^https?:\/\//i, '').replace(/^www\./, '').split('/')[0]
            : activeVal.toUpperCase();
        const item: LogoSearchResult = {
          name: activeKind === 'domain' || activeKind === 'name' ? activeVal : `${activeKind.toUpperCase()}: ${activeVal.toUpperCase()}`,
          domain: activeKind === 'domain' ? cleanDomain : activeVal,
          logo_url: baseUrl,
          identifierType: activeKind,
          identifierValue: activeKind === 'domain' ? cleanDomain : activeVal,
        };
        setResults([item]);
        inspectBrand(item);
      } catch (err: unknown) {
        setError(err instanceof Error ? err.message : 'Direct lookup failed');
      } finally {
        setLoading(false);
      }
    },
    [directKind, directValue, ensurePublishableToken, inspectBrand]
  );

  const performBulkWall = useCallback(async () => {
    const entries = bulkInput
      .split(/[\n,]+/)
      .map((s) => s.trim().toLowerCase().replace(/^https?:\/\//i, '').replace(/^www\./, '').split('/')[0])
      .filter((s) => s && s.includes('.'));

    const unique = Array.from(new Set(entries)).slice(0, 48);
    if (unique.length === 0) {
      setError('Enter one or more valid domains (comma or newline separated).');
      return;
    }

    setLoading(true);
    setError(null);
    setSelected(null);
    setBrandDetail(null);
    setFailedImages({});

    try {
      const pk = await ensurePublishableToken();
      const built: LogoSearchResult[] = unique.map((d) => ({
        name: d,
        domain: d,
        logo_url: buildDirectBaseUrl('domain', d, pk),
        identifierType: 'domain',
        identifierValue: d,
      }));
      setResults(built);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Failed to build bulk logo wall');
    } finally {
      setLoading(false);
    }
  }, [bulkInput, ensurePublishableToken]);

  const downloadAsset = async (item: LogoSearchResult) => {
    if (!item.logo_url) return;
    const customUrl = buildCustomizedLogoUrl(item.logo_url, cdnOpts);
    const filename = `${(item.domain || item.name || 'logo').replace(/[^a-zA-Z0-9.-]/g, '-')}-${size}px.${format}`;
    setDownloadingUrl(customUrl);
    try {
      const res = await fetch('/api/logo-dev', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'download', url: customUrl, filename }),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const blob = await res.blob();
      const href = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = href;
      a.download = filename;
      a.click();
      URL.revokeObjectURL(href);
      flash(`Downloaded ${filename}`);
    } catch {
      flash('Download failed — try Copy URL');
    } finally {
      setDownloadingUrl(null);
    }
  };

  useEffect(() => {
    try {
      const saved = localStorage.getItem(RECENT_KEY);
      if (saved) setRecent(JSON.parse(saved));
    } catch {
      // ignore
    }

    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      const q = params.get('q');
      if (q) {
        setQuery(q);
        performSearch(q);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const selectedCustomUrl = selected?.logo_url ? buildCustomizedLogoUrl(selected.logo_url, cdnOpts) : '';

  return (
    <div className="w-full mt-0 animate-fade-in text-left font-sans">
      {/* Intro & Mode Switcher */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
        <p className="text-secondary dark:text-secondary-fixed text-sm leading-relaxed max-w-2xl">
          Search brand logos, preview Logo.dev CDN transformations in real time (format, size, light/dark theme,
          greyscale, retina), and export clean embed snippets or direct image downloads.
        </p>

        <div className="inline-flex border border-primary/25 dark:border-on-primary/25 self-start md:self-auto shrink-0">
          {(
            [
              { id: 'search', label: 'Company Search' },
              { id: 'direct', label: 'Direct Lookup' },
              { id: 'bulk', label: 'Bulk Wall' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => {
                setLookupMode(tab.id);
                setError(null);
              }}
              className={`px-3 py-1.5 font-label-mono text-[10px] uppercase tracking-wider transition-colors cursor-pointer ${lookupMode === tab.id
                ? 'bg-primary text-on-primary dark:bg-on-primary dark:text-primary'
                : 'text-primary dark:text-on-primary hover:bg-primary/5 dark:hover:bg-on-primary/5'
                }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Command Bar + Live CDN Customizer */}
      <div className="border border-primary/25 dark:border-on-primary/25 bg-background dark:bg-neutral-950 p-4 mb-6 flex flex-col gap-4">
        {lookupMode === 'search' ? (
          <>
            <div className="flex flex-col sm:flex-row gap-3">
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && performSearch()}
                placeholder="Search company or brand (e.g. Stripe, GitHub, Figma)…"
                aria-label="Company search query"
                className="flex-1 bg-transparent border border-primary/20 dark:border-on-primary/20 focus:border-primary dark:focus:border-on-primary px-3.5 py-2.5 text-sm outline-none text-primary dark:text-on-primary min-w-0 font-mono"
              />
              <button
                type="button"
                onClick={() => performSearch()}
                disabled={loading || !query.trim()}
                className="px-6 py-2.5 bg-primary text-on-primary dark:bg-on-primary dark:text-primary border border-primary dark:border-on-primary font-label-mono text-[11px] font-bold uppercase tracking-widest transition-all shadow-[2px_2px_0px_0px_rgba(0,0,0,0.6)] dark:shadow-[2px_2px_0px_0px_rgba(255,255,255,0.25)] hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px] disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer whitespace-nowrap"
              >
                {loading ? 'Searching…' : 'Search'}
              </button>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="font-label-mono text-[10px] uppercase tracking-widest text-secondary mr-1">Try:</span>
                {PRESETS.map((brand) => (
                  <button
                    key={brand}
                    type="button"
                    onClick={() => performSearch(brand)}
                    className="px-2 py-0.5 border border-primary/15 dark:border-on-primary/15 hover:border-primary dark:hover:border-on-primary font-label-mono text-[10px] text-secondary hover:text-primary dark:hover:text-on-primary transition-colors cursor-pointer"
                  >
                    {brand}
                  </button>
                ))}
              </div>
              {recent.length > 0 && (
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="font-label-mono text-[10px] uppercase tracking-widest text-secondary mr-1">
                    Recent:
                  </span>
                  {recent.map((r) => (
                    <button
                      key={r}
                      type="button"
                      onClick={() => performSearch(r)}
                      className="px-2 py-0.5 bg-primary/[0.04] dark:bg-on-primary/[0.05] hover:bg-primary/10 dark:hover:bg-on-primary/10 font-mono text-[10px] text-secondary hover:text-primary dark:hover:text-on-primary cursor-pointer"
                    >
                      {r}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </>
        ) : lookupMode === 'direct' ? (
          <>
            <div className="flex flex-col lg:flex-row gap-3">
              <div className="inline-flex flex-wrap border border-primary/20 dark:border-on-primary/20 shrink-0">
                {(
                  [
                    { id: 'domain', label: 'Domain' },
                    { id: 'ticker', label: 'Ticker' },
                    { id: 'crypto', label: 'Crypto' },
                    { id: 'isin', label: 'ISIN' },
                    { id: 'name', label: 'Name' },
                  ] as const
                ).map((k) => (
                  <button
                    key={k.id}
                    type="button"
                    onClick={() => setDirectKind(k.id)}
                    className={`px-2.5 py-2 font-label-mono text-[10px] uppercase tracking-wider cursor-pointer transition-colors ${directKind === k.id
                      ? 'bg-primary text-on-primary dark:bg-on-primary dark:text-primary'
                      : 'text-secondary hover:text-primary dark:hover:text-on-primary'
                      }`}
                  >
                    {k.label}
                  </button>
                ))}
              </div>
              <input
                type="text"
                value={directValue}
                onChange={(e) => setDirectValue(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && performDirectLookup()}
                placeholder={
                  directKind === 'ticker'
                    ? 'Stock ticker (e.g. AAPL, NVDA)'
                    : directKind === 'crypto'
                      ? 'Crypto symbol (e.g. BTC, ETH)'
                      : directKind === 'isin'
                        ? 'ISIN code (e.g. US0378331005)'
                        : directKind === 'name'
                          ? 'Brand name (e.g. Figma)'
                          : 'Domain (e.g. stripe.com)'
                }
                aria-label="Direct logo identifier"
                className="flex-1 bg-transparent border border-primary/20 dark:border-on-primary/20 focus:border-primary dark:focus:border-on-primary px-3.5 py-2.5 text-sm outline-none text-primary dark:text-on-primary min-w-0 font-mono"
              />
              <button
                type="button"
                onClick={() => performDirectLookup()}
                disabled={loading || !directValue.trim()}
                className="px-6 py-2.5 bg-primary text-on-primary dark:bg-on-primary dark:text-primary border border-primary dark:border-on-primary font-label-mono text-[11px] font-bold uppercase tracking-widest transition-all shadow-[2px_2px_0px_0px_rgba(0,0,0,0.6)] dark:shadow-[2px_2px_0px_0px_rgba(255,255,255,0.25)] hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px] disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer whitespace-nowrap"
              >
                {loading ? 'Loading…' : 'Fetch Logo'}
              </button>
            </div>
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="font-label-mono text-[10px] uppercase tracking-widest text-secondary mr-1">Try:</span>
              {DIRECT_PRESETS.map((p) => (
                <button
                  key={p.label}
                  type="button"
                  onClick={() => {
                    setDirectKind(p.kind);
                    setDirectValue(p.value);
                    performDirectLookup(p.kind, p.value);
                  }}
                  className="px-2 py-0.5 border border-primary/15 dark:border-on-primary/15 hover:border-primary dark:hover:border-on-primary font-label-mono text-[10px] text-secondary hover:text-primary dark:hover:text-on-primary transition-colors cursor-pointer"
                >
                  {p.label}
                </button>
              ))}
            </div>
          </>
        ) : (
          <div className="flex flex-col gap-3">
            <div className="flex flex-col sm:flex-row gap-3 items-stretch">
              <textarea
                value={bulkInput}
                onChange={(e) => setBulkInput(e.target.value)}
                rows={3}
                placeholder="Paste domains separated by newlines or commas (e.g. stripe.com, github.com, figma.com)…"
                aria-label="Bulk domains list"
                className="flex-1 bg-transparent border border-primary/20 dark:border-on-primary/20 focus:border-primary dark:focus:border-on-primary px-3.5 py-2.5 text-xs outline-none text-primary dark:text-on-primary font-mono resize-y"
              />
              <button
                type="button"
                onClick={performBulkWall}
                disabled={loading || !bulkInput.trim()}
                className="px-6 py-2.5 bg-primary text-on-primary dark:bg-on-primary dark:text-primary border border-primary dark:border-on-primary font-label-mono text-[11px] font-bold uppercase tracking-widest transition-all shadow-[2px_2px_0px_0px_rgba(0,0,0,0.6)] dark:shadow-[2px_2px_0px_0px_rgba(255,255,255,0.25)] hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px] disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer whitespace-nowrap"
              >
                {loading ? 'Building…' : 'Build Wall'}
              </button>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2 font-label-mono text-[10px] text-secondary">
              <span>Up to 48 domains · applies all CDN format, size, theme &amp; greyscale settings below</span>
              {results.length > 0 && (
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      const urls = results
                        .map((r) => (r.logo_url ? buildCustomizedLogoUrl(r.logo_url, cdnOpts) : ''))
                        .filter(Boolean)
                        .join('\n');
                      copyText(urls, `Copied ${results.length} URLs`);
                    }}
                    className="px-2.5 py-1 border border-primary/20 dark:border-on-primary/20 hover:border-primary dark:hover:border-on-primary text-primary dark:text-on-primary uppercase cursor-pointer"
                  >
                    Copy All URLs
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      const tags = results
                        .map((r) => {
                          const u = r.logo_url ? buildCustomizedLogoUrl(r.logo_url, cdnOpts) : '';
                          return u ? `<img src="${u}" alt="${r.name || r.domain} logo" width="${size}" height="${size}" />` : '';
                        })
                        .filter(Boolean)
                        .join('\n');
                      copyText(tags, `Copied ${results.length} HTML tags`);
                    }}
                    className="px-2.5 py-1 border border-primary/20 dark:border-on-primary/20 hover:border-primary dark:hover:border-on-primary text-primary dark:text-on-primary uppercase cursor-pointer"
                  >
                    Copy All HTML
                  </button>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Live CDN Options Strip */}
        <div className="flex flex-wrap items-center justify-between gap-4 pt-3 border-t border-primary/10 dark:border-on-primary/10">
          <div className="flex flex-wrap items-center gap-4">
            {/* Format */}
            <div className="flex items-center gap-1.5">
              <span className="font-label-mono text-[10px] uppercase tracking-widest text-secondary">Format</span>
              <div className="inline-flex border border-primary/20 dark:border-on-primary/20">
                {(['png', 'webp', 'jpg'] as const).map((f) => (
                  <button
                    key={f}
                    type="button"
                    onClick={() => setFormat(f)}
                    className={`px-2 py-0.5 font-label-mono text-[10px] uppercase cursor-pointer ${format === f
                      ? 'bg-primary text-on-primary dark:bg-on-primary dark:text-primary'
                      : 'text-secondary hover:text-primary dark:hover:text-on-primary'
                      }`}
                  >
                    {f}
                  </button>
                ))}
              </div>
            </div>

            {/* Size */}
            <div className="flex items-center gap-1.5">
              <span className="font-label-mono text-[10px] uppercase tracking-widest text-secondary">Size</span>
              <div className="inline-flex border border-primary/20 dark:border-on-primary/20">
                {[64, 128, 256, 512].map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setSize(s)}
                    className={`px-2 py-0.5 font-label-mono text-[10px] tabular-nums cursor-pointer ${size === s
                      ? 'bg-primary text-on-primary dark:bg-on-primary dark:text-primary'
                      : 'text-secondary hover:text-primary dark:hover:text-on-primary'
                      }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            {/* Theme */}
            <div className="flex items-center gap-1.5">
              <span className="font-label-mono text-[10px] uppercase tracking-widest text-secondary">Theme</span>
              <div className="inline-flex border border-primary/20 dark:border-on-primary/20">
                {(['auto', 'light', 'dark'] as const).map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setTheme(t)}
                    className={`px-2 py-0.5 font-label-mono text-[10px] uppercase cursor-pointer ${theme === t
                      ? 'bg-primary text-on-primary dark:bg-on-primary dark:text-primary'
                      : 'text-secondary hover:text-primary dark:hover:text-on-primary'
                      }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            {/* Toggles */}
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setGreyscale((v) => !v)}
                className={`px-2 py-0.5 border font-label-mono text-[10px] uppercase cursor-pointer ${greyscale
                  ? 'border-primary dark:border-on-primary bg-primary text-on-primary dark:bg-on-primary dark:text-primary'
                  : 'border-primary/20 dark:border-on-primary/20 text-secondary'
                  }`}
              >
                Greyscale
              </button>
              <button
                type="button"
                onClick={() => setRetina((v) => !v)}
                className={`px-2 py-0.5 border font-label-mono text-[10px] uppercase cursor-pointer ${retina
                  ? 'border-primary dark:border-on-primary bg-primary text-on-primary dark:bg-on-primary dark:text-primary'
                  : 'border-primary/20 dark:border-on-primary/20 text-secondary'
                  }`}
              >
                Retina 2x
              </button>
              <button
                type="button"
                onClick={() => setFallback((v) => (v === 'monogram' ? '404' : 'monogram'))}
                className="px-2 py-0.5 border border-primary/20 dark:border-on-primary/20 font-label-mono text-[10px] uppercase text-secondary hover:text-primary dark:hover:text-on-primary cursor-pointer"
                title="Fallback behavior when logo is missing"
              >
                Fallback: {fallback}
              </button>
              <button
                type="button"
                onClick={() => setRedirectMode((v) => (v === 'follow' ? '404' : 'follow'))}
                className={`px-2 py-0.5 border font-label-mono text-[10px] uppercase cursor-pointer ${redirectMode === '404'
                  ? 'border-primary dark:border-on-primary bg-primary text-on-primary dark:bg-on-primary dark:text-primary'
                  : 'border-primary/20 dark:border-on-primary/20 text-secondary hover:text-primary dark:hover:text-on-primary'
                  }`}
                title="Set redirect=404 to reject redirected domains"
              >
                Redirect: {redirectMode}
              </button>
            </div>
          </div>

          {/* Preview Backdrop Switcher */}
          <div className="flex items-center gap-2">
            {notice && (
              <span className="font-label-mono text-[10px] uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                {notice}
              </span>
            )}
            <span className="font-label-mono text-[10px] uppercase tracking-widest text-secondary">Surface</span>
            <div className="inline-flex border border-primary/20 dark:border-on-primary/20">
              {(
                [
                  { id: 'checker', label: 'Grid' },
                  { id: 'white', label: 'White' },
                  { id: 'black', label: 'Black' },
                  { id: 'slate', label: 'Slate' },
                ] as const
              ).map((b) => (
                <button
                  key={b.id}
                  type="button"
                  onClick={() => setBackdrop(b.id)}
                  className={`px-2 py-0.5 font-label-mono text-[10px] uppercase cursor-pointer ${backdrop === b.id
                    ? 'bg-primary text-on-primary dark:bg-on-primary dark:text-primary'
                    : 'text-secondary hover:text-primary dark:hover:text-on-primary'
                    }`}
                >
                  {b.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Error */}
      {error && (
        <div className="mb-6 p-4 border border-rose-600/40 bg-rose-500/10 text-rose-700 dark:text-rose-400 text-sm">
          {error}
        </div>
      )}

      {/* Brand Inspector Drawer */}
      {selected && selected.logo_url && (
        <div className="border border-primary/35 dark:border-on-primary/35 bg-background dark:bg-neutral-950 p-5 mb-6">
          <div className="flex flex-wrap items-start justify-between gap-4 pb-4 mb-5 border-b border-primary/15 dark:border-on-primary/15">
            <div>
              <div className="font-label-mono text-[10px] uppercase tracking-widest text-secondary">
                Brand Inspector
              </div>
              <div className="flex flex-wrap items-baseline gap-3 mt-1">
                <h3 className="text-lg font-bold text-primary dark:text-on-primary">{selected.name || 'Brand'}</h3>
                {selected.domain && (
                  <span className="font-mono text-xs text-secondary">{selected.domain}</span>
                )}
              </div>
            </div>
            <button
              type="button"
              onClick={() => {
                setSelected(null);
                setBrandDetail(null);
              }}
              className="px-3 py-1 border border-primary/25 dark:border-on-primary/25 hover:border-primary dark:hover:border-on-primary font-label-mono text-[10px] uppercase cursor-pointer"
            >
              Close
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Large Live Preview + Variant Strip */}
            <div className="lg:col-span-5 flex flex-col gap-3">
              <div
                className="h-52 border border-primary/20 dark:border-on-primary/20 flex items-center justify-center p-6"
                style={backdropStyle(backdrop)}
              >
                <img
                  src={selectedCustomUrl}
                  alt={`${selected.name || selected.domain} logo`}
                  className="max-h-full max-w-full object-contain"
                />
              </div>

              {/* Light / Dark / Greyscale Variant Strip */}
              <div className="grid grid-cols-3 gap-2">
                {[
                  {
                    label: 'Light',
                    bg: '#ffffff',
                    url: buildCustomizedLogoUrl(selected.logo_url, { ...cdnOpts, theme: 'light', greyscale: false, size: 128 }),
                  },
                  {
                    label: 'Dark',
                    bg: '#09090b',
                    url: buildCustomizedLogoUrl(selected.logo_url, { ...cdnOpts, theme: 'dark', greyscale: false, size: 128 }),
                  },
                  {
                    label: 'Mono',
                    bg: '#f1f5f9',
                    url: buildCustomizedLogoUrl(selected.logo_url, { ...cdnOpts, greyscale: true, size: 128 }),
                  },
                ].map((v) => (
                  <div key={v.label} className="border border-primary/15 dark:border-on-primary/15 overflow-hidden">
                    <div
                      className="h-16 flex items-center justify-center p-2"
                      style={{ backgroundColor: v.bg }}
                    >
                      <img src={v.url} alt={`${selected.name} ${v.label}`} className="max-h-10 max-w-full object-contain" />
                    </div>
                    <div className="px-2 py-1 text-center font-label-mono text-[9px] uppercase tracking-wider text-secondary border-t border-primary/10 dark:border-on-primary/10">
                      {v.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Export Snippets + Optional Brand Metadata */}
            <div className="lg:col-span-7 flex flex-col gap-4 min-w-0">
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  disabled={downloadingUrl === selectedCustomUrl}
                  onClick={() => downloadAsset(selected)}
                  className="px-4 py-2 bg-primary text-on-primary dark:bg-on-primary dark:text-primary border border-primary dark:border-on-primary font-label-mono text-[10px] font-bold uppercase tracking-wider cursor-pointer disabled:opacity-50"
                >
                  {downloadingUrl === selectedCustomUrl
                    ? 'Downloading…'
                    : `Download ${format.toUpperCase()} (${size}px)`}
                </button>
                <button
                  type="button"
                  onClick={() => copyText(selectedCustomUrl, 'CDN URL copied')}
                  className="px-3 py-2 border border-primary/25 dark:border-on-primary/25 hover:border-primary dark:hover:border-on-primary font-label-mono text-[10px] uppercase tracking-wider cursor-pointer"
                >
                  Copy CDN URL
                </button>
                <button
                  type="button"
                  onClick={() =>
                    copyText(
                      `<img src="${selectedCustomUrl}" alt="${selected.name || selected.domain} logo" width="${size}" height="${size}" />`,
                      'HTML <img> copied'
                    )
                  }
                  className="px-3 py-2 border border-primary/25 dark:border-on-primary/25 hover:border-primary dark:hover:border-on-primary font-label-mono text-[10px] uppercase tracking-wider cursor-pointer"
                >
                  Copy HTML
                </button>
                <button
                  type="button"
                  onClick={() =>
                    copyText(
                      `<img src="${selectedCustomUrl}" alt="${selected.name || selected.domain} logo" width={${size}} height={${size}} className="object-contain" />`,
                      'React JSX copied'
                    )
                  }
                  className="px-3 py-2 border border-primary/25 dark:border-on-primary/25 hover:border-primary dark:hover:border-on-primary font-label-mono text-[10px] uppercase tracking-wider cursor-pointer"
                >
                  Copy JSX
                </button>
              </div>

              <div className="border border-primary/15 dark:border-on-primary/15 p-3 bg-primary/[0.02] dark:bg-on-primary/[0.02]">
                <div className="font-label-mono text-[9px] uppercase tracking-widest text-secondary mb-1">
                  Active CDN URL
                </div>
                <div className="font-mono text-[11px] text-primary dark:text-on-primary break-all">
                  {selectedCustomUrl}
                </div>
              </div>

              {/* Optional Brand Describe Metadata */}
              {brandLoading && (
                <div className="font-label-mono text-[10px] uppercase tracking-wider text-secondary">
                  Checking brand profile metadata…
                </div>
              )}
              {brandDetail && (
                <div className="border border-primary/15 dark:border-on-primary/15 p-4 flex flex-col gap-3">
                  {typeof brandDetail.description === 'string' && brandDetail.description.trim().length > 0 && (
                    <div>
                      <div className="font-label-mono text-[9px] uppercase tracking-widest text-secondary mb-1">
                        Description
                      </div>
                      <p className="text-xs text-primary dark:text-on-primary leading-relaxed">
                        {brandDetail.description}
                      </p>
                    </div>
                  )}

                  {(() => {
                    const bmUrl =
                      typeof brandDetail.brandmark === 'string'
                        ? brandDetail.brandmark
                        : typeof brandDetail.brandmark?.url === 'string'
                          ? brandDetail.brandmark.url
                          : '';
                    if (!bmUrl) return null;
                    return (
                      <div>
                        <div className="font-label-mono text-[9px] uppercase tracking-widest text-secondary mb-1.5">
                          Wide Brandmark Lockup
                        </div>
                        <div
                          className="h-20 border border-primary/15 dark:border-on-primary/15 flex items-center justify-center p-3"
                          style={backdropStyle(backdrop)}
                        >
                          <img src={bmUrl} alt={`${selected.name} brandmark`} className="max-h-full max-w-full object-contain" />
                        </div>
                      </div>
                    );
                  })()}

                  {Array.isArray(brandDetail.colors) && brandDetail.colors.length > 0 && (
                    <div>
                      <div className="font-label-mono text-[9px] uppercase tracking-widest text-secondary mb-1.5">
                        Brand Palette (Click to Copy)
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {brandDetail.colors.map((c, idx) => {
                          const hex = typeof c === 'string' ? c : typeof c?.hex === 'string' ? c.hex : '';
                          const oklch = typeof c === 'string' ? '' : formatOklch(c?.oklch);
                          if (!hex) return null;
                          return (
                            <button
                              key={`${hex}-${idx}`}
                              type="button"
                              onClick={() => copyText(hex, `Copied ${hex}`)}
                              className="inline-flex items-center gap-1.5 px-2 py-1 border border-primary/20 dark:border-on-primary/20 font-mono text-[11px] cursor-pointer hover:border-primary dark:hover:border-on-primary"
                              title={oklch ? `${hex} · ${oklch}` : hex}
                            >
                              <span
                                className="inline-block w-3 h-3 border border-black/20"
                                style={{ backgroundColor: hex }}
                              />
                              <span>{hex}</span>
                              {oklch && <span className="text-[10px] text-secondary hidden sm:inline">{oklch}</span>}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {brandDetail.socials &&
                    typeof brandDetail.socials === 'object' &&
                    !Array.isArray(brandDetail.socials) &&
                    Object.keys(brandDetail.socials).length > 0 && (
                    <div>
                      <div className="font-label-mono text-[9px] uppercase tracking-widest text-secondary mb-1.5">
                        Social Profiles
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {Object.entries(brandDetail.socials)
                          .filter(([, href]) => typeof href === 'string' && href.trim().length > 0)
                          .map(([platform, href]) => (
                            <a
                              key={platform}
                              href={href.startsWith('http') ? href : `https://${href}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="px-2 py-0.5 border border-primary/20 dark:border-on-primary/20 hover:border-primary dark:hover:border-on-primary font-label-mono text-[10px] uppercase tracking-wider text-primary dark:text-on-primary transition-colors"
                            >
                              {platform} ↗
                            </a>
                          ))}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Loading Skeleton */}
      {loading && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 animate-pulse">
          {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
            <div
              key={i}
              className="h-64 border border-primary/15 dark:border-on-primary/15 bg-primary/[0.03] dark:bg-on-primary/[0.03]"
            />
          ))}
        </div>
      )}

      {/* Results Grid */}
      {!loading && results.length > 0 && (
        <div>
          <div className="font-label-mono text-[10px] uppercase tracking-widest text-secondary mb-3">
            {results.length} {results.length === 1 ? 'Result' : 'Results'} · {format.toUpperCase()} {size}px
            {retina ? ' @2x' : ''}
            {greyscale ? ' · Greyscale' : ''}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 pb-8">
            {results.map((item, idx) => {
              const name = item.name || 'Unknown';
              const domain = item.domain || '';
              const customUrl = item.logo_url ? buildCustomizedLogoUrl(item.logo_url, cdnOpts) : '';
              const isSelected = selected?.domain === item.domain && selected?.name === item.name;
              const imgKey = `${customUrl}-${idx}`;

              return (
                <div
                  key={`${domain}-${idx}`}
                  className={`border bg-background dark:bg-neutral-950 flex flex-col transition-colors ${isSelected
                    ? 'border-primary dark:border-on-primary'
                    : 'border-primary/20 dark:border-on-primary/20 hover:border-primary/60 dark:hover:border-on-primary/60'
                    }`}
                >
                  <button
                    type="button"
                    onClick={() => inspectBrand(item)}
                    className="h-40 w-full flex items-center justify-center p-5 border-b border-primary/15 dark:border-on-primary/15 cursor-pointer"
                    style={backdropStyle(backdrop)}
                    title={`Inspect ${name}`}
                  >
                    {customUrl && !failedImages[imgKey] ? (
                      <img
                        src={customUrl}
                        alt={`${name} logo`}
                        className="max-h-24 max-w-[160px] object-contain block"
                        onError={() => setFailedImages((prev) => ({ ...prev, [imgKey]: true }))}
                      />
                    ) : (
                      <span className="font-label-mono text-[10px] uppercase tracking-wider text-neutral-500">
                        404 · No Logo
                      </span>
                    )}
                  </button>

                  <div className="p-4 flex flex-col flex-1">
                    <div className="font-semibold text-sm text-primary dark:text-on-primary truncate">{name}</div>
                    <div className="font-mono text-xs text-secondary truncate mb-4">{domain || '—'}</div>

                    <div className="mt-auto grid grid-cols-3 gap-1.5">
                      <button
                        type="button"
                        onClick={() => inspectBrand(item)}
                        className="px-2 py-1.5 border border-primary/20 dark:border-on-primary/20 hover:border-primary dark:hover:border-on-primary font-label-mono text-[10px] uppercase cursor-pointer transition-colors"
                      >
                        Inspect
                      </button>
                      <button
                        type="button"
                        onClick={() => customUrl && copyText(customUrl, 'CDN URL copied')}
                        className="px-2 py-1.5 border border-primary/20 dark:border-on-primary/20 hover:border-primary dark:hover:border-on-primary font-label-mono text-[10px] uppercase cursor-pointer transition-colors"
                      >
                        Copy
                      </button>
                      <button
                        type="button"
                        onClick={() => downloadAsset(item)}
                        className="px-2 py-1.5 bg-primary text-on-primary dark:bg-on-primary dark:text-primary font-label-mono text-[10px] uppercase cursor-pointer hover:opacity-90 transition-opacity"
                      >
                        Save
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Empty State */}
      {!loading && !error && results.length === 0 && (
        <div className="border border-dashed border-primary/20 dark:border-on-primary/20 p-10 text-center">
          <div className="font-label-mono text-[11px] uppercase tracking-widest text-primary dark:text-on-primary mb-2">
            Ready to Explore Brand Logos
          </div>
          <p className="text-sm text-secondary max-w-md mx-auto">
            Search any company name above—or switch to Direct Lookup for domains, stock tickers, and crypto symbols.
          </p>
        </div>
      )}
    </div>
  );
};
