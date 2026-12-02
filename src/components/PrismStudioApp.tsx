import React, { useState, useMemo, useRef } from 'react';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import {
  okaidia,
  vscDarkPlus,
  oneDark,
  dracula,
  nord,
  tomorrow,
  nightOwl,
  synthwave84,
  atomDark,
  prism,
  oneLight,
  ghcolors,
  solarizedlight,
  coldarkCold,
} from 'react-syntax-highlighter/dist/esm/styles/prism';

interface ThemeDef {
  id: string;
  name: string;
  mode: 'dark' | 'light';
  bg: string;
  accent: string;
  style: Record<string, React.CSSProperties>;
  cdnCss: string;
}

const PRISM_CDN_VERSION = '1.30.0';
const PRISM_THEMES_CDN = '1.9.0';

const THEMES: ThemeDef[] = [
  {
    id: 'okaidia',
    name: 'Okaidia',
    mode: 'dark',
    bg: '#272822',
    accent: '#a6e22e',
    style: okaidia,
    cdnCss: `https://cdn.jsdelivr.net/npm/prismjs@${PRISM_CDN_VERSION}/themes/prism-okaidia.min.css`,
  },
  {
    id: 'vscDarkPlus',
    name: 'VS Code Dark+',
    mode: 'dark',
    bg: '#1e1e1e',
    accent: '#569cd6',
    style: vscDarkPlus,
    cdnCss: `https://cdn.jsdelivr.net/npm/prism-themes@${PRISM_THEMES_CDN}/themes/prism-vsc-dark-plus.min.css`,
  },
  {
    id: 'oneDark',
    name: 'One Dark',
    mode: 'dark',
    bg: '#282c34',
    accent: '#c678dd',
    style: oneDark,
    cdnCss: `https://cdn.jsdelivr.net/npm/prism-themes@${PRISM_THEMES_CDN}/themes/prism-one-dark.min.css`,
  },
  {
    id: 'dracula',
    name: 'Dracula',
    mode: 'dark',
    bg: '#282a36',
    accent: '#ff79c6',
    style: dracula,
    cdnCss: `https://cdn.jsdelivr.net/npm/prism-themes@${PRISM_THEMES_CDN}/themes/prism-dracula.min.css`,
  },
  {
    id: 'nord',
    name: 'Nord',
    mode: 'dark',
    bg: '#2e3440',
    accent: '#88c0d0',
    style: nord,
    cdnCss: `https://cdn.jsdelivr.net/npm/prism-themes@${PRISM_THEMES_CDN}/themes/prism-nord.min.css`,
  },
  {
    id: 'tomorrow',
    name: 'Tomorrow Night',
    mode: 'dark',
    bg: '#2d2d2d',
    accent: '#f99157',
    style: tomorrow,
    cdnCss: `https://cdn.jsdelivr.net/npm/prismjs@${PRISM_CDN_VERSION}/themes/prism-tomorrow.min.css`,
  },
  {
    id: 'nightOwl',
    name: 'Night Owl',
    mode: 'dark',
    bg: '#011627',
    accent: '#7fdbca',
    style: nightOwl,
    cdnCss: `https://cdn.jsdelivr.net/npm/prism-themes@${PRISM_THEMES_CDN}/themes/prism-night-owl.min.css`,
  },
  {
    id: 'synthwave84',
    name: "Synthwave '84",
    mode: 'dark',
    bg: '#262335',
    accent: '#ff7edb',
    style: synthwave84,
    cdnCss: `https://cdn.jsdelivr.net/npm/prism-themes@${PRISM_THEMES_CDN}/themes/prism-synthwave84.min.css`,
  },
  {
    id: 'atomDark',
    name: 'Atom Dark',
    mode: 'dark',
    bg: '#1d1f21',
    accent: '#96cbfe',
    style: atomDark,
    cdnCss: `https://cdn.jsdelivr.net/npm/prism-themes@${PRISM_THEMES_CDN}/themes/prism-atom-dark.min.css`,
  },
  {
    id: 'prism',
    name: 'Prism Default',
    mode: 'light',
    bg: '#f5f2f0',
    accent: '#0077aa',
    style: prism,
    cdnCss: `https://cdn.jsdelivr.net/npm/prismjs@${PRISM_CDN_VERSION}/themes/prism.min.css`,
  },
  {
    id: 'oneLight',
    name: 'One Light',
    mode: 'light',
    bg: '#fafafa',
    accent: '#a626a4',
    style: oneLight,
    cdnCss: `https://cdn.jsdelivr.net/npm/prism-themes@${PRISM_THEMES_CDN}/themes/prism-one-light.min.css`,
  },
  {
    id: 'ghcolors',
    name: 'GitHub Light',
    mode: 'light',
    bg: '#ffffff',
    accent: '#d73a49',
    style: ghcolors,
    cdnCss: `https://cdn.jsdelivr.net/npm/prism-themes@${PRISM_THEMES_CDN}/themes/prism-ghcolors.min.css`,
  },
  {
    id: 'solarizedlight',
    name: 'Solarized Light',
    mode: 'light',
    bg: '#fdf6e3',
    accent: '#268bd2',
    style: solarizedlight,
    cdnCss: `https://cdn.jsdelivr.net/npm/prismjs@${PRISM_CDN_VERSION}/themes/prism-solarizedlight.min.css`,
  },
  {
    id: 'coldarkCold',
    name: 'Coldark Cold',
    mode: 'light',
    bg: '#e3eaf2',
    accent: '#116b00',
    style: coldarkCold,
    cdnCss: `https://cdn.jsdelivr.net/npm/prism-themes@${PRISM_THEMES_CDN}/themes/prism-coldark-cold.min.css`,
  },
];

