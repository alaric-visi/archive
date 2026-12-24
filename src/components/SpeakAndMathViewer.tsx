import React, { lazy, Suspense, useRef, useState } from 'react';
import { fetchSource, useSource } from '../hooks/useSource';
import { BackArrowIcon } from './BackArrowIcon';

const ToolCodeBlock = lazy(() => import('./ToolCodeBlock'));

const GAME_URL = '/pieces/games/speak-and-math.html';

const OUTLINE = 'border bg-transparent text-primary border-primary dark:text-on-primary dark:border-on-primary';
const HOVER = 'hover:bg-primary hover:text-on-primary dark:hover:bg-on-primary dark:hover:text-primary hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px]';
const SHADOW = 'shadow-[2px_2px_0px_0px_rgba(0,0,0,0.8)] dark:shadow-[2px_2px_0px_0px_rgba(255,255,255,0.3)]';
const BUTTON = `px-4 py-2 font-label-mono text-[10px] uppercase transition-colors cursor-pointer ${SHADOW} ${OUTLINE} ${HOVER}`;

export const SpeakAndMathViewer: React.FC = () => {
  const frameRef = useRef<HTMLIFrameElement>(null);
  const [showCode, setShowCode] = useState(false);
  const { source, display } = useSource(() => fetchSource(GAME_URL), showCode);

  const toggleFullscreen = () => {
    if (document.fullscreenElement) document.exitFullscreen();
    else frameRef.current?.requestFullscreen?.();
  };

  return (
    <>
      <div className="fixed inset-0 z-0 pointer-events-none">
        <iframe
          ref={frameRef}
          src={GAME_URL}
          allow="fullscreen; autoplay; gamepad"
          className="w-full h-full border-none pointer-events-auto bg-transparent"
          title="Speak & Math"
        />
      </div>

      <div className="fixed inset-0 pt-[135px] z-[100] pointer-events-none px-8 md:px-12 pb-8 text-on-primary">
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-3 pointer-events-auto">
            <a
              href="/games"
              className={`group inline-flex items-center justify-center w-7 h-7 transition-all duration-200 ${SHADOW} ${OUTLINE} ${HOVER}`}
              title="Back to Games"
            >
              <BackArrowIcon />
            </a>
            <h2 className={`font-label-mono text-[10px] font-bold uppercase tracking-widest px-2 py-1 ${OUTLINE}`}>
              SPEAK-AND-MATH
            </h2>
          </div>

          <div className="flex gap-4 pointer-events-auto">
            <a href="/games/about-speak-and-math/" className={`${BUTTON} flex items-center justify-center`}>
              About Speak & Math
            </a>
            {showCode && source !== null && (
              <button type="button" onClick={() => navigator.clipboard.writeText(source)} className={BUTTON}>
                Copy
              </button>
            )}
            <button type="button" onClick={toggleFullscreen} className={BUTTON}>
              Fullscreen
            </button>
            <button
              type="button"
              onClick={() => setShowCode((open) => !open)}
              className="bg-white text-black border border-white hover:bg-black hover:text-white hover:border-black px-4 py-2 font-label-mono text-[10px] uppercase transition-colors cursor-pointer"
            >
              {showCode ? 'Hide Code' : 'View Code'}
            </button>
          </div>
        </div>
      </div>

      {showCode && (
        <div className="fixed inset-0 pt-[190px] px-8 md:px-12 pb-8 z-[80] pointer-events-auto bg-black/95 overflow-hidden">
          <div className="w-full h-full overflow-y-auto overflow-x-hidden font-label-mono text-[10px] pr-2">
            <Suspense fallback={null}>
              <ToolCodeBlock language="html" code={display} style={{ padding: '1rem' }} />
            </Suspense>
          </div>
        </div>
      )}
    </>
  );
};
