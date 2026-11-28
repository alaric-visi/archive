import React from 'react';
import rawScorpionHtml from '../data/scorpion.html?raw';

export const ScorpionAnimation: React.FC = () => {
  return (
    <iframe
      srcDoc={rawScorpionHtml}
      className="fixed inset-0 w-full h-full border-none z-0 pointer-events-auto bg-[#02030a]"
      allow="autoplay; fullscreen"
      title="Desert Scorpion 3D Model"
    />
  );
};
