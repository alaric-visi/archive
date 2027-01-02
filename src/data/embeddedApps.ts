type ThemeSync = (frame: HTMLIFrameElement, theme: 'dark' | 'light') => void;

export interface EmbeddedApp {
  title: string;
  src: string;
  /** Tailwind background, matched to the app so it doesn't flash while loading. */
  background: string;
  allow: string;
  minHeight?: string;
  /** Stretch to fill the page instead of using a fixed viewport height. */
  fills?: boolean;
  /** Grow with the app's content, starting from this height in pixels. */
  growsFrom?: number;
  /** For apps that can't follow the site's light/dark toggle by themselves. */
  syncTheme?: ThemeSync;
  /** Adds the site's bar above a game that has no way back to the collection of its own. */
  bar?: { github: string; about?: string; alwaysDark?: boolean };
}

const TOOL = 'fullscreen; clipboard-write; clipboard-read';
const PLAYER = 'fullscreen; autoplay; clipboard-write; clipboard-read';
const GAME = 'fullscreen; autoplay; gamepad';

const root = (frame: HTMLIFrameElement) => frame.contentDocument?.documentElement;
const post = (frame: HTMLIFrameElement, message: unknown) =>
  frame.contentWindow?.postMessage(message, window.location.origin);

const darkClass: ThemeSync = (frame, theme) => root(frame)?.classList.toggle('dark', theme === 'dark');
const dataTheme: ThemeSync = (frame, theme) => root(frame)?.setAttribute('data-theme', theme);
const themeMessage: ThemeSync = (frame, theme) => post(frame, { type: 'theme', theme });

const games: Record<string, EmbeddedApp> = {
  rockfall: {
    title: 'Rockfall',
    src: '/embedded-apps/rockfall/index.html',
    background: 'bg-black',
    allow: GAME,
    bar: { github: 'https://github.com/alaric-visi/rockfall', about: '/games/about-rockfall/', alwaysDark: true },
  },
  chess: {
    title: 'Chess 3D',
    src: '/embedded-apps/chess/index.html',
    background: 'bg-panel dark:bg-paper',
    allow: PLAYER,
    minHeight: 'min-h-[560px]',
  },
  carrom: {
    title: 'Carrom 3D',
    src: '/embedded-apps/carrom/index.html',
    background: 'bg-panel dark:bg-paper',
    allow: 'fullscreen; autoplay',
    minHeight: 'min-h-[600px]',
    bar: { github: 'https://github.com/alaric-visi/carrom' },
  },
  'connect-4': {
    title: 'Connect 4',
    src: '/embedded-apps/connect-4/index.html',
    background: 'bg-[#4c4b49]',
    allow: PLAYER,
    fills: true,
  },
  anagrams: {
    title: 'Anagram Verse',
    src: '/embedded-apps/anagrams/index.html',
    background: 'bg-[#14122b]',
    allow: PLAYER,
    fills: true,
    syncTheme: themeMessage,
  },
  'molly-roger': {
    title: 'The Ghost of Molly Roger',
    src: '/embedded-apps/molly-roger/index.html',
    background: 'bg-[#09090b]',
    allow: GAME,
    fills: true,
  },
  'signal-lost': {
    title: 'Signal Lost',
    src: '/embedded-apps/signal-lost/index.html',
    background: 'bg-[#04010a]',
    allow: GAME,
    minHeight: 'min-h-[600px]',
    bar: { github: 'https://github.com/alaric-visi/signal-lost', alwaysDark: true },
  },
  'apache-canyon': {
    title: 'Apache Canyon',
    src: '/pieces/games/apache-canyon.html',
    background: 'bg-[#140b08]',
    allow: GAME,
    fills: true,
  },
  'asteroid-field': {
    title: 'Asteroid Field',
    src: '/pieces/games/asteroid-field.html',
    background: 'bg-[#030308]',
    allow: GAME,
    fills: true,
  },
};

