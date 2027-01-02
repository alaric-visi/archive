import { findVisualCollection, piecesIn, visualCollections } from './catalogue';

interface VisualCollection {
  pageTitle: (name: string, slug: string) => string;
  description: (name: string, slug: string) => string;
  /** Pieces that are always dark, so the page around them is too, whatever the site theme. */
  darkPage?: true | string[];
  /** Shown while the piece loads. */
  backdrop?: string;
  /** Goes before the piece's name in the heading over it. */
  headingPrefix?: string;
  /** Served from a folder of its own rather than as a single file. */
  isFolder?: boolean;
  /** Where its code lives, for a link in place of "View code". */
  github?: (slug: string) => string;
}

const styles: Record<string, VisualCollection> = {
  '3d-scenes': {
    isFolder: true,
    darkPage: ['borg-diamond', 't-6-jedi-shuttle', 'n-1-starfighter'],
    pageTitle: (name) => `${name} | 3D Scenes`,
    description: (name) => `Interactive 3D WebGL scene exploration of ${name}.`,
  },
  'critter-models-02': {
    isFolder: true,
    darkPage: true,
    pageTitle: (name) => `${name} | Critter Models 02`,
    description: (name) => `Real-time interactive WebGL procedural 3D model exploration of ${name}.`,
  },
  retroscopic: {
    isFolder: true,
    backdrop: '#000',
    github: (slug) => `https://github.com/alaric-visi/retroscopic/tree/main/${slug}`,
    darkPage: true,
    pageTitle: (_, slug) => `${slug} | Retroscopic`,
    description: (_, slug) => `Real-time procedural CRT analog shader exploration of Retroscopic ${slug}.`,
  },

  vantajs: {
    darkPage: true,
    backdrop: '#000',
    pageTitle: (name) => `${name} | VantaJS Shaders`,
    description: (name) => `Real-time interactive procedural GPU shader exploration of VantaJS ${name}.`,
  },
  cathedrals: {
    darkPage: true,
    backdrop: '#000',
    pageTitle: (name) => `${name} | Cathedrals`,
    description: (name) => `Real-time interactive procedural WebGL geometry shader exploration of Cathedrals ${name}.`,
  },
  'css-insects': {
    darkPage: true,
    pageTitle: (name) => `${name} | CSS Insects`,
    description: (name) => `Pure CSS Insect Animation for ${name}.`,
  },
  voronoi: {
    pageTitle: (name) => `${name} | Voronoi`,
    description: (name) => `Real-time procedural WebGL Voronoi gradient flow field exploration of ${name}.`,
  },
  terrain: {
    pageTitle: (name) => `${name} | Terrain`,
    description: (name) => `Real-time procedural WebGL Terrain generation and exploration of ${name}.`,
  },
  'critter-models-01': {
    pageTitle: (name) => `${name} | Critter Models 01`,
    description: (name) => `Real-time wireframe WebGL procedural 3D model exploration of ${name}.`,
  },
  chromatophores: {
    pageTitle: (name) => `CHROMATOPHORES ${name} | Archive`,
    description: () => 'Real-time interactive WebGL canvas particle accumulation system and procedurally generated chromatophore expansion algorithms.',
  },
  'conformal-maps': {
    headingPrefix: 'Conformal ',
    pageTitle: (name) => `CONFORMAL ${name} | Archive`,
    description: () => 'Real-time interactive WebGL conformal mapping and geometry projection.',
  },
};

export const visualPieces = visualCollections.flatMap((collection) =>
  piecesIn(collection)
    .filter((piece) => !piece.article)
    .map(({ slug }) => ({ collection: collection.slug, slug })),
);

export function getVisualPiece(collectionSlug: string, slug: string) {
  const { pageTitle, description, darkPage, headingPrefix = '', isFolder, backdrop, github } = styles[collectionSlug];
  const collection = findVisualCollection(collectionSlug)!;
  const pieces = piecesIn(collection);
  const index = pieces.findIndex((piece) => piece.slug === slug);
  const words = slug.replace(/-/g, ' ');

  return {
    backdrop,
    github: github?.(slug),
    darkPage: Array.isArray(darkPage) ? darkPage.includes(slug) : Boolean(darkPage),
    url: `/pieces/${collectionSlug}/${slug}${isFolder ? '/index' : ''}.html`,
    collectionTitle: collection.title,
    heading: headingPrefix + pieces[index].name,
    /** Its place in the collection: '01', '02'… */
    number: String(index + 1).padStart(2, '0'),
    pageTitle: pageTitle(words.toUpperCase(), slug.toUpperCase()),
    description: description(words, slug),
  };
}
