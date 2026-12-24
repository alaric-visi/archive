import React from 'react';
import { PrismStudioApp } from './PrismStudioApp';

export const PrismStudioViewer: React.FC = () => {
  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  };

  return (
    <div className="flex flex-col flex-none w-full min-h-[calc(100svh-81px)] pointer-events-auto bg-background dark:bg-primary text-primary dark:text-on-primary">
      <nav
        aria-label="Archive navigation"
        className="w-full flex items-center justify-between gap-2 px-5 md:px-8 pt-4 pb-2"
      >
        <a
          href="/developer-and-web-utilities"
          data-astro-reload
          title="Back to Developer & Web Utilities"
          aria-label="Back to Developer & Web Utilities"
          className="inline-flex items-center justify-center gap-1.5 h-[30px] px-2.5 rounded-[4px] border border-primary/25 dark:border-white/25 bg-background/80 dark:bg-black/40 backdrop-blur-sm text-primary dark:text-white hover:border-primary dark:hover:border-white font-label-mono text-[11px] font-semibold tracking-[0.08em] transition-colors"
        >
          ← BACK
        </a>
        <div className="flex items-center gap-2">
          <a
            href="https://github.com/alaric-visi/prismjs-playground"
            target="_blank"
            rel="noopener noreferrer"
            title="View on GitHub"
            aria-label="View on GitHub"
            className="inline-flex items-center justify-center gap-1.5 h-[30px] px-2.5 rounded-[4px] border border-primary/25 dark:border-white/25 bg-background/80 dark:bg-black/40 backdrop-blur-sm text-primary dark:text-white hover:border-primary dark:hover:border-white font-label-mono text-[11px] font-semibold tracking-[0.08em] transition-colors"
          >
            <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.7-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.68-1.28-1.68-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.1 11.1 0 0 1 5.8 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.8 1.19 1.83 1.19 3.09 0 4.42-2.7 5.39-5.26 5.67.41.36.78 1.06.78 2.14 0 1.55-.01 2.79-.01 3.17 0 .31.21.68.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
            </svg>
            <span>GITHUB</span>
          </a>
          <button
            type="button"
            onClick={toggleFullscreen}
            title="Toggle fullscreen"
            aria-label="Toggle fullscreen"
            className="inline-flex items-center justify-center w-[30px] h-[30px] rounded-[4px] border border-primary/25 dark:border-white/25 bg-background/80 dark:bg-black/40 backdrop-blur-sm text-primary dark:text-white hover:border-primary dark:hover:border-white text-[14px] cursor-pointer transition-colors"
          >
            ⛶
          </button>
        </div>
      </nav>

      <div className="flex-1 w-full px-5 md:px-8 pt-2 pb-6">
        <PrismStudioApp />
      </div>
    </div>
  );
};
