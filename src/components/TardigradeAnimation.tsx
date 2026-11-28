import React from 'react';
import rawTardigradeHtml from '../data/tardigrade.html?raw';

export const TardigradeAnimation: React.FC = () => {
  return (
    <iframe
      srcDoc={rawTardigradeHtml}
      className="fixed inset-0 w-full h-full border-none z-0 pointer-events-auto bg-black"
      allow="autoplay; fullscreen"
      title="Tardigrade 3D Model"
    />
  );
};
