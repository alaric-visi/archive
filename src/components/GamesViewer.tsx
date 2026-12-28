import React, { useState, useRef, useEffect } from 'react';
import rawRockfallHtml from '../data/games/rockfall.html?raw';
import rawSpeakAndMathHtml from '../data/games/speak-and-math.html?raw';
import rawApacheHtml from '../data/games/apache.html?raw';
import rawAsteroidsHtml from '../data/games/asteroids.html?raw';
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
      const stored = localStorage.getItem('archive_menu_hidden');
      return stored !== null ? stored === 'true' : true;
    }
    return true;
  });
  const iframeRef = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    const handleSync = () => {
      if (typeof window !== 'undefined') {
        const stored = localStorage.getItem('archive_menu_hidden');
        setIsMenuHidden(stored !== null ? stored === 'true' : true);
      }
    };

    // Force menu to hide when a game loads
    if (typeof window !== 'undefined') {
      localStorage.setItem('archive_menu_hidden', 'true');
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
    'apache-canyon': rawApacheHtml,
    'asteroid-field': rawAsteroidsHtml,
    'connect-4': rawConnect4Html,
    'anagrams': rawAnagramsHtml,
  };
  const activeCode = code || gamesMap[item] || rawRockfallHtml;

  if (item === 'rockfall') {
    return (
      <div className="flex flex-col flex-none w-full h-[calc(100svh-81px)] min-h-[720px] bg-black text-white relative overflow-hidden pointer-events-auto">
        <nav
          aria-label="Archive navigation"
          className="shrink-0 w-full flex items-center justify-between gap-3 px-6 lg:px-20 py-3 border-b border-white/15 bg-black"
        >
          <a
            href="/games"
            data-astro-reload
            onClick={() => {
              if (typeof window !== 'undefined') {
                localStorage.setItem('archive_menu_hidden', 'false');
                window.dispatchEvent(new Event('archive-menu-toggle'));
              }
            }}
            aria-label="Back to Games"
            title="Back to Games"
            className="inline-flex items-center gap-1.5 min-h-[28px] px-2.5 py-1 border border-white/20 hover:border-white rounded-[2px] text-white font-label-mono text-[11px] transition-colors"
          >
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M19 12H5" />
              <path d="m12 19-7-7 7-7" />
            </svg>
            Back
          </a>
          <div className="flex items-center gap-2">
            <a
              href="/games/about-rockfall/"
              className="inline-flex items-center gap-1.5 min-h-[28px] px-2.5 py-1 border border-white/20 hover:border-white rounded-[2px] text-white font-label-mono text-[11px] transition-colors"
            >
              About
            </a>
            <a
              href="https://github.com/alaric-visi/rockfall"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="View source on GitHub"
              title="View source on GitHub"
              className="inline-flex items-center gap-1.5 min-h-[28px] px-2.5 py-1 border border-white/20 hover:border-white rounded-[2px] text-white font-label-mono text-[11px] transition-colors"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.09 3.29 9.4 7.86 10.92.58.11.79-.25.79-.56 0-.28-.01-1.02-.01-2-3.2.7-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.68-1.28-1.68-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.1 11.1 0 0 1 5.8 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.8 1.19 1.83 1.19 3.09 0 4.42-2.7 5.39-5.26 5.67.41.36.78 1.06.78 2.14 0 1.55-.01 2.79-.01 3.17 0 .31.21.68.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
              </svg>
              GitHub
            </a>
          </div>
        </nav>
        <iframe
          ref={iframeRef}
          src="/embedded-apps/rockfall/index.html"
          allow="fullscreen; autoplay; gamepad"
          className="flex-1 w-full border-none pointer-events-auto block bg-black"
          title="Rockfall"
        />
      </div>
    );
  }

  if (item === 'connect-4') {
    return (
      <div className="flex flex-1 w-full h-[calc(100svh-81px)] min-h-[720px] bg-[#4c4b49] relative overflow-hidden pointer-events-auto">
        <iframe
          ref={iframeRef}
          src="/embedded-apps/connect-4/index.html"
          allow="fullscreen; autoplay; clipboard-write; clipboard-read"
          className="absolute inset-0 w-full h-full border-none pointer-events-auto block bg-[#4c4b49]"
          title="Games CONNECT 4"
        />
      </div>
    );
  }

  if (item === 'anagrams') {
    return <AnagramsFrame />;
  }

  if (item === 'molly-roger') {
    return (
      <div className="flex flex-1 w-full h-[calc(100svh-81px)] min-h-[720px] bg-[#09090b] relative overflow-hidden pointer-events-auto">
        <iframe
          ref={iframeRef}
          src="/embedded-apps/molly-roger/index.html"
          allow="fullscreen; autoplay; gamepad"
          className="absolute inset-0 w-full h-full border-none pointer-events-auto block bg-[#09090b]"
          title="The Ghost of Molly Roger"
        />
      </div>
    );
  }

  if (item === 'signal-lost') {
    return (
      <div className="flex flex-col flex-none w-full h-[calc(100svh-81px)] min-h-[600px] bg-[#04010a] text-white relative overflow-hidden pointer-events-auto">
        <nav
          aria-label="Archive navigation"
          className="shrink-0 w-full flex items-center justify-between gap-3 px-6 lg:px-20 py-3 border-b border-white/15 bg-[#04010a]"
        >
          <a
            href="/games"
            data-astro-reload
            onClick={() => {
              if (typeof window !== 'undefined') {
                localStorage.setItem('archive_menu_hidden', 'false');
                window.dispatchEvent(new Event('archive-menu-toggle'));
              }
            }}
            aria-label="Back to Games"
            title="Back to Games"
            className="inline-flex items-center gap-1.5 min-h-[28px] px-2.5 py-1 border border-white/20 hover:border-white rounded-[2px] text-white font-label-mono text-[11px] transition-colors"
          >
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M19 12H5" />
              <path d="m12 19-7-7 7-7" />
            </svg>
            Back
          </a>
          <div className="flex items-center gap-2">
            <a
              href="https://github.com/alaric-visi/signal-lost"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="View source on GitHub"
              title="View source on GitHub"
              className="inline-flex items-center gap-1.5 min-h-[28px] px-2.5 py-1 border border-white/20 hover:border-white rounded-[2px] text-white font-label-mono text-[11px] transition-colors"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.09 3.29 9.4 7.86 10.92.58.11.79-.25.79-.56 0-.28-.01-1.02-.01-2-3.2.7-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.68-1.28-1.68-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.1 11.1 0 0 1 5.8 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.8 1.19 1.83 1.19 3.09 0 4.42-2.7 5.39-5.26 5.67.41.36.78 1.06.78 2.14 0 1.55-.01 2.79-.01 3.17 0 .31.21.68.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
              </svg>
              GitHub
            </a>
          </div>
        </nav>
        <iframe
          ref={iframeRef}
          src="/embedded-apps/signal-lost/index.html"
          allow="fullscreen; autoplay; gamepad"
          className="flex-1 w-full border-none pointer-events-auto block bg-[#04010a]"
          title="Signal Lost"
        />
      </div>
    );
  }

  if (item === 'apache-canyon' || item === 'asteroid-field') {
    const bgClass =
      item === 'apache-canyon'
        ? 'bg-[#140b08]'
        : 'bg-[#030308]';
    const titleText =
      item === 'apache-canyon'
        ? 'Games APACHE CANYON'
        : 'Games ASTEROID FIELD';
    return (
      <div className={`flex flex-1 w-full h-[calc(100svh-81px)] min-h-[720px] ${bgClass} relative overflow-hidden pointer-events-auto`}>
        <iframe
          ref={iframeRef}
          srcDoc={activeCode}
          allow="fullscreen; autoplay; gamepad"
          className={`absolute inset-0 w-full h-full border-none pointer-events-auto block ${bgClass}`}
          title={titleText}
        />
      </div>
    );
  }

  return (
    <>
      {/* Full Screen Isolated Games Canvas/HTML Background */}
      <div className={`fixed top-0 bottom-0 right-0 ${
            isMenuHidden ? 'left-0 w-full' : 'left-0 md:left-[30%] w-full md:w-[70%]'
          } z-0 pointer-events-none transition-all duration-500 ease-[cubic-bezier(0.65,0,0.35,1)] ${item === 'apache-canyon' || item === 'molly-roger' ? 'pt-[180px]' : ''}`}>
            <iframe
              ref={iframeRef}
              srcDoc={activeCode}
              allow="fullscreen; autoplay; gamepad"
              className={`w-full h-full border-none pointer-events-auto ${(item === 'speak-and-math' || item === 'apache-canyon' || item === 'signal-lost' || item === 'molly-roger') ? 'bg-transparent' : 'bg-[#000000]'}`}
              title={`Games ${item === 'signal-lost' ? 'SIGNAL LOST' : item === 'apache-canyon' ? 'APACHE CANYON' : item.toUpperCase()}`}
            />
          </div>

      {/* Navigation Bar Overlay inside Right Section */}
      <div className={`fixed top-0 pt-[135px] bottom-0 right-0 ${
        isMenuHidden ? 'left-0 w-full' : 'left-0 md:left-[30%] w-full md:w-[70%]'
      } z-[100] pointer-events-none flex flex-col justify-between px-8 md:px-12 pb-8 text-on-primary transition-all duration-500 ease-[cubic-bezier(0.65,0,0.35,1)]`}>
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-3 pointer-events-auto">
            <a
              href="/games"
              onClick={() => {
                if (typeof window !== 'undefined') {
                  localStorage.setItem('archive_menu_hidden', 'false');
                  window.dispatchEvent(new Event('archive-menu-toggle'));
                }
              }}
              className={`group inline-flex items-center justify-center w-7 h-7 border transition-all duration-200 shadow-[2px_2px_0px_0px_rgba(0,0,0,0.8)] dark:shadow-[2px_2px_0px_0px_rgba(255,255,255,0.3)] hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px] ${
                item === 'apache-canyon' || item === 'asteroid-field' || item === 'molly-roger'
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
              item === 'apache-canyon' || item === 'asteroid-field' || item === 'molly-roger'
                ? 'bg-white text-black border-white'
                : 'bg-transparent text-primary border-primary dark:text-on-primary dark:border-on-primary'
            }`}>
              {item === 'signal-lost' ? 'SIGNAL LOST' : item === 'apache-canyon' ? 'APACHE CANYON' : item.toUpperCase()}
            </h2>
          </div>

          <div className="flex gap-4 pointer-events-auto">
            {item === 'rockfall' && (
              <a 
                href="/games/about-rockfall/"
                className="px-4 py-2 font-label-mono text-[10px] uppercase transition-colors cursor-pointer shadow-[2px_2px_0px_0px_rgba(0,0,0,0.8)] dark:shadow-[2px_2px_0px_0px_rgba(255,255,255,0.3)] hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px] border bg-transparent text-primary border-primary hover:bg-primary hover:text-on-primary dark:text-on-primary dark:border-on-primary dark:hover:bg-on-primary dark:hover:text-primary flex items-center justify-center"
              >
                About Rockfall
              </a>
            )}
            {item === 'speak-and-math' && (
              <a 
                href="/games/about-speak-and-math/"
                className="px-4 py-2 font-label-mono text-[10px] uppercase transition-colors cursor-pointer shadow-[2px_2px_0px_0px_rgba(0,0,0,0.8)] dark:shadow-[2px_2px_0px_0px_rgba(255,255,255,0.3)] hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px] border bg-transparent text-primary border-primary hover:bg-primary hover:text-on-primary dark:text-on-primary dark:border-on-primary dark:hover:bg-on-primary dark:hover:text-primary flex items-center justify-center"
              >
                About Speak & Math
              </a>
            )}
            {viewMode === 'code' && (
              <button 
                onClick={() => navigator.clipboard.writeText(activeCode)}
                className={`px-4 py-2 font-label-mono text-[10px] uppercase transition-colors cursor-pointer shadow-[2px_2px_0px_0px_rgba(0,0,0,0.8)] dark:shadow-[2px_2px_0px_0px_rgba(255,255,255,0.3)] hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px] border ${
                  item === 'apache-canyon' || item === 'asteroid-field' || item === 'molly-roger'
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
                item === 'apache-canyon' || item === 'asteroid-field' || item === 'molly-roger'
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

const AnagramsFrame: React.FC = () => {
  const iframeRef = useRef<HTMLIFrameElement>(null);

  const syncTheme = () => {
    const iframe = iframeRef.current;
    if (!iframe) return;
    const theme = document.documentElement.classList.contains('dark') ? 'dark' : 'light';
    try {
      iframe.contentWindow?.postMessage({ type: 'theme', theme }, '*');
    } catch {
      // Ignore cross-origin errors
    }
  };

  useEffect(() => {
    syncTheme();
    const observer = new MutationObserver(() => syncTheme());
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    return () => observer.disconnect();
  }, []);

  return (
    <div className="flex flex-1 w-full h-[calc(100svh-81px)] min-h-[720px] bg-[#14122b] relative overflow-hidden pointer-events-auto">
      <iframe
        ref={iframeRef}
        src="/embedded-apps/anagrams/index.html"
        onLoad={syncTheme}
        allow="fullscreen; autoplay; clipboard-write; clipboard-read"
        className="absolute inset-0 w-full h-full border-none pointer-events-auto block bg-[#14122b]"
        title="Games ANAGRAM VERSE"
      />
    </div>
  );
};
