import React, { useEffect, useState, useRef } from 'react';

export interface OwnZonesViewerProps {
  code?: string;
  initialTrack?: string;
}

export const OwnZonesViewer: React.FC<OwnZonesViewerProps> = ({ initialTrack }) => {
  const [isFullscreen, setIsFullscreen] = useState(false);
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const initialSrcRef = useRef<string | null>(null);

  if (initialSrcRef.current === null) {
    initialSrcRef.current = initialTrack
      ? `/embedded-apps/ownzones/index.html?track=${encodeURIComponent(initialTrack)}`
      : '/embedded-apps/ownzones/index.html';
  }

  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!(document.fullscreenElement || (document as any).webkitFullscreenElement));
    };

    document.addEventListener('fullscreenchange', handleFullscreenChange);
    document.addEventListener('webkitfullscreenchange', handleFullscreenChange);

    return () => {
      document.removeEventListener('fullscreenchange', handleFullscreenChange);
      document.removeEventListener('webkitfullscreenchange', handleFullscreenChange);
    };
  }, []);

  // Sync track URL changes from inside the iframe to the browser address bar
  useEffect(() => {
    const handleMessage = (e: MessageEvent) => {
      if (e.data && e.data.type === 'URL_CHANGE' && e.data.slug) {
        const newUrl = `/creative-instruments-and-explorers/ownzones/${e.data.slug}`;
        if (window.location.pathname !== newUrl) {
          window.history.pushState({ track: e.data.slug }, '', newUrl);
        }
        if (e.data.title) {
          document.title = `${e.data.title.toUpperCase()} | OwnZones | Creative Instruments & Explorers`;
        }
      }
    };
    window.addEventListener('message', handleMessage);
    return () => window.removeEventListener('message', handleMessage);
  }, []);

  // Handle browser back and forward button navigation
  useEffect(() => {
    const handlePopState = () => {
      const match = window.location.pathname.match(/\/creative-instruments-and-explorers\/ownzones\/?([^\/]*)/);
      const trackSlug = match && match[1] ? match[1] : null;
      if (!trackSlug) {
        document.title = 'OwnZones | Creative Instruments & Explorers';
      }
      if (iframeRef.current && iframeRef.current.contentWindow) {
        iframeRef.current.contentWindow.postMessage({ type: 'SELECT_TRACK', slug: trackSlug }, '*');
      }
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  return (
    <div ref={containerRef} className="flex flex-none w-full pointer-events-auto bg-background relative overflow-hidden selection:bg-foreground selection:text-background h-[calc(100svh-81px)] min-h-[600px]">
      <div className="w-full bg-primary/20 backdrop-blur-sm border-t border-primary/5 dark:border-on-primary/5 overflow-hidden h-full flex flex-col text-foreground relative">
        <header className="shrink-0 w-full z-10 flex items-center justify-between gap-3 border-b border-primary/10 dark:border-on-primary/10 bg-surface-container-low/50 dark:bg-[oklch(0.18_0.02_250)]/50 backdrop-blur-md px-4 md:px-5 py-3 pointer-events-auto">
          <div className="flex items-center gap-3 md:gap-4 min-w-0">
            <a
              href="/creative-instruments-and-explorers"
              data-astro-reload
              className="group shrink-0 inline-flex items-center justify-center w-7 h-7 border border-primary/20 dark:border-primary/40 hover:border-primary dark:hover:border-primary text-primary dark:text-primary hover:bg-primary dark:hover:bg-primary hover:text-on-primary dark:hover:text-on-primary transition-all duration-200"
              title="Back to Creative Instruments & Explorers"
              aria-label="Back to Creative Instruments & Explorers"
            >
              <svg className="w-3.5 h-3.5 transform group-hover:-translate-x-0.5 transition-transform duration-200" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="square" strokeLinejoin="miter" strokeWidth={2} d="M19 12H5M12 19l-7-7 7-7" />
              </svg>
            </a>
            <div className="min-w-0">
              <h2 className="text-base font-semibold tracking-tight text-primary dark:text-primary leading-none mb-1 drop-shadow-sm truncate">
                OwnZones
              </h2>
              <p className="hidden sm:block text-[11px] text-primary/80 dark:text-primary/80 leading-none drop-shadow-sm truncate">
                Interactive Generative Sound & Tile Instrument.
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 md:gap-3 shrink-0">
            <a
              href="https://github.com/alaric-visi/ownzones"
              target="_blank"
              rel="noopener noreferrer"
              className="px-3 md:px-4 py-2 font-label-mono text-[10px] uppercase transition-colors cursor-pointer shadow-[2px_2px_0px_0px_rgba(0,0,0,0.8)] hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px] border bg-transparent text-primary border-primary hover:bg-primary hover:text-on-primary flex items-center justify-center gap-1.5"
              title="View source on GitHub"
            >
              <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.09 3.29 9.4 7.86 10.92.58.11.79-.25.79-.56 0-.28-.01-1.02-.01-2-3.2.7-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.68-1.28-1.68-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.1 11.1 0 0 1 5.8 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.8 1.19 1.83 1.19 3.09 0 4.42-2.7 5.39-5.26 5.67.41.36.78 1.06.78 2.14 0 1.55-.01 2.79-.01 3.17 0 .31.21.68.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
              </svg>
              <span>GitHub</span>
            </a>
            <button
              onClick={() => {
                if (containerRef.current) {
                  if (!document.fullscreenElement && !(document as any).webkitFullscreenElement) {
                    containerRef.current.requestFullscreen?.() || (containerRef.current as any).webkitRequestFullscreen?.();
                  } else {
                    document.exitFullscreen?.() || (document as any).webkitExitFullscreen?.();
                  }
                }
              }}
              className="px-3 md:px-4 py-2 font-label-mono text-[10px] uppercase transition-colors cursor-pointer shadow-[2px_2px_0px_0px_rgba(0,0,0,0.8)] hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px] border bg-transparent text-primary border-primary hover:bg-primary hover:text-on-primary flex items-center justify-center"
            >
              {isFullscreen ? 'Close Fullscreen' : 'Fullscreen'}
            </button>
          </div>
        </header>
        <div className="flex-1 w-full relative">
          <iframe
            ref={iframeRef}
            src={initialSrcRef.current}
            className="absolute inset-0 w-full h-full border-none z-0 pointer-events-auto bg-[#cbccd0]"
            allow="autoplay; fullscreen"
            title="OwnZones"
          />
        </div>
      </div>
    </div>
  );
};
