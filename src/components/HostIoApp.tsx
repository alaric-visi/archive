import React, { useState, useEffect, useCallback } from 'react';

type ViewMode = 'single' | 'compare' | 'reverse';

interface HostIpInfo {
  city?: string;
  region?: string;
  country?: string;
  loc?: string;
  timezone?: string;
  asn?: {
    asn?: string;
    name?: string;
    domain?: string;
    route?: string;
    type?: string;
  };
}

interface HostRelatedEntry {
  value: string;
  count: number;
}

interface HostFullResponse {
  domain?: string;
  web?: {
    domain?: string;
    rank?: number;
    url?: string;
    ip?: string;
    date?: string;
    length?: number;
    encoding?: string;
    title?: string;
    description?: string;
    copyright?: string;
    server?: string;
    language?: string;
    redirect?: string;
    email?: string;
    facebook?: string;
    twitter?: string;
    instagram?: string;
    linkedin?: string;
    youtube?: string;
    googleanalytics?: string;
    gtm?: string;
    adsense?: string;
    links?: string[];
    error?: string;
  };
  dns?: {
    domain?: string;
    a?: string[];
    aaaa?: string[];
    mx?: string[];
    ns?: string[];
    error?: string;
  };
  ipinfo?: Record<string, HostIpInfo>;
  related?: Record<string, HostRelatedEntry[]>;
  _meta?: { action: string; requested: string; queriedAt: string };
  error?: { code?: string; message: string };
}

interface PivotResponse {
  field?: string;
  value?: string;
  domains?: string[];
  total?: number;
  error?: { code?: string; message: string };
}

const PRESETS = ['github.com', 'cloudflare.com', 'bbc.co.uk', 'stripe.com'];
const RECENT_STORAGE_KEY = 'hostio_recent_domains_v1';

