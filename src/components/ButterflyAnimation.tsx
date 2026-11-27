import React from 'react';
import rawButterflyHtml from '../data/butterfly.html?raw';

export const ButterflyAnimation: React.FC = () => {
  return (
    <iframe
      srcDoc={rawButterflyHtml}
      className="fixed inset-0 w-full h-full border-none z-0 pointer-events-auto bg-black"
      allow="autoplay; fullscreen"
      title="Butterfly 3D Model"
    />
  );
};
