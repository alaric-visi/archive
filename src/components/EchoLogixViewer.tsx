import React, { useRef, useState, useEffect, useMemo } from 'react';
import rawEchoLogixVideoDeckHtml from '../data/echologix-video-deck.html?raw';

export interface EchoLogixViewerProps {
  item: string;
  code?: string;
}

export const EchoLogixViewer: React.FC<EchoLogixViewerProps> = ({ item, code }) => {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [isMenuHidden, setIsMenuHidden] = useState(true);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setIsLoaded(true), 50);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    const handleToggleEvent = () => {
      if (typeof window !== 'undefined') {
        const stored = localStorage.getItem('obys_archive_menu_hidden');
        if (stored !== null) {
          setIsMenuHidden(stored === 'true');
        }
      }
    };
    
    // Check initial state
    handleToggleEvent();
    
    // Listen for toggle events
    window.addEventListener('archive-menu-toggle', handleToggleEvent);
    return () => window.removeEventListener('archive-menu-toggle', handleToggleEvent);
  }, []);

  // Sync theme changes to the iframe
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const checkDark = () => document.documentElement.classList.contains('dark');
      
      const syncTheme = () => {
        if (iframeRef.current && iframeRef.current.contentWindow) {
          iframeRef.current.contentWindow.postMessage({ type: 'THEME_CHANGE', isDark: checkDark() }, '*');
        }
      };

      // Initial sync after a short delay to ensure iframe is loaded
      setTimeout(syncTheme, 100);

      const observer = new MutationObserver(() => syncTheme());
      observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
      
      return () => observer.disconnect();
    }
  }, []);

  useEffect(() => {
    const handleMessage = (e: MessageEvent) => {
      if (e.data && e.data.type === 'URL_CHANGE') {
        const newUrl = `/notes/echo-logix/${e.data.slug}`;
        if (window.location.pathname !== newUrl) {
          window.history.pushState({}, '', newUrl);
        }
      }
    };
    window.addEventListener('message', handleMessage);
    return () => window.removeEventListener('message', handleMessage);
  }, []);

  const storyIndex = [
    'price-of-sound', 'the-resonance-room', 'residuals',
    'terms-of-silence', 'the-voice-vault', 'the-echo-market',
    'fragments-of-finn', 'signal-to-noise', 'a-prayer'
  ].indexOf(item);

  const activeCode = code || rawEchoLogixVideoDeckHtml;
  
  const srcDoc = useMemo(() => {
    let html = activeCode;
    const startIdx = Math.max(0, storyIndex);
    html = html.replace('</body>', `<script>
      if (typeof load === 'function') {
        load(${startIdx}, false);
      }
    </script></body>`);
    return html;
  }, [activeCode, storyIndex]);

  return (
    <>
      {/* Full Screen Isolated WebGL Shader Background */}
      <div className={`absolute top-[90px] right-0 transition-all duration-300 z-0 pointer-events-auto max-h-[calc(100vh-90px)] ${isMenuHidden ? 'w-full h-[calc(100vh-90px)]' : 'w-full md:w-[70%] h-[calc(100vh-90px)] md:h-auto md:aspect-video'} ${!isLoaded ? '[&_*]:!transition-none !transition-none' : ''}`}>
        <iframe
          ref={iframeRef}
          srcDoc={srcDoc}
          className="w-full h-full border-none bg-transparent"
          title={`Echo Logix ${item.toUpperCase()}`}
        />
      </div>
    </>
  );
};
