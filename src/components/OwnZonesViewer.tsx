import React, { useEffect, useState, useRef } from 'react';
import rawOwnZonesHtml from '../data/ownzones.html?raw';

export interface OwnZonesViewerProps {
  code?: string;
}

export const OwnZonesViewer: React.FC<OwnZonesViewerProps> = ({ code }) => {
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

  const activeCode = code || rawOwnZonesHtml;

  return (
    <div ref={containerRef} className="flex-1 w-full pointer-events-auto bg-[#cbccd0] relative overflow-hidden h-full min-h-[calc(100svh-81px)]">
      <div className="w-full h-full flex flex-col relative z-0">
        <header className="w-full shrink-0 z-20 flex items-center justify-between border-b border-black/10 bg-[#cbccd0]/90 backdrop-blur-md px-5 py-3 pointer-events-auto">
          <div className="flex items-center gap-4">
            <a
              href="/notes/app-bundle-02" data-astro-reload
              className="group inline-flex items-center justify-center w-7 h-7 border border-[#141414]/40 hover:border-[#141414] text-[#141414] hover:bg-[#141414] hover:text-white transition-all duration-200"
              title="Back to App Bundle 02"
            >
              <svg className="w-3.5 h-3.5 transform group-hover:-translate-x-0.5 transition-transform duration-200" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="square" strokeLinejoin="miter" strokeWidth={2} d="M19 12H5M12 19l-7-7 7-7" />
              </svg>
            </a>
            <div>
              <h2 className="text-base font-semibold tracking-tight text-[#141414] leading-none mb-1">
                OwnZones
              </h2>
              <p className="text-[11px] text-[#55575c] leading-none">
                Interactive Generative Sound & Tile Instrument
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
              className="px-4 py-2 font-label-mono text-[10px] uppercase transition-colors cursor-pointer border border-[#141414]/40 hover:border-[#141414] bg-transparent text-[#141414] hover:bg-[#141414] hover:text-white shadow-[2px_2px_0px_0px_rgba(20,20,20,0.8)] hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px]"
            >
              {isFullscreen ? 'Close Fullscreen' : 'Fullscreen'}
            </button>
          </div>
        </header>
        <div className="flex-1 w-full h-full relative z-0 min-h-0">
          <iframe
            ref={iframeRef}
            srcDoc={activeCode}
            className="w-full h-full border-none z-0 pointer-events-auto bg-[#cbccd0]"
            allow="autoplay; fullscreen"
            title="OwnZones"
          />
        </div>
      </div>
    </div>
  );
};
