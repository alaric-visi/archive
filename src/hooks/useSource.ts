import { useEffect, useState } from 'react';

/** Loads the text of a piece that is served as its own file. */
export async function fetchSource(url: string): Promise<string> {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`${url} returned ${response.status}`);
  return response.text();
}

export interface Source {
  isOpen: boolean;
  toggle: () => void;
  /** Null until it has loaded. */
  text: string | null;
  failed: boolean;
}

/** Source code for a "View Code" panel, loaded the first time the panel opens. */
export function useSource(load: () => Promise<string>): Source {
  const [isOpen, setIsOpen] = useState(false);
  const [text, setText] = useState<string | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (!isOpen || text !== null) return;
    let cancelled = false;
    setFailed(false);
    load().then(
      (loaded) => { if (!cancelled) setText(loaded); },
      (error) => {
        console.error('Could not load the source code:', error);
        if (!cancelled) setFailed(true);
      },
    );
    return () => { cancelled = true; };
  }, [isOpen]);

  return { isOpen, toggle: () => setIsOpen((open) => !open), text, failed };
}
