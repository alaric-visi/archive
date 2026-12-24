import React, { lazy, Suspense, useState } from 'react';
import { useSource } from '../hooks/useSource';
import { BackArrowIcon } from './BackArrowIcon';

const ToolCodeBlock = lazy(() => import('./ToolCodeBlock'));

const tools = {
  'host-io': {
    title: 'Host.io Domain Intelligence',
    subtitle: 'Web metadata, DNS records, IP/ASN geolocation & reverse-lookup pivoting.',
    App: lazy(() => import('./HostIoApp').then((m) => ({ default: m.HostIoApp }))),
    loadSource: () => import('./HostIoApp.tsx?raw').then((m) => m.default),
  },
  'logo-dev': {
    title: 'Logo.dev Brand Explorer',
    subtitle: 'Company logo search, live CDN customizer, brand variants & asset downloads.',
    App: lazy(() => import('./LogoDevApp').then((m) => ({ default: m.LogoDevApp }))),
    loadSource: () => import('./LogoDevApp.tsx?raw').then((m) => m.default),
  },
};

const BUTTON = 'px-4 py-2 font-label-mono text-[10px] uppercase bg-primary text-on-primary dark:bg-on-primary dark:text-primary hover:bg-background hover:text-primary dark:hover:bg-black dark:hover:text-on-primary border border-primary dark:border-on-primary transition-colors cursor-pointer';
const CODE_FONT = 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace';

/** Host.io and Logo.dev: a titled header above the tool, or above its own source. */
export const DeveloperToolViewer: React.FC<{ item: keyof typeof tools }> = ({ item }) => {
  const { title, subtitle, App, loadSource } = tools[item];
  const [showCode, setShowCode] = useState(false);
  const { source, display } = useSource(loadSource, showCode);

  return (
    <div className="flex flex-col flex-none w-full min-h-[calc(100svh-81px)] pointer-events-auto bg-background dark:bg-primary text-primary dark:text-on-primary border-t border-black/5 dark:border-white/5">
      <header className="shrink-0 w-full flex items-center justify-between gap-4 border-b border-black/10 dark:border-white/10 bg-surface-container-low dark:bg-[oklch(0.18_0.02_250)] px-5 py-3">
        <div className="flex items-center gap-4 min-w-0">
          <a
            href="/developer-and-web-utilities"
            data-astro-reload
            className="group inline-flex items-center justify-center w-7 h-7 shrink-0 border border-black/20 dark:border-white/40 hover:border-black dark:hover:border-white text-primary dark:text-white hover:bg-black dark:hover:bg-white hover:text-white dark:hover:text-black transition-all duration-200"
            title="Back to Developer & Web Utilities"
          >
            <BackArrowIcon />
          </a>
          <div className="min-w-0">
            <h1 className="text-base font-semibold tracking-tight text-primary dark:text-white leading-none mb-1 truncate">{title}</h1>
            <p className="text-[11px] text-primary/60 dark:text-white/50 leading-none truncate">{subtitle}</p>
          </div>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          {showCode && source !== null && (
            <button type="button" onClick={() => navigator.clipboard.writeText(source)} className={BUTTON}>
              Copy
            </button>
          )}
          <button type="button" onClick={() => setShowCode((open) => !open)} className={BUTTON}>
            {showCode ? 'View App' : 'View Code'}
          </button>
        </div>
      </header>

      <div className="flex-1 w-full px-5 md:px-8 py-6">
        <Suspense fallback={null}>
          {showCode ? (
            <div className="w-full overflow-x-hidden border border-primary/20 dark:border-on-primary/20 bg-[#1e1e1e]">
              <ToolCodeBlock
                language="tsx"
                code={display}
                style={{ fontFamily: CODE_FONT, padding: '1.5rem', fontSize: '12px', lineHeight: '1.6', maxHeight: 'calc(100svh - 190px)' }}
              />
            </div>
          ) : (
            <App />
          )}
        </Suspense>
      </div>
    </div>
  );
};
