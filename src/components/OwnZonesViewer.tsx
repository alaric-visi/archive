import React, { useEffect, useState, useRef, useMemo } from 'react';
import { motion } from 'framer-motion';
import rawOwnZonesHtml from '../data/ownzones.html?raw';

export interface OwnZonesViewerProps {
  code?: string;
  initialTrack?: string;
}

export const OwnZonesViewer: React.FC<OwnZonesViewerProps> = ({ code, initialTrack }) => {
  const [isFullscreen, setIsFullscreen] = useState(false);
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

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

  useEffect(() => {
    if (typeof (window as any).initGlitch === 'function') {
      setTimeout(() => {
        (window as any).initGlitch();
      }, 100);
    }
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
      const trackSlug = match && match[1] ? match[1] : 'nomo-chant';
      if (iframeRef.current && iframeRef.current.contentWindow) {
        iframeRef.current.contentWindow.postMessage({ type: 'SELECT_TRACK', slug: trackSlug }, '*');
      }
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // If directly at /creative-instruments-and-explorers/ownzones, sync address bar to track 1
  useEffect(() => {
    if (typeof window !== 'undefined') {
      if (window.location.pathname === '/creative-instruments-and-explorers/ownzones' || window.location.pathname === '/creative-instruments-and-explorers/ownzones/') {
        window.history.replaceState({ track: 'nomo-chant' }, '', '/creative-instruments-and-explorers/ownzones/nomo-chant');
      }
    }
  }, []);

  const activeCode = code || rawOwnZonesHtml;

  const srcDoc = useMemo(() => {
    let html = activeCode;
    const trackSlug = initialTrack || 'nomo-chant';
    html = html.replace('</body>', `<script>
      window.__INITIAL_TRACK__ = ${JSON.stringify(trackSlug)};
      if (typeof window.selectSongBySlug === 'function') {
        window.selectSongBySlug(${JSON.stringify(trackSlug)}, false);
      }
    </script></body>`);
    return html;
  }, [activeCode, initialTrack]);

  return (
    <>
      <div ref={containerRef} className="hidden md:flex flex-none w-full pointer-events-auto bg-background relative overflow-hidden selection:bg-foreground selection:text-background h-[calc(100svh-81px)] min-h-[600px]">
        <div className="w-full bg-primary/20 backdrop-blur-sm border-t border-primary/5 dark:border-on-primary/5 overflow-hidden h-full flex flex-col text-foreground relative">
          <header className="shrink-0 w-full z-10 flex items-center justify-between border-b border-primary/10 dark:border-on-primary/10 bg-surface-container-low/50 dark:bg-[oklch(0.18_0.02_250)]/50 backdrop-blur-md px-5 py-3 pointer-events-auto">
            <div className="flex items-center gap-4">
              <a
                href="/creative-instruments-and-explorers" data-astro-reload
                className="group inline-flex items-center justify-center w-7 h-7 border border-primary/20 dark:border-primary/40 hover:border-primary dark:hover:border-primary text-primary dark:text-primary hover:bg-primary dark:hover:bg-primary hover:text-on-primary dark:hover:text-on-primary transition-all duration-200"
                title="Back to Creative Instruments & Explorers"
              >
                <svg className="w-3.5 h-3.5 transform group-hover:-translate-x-0.5 transition-transform duration-200" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="square" strokeLinejoin="miter" strokeWidth={2} d="M19 12H5M12 19l-7-7 7-7" />
                </svg>
              </a>
              <div>
                <h2 className="text-base font-semibold tracking-tight text-primary dark:text-primary leading-none mb-1 drop-shadow-sm">
                  OwnZones
                </h2>
                <p className="text-[11px] text-primary/80 dark:text-primary/80 leading-none drop-shadow-sm">
                  Interactive Generative Sound & Tile Instrument.
                </p>
              </div>
            </div>
            <div className="flex items-center gap-4">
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
                className="px-4 py-2 font-label-mono text-[10px] uppercase transition-colors cursor-pointer shadow-[2px_2px_0px_0px_rgba(0,0,0,0.8)] dark:shadow-[2px_2px_0px_0px_rgba(0,0,0,0.8)] hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px] border bg-transparent text-primary border-primary hover:bg-primary hover:text-on-primary dark:text-primary dark:border-primary dark:hover:bg-primary dark:hover:text-on-primary flex items-center justify-center"
              >
               {isFullscreen ? 'Close Fullscreen' : 'Fullscreen'}
              </button>
            </div>
          </header>
          <div className="flex-1 w-full relative">
            <iframe
              ref={iframeRef}
              srcDoc={srcDoc}
              className="absolute inset-0 w-full h-full border-none z-0 pointer-events-auto bg-[#cbccd0]"
              allow="autoplay; fullscreen"
              title="OwnZones"
            />
          </div>
        </div>
      </div>

      {/* Mobile Breakpoint Message */}
      <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="flex md:hidden flex-col items-center justify-center w-full h-full min-h-[calc(100svh-81px)] bg-primary text-center px-6 py-24 gap-8 overflow-hidden relative z-50 pointer-events-auto"
      >
          <div className="flex justify-between text-secondary-fixed font-label-mono text-[14px] uppercase tracking-widest w-full max-w-sm">
              <span>Notice</span>
              <span>Viewport Too Small</span>
          </div>
          
          <h2 className="font-display text-[clamp(2.5rem,10vw,4rem)] leading-[0.9] tracking-tighter uppercase text-on-primary font-extrabold m-0 glitch-text" data-splitting="">
              Access Denied
          </h2>
          
          <div className="flex flex-col gap-2 items-center justify-center">
              <p className="font-body text-[clamp(0.875rem,1.3vw,1rem)] leading-[1.4] text-on-primary max-w-[40ch] m-0 glitch-text" data-splitting="">
                  This application requires a larger viewport.
              </p>
              <p className="font-body text-[clamp(0.875rem,1.3vw,1rem)] leading-[1.4] text-on-primary max-w-[40ch] m-0 glitch-text" data-splitting="">
                  Please try again on a computer.
              </p>
          </div>

          <div>
              <a 
                  href="/creative-instruments-and-explorers" data-astro-reload
                  className="group relative inline-flex items-center gap-2.5 px-4 py-2 text-[11px] font-label-mono font-medium tracking-widest uppercase bg-transparent text-on-primary border border-on-primary/40 hover:border-on-primary hover:bg-on-primary hover:text-primary transition-all duration-200 shadow-[2px_2px_0px_0px_rgba(255,255,255,0.3)] hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px]"
              >
                  <span className="w-1 h-1 rounded-full bg-on-primary/60 group-hover:bg-primary transition-colors"></span>
                  RETURN TO CREATIVE INSTRUMENTS & EXPLORERS
              </a>
          </div>
      </motion.div>
    </>
  );
};
