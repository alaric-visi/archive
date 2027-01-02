import { useEffect, useState } from 'react';

const GIVE_UP_AFTER = 12_000;

/**
 * For a loading screen over a framed piece. Pass `onLoad` to the frame; `isReady` turns true once the piece
 * has drawn, or after a while if the browser holds its frames back.
 */
export function useFirstFrame(frameRef: React.RefObject<HTMLIFrameElement | null>) {
  const [isReady, setIsReady] = useState(false);
  const finish = () => setIsReady(true);

  useEffect(() => {
    const timer = setTimeout(finish, GIVE_UP_AFTER);
    return () => clearTimeout(timer);
  }, []);

  // The second frame comes after the piece has built its models and drawn them once.
  const onLoad = () => {
    const piece = frameRef.current?.contentWindow;
    if (piece) piece.requestAnimationFrame(() => piece.requestAnimationFrame(finish));
    else finish();
  };

  return { isReady, onLoad };
}
