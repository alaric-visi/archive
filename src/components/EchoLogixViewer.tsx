import React, { useRef } from 'react';
import rawEchoLogixVideoDeckHtml from '../data/echologix-video-deck.html?raw';

export interface EchoLogixViewerProps {
  item: string;
  code?: string;
}

export const EchoLogixViewer: React.FC<EchoLogixViewerProps> = ({ item, code }) => {
  const iframeRef = useRef<HTMLIFrameElement>(null);

  const echologixMap: Record<string, string> = {
    'video-deck': rawEchoLogixVideoDeckHtml,
  };
  const activeCode = code || echologixMap[item] || rawEchoLogixVideoDeckHtml;

  return (
    <>
      {/* Full Screen Isolated WebGL Shader Background */}
      <iframe
        ref={iframeRef}
        srcDoc={activeCode}
        className="fixed inset-0 w-full h-full border-none z-0 pointer-events-auto bg-transparent"
        title={`Echo Logix ${item.toUpperCase()}`}
      />
    </>
  );
};
