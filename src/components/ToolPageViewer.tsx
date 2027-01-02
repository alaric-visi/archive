import React, { lazy, Suspense } from 'react';
import { toolPages } from '../data/toolPages';
import { fetchSource, useSource } from '../hooks/useSource';
import { GitHubAction, PieceShell, barFor } from './PieceBar';
import { CodeActions, CodePanel } from './ViewCode';

interface ToolComponent {
  App: React.LazyExoticComponent<React.ComponentType>;
  /** The component's own source, for a tool that has no served file to show. */
  loadSource?: () => Promise<string>;
}

const components: Record<string, ToolComponent> = {
  horoscope: { App: lazy(() => import('./HoroscopeApp').then((m) => ({ default: m.HoroscopeApp }))) },
  semaphore: { App: lazy(() => import('./SemaphoreApp').then((m) => ({ default: m.SemaphoreApp }))) },
  'crux-api': { App: lazy(() => import('./CruxApiApp').then((m) => ({ default: m.CruxApiApp }))) },
  prismjs: { App: lazy(() => import('./PrismStudioApp').then((m) => ({ default: m.PrismStudioApp }))) },
  'host-io': {
    App: lazy(() => import('./HostIoApp').then((m) => ({ default: m.HostIoApp }))),
    loadSource: () => import('./HostIoApp.tsx?raw').then((m) => m.default),
  },
  'logo-dev': {
    App: lazy(() => import('./LogoDevApp').then((m) => ({ default: m.LogoDevApp }))),
    loadSource: () => import('./LogoDevApp.tsx?raw').then((m) => m.default),
  },
};

const notAvailable = () => Promise.reject(new Error('This tool has no source to show'));

/** One of the tools in data/toolPages, or its source, below its bar. */
export const ToolPageViewer: React.FC<{ collection: string; slug: string }> = ({ collection, slug }) => {
  const { frame, source: file, github } = toolPages[slug];
  const { App, loadSource = notAvailable } = components[slug] ?? {};
  const source = useSource(file ? () => fetchSource(file) : loadSource);
  const bar = barFor(`/${collection}/${slug}`);

  return (
    <PieceShell bar={bar} actions={github ? <GitHubAction href={github} /> : <CodeActions source={source} />} className="h-auto min-h-stage">
      <div className="mx-auto w-full max-w-container-max flex-1 px-4 py-8 md:px-gutter">
        {source.isOpen ? (
          <CodePanel source={source} language={file ? 'html' : 'tsx'} className="h-[calc(100svh-15rem)]" />
        ) : App ? (
          <Suspense fallback={null}>
            <App />
          </Suspense>
        ) : (
          <iframe src={frame?.src} allow={frame?.allow} className="h-[900px] w-full border-none" title={bar.title} />
        )}
      </div>
    </PieceShell>
  );
};
