import React, { useState, useEffect, useCallback } from 'react';

type Scope = 'url' | 'origin';
type FormFactor = '' | 'PHONE' | 'DESKTOP' | 'TABLET';
type ViewMode = 'single' | 'device-compare' | 'url-compare';

interface CruxDate {
  year: number;
  month: number;
  day: number;
}

interface CruxHistogramBin {
  start: number | string;
  end?: number | string;
  density?: number;
}

interface CruxMetricData {
  histogram?: CruxHistogramBin[];
  percentiles?: { p75: number | string };
  fractions?: Record<string, number>;
}

interface CruxHistoryMetric {
  percentilesTimeseries?: { p75s: Array<number | string | null> };
  histogramTimeseries?: Array<{
    start: number | string;
    end?: number | string;
    densities: Array<number | string | null>;
  }>;
}

interface CruxApiResponse {
  record?: {
    key: { url?: string; origin?: string; formFactor?: string };
    metrics: Record<string, CruxMetricData>;
    collectionPeriod?: { firstDate: CruxDate; lastDate: CruxDate };
  };
  history?: {
    collectionPeriods?: Array<{ firstDate: CruxDate; lastDate: CruxDate }>;
    metrics?: Record<string, CruxHistoryMetric>;
  } | null;
  urlNormalizationDetails?: { originalUrl?: string; normalizedUrl?: string } | null;
  meta?: { scope: Scope; requestedTarget: string; formFactor: string; queriedAt: string };
  error?: {
    code?: string;
    message: string;
    canFallbackToOrigin?: boolean;
    suggestedOrigin?: string;
  };
}

interface MetricDefinition {
  key: string;
  shortName: string;
  name: string;
  description: string;
  tier: 'core' | 'diagnostic';
  unit: 'ms' | 's' | '';
  good: number;
  poor: number;
}

const METRICS: MetricDefinition[] = [
  {
    key: 'largest_contentful_paint',
    shortName: 'LCP',
    name: 'Largest Contentful Paint',
    description: 'Loading performance',
    tier: 'core',
    unit: 's',
    good: 2500,
    poor: 4000,
  },
  {
    key: 'interaction_to_next_paint',
    shortName: 'INP',
    name: 'Interaction to Next Paint',
    description: 'Input responsiveness',
    tier: 'core',
    unit: 'ms',
    good: 200,
    poor: 500,
  },
  {
    key: 'cumulative_layout_shift',
    shortName: 'CLS',
    name: 'Cumulative Layout Shift',
    description: 'Visual stability',
    tier: 'core',
    unit: '',
    good: 0.1,
    poor: 0.25,
  },
  {
    key: 'first_contentful_paint',
    shortName: 'FCP',
    name: 'First Contentful Paint',
    description: 'First render milestone',
    tier: 'diagnostic',
    unit: 's',
    good: 1800,
    poor: 3000,
  },
  {
    key: 'experimental_time_to_first_byte',
    shortName: 'TTFB',
    name: 'Time to First Byte',
    description: 'Server response latency',
    tier: 'diagnostic',
    unit: 'ms',
    good: 800,
    poor: 1800,
  },
  {
    key: 'round_trip_time',
    shortName: 'RTT',
    name: 'Round Trip Time',
    description: 'Network connection latency',
    tier: 'diagnostic',
    unit: 'ms',
    good: 75,
    poor: 275,
  },
];

const METRIC_BY_KEY = Object.fromEntries(METRICS.map((m) => [m.key, m]));

const PRESETS = [
  { label: 'web.dev', url: 'https://web.dev' },
  { label: 'github.com', url: 'https://github.com' },
  { label: 'wikipedia.org', url: 'https://www.wikipedia.org' },
  { label: 'nytimes.com', url: 'https://www.nytimes.com' },
];

const RECENT_STORAGE_KEY = 'crux_recent_queries_v1';

const formatDate = (d?: CruxDate) => {
  if (!d) return 'N/A';
  return `${d.year}-${String(d.month).padStart(2, '0')}-${String(d.day).padStart(2, '0')}`;
};

const formatShortDate = (d?: CruxDate) => {
  if (!d) return '';
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  return `${months[(d.month - 1) % 12]} ${d.day}`;
};

const toNum = (v: number | string | null | undefined): number | null => {
  if (v === null || v === undefined || v === '') return null;
  const n = typeof v === 'number' ? v : parseFloat(v);
  return Number.isFinite(n) ? n : null;
};

const formatMetricValue = (val: number | string | null | undefined, key: string): string => {
  const n = toNum(val);
  if (n === null) return '—';
  const def = METRIC_BY_KEY[key];
  if (!def) return String(n);
  if (key === 'cumulative_layout_shift') return n.toFixed(3);
  if (def.unit === 's' || n >= 1000) return `${(n / 1000).toFixed(2)} s`;
  return `${Math.round(n)} ms`;
};

const formatDelta = (delta: number, key: string): string => {
  const sign = delta > 0 ? '+' : '';
  if (key === 'cumulative_layout_shift') return `${sign}${delta.toFixed(3)}`;
  if (Math.abs(delta) >= 1000) return `${sign}${(delta / 1000).toFixed(2)} s`;
  return `${sign}${Math.round(delta)} ms`;
};

const getRating = (key: string, val: number | string | null | undefined) => {
  const n = toNum(val);
  const def = METRIC_BY_KEY[key];
  if (n === null || !def) {
    return {
      status: 'unknown' as const,
      label: 'No Data',
      badge: 'border-primary/20 dark:border-on-primary/20 text-secondary',
      text: 'text-secondary',
    };
  }
  if (n <= def.good) {
    return {
      status: 'good' as const,
      label: 'Good',
      badge: 'border-emerald-600/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400',
      text: 'text-emerald-700 dark:text-emerald-400',
    };
  }
  if (n <= def.poor) {
    return {
      status: 'needs-improvement' as const,
      label: 'Needs Work',
      badge: 'border-amber-600/40 bg-amber-500/10 text-amber-700 dark:text-amber-400',
      text: 'text-amber-700 dark:text-amber-400',
    };
  }
  return {
    status: 'poor' as const,
    label: 'Poor',
    badge: 'border-rose-600/40 bg-rose-500/10 text-rose-700 dark:text-rose-400',
    text: 'text-rose-700 dark:text-rose-400',
  };
};

const getCwvVerdict = (metrics?: Record<string, CruxMetricData>) => {
  if (!metrics) return { status: 'incomplete' as const, label: 'No Data' };
  const coreKeys = ['largest_contentful_paint', 'interaction_to_next_paint', 'cumulative_layout_shift'];
  const ratings = coreKeys.map((k) => getRating(k, metrics[k]?.percentiles?.p75).status);
  if (ratings.some((r) => r === 'poor' || r === 'needs-improvement')) {
    return { status: 'failed' as const, label: 'Core Web Vitals: Failed' };
  }
  if (ratings.every((r) => r === 'good')) {
    return { status: 'passed' as const, label: 'Core Web Vitals: Passed' };
  }
  return { status: 'incomplete' as const, label: 'Core Web Vitals: Partial Data' };
};

const normalizeInputUrl = (raw: string): string => {
  const trimmed = raw.trim();
  if (!trimmed) return '';
  return /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
};

