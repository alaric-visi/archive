import React from 'react';
import rawDragonHtml from '../data/dragon.html?raw';

export const DragonAnimation: React.FC = () => {
  return (
    <iframe
      srcDoc={rawDragonHtml}
      className="fixed inset-0 w-full h-full border-none z-0 pointer-events-auto bg-[#1a1420]"
      allow="autoplay; fullscreen"
      title="Dragon 3D Model"
    />
  );
};
