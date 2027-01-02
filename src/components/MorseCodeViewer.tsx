import React, { useEffect, useRef, useState } from 'react';

const SECTIONS = ['translate', 'learn', 'listen', 'send', 'qso', 'shack', 'radio', 'alphabet', 'progress'];

const sectionFromPath = (pathname: string): string => {
  const section = pathname.match(/\/morse-code\/([^/]+)\/*$/)?.[1];
  return section && SECTIONS.includes(section) ? section : 'translate';
};

const titleFor = (section: string) => `${section.toUpperCase()} | MORSE CODE | Language, Signals & Text`;

/** Morse Code, with the address bar kept in step with the section open inside the app. */
export const MorseCodeViewer: React.FC<{ initialSection?: string }> = ({ initialSection }) => {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [height, setHeight] = useState<number>(820);
  // Fixed at first: later section changes happen inside the frame.
  const [src] = useState(
    () => `/embedded-apps/morse-code/index.html#/${initialSection ?? sectionFromPath(window.location.pathname)}${window.location.search}`,
  );

  useEffect(() => {
    const iframe = iframeRef.current;
    if (!iframe) return;

    let ro: ResizeObserver | null = null;
    let mo: MutationObserver | null = null;
    let boundWin: Window | null = null;

    const measure = () => {
      try {
        const doc = iframe.contentDocument;
        const shell = doc?.querySelector('.mc-shell') as HTMLElement | null;
        if (!shell) return;
        const next = Math.max(680, Math.ceil(shell.getBoundingClientRect().height) + 16);
        setHeight((prev) => (Math.abs(prev - next) > 2 ? next : prev));
      } catch {
        // ignore
      }
    };

    const syncParentUrlFromIframe = () => {
      try {
        const win = iframe.contentWindow;
        if (!win) return;
        const rawHash = win.location.hash.replace(/^#\/?/, '');
        const [rawSection, query] = rawHash.split('?');
        const section = SECTIONS.includes(rawSection) ? rawSection : 'translate';
        const targetPath = `/language-signals-and-text/morse-code/${section}`;
        const targetUrl = query ? `${targetPath}?${query}` : targetPath;
        const currentUrl = `${window.location.pathname.replace(/\/+$/, '')}${window.location.search}`;
        if (currentUrl !== targetUrl) {
          window.history.pushState(null, '', targetUrl);
        }
        document.title = titleFor(section);
      } catch {
        // ignore
      }
    };

    const onParentPopState = () => {
      try {
        const win = iframe.contentWindow;
        if (!win) return;
        const section = sectionFromPath(window.location.pathname);
        const targetHash = `#/${section}${window.location.search}`;
        if (win.location.hash !== targetHash) {
          win.location.hash = targetHash;
        }
        document.title = titleFor(section);
      } catch {
        // ignore
      }
    };

    const attach = () => {
      try {
        const doc = iframe.contentDocument;
        const win = iframe.contentWindow;
        const app = doc?.getElementById('app');
        if (!doc || !win || !app) return;
        const shell = doc.querySelector('.mc-shell') as HTMLElement | null;
        measure();
        ro?.disconnect();
        mo?.disconnect();
        ro = new ResizeObserver(measure);
        if (shell) ro.observe(shell);
        mo = new MutationObserver(() => {
          const currentShell = doc.querySelector('.mc-shell') as HTMLElement | null;
          if (currentShell && ro) {
            ro.disconnect();
            ro.observe(currentShell);
          }
          measure();
        });
        mo.observe(app, { childList: true, subtree: true, attributes: true });

        if (boundWin !== win) {
          boundWin?.removeEventListener('hashchange', syncParentUrlFromIframe);
          win.addEventListener('hashchange', syncParentUrlFromIframe);
          boundWin = win;
        }
      } catch {
        // ignore
      }
    };

    iframe.addEventListener('load', attach);
    if (iframe.contentDocument?.readyState === 'complete') attach();
    window.addEventListener('resize', measure);
    window.addEventListener('popstate', onParentPopState);

    return () => {
      iframe.removeEventListener('load', attach);
      window.removeEventListener('resize', measure);
      window.removeEventListener('popstate', onParentPopState);
      boundWin?.removeEventListener('hashchange', syncParentUrlFromIframe);
      ro?.disconnect();
      mo?.disconnect();
    };
  }, []);

  return (
    <div className="w-full bg-[#f3ecde] dark:bg-[#110e0a] relative">
      <h1 className="sr-only">Morse Code</h1>
      <iframe
        ref={iframeRef}
        src={src}
        scrolling="no"
        style={{ height: `${height}px` }}
        allow="fullscreen; autoplay; clipboard-write; clipboard-read; microphone"
        className="w-full border-none block overflow-hidden bg-[#f3ecde] dark:bg-[#110e0a]"
        title="Morse Code"
      />
    </div>
  );
};
