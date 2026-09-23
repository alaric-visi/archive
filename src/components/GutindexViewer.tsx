import React from 'react';
import rawGutindexHtml from '../data/gutindex.html?raw';

export interface GutindexViewerProps {
  code?: string;
}

export const GutindexViewer: React.FC<GutindexViewerProps> = ({ code }) => {
  const activeCode = code || rawGutindexHtml;

  return (
    <div className="flex flex-1 w-full pointer-events-auto bg-background relative overflow-hidden selection:bg-foreground selection:text-background h-[calc(100svh-81px)]">
      <div className="w-full bg-black/20 backdrop-blur-sm border-t border-black/5 dark:border-white/5 overflow-hidden h-full flex flex-col text-foreground">
        <header className="flex items-center justify-between border-b border-black/10 dark:border-white/10 bg-surface-container-low dark:bg-[oklch(0.18_0.02_250)] px-5 py-3">
          <div className="flex items-center gap-4">
            <a
              href="/notes/app-bundle-02"
              className="group inline-flex items-center justify-center w-7 h-7 border border-black/20 dark:border-white/40 hover:border-black dark:hover:border-white text-primary dark:text-white hover:bg-black dark:hover:bg-white hover:text-white dark:hover:text-black transition-all duration-200"
              title="Back to App Bundle 02"
            >
              <svg className="w-3.5 h-3.5 transform group-hover:-translate-x-0.5 transition-transform duration-200" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="square" strokeLinejoin="miter" strokeWidth={2} d="M19 12H5M12 19l-7-7 7-7" />
              </svg>
            </a>
            <div>
              <h2 className="text-base font-semibold tracking-tight text-primary dark:text-white leading-none mb-1">
                Gutindex Explorer
              </h2>
              <p className="text-[11px] text-primary/60 dark:text-white/50 leading-none">
                Interactive Gutenberg catalog viewer.
              </p>
            </div>
          </div>
        </header>
        <div className="flex-1 w-full relative">
          <iframe
            srcDoc={activeCode}
            className="absolute inset-0 w-full h-full border-none z-0 pointer-events-auto bg-surface-container-lowest dark:bg-primary"
            allow="autoplay; fullscreen"
            title="Gutendex Explorer"
          />
        </div>
      </div>
    </div>
  );
};