const apps: Record<string, EmbeddedApp> = {
  'listen-to-wikipedia': {
    title: 'Listen to Wikipedia',
    src: '/embedded-apps/listen-to-wikipedia/index.html',
    background: 'bg-[#f8f8f8] dark:bg-[#1c2733]',
    allow: PLAYER,
    minHeight: 'min-h-[680px]',
  },
  'nimi-pona': {
    title: 'nimi pona — Toki Pona',
    src: '/embedded-apps/nimi-pona/index.html',
    background: 'bg-[#f4efe4] dark:bg-[#12161f]',
    allow: PLAYER,
    growsFrom: 760,
  },
  'phonetic-alphabet': {
    title: 'Phonetic Alphabet',
    src: '/embedded-apps/phonetic-alphabet/index.html',
    background: 'bg-[#f3f3f5] dark:bg-black',
    allow: PLAYER,
    syncTheme: (frame, theme) => {
      dataTheme(frame, theme);
      themeMessage(frame, theme);
    },
  },
  'cut-up-machine': {
    title: 'The Cut Up Machine',
    src: '/embedded-apps/cut-up-machine/index.html',
    background: 'bg-[#f2f1ec] dark:bg-[#0c0b16]',
    allow: TOOL,
    minHeight: 'min-h-[680px]',
  },
  'text-mixer': {
    title: 'Text Mixer',
    src: '/embedded-apps/text-mixer/index.html',
    background: 'bg-[#f4f1e8] dark:bg-[#1a1918]',
    allow: TOOL,
    minHeight: 'min-h-[680px]',
    syncTheme: darkClass,
  },
  'url-extractor': {
    title: 'URL Extractor',
    src: '/embedded-apps/url-extractor/index.html',
    background: 'bg-[#ffffff] dark:bg-[#0f172a]',
    allow: TOOL,
    minHeight: 'min-h-[680px]',
  },
  'entity-escaper': {
    title: 'Entity Escaper',
    src: '/embedded-apps/entity-escaper/index.html',
    background: 'bg-[#f6f7f9] dark:bg-[#1a1a1a]',
    allow: TOOL,
    minHeight: 'min-h-[680px]',
  },
  robohash: {
    title: 'Robohash Explorer',
    src: '/embedded-apps/robohash/index.html?v=2',
    background: 'bg-[#efefef] dark:bg-[#0d0d0d]',
    allow: TOOL,
    syncTheme: (frame, theme) => {
      darkClass(frame, theme);
      const page = root(frame);
      if (page) page.style.colorScheme = theme;
      post(frame, { type: 'archive-theme-sync', dark: theme === 'dark' });
    },
  },
  binaryjazz: {
    title: 'Binary Jazz — Genre Roller',
    src: '/embedded-apps/binaryjazz/index.html',
    background: 'bg-black',
    allow: PLAYER,
  },
  'css-gradient-lab': {
    title: 'CSS Gradient Lab',
    src: '/embedded-apps/css-gradient-lab/index.html',
    background: 'bg-white dark:bg-black',
    allow: TOOL,
    syncTheme: darkClass,
  },
  'colour-palette': {
    title: 'Colour Palette Generator',
    src: '/embedded-apps/colour-palette/index.html?v=2',
    background: 'bg-[#e9e9e9] dark:bg-[#141414]',
    allow: TOOL,
    syncTheme: dataTheme,
  },
  'wiggle-studio': {
    title: 'Wiggle Studio',
    src: '/embedded-apps/wiggle-studio/index.html',
    background: 'bg-[#FFF8EB]',
    allow: TOOL,
  },
  chromatophores: {
    title: 'Chromatophores',
    src: '/embedded-apps/chromatophores/index.html',
    background: 'bg-[#e6ebef] dark:bg-black',
    allow: TOOL,
    syncTheme: darkClass,
  },
};

export const embeddedApps: Record<string, EmbeddedApp> = { ...games, ...apps };
