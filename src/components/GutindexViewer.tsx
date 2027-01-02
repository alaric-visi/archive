import React from 'react';
import { DesktopPiece } from './DesktopPiece';
import { GutindexLoader } from './GutindexLoader';

export const GutindexViewer: React.FC = () => (
  <DesktopPiece
    href="/creative-instruments-and-explorers/gutindex"
    loader={<div className="gutindex-loader-container"><GutindexLoader /></div>}
  >
    <iframe src="/pieces/apps/gutindex.html" className="min-h-0 w-full flex-1 border-none bg-panel" allow="autoplay; fullscreen" title="Gutindex" />
  </DesktopPiece>
);
