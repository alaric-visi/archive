import React from 'react';
import rawHammerheadHtml from '../data/hammerhead.html?raw';

export const HammerheadAnimation: React.FC = () => {
  return (
    <iframe
      srcDoc={rawHammerheadHtml}
      className="fixed inset-0 w-full h-full border-none z-0 pointer-events-auto bg-[#020305]"
      allow="autoplay; fullscreen"
      title="Hammerhead Worm 3D Model"
    />
  );
};
