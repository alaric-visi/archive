import React from 'react';
import { Info } from 'lucide-react';
import { fetchSource, useSource } from '../hooks/useSource';
import { PieceAction, PieceShell, barFor } from './PieceBar';
import { CodeActions, CodePanel } from './ViewCode';

const GAME_URL = '/pieces/games/speak-and-math.html';

export const SpeakAndMathViewer: React.FC = () => {
  const source = useSource(() => fetchSource(GAME_URL));

  return (
    <PieceShell
      bar={barFor('/games/speak-and-math')}
      actions={
        <>
          <PieceAction icon={Info} label="About" href="/games/about-speak-and-math/" />
          <CodeActions source={source} />
        </>
      }
    >
      {source.isOpen && <CodePanel source={source} className="m-4 min-h-0 flex-1 md:mx-gutter" />}
      {/* Hidden rather than removed while the code shows, so the game carries on where it was.
          The game's page is see-through, which browsers only allow when both sides agree on light or dark. */}
      <iframe
        src={GAME_URL}
        allow="fullscreen; autoplay; gamepad"
        className={`min-h-0 w-full flex-1 border-none [color-scheme:light] ${source.isOpen ? 'hidden' : ''}`}
        title="Speak & Math"
      />
    </PieceShell>
  );
};
