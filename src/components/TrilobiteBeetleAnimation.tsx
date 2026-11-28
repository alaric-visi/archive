import React from 'react';
import rawTrilobiteBeetleHtml from '../data/trilobite-beetle.html?raw';

export const TrilobiteBeetleAnimation: React.FC = () => {
  return (
    <iframe
      srcDoc={rawTrilobiteBeetleHtml}
      className="fixed inset-0 w-full h-full border-none z-0 pointer-events-auto bg-black"
      allow="autoplay; fullscreen"
      title="Trilobite Beetle 3D Model"
    />
  );
};
