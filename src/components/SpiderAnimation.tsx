import React from 'react';
import rawSpiderHtml from '../data/spider.html?raw';

export const SpiderAnimation: React.FC = () => {
  return (
    <iframe
      srcDoc={rawSpiderHtml}
      className="fixed inset-0 w-full h-full border-none z-0 pointer-events-auto bg-black"
      allow="autoplay; fullscreen"
      title="Orb-Weaver Spider 3D Model"
    />
  );
};
