import React from 'react';
import rawWaspHtml from '../data/wasp.html?raw';

export const WaspAnimation: React.FC = () => {
  return (
    <iframe
      srcDoc={rawWaspHtml}
      className="fixed inset-0 w-full h-full border-none z-0 pointer-events-auto bg-[#05070d]"
      allow="autoplay; fullscreen"
      title="Wasp 3D Model"
    />
  );
};
