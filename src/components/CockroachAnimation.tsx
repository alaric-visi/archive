import React from 'react';
import rawCockroachHtml from '../data/cockroach.html?raw';

export const CockroachAnimation: React.FC = () => {
  return (
    <iframe
      srcDoc={rawCockroachHtml}
      className="fixed inset-0 w-full h-full border-none z-0 pointer-events-auto bg-[#0d0a08]"
      allow="autoplay; fullscreen"
      title="Cockroach 3D Model"
    />
  );
};
