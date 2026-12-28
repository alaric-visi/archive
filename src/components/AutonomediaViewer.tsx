import React, { useEffect, useState, useRef } from 'react';

export const AutonomediaViewer: React.FC = () => {
  const [isFullscreen, setIsFullscreen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const initialSrcRef = useRef<string | null>(null);

  if (initialSrcRef.current === null) {
    const hash = typeof window !== 'undefined' ? window.location.hash : '';
    initialSrcRef.current = `/embedded-apps/autonomedia/index.html${hash}`;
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

  const toggleFullscreen = () => {
    if (!containerRef.current) return;
    if (!document.fullscreenElement && !(document as any).webkitFullscreenElement) {
      containerRef.current.requestFullscreen?.() || (containerRef.current as any).webkitRequestFullscreen?.();
    } else {
      document.exitFullscreen?.() || (document as any).webkitExitFullscreen?.();
    }
  };

  return (
    <div
      ref={containerRef}
      className="flex flex-none w-full pointer-events-auto bg-[#070a14] relative overflow-hidden h-[calc(100svh-81px)] min-h-[600px]"
    >
      <div className="w-full h-full flex flex-col relative">
        <header className="shrink-0 w-full z-10 flex items-center justify-between gap-3 border-b border-white/15 bg-[#070a14]/95 backdrop-blur-md px-4 md:px-5 py-3 text-white pointer-events-auto">
          <div className="flex items-center gap-3 md:gap-4 min-w-0">
            <a
              href="/creative-instruments-and-explorers"
              data-astro-reload
              className="group shrink-0 inline-flex items-center justify-center w-7 h-7 border border-white/30 hover:border-white text-white hover:bg-white hover:text-black transition-all duration-200"
              title="Back to Creative Instruments & Explorers"
              aria-label="Back to Creative Instruments & Explorers"
            >
              <svg className="w-3.5 h-3.5 transform group-hover:-translate-x-0.5 transition-transform duration-200" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="square" strokeLinejoin="miter" strokeWidth={2} d="M19 12H5M12 19l-7-7 7-7" />
              </svg>
            </a>
            <div className="min-w-0">
              <h2 className="text-base font-semibold tracking-tight text-white leading-none mb-1 truncate">
                Autonomedia
              </h2>
              <p className="hidden sm:block text-[11px] text-white/70 leading-none truncate">
                Endless generative music, live Web Audio synthesis & audio-reactive visuals.
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 md:gap-3 shrink-0">
            <a
              href="https://github.com/alaric-visi/autonomedia"
              target="_blank"
              rel="noopener noreferrer"
              className="px-3 md:px-4 py-2 font-label-mono text-[10px] uppercase transition-colors cursor-pointer shadow-[2px_2px_0px_0px_rgba(255,255,255,0.25)] hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px] border bg-transparent text-white border-white/60 hover:bg-white hover:text-black hover:border-white flex items-center justify-center gap-1.5"
              title="View source on GitHub"
            >
              <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.09 3.29 9.4 7.86 10.92.58.11.79-.25.79-.56 0-.28-.01-1.02-.01-2-3.2.7-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.68-1.28-1.68-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.1 11.1 0 0 1 5.8 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.8 1.19 1.83 1.19 3.09 0 4.42-2.7 5.39-5.26 5.67.41.36.78 1.06.78 2.14 0 1.55-.01 2.79-.01 3.17 0 .31.21.68.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
              </svg>
              <span>GitHub</span>
            </a>
            <button
              type="button"
              onClick={toggleFullscreen}
              className="px-3 md:px-4 py-2 font-label-mono text-[10px] uppercase transition-colors cursor-pointer shadow-[2px_2px_0px_0px_rgba(255,255,255,0.25)] hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px] border bg-transparent text-white border-white/60 hover:bg-white hover:text-black hover:border-white flex items-center justify-center"
            >
              {isFullscreen ? 'Exit Fullscreen' : 'Fullscreen'}
            </button>
          </div>
        </header>
        <div className="flex-1 w-full relative">
          <iframe
            src={initialSrcRef.current}
            className="absolute inset-0 w-full h-full border-none z-0 pointer-events-auto bg-[#070a14]"
            allow="autoplay; fullscreen; clipboard-write"
            title="Autonomedia"
          />
        </div>
      </div>
    </div>
  );
};
