import React, { useState, useRef, useEffect } from 'react';
import rawRockfallHtml from '../data/games/rockfall.html?raw';
import rawSpeakAndMathHtml from '../data/games/speak-and-math.html?raw';
import rawSpaceInvadersHtml from '../data/games/space-invaders.html?raw';
import rawApacheHtml from '../data/games/apache.html?raw';
import rawAsteroidsHtml from '../data/games/asteroids.html?raw';
import rawMollyRogerHtml from '../data/games/molly-roger.html?raw';
import rawConnect4Html from '../data/games/connect-4.html?raw';
import rawAnagramsHtml from '../data/games/anagrams.html?raw';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism';

export interface GamesViewerProps {
  item: string;
  code?: string;
}

export const GamesViewer: React.FC<GamesViewerProps> = ({ item, code }) => {
  const [viewMode, setViewMode] = useState<'animation' | 'code'>('animation');
  const [isMenuHidden, setIsMenuHidden] = useState(() => {
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem('obys_archive_menu_hidden');
      return stored !== null ? stored === 'true' : true;
    }
    return true;
  });
  const iframeRef = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    const handleSync = () => {
      if (typeof window !== 'undefined') {
        const stored = localStorage.getItem('obys_archive_menu_hidden');
        setIsMenuHidden(stored !== null ? stored === 'true' : true);
      }
    };

    // Force menu to hide when a game loads
    if (typeof window !== 'undefined') {
      localStorage.setItem('obys_archive_menu_hidden', 'true');
      sessionStorage.removeItem('binaural_app_menu_interacted');
      window.dispatchEvent(new Event('archive-menu-toggle'));
    }

    handleSync();
    window.addEventListener('archive-menu-toggle', handleSync);
    window.addEventListener('astro:page-load', handleSync);
    return () => {
      window.removeEventListener('archive-menu-toggle', handleSync);
      window.removeEventListener('astro:page-load', handleSync);
    };
  }, []);

  const gamesMap: Record<string, string> = {
    'rockfall': rawRockfallHtml,
    'speak-and-math': rawSpeakAndMathHtml,
    'space-invaders': rawSpaceInvadersHtml,
    'apache': rawApacheHtml,
    'asteroids': rawAsteroidsHtml,
    'molly-roger': rawMollyRogerHtml,
    'connect-4': rawConnect4Html,
    'anagrams': rawAnagramsHtml,
  };
  const activeCode = code || gamesMap[item] || rawRockfallHtml;

  return (
    <>
      {item === 'anagrams' ? (
        <div className="w-full flex flex-col relative z-10 px-8">
          <div className="flex justify-between items-center mb-8 pb-4 border-b border-primary/20 dark:border-outline-variant">
            <div className="flex items-center gap-3">
              <a
                href="/notes/games"
                className="group inline-flex items-center justify-center w-7 h-7 border border-primary/40 dark:border-on-primary/40 hover:border-primary dark:hover:border-on-primary text-primary dark:text-on-primary bg-background dark:bg-neutral-950 hover:bg-primary hover:text-on-primary dark:hover:bg-on-primary dark:hover:text-primary transition-all duration-200 shadow-[2px_2px_0px_0px_rgba(0,0,0,0.8)] dark:shadow-[2px_2px_0px_0px_rgba(255,255,255,0.3)] hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px]"
                title="Back to Games"
              >
                <svg className="w-3.5 h-3.5 transform group-hover:-translate-x-0.5 transition-transform duration-200" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="square" strokeLinejoin="miter" strokeWidth={2} d="M19 12H5M12 19l-7-7 7-7" />
                </svg>
              </a>
              <h2 className="font-label-mono text-[10px] font-bold uppercase text-primary dark:text-on-primary tracking-widest">
                {item.toUpperCase().replace('-', ' ')}
              </h2>
            </div>
            <div className="flex gap-4">
              {viewMode === 'code' && (
                <button 
                  onClick={() => navigator.clipboard.writeText(activeCode)}
                  className="bg-primary text-on-primary dark:bg-on-primary dark:text-primary px-4 py-2 font-label-mono text-[10px] uppercase hover:bg-background hover:text-primary dark:hover:bg-black dark:hover:text-on-primary border border-primary dark:border-on-primary transition-colors cursor-pointer"
                >
                  Copy
                </button>
              )}
              <button 
                onClick={() => setViewMode(v => v === 'animation' ? 'code' : 'animation')}
                className="bg-primary text-on-primary dark:bg-on-primary dark:text-primary px-4 py-2 font-label-mono text-[10px] uppercase hover:bg-background hover:text-primary dark:hover:bg-black dark:hover:text-on-primary border border-primary dark:border-on-primary transition-colors cursor-pointer"
              >
                {viewMode === 'animation' ? 'View Code' : 'View App'}
              </button>
            </div>
          </div>
          <div className="w-full animate-fade-in h-[900px] rounded-xl overflow-hidden border border-primary/20 dark:border-on-primary/20 bg-background dark:bg-black relative">
            {viewMode === 'animation' ? (
              <iframe 
                srcDoc={activeCode} 
                className="w-full h-full border-0 absolute inset-0" 
                title={`Games ${item.toUpperCase()}`}
              />
            ) : (
              <div className="w-full h-full overflow-y-auto overflow-x-hidden font-label-mono text-[10px] pr-2 bg-black text-white p-4">
                <SyntaxHighlighter
                  language="html"
                  style={vscDarkPlus}
                  showLineNumbers={true}
                  wrapLines={true}
                  wrapLongLines={true}
                  customStyle={{
                    backgroundColor: 'transparent',
                    background: 'transparent',
                    padding: '1rem',
                    margin: 0,
                    border: 'none',
                    boxShadow: 'none',
                    overflowX: 'hidden',
                    whiteSpace: 'pre-wrap',
                    wordBreak: 'break-word',
                    overflowWrap: 'anywhere',
                  }}
                  codeTagProps={{
                    style: {
                      fontFamily: 'inherit',
                      whiteSpace: 'pre-wrap',
                      wordBreak: 'break-word',
                      overflowWrap: 'anywhere',
                    }
                  }}
                >
                  {activeCode}
                </SyntaxHighlighter>
              </div>
            )}
          </div>
        </div>
      ) : (
        <>
          {/* Full Screen Isolated Games Canvas/HTML Background */}
          <div className={`fixed top-0 bottom-0 right-0 ${
            isMenuHidden ? 'left-0 w-full' : 'left-0 md:left-[30%] w-full md:w-[70%]'
          } z-0 pointer-events-none transition-all duration-500 ease-[cubic-bezier(0.65,0,0.35,1)] ${item === 'apache' || item === 'molly-roger' ? 'pt-[180px]' : ''}`}>
            <iframe
              ref={iframeRef}
              srcDoc={activeCode}
              allow="fullscreen; autoplay; gamepad"
              className={`w-full h-full border-none pointer-events-auto ${(item === 'speak-and-math' || item === 'apache' || item === 'space-invaders' || item === 'molly-roger') ? 'bg-transparent' : 'bg-[#000000]'}`}
              title={`Games ${item.toUpperCase()}`}
            />
          </div>

      {/* OBYS Navigation Bar Overlay inside Right Section */}
      {item !== 'anagrams' && (
        <div className={`fixed top-0 pt-[135px] bottom-0 right-0 ${
          isMenuHidden ? 'left-0 w-full' : 'left-0 md:left-[30%] w-full md:w-[70%]'
        } z-[100] pointer-events-none flex flex-col justify-between px-8 md:px-12 pb-8 text-on-primary transition-all duration-500 ease-[cubic-bezier(0.65,0,0.35,1)]`}>
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-3 pointer-events-auto">
            <a
              href="/notes/games"
              onClick={() => {
                if (typeof window !== 'undefined') {
                  localStorage.setItem('obys_archive_menu_hidden', 'false');
                  window.dispatchEvent(new Event('archive-menu-toggle'));
                }
              }}
              className={`group inline-flex items-center justify-center w-7 h-7 border transition-all duration-200 shadow-[2px_2px_0px_0px_rgba(0,0,0,0.8)] dark:shadow-[2px_2px_0px_0px_rgba(255,255,255,0.3)] hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px] ${
                item === 'apache' || item === 'asteroids' || item === 'molly-roger'
                  ? 'bg-white text-black border-white hover:bg-black hover:text-white'
                  : 'bg-transparent text-primary border-primary hover:bg-primary hover:text-on-primary dark:text-on-primary dark:border-on-primary dark:hover:bg-on-primary dark:hover:text-primary'
              }`}
              title="Back to Games"
            >
              <svg className="w-3.5 h-3.5 transform group-hover:-translate-x-0.5 transition-transform duration-200" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="square" strokeLinejoin="miter" strokeWidth={2} d="M19 12H5M12 19l-7-7 7-7" />
              </svg>
            </a>
            <h2 className={`font-label-mono text-[10px] font-bold uppercase tracking-widest px-2 py-1 border ${
              item === 'apache' || item === 'asteroids' || item === 'molly-roger'
                ? 'bg-white text-black border-white'
                : 'bg-transparent text-primary border-primary dark:text-on-primary dark:border-on-primary'
            }`}>
              {item.toUpperCase()}
            </h2>
          </div>

          <div className="flex gap-4 pointer-events-auto">
            {item === 'rockfall' && (
              <a 
                href="/notes/games/about-rockfall/"
                className="px-4 py-2 font-label-mono text-[10px] uppercase transition-colors cursor-pointer shadow-[2px_2px_0px_0px_rgba(0,0,0,0.8)] dark:shadow-[2px_2px_0px_0px_rgba(255,255,255,0.3)] hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px] border bg-transparent text-primary border-primary hover:bg-primary hover:text-on-primary dark:text-on-primary dark:border-on-primary dark:hover:bg-on-primary dark:hover:text-primary flex items-center justify-center"
              >
                About Rockfall
              </a>
            )}
            {item === 'speak-and-math' && (
              <a 
                href="/notes/games/about-speak-and-math/"
                className="px-4 py-2 font-label-mono text-[10px] uppercase transition-colors cursor-pointer shadow-[2px_2px_0px_0px_rgba(0,0,0,0.8)] dark:shadow-[2px_2px_0px_0px_rgba(255,255,255,0.3)] hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px] border bg-transparent text-primary border-primary hover:bg-primary hover:text-on-primary dark:text-on-primary dark:border-on-primary dark:hover:bg-on-primary dark:hover:text-primary flex items-center justify-center"
              >
                About Speak & Math
              </a>
            )}
            {viewMode === 'code' && (
              <button 
                onClick={() => navigator.clipboard.writeText(activeCode)}
                className={`px-4 py-2 font-label-mono text-[10px] uppercase transition-colors cursor-pointer shadow-[2px_2px_0px_0px_rgba(0,0,0,0.8)] dark:shadow-[2px_2px_0px_0px_rgba(255,255,255,0.3)] hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px] border ${
                  item === 'apache' || item === 'asteroids' || item === 'molly-roger'
                    ? 'bg-white text-black border-white hover:bg-black hover:text-white'
                    : 'bg-transparent text-primary border-primary hover:bg-primary hover:text-on-primary dark:text-on-primary dark:border-on-primary dark:hover:bg-on-primary dark:hover:text-primary'
                }`}
              >
                Copy
              </button>
            )}
            <button 
              onClick={() => {
                if (iframeRef.current) {
                  if (!document.fullscreenElement && !(document as any).webkitFullscreenElement) {
                    iframeRef.current.requestFullscreen?.() || (iframeRef.current as any).webkitRequestFullscreen?.();
                  } else {
                    document.exitFullscreen?.() || (document as any).webkitExitFullscreen?.();
                  }
                }
              }}
              className={`px-4 py-2 font-label-mono text-[10px] uppercase transition-colors cursor-pointer shadow-[2px_2px_0px_0px_rgba(0,0,0,0.8)] dark:shadow-[2px_2px_0px_0px_rgba(255,255,255,0.3)] hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px] border ${
                item === 'apache' || item === 'asteroids' || item === 'molly-roger'
                  ? 'bg-white text-black border-white hover:bg-black hover:text-white'
                  : 'bg-transparent text-primary border-primary hover:bg-primary hover:text-on-primary dark:text-on-primary dark:border-on-primary dark:hover:bg-on-primary dark:hover:text-primary'
              }`}
            >
              Fullscreen
            </button>
            <button 
              onClick={() => setViewMode(v => v === 'animation' ? 'code' : 'animation')}
              className="bg-white text-black border border-white hover:bg-black hover:text-white hover:border-black px-4 py-2 font-label-mono text-[10px] uppercase transition-colors cursor-pointer"
            >
              {viewMode === 'animation' ? 'View Code' : 'Hide Code'}
            </button>
          </div>
        </div>
      </div>
      )}
        </>
      )}

      {/* Code View Overlay */}
      {viewMode === 'code' && item !== 'anagrams' && (
        <div className={`fixed top-0 pt-[190px] bottom-0 right-0 ${
          isMenuHidden ? 'left-0 w-full' : 'left-0 md:left-[30%] w-full md:w-[70%]'
        } px-8 md:px-12 pb-8 z-[80] pointer-events-auto bg-black/95 overflow-hidden transition-all duration-500`}>
          <div className="w-full h-full overflow-y-auto overflow-x-hidden font-label-mono text-[10px] pr-2">
            <SyntaxHighlighter
              language="html"
              style={vscDarkPlus}
              showLineNumbers={true}
              wrapLines={true}
              wrapLongLines={true}
              customStyle={{
                backgroundColor: 'transparent',
                background: 'transparent',
                padding: '1rem',
                margin: 0,
                border: 'none',
                boxShadow: 'none',
                overflowX: 'hidden',
                whiteSpace: 'pre-wrap',
                wordBreak: 'break-word',
                overflowWrap: 'anywhere',
              }}
              codeTagProps={{
                style: {
                  fontFamily: 'inherit',
                  whiteSpace: 'pre-wrap',
                  wordBreak: 'break-word',
                  overflowWrap: 'anywhere',
                }
              }}
            >
              {activeCode}
            </SyntaxHighlighter>
          </div>
        </div>
      )}
    </>
  );
};
