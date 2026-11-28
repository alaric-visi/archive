import React from 'react';
import rawTreehopperHtml from '../data/treehopper.html?raw';

export const TreehopperAnimation: React.FC = () => {
  return (
    <iframe
      srcDoc={rawTreehopperHtml}
      className="fixed inset-0 w-full h-full border-none z-0 pointer-events-auto bg-black"
      allow="autoplay; fullscreen"
      title="Brazilian Treehopper 3D Model"
    />
  );
};
