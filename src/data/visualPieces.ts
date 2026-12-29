import { visualSubcollections } from './mockData';

/** How the controls over a piece are drawn. */
export type Tone = 'white' | 'outline' | 'filled' | 'plain';

interface VisualStyle {
  tone: Tone;
  /** The piece is always dark, so the page around it is too, whatever the site theme. */
  darkPage?: boolean;
  /** Shown while the piece loads. */
  backdrop?: string;
  /** Pass the site theme to the piece as `data-theme`. */
  syncsTheme?: boolean;
}

interface VisualCollection extends VisualStyle {
  pageTitle: (name: string, slug: string) => string;
  description: (name: string, slug: string) => string;
  heading?: (slug: string) => string;
  /** Take the piece off the page while its code is showing. */
  hidesForCode?: boolean;
  pieces?: Record<string, Partial<VisualStyle>>;
}

const DARK_SHIP = { tone: 'white', darkPage: true, backdrop: '#0d1014', syncsTheme: false } as const;

const collections: Record<string, VisualCollection> = {
  '3d-scenes': {
    tone: 'outline',
    syncsTheme: true,
    pageTitle: (name) => `${name} | 3D Scenes`,
    description: (name) => `Interactive 3D WebGL scene exploration of ${name}.`,
    pieces: {
      'borg-diamond': { ...DARK_SHIP, backdrop: '#020403' },
      't-6-jedi-shuttle': DARK_SHIP,
      'n-1-starfighter': DARK_SHIP,
    },
  },
  'css-insects': {
    tone: 'outline',
    darkPage: true,
    pageTitle: (name) => `${name} | CSS Insects`,
    description: (name) => `Pure CSS Insect Animation for ${name}.`,
  },
  'critter-models-02': {
    tone: 'white',
    darkPage: true,
    backdrop: '#000',
    hidesForCode: true,
    pageTitle: (name) => `${name} | Critter Models 02`,
    description: (name) => `Real-time interactive WebGL procedural 3D model exploration of ${name}.`,
    pieces: {
      cockroach: { backdrop: '#0d0a08' },
      scorpion: { backdrop: '#02030a' },
      dragon: { backdrop: '#1a1420' },
      diatoms: { backdrop: '#020a16' },
      bumblebee: { backdrop: '#050302' },
      wasp: { backdrop: '#05070d' },
      'hammerhead-worm': { backdrop: '#020305' },
    },
  },
  vantajs: {
    tone: 'white',
    darkPage: true,
    backdrop: '#000',
    pageTitle: (name) => `${name} | VantaJS Shaders`,
    description: (name) => `Real-time interactive procedural GPU shader exploration of VantaJS ${name}.`,
  },
  cathedrals: {
    tone: 'white',
    darkPage: true,
    backdrop: '#000',
    pageTitle: (name) => `${name} | Cathedrals`,
    description: (name) => `Real-time interactive procedural WebGL geometry shader exploration of Cathedrals ${name}.`,
  },
  retroscopic: {
    tone: 'white',
    darkPage: true,
    backdrop: '#000',
    heading: (slug) => slug,
    pageTitle: (_, slug) => `${slug} | Retroscopic`,
    description: (_, slug) => `Real-time procedural CRT analog shader exploration of Retroscopic ${slug}.`,
  },
  voronoi: {
    tone: 'outline',
    pageTitle: (name) => `${name} | Voronoi`,
    description: (name) => `Real-time procedural WebGL Voronoi gradient flow field exploration of ${name}.`,
  },
  terrain: {
    tone: 'outline',
    pageTitle: (name) => `${name} | Terrain`,
    description: (name) => `Real-time procedural WebGL Terrain generation and exploration of ${name}.`,
  },
  'critter-models-01': {
    tone: 'plain',
    hidesForCode: true,
    pageTitle: (name) => `${name} | Critter Models 01`,
    description: (name) => `Real-time wireframe WebGL procedural 3D model exploration of ${name}.`,
  },
  chromatophores: {
    tone: 'outline',
    pageTitle: (name) => `CHROMATOPHORES ${name} | Archive`,
    description: () => 'Real-time interactive WebGL canvas particle accumulation system and procedurally generated chromatophore expansion algorithms.',
  },
  'conformal-maps': {
    tone: 'outline',
    heading: (slug) => `conformal ${slug}`,
    pageTitle: (name) => `CONFORMAL ${name} | Archive`,
    description: () => 'Real-time interactive WebGL conformal mapping and geometry projection.',
  },
};

/** Listed in the VantaJS menu, but written as a Markdown page. */
const ARTICLES = ['about-vantajs'];

export const visualPieces = visualSubcollections.flatMap(({ slug: collection, items }) =>
  items.filter(({ slug }) => !ARTICLES.includes(slug)).map(({ slug }) => ({ collection, slug })),
);

export function getVisualPiece(collection: string, slug: string) {
  const { pieces, pageTitle, description, heading, ...defaults } = collections[collection];
  const { title, items } = visualSubcollections.find((c) => c.slug === collection)!;
  const name = slug.replace(/-/g, ' ');

  return {
    ...defaults,
    ...pieces?.[slug],
    url:
      collection === 'critter-models-02' || collection === '3d-scenes' || collection === 'retroscopic'
        ? `/pieces/${collection}/${slug}/index.html`
        : `/pieces/${collection}/${slug}.html`,
    collectionTitle: title,
    heading: heading?.(slug) ?? items.find((item) => item.slug === slug)!.name,
    pageTitle: pageTitle(name.toUpperCase(), slug.toUpperCase()),
    description: description(name, slug),
  };
}
