export interface ToolPage {
  /** Served file to show in a frame. Tools without one are React components (see ToolPageViewer). */
  frame?: { src: string; allow: string };
  /** What "View code" shows, where it is a served file. */
  source?: string;
  /** Where its code lives, for a link in place of "View code". */
  github?: string;
}

const framed = (file: string, extraPermission = ''): ToolPage => ({
  frame: { src: file, allow: `autoplay; clipboard-write; clipboard-read${extraPermission}` },
  source: file,
});

/** Tools built into the site's own pages, under a bar with a "View code" or GitHub button. */
export const toolPages: Record<string, ToolPage> = {
  horoscope: { source: '/pieces/apps/horoscope.html' },
  semaphore: { source: '/pieces/apps/semaphore.html' },
  'web-speech-api': framed('/pieces/apps/web-speech-api.html', '; speech-synthesis'),
  'currency-freaks': framed('/pieces/apps/currency-freaks.html'),
  'geo-db': framed('/pieces/apps/geo-db.html'),
  'host-io': {},
  'logo-dev': {},
  'crux-api': { github: 'https://github.com/alaric-visi/crux-api' },
  prismjs: { github: 'https://github.com/alaric-visi/prismjs-playground' },
};
