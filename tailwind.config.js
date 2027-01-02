import plugin from 'tailwindcss/plugin';

/**
 * The site's colours, type, spacing and motion, all set here. A piece keeps its own look inside its frame.
 *
 * Use the theme colours by name (`bg-paper`, `text-ink`) without a `dark:` twin: they follow the light/dark
 * switch. Put the class `dark` on an element to keep everything inside it dark in both modes.
 */
export const themes = {
  light: {
    paper: '#f4f5f7', // page background
    panel: '#ffffff', // cards and menus, raised above the page
    ink: '#0c0d10', // text
    muted: '#5b5f68', // quieter text
    line: '#d5d7dc', // borders and rules
    accent: '#00c2d1', // for marks and movement; too pale for text
    'accent-alt': '#ff3b6b',
    'on-accent': '#0c0d10', // text on an accent background
  },
  dark: {
    paper: '#0c0d10',
    panel: '#181a1f',
    ink: '#f4f5f7',
    muted: '#a3a7b0',
    line: '#2f3239',
    accent: '#ff3b6b',
    'accent-alt': '#00c2d1',
    'on-accent': '#0c0d10',
  },
};

const { light, dark } = themes;

const channels = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)).join(' ');

const asVariables = (theme) =>
  Object.fromEntries(Object.entries(theme).map(([name, hex]) => [`--${name}`, channels(hex)]));

const themeColors = Object.fromEntries(Object.keys(light).map((name) => [name, `rgb(var(--${name}) / <alpha-value>)`]));

// Each size added here must also be listed in src/lib/utils.ts
export const textSizes = {
  display: ['clamp(2.75rem, 1.25rem + 6vw, 6.5rem)', { lineHeight: '0.98', letterSpacing: '-0.04em', fontWeight: '500' }],
  title: ['clamp(2.5rem, 1.9rem + 2.6vw, 4rem)', { lineHeight: '1.02', letterSpacing: '-0.035em', fontWeight: '500' }],
  heading: ['1.5rem', { lineHeight: '1.2', letterSpacing: '-0.02em', fontWeight: '500' }],
  lead: ['clamp(1.125rem, 1.05rem + 0.3vw, 1.25rem)', { lineHeight: '1.5' }],
  label: ['0.8125rem', { lineHeight: '1.25rem', fontWeight: '500' }],
};

const HEADER_HEIGHT = 'var(--header-height)'; // set in src/index.css
const GUTTER = 'clamp(1.5rem, 5.5vw, 5rem)';
const CONTAINER_MAX = '1440px';
const SOFT_EASE = 'cubic-bezier(0.16, 1, 0.3, 1)';
const SANS_FALLBACK = ['ui-sans-serif', 'system-ui', 'sans-serif'];

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,js,jsx,md,mdx,ts,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: themeColors,
      fontFamily: {
        sans: ['"Inter Variable"', ...SANS_FALLBACK],
        display: ['"Host Grotesk Variable"', ...SANS_FALLBACK],
      },
      fontSize: textSizes,
      spacing: {
        header: HEADER_HEIGHT,
        gutter: GUTTER,
        'container-max': CONTAINER_MAX,
        // From the window's edge to the page's content, for rows that run past it
        edge: `max(${GUTTER}, calc((100vw - ${CONTAINER_MAX}) / 2 + ${GUTTER}))`,
      },
      // What is left of the window under the header
      height: { stage: `calc(100svh - ${HEADER_HEIGHT})` },
      minHeight: { stage: `calc(100svh - ${HEADER_HEIGHT})` },
      borderRadius: {
        card: '1.5rem',
        shell: '2.5rem',
      },
      boxShadow: {
        float: '0 24px 60px -24px rgb(12 13 16 / 0.35)',
      },
      transitionTimingFunction: {
        soft: SOFT_EASE,
      },
      keyframes: {
        'menu-in': { from: { opacity: '0', transform: 'translateY(-0.5rem)' } },
        'fade-in': { from: { opacity: '0' } },
        'fade-out': { to: { opacity: '0' } },
        rise: { from: { opacity: '0', transform: 'translateY(2.5rem)' } },
      },
      animation: {
        'menu-in': `menu-in 240ms ${SOFT_EASE}`,
        'fade-in': `fade-in 500ms ${SOFT_EASE}`,
        'loader-out': 'fade-out 800ms ease-in-out 4s forwards', // see DesktopPiece.tsx
        rise: `rise 900ms ${SOFT_EASE} both`,
      },
    },
  },
  plugins: [
    plugin(({ addBase, addVariant }) => {
      addBase({ ':root': asVariables(light), '.dark': asVariables(dark) });
      // Windows tall enough for a full-height panel. In em, so larger text counts as less room.
      addVariant('tall', '@media (min-height: 38em)');
      addVariant('max-tall', '@media not all and (min-height: 38em)');
    }),
  ],
};
