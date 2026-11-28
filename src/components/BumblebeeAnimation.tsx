import React from 'react';
import rawBumblebeeHtml from '../data/bumblebee.html?raw';

export const BumblebeeAnimation: React.FC = () => {
  return (
    <iframe
      srcDoc={rawBumblebeeHtml}
      className="fixed inset-0 w-full h-full border-none z-0 pointer-events-auto bg-[#050302]"
      allow="autoplay; fullscreen"
      title="Bumblebee 3D Model"
    />
  );
};
