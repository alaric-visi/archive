import React from 'react';
import rawLocustHtml from '../data/locust.html?raw';

export const LocustAnimation: React.FC = () => {
  return (
    <iframe
      srcDoc={rawLocustHtml}
      className="fixed inset-0 w-full h-full border-none z-0 pointer-events-auto bg-black"
      allow="autoplay; fullscreen"
      title="Locust 3D Model"
    />
  );
};
