import React, { useRef, useState, useEffect } from 'react';
import rawEchoLogixVideoDeckHtml from '../data/echologix-video-deck.html?raw';

export interface EchoLogixViewerProps {
  item: string;
  code?: string;
}

export const EchoLogixViewer: React.FC<EchoLogixViewerProps> = ({ item, code }) => {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [isMenuHidden, setIsMenuHidden] = useState(false);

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

  const echologixMap: Record<string, string> = {
    'video-deck': rawEchoLogixVideoDeckHtml,
  };
  const activeCode = code || echologixMap[item] || rawEchoLogixVideoDeckHtml;

  return (
    <>
      {/* Full Screen Isolated WebGL Shader Background */}
      <div className={`fixed top-0 right-0 h-full transition-all duration-300 z-0 pointer-events-auto ${isMenuHidden ? 'w-full' : 'w-full md:w-[70%]'}`}>
        <iframe
          ref={iframeRef}
          srcDoc={activeCode}
          className="w-full h-full border-none bg-transparent"
          title={`Echo Logix ${item.toUpperCase()}`}
        />
      </div>
    </>
  );
};
