import React, { useState } from 'react';
import { GitHubAction, PieceShell, barFor } from './PieceBar';

export const AutonomediaViewer: React.FC = () => {
  // A shared link carries its settings after the #
  const [src] = useState(() => `/embedded-apps/autonomedia/index.html${window.location.hash}`);

  return (
    <PieceShell
      bar={barFor('/creative-instruments-and-explorers/autonomedia')}
      actions={<GitHubAction href="https://github.com/alaric-visi/autonomedia" />}
      className="dark"
    >
      <iframe src={src} className="min-h-0 w-full flex-1 border-none bg-[#070a14]" allow="autoplay; fullscreen; clipboard-write" title="Autonomedia" />
    </PieceShell>
  );
};