const fetchCrux = async (
  target: string,
  scope: Scope,
  formFactor: FormFactor,
  includeHistory = true
): Promise<CruxApiResponse> => {
  const res = await fetch('/api/crux', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({ target, scope, formFactor, includeHistory }),
  });
  const json = await res.json().catch(() => ({
    error: { code: 'PARSE_ERROR', message: `HTTP ${res.status} — Invalid JSON response.` },
  }));
  return json as CruxApiResponse;
};

/* ───────────────────────────────────────────────────────────────────────────
   Subcomponent: 40-Week Interactive SVG Trend (p75 Line + Distribution Bars)
   ─────────────────────────────────────────────────────────────────────────── */
const TrendSparkline: React.FC<{
  metricKey: string;
  historyData: CruxHistoryMetric;
  periods?: Array<{ firstDate: CruxDate; lastDate: CruxDate }>;
}> = ({ metricKey, historyData, periods }) => {
  const [chartMode, setChartMode] = useState<'p75' | 'dist'>('p75');
  const [hoverIdx, setHoverIdx] = useState<number | null>(null);
  const def = METRIC_BY_KEY[metricKey];
  const p75s = historyData.percentilesTimeseries?.p75s || [];
  const histBins = historyData.histogramTimeseries || [];
  const hasDist = histBins.length >= 3 && (histBins[0]?.densities?.length || 0) >= 2;

  const points = p75s
    .map((raw, idx) => ({ idx, val: toNum(raw), period: periods?.[idx] }))
    .filter((p): p is { idx: number; val: number; period: { firstDate: CruxDate; lastDate: CruxDate } | undefined } => p.val !== null);

  if (points.length < 2 || !def) return null;

  const first = points[0].val;
  const last = points[points.length - 1].val;
  const delta = last - first;
  const improved = delta <= 0;

  const W = 260;
  const H = 56;
  const PAD_Y = 6;
  const vals = points.map((p) => p.val);
  const minVal = Math.min(...vals, 0);
  const maxVal = Math.max(...vals, def.good * 1.15);
  const span = Math.max(maxVal - minVal, 0.001);

  const xOf = (i: number) => (i / Math.max(points.length - 1, 1)) * W;
  const yOf = (v: number) => H - PAD_Y - ((v - minVal) / span) * (H - PAD_Y * 2);

  const pathD = points
    .map((p, i) => `${i === 0 ? 'M' : 'L'}${xOf(i).toFixed(1)},${yOf(p.val).toFixed(1)}`)
    .join(' ');
  const goodY = yOf(def.good);
  const activePoint = hoverIdx !== null ? points[hoverIdx] : null;

  // Stacked distribution timeseries columns
  const distCount = hasDist ? histBins[0].densities.length : 0;
  const distCols = hasDist
    ? Array.from({ length: distCount }, (_, i) => {
        const g = toNum(histBins[0]?.densities?.[i]) ?? 0;
        const ni = toNum(histBins[1]?.densities?.[i]) ?? 0;
        const po = toNum(histBins[2]?.densities?.[i]) ?? 0;
        const total = g + ni + po;
        return { i, g, ni, po, total, period: periods?.[i] };
      }).filter((c) => c.total > 0)
    : [];
  const activeDist = chartMode === 'dist' && hoverIdx !== null ? distCols[hoverIdx] : null;

  return (
    <div className="mt-4 pt-3 border-t border-primary/10 dark:border-on-primary/10">
      <div className="flex items-center justify-between gap-2 mb-1.5">
        <span className="font-label-mono text-[10px] uppercase tracking-wider text-secondary truncate">
          {chartMode === 'dist' && activeDist
            ? `${formatShortDate(activeDist.period?.lastDate)} · ${(activeDist.g * 100).toFixed(0)}% / ${(activeDist.ni * 100).toFixed(0)}% / ${(activeDist.po * 100).toFixed(0)}%`
            : chartMode === 'p75' && activePoint
              ? `${formatShortDate(activePoint.period?.lastDate)} · ${formatMetricValue(activePoint.val, metricKey)}`
              : `${points.length}-Week ${chartMode === 'p75' ? 'Trend' : 'Distribution'}`}
        </span>

        <div className="flex items-center gap-2 shrink-0">
          {chartMode === 'p75' && (
            <span
              className={`font-label-mono text-[10px] font-semibold tabular-nums ${
                Math.abs(delta) < (metricKey === 'cumulative_layout_shift' ? 0.002 : 5)
                  ? 'text-secondary'
                  : improved
                    ? 'text-emerald-700 dark:text-emerald-400'
                    : 'text-rose-700 dark:text-rose-400'
              }`}
            >
              {formatDelta(delta, metricKey)}
            </span>
          )}
          {hasDist && (
            <div className="inline-flex border border-primary/20 dark:border-on-primary/20">
              {(['p75', 'dist'] as const).map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => {
                    setChartMode(m);
                    setHoverIdx(null);
                  }}
                  className={`px-1.5 py-0.5 font-label-mono text-[9px] uppercase tracking-wider cursor-pointer transition-colors ${
                    chartMode === m
                      ? 'bg-primary text-on-primary dark:bg-on-primary dark:text-primary'
                      : 'text-secondary hover:text-primary dark:hover:text-on-primary'
                  }`}
                >
                  {m === 'p75' ? 'p75' : '%'}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {chartMode === 'p75' ? (
        <svg
          viewBox={`0 0 ${W} ${H}`}
          className="w-full h-14 overflow-visible select-none"
          onMouseLeave={() => setHoverIdx(null)}
        >
          {/* Good threshold shaded band */}
          {goodY < H && (
            <>
              <rect
                x={0}
                y={Math.max(0, goodY)}
                width={W}
                height={Math.max(0, H - Math.max(0, goodY))}
                className="fill-emerald-500/10"
              />
              <line
                x1={0}
                x2={W}
                y1={goodY}
                y2={goodY}
                strokeDasharray="3 3"
                className="stroke-emerald-600/40 dark:stroke-emerald-400/40"
                strokeWidth={1}
              />
            </>
          )}

          {/* Trend line */}
          <path
            d={pathD}
            fill="none"
            className="stroke-primary dark:stroke-on-primary"
            strokeWidth={1.75}
            strokeLinejoin="round"
          />

          {/* Hover crosshair + dot */}
          {activePoint && hoverIdx !== null && (
            <>
              <line
                x1={xOf(hoverIdx)}
                x2={xOf(hoverIdx)}
                y1={0}
                y2={H}
                className="stroke-primary/30 dark:stroke-on-primary/30"
                strokeWidth={1}
              />
              <circle
                cx={xOf(hoverIdx)}
                cy={yOf(activePoint.val)}
                r={3.5}
                className="fill-primary dark:fill-on-primary"
              />
            </>
          )}

          {/* Invisible hit targets */}
          {points.map((p, i) => {
            const step = W / points.length;
            return (
              <rect
                key={p.idx}
                x={Math.max(0, xOf(i) - step / 2)}
                y={0}
                width={step}
                height={H}
                fill="transparent"
                className="cursor-crosshair"
                onMouseEnter={() => setHoverIdx(i)}
              />
            );
          })}
        </svg>
      ) : (
        <svg
          viewBox={`0 0 ${W} ${H}`}
          className="w-full h-14 overflow-visible select-none"
          onMouseLeave={() => setHoverIdx(null)}
        >
          {distCols.map((c, idx) => {
            const colW = W / Math.max(distCols.length, 1);
            const x = idx * colW;
            const barW = Math.max(1.5, colW - 1);
            const hPoor = (c.po / c.total) * H;
            const hNi = (c.ni / c.total) * H;
            const hGood = (c.g / c.total) * H;
            const dimmed = hoverIdx !== null && hoverIdx !== idx;
            return (
              <g
                key={c.i}
                opacity={dimmed ? 0.4 : 1}
                className="cursor-crosshair"
                onMouseEnter={() => setHoverIdx(idx)}
              >
                <rect x={x} y={0} width={barW} height={hPoor} fill="#f43f5e" />
                <rect x={x} y={hPoor} width={barW} height={hNi} fill="#f59e0b" />
                <rect x={x} y={hPoor + hNi} width={barW} height={hGood} fill="#10b981" />
              </g>
            );
          })}
        </svg>
      )}
    </div>
  );
};

/* ───────────────────────────────────────────────────────────────────────────
   Subcomponent: Metric Card (Histogram + Sparkline)
   ─────────────────────────────────────────────────────────────────────────── */
const MetricCard: React.FC<{
  def: MetricDefinition;
  metricData?: CruxMetricData;
  historyData?: CruxHistoryMetric;
  historyPeriods?: Array<{ firstDate: CruxDate; lastDate: CruxDate }>;
}> = ({ def, metricData, historyData, historyPeriods }) => {
  const [hoveredBin, setHoveredBin] = useState<number | null>(null);
  const p75 = metricData?.percentiles?.p75;
  const rating = getRating(def.key, p75);
  const bins = metricData?.histogram || [];

  const binColors = ['#10b981', '#f59e0b', '#f43f5e'];
  const binLabels = ['Good', 'Needs Work', 'Poor'];

  return (
    <div className="border border-primary/20 dark:border-on-primary/20 bg-background dark:bg-neutral-950 p-5 flex flex-col justify-between transition-all hover:border-primary/50 dark:hover:border-on-primary/50">
      <div>
        <div className="flex items-start justify-between gap-2 mb-3">
          <div>
            <div className="flex items-center gap-2">
              <span className="font-label-mono text-[11px] font-bold tracking-widest uppercase text-primary dark:text-on-primary">
                {def.shortName}
              </span>
              <span className="font-label-mono text-[10px] uppercase tracking-wider text-secondary">
                {def.tier === 'core' ? 'Core Vital' : 'Diagnostic'}
              </span>
            </div>
            <div className="text-xs text-secondary mt-0.5">{def.name}</div>
          </div>
          <span className={`px-2 py-0.5 border font-label-mono text-[10px] uppercase tracking-wider shrink-0 ${rating.badge}`}>
            {rating.label}
          </span>
        </div>

        <div className="flex items-baseline gap-2 mb-4">
          <span className="text-3xl font-bold tracking-tight tabular-nums text-primary dark:text-on-primary">
            {formatMetricValue(p75, def.key)}
          </span>
          <span className="font-label-mono text-[10px] uppercase tracking-wider text-secondary">p75</span>
        </div>

        {bins.length > 0 && (
          <div>
            <div className="flex h-5 w-full overflow-hidden border border-primary/15 dark:border-on-primary/15">
              {bins.map((bin, idx) => {
                const pct = (bin.density || 0) * 100;
                if (pct <= 0) return null;
                return (
                  <div
                    key={idx}
                    style={{ width: `${pct}%`, backgroundColor: binColors[idx] || '#6b7280' }}
                    className={`flex items-center justify-center font-label-mono text-[10px] font-bold text-black transition-opacity ${
                      hoveredBin !== null && hoveredBin !== idx ? 'opacity-45' : 'opacity-100'
                    }`}
                    onMouseEnter={() => setHoveredBin(idx)}
                    onMouseLeave={() => setHoveredBin(null)}
                    title={`${binLabels[idx] || `Bin ${idx + 1}`}: ${pct.toFixed(1)}%`}
                  >
                    {pct >= 12 ? `${pct.toFixed(0)}%` : ''}
                  </div>
                );
              })}
            </div>

            <div className="flex justify-between items-center mt-1.5 font-label-mono text-[10px] text-secondary tabular-nums">
              {hoveredBin !== null && bins[hoveredBin] ? (
                <span className="text-primary dark:text-on-primary">
                  {binLabels[hoveredBin]}: {((bins[hoveredBin].density || 0) * 100).toFixed(1)}%
                </span>
              ) : (
                <>
                  <span>Good ≤ {formatMetricValue(def.good, def.key)}</span>
                  <span>Poor &gt; {formatMetricValue(def.poor, def.key)}</span>
                </>
              )}
            </div>
          </div>
        )}
      </div>

      {historyData?.percentilesTimeseries?.p75s && (
        <TrendSparkline
          metricKey={def.key}
          historyData={historyData}
          periods={historyPeriods}
        />
      )}
    </div>
  );
};

/* ───────────────────────────────────────────────────────────────────────────
   Subcomponent: LCP Sub-Parts Waterfall + Resource Type Split
   ─────────────────────────────────────────────────────────────────────────── */
const LcpBreakdownPanel: React.FC<{ metrics: Record<string, CruxMetricData> }> = ({ metrics }) => {
  const resourceFractions = metrics.largest_contentful_paint_resource_type?.fractions;
  const phases = [
    {
      key: 'largest_contentful_paint_image_time_to_first_byte',
      label: 'Time to First Byte',
      hint: 'Server response before HTML arrives',
      color: 'bg-sky-500',
      ms: toNum(metrics.largest_contentful_paint_image_time_to_first_byte?.percentiles?.p75),
    },
    {
      key: 'largest_contentful_paint_image_resource_load_delay',
      label: 'Resource Load Delay',
      hint: 'Gap before LCP image fetch starts',
      color: 'bg-amber-500',
      ms: toNum(metrics.largest_contentful_paint_image_resource_load_delay?.percentiles?.p75),
    },
    {
      key: 'largest_contentful_paint_image_resource_load_duration',
      label: 'Resource Load Duration',
      hint: 'Image download transfer time',
      color: 'bg-indigo-500',
      ms: toNum(metrics.largest_contentful_paint_image_resource_load_duration?.percentiles?.p75),
    },
    {
      key: 'largest_contentful_paint_image_element_render_delay',
      label: 'Element Render Delay',
      hint: 'Delay between download and paint',
      color: 'bg-rose-500',
      ms: toNum(metrics.largest_contentful_paint_image_element_render_delay?.percentiles?.p75),
    },
  ];

  const validPhases = phases.filter((p): p is typeof p & { ms: number } => p.ms !== null);
  if (validPhases.length === 0 && !resourceFractions) return null;

  const totalMs = validPhases.reduce((acc, p) => acc + p.ms, 0);
  const bottleneck = validPhases.reduce<typeof validPhases[0] | null>(
    (max, p) => (!max || p.ms > max.ms ? p : max),
    null
  );

  let cumulative = 0;

  return (
    <div className="border border-primary/20 dark:border-on-primary/20 bg-background dark:bg-neutral-950 p-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
        <div>
          <div className="font-label-mono text-[10px] uppercase tracking-widest text-secondary">
            LCP Diagnostic Breakdown
          </div>
          <div className="text-sm font-semibold text-primary dark:text-on-primary mt-0.5">
            Image LCP Sub-Parts Waterfall (p75)
          </div>
        </div>
        {bottleneck && (
          <span className="px-2.5 py-1 border border-amber-600/40 bg-amber-500/10 text-amber-700 dark:text-amber-400 font-label-mono text-[10px] uppercase tracking-wider self-start sm:self-auto">
            Primary Bottleneck: {bottleneck.label}
          </span>
        )}
      </div>

      {/* Image vs Text LCP Resource Split */}
      {resourceFractions && (
        <div className="mb-5 pb-4 border-b border-primary/10 dark:border-on-primary/10">
          <div className="flex items-center justify-between font-label-mono text-[10px] uppercase tracking-wider text-secondary mb-2">
            <span>LCP Resource Type</span>
            <span className="tabular-nums text-primary dark:text-on-primary">
              Image {((resourceFractions.image || 0) * 100).toFixed(1)}% · Text{' '}
              {((resourceFractions.text || 0) * 100).toFixed(1)}%
            </span>
          </div>
          <div className="flex h-2 w-full overflow-hidden border border-primary/15 dark:border-on-primary/15">
            <div
              style={{ width: `${(resourceFractions.image || 0) * 100}%` }}
              className="bg-primary dark:bg-on-primary"
              title={`Image LCP: ${((resourceFractions.image || 0) * 100).toFixed(1)}%`}
            />
            <div
              style={{ width: `${(resourceFractions.text || 0) * 100}%` }}
              className="bg-primary/25 dark:bg-on-primary/25"
              title={`Text LCP: ${((resourceFractions.text || 0) * 100).toFixed(1)}%`}
            />
          </div>
        </div>
      )}

      {/* 4-Phase Waterfall Rows */}
      {validPhases.length > 0 && totalMs > 0 && (
        <div className="flex flex-col gap-3">
          {validPhases.map((phase) => {
            const leftPct = (cumulative / totalMs) * 100;
            const widthPct = (phase.ms / totalMs) * 100;
            cumulative += phase.ms;
            const isMax = bottleneck?.key === phase.key;

            return (
              <div key={phase.key} className="grid grid-cols-1 md:grid-cols-12 items-center gap-2 md:gap-4">
                <div className="md:col-span-4 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className={`inline-block w-2 h-2 shrink-0 ${phase.color}`} />
                    <span
                      className={`text-xs font-medium truncate ${
                        isMax ? 'text-primary dark:text-on-primary font-semibold' : 'text-primary/80 dark:text-on-primary/80'
                      }`}
                    >
                      {phase.label}
                    </span>
                  </div>
                  <div className="text-[11px] text-secondary pl-4 truncate">{phase.hint}</div>
                </div>

                <div className="md:col-span-6">
                  <div className="relative h-4 w-full bg-primary/[0.04] dark:bg-on-primary/[0.05] border border-primary/10 dark:border-on-primary/10 overflow-hidden">
                    <div
                      style={{ left: `${leftPct}%`, width: `${Math.max(widthPct, 1.5)}%` }}
                      className={`absolute top-0 bottom-0 ${phase.color}`}
                    />
                  </div>
                </div>

                <div className="md:col-span-2 flex md:justify-end items-baseline gap-2 font-label-mono text-xs tabular-nums">
                  <span className="font-semibold text-primary dark:text-on-primary">
                    {phase.ms >= 1000 ? `${(phase.ms / 1000).toFixed(2)} s` : `${Math.round(phase.ms)} ms`}
                  </span>
                  <span className="text-[10px] text-secondary">{widthPct.toFixed(0)}%</span>
                </div>
              </div>
            );
          })}
          <div className="pt-2 mt-1 border-t border-primary/10 dark:border-on-primary/10 flex justify-between font-label-mono text-[10px] uppercase tracking-wider text-secondary">
            <span>Sum of p75 Sub-Parts (Diagnostic Reference)</span>
            <span className="tabular-nums text-primary dark:text-on-primary font-semibold">
              {totalMs >= 1000 ? `${(totalMs / 1000).toFixed(2)} s` : `${Math.round(totalMs)} ms`}
            </span>
          </div>
        </div>
      )}
    </div>
  );
};

/* ───────────────────────────────────────────────────────────────────────────
   Subcomponent: Fraction Distribution Strip (Form Factors / Navigation Types)
   ─────────────────────────────────────────────────────────────────────────── */
const FractionBar: React.FC<{ title: string; fractions?: Record<string, number> }> = ({ title, fractions }) => {
  if (!fractions) return null;
  const entries = Object.entries(fractions)
    .filter(([, v]) => typeof v === 'number' && v > 0.005)
    .sort((a, b) => b[1] - a[1]);
  if (entries.length === 0) return null;

  const shades = [
    'bg-primary dark:bg-on-primary',
    'bg-primary/65 dark:bg-on-primary/65',
    'bg-primary/40 dark:bg-on-primary/40',
    'bg-primary/25 dark:bg-on-primary/25',
    'bg-primary/15 dark:bg-on-primary/15',
  ];

  const formatLabel = (k: string) =>
    k
      .replace(/([A-Z])/g, ' $1')
      .replace(/_/g, ' ')
      .replace(/^./, (c) => c.toUpperCase());

  return (
    <div className="border border-primary/15 dark:border-on-primary/15 p-4 bg-background dark:bg-neutral-950">
      <div className="font-label-mono text-[10px] uppercase tracking-widest text-secondary mb-2.5">
        {title}
      </div>
      <div className="flex h-2.5 w-full overflow-hidden border border-primary/15 dark:border-on-primary/15 mb-3">
        {entries.map(([k, v], i) => (
          <div
            key={k}
            style={{ width: `${v * 100}%` }}
            className={shades[i % shades.length]}
            title={`${formatLabel(k)}: ${(v * 100).toFixed(1)}%`}
          />
        ))}
      </div>
      <div className="flex flex-wrap gap-x-4 gap-y-1.5">
        {entries.map(([k, v], i) => (
          <div key={k} className="flex items-center gap-1.5 text-xs">
            <span className={`inline-block w-2 h-2 ${shades[i % shades.length]}`} />
            <span className="text-secondary">{formatLabel(k)}</span>
            <span className="font-label-mono text-[11px] font-semibold tabular-nums text-primary dark:text-on-primary">
              {(v * 100).toFixed(1)}%
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

/* ───────────────────────────────────────────────────────────────────────────
   Subcomponent: Side-by-Side Comparison Table
   ─────────────────────────────────────────────────────────────────────────── */
const ComparisonView: React.FC<{
  labelA: string;
  labelB: string;
  resA: CruxApiResponse;
  resB: CruxApiResponse;
}> = ({ labelA, labelB, resA, resB }) => {
  const verdictA = getCwvVerdict(resA.record?.metrics);
  const verdictB = getCwvVerdict(resB.record?.metrics);

  return (
    <div className="flex flex-col gap-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {[
          { label: labelA, res: resA, verdict: verdictA },
          { label: labelB, res: resB, verdict: verdictB },
        ].map((side, i) => (
          <div
            key={i}
            className="border border-primary/20 dark:border-on-primary/20 p-4 bg-background dark:bg-neutral-950 flex items-center justify-between gap-3"
          >
            <div className="min-w-0">
              <div className="font-label-mono text-[10px] uppercase tracking-widest text-secondary mb-1">
                {i === 0 ? 'Baseline A' : 'Comparison B'}
              </div>
              <div className="font-medium text-sm truncate text-primary dark:text-on-primary">{side.label}</div>
            </div>
            {side.res.error ? (
              <span className="px-2 py-0.5 border border-rose-600/40 bg-rose-500/10 text-rose-700 dark:text-rose-400 font-label-mono text-[10px] uppercase shrink-0">
                No Data
              </span>
            ) : (
              <span
                className={`px-2 py-0.5 border font-label-mono text-[10px] uppercase shrink-0 ${
                  side.verdict.status === 'passed'
                    ? 'border-emerald-600/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400'
                    : side.verdict.status === 'failed'
                      ? 'border-rose-600/40 bg-rose-500/10 text-rose-700 dark:text-rose-400'
                      : 'border-primary/20 text-secondary'
                }`}
              >
                {side.verdict.status === 'passed' ? 'CWV Passed' : side.verdict.status === 'failed' ? 'CWV Failed' : 'Partial'}
              </span>
            )}
          </div>
        ))}
      </div>

      <div className="border border-primary/20 dark:border-on-primary/20 overflow-x-auto bg-background dark:bg-neutral-950">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-primary/20 dark:border-on-primary/20 font-label-mono text-[10px] uppercase tracking-widest text-secondary">
              <th className="py-3 px-4">Metric</th>
              <th className="py-3 px-4">{labelA}</th>
              <th className="py-3 px-4">{labelB}</th>
              <th className="py-3 px-4 text-right">Delta (B vs A)</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-primary/10 dark:divide-on-primary/10 text-sm">
            {METRICS.map((def) => {
              const valA = toNum(resA.record?.metrics?.[def.key]?.percentiles?.p75);
              const valB = toNum(resB.record?.metrics?.[def.key]?.percentiles?.p75);
              const ratA = getRating(def.key, valA);
              const ratB = getRating(def.key, valB);
              const delta = valA !== null && valB !== null ? valB - valA : null;

              return (
                <tr key={def.key} className="hover:bg-primary/[0.02] dark:hover:bg-on-primary/[0.02]">
                  <td className="py-3.5 px-4">
                    <div className="font-label-mono text-xs font-bold text-primary dark:text-on-primary">
                      {def.shortName}
                    </div>
                    <div className="text-[11px] text-secondary">{def.name}</div>
                  </td>
                  <td className="py-3.5 px-4 tabular-nums">
                    <div className="font-semibold text-primary dark:text-on-primary">
                      {formatMetricValue(valA, def.key)}
                    </div>
                    <span className={`font-label-mono text-[10px] uppercase ${ratA.text}`}>{ratA.label}</span>
                  </td>
                  <td className="py-3.5 px-4 tabular-nums">
                    <div className="font-semibold text-primary dark:text-on-primary">
                      {formatMetricValue(valB, def.key)}
                    </div>
                    <span className={`font-label-mono text-[10px] uppercase ${ratB.text}`}>{ratB.label}</span>
                  </td>
                  <td className="py-3.5 px-4 text-right font-label-mono text-xs tabular-nums">
                    {delta === null ? (
                      <span className="text-secondary">—</span>
                    ) : (
                      <span
                        className={
                          Math.abs(delta) < (def.key === 'cumulative_layout_shift' ? 0.002 : 5)
                            ? 'text-secondary'
                            : delta < 0
                              ? 'text-emerald-700 dark:text-emerald-400 font-semibold'
                              : 'text-rose-700 dark:text-rose-400 font-semibold'
                        }
                      >
                        {formatDelta(delta, def.key)} {delta < 0 ? 'better' : delta > 0 ? 'slower' : ''}
                      </span>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

/* ───────────────────────────────────────────────────────────────────────────
   Main Component: CruxApiApp
   ─────────────────────────────────────────────────────────────────────────── */
export const CruxApiApp: React.FC = () => {
  const [viewMode, setViewMode] = useState<ViewMode>('single');
  const [url, setUrl] = useState('https://web.dev');
  const [urlB, setUrlB] = useState('https://github.com');
  const [scope, setScope] = useState<Scope>('origin');
  const [formFactor, setFormFactor] = useState<FormFactor>('');

  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [result, setResult] = useState<CruxApiResponse | null>(null);
  const [compareResults, setCompareResults] = useState<{
    labelA: string;
    labelB: string;
    resA: CruxApiResponse;
    resB: CruxApiResponse;
  } | null>(null);

  const [recent, setRecent] = useState<string[]>([]);
  const [copiedNotice, setCopiedNotice] = useState<string | null>(null);
  const [showRawJson, setShowRawJson] = useState(false);

  const flashNotice = (msg: string) => {
    setCopiedNotice(msg);
    setTimeout(() => setCopiedNotice(null), 2200);
  };

  const saveRecent = useCallback((target: string) => {
    setRecent((prev) => {
      const next = [target, ...prev.filter((item) => item !== target)].slice(0, 6);
      try {
        localStorage.setItem(RECENT_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // ignore storage quota errors
      }
      return next;
    });
  }, []);

  const runAnalysis = useCallback(
    async (opts?: {
      targetA?: string;
      targetB?: string;
      nextScope?: Scope;
      nextDevice?: FormFactor;
      nextMode?: ViewMode;
    }) => {
      const activeMode = opts?.nextMode ?? viewMode;
      const activeScope = opts?.nextScope ?? scope;
      const activeDevice = opts?.nextDevice !== undefined ? opts.nextDevice : formFactor;
      const cleanA = normalizeInputUrl(opts?.targetA ?? url);
      const cleanB = normalizeInputUrl(opts?.targetB ?? urlB);

      if (!cleanA) {
        setErrorMsg('Please enter a URL or domain to analyse.');
        return;
      }
      try {
        new URL(cleanA);
      } catch {
        setErrorMsg('Please enter a valid URL or domain (e.g. web.dev).');
        return;
      }

      if (activeMode === 'url-compare') {
        if (!cleanB) {
          setErrorMsg('Please enter a second URL or domain to compare.');
          return;
        }
        try {
          new URL(cleanB);
        } catch {
          setErrorMsg('Please enter a valid comparison URL or domain.');
          return;
        }
      }

      setUrl(cleanA);
      if (activeMode === 'url-compare') setUrlB(cleanB);
      setErrorMsg(null);
      setLoading(true);

      // Sync shareable query params
      if (typeof window !== 'undefined') {
        const params = new URLSearchParams();
        params.set('url', cleanA);
        params.set('scope', activeScope);
        if (activeDevice) params.set('device', activeDevice);
        if (activeMode !== 'single') params.set('mode', activeMode);
        if (activeMode === 'url-compare' && cleanB) params.set('urlB', cleanB);
        window.history.replaceState(null, '', `${window.location.pathname}?${params.toString()}`);
      }

      saveRecent(cleanA);

      try {
        if (activeMode === 'single') {
          const res = await fetchCrux(cleanA, activeScope, activeDevice, true);
          setResult(res);
          setCompareResults(null);
        } else if (activeMode === 'device-compare') {
          const [phoneRes, desktopRes] = await Promise.all([
            fetchCrux(cleanA, activeScope, 'PHONE', false),
            fetchCrux(cleanA, activeScope, 'DESKTOP', false),
          ]);
          setResult(null);
          setCompareResults({
            labelA: `Phone (${cleanA})`,
            labelB: `Desktop (${cleanA})`,
            resA: phoneRes,
            resB: desktopRes,
          });
        } else {
          const [resA, resB] = await Promise.all([
            fetchCrux(cleanA, activeScope, activeDevice, false),
            fetchCrux(cleanB, activeScope, activeDevice, false),
          ]);
          setResult(null);
          setCompareResults({
            labelA: cleanA,
            labelB: cleanB,
            resA,
            resB,
          });
        }
      } catch (err: unknown) {
        const message = err instanceof Error ? err.message : 'Network error';
        setErrorMsg(`Request failed: ${message}`);
      } finally {
        setLoading(false);
      }
    },
    [viewMode, scope, formFactor, url, urlB, saveRecent]
  );

  // Hydrate recent queries & optional URL params on mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem(RECENT_STORAGE_KEY);
      if (saved) setRecent(JSON.parse(saved));
    } catch {
      // ignore
    }

    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      const qUrl = params.get('url');
      const qUrlB = params.get('urlB');
      const qScope = (params.get('scope') as Scope) || 'origin';
      const qDevice = ((params.get('device') || '').toUpperCase() as FormFactor) || '';
      const qMode = (params.get('mode') as ViewMode) || 'single';

      if (qUrl) {
        setUrl(qUrl);
        if (qUrlB) setUrlB(qUrlB);
        setScope(qScope === 'url' ? 'url' : 'origin');
        setFormFactor(['', 'PHONE', 'DESKTOP', 'TABLET'].includes(qDevice) ? qDevice : '');
        setViewMode(['single', 'device-compare', 'url-compare'].includes(qMode) ? qMode : 'single');
        runAnalysis({
          targetA: qUrl,
          targetB: qUrlB || urlB,
          nextScope: qScope === 'url' ? 'url' : 'origin',
          nextDevice: ['', 'PHONE', 'DESKTOP', 'TABLET'].includes(qDevice) ? qDevice : '',
          nextMode: ['single', 'device-compare', 'url-compare'].includes(qMode) ? qMode : 'single',
        });
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const copyMarkdownReport = () => {
    if (!result?.record) return;
    const keyLabel = result.record.key.url || result.record.key.origin || url;
    const verdict = getCwvVerdict(result.record.metrics);
    const period = result.record.collectionPeriod
      ? `${formatDate(result.record.collectionPeriod.firstDate)} to ${formatDate(result.record.collectionPeriod.lastDate)}`
      : 'N/A';

    const rows = METRICS.map((def) => {
      const p75 = result.record?.metrics?.[def.key]?.percentiles?.p75;
      const r = getRating(def.key, p75);
      return `| ${def.shortName} (${def.name}) | ${formatMetricValue(p75, def.key)} | ${r.label} |`;
    }).join('\n');

    const md = [
      `## CrUX Field Report — ${keyLabel}`,
      `- **Assessment:** ${verdict.label}`,
      `- **Scope:** ${result.record.key.origin ? 'Origin' : 'URL'} | **Device:** ${result.record.key.formFactor || 'All Devices'}`,
      `- **Collection Period:** ${period}`,
      '',
      '| Metric | p75 | Status |',
      '| :--- | :--- | :--- |',
      rows,
    ].join('\n');

    navigator.clipboard.writeText(md);
    flashNotice('Markdown report copied');
  };

  const downloadJson = () => {
    const payload = viewMode === 'single' ? result : compareResults;
    if (!payload) return;
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const href = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = href;
    a.download = `crux-report-${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(href);
    flashNotice('JSON downloaded');
  };

  const copyShareLink = () => {
    navigator.clipboard.writeText(window.location.href);
    flashNotice('Share link copied');
  };

  const verdict = getCwvVerdict(result?.record?.metrics);
  const queriedTarget = result?.record?.key?.url || result?.record?.key?.origin || result?.meta?.requestedTarget;
  const queriedScopeLabel = result?.record?.key?.origin ? 'Origin' : 'URL';
  const queriedDeviceLabel = result?.record?.key?.formFactor || 'All Devices';

  const coreMetrics = METRICS.filter((m) => m.tier === 'core');
  const diagnosticMetrics = METRICS.filter((m) => m.tier === 'diagnostic');

  return (
    <div className="w-full mt-0 animate-fade-in text-left font-sans">
      {/* Page Title & Actions (Entity Escaper style) */}
      <div className="flex flex-wrap items-start justify-between gap-3 mb-5">
        <div className="min-w-0">
          <h1 className="text-[1.75rem] font-bold tracking-tight text-primary dark:text-on-primary leading-tight mb-1.5">
            CrUX API
          </h1>
          <p className="text-secondary dark:text-secondary-fixed text-sm leading-relaxed max-w-2xl">
            Query Google&apos;s Chrome UX Report (CrUX) and 40-week History API for real-user Core Web Vitals,
            LCP sub-part waterfalls, supporting diagnostics, and traffic breakdowns.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <a
            href="/developer-and-web-utilities"
            data-astro-reload
            aria-label="Back to Developer & Web Utilities"
            title="Back to Developer & Web Utilities"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-primary/35 dark:border-on-primary/30 text-[13px] font-semibold text-primary/80 dark:text-on-primary/80 hover:bg-primary/10 dark:hover:bg-on-primary/10 hover:text-primary dark:hover:text-on-primary transition-colors whitespace-nowrap"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M19 12H5" />
              <path d="m12 19-7-7 7-7" />
            </svg>
            Back
          </a>
          <a
            href="https://github.com/alaric-visi/crux-api"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="View source on GitHub"
            title="View source on GitHub"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-primary/35 dark:border-on-primary/30 text-[13px] font-semibold text-primary/80 dark:text-on-primary/80 hover:bg-primary/10 dark:hover:bg-on-primary/10 hover:text-primary dark:hover:text-on-primary transition-colors whitespace-nowrap"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.09 3.29 9.4 7.86 10.92.58.11.79-.25.79-.56 0-.28-.01-1.02-.01-2-3.2.7-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.68-1.28-1.68-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.1 11.1 0 0 1 5.8 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.8 1.19 1.83 1.19 3.09 0 4.42-2.7 5.39-5.26 5.67.41.36.78 1.06.78 2.14 0 1.55-.01 2.79-.01 3.17 0 .31.21.68.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
            </svg>
            GitHub
          </a>
        </div>
      </div>

      {/* Mode Switcher Toolbar */}
      <div className="flex flex-wrap items-center gap-3 mb-5">
        <div className="inline-flex border border-primary/25 dark:border-on-primary/25 shrink-0">
          {(
            [
              { id: 'single', label: 'Single' },
              { id: 'device-compare', label: 'Phone vs Desktop' },
              { id: 'url-compare', label: 'Compare A / B' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => {
                setViewMode(tab.id);
                if (result || compareResults) {
                  runAnalysis({ nextMode: tab.id });
                }
              }}
              className={`px-3 py-1.5 font-label-mono text-[10px] uppercase tracking-wider transition-colors cursor-pointer ${
                viewMode === tab.id
                  ? 'bg-primary text-on-primary dark:bg-on-primary dark:text-primary'
                  : 'bg-transparent text-primary dark:text-on-primary hover:bg-primary/5 dark:hover:bg-on-primary/5'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Command Bar */}
      <div className="border border-primary/25 dark:border-on-primary/25 bg-background dark:bg-neutral-950 p-4 mb-6">
        <div className="flex flex-col lg:flex-row gap-3">
          <div className="flex-1 flex flex-col sm:flex-row gap-2 min-w-0">
            <input
              type="text"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && runAnalysis()}
              placeholder={viewMode === 'url-compare' ? 'Target A (e.g. web.dev)' : 'Enter URL or domain (e.g. web.dev)'}
              aria-label="Target URL or domain"
              className="flex-1 bg-transparent border border-primary/20 dark:border-on-primary/20 focus:border-primary dark:focus:border-on-primary px-3.5 py-2.5 text-sm outline-none text-primary dark:text-on-primary min-w-0 font-mono"
            />
            {viewMode === 'url-compare' && (
              <input
                type="text"
                value={urlB}
                onChange={(e) => setUrlB(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && runAnalysis()}
                placeholder="Target B (e.g. github.com)"
                aria-label="Comparison URL or domain"
                className="flex-1 bg-transparent border border-primary/20 dark:border-on-primary/20 focus:border-primary dark:focus:border-on-primary px-3.5 py-2.5 text-sm outline-none text-primary dark:text-on-primary min-w-0 font-mono"
              />
            )}
          </div>

          <button
            type="button"
            onClick={() => runAnalysis()}
            disabled={loading || !url.trim()}
            className="px-6 py-2.5 bg-primary text-on-primary dark:bg-on-primary dark:text-primary border border-primary dark:border-on-primary font-label-mono text-[11px] font-bold uppercase tracking-widest transition-all shadow-[2px_2px_0px_0px_rgba(0,0,0,0.6)] dark:shadow-[2px_2px_0px_0px_rgba(255,255,255,0.25)] hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px] disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer whitespace-nowrap"
          >
            {loading ? 'Querying…' : 'Analyse'}
          </button>
        </div>

        {/* Scope + Device Filter Controls */}
        <div className="flex flex-wrap items-center justify-between gap-4 mt-4 pt-3 border-t border-primary/10 dark:border-on-primary/10">
          <div className="flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-2">
              <span className="font-label-mono text-[10px] uppercase tracking-widest text-secondary">Scope</span>
              <div className="inline-flex border border-primary/20 dark:border-on-primary/20">
                {(['origin', 'url'] as const).map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => {
                      setScope(s);
                      if (result || compareResults) runAnalysis({ nextScope: s });
                    }}
                    className={`px-2.5 py-1 font-label-mono text-[10px] uppercase tracking-wider transition-colors cursor-pointer ${
                      scope === s
                        ? 'bg-primary text-on-primary dark:bg-on-primary dark:text-primary'
                        : 'text-secondary hover:text-primary dark:hover:text-on-primary'
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            {viewMode !== 'device-compare' && (
              <div className="flex items-center gap-2">
                <span className="font-label-mono text-[10px] uppercase tracking-widest text-secondary">Device</span>
                <div className="inline-flex border border-primary/20 dark:border-on-primary/20">
                  {(
                    [
                      { v: '', label: 'All' },
                      { v: 'PHONE', label: 'Phone' },
                      { v: 'DESKTOP', label: 'Desktop' },
                      { v: 'TABLET', label: 'Tablet' },
                    ] as const
                  ).map((d) => (
                    <button
                      key={d.label}
                      type="button"
                      onClick={() => {
                        setFormFactor(d.v);
                        if (result || compareResults) runAnalysis({ nextDevice: d.v });
                      }}
                      className={`px-2.5 py-1 font-label-mono text-[10px] uppercase tracking-wider transition-colors cursor-pointer ${
                        formFactor === d.v
                          ? 'bg-primary text-on-primary dark:bg-on-primary dark:text-primary'
                          : 'text-secondary hover:text-primary dark:hover:text-on-primary'
                      }`}
                    >
                      {d.label}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Quick Presets */}
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="font-label-mono text-[10px] uppercase tracking-widest text-secondary mr-1">Try:</span>
            {PRESETS.map((p) => (
              <button
                key={p.label}
                type="button"
                onClick={() => {
                  setUrl(p.url);
                  runAnalysis({ targetA: p.url });
                }}
                className="px-2 py-0.5 border border-primary/15 dark:border-on-primary/15 hover:border-primary dark:hover:border-on-primary font-label-mono text-[10px] text-secondary hover:text-primary dark:hover:text-on-primary transition-colors cursor-pointer"
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>

        {/* Recent Queries */}
        {recent.length > 0 && (
          <div className="flex flex-wrap items-center gap-1.5 mt-2.5">
            <span className="font-label-mono text-[10px] uppercase tracking-widest text-secondary mr-1">Recent:</span>
            {recent.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => {
                  setUrl(item);
                  runAnalysis({ targetA: item });
                }}
                className="px-2 py-0.5 bg-primary/[0.04] dark:bg-on-primary/[0.05] hover:bg-primary/10 dark:hover:bg-on-primary/10 font-mono text-[10px] text-secondary hover:text-primary dark:hover:text-on-primary transition-colors cursor-pointer max-w-[200px] truncate"
              >
                {item.replace(/^https?:\/\//, '')}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Validation / Network Error */}
      {errorMsg && (
        <div className="mb-6 p-4 border border-rose-600/40 bg-rose-500/10 text-rose-700 dark:text-rose-400 text-sm">
          {errorMsg}
        </div>
      )}

      {/* Loading Skeleton */}
      {loading && (
        <div className="flex flex-col gap-4 animate-pulse">
          <div className="h-16 border border-primary/15 dark:border-on-primary/15 bg-primary/[0.03] dark:bg-on-primary/[0.03]" />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                className="h-56 border border-primary/15 dark:border-on-primary/15 bg-primary/[0.03] dark:bg-on-primary/[0.03]"
              />
            ))}
          </div>
        </div>
      )}

      {/* Single Mode: Error / 404 with One-Click Origin Fallback */}
      {!loading && viewMode === 'single' && result?.error && (
        <div className="border border-rose-600/40 bg-rose-500/[0.06] p-6 mb-6">
          <div className="font-label-mono text-[11px] uppercase tracking-widest text-rose-700 dark:text-rose-400 font-bold mb-2">
            {result.error.code === 'NOT_FOUND' ? 'No Field Data Found' : 'API Error'}
          </div>
          <p className="text-sm text-primary dark:text-on-primary mb-4 max-w-2xl">{result.error.message}</p>
          {result.error.canFallbackToOrigin && result.error.suggestedOrigin && (
            <button
              type="button"
              onClick={() => {
                setScope('origin');
                setUrl(result.error!.suggestedOrigin!);
                runAnalysis({ targetA: result.error!.suggestedOrigin!, nextScope: 'origin' });
              }}
              className="px-4 py-2 bg-primary text-on-primary dark:bg-on-primary dark:text-primary font-label-mono text-[10px] uppercase tracking-widest cursor-pointer hover:opacity-90 transition-opacity"
            >
              Query Origin ({result.error.suggestedOrigin}) Instead
            </button>
          )}
        </div>
      )}

      {/* Single Mode: Results */}
      {!loading && viewMode === 'single' && result?.record && (
        <div className="flex flex-col gap-6">
          {/* CWV Assessment Banner & Metadata Strip */}
          <div className="border border-primary/25 dark:border-on-primary/25 bg-background dark:bg-neutral-950 p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="flex flex-col gap-2 min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className={`px-2.5 py-1 border font-label-mono text-[10px] font-bold uppercase tracking-widest ${
                    verdict.status === 'passed'
                      ? 'border-emerald-600/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400'
                      : verdict.status === 'failed'
                        ? 'border-rose-600/40 bg-rose-500/10 text-rose-700 dark:text-rose-400'
                        : 'border-primary/20 text-secondary'
                  }`}
                >
                  {verdict.label}
                </span>
                <span className="px-2 py-1 border border-primary/20 dark:border-on-primary/20 font-label-mono text-[10px] uppercase tracking-wider text-secondary">
                  {queriedScopeLabel}
                </span>
                <span className="px-2 py-1 border border-primary/20 dark:border-on-primary/20 font-label-mono text-[10px] uppercase tracking-wider text-secondary">
                  {queriedDeviceLabel}
                </span>
              </div>
              <div className="font-mono text-sm font-medium text-primary dark:text-on-primary break-all">
                {queriedTarget}
              </div>
              {result.record.collectionPeriod && (
                <div className="font-label-mono text-[10px] uppercase tracking-wider text-secondary">
                  28-Day Window: {formatDate(result.record.collectionPeriod.firstDate)} →{' '}
                  {formatDate(result.record.collectionPeriod.lastDate)}
                </div>
              )}
            </div>

            {/* Utility Actions */}
            <div className="flex flex-wrap items-center gap-2 shrink-0">
              {copiedNotice && (
                <span className="font-label-mono text-[10px] uppercase tracking-wider text-emerald-700 dark:text-emerald-400 mr-1">
                  {copiedNotice}
                </span>
              )}
              <button
                type="button"
                onClick={copyMarkdownReport}
                className="px-3 py-1.5 border border-primary/25 dark:border-on-primary/25 hover:border-primary dark:hover:border-on-primary font-label-mono text-[10px] uppercase tracking-wider text-primary dark:text-on-primary cursor-pointer transition-colors"
              >
                Copy Markdown
              </button>
              <button
                type="button"
                onClick={downloadJson}
                className="px-3 py-1.5 border border-primary/25 dark:border-on-primary/25 hover:border-primary dark:hover:border-on-primary font-label-mono text-[10px] uppercase tracking-wider text-primary dark:text-on-primary cursor-pointer transition-colors"
              >
                Export JSON
              </button>
              <button
                type="button"
                onClick={copyShareLink}
                className="px-3 py-1.5 border border-primary/25 dark:border-on-primary/25 hover:border-primary dark:hover:border-on-primary font-label-mono text-[10px] uppercase tracking-wider text-primary dark:text-on-primary cursor-pointer transition-colors"
              >
                Share Link
              </button>
            </div>
          </div>

          {/* URL Normalization Notice */}
          {result.urlNormalizationDetails?.originalUrl &&
            result.urlNormalizationDetails?.normalizedUrl &&
            result.urlNormalizationDetails.originalUrl !== result.urlNormalizationDetails.normalizedUrl && (
              <div className="border border-sky-600/30 bg-sky-500/[0.06] px-4 py-3 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs">
                <span className="font-label-mono text-[10px] font-bold uppercase tracking-widest text-sky-700 dark:text-sky-400">
                  URL Normalized
                </span>
                <span className="font-mono text-secondary break-all">
                  {result.urlNormalizationDetails.originalUrl}
                </span>
                <span className="text-secondary">→</span>
                <span className="font-mono text-primary dark:text-on-primary break-all">
                  {result.urlNormalizationDetails.normalizedUrl}
                </span>
              </div>
            )}

          {/* Primary Row: Core Web Vitals */}
          <div>
            <div className="font-label-mono text-[10px] uppercase tracking-widest text-secondary mb-3">
              Core Web Vitals (75th Percentile)
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {coreMetrics.map((def) => (
                <MetricCard
                  key={def.key}
                  def={def}
                  metricData={result.record?.metrics?.[def.key]}
                  historyData={result.history?.metrics?.[def.key]}
                  historyPeriods={result.history?.collectionPeriods}
                />
              ))}
            </div>
          </div>

          {/* LCP Sub-Parts Waterfall */}
          <LcpBreakdownPanel metrics={result.record.metrics} />

          {/* Secondary Row: Supporting Diagnostics */}
          <div>
            <div className="font-label-mono text-[10px] uppercase tracking-widest text-secondary mb-3">
              Supporting Diagnostics
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {diagnosticMetrics.map((def) => (
                <MetricCard
                  key={def.key}
                  def={def}
                  metricData={result.record?.metrics?.[def.key]}
                  historyData={result.history?.metrics?.[def.key]}
                  historyPeriods={result.history?.collectionPeriods}
                />
              ))}
            </div>
          </div>

          {/* Traffic Breakdown Strip */}
          {(result.record.metrics?.form_factors?.fractions ||
            result.record.metrics?.navigation_types?.fractions) && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <FractionBar
                title="Form Factor Distribution"
                fractions={result.record.metrics?.form_factors?.fractions}
              />
              <FractionBar
                title="Navigation Types"
                fractions={result.record.metrics?.navigation_types?.fractions}
              />
            </div>
          )}
        </div>
      )}

      {/* Comparison Mode Results */}
      {!loading && viewMode !== 'single' && compareResults && (
        <ComparisonView
          labelA={compareResults.labelA}
          labelB={compareResults.labelB}
          resA={compareResults.resA}
          resB={compareResults.resB}
        />
      )}

      {/* Empty Initial State */}
      {!loading && !result && !compareResults && !errorMsg && (
        <div className="border border-dashed border-primary/20 dark:border-on-primary/20 p-10 text-center">
          <div className="font-label-mono text-[11px] uppercase tracking-widest text-primary dark:text-on-primary mb-2">
            Ready to Query Chrome UX Report
          </div>
          <p className="text-sm text-secondary max-w-md mx-auto">
            Enter any domain or URL above—or select a preset—to inspect 28-day field metrics, 25-week historical
            trends, and Core Web Vitals pass/fail status.
          </p>
        </div>
      )}

      {/* Collapsible Raw JSON Inspector */}
      {(result || compareResults) && (
        <div className="mt-8 pt-4 border-t border-primary/10 dark:border-on-primary/10">
          <button
            type="button"
            onClick={() => setShowRawJson((v) => !v)}
            className="font-label-mono text-[10px] uppercase tracking-widest text-secondary hover:text-primary dark:hover:text-on-primary cursor-pointer"
          >
            {showRawJson ? '− Hide Raw API Payload' : '+ Inspect Raw API Payload'}
          </button>
          {showRawJson && (
            <pre className="mt-3 p-4 border border-primary/20 dark:border-on-primary/20 bg-neutral-950 text-neutral-300 font-mono text-[11px] max-h-80 overflow-auto">
              {JSON.stringify(viewMode === 'single' ? result : compareResults, null, 2)}
            </pre>
          )}
        </div>
      )}
    </div>
  );
};
