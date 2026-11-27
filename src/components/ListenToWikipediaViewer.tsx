import React from 'react';

export const ListenToWikipediaViewer: React.FC = () => {
  return (
    <div className="flex flex-none w-full h-[calc(100svh-81px)] min-h-[680px] bg-[#f8f8f8] dark:bg-[#1c2733] relative overflow-hidden pointer-events-auto">
      <iframe
        src="/embedded-apps/listen-to-wikipedia/index.html"
        allow="fullscreen; autoplay; clipboard-write; clipboard-read"
        className="w-full h-full border-none pointer-events-auto block bg-[#f8f8f8] dark:bg-[#1c2733]"
        title="Listen to Wikipedia"
      />
    </div>
  );
};
