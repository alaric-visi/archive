import React, { useRef, useState } from 'react';
import { Info, Tv } from 'lucide-react';
import { getVisualPiece } from '../data/visualPieces';
import { useIsDark } from '../hooks/useIsDark';
import { fetchSource, useSource } from '../hooks/useSource';
import { GitHubAction, PieceAction } from './PieceBar';
import { CodeActions, CodePanel } from './ViewCode';
import { VisualOverlay } from './VisualOverlay';

interface VisualViewerProps {
  collection: string;
  slug: string;
}

/** One full-window piece from a visuals collection, with its controls and "View code" panel. */
export const VisualViewer: React.FC<VisualViewerProps> = ({ collection, slug }) => {
  const piece = getVisualPiece(collection, slug);
  const frameRef = useRef<HTMLIFrameElement>(null);
  const isDark = useIsDark();
  const [isRetro, setIsRetro] = useState(false);
  const source = useSource(() => fetchSource(piece.url));

  // The Vanta pieces have their own (hidden) retroscope button, so ours presses that one.
  const toggleRetro = () => {
    setIsRetro((on) => !on);
    frameRef.current?.contentDocument?.getElementById('retro-btn')?.click();
  };

  // Conformal maps pick their colours once, as they start, so a theme change reloads them.
  const isConformalMap = collection === 'conformal-maps';
  const url = isConformalMap ? `${piece.url}?theme=${isDark ? 'dark' : 'light'}` : piece.url;

  return (
    <>
      {isConformalMap && <div className={`fixed inset-0 z-0 ${isDark ? 'bg-black' : 'bg-white'}`} />}

      <iframe
        key={url}
        ref={frameRef}
        src={url}
        className="fixed inset-0 z-0 h-full w-full border-none"
        style={{ backgroundColor: piece.backdrop ?? 'transparent' }}
        allow="autoplay; fullscreen"
        title={`${piece.collectionTitle}: ${piece.heading}`}
      />

      <VisualOverlay
        collection={collection}
        slug={slug}
        actions={
          <>
            {collection === 'vantajs' && (
              <>
                <PieceAction icon={Tv} label="Retroscope" onClick={toggleRetro} pressed={isRetro} />
                <PieceAction icon={Info} label="About" href="/visuals/vantajs/about-vantajs/" />
              </>
            )}
            {piece.github ? <GitHubAction href={piece.github} /> : <CodeActions source={source} />}
          </>
        }
      >
        {source.isOpen && <CodePanel source={source} className="min-h-0 flex-1" />}
      </VisualOverlay>
    </>
  );
};
