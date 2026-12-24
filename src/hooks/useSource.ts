import { useEffect, useState } from 'react';

/** Loads the text of a piece that is served as its own file. */
export async function fetchSource(url: string): Promise<string> {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`${url} returned ${response.status}`);
  return response.text();
}

/**
 * Source code for a "View Code" panel, loaded the first time the panel opens.
 * `source` is null until it arrives; `display` always has something to show.
 */
export function useSource(load: () => Promise<string>, open: boolean) {
  const [source, setSource] = useState<string | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (!open || source !== null) return;
    let cancelled = false;
    setFailed(false);
    load().then(
      (text) => { if (!cancelled) setSource(text); },
      (error) => {
        console.error('Could not load the source code:', error);
        if (!cancelled) setFailed(true);
      },
    );
    return () => { cancelled = true; };
  }, [open]);

  return { source, display: source ?? (failed ? 'Could not load the source code.' : 'Loading…') };
}
