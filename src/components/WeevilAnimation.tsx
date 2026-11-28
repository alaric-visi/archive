import React from 'react';
import rawWeevilHtml from '../data/weevil.html?raw';

export const WeevilAnimation: React.FC = () => {
  return (
    <iframe
      srcDoc={rawWeevilHtml}
      className="fixed inset-0 w-full h-full border-none z-0 pointer-events-auto bg-black"
      allow="autoplay; fullscreen"
      title="Giraffe-Necked Weevil 3D Model"
    />
  );
};
