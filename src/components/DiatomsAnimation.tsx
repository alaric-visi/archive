import React from 'react';
import rawDiatomsHtml from '../data/diatoms.html?raw';

export const DiatomsAnimation: React.FC = () => {
  return (
    <iframe
      srcDoc={rawDiatomsHtml}
      className="fixed inset-0 w-full h-full border-none z-0 pointer-events-auto bg-[#020a16]"
      allow="autoplay; fullscreen"
      title="Diatoms 3D Model"
    />
  );
};