interface LanguagePreset {
  id: string;
  label: string;
  prismGrammar?: string;
  sample: string;
}

const LANGUAGES: LanguagePreset[] = [
  {
    id: 'typescript',
    label: 'TypeScript',
    prismGrammar: 'typescript',
    sample: `interface LineItem {
  name: string;
  price: number;
  quantity: number;
}

export function calculateInvoice(items: LineItem[], taxRate = 0.08) {
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const tax = +(subtotal * taxRate).toFixed(2);
  return { subtotal, tax, total: +(subtotal + tax).toFixed(2) };
}

const invoice = calculateInvoice([
  { name: 'TypeScript Handbook', price: 29.99, quantity: 1 },
  { name: 'Mechanical Keyboard', price: 89.0, quantity: 1 },
]);
console.table(invoice);`,
  },
  {
    id: 'javascript',
    label: 'JavaScript',
    sample: `async function fetchWithRetry(url, attempts = 3) {
  for (let i = 0; i < attempts; i++) {
    try {
      const res = await fetch(url);
      if (!res.ok) throw new Error(\`HTTP \${res.status}\`);
      return await res.json();
    } catch (err) {
      if (i === attempts - 1) throw err;
      await new Promise((r) => setTimeout(r, 250 * 2 ** i));
    }
  }
}`,
  },
  {
    id: 'tsx',
    label: 'TSX / React',
    prismGrammar: 'tsx',
    sample: `import React, { useState } from 'react';

export function Counter({ initial = 0 }: { initial?: number }) {
  const [count, setCount] = useState(initial);
  return (
    <button
      type="button"
      onClick={() => setCount((c) => c + 1)}
      className="px-4 py-2 border font-mono text-xs uppercase"
    >
      Count: {count}
    </button>
  );
}`,
  },
  {
    id: 'css',
    label: 'CSS',
    sample: `.bento-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 1.5rem;
  padding: 1.5rem;
}

.bento-card {
  border: 1px solid oklch(0.85 0.01 250 / 0.25);
  background: oklch(0.14 0.01 250);
  transition: transform 180ms cubic-bezier(0.16, 1, 0.3, 1);
}

.bento-card:hover {
  transform: translateY(-2px);
}`,
  },
  {
    id: 'markup',
    label: 'HTML',
    sample: `<article class="snippet-card" data-theme="okaidia">
  <header class="snippet-header">
    <h2>Prism.js Live Workbench</h2>
    <button type="button" aria-label="Copy snippet">Copy</button>
  </header>
  <pre class="line-numbers"><code class="language-js">console.log('ready');</code></pre>
</article>`,
  },
  {
    id: 'python',
    label: 'Python',
    prismGrammar: 'python',
    sample: `from dataclasses import dataclass

@dataclass(frozen=True)
class Point:
    x: float
    y: float

    def distance(self, other: "Point") -> float:
        return ((self.x - other.x) ** 2 + (self.y - other.y) ** 2) ** 0.5

p1, p2 = Point(0.0, 0.0), Point(3.0, 4.0)
print(f"Distance: {p1.distance(p2):.2f}")`,
  },
  {
    id: 'rust',
    label: 'Rust',
    prismGrammar: 'rust',
    sample: `fn fibonacci(n: u32) -> u64 {
    let (mut a, mut b) = (0u64, 1u64);
    for _ in 0..n {
        let next = a + b;
        a = b;
        b = next;
    }
    a
}

fn main() {
    println!("fib(20) = {}", fibonacci(20));
}`,
  },
  {
    id: 'go',
    label: 'Go',
    prismGrammar: 'go',
    sample: `package main

import (
    "fmt"
    "net/http"
)

func main() {
    http.HandleFunc("/health", func(w http.ResponseWriter, r *http.Request) {
        w.Header().Set("Content-Type", "application/json")
        fmt.Fprint(w, \`{"ok":true}\`)
    })
    http.ListenAndServe(":8080", nil)
}`,
  },
  {
    id: 'sql',
    label: 'SQL',
    prismGrammar: 'sql',
    sample: `SELECT
  origin,
  ROUND(AVG(lcp_p75)::numeric, 1) AS avg_lcp_ms,
  COUNT(*) AS samples
FROM crux_weekly_snapshots
WHERE recorded_at >= NOW() - INTERVAL '90 days'
GROUP BY origin
HAVING COUNT(*) >= 10
ORDER BY avg_lcp_ms ASC
LIMIT 25;`,
  },
  {
    id: 'json',
    label: 'JSON',
    prismGrammar: 'json',
    sample: `{
  "name": "prism-studio",
  "version": "2.0.0",
  "plugins": ["line-numbers", "line-highlight"],
  "theme": {
    "id": "okaidia",
    "mode": "dark"
  }
}`,
  },
  {
    id: 'bash',
    label: 'Bash',
    prismGrammar: 'bash',
    sample: `#!/usr/bin/env bash
set -euo pipefail

npm run build
echo "Build verified — ready to deploy."`,
  },
  {
    id: 'glsl',
    label: 'GLSL',
    prismGrammar: 'glsl',
    sample: `precision highp float;
uniform vec2 uResolution;
uniform float uTime;

void main() {
  vec2 uv = (gl_FragCoord.xy - 0.5 * uResolution) / uResolution.y;
  float r = length(uv);
  float wave = 0.5 + 0.5 * cos(r * 16.0 - uTime * 2.4);
  gl_FragColor = vec4(vec3(wave * 0.25, wave * 0.72, wave), 1.0);
}`,
  },
];

