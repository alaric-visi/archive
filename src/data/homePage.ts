/**
 * Which pieces the home page shows, by address. Each needs a picture saved at the same address under
 * src/assets/previews, such as src/assets/previews/games/chess.webp for "/games/chess".
 */

/** The five floating cards beside the headline. */
export const heroPieces = [
  '/visuals/3d-scenes/pip',
  '/visuals/conformal-maps/bloom',
  '/games/chess',
  '/visuals/retroscopic/ocean',
  '/visuals/critter-models-02/spider',
];

/** The pictures on each collection's panel. The first is the large one. */
export const panelPieces: Record<string, string[]> = {
  games: ['/games/molly-roger', '/games/signal-lost', '/games/speak-and-math'],
  'creative-instruments-and-explorers': [
    '/creative-instruments-and-explorers/sh-101',
    '/creative-instruments-and-explorers/ownzones',
    '/creative-instruments-and-explorers/listen-to-wikipedia',
  ],
  'language-signals-and-text': [
    '/language-signals-and-text/text-mixer',
    '/language-signals-and-text/phonetic-alphabet',
    '/language-signals-and-text/morse-code',
  ],
  'developer-and-web-utilities': [
    '/developer-and-web-utilities/prismjs',
    '/developer-and-web-utilities/entity-escaper',
    '/developer-and-web-utilities/crux-api',
  ],
  'generators-and-data': ['/generators-and-data/binaryjazz', '/generators-and-data/robohash', '/generators-and-data/horoscope'],
  'design-tools': ['/design-tools/wiggle-studio', '/design-tools/colour-palette', '/design-tools/css-gradient-lab'],
  'music-26': ['/music-26/drift', '/music-26/mimesis', '/music-26/unlife-of-the-earth'],
  visuals: ['/visuals/cathedrals/hyperion', '/visuals/critter-models-02/trilobite-beetle', '/visuals/3d-scenes/canyon-run'],
};

/** The two large cards. Both need a summary in the catalogue. */
export const highlightPieces = ['/creative-instruments-and-explorers/autonomedia', '/visuals/3d-scenes/great-white'];

/** The sliding row. */
export const featuredPieces = [
  '/visuals/critter-models-02/dragon',
  '/visuals/conformal-maps/turtles',
  '/visuals/3d-scenes/clawdia',
  '/visuals/retroscopic/unicorn',
  '/visuals/cathedrals/lucent',
  '/visuals/critter-models-02/diatoms',
  '/visuals/3d-scenes/n-1-starfighter',
  '/visuals/conformal-maps/sunrise',
  '/visuals/critter-models-02/tardigrade',
  '/visuals/retroscopic/torus-knot',
];