const PIVOTABLE_FIELDS = new Set([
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

const FIELD_LABELS: Record<string, string> = {
  ip: 'IP Address',
  asn: 'ASN',
  ns: 'Nameserver',
  mx: 'Mail Server (MX)',
  backlinks: 'Backlinks',
  redirects: 'Redirects',
  adsense: 'Google AdSense',
  googleanalytics: 'Google Analytics',
  gtm: 'Google Tag Manager',
  email: 'Email',
  facebook: 'Facebook',
  twitter: 'Twitter / X',
  instagram: 'Instagram',
  linkedin: 'LinkedIn',
  youtube: 'YouTube',
  links: 'Outbound Links',
};

const REVERSE_FIELDS: Array<{ id: string; label: string; placeholder: string }> = [
  { id: 'ip', label: 'IP Address', placeholder: 'e.g. 1.1.1.1' },
  { id: 'asn', label: 'ASN', placeholder: 'e.g. AS13335' },
  { id: 'ns', label: 'Nameserver (NS)', placeholder: 'e.g. ns1.cloudflare.com' },
  { id: 'mx', label: 'Mail Server (MX)', placeholder: 'e.g. aspmx.l.google.com' },
  { id: 'backlinks', label: 'Backlinks', placeholder: 'e.g. github.com' },
  { id: 'redirects', label: 'Redirects', placeholder: 'e.g. google.com' },
  { id: 'googleanalytics', label: 'Google Analytics', placeholder: 'e.g. UA-123456-1' },
  { id: 'gtm', label: 'Google Tag Manager', placeholder: 'e.g. GTM-XXXXXXX' },
  { id: 'adsense', label: 'Google AdSense', placeholder: 'e.g. pub-1234567890' },
  { id: 'email', label: 'Email', placeholder: 'e.g. admin@example.com' },
  { id: 'twitter', label: 'Twitter / X', placeholder: 'e.g. github' },
  { id: 'facebook', label: 'Facebook', placeholder: 'e.g. github' },
  { id: 'instagram', label: 'Instagram', placeholder: 'e.g. github' },
];

const REVERSE_PRESETS = [
  { field: 'ip', value: '1.1.1.1', label: 'IP: 1.1.1.1' },
  { field: 'asn', value: 'AS13335', label: 'ASN: AS13335' },
  { field: 'ns', value: 'ns1.cloudflare.com', label: 'NS: ns1.cloudflare.com' },
  { field: 'backlinks', value: 'github.com', label: 'Backlinks: github.com' },
];

function cleanDomainInput(raw: string): string {
  const trimmed = raw.trim().toLowerCase();
  if (!trimmed) return '';
  const withProto = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
  try {
    const parsed = new URL(withProto);
    return parsed.hostname.replace(/^www\./, '');
  } catch {
    return trimmed.replace(/^https?:\/\//i, '').replace(/^www\./, '').split('/')[0];
  }
}

function formatDate(iso?: string): string {
  if (!iso) return 'N/A';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toISOString().replace('T', ' ').slice(0, 16) + ' UTC';
}

function formatBytes(len?: number): string {
  if (!len || !Number.isFinite(len)) return '—';
  if (len >= 1024 * 1024) return `${(len / (1024 * 1024)).toFixed(2)} MB`;
  if (len >= 1024) return `${(len / 1024).toFixed(1)} KB`;
  return `${len} B`;
}

async function fetchFullDomain(domain: string): Promise<HostFullResponse> {
  const res = await fetch('/api/host', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({ action: 'full', domain }),
  });
  return res.json().catch(() => ({
    error: { code: 'PARSE_ERROR', message: `HTTP ${res.status} — Invalid JSON response.` },
  }));
}

async function fetchPivotDomains(field: string, value: string, page = 0): Promise<PivotResponse> {
  const res = await fetch('/api/host', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({ action: 'domains', field, value, limit: 20, page }),
  });
  return res.json().catch(() => ({
    error: { code: 'PARSE_ERROR', message: `HTTP ${res.status} — Invalid JSON response.` },
  }));
}

function extractPrimaryIpInfo(data?: HostFullResponse | null): { ip?: string; info?: HostIpInfo } {
  if (!data?.ipinfo) return {};
  const entries = Object.entries(data.ipinfo);
  if (entries.length === 0) return {};
  if (data.web?.ip && data.ipinfo[data.web.ip]) {
    return { ip: data.web.ip, info: data.ipinfo[data.web.ip] };
  }
  return { ip: entries[0][0], info: entries[0][1] };
}

/* ───────────────────────────────────────────────────────────────────────────
   Subcomponent: Key-Value Row
   ─────────────────────────────────────────────────────────────────────────── */
const MetaRow: React.FC<{
  label: string;
  children: React.ReactNode;
}> = ({ label, children }) => (
  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-1 sm:gap-4 py-2.5 border-b border-line last:border-0">
    <span className="text-label text-muted shrink-0 sm:pt-0.5">
      {label}
    </span>
    <div className="text-xs text-ink sm:text-right break-words min-w-0 flex-1">
      {children}
    </div>
  </div>
);

/* ───────────────────────────────────────────────────────────────────────────
   Subcomponent: Side-by-Side Domain Comparison
   ─────────────────────────────────────────────────────────────────────────── */
const DomainComparisonView: React.FC<{
  domainA: string;
  domainB: string;
  resA: HostFullResponse;
  resB: HostFullResponse;
  onPivot: (field: string, value: string) => void;
}> = ({ domainA, domainB, resA, resB, onPivot }) => {
  const ipA = extractPrimaryIpInfo(resA);
  const ipB = extractPrimaryIpInfo(resB);

  const sharedAsn =
    ipA.info?.asn?.asn && ipB.info?.asn?.asn && ipA.info.asn.asn === ipB.info.asn.asn
      ? ipA.info.asn.asn
      : null;
  const nsA = new Set((resA.dns?.ns || []).map((s) => s.toLowerCase()));
  const sharedNs = (resB.dns?.ns || []).filter((s) => nsA.has(s.toLowerCase()));
  const ipsA = new Set([...(resA.dns?.a || []), ...(resA.dns?.aaaa || [])]);
  const sharedIps = [...(resB.dns?.a || []), ...(resB.dns?.aaaa || [])].filter((ip) => ipsA.has(ip));
  const mxA = new Set((resA.dns?.mx || []).map((s) => s.toLowerCase()));
  const sharedMx = (resB.dns?.mx || []).filter((s) => mxA.has(s.toLowerCase()));

  const totalRelated = (d: HostFullResponse, key: string) =>
    (d.related?.[key] || []).reduce((sum, item) => sum + (item.count || 0), 0);

  const rows = [
    {
      label: 'Global Rank',
      a: resA.web?.rank ? `#${resA.web.rank.toLocaleString()}` : '—',
      b: resB.web?.rank ? `#${resB.web.rank.toLocaleString()}` : '—',
    },
    {
      label: 'Primary IP',
      a: ipA.ip || resA.web?.ip || '—',
      b: ipB.ip || resB.web?.ip || '—',
      shared: sharedIps.length > 0,
    },
    {
      label: 'ASN / Network',
      a: ipA.info?.asn ? `${ipA.info.asn.asn} (${ipA.info.asn.name || '—'})` : '—',
      b: ipB.info?.asn ? `${ipB.info.asn.asn} (${ipB.info.asn.name || '—'})` : '—',
      shared: !!sharedAsn,
    },
    {
      label: 'Location',
      a: [ipA.info?.city, ipA.info?.country].filter(Boolean).join(', ') || '—',
      b: [ipB.info?.city, ipB.info?.country].filter(Boolean).join(', ') || '—',
    },
    {
      label: 'Web Server',
      a: resA.web?.server || '—',
      b: resB.web?.server || '—',
    },
    {
      label: 'Nameservers (NS)',
      a: (resA.dns?.ns || []).slice(0, 2).join(', ') || '—',
      b: (resB.dns?.ns || []).slice(0, 2).join(', ') || '—',
      shared: sharedNs.length > 0,
    },
    {
      label: 'Mail Servers (MX)',
      a: (resA.dns?.mx || []).slice(0, 2).join(', ') || '—',
      b: (resB.dns?.mx || []).slice(0, 2).join(', ') || '—',
      shared: sharedMx.length > 0,
    },
    {
      label: 'Backlinks Count',
      a: totalRelated(resA, 'backlinks') ? totalRelated(resA, 'backlinks').toLocaleString() : '—',
      b: totalRelated(resB, 'backlinks') ? totalRelated(resB, 'backlinks').toLocaleString() : '—',
    },
  ];

  const hasOverlap = !!(sharedAsn || sharedNs.length || sharedIps.length || sharedMx.length);

  return (
    <div className="flex flex-col gap-5">
      {hasOverlap && (
        <div className="border border-emerald-600/40 bg-emerald-500/[0.06] px-4 py-3 flex flex-wrap items-center gap-2 text-xs rounded-lg">
          <span className="text-label font-bold text-emerald-700 dark:text-emerald-400">
            Shared Infrastructure Detected
          </span>
          {sharedAsn && (
            <button
              type="button"
              onClick={() => onPivot('asn', sharedAsn)}
              className="px-2 py-0.5 border border-emerald-600/40 font-mono text-xs hover:bg-emerald-500/15 cursor-pointer rounded-lg"
            >
              ASN: {sharedAsn}
            </button>
          )}
          {sharedIps.slice(0, 2).map((ip) => (
            <button
              key={ip}
              type="button"
              onClick={() => onPivot('ip', ip)}
              className="px-2 py-0.5 border border-emerald-600/40 font-mono text-xs hover:bg-emerald-500/15 cursor-pointer rounded-lg"
            >
              IP: {ip}
            </button>
          ))}
          {sharedNs.slice(0, 2).map((ns) => (
            <button
              key={ns}
              type="button"
              onClick={() => onPivot('ns', ns)}
              className="px-2 py-0.5 border border-emerald-600/40 font-mono text-xs hover:bg-emerald-500/15 cursor-pointer rounded-lg"
            >
              NS: {ns}
            </button>
          ))}
        </div>
      )}

      <div className="border border-line overflow-x-auto bg-panel rounded-lg">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-line text-label text-muted">
              <th className="py-3 px-4 w-44">Attribute</th>
              <th className="py-3 px-4">{domainA}</th>
              <th className="py-3 px-4">{domainB}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line text-xs">
            {rows.map((r) => (
              <tr key={r.label} className="hover:bg-ink/[0.02]">
                <td className="py-3 px-4 text-label text-muted">
                  <div className="flex items-center gap-2">
                    <span>{r.label}</span>
                    {r.shared && (
                      <span className="px-1.5 py-0.5 border border-emerald-600/40 text-emerald-700 dark:text-emerald-400 text-xs rounded-lg">
                        Match
                      </span>
                    )}
                  </div>
                </td>
                <td className="py-3 px-4 font-mono text-ink break-words">{r.a}</td>
                <td className="py-3 px-4 font-mono text-ink break-words">{r.b}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

/* ───────────────────────────────────────────────────────────────────────────
   Main Component: HostIoApp
   ─────────────────────────────────────────────────────────────────────────── */
export const HostIoApp: React.FC = () => {
  const [viewMode, setViewMode] = useState<ViewMode>('single');
  const [domain, setDomain] = useState('github.com');
  const [domainB, setDomainB] = useState('cloudflare.com');
  const [reverseField, setReverseField] = useState('ip');
  const [reverseValue, setReverseValue] = useState('1.1.1.1');

  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [result, setResult] = useState<HostFullResponse | null>(null);
  const [compareResults, setCompareResults] = useState<{
    domainA: string;
    domainB: string;
    resA: HostFullResponse;
    resB: HostFullResponse;
  } | null>(null);

  // Reverse-lookup pivot drawer state
  const [pivotQuery, setPivotQuery] = useState<{ field: string; value: string; page: number } | null>(null);
  const [pivotLoading, setPivotLoading] = useState(false);
  const [pivotData, setPivotData] = useState<PivotResponse | null>(null);

  const [recent, setRecent] = useState<string[]>([]);
  const [notice, setNotice] = useState<string | null>(null);
  const [showAllLinks, setShowAllLinks] = useState(false);
  const [showRawJson, setShowRawJson] = useState(false);

  const flash = (msg: string) => {
    setNotice(msg);
    setTimeout(() => setNotice(null), 2200);
  };

  const copyText = (text: string, label = 'Copied') => {
    navigator.clipboard.writeText(text);
    flash(label);
  };

  const saveRecent = useCallback((d: string) => {
    setRecent((prev) => {
      const next = [d, ...prev.filter((x) => x !== d)].slice(0, 6);
      try {
        localStorage.setItem(RECENT_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // ignore storage errors
      }
      return next;
    });
  }, []);

  const runAnalysis = useCallback(
    async (opts?: { targetA?: string; targetB?: string; nextMode?: ViewMode }) => {
      const activeMode = opts?.nextMode ?? viewMode;
      const cleanA = cleanDomainInput(opts?.targetA ?? domain);
      const cleanB = cleanDomainInput(opts?.targetB ?? domainB);

      if (!cleanA || !cleanA.includes('.')) {
        setErrorMsg('Please enter a valid domain name (e.g. github.com).');
        return;
      }
      if (activeMode === 'compare' && (!cleanB || !cleanB.includes('.'))) {
        setErrorMsg('Please enter a valid second domain to compare.');
        return;
      }

      setDomain(cleanA);
      if (activeMode === 'compare') setDomainB(cleanB);
      setErrorMsg(null);
      setShowAllLinks(false);
      setPivotQuery(null);
      setPivotData(null);
      setLoading(true);

      if (typeof window !== 'undefined') {
        const params = new URLSearchParams();
        params.set('domain', cleanA);
        if (activeMode === 'compare') {
          params.set('mode', 'compare');
          params.set('domainB', cleanB);
        }
        window.history.replaceState(null, '', `${window.location.pathname}?${params.toString()}`);
      }

      saveRecent(cleanA);

      try {
        if (activeMode === 'single') {
          const res = await fetchFullDomain(cleanA);
          setResult(res);
          setCompareResults(null);
        } else {
          const [resA, resB] = await Promise.all([fetchFullDomain(cleanA), fetchFullDomain(cleanB)]);
          setResult(null);
          setCompareResults({ domainA: cleanA, domainB: cleanB, resA, resB });
        }
      } catch (err: unknown) {
        const message = err instanceof Error ? err.message : 'Network error';
        setErrorMsg(`Request failed: ${message}`);
      } finally {
        setLoading(false);
      }
    },
    [viewMode, domain, domainB, saveRecent]
  );

  const runPivot = useCallback(async (field: string, value: string, page = 0) => {
    const cleanField = field.toLowerCase();
    if (!PIVOTABLE_FIELDS.has(cleanField) || !value) return;
    setPivotQuery({ field: cleanField, value, page });
    setPivotLoading(true);
    setPivotData(null);
    try {
      const res = await fetchPivotDomains(cleanField, value, page);
      setPivotData(res);
    } catch (err: unknown) {
      setPivotData({
        error: { message: err instanceof Error ? err.message : 'Reverse lookup failed' },
      });
    } finally {
      setPivotLoading(false);
    }
  }, []);

  // Hydrate recent queries & URL params on mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem(RECENT_STORAGE_KEY);
      if (saved) setRecent(JSON.parse(saved));
    } catch {
      // ignore
    }

    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      const qDomain = params.get('domain');
      const qDomainB = params.get('domainB');
      const qMode = params.get('mode') === 'compare' ? 'compare' : 'single';
      if (qDomain) {
        setDomain(qDomain);
        if (qDomainB) setDomainB(qDomainB);
        setViewMode(qMode);
        runAnalysis({ targetA: qDomain, targetB: qDomainB || domainB, nextMode: qMode });
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const copyMarkdownReport = () => {
    if (!result || result.error) return;
    const primary = extractPrimaryIpInfo(result);
    const lines = [
      `## Host.io Domain Intelligence — ${result.domain || domain}`,
      result.web?.rank ? `- **Global Rank:** #${result.web.rank.toLocaleString()}` : null,
      primary.ip ? `- **Primary IP:** ${primary.ip}` : null,
      primary.info?.asn
        ? `- **ASN:** ${primary.info.asn.asn} (${primary.info.asn.name || 'N/A'})`
        : null,
      result.web?.server ? `- **Server:** ${result.web.server}` : null,
      result.dns?.ns?.length ? `- **Nameservers:** ${result.dns.ns.join(', ')}` : null,
      result.dns?.mx?.length ? `- **Mail Servers:** ${result.dns.mx.join(', ')}` : null,
      result.web?.title ? `- **Title:** ${result.web.title}` : null,
    ].filter(Boolean);
    copyText(lines.join('\n'), 'Markdown report copied');
  };

  const downloadJson = () => {
    const payload = viewMode === 'single' ? result : compareResults;
    if (!payload) return;
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const href = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = href;
    a.download = `hostio-${domain}-${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(href);
    flash('JSON downloaded');
  };

  const primaryIp = extractPrimaryIpInfo(result);
  const queriedDomain = result?.domain || result?.web?.domain || result?._meta?.requested || domain;

  const extractedTrackersAndSocials = result?.web
    ? (
        [
          { field: 'googleanalytics', label: 'Google Analytics', value: result.web.googleanalytics },
          { field: 'gtm', label: 'Google Tag Manager', value: result.web.gtm },
          { field: 'adsense', label: 'Google AdSense', value: result.web.adsense },
          { field: 'email', label: 'Email', value: result.web.email },
          { field: 'twitter', label: 'Twitter / X', value: result.web.twitter },
          { field: 'facebook', label: 'Facebook', value: result.web.facebook },
          { field: 'instagram', label: 'Instagram', value: result.web.instagram },
          { field: 'linkedin', label: 'LinkedIn', value: result.web.linkedin },
          { field: 'youtube', label: 'YouTube', value: result.web.youtube },
        ] as const
      ).filter((item): item is typeof item & { value: string } => Boolean(item.value))
    : [];

  return (
    <div className="w-full mt-0 animate-fade-in text-left font-sans">
      {/* Intro & Mode Switcher */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
        <p className="text-muted text-sm leading-relaxed max-w-2xl">
          Inspect comprehensive domain intelligence from Host.io—web metadata, DNS records, IP/ASN geolocation,
          trackers, and interactive reverse-lookup pivoting across co-hosted infrastructure.
        </p>

        <div className="inline-flex border border-line self-start md:self-auto shrink-0 overflow-hidden rounded-full">
          {(
            [
              { id: 'single', label: 'Single Domain' },
              { id: 'compare', label: 'Compare A / B' },
              { id: 'reverse', label: 'Reverse Lookup' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => {
                setViewMode(tab.id);
                setErrorMsg(null);
                if (tab.id !== 'reverse' && (result || compareResults)) {
                  runAnalysis({ nextMode: tab.id });
                }
              }}
              className={`px-3 py-1.5 text-label transition-colors cursor-pointer ${
                viewMode === tab.id
                  ? 'bg-ink text-paper'
                  : 'text-ink hover:bg-ink/5'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Command Bar */}
      <div className="border border-line bg-panel p-4 mb-6 rounded-2xl">
        {viewMode === 'reverse' ? (
          <>
            <div className="flex flex-col lg:flex-row gap-3">
              <select
                value={reverseField}
                onChange={(e) => setReverseField(e.target.value)}
                aria-label="Reverse lookup field"
                className="bg-transparent border border-line focus:border-ink px-3 py-2.5 text-xs text-ink outline-none cursor-pointer dark:[color-scheme:dark] lg:w-56 rounded-lg"
              >
                {REVERSE_FIELDS.map((f) => (
                  <option key={f.id} value={f.id}>
                    {f.label}
                  </option>
                ))}
              </select>
              <input
                type="text"
                value={reverseValue}
                onChange={(e) => setReverseValue(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && reverseValue.trim() && runPivot(reverseField, reverseValue.trim(), 0)}
                placeholder={REVERSE_FIELDS.find((f) => f.id === reverseField)?.placeholder || 'Enter value'}
                aria-label="Reverse lookup value"
                className="flex-1 bg-transparent border border-line focus:border-ink px-3.5 py-2.5 text-sm outline-none text-ink min-w-0 font-mono rounded-lg"
              />
              <button
                type="button"
                onClick={() => reverseValue.trim() && runPivot(reverseField, reverseValue.trim(), 0)}
                disabled={pivotLoading || !reverseValue.trim()}
                className="px-6 py-2.5 bg-ink text-paper border border-ink text-label font-bold transition-all disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer whitespace-nowrap rounded-lg"
              >
                {pivotLoading ? 'Searching…' : 'Find Domains'}
              </button>
            </div>
            <div className="flex flex-wrap items-center gap-1.5 mt-4 pt-3 border-t border-line">
              <span className="text-label text-muted mr-1">Try:</span>
              {REVERSE_PRESETS.map((p) => (
                <button
                  key={p.label}
                  type="button"
                  onClick={() => {
                    setReverseField(p.field);
                    setReverseValue(p.value);
                    runPivot(p.field, p.value, 0);
                  }}
                  className="px-2 py-0.5 border border-line hover:border-ink text-xs text-muted hover:text-ink transition-colors cursor-pointer rounded-lg"
                >
                  {p.label}
                </button>
              ))}
            </div>
          </>
        ) : (
          <>
            <div className="flex flex-col lg:flex-row gap-3">
              <div className="flex-1 flex flex-col sm:flex-row gap-2 min-w-0">
                <input
                  type="text"
                  value={domain}
                  onChange={(e) => setDomain(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && runAnalysis()}
                  placeholder={viewMode === 'compare' ? 'Domain A (e.g. github.com)' : 'Enter domain or URL (e.g. github.com)'}
                  aria-label="Target domain"
                  className="flex-1 bg-transparent border border-line focus:border-ink px-3.5 py-2.5 text-sm outline-none text-ink min-w-0 font-mono rounded-lg"
                />
                {viewMode === 'compare' && (
                  <input
                    type="text"
                    value={domainB}
                    onChange={(e) => setDomainB(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && runAnalysis()}
                    placeholder="Domain B (e.g. cloudflare.com)"
                    aria-label="Comparison domain"
                    className="flex-1 bg-transparent border border-line focus:border-ink px-3.5 py-2.5 text-sm outline-none text-ink min-w-0 font-mono rounded-lg"
                  />
                )}
              </div>

              <button
                type="button"
                onClick={() => runAnalysis()}
                disabled={loading || !domain.trim()}
                className="px-6 py-2.5 bg-ink text-paper border border-ink text-label font-bold transition-all disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer whitespace-nowrap rounded-lg"
              >
                {loading ? 'Querying…' : 'Analyse'}
              </button>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 mt-4 pt-3 border-t border-line">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="text-label text-muted mr-1">Try:</span>
                {PRESETS.map((d) => (
                  <button
                    key={d}
                    type="button"
                    onClick={() => {
                      setDomain(d);
                      runAnalysis({ targetA: d });
                    }}
                    className="px-2 py-0.5 border border-line hover:border-ink text-xs text-muted hover:text-ink transition-colors cursor-pointer rounded-lg"
                  >
                    {d}
                  </button>
                ))}
              </div>

              {recent.length > 0 && (
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="text-label text-muted mr-1">Recent:</span>
                  {recent.map((item) => (
                    <button
                      key={item}
                      type="button"
                      onClick={() => {
                        setDomain(item);
                        runAnalysis({ targetA: item });
                      }}
                      className="px-2 py-0.5 bg-ink/[0.04] hover:bg-ink/10 font-mono text-xs text-muted hover:text-ink transition-colors cursor-pointer"
                    >
                      {item}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </>
        )}
      </div>

      {/* Validation / Network Error */}
      {errorMsg && (
        <div className="mb-6 p-4 border border-rose-600/40 bg-rose-500/10 text-rose-700 dark:text-rose-400 text-sm rounded-2xl">
          {errorMsg}
        </div>
      )}

      {/* Interactive Reverse-Lookup Pivot Drawer */}
      {pivotQuery && (
        <div className="border border-ink/35 bg-panel p-5 mb-6 rounded-2xl">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4 pb-3 border-b border-line">
            <div>
              <div className="text-label text-muted">
                Reverse Lookup · {FIELD_LABELS[pivotQuery.field] || pivotQuery.field}
              </div>
              <div className="font-mono text-sm font-semibold text-ink mt-0.5 break-all">
                {pivotQuery.value}
                {pivotData?.total !== undefined && (
                  <span className="ml-2 text-xs font-normal text-muted">
                    ({pivotData.total.toLocaleString()} domains total)
                  </span>
                )}
              </div>
            </div>
            <div className="flex items-center gap-2">
              {pivotQuery.page > 0 && (
                <button
                  type="button"
                  onClick={() => runPivot(pivotQuery.field, pivotQuery.value, pivotQuery.page - 1)}
                  className="px-2.5 py-1 border border-line text-label cursor-pointer rounded-lg"
                >
                  Prev
                </button>
              )}
              {pivotData?.domains &&
                pivotData.domains.length > 0 &&
                (pivotData.total !== undefined
                  ? (pivotQuery.page + 1) * pivotData.domains.length < pivotData.total
                  : pivotData.domains.length >= 5) && (
                <button
                  type="button"
                  onClick={() => runPivot(pivotQuery.field, pivotQuery.value, pivotQuery.page + 1)}
                  className="px-2.5 py-1 border border-line text-label cursor-pointer rounded-lg"
                >
                  Next
                </button>
              )}
              <button
                type="button"
                onClick={() => {
                  setPivotQuery(null);
                  setPivotData(null);
                }}
                className="px-2.5 py-1 border border-line hover:border-ink text-label cursor-pointer rounded-lg"
              >
                Close
              </button>
            </div>
          </div>

          {pivotLoading ? (
            <div className="text-label text-muted py-4">
              Querying co-hosted domains…
            </div>
          ) : pivotData?.error ? (
            <div className="text-xs text-rose-700 dark:text-rose-400">{pivotData.error.message}</div>
          ) : pivotData?.domains && pivotData.domains.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-2">
              {pivotData.domains.map((d) => (
                <button
                  key={d}
                  type="button"
                  onClick={() => {
                    setViewMode('single');
                    setDomain(d);
                    runAnalysis({ targetA: d, nextMode: 'single' });
                  }}
                  className="text-left px-3 py-2 border border-line hover:border-ink bg-panel font-mono text-xs text-ink truncate transition-colors cursor-pointer rounded-lg"
                  title={`Analyse ${d}`}
                >
                  {d}
                </button>
              ))}
            </div>
          ) : (
            <div className="text-xs text-muted">No domains returned for this pivot query.</div>
          )}
        </div>
      )}

      {/* Loading Skeleton */}
      {loading && (
        <div className="flex flex-col gap-4 animate-pulse">
          <div className="h-20 border border-line bg-ink/[0.03] rounded-lg" />
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {[0, 1, 2, 3].map((i) => (
              <div
                key={i}
                className="h-56 border border-line bg-ink/[0.03] rounded-lg"
              />
            ))}
          </div>
        </div>
      )}

      {/* Single Mode: API Error */}
      {!loading && viewMode === 'single' && result?.error && (
        <div className="border border-rose-600/40 bg-rose-500/[0.06] p-6 mb-6 rounded-2xl">
          <div className="text-label text-rose-700 dark:text-rose-400 font-bold mb-1">
            {result.error.code === 'NOT_FOUND' ? 'Domain Not Found' : 'API Error'}
          </div>
          <p className="text-sm text-ink">{result.error.message}</p>
        </div>
      )}

      {/* Single Mode: Results */}
      {!loading && viewMode === 'single' && result && !result.error && (
        <div className="flex flex-col gap-6">
          {/* Hero Summary Strip */}
          <div className="border border-line bg-panel p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4 rounded-2xl">
            <div className="flex flex-col gap-2 min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono text-lg font-bold text-ink break-all">
                  {queriedDomain}
                </span>
                {result.web?.rank && (
                  <span className="px-2 py-0.5 border border-line text-label font-bold tabular-nums rounded-lg">
                    Rank #{result.web.rank.toLocaleString()}
                  </span>
                )}
                {result.web?.server && (
                  <span className="px-2 py-0.5 border border-line text-label text-muted rounded-lg">
                    {result.web.server}
                  </span>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-label text-muted">
                {primaryIp.ip && <span>IP: {primaryIp.ip}</span>}
                {primaryIp.info?.asn?.asn && (
                  <span>
                    ASN: {primaryIp.info.asn.asn} · {primaryIp.info.asn.name}
                  </span>
                )}
                {primaryIp.info?.country && (
                  <span>
                    {[primaryIp.info.city, primaryIp.info.country].filter(Boolean).join(', ')}
                  </span>
                )}
                {result.web?.date && <span>Scraped: {formatDate(result.web.date)}</span>}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              {notice && (
                <span className="text-label text-emerald-700 dark:text-emerald-400 mr-1">
                  {notice}
                </span>
              )}
              <button
                type="button"
                onClick={copyMarkdownReport}
                className="px-3 py-1.5 border border-line hover:border-ink text-label text-ink cursor-pointer transition-colors rounded-lg"
              >
                Copy Markdown
              </button>
              <button
                type="button"
                onClick={downloadJson}
                className="px-3 py-1.5 border border-line hover:border-ink text-label text-ink cursor-pointer transition-colors rounded-lg"
              >
                Export JSON
              </button>
              <button
                type="button"
                onClick={() => copyText(window.location.href, 'Share link copied')}
                className="px-3 py-1.5 border border-line hover:border-ink text-label text-ink cursor-pointer transition-colors rounded-lg"
              >
                Share Link
              </button>
            </div>
          </div>

          {/* Main 2x2 Intelligence Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            {/* Panel 1: Web Metadata & Trackers */}
            <div className="border border-line bg-panel flex flex-col rounded-lg">
              <div className="px-5 py-3 border-b border-line flex items-center justify-between">
                <span className="text-label font-bold text-ink">
                  Web Metadata
                </span>
                {result.web?.url && (
                  <a
                    href={result.web.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-label text-muted hover:text-ink underline"
                  >
                    Open Site ↗
                  </a>
                )}
              </div>
              <div className="p-5 flex-1">
                {!result.web || result.web.error ? (
                  <p className="text-xs text-muted">No web metadata available for this domain.</p>
                ) : (
                  <div className="flex flex-col">
                    {result.web.title && <MetaRow label="Title">{result.web.title}</MetaRow>}
                    {result.web.description && <MetaRow label="Description">{result.web.description}</MetaRow>}
                    {result.web.url && (
                      <MetaRow label="Canonical URL">
                        <span className="font-mono break-all">{result.web.url}</span>
                      </MetaRow>
                    )}
                    {result.web.redirect && (
                      <MetaRow label="Redirects To">
                        <button
                          type="button"
                          onClick={() => runPivot('redirects', result.web!.redirect!)}
                          className="font-mono underline hover:opacity-80 cursor-pointer"
                        >
                          {result.web.redirect}
                        </button>
                      </MetaRow>
                    )}
                    {result.web.length !== undefined && (
                      <MetaRow label="Document Size">
                        <span className="font-mono tabular-nums">{formatBytes(result.web.length)}</span>
                      </MetaRow>
                    )}
                    {result.web.encoding && (
                      <MetaRow label="Encoding">
                        <span className="font-mono">{result.web.encoding}</span>
                      </MetaRow>
                    )}
                    {result.web.language && <MetaRow label="Language">{result.web.language}</MetaRow>}
                    {result.web.copyright && <MetaRow label="Copyright">{result.web.copyright}</MetaRow>}

                    {extractedTrackersAndSocials.length > 0 && (
                      <div className="mt-4 pt-3 border-t border-line">
                        <div className="text-label text-muted mb-2">
                          Extracted Trackers &amp; Profiles (Click to Pivot)
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          {extractedTrackersAndSocials.map((item) => (
                            <button
                              key={`${item.field}-${item.value}`}
                              type="button"
                              onClick={() => runPivot(item.field, item.value)}
                              className="px-2 py-1 border border-line hover:border-ink font-mono text-xs text-ink cursor-pointer transition-colors rounded-lg"
                            >
                              <span className="text-muted mr-1">{item.label}:</span>
                              {item.value}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                    {result.web.links && result.web.links.length > 0 && (
                      <div className="mt-4 pt-3 border-t border-line">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-label text-muted">
                            Outbound Domains ({result.web.links.length})
                          </span>
                          {result.web.links.length > 8 && (
                            <button
                              type="button"
                              onClick={() => setShowAllLinks((v) => !v)}
                              className="text-label text-muted hover:text-ink cursor-pointer"
                            >
                              {showAllLinks ? 'Show Less' : `Show All (${result.web.links.length})`}
                            </button>
                          )}
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          {(showAllLinks ? result.web.links : result.web.links.slice(0, 8)).map((lnk) => (
                            <button
                              key={lnk}
                              type="button"
                              onClick={() => {
                                setDomain(lnk);
                                runAnalysis({ targetA: lnk });
                              }}
                              className="px-2 py-0.5 bg-ink/[0.04] hover:bg-ink/10 font-mono text-xs text-ink cursor-pointer"
                            >
                              {lnk}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>

            {/* Panel 2: DNS Records */}
            <div className="border border-line bg-panel flex flex-col rounded-lg">
              <div className="px-5 py-3 border-b border-line flex items-center justify-between">
                <span className="text-label font-bold text-ink">
                  DNS Records
                </span>
                <span className="text-label text-muted">
                  Click record to pivot
                </span>
              </div>
              <div className="p-5 flex-1">
                {!result.dns || result.dns.error ? (
                  <p className="text-xs text-muted">No DNS records available.</p>
                ) : (
                  <div className="flex flex-col gap-4">
                    {(
                      [
                        { label: 'A Records (IPv4)', field: 'ip', values: result.dns.a },
                        { label: 'AAAA Records (IPv6)', field: 'ip', values: result.dns.aaaa },
                        { label: 'NS Records (Nameservers)', field: 'ns', values: result.dns.ns },
                        { label: 'MX Records (Mail)', field: 'mx', values: result.dns.mx },
                      ] as const
                    ).map(
                      (group) =>
                        group.values &&
                        group.values.length > 0 && (
                          <div key={group.label}>
                            <div className="text-label text-muted mb-2">
                              {group.label}
                            </div>
                            <div className="flex flex-col gap-1.5">
                              {group.values.map((rec) => {
                                // MX records may include priority e.g. "10 alt1.aspmx.l.google.com."
                                const pivotVal =
                                  group.field === 'mx'
                                    ? rec.split(/\s+/).pop()?.replace(/\.$/, '') || rec
                                    : rec.replace(/\.$/, '');
                                return (
                                  <div
                                    key={rec}
                                    className="flex items-center justify-between gap-2 px-3 py-1.5 border border-line bg-ink/[0.02] rounded-lg"
                                  >
                                    <button
                                      type="button"
                                      onClick={() => runPivot(group.field, pivotVal)}
                                      className="font-mono text-xs text-ink hover:underline text-left break-all cursor-pointer"
                                      title={`Find domains sharing ${pivotVal}`}
                                    >
                                      {rec}
                                    </button>
                                    <button
                                      type="button"
                                      onClick={() => copyText(rec, 'Record copied')}
                                      className="text-label text-muted hover:text-ink shrink-0 cursor-pointer"
                                    >
                                      Copy
                                    </button>
                                  </div>
                                );
                              })}
                            </div>
                          </div>
                        )
                    )}
                  </div>
                )}
              </div>
            </div>

            {/* Panel 3: IP & ASN Network Cards */}
            <div className="border border-line bg-panel flex flex-col rounded-lg">
              <div className="px-5 py-3 border-b border-line">
                <span className="text-label font-bold text-ink">
                  IP &amp; ASN Network Info
                </span>
              </div>
              <div className="p-5 flex-1">
                {!result.ipinfo || Object.keys(result.ipinfo).length === 0 ? (
                  <p className="text-xs text-muted">No IP/ASN geolocation data available.</p>
                ) : (
                  <div className="flex flex-col gap-4">
                    {Object.entries(result.ipinfo).map(([ip, info]) => (
                      <div
                        key={ip}
                        className="border border-line p-4 bg-ink/[0.02] rounded-2xl"
                      >
                        <div className="flex items-center justify-between gap-2 mb-3">
                          <button
                            type="button"
                            onClick={() => runPivot('ip', ip)}
                            className="font-mono text-sm font-bold text-ink hover:underline cursor-pointer"
                            title={`Find domains on IP ${ip}`}
                          >
                            {ip}
                          </button>
                          <button
                            type="button"
                            onClick={() => copyText(ip, 'IP copied')}
                            className="text-label text-muted hover:text-ink cursor-pointer"
                          >
                            Copy
                          </button>
                        </div>

                        <div className="flex flex-col">
                          {(info.city || info.region || info.country) && (
                            <MetaRow label="Location">
                              {[info.city, info.region, info.country].filter(Boolean).join(', ')}
                            </MetaRow>
                          )}
                          {info.loc && (
                            <MetaRow label="Coordinates">
                              <span className="font-mono">{info.loc}</span>
                            </MetaRow>
                          )}
                          {info.timezone && <MetaRow label="Timezone">{info.timezone}</MetaRow>}
                          {info.asn?.asn && (
                            <MetaRow label="ASN">
                              <button
                                type="button"
                                onClick={() => runPivot('asn', info.asn!.asn!)}
                                className="font-mono underline hover:opacity-80 cursor-pointer"
                              >
                                {info.asn.asn}
                              </button>
                              {info.asn.name ? ` · ${info.asn.name}` : ''}
                            </MetaRow>
                          )}
                          {info.asn?.route && (
                            <MetaRow label="Route">
                              <span className="font-mono">{info.asn.route}</span>
                            </MetaRow>
                          )}
                          {info.asn?.domain && (
                            <MetaRow label="ASN Domain">
                              <button
                                type="button"
                                onClick={() => {
                                  setDomain(info.asn!.domain!);
                                  runAnalysis({ targetA: info.asn!.domain! });
                                }}
                                className="font-mono underline hover:opacity-80 cursor-pointer"
                              >
                                {info.asn.domain}
                              </button>
                            </MetaRow>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Panel 4: Related Infrastructure (Interactive Pivot Grid) */}
            <div className="border border-line bg-panel flex flex-col rounded-lg">
              <div className="px-5 py-3 border-b border-line flex items-center justify-between">
                <span className="text-label font-bold text-ink">
                  Related Infrastructure
                </span>
                <span className="text-label text-muted">
                  Click any item to list domains
                </span>
              </div>
              <div className="p-5 flex-1 max-h-[480px] overflow-y-auto">
                {!result.related || Object.keys(result.related).length === 0 ? (
                  <p className="text-xs text-muted">No related infrastructure counts available.</p>
                ) : (
                  <div className="flex flex-col gap-5">
                    {Object.entries(result.related).map(([field, items]) => {
                      if (!Array.isArray(items) || items.length === 0) return null;
                      const canPivot = PIVOTABLE_FIELDS.has(field.toLowerCase());
                      return (
                        <div key={field}>
                          <div className="text-label text-muted mb-2">
                            {FIELD_LABELS[field.toLowerCase()] || field}
                          </div>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                            {items.map((item, idx) => (
                              <button
                                key={`${field}-${item.value}-${idx}`}
                                type="button"
                                disabled={!canPivot}
                                onClick={() => canPivot && runPivot(field, item.value)}
                                className={`text-left border border-line p-3 bg-ink/[0.02] flex items-center justify-between gap-2 transition-colors rounded-lg ${
                                  canPivot
                                    ? 'hover:border-ink cursor-pointer'
                                    : 'cursor-default'
                                }`}
                              >
                                <span className="font-mono text-xs text-ink truncate">
                                  {item.value}
                                </span>
                                <span className="px-2 py-0.5 border border-line text-xs font-bold tabular-nums text-ink shrink-0 rounded-lg">
                                  {item.count.toLocaleString()}
                                </span>
                              </button>
                            ))}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Compare Mode Results */}
      {!loading && viewMode === 'compare' && compareResults && (
        <DomainComparisonView
          domainA={compareResults.domainA}
          domainB={compareResults.domainB}
          resA={compareResults.resA}
          resB={compareResults.resB}
          onPivot={(field, value) => runPivot(field, value)}
        />
      )}

      {/* Empty Initial State */}
      {!loading && !result && !compareResults && !pivotQuery && !errorMsg && (
        <div className="border border-dashed border-line p-10 text-center rounded-2xl">
          <div className="text-label text-ink mb-2">
            Ready for Domain Intelligence Lookup
          </div>
          <p className="text-sm text-muted max-w-md mx-auto">
            Enter any domain or URL above—or pick a preset—to inspect web metadata, DNS records, IP/ASN
            geolocation, and pivot across shared infrastructure.
          </p>
        </div>
      )}

      {/* Collapsible Raw JSON Inspector */}
      {(result || compareResults) && (
        <div className="mt-8 pt-4 border-t border-line">
          <button
            type="button"
            onClick={() => setShowRawJson((v) => !v)}
            className="text-label text-muted hover:text-ink cursor-pointer"
          >
            {showRawJson ? '− Hide Raw API Payload' : '+ Inspect Raw API Payload'}
          </button>
          {showRawJson && (
            <pre className="mt-3 p-4 border border-line bg-neutral-950 text-neutral-300 font-mono text-xs max-h-80 overflow-y-auto overflow-x-hidden whitespace-pre-wrap break-words rounded-2xl">
              {JSON.stringify(viewMode === 'single' ? result : compareResults, null, 2)}
            </pre>
          )}
        </div>
      )}
    </div>
  );
};
