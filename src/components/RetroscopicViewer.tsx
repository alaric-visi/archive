import React, { useEffect, useState } from 'react';
import { VisualSiblingNav } from './VisualSiblingNav';

export interface RetroscopicViewerProps {
  item: string;
  code?: string;
}

const isDocumentFullscreen = () =>
  typeof document !== 'undefined' &&
  !!(document.fullscreenElement || (document as any).webkitFullscreenElement);

export const RetroscopicViewer: React.FC<RetroscopicViewerProps> = ({ item }) => {
  const pieceUrl = `/pieces/retroscopic/${item}/index.html`;
  const githubUrl = `https://github.com/alaric-visi/retroscopic/tree/main/${item}`;
  const [isFullscreen, setIsFullscreen] = useState(isDocumentFullscreen);

  useEffect(() => {
    const onFullscreenChange = () => {
      const active = isDocumentFullscreen();
      setIsFullscreen(active);
      document.documentElement.classList.toggle('scene3d-fullscreen', active);
    };
    onFullscreenChange();
    document.addEventListener('fullscreenchange', onFullscreenChange);
    document.addEventListener('webkitfullscreenchange', onFullscreenChange);
    return () => {
      document.removeEventListener('fullscreenchange', onFullscreenChange);
      document.removeEventListener('webkitfullscreenchange', onFullscreenChange);
    };
  }, []);

  const toggleFullscreen = () => {
    const root = document.documentElement;
    if (!isDocumentFullscreen()) {
      root.classList.add('scene3d-fullscreen');
      const req = root.requestFullscreen?.() || (root as any).webkitRequestFullscreen?.();
      if (req && typeof req.catch === 'function') {
        req.catch(() => root.classList.remove('scene3d-fullscreen'));
      }
    } else {
      document.exitFullscreen?.() || (document as any).webkitExitFullscreen?.();
    }
  };

  return (
    <div className={`fixed inset-0 w-full h-full bg-black ${isFullscreen ? 'z-[60]' : ''}`}>
      {/* Full Screen Isolated Retroscopic WebGL2 CRT Shader */}
      <iframe
        key={pieceUrl}
        src={pieceUrl}
        className="absolute inset-0 w-full h-full border-none z-0 pointer-events-auto bg-black"
        allow="autoplay; fullscreen"
        title={`Retroscopic ${item.toUpperCase()} WebGL2 Shader`}
      />

      {/* Navigation Bar Overlay */}
      <div
        className={`absolute inset-0 z-[100] pointer-events-none flex flex-col justify-between px-edge-margin-mobile md:px-edge-margin-desktop ${isFullscreen ? 'pt-4' : 'pt-[97px]'} pb-5 dark text-on-primary`}
      >
        <div className="flex justify-between items-center gap-2">
          <div className="flex items-center gap-3 pointer-events-auto">
            <a
              href="/visuals/retroscopic"
              className="group inline-flex items-center justify-center w-7 h-7 border transition-all duration-200 shadow-[2px_2px_0px_0px_rgba(255,255,255,0.3)] hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px] bg-white text-black border-white hover:bg-black hover:text-white hover:border-black"
              title="Back to Retroscopic"
            >
              <svg className="w-3.5 h-3.5 transform group-hover:-translate-x-0.5 transition-transform duration-200" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="square" strokeLinejoin="miter" strokeWidth={2} d="M19 12H5M12 19l-7-7 7-7" />
              </svg>
            </a>
            <h2 className="font-label-mono text-[10px] font-bold uppercase tracking-widest px-2 py-1 border bg-white text-black border-white">
              {item.toUpperCase()}
            </h2>
          </div>

          <div className="flex gap-2 sm:gap-3 pointer-events-auto">
            <button
              type="button"
              onClick={toggleFullscreen}
              className="bg-white text-black border border-white hover:bg-black hover:text-white hover:border-black px-3 sm:px-4 py-2 font-label-mono text-[10px] uppercase transition-colors cursor-pointer"
            >
              {isFullscreen ? 'Exit Fullscreen' : 'Fullscreen'}
            </button>
            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white text-black border border-white hover:bg-black hover:text-white hover:border-black px-3 sm:px-4 py-2 font-label-mono text-[10px] uppercase transition-colors cursor-pointer"
            >
              GitHub
            </a>
          </div>
        </div>

        <VisualSiblingNav collection="retroscopic" current={item} variant="dark" />
      </div>
    </div>
  );
};
