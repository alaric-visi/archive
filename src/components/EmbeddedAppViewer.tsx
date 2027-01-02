import React, { useEffect, useRef, useState } from 'react';
import { Info } from 'lucide-react';
import { embeddedApps } from '../data/embeddedApps';
import { useIsDark } from '../hooks/useIsDark';
import { GitHubAction, PieceAction, PieceBar, barFor } from './PieceBar';

/** Height of the frame's #app element, kept up to date as its content changes. */
function useContentHeight(frameRef: React.RefObject<HTMLIFrameElement | null>, initial?: number) {
  const [height, setHeight] = useState(initial);

  useEffect(() => {
    const frame = frameRef.current;
    if (!frame || initial === undefined) return;

    const measure = () => {
      const app = frame.contentDocument?.getElementById('app');
      if (!app) return;
      const next = Math.max(680, Math.ceil(app.scrollHeight) + 16);
      setHeight((previous = 0) => (Math.abs(previous - next) > 2 ? next : previous));
    };
    const resizes = new ResizeObserver(measure);
    const mutations = new MutationObserver(measure);

    const attach = () => {
      const app = frame.contentDocument?.getElementById('app');
      if (!app) return;
      measure();
      resizes.disconnect();
      mutations.disconnect();
      resizes.observe(app);
      mutations.observe(app, { childList: true, subtree: true, attributes: true });
    };

    frame.addEventListener('load', attach);
    if (frame.contentDocument?.readyState === 'complete') attach();
    window.addEventListener('resize', measure);

    return () => {
      frame.removeEventListener('load', attach);
      window.removeEventListener('resize', measure);
      resizes.disconnect();
      mutations.disconnect();
    };
  }, []);

  return height;
}

/** A self-contained app or game, shown full width below the site header. */
export const EmbeddedAppViewer: React.FC<{ item: string }> = ({ item }) => {
  const app = embeddedApps[item];
  const frameRef = useRef<HTMLIFrameElement>(null);
  const isDark = useIsDark();
  const height = useContentHeight(frameRef, app.growsFrom);

  const syncTheme = () => {
    if (frameRef.current) app.syncTheme?.(frameRef.current, isDark ? 'dark' : 'light');
  };
  useEffect(syncTheme, [isDark]);

  const sizing = app.growsFrom
    ? ''
    : `flex flex-col ${app.fills ? 'flex-1' : 'flex-none'} h-stage ${app.minHeight ?? 'min-h-[720px]'} overflow-hidden`;

  return (
    <div className={`w-full relative ${sizing} ${app.background} ${app.bar?.alwaysDark ? 'dark' : ''}`}>
      {!app.bar && <h1 className="sr-only">{app.title}</h1>}
      {app.bar && (
        <PieceBar {...barFor(`/games/${item}`)}>
          {app.bar.about && <PieceAction icon={Info} label="About" href={app.bar.about} />}
          <GitHubAction href={app.bar.github} />
        </PieceBar>
      )}
      <iframe
        ref={frameRef}
        src={app.src}
        onLoad={syncTheme}
        allow={app.allow}
        scrolling={app.growsFrom ? 'no' : undefined}
        style={height ? { height } : undefined}
        className={`${app.growsFrom ? 'w-full overflow-hidden' : 'flex-1 w-full'} border-none block ${app.background}`}
        title={app.title}
      />
    </div>
  );
};
