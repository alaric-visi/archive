import React from 'react';

export const CarromViewer: React.FC = () => {
  return (
    <div className="flex flex-col flex-none w-full h-[calc(100svh-81px)] min-h-[600px] bg-surface-container-lowest dark:bg-primary text-primary dark:text-on-primary relative overflow-hidden pointer-events-auto">
      <nav
        aria-label="Archive navigation"
        className="shrink-0 w-full flex items-center justify-between gap-3 px-6 lg:px-20 py-3 border-b border-primary/15 dark:border-white/15 bg-surface-container-lowest dark:bg-primary"
      >
        <a
          href="/games"
          data-astro-reload
          onClick={() => {
            if (typeof window !== 'undefined') {
              localStorage.setItem('archive_menu_hidden', 'false');
              window.dispatchEvent(new Event('archive-menu-toggle'));
            }
          }}
          aria-label="Back to Games"
          title="Back to Games"
          className="inline-flex items-center gap-1.5 min-h-[28px] px-2.5 py-1 border border-primary/20 dark:border-white/20 hover:border-primary dark:hover:border-white rounded-[2px] text-primary dark:text-white font-label-mono text-[11px] transition-colors"
        >
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M19 12H5" />
            <path d="m12 19-7-7 7-7" />
          </svg>
          Back
        </a>
        <div className="flex items-center gap-2">
          <a
            href="https://github.com/alaric-visi/carrom"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="View source on GitHub"
            title="View source on GitHub"
            className="inline-flex items-center gap-1.5 min-h-[28px] px-2.5 py-1 border border-primary/20 dark:border-white/20 hover:border-primary dark:hover:border-white rounded-[2px] text-primary dark:text-white font-label-mono text-[11px] transition-colors"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.09 3.29 9.4 7.86 10.92.58.11.79-.25.79-.56 0-.28-.01-1.02-.01-2-3.2.7-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.68-1.28-1.68-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.1 11.1 0 0 1 5.8 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.8 1.19 1.83 1.19 3.09 0 4.42-2.7 5.39-5.26 5.67.41.36.78 1.06.78 2.14 0 1.55-.01 2.79-.01 3.17 0 .31.21.68.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
            </svg>
            GitHub
          </a>
        </div>
      </nav>
      <iframe
        src="/embedded-apps/carrom/index.html"
        allow="fullscreen; autoplay"
        className="flex-1 w-full border-none pointer-events-auto block bg-surface-container-lowest dark:bg-primary"
        title="Carrom 3D"
      />
    </div>
  );
};
