import React from 'react';

export const ChessViewer: React.FC = () => {
  return (
    <div className="flex flex-none w-full h-[calc(100svh-81px)] min-h-[560px] bg-surface-container-lowest dark:bg-primary relative overflow-hidden pointer-events-auto">
      <iframe
        src="/embedded-apps/chess/index.html"
        allow="fullscreen; autoplay; clipboard-write; clipboard-read"
        className="absolute inset-0 w-full h-full border-none pointer-events-auto block bg-surface-container-lowest dark:bg-primary"
        title="Board Games CHESS 3D"
      />
    </div>
  );
};