function parseHighlightLines(spec: string): Set<number> {
  const result = new Set<number>();
  for (const part of spec.split(',')) {
    const trimmed = part.trim();
    if (!trimmed) continue;
    if (trimmed.includes('-')) {
      const [startStr, endStr] = trimmed.split('-');
      const start = parseInt(startStr, 10);
      const end = parseInt(endStr, 10);
      if (Number.isFinite(start) && Number.isFinite(end) && start > 0 && end >= start) {
        for (let i = start; i <= Math.min(end, start + 500); i++) result.add(i);
      }
    } else {
      const n = parseInt(trimmed, 10);
      if (Number.isFinite(n) && n > 0) result.add(n);
    }
  }
  return result;
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export const PrismStudioApp: React.FC = () => {
  const [themeId, setThemeId] = useState<string>('okaidia');
  const [languageId, setLanguageId] = useState<string>('typescript');
  const [code, setCode] = useState<string>(LANGUAGES[0].sample);
  const [layoutMode, setLayoutMode] = useState<'split' | 'preview'>('split');

  const [showLineNumbers, setShowLineNumbers] = useState<boolean>(true);
  const [startLine, setStartLine] = useState<number>(1);
  const [highlightSpec, setHighlightSpec] = useState<string>('7-10');
  const [wrapLines, setWrapLines] = useState<boolean>(true);
  const [fontSize, setFontSize] = useState<number>(13);

  const [showEmbedModal, setShowEmbedModal] = useState<boolean>(false);
  const [notice, setNotice] = useState<string | null>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const activeTheme = useMemo(
    () => THEMES.find((t) => t.id === themeId) || THEMES[0],
    [themeId]
  );
  const activeLanguage = useMemo(
    () => LANGUAGES.find((l) => l.id === languageId) || LANGUAGES[0],
    [languageId]
  );
  const highlightedLines = useMemo(() => parseHighlightLines(highlightSpec), [highlightSpec]);

  const flash = (msg: string) => {
    setNotice(msg);
    setTimeout(() => setNotice(null), 2000);
  };

  const handleLanguageChange = (nextLangId: string) => {
    const prevPreset = LANGUAGES.find((l) => l.id === languageId);
    const nextPreset = LANGUAGES.find((l) => l.id === nextLangId);
    setLanguageId(nextLangId);
    // Replace code only if user hasn't customized the current preset or input is empty
    if (nextPreset && (!code.trim() || code === prevPreset?.sample)) {
      setCode(nextPreset.sample);
    }
  };

  const handleTabKey = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key !== 'Tab') return;
    e.preventDefault();
    const el = e.currentTarget;
    const start = el.selectionStart;
    const end = el.selectionEnd;
    const updated = code.slice(0, start) + '  ' + code.slice(end);
    setCode(updated);
    requestAnimationFrame(() => {
      if (textareaRef.current) {
        textareaRef.current.selectionStart = textareaRef.current.selectionEnd = start + 2;
      }
    });
  };

  const embedSnippet = useMemo(() => {
    const cssLinks = [
      `<link rel="stylesheet" href="${activeTheme.cdnCss}" />`,
      ...(showLineNumbers
        ? [
            `<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/prismjs@${PRISM_CDN_VERSION}/plugins/line-numbers/prism-line-numbers.min.css" />`,
          ]
        : []),
      ...(highlightSpec.trim()
        ? [
            `<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/prismjs@${PRISM_CDN_VERSION}/plugins/line-highlight/prism-line-highlight.min.css" />`,
          ]
        : []),
    ];

    const jsScripts = [
      `<script src="https://cdn.jsdelivr.net/npm/prismjs@${PRISM_CDN_VERSION}/prism.min.js"></script>`,
      ...(activeLanguage.prismGrammar
        ? [
            `<script src="https://cdn.jsdelivr.net/npm/prismjs@${PRISM_CDN_VERSION}/components/prism-${activeLanguage.prismGrammar}.min.js"></script>`,
          ]
        : []),
      ...(showLineNumbers
        ? [
            `<script src="https://cdn.jsdelivr.net/npm/prismjs@${PRISM_CDN_VERSION}/plugins/line-numbers/prism-line-numbers.min.js"></script>`,
          ]
        : []),
      ...(highlightSpec.trim()
        ? [
            `<script src="https://cdn.jsdelivr.net/npm/prismjs@${PRISM_CDN_VERSION}/plugins/line-highlight/prism-line-highlight.min.js"></script>`,
          ]
        : []),
    ];

    const preAttrs = [
      showLineNumbers ? 'class="line-numbers"' : '',
      showLineNumbers && startLine !== 1 ? `data-start="${startLine}"` : '',
      highlightSpec.trim() ? `data-line="${escapeHtml(highlightSpec.trim())}"` : '',
    ]
      .filter(Boolean)
      .join(' ');

    return [
      '<!-- Prism.js Styles -->',
      ...cssLinks,
      '',
      `<pre${preAttrs ? ' ' + preAttrs : ''}><code class="language-${activeLanguage.id}">${escapeHtml(code)}</code></pre>`,
      '',
      '<!-- Prism.js Scripts -->',
      ...jsScripts,
    ].join('\n');
  }, [activeTheme, activeLanguage, showLineNumbers, startLine, highlightSpec, code]);

  const downloadStandaloneHtml = () => {
    const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Prism.js Snippet — ${activeTheme.name}</title>
  <style>
    body { margin: 0; padding: 2rem; background: ${activeTheme.bg}; font-family: ui-monospace, SFMono-Regular, Menlo, monospace; }
    pre { max-width: 960px; margin: 0 auto; font-size: ${fontSize}px !important; }
  </style>
</head>
<body>
${embedSnippet}
</body>
</html>`;
    const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `prism-${activeLanguage.id}-${activeTheme.id}.html`;
    a.click();
    URL.revokeObjectURL(url);
    flash('Standalone HTML downloaded');
  };

  const lineCount = code.split('\n').length;
  const charCount = code.length;
  const darkThemes = THEMES.filter((t) => t.mode === 'dark');
  const lightThemes = THEMES.filter((t) => t.mode === 'light');

  return (
    <div className="w-full min-w-0 max-w-full mt-0 animate-fade-in text-left font-sans">
      {/* Header Description & Layout Toggle */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
        <p className="text-secondary dark:text-secondary-fixed text-sm leading-relaxed max-w-2xl">
          Interactive Prism.js syntax highlighting workbench. Paste or edit code across 12 languages, preview 14
          official themes with line numbers and line highlighting, and export ready-to-paste CDN embeds.
        </p>

        <div className="inline-flex border border-primary/25 dark:border-on-primary/25 self-start md:self-auto shrink-0">
          {(
            [
              { id: 'split', label: 'Split Workbench' },
              { id: 'preview', label: 'Preview Only' },
            ] as const
          ).map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => setLayoutMode(m.id)}
              className={`px-3 py-1.5 font-label-mono text-[10px] uppercase tracking-wider transition-colors cursor-pointer ${
                layoutMode === m.id
                  ? 'bg-primary text-on-primary dark:bg-on-primary dark:text-primary'
                  : 'text-primary dark:text-on-primary hover:bg-primary/5 dark:hover:bg-on-primary/5'
              }`}
            >
              {m.label}
            </button>
          ))}
        </div>
      </div>

      {/* Controls Bar */}
      <div className="border border-primary/25 dark:border-on-primary/25 bg-background dark:bg-neutral-950 p-4 mb-6 flex flex-col gap-4">
        {/* Theme Swatch Selector */}
        <div className="flex flex-col gap-2">
          <div className="flex items-center justify-between">
            <span className="font-label-mono text-[10px] uppercase tracking-widest text-secondary">
              Theme ({activeTheme.name} · {activeTheme.mode})
            </span>
            {notice && (
              <span className="font-label-mono text-[10px] uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                {notice}
              </span>
            )}
          </div>

          <div className="flex flex-wrap gap-1.5">
            {darkThemes.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setThemeId(t.id)}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 border font-label-mono text-[10px] uppercase tracking-wider transition-colors cursor-pointer ${
                  themeId === t.id
                    ? 'border-primary dark:border-on-primary bg-primary text-on-primary dark:bg-on-primary dark:text-primary'
                    : 'border-primary/20 dark:border-on-primary/20 text-secondary hover:border-primary dark:hover:border-on-primary hover:text-primary dark:hover:text-on-primary'
                }`}
              >
                <span
                  className="inline-block w-2.5 h-2.5 border border-black/30 shrink-0"
                  style={{ background: `linear-gradient(135deg, ${t.bg} 55%, ${t.accent} 55%)` }}
                />
                {t.name}
              </button>
            ))}
            <span className="w-px bg-primary/20 dark:bg-on-primary/20 mx-1 self-stretch hidden sm:inline-block" />
            {lightThemes.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setThemeId(t.id)}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 border font-label-mono text-[10px] uppercase tracking-wider transition-colors cursor-pointer ${
                  themeId === t.id
                    ? 'border-primary dark:border-on-primary bg-primary text-on-primary dark:bg-on-primary dark:text-primary'
                    : 'border-primary/20 dark:border-on-primary/20 text-secondary hover:border-primary dark:hover:border-on-primary hover:text-primary dark:hover:text-on-primary'
                }`}
              >
                <span
                  className="inline-block w-2.5 h-2.5 border border-black/30 shrink-0"
                  style={{ background: `linear-gradient(135deg, ${t.bg} 55%, ${t.accent} 55%)` }}
                />
                {t.name}
              </button>
            ))}
          </div>
        </div>

        {/* Language, Plugin & Typography Controls */}
        <div className="flex flex-wrap items-center justify-between gap-4 pt-3 border-t border-primary/10 dark:border-on-primary/10">
          <div className="flex flex-wrap items-center gap-4">
            {/* Language */}
            <label className="flex items-center gap-2">
              <span className="font-label-mono text-[10px] uppercase tracking-widest text-secondary">Lang</span>
              <select
                value={languageId}
                onChange={(e) => handleLanguageChange(e.target.value)}
                className="bg-transparent border border-primary/25 dark:border-on-primary/25 px-2.5 py-1 font-label-mono text-[11px] text-primary dark:text-on-primary outline-none cursor-pointer dark:[color-scheme:dark]"
              >
                {LANGUAGES.map((l) => (
                  <option key={l.id} value={l.id}>
                    {l.label}
                  </option>
                ))}
              </select>
            </label>

            {/* Line Numbers + Start Line */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setShowLineNumbers((v) => !v)}
                className={`px-2.5 py-1 border font-label-mono text-[10px] uppercase tracking-wider cursor-pointer transition-colors ${
                  showLineNumbers
                    ? 'border-primary dark:border-on-primary bg-primary text-on-primary dark:bg-on-primary dark:text-primary'
                    : 'border-primary/20 dark:border-on-primary/20 text-secondary'
                }`}
              >
                Line Numbers
              </button>
              {showLineNumbers && (
                <label className="flex items-center gap-1.5">
                  <span className="font-label-mono text-[10px] uppercase tracking-wider text-secondary">Start</span>
                  <input
                    type="number"
                    min={1}
                    max={9999}
                    value={startLine}
                    onChange={(e) => setStartLine(Math.max(1, parseInt(e.target.value, 10) || 1))}
                    className="w-14 bg-transparent border border-primary/20 dark:border-on-primary/20 px-2 py-1 font-mono text-[11px] text-primary dark:text-on-primary outline-none tabular-nums"
                  />
                </label>
              )}
            </div>

            {/* Highlight Lines */}
            <label className="flex items-center gap-2">
              <span className="font-label-mono text-[10px] uppercase tracking-widest text-secondary">Highlight</span>
              <input
                type="text"
                value={highlightSpec}
                onChange={(e) => setHighlightSpec(e.target.value)}
                placeholder="e.g. 2, 5-7"
                className="w-28 bg-transparent border border-primary/20 dark:border-on-primary/20 focus:border-primary dark:focus:border-on-primary px-2 py-1 font-mono text-[11px] text-primary dark:text-on-primary outline-none"
              />
            </label>

            {/* Word Wrap */}
            <button
              type="button"
              onClick={() => setWrapLines((v) => !v)}
              className={`px-2.5 py-1 border font-label-mono text-[10px] uppercase tracking-wider cursor-pointer transition-colors ${
                wrapLines
                  ? 'border-primary dark:border-on-primary bg-primary text-on-primary dark:bg-on-primary dark:text-primary'
                  : 'border-primary/20 dark:border-on-primary/20 text-secondary'
              }`}
            >
              Wrap
            </button>

            {/* Font Size */}
            <div className="flex items-center gap-1">
              <span className="font-label-mono text-[10px] uppercase tracking-widest text-secondary mr-1">Size</span>
              {[12, 13, 14, 16].map((sz) => (
                <button
                  key={sz}
                  type="button"
                  onClick={() => setFontSize(sz)}
                  className={`px-1.5 py-0.5 border font-label-mono text-[10px] tabular-nums cursor-pointer transition-colors ${
                    fontSize === sz
                      ? 'border-primary dark:border-on-primary bg-primary text-on-primary dark:bg-on-primary dark:text-primary'
                      : 'border-primary/20 dark:border-on-primary/20 text-secondary'
                  }`}
                >
                  {sz}
                </button>
              ))}
            </div>
          </div>

          {/* Export Actions */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setShowEmbedModal((v) => !v)}
              className="px-3 py-1.5 border border-primary/25 dark:border-on-primary/25 hover:border-primary dark:hover:border-on-primary font-label-mono text-[10px] uppercase tracking-wider text-primary dark:text-on-primary cursor-pointer transition-colors"
            >
              {showEmbedModal ? 'Hide CDN Embed' : 'CDN Embed'}
            </button>
            <button
              type="button"
              onClick={downloadStandaloneHtml}
              className="px-3 py-1.5 border border-primary/25 dark:border-on-primary/25 hover:border-primary dark:hover:border-on-primary font-label-mono text-[10px] uppercase tracking-wider text-primary dark:text-on-primary cursor-pointer transition-colors"
            >
              Export HTML
            </button>
          </div>
        </div>
      </div>

      {/* Optional CDN Embed Drawer */}
      {showEmbedModal && (
        <div className="border border-primary/25 dark:border-on-primary/25 bg-neutral-950 text-neutral-200 p-4 mb-6">
          <div className="flex items-center justify-between gap-2 mb-3">
            <span className="font-label-mono text-[10px] uppercase tracking-widest text-neutral-400">
              Ready-to-Paste Prism.js CDN Embed ({activeTheme.name} · {activeLanguage.label})
            </span>
            <button
              type="button"
              onClick={() => {
                navigator.clipboard.writeText(embedSnippet);
                flash('CDN embed copied');
              }}
              className="px-3 py-1 border border-neutral-600 hover:border-white font-label-mono text-[10px] uppercase tracking-wider text-white cursor-pointer transition-colors"
            >
              Copy Embed
            </button>
          </div>
          <pre className="font-mono text-[11px] leading-relaxed whitespace-pre-wrap break-words overflow-x-hidden max-h-60 overflow-y-auto text-neutral-300 m-0">
            {embedSnippet}
          </pre>
        </div>
      )}

      {/* Split Workbench or Preview-Only */}
      <div
        className={`grid gap-5 pb-12 min-w-0 ${
          layoutMode === 'split' ? 'grid-cols-1 lg:grid-cols-2' : 'grid-cols-1'
        }`}
      >
        {layoutMode === 'split' && (
          <div className="border border-primary/20 dark:border-on-primary/20 bg-background dark:bg-neutral-950 flex flex-col min-w-0">
            <div className="flex items-center justify-between px-4 py-2.5 border-b border-primary/15 dark:border-on-primary/15">
              <div className="flex items-center gap-3">
                <span className="font-label-mono text-[10px] font-bold uppercase tracking-widest text-primary dark:text-on-primary">
                  Input
                </span>
                <span className="font-label-mono text-[10px] text-secondary tabular-nums">
                  {lineCount} lines · {charCount} chars
                </span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setCode(activeLanguage.sample);
                    flash('Sample restored');
                  }}
                  className="font-label-mono text-[10px] uppercase tracking-wider text-secondary hover:text-primary dark:hover:text-on-primary cursor-pointer"
                >
                  Reset Sample
                </button>
                <button
                  type="button"
                  onClick={() => setCode('')}
                  className="font-label-mono text-[10px] uppercase tracking-wider text-secondary hover:text-rose-600 dark:hover:text-rose-400 cursor-pointer"
                >
                  Clear
                </button>
              </div>
            </div>
            <textarea
              ref={textareaRef}
              value={code}
              onChange={(e) => setCode(e.target.value)}
              onKeyDown={handleTabKey}
              spellCheck={false}
              placeholder="Paste or type your code here..."
              aria-label="Source code editor"
              className="w-full flex-1 min-h-[380px] p-4 bg-transparent text-primary dark:text-on-primary font-mono leading-relaxed outline-none resize-y"
              style={{ fontSize: `${fontSize}px`, tabSize: 2 }}
            />
          </div>
        )}

        {/* Live Highlighted Preview */}
        <div className="border border-primary/20 dark:border-on-primary/20 flex flex-col min-w-0 overflow-hidden">
          <div
            className="flex items-center justify-between px-4 py-2.5 border-b border-black/15"
            style={{
              backgroundColor: activeTheme.bg,
              color: activeTheme.mode === 'dark' ? '#e5e7eb' : '#1f2937',
            }}
          >
            <div className="flex items-center gap-2.5">
              <span
                className="inline-block w-2 h-2"
                style={{ backgroundColor: activeTheme.accent }}
              />
              <span className="font-label-mono text-[10px] font-bold uppercase tracking-widest">
                {activeLanguage.label}
              </span>
              <span className="font-label-mono text-[10px] uppercase tracking-wider opacity-65">
                {activeTheme.name}
              </span>
            </div>
            <button
              type="button"
              onClick={() => {
                navigator.clipboard.writeText(code);
                flash('Code copied');
              }}
              className="px-2.5 py-1 border border-current/30 hover:border-current font-label-mono text-[10px] uppercase tracking-wider cursor-pointer transition-opacity opacity-80 hover:opacity-100"
            >
              Copy Code
            </button>
          </div>

          <div
            className={`flex-1 min-h-[380px] overflow-y-auto ${wrapLines ? 'overflow-x-hidden' : 'overflow-x-auto'}`}
            style={{ backgroundColor: activeTheme.bg }}
          >
            <SyntaxHighlighter
              language={activeLanguage.id}
              style={activeTheme.style}
              showLineNumbers={showLineNumbers}
              startingLineNumber={startLine}
              wrapLines={true}
              wrapLongLines={wrapLines}
              codeTagProps={{
                style: {
                  fontSize: `${fontSize}px`,
                  lineHeight: 1.65,
                  ...(wrapLines
                    ? {
                        whiteSpace: 'pre-wrap',
                        wordBreak: 'break-word',
                        overflowWrap: 'anywhere',
                      }
                    : {
                        whiteSpace: 'pre',
                      }),
                },
              }}
              lineProps={(lineNumber) => {
                const isHighlighted = highlightedLines.has(lineNumber);
                return {
                  style: {
                    display: 'block',
                    whiteSpace: wrapLines ? 'pre-wrap' : 'pre',
                    wordBreak: wrapLines ? 'break-word' : 'normal',
                    overflowWrap: wrapLines ? 'anywhere' : 'normal',
                    backgroundColor: isHighlighted
                      ? activeTheme.mode === 'dark'
                        ? 'rgba(255, 255, 255, 0.10)'
                        : 'rgba(0, 0, 0, 0.07)'
                      : undefined,
                    borderLeft: isHighlighted
                      ? `3px solid ${activeTheme.accent}`
                      : '3px solid transparent',
                    paddingLeft: '0.75rem',
                    marginLeft: '-0.75rem',
                  },
                };
              }}
              customStyle={{
                margin: 0,
                padding: '1rem',
                fontSize: `${fontSize}px`,
                lineHeight: 1.65,
                background: activeTheme.bg,
                minHeight: '380px',
                whiteSpace: wrapLines ? 'pre-wrap' : 'pre',
                wordBreak: wrapLines ? 'break-word' : 'normal',
                overflowWrap: wrapLines ? 'anywhere' : 'normal',
                overflowX: wrapLines ? 'hidden' : 'auto',
              }}
              lineNumberStyle={{
                minWidth: '2.5em',
                paddingRight: '1em',
                opacity: 0.45,
                userSelect: 'none',
              }}
            >
              {code || ' '}
            </SyntaxHighlighter>
          </div>
        </div>
      </div>
    </div>
  );
};
