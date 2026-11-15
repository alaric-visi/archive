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

  if (item === 'molly-roger') {
    return (
      <div className="flex flex-1 w-full h-[calc(100svh-81px)] min-h-[720px] bg-[#09090b] relative overflow-hidden pointer-events-auto">
        <div className="w-full h-full flex flex-col relative z-0">
          <header className="shrink-0 flex items-center justify-between px-8 md:px-12 py-3 bg-[#09090b] border-b border-white/10 text-white relative z-10">
            <div className="flex items-center gap-3">
              <a
                href="/notes/games-26"
                onClick={() => {
                  if (typeof window !== 'undefined') {
                    localStorage.setItem('obys_archive_menu_hidden', 'false');
                    window.dispatchEvent(new Event('archive-menu-toggle'));
                  }
                }}
                className="group inline-flex items-center justify-center w-7 h-7 border border-white bg-white text-black hover:bg-black hover:text-white transition-all duration-200 shadow-[2px_2px_0px_0px_rgba(255,255,255,0.3)] hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px]"
                title="Back to Games"
              >
                <svg className="w-3.5 h-3.5 transform group-hover:-translate-x-0.5 transition-transform duration-200" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="square" strokeLinejoin="miter" strokeWidth={2} d="M19 12H5M12 19l-7-7 7-7" />
                </svg>
              </a>
              <h2 className="font-label-mono text-[10px] font-bold uppercase tracking-widest px-2 py-1 border bg-white text-black border-white">
                MOLLY ROGER
              </h2>
            </div>

            <div className="flex items-center gap-4">
              <a
                href="https://github.com/alaric-visi/molly-roger"
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 font-label-mono text-[10px] uppercase transition-colors cursor-pointer shadow-[2px_2px_0px_0px_rgba(255,255,255,0.3)] hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px] border bg-white text-black border-white hover:bg-black hover:text-white inline-flex items-center justify-center gap-2"
              >
                <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                </svg>
                GitHub
              </a>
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
                className="px-4 py-2 font-label-mono text-[10px] uppercase transition-colors cursor-pointer shadow-[2px_2px_0px_0px_rgba(255,255,255,0.3)] hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px] border bg-white text-black border-white hover:bg-black hover:text-white"
              >
                Fullscreen
              </button>
            </div>
          </header>

          <div className="flex-1 w-full relative z-0 min-h-0">
            <iframe
              ref={iframeRef}
              srcDoc={activeCode}
              allow="fullscreen; autoplay; gamepad"
              className="absolute inset-0 w-full h-full border-none pointer-events-auto block bg-[#09090b]"
              title="Games MOLLY ROGER"
            />
          </div>
        </div>
      </div>
    );
  }

  return (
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
      <div className={`fixed top-0 pt-[135px] bottom-0 right-0 ${
        isMenuHidden ? 'left-0 w-full' : 'left-0 md:left-[30%] w-full md:w-[70%]'
      } z-[100] pointer-events-none flex flex-col justify-between px-8 md:px-12 pb-8 text-on-primary transition-all duration-500 ease-[cubic-bezier(0.65,0,0.35,1)]`}>
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-3 pointer-events-auto">
            <a
              href={item === 'connect-4' ? '/notes/board-games' : '/notes/games-26'}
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
              title={item === 'connect-4' ? 'Back to Board Games' : 'Back to Games 26'}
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
                href="/notes/games-26/about-rockfall/"
                className="px-4 py-2 font-label-mono text-[10px] uppercase transition-colors cursor-pointer shadow-[2px_2px_0px_0px_rgba(0,0,0,0.8)] dark:shadow-[2px_2px_0px_0px_rgba(255,255,255,0.3)] hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px] border bg-transparent text-primary border-primary hover:bg-primary hover:text-on-primary dark:text-on-primary dark:border-on-primary dark:hover:bg-on-primary dark:hover:text-primary flex items-center justify-center"
              >
                About Rockfall
              </a>
            )}
            {item === 'speak-and-math' && (
              <a 
                href="/notes/games-26/about-speak-and-math/"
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

      {/* Code View Overlay */}
      {viewMode === 'code' && (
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
