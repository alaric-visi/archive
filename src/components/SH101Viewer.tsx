import React from 'react';
import { DesktopPiece } from './DesktopPiece';
import { SH101Loader } from './SH101Loader';

export const SH101Viewer: React.FC = () => (
  <DesktopPiece
    href="/creative-instruments-and-explorers/sh-101"
    loader={<div className="sh101-loader-container"><SH101Loader /></div>}
    className="dark"
  >
    <iframe src="/pieces/apps/sh-101.html" className="min-h-0 w-full flex-1 border-none bg-[#0f1011]" title="SH-101" allow="autoplay; fullscreen" />
  </DesktopPiece>
);
