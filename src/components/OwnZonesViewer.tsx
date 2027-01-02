import React, { useEffect, useRef, useState } from 'react';
import { GitHubAction, PieceShell, barFor } from './PieceBar';

export const OwnZonesViewer: React.FC<{ initialTrack?: string }> = ({ initialTrack }) => {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  // Fixed at first: later track changes happen inside the frame.
  const [src] = useState(() => `/embedded-apps/ownzones/index.html${initialTrack ? `?track=${encodeURIComponent(initialTrack)}` : ''}`);

  // Sync track URL changes from inside the iframe to the browser address bar
  useEffect(() => {
    const handleMessage = (e: MessageEvent) => {
      if (e.origin !== window.location.origin) return;
      if (e.data && e.data.type === 'URL_CHANGE' && e.data.slug) {
        const newUrl = `/creative-instruments-and-explorers/ownzones/${e.data.slug}`;
        if (window.location.pathname !== newUrl) {
          window.history.pushState({ track: e.data.slug }, '', newUrl);
        }
        if (e.data.title) {
          document.title = `${e.data.title.toUpperCase()} | OwnZones | Creative Instruments & Explorers`;
        }
      }
    };
    window.addEventListener('message', handleMessage);
    return () => window.removeEventListener('message', handleMessage);
  }, []);

  // Handle browser back and forward button navigation
  useEffect(() => {
    const handlePopState = () => {
      const match = window.location.pathname.match(/\/creative-instruments-and-explorers\/ownzones\/?([^/]*)/);
      const trackSlug = match?.[1] || null;
      if (!trackSlug) {
        document.title = 'OwnZones | Creative Instruments & Explorers';
      }
      if (iframeRef.current?.contentWindow) {
        iframeRef.current.contentWindow.postMessage({ type: 'SELECT_TRACK', slug: trackSlug }, window.location.origin);
      }
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  return (
    <PieceShell
      bar={barFor('/creative-instruments-and-explorers/ownzones')}
      actions={<GitHubAction href="https://github.com/alaric-visi/ownzones" />}
    >
      <iframe ref={iframeRef} src={src} className="min-h-0 w-full flex-1 border-none bg-[#cbccd0]" allow="autoplay; fullscreen" title="OwnZones" />
    </PieceShell>
  );
};
