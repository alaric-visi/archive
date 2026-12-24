import React, { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { getVisualPiece, type Tone } from '../data/visualPieces';
import { useIsDark } from '../hooks/useIsDark';
import { fetchSource, useSource } from '../hooks/useSource';
import { BackArrowIcon } from './BackArrowIcon';
import { VisualSiblingNav } from './VisualSiblingNav';

const VisualCodeOverlay = lazy(() => import('./VisualCodeOverlay'));

export interface VisualViewerProps {
  collection: string;
  slug: string;
}

const BACK_LINK = 'group inline-flex items-center justify-center w-7 h-7 border transition-all duration-200 hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px]';
const HEADING = 'font-label-mono text-[10px] font-bold uppercase tracking-widest';
const BUTTON = 'border px-4 py-2 font-label-mono text-[10px] uppercase transition-colors cursor-pointer';

const TONES: Record<Tone, { page: string; back: string; heading: string; button: string }> = {
  white: {
    page: 'dark text-on-primary',
    back: 'shadow-[2px_2px_0px_0px_rgba(255,255,255,0.3)] bg-white text-black border-white hover:bg-black hover:text-white hover:border-black',
    heading: 'px-2 py-1 border bg-white text-black border-white',
    button: 'bg-white text-black border-white hover:bg-black hover:text-white hover:border-black',
  },
  outline: {
    page: 'dark:text-on-primary text-primary',
    back: 'shadow-[2px_2px_0px_0px_rgba(0,0,0,0.8)] dark:shadow-[2px_2px_0px_0px_rgba(255,255,255,0.3)] bg-transparent text-primary dark:text-on-primary border-primary dark:border-on-primary hover:bg-primary hover:text-on-primary dark:hover:bg-on-primary dark:hover:text-primary',
    heading: 'px-2 py-1 border bg-transparent text-primary dark:text-on-primary border-primary dark:border-on-primary',
    button: 'bg-transparent text-primary dark:text-on-primary border-primary dark:border-on-primary hover:bg-primary hover:text-on-primary dark:hover:bg-on-primary dark:hover:text-primary',
  },
  filled: {
    page: 'text-primary dark:text-on-primary',
    back: 'shadow-[2px_2px_0px_0px_rgba(0,0,0,0.3)] dark:shadow-[2px_2px_0px_0px_rgba(255,255,255,0.3)] bg-primary text-on-primary border-primary hover:bg-on-primary hover:text-primary dark:bg-on-primary dark:text-primary dark:border-on-primary dark:hover:bg-primary dark:hover:text-on-primary',
    heading: 'px-2 py-1 border bg-primary text-on-primary border-primary dark:bg-on-primary dark:text-primary dark:border-on-primary',
    button: 'bg-primary text-on-primary border-primary hover:bg-on-primary hover:text-primary dark:bg-on-primary dark:text-primary dark:border-on-primary dark:hover:bg-primary dark:hover:text-on-primary',
  },
  plain: {
    page: '',
    back: 'shadow-[2px_2px_0px_0px_rgba(0,0,0,0.8)] dark:shadow-[2px_2px_0px_0px_rgba(255,255,255,0.3)] border-primary/40 dark:border-on-primary/40 hover:border-primary dark:hover:border-on-primary text-primary dark:text-on-primary bg-background dark:bg-neutral-950 hover:bg-primary hover:text-on-primary dark:hover:bg-on-primary dark:hover:text-primary',
    heading: 'text-primary dark:text-on-primary',
    button: 'bg-primary text-on-primary dark:bg-on-primary dark:text-primary hover:bg-background hover:text-primary dark:hover:bg-black dark:hover:text-on-primary border-primary dark:border-on-primary',
  },
};

/** One full-screen piece from a visuals collection, with its navigation and "View Code" panel. */
export const VisualViewer: React.FC<VisualViewerProps> = ({ collection, slug }) => {
  const piece = getVisualPiece(collection, slug);
  const tone = TONES[piece.tone];
  const buttonClass = `${BUTTON} ${tone.button}`;

  const frameRef = useRef<HTMLIFrameElement>(null);
  const isDark = useIsDark();
  const [showCode, setShowCode] = useState(false);
  const [isRetro, setIsRetro] = useState(false);
  const { source, display } = useSource(() => fetchSource(piece.url), showCode);

  const syncTheme = () => {
    const root = frameRef.current?.contentDocument?.documentElement;
    if (piece.syncsTheme && root) root.dataset.theme = isDark ? 'dark' : 'light';
  };
  useEffect(syncTheme, [isDark]);

  // The Vanta pieces have their own (hidden) retroscope button, so ours presses that one.
  const toggleRetro = () => {
    setIsRetro((on) => !on);
    frameRef.current?.contentDocument?.getElementById('retro-btn')?.click();
  };

  // Conformal maps pick their colours once, as they start, so a theme change reloads them.
  const isConformalMap = collection === 'conformal-maps';
  const url = isConformalMap ? `${piece.url}?theme=${isDark ? 'dark' : 'light'}` : piece.url;
  const retroscopicClass =
    collection === 'retroscopic'
      ? `transition-opacity duration-500 invert hue-rotate-180 dark:invert-0 dark:hue-rotate-0 ${showCode ? 'opacity-20' : 'opacity-100'}`
      : '';

  return (
    <>
      {isConformalMap && <div className={`fixed inset-0 z-0 ${isDark ? 'bg-black' : 'bg-white'}`} />}

      {!(piece.hidesForCode && showCode) && (
        <iframe
          key={url}
          ref={frameRef}
          src={url}
          onLoad={syncTheme}
          className={`fixed inset-0 w-full h-full border-none z-0 pointer-events-auto ${retroscopicClass}`}
          style={{ backgroundColor: piece.backdrop ?? 'transparent' }}
          allow="autoplay; fullscreen"
          title={`${piece.collectionTitle}: ${piece.heading}`}
        />
      )}

      <div className={`absolute inset-0 z-[100] pointer-events-none flex flex-col justify-between px-edge-margin-mobile md:px-edge-margin-desktop pt-4 pb-5 ${tone.page}`}>
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-3 pointer-events-auto">
            <a href={`/visuals/${collection}`} className={`${BACK_LINK} ${tone.back}`} title={`Back to ${piece.collectionTitle}`}>
              <BackArrowIcon />
            </a>
            <h2 className={`${HEADING} ${tone.heading}`}>{piece.heading.toUpperCase()}</h2>
          </div>

          <div className="flex gap-4 pointer-events-auto">
            {collection === 'vantajs' && (
              <a href="/visuals/vantajs/about-vantajs/" className={`${buttonClass} flex items-center justify-center`}>
                About VantaJS
              </a>
            )}
            {showCode && source !== null && (
              <button type="button" onClick={() => navigator.clipboard.writeText(source)} className={buttonClass}>
                Copy
              </button>
            )}
            <button type="button" onClick={() => setShowCode((open) => !open)} className={buttonClass}>
              {!showCode ? 'View Code' : piece.hidesForCode ? 'View Animation' : 'Hide Code'}
            </button>
          </div>
        </div>

        <div className="flex flex-col gap-3">
          {collection === 'vantajs' && !showCode && (
            <div className="flex justify-end items-end">
              <button type="button" onClick={toggleRetro} className={`${buttonClass} flex items-center gap-2 pointer-events-auto`}>
                <span className={`w-1.5 h-1.5 rounded-full ${isRetro ? 'bg-green-500 shadow-[0_0_6px_#22c55e]' : 'bg-current opacity-40'}`} aria-hidden="true" />
                <span>{isRetro ? 'Normal Mode' : 'Retroscope Mode'}</span>
              </button>
            </div>
          )}
          <VisualSiblingNav collection={collection} current={slug} variant={piece.darkPage ? 'dark' : 'adaptive'} />
        </div>
      </div>

      {showCode && (
        <Suspense fallback={null}>
          <VisualCodeOverlay code={display} dark={piece.tone !== 'outline' || isDark} />
        </Suspense>
      )}
    </>
  );
};
