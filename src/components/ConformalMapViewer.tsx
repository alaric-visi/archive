import React, { useState, useRef, useEffect } from 'react';
import rawConformalMapBloomHtml from '../data/conformal-map-bloom.html?raw';
import rawConformalMapCosmosHtml from '../data/conformal-map-cosmos.html?raw';
import rawConformalMapEngravingHtml from '../data/conformal-map-engraving.html?raw';
import rawConformalMapSunriseHtml from '../data/conformal-map-sunrise.html?raw';
import rawConformalMapTurtlesHtml from '../data/conformal-map-turtles.html?raw';
import { VisualCodeOverlay } from './VisualCodeOverlay';
import { VisualSiblingNav } from './VisualSiblingNav';

export interface ConformalMapViewerProps {
  item: string;
  code?: string;
}

const getTheme = (): boolean => {
  if (typeof window === 'undefined') return true;
  try {
    const t = localStorage.getItem('theme');
    if (t === 'dark') return true;
    if (t === 'light') return false;
  } catch(e) {}
  return window.matchMedia?.('(prefers-color-scheme: dark)').matches ?? true;
};

const conformalMapMap: Record<string, { title: string; html: string }> = {
  bloom: { title: 'CONFORMAL BLOOM', html: rawConformalMapBloomHtml },
  cosmos: { title: 'CONFORMAL COSMOS', html: rawConformalMapCosmosHtml },
  engraving: { title: 'CONFORMAL ENGRAVING', html: rawConformalMapEngravingHtml },
  sunrise: { title: 'CONFORMAL SUNRISE', html: rawConformalMapSunriseHtml },
  turtles: { title: 'CONFORMAL TURTLES', html: rawConformalMapTurtlesHtml },
};

export const ConformalMapViewer: React.FC<ConformalMapViewerProps> = ({ item, code }) => {
  const [viewMode, setViewMode] = useState<'animation' | 'code'>('animation');
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [isDark, setIsDark] = useState<boolean>(true);

  useEffect(() => {
    setIsDark(getTheme());
    const obs = new MutationObserver(() => setIsDark(getTheme()));
    obs.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    const onStorage = (e: StorageEvent) => { if (e.key === 'theme') setIsDark(getTheme()); };
    window.addEventListener('storage', onStorage);
    return () => { obs.disconnect(); window.removeEventListener('storage', onStorage); };
  }, []);

  const entry = conformalMapMap[item] || conformalMapMap.bloom;
  // Inject theme directly into srcDoc so iframe script can read window.__THEME__ reliably
  const rawCode = code || entry.html;
  const activeCode = rawCode.replace(
    /(<head[^>]*>)/i,
    `$1<script>window.__THEME__='${isDark ? 'dark' : 'light'}';<\/script>`
  );

  return (
    <>
      {/* Black/white background set by PARENT - never flickers */}
      <div className={`fixed inset-0 z-0 ${isDark ? 'bg-black' : 'bg-white'}`} />
      {/* Full Screen Isolated WebGL Shader Background */}
      <iframe
        key={`${item}-${isDark ? 'dark' : 'light'}`}
        ref={iframeRef}
        srcDoc={activeCode}
        className="fixed inset-0 w-full h-full border-none z-[1] pointer-events-auto bg-transparent"
        title={`${entry.title} WebGL`}
      />

      {/* Navigation Bar Overlay inside Right Section */}
      <div className="absolute inset-0 z-[100] pointer-events-none flex flex-col justify-between px-edge-margin-mobile md:px-edge-margin-desktop pt-4 pb-5 dark:text-on-primary text-primary">
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-3 pointer-events-auto">
            <a
              href="/visuals/conformal-maps"
              className="group inline-flex items-center justify-center w-7 h-7 border transition-all duration-200 shadow-[2px_2px_0px_0px_rgba(0,0,0,0.8)] dark:shadow-[2px_2px_0px_0px_rgba(255,255,255,0.3)] hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px] bg-transparent text-primary dark:text-on-primary border-primary dark:border-on-primary hover:bg-primary hover:text-on-primary dark:hover:bg-on-primary dark:hover:text-primary"
              title="Back to Conformal Maps"
            >
              <svg className="w-3.5 h-3.5 transform group-hover:-translate-x-0.5 transition-transform duration-200" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="square" strokeLinejoin="miter" strokeWidth={2} d="M19 12H5M12 19l-7-7 7-7" />
              </svg>
            </a>
            <h2 className="font-label-mono text-[10px] font-bold uppercase tracking-widest px-2 py-1 border bg-transparent text-primary dark:text-on-primary border-primary dark:border-on-primary">
              {entry.title}
            </h2>
          </div>

          <div className="flex gap-4 pointer-events-auto">
            {viewMode === 'code' && (
              <button 
                onClick={() => navigator.clipboard.writeText(rawCode)}
                className="bg-transparent text-primary dark:text-on-primary border border-primary dark:border-on-primary hover:bg-primary hover:text-on-primary dark:hover:bg-on-primary dark:hover:text-primary px-4 py-2 font-label-mono text-[10px] uppercase transition-colors cursor-pointer"
              >
                Copy
              </button>
            )}
            <button 
              onClick={() => setViewMode(v => v === 'animation' ? 'code' : 'animation')}
              className="bg-transparent text-primary dark:text-on-primary border border-primary dark:border-on-primary hover:bg-primary hover:text-on-primary dark:hover:bg-on-primary dark:hover:text-primary px-4 py-2 font-label-mono text-[10px] uppercase transition-colors cursor-pointer"
            >
              {viewMode === 'animation' ? 'View Code' : 'Hide Code'}
            </button>
          </div>
        </div>
        <VisualSiblingNav collection="conformal-maps" current={item} />
      </div>

      {/* Code View Overlay */}
      {viewMode === 'code' && (
        <VisualCodeOverlay code={rawCode} theme="auto" isDark={isDark} />
      )}
    </>
  );
};
