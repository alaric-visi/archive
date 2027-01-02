import { MUSIC_ALBUMS } from './musicPlaylist';

/**
 * Every collection and piece in the archive. The home page, collection pages, menus, search
 * and page addresses are all built from these two lists, in the order given here.
 */

export interface Piece {
  name: string;
  slug: string;
  tag?: string;
  summary?: string;
  /** Written as a Markdown page under src/pages, so it isn't shown in a viewer. */
  article?: boolean;
  /** For a piece that is itself a list: a music release, or a visuals collection. */
  contents?: { count: string; links: { name: string; href: string }[]; more: number };
}

export interface Collection {
  number: string;
  title: string;
  slug: string;
  description: string;
  /** For search engines, where it differs from the description. */
  metaDescription?: string;
  /** Added to piece names on the collection's own page, where "001" alone says too little. */
  cardPrefix?: string;
  /** What its entries are called, where "pieces" would be wrong. */
  unit?: string;
  groups: { title?: string; pieces: Piece[] }[];
}

export const piecesIn = (collection: Collection): Piece[] => collection.groups.flatMap((group) => group.pieces);

export const unitOf = (collection: Collection) => collection.unit ?? 'pieces';

/** The collections inside "3D, Shaders & Visuals", found under /visuals. */
export const visualCollections: Collection[] = [
  {
    number: '01',
    title: 'Retroscopic',
    slug: 'retroscopic',
    description:
      'Real-time procedural CRT analog visualisation shaders and retroscope frequency explorations with phosphor bloom, scanline oscillation, and live GLSL editing.',
    metaDescription:
      'Real-time procedural CRT analog visualization shaders and retroscope frequency explorations engineered with phosphor bloom and scanline oscillations.',
    groups: [
      {
        title: 'Cosmic & Organic',
        pieces: [
          { name: 'Galaxy', slug: 'galaxy', tag: 'CRT Shader' },
          { name: 'Ocean', slug: 'ocean', tag: 'CRT Shader' },
          { name: 'Ocean 2', slug: 'ocean-2', tag: 'CRT Shader' },
          { name: 'Slime', slug: 'slime', tag: 'CRT Shader' },
          { name: 'Polyp', slug: 'polyp', tag: 'CRT Shader' },
          { name: 'Butterfly', slug: 'butterfly', tag: 'CRT Shader' },
          { name: 'Swarm', slug: 'swarm', tag: 'CRT Shader' },
          { name: 'Unicorn', slug: 'unicorn', tag: 'CRT Shader' },
        ],
      },
      {
        title: 'Geometry & Mathematics',
        pieces: [
          { name: '24-Cell', slug: '24-cell', tag: '4D Polytope' },
          { name: 'Hypersphere', slug: 'hypersphere', tag: '4D Geometry' },
          { name: 'Torus Knot', slug: 'torus-knot', tag: 'Topology' },
          { name: 'Icosahedron', slug: 'icosahedron', tag: 'Polyhedron' },
          { name: 'Broken Solid', slug: 'broken-solid', tag: 'Geometry' },
          { name: 'GLSL Grid', slug: 'glsl-grid', tag: 'Shader Grid' },
          { name: 'Node', slug: 'node', tag: 'Network' },
          { name: 'Constraints', slug: 'constraints', tag: 'Kinematics' },
        ],
      },
      {
        title: 'Light & Dreamscapes',
        pieces: [
          { name: 'Oneiric 1', slug: 'oneiric-1', tag: 'Dreamscape' },
          { name: 'Oneiric 2', slug: 'oneiric-2', tag: 'Dreamscape' },
          { name: 'Liquid Crystal', slug: 'liquid-crystal', tag: 'Optics' },
          { name: 'Silky', slug: 'silky', tag: 'Particles' },
          { name: 'Luma', slug: 'luma', tag: 'Luminance' },
          { name: 'Psycho Killer', slug: 'psycho-killer', tag: 'Experimental' },
        ],
      },
    ],
  },
  {
    number: '02',
    title: 'VantaJS Shaders',
    slug: 'vantajs',
    description:
      'Interactive procedural GPU background shaders and reactive dynamic atmospheres tailored from VantaJS with customised algorithmic parameters.',
    metaDescription:
      'Interactive procedural GPU background shaders and reactive dynamic atmospheres with real-time WebGL canvas controls.',
    groups: [
      {
        title: 'Atmosphere & Fluids',
        pieces: [
          { name: 'Clouds', slug: 'clouds', tag: 'Shader' },
          { name: 'Waves', slug: 'waves', tag: 'Shader' },
          { name: 'Cells', slug: 'cells', tag: 'Cellular' },
          { name: 'Halo', slug: 'halo', tag: 'Volumetric' },
        ],
      },
      {
        title: 'Geometry & Networks',
        pieces: [
          { name: 'Rings', slug: 'rings', tag: '3D Geometry' },
          { name: 'Globe', slug: 'globe', tag: 'Spatial' },
          { name: 'Net', slug: 'net', tag: 'Graph' },
          { name: 'Dots', slug: 'dots', tag: 'Field' },
          { name: 'Topology', slug: 'topology', tag: 'Flow Field' },
        ],
      },
      {
        title: 'Organic & Motion',
        pieces: [
          { name: 'Birds', slug: 'birds', tag: 'Flocking' },
          { name: 'Trunk', slug: 'trunk', tag: 'Procedural' },
        ],
      },
      {
        title: 'Notes & Documentation',
        pieces: [
          {
            name: 'About VantaJS', slug: 'about-vantajs', tag: 'Essay', article: true,
            summary: 'Notes on integrating and extending VantaJS GPU shaders.',
          },
        ],
      },
    ],
  },
  {
    number: '03',
    title: 'Cathedrals',
    slug: 'cathedrals',
    description:
      'Architectural WebGL procedural geometry shaders and intricate volumetric light fields engineered with real-time reactive kinematics and dynamic lattice folds.',
    metaDescription:
      'Architectural WebGL procedural geometry shaders and intricate volumetric light fields engineered with real-time reactive kinematics.',
    groups: [
      {
        pieces: [
          { name: 'Lattice', slug: 'lattice', tag: 'WebGL Shader' },
          { name: 'Lost', slug: 'lost', tag: 'WebGL Shader' },
          { name: 'Lucent', slug: 'lucent', tag: 'WebGL Shader' },
          { name: 'Lumen', slug: 'lumen', tag: 'WebGL Shader' },
          { name: 'Glass', slug: 'glass', tag: 'WebGL Shader' },
          { name: 'Disco', slug: 'disco', tag: 'WebGL Shader' },
          { name: 'Hyperion', slug: 'hyperion', tag: 'WebGL Shader' },
          { name: 'Latent', slug: 'latent', tag: 'WebGL Shader' },
        ],
      },
    ],
  },
  {
    number: '04',
    title: '3D Scenes',
    slug: '3d-scenes',
    description:
      'Interactive and procedural ThreeJS environments — physics-driven marine fauna, low-altitude canyon flight, deep-space structures, and mechanical cutaways.',
    metaDescription:
      'Interactive and procedural 3D WebGL scenes in ThreeJS including Pip the Pufferfish, Great White, Canyon Run, Borg Diamond, T-6 Jedi Shuttle, N-1 Starfighter, and Clawdia the Lobster.',
    groups: [
      {
        pieces: [
          {
            name: 'Pip', slug: 'pip', tag: 'ThreeJS / Scene',
            summary: 'Interactive pufferfish aquarium with puff physics and feeding.',
          },
          {
            name: 'Great White', slug: 'great-white', tag: 'ThreeJS / Scene',
            summary: 'Interactive great white shark kelp-forest scene with surface hunting.',
          },
          {
            name: 'Canyon Run', slug: 'canyon-run', tag: 'ThreeJS / Audio',
            summary: 'Swing-wing courier flying a procedural desert canyon circuit with a generative minimal-techno soundtrack.',
          },
          {
            name: 'Borg Diamond', slug: 'borg-diamond', tag: 'ThreeJS / Audio',
            summary: 'Audio-reactive 3D Borg Diamond unfolding and firing to a 172 BPM drum and bass score.',
          },
          {
            name: 'T-6 Jedi Shuttle', slug: 't-6-jedi-shuttle', tag: 'ThreeJS / Mechanical',
            summary: 'Rotating-wing shuttle landing sequence with internal ring-gear cutaway, cabin interior, and x-ray pass.',
          },
          {
            name: 'N-1 Starfighter', slug: 'n-1-starfighter', tag: 'ThreeJS / Mechanical',
            summary: 'Naboo N-1 starfighter flight showcase with spinning twin turbines and dynamic studio camera passes.',
          },
          {
            name: 'Clawdia', slug: 'clawdia', tag: 'ThreeJS / Scene',
            summary: 'Interactive coral-reef lobster with snappy claws, tetrapod walking gait, and sand feeding.',
          },
        ],
      },
    ],
  },
  {
    number: '05',
    title: 'Critter Models 02',
    slug: 'critter-models-02',
    description:
      'Procedural 3D fauna. Real-time interactive WebGL models engineered with algorithmic kinematics and dynamic camera orbit controls.',
    groups: [
      {
        title: 'Insects & Flyers',
        pieces: [
          { name: 'Locust', slug: 'locust', tag: 'ThreeJS' },
          { name: 'Butterfly', slug: 'butterfly', tag: 'ThreeJS' },
          { name: 'Cockroach', slug: 'cockroach', tag: 'ThreeJS' },
          { name: 'Brazilian Treehopper', slug: 'brazilian-treehopper', tag: 'ThreeJS' },
          { name: 'Bumblebee', slug: 'bumblebee', tag: 'ThreeJS' },
          { name: 'Wasp', slug: 'wasp', tag: 'ThreeJS' },
          { name: 'Giraffe Weevil', slug: 'giraffe-weevil', tag: 'ThreeJS' },
          { name: 'Trilobite Beetle', slug: 'trilobite-beetle', tag: 'ThreeJS' },
        ],
      },
      {
        title: 'Arachnids, Micro & Mythic',
        pieces: [
          { name: 'Spider', slug: 'spider', tag: 'ThreeJS' },
          { name: 'Scorpion', slug: 'scorpion', tag: 'ThreeJS' },
          { name: 'Tardigrade', slug: 'tardigrade', tag: 'Microscopic' },
          { name: 'Diatoms', slug: 'diatoms', tag: 'Microscopic' },
          { name: 'Hammerhead Worm', slug: 'hammerhead-worm', tag: 'ThreeJS' },
          { name: 'Dragon', slug: 'dragon', tag: 'Mythic' },
        ],
      },
    ],
  },
  {
    number: '06',
    title: 'Critter Models 01',
    slug: 'critter-models-01',
    description:
      'Real-time wireframe WebGL procedural 3D insect and arachnid studies built with articulated mesh geometry.',
    metaDescription:
      'Real-time wireframe WebGL procedural 3D model exploration of Critter Models 01.',
    groups: [
      {
        title: 'Wireframe Specimens',
        pieces: [
          { name: 'Wireframe Spider', slug: 'wireframe-spider', tag: 'Wireframe' },
          { name: 'Wireframe Fly', slug: 'wireframe-fly', tag: 'Wireframe' },
          { name: 'Wireframe Scorpion', slug: 'wireframe-scorpion', tag: 'Wireframe' },
          { name: 'Wireframe Mosquito', slug: 'wireframe-mosquito', tag: 'Wireframe' },
          { name: 'Wireframe Bee', slug: 'wireframe-bee', tag: 'Wireframe' },
          { name: 'Wireframe Butterfly', slug: 'wireframe-butterfly', tag: 'Wireframe' },
          { name: 'Wireframe Locust', slug: 'wireframe-locust', tag: 'Wireframe' },
        ],
      },
    ],
  },
  {
    number: '07',
    title: 'CSS: Insects',
    slug: 'css-insects',
    description:
      'Pure CSS insect animations engineered with layered gradients, transforms, and keyframes — zero JavaScript required.',
    metaDescription:
      'Pure CSS Insect Animations engineered without JavaScript.',
    groups: [
      {
        pieces: [
          { name: 'CSS Beetle', slug: 'css-beetle', tag: 'Pure CSS' },
          { name: 'CSS Ladybird', slug: 'css-ladybird', tag: 'Pure CSS' },
          { name: 'CSS Bluebottle', slug: 'css-bluebottle', tag: 'Pure CSS' },
          { name: 'CSS Dragonfly', slug: 'css-dragonfly', tag: 'Pure CSS' },
        ],
      },
    ],
  },
  {
    number: '08',
    title: 'Voronoi',
    slug: 'voronoi',
    cardPrefix: 'Study ',
    description:
      'Real-time procedural WebGL Voronoi gradient flow fields engineered with custom algorithmic shaders and interactive blending.',
    metaDescription:
      'Real-time procedural WebGL Voronoi gradient flow fields engineered with custom algorithmic shaders.',
    groups: [
      {
        pieces: [
          { name: '001', slug: '001', tag: 'Flow Field' },
          { name: '002', slug: '002', tag: 'Flow Field' },
          { name: '003', slug: '003', tag: 'Flow Field' },
          { name: '004', slug: '004', tag: 'Flow Field' },
          { name: '005', slug: '005', tag: 'Flow Field' },
        ],
      },
    ],
  },
  {
    number: '09',
    title: 'Terrain',
    slug: 'terrain',
    description:
      'Real-time procedural WebGL terrain generation, elevation noise fields, and continuous flyover camera studies.',
    metaDescription:
      'Real-time procedural WebGL Terrain generation and exploration.',
    groups: [
      {
        pieces: [
          { name: 'Simple Polygon', slug: 'simple-polygon', tag: 'Mesh' },
          { name: 'Simple Flyover', slug: 'simple-flyover', tag: 'Camera' },
          { name: 'Infinite Flyover 01', slug: 'infinite-flyover-01', tag: 'Streaming' },
          { name: 'Infinite Flyover 02', slug: 'infinite-flyover-02', tag: 'Streaming' },
          { name: 'Hexagonal Plane', slug: 'hexagonal-plane', tag: 'Hex Grid' },
          { name: 'Mountain Ridges', slug: 'mountain-ridges', tag: 'Noise' },
        ],
      },
    ],
  },
  {
    number: '10',
    title: 'Chromatophores',
    slug: 'chromatophores',
    cardPrefix: 'Study ',
    description:
      'Real-time interactive WebGL canvas particle accumulation systems and procedurally generated chromatophore expansion algorithms.',
    metaDescription:
      'Real-time interactive WebGL canvas particle accumulation system and procedurally generated chromatophore expansion algorithms.',
    groups: [
      {
        pieces: [
          { name: '01', slug: '01', tag: 'Particle Field' },
          { name: '02', slug: '02', tag: 'Particle Field' },
          { name: '03', slug: '03', tag: 'Particle Field' },
          { name: '04', slug: '04', tag: 'Particle Field' },
        ],
      },
    ],
  },
  {
    number: '11',
    title: 'Conformal Maps',
    slug: 'conformal-maps',
    description:
      'Interactive WebGL2 conformal mapping shaders projecting procedural botanical, geometric, woodcut, circadian, and Escher-inspired scenes onto infinite tilings of the complex plane.',
    metaDescription:
      'Interactive WebGL2 conformal mapping shaders projecting procedural scenes onto infinite tilings of the complex plane.',
    groups: [
      {
        pieces: [
          { name: 'Bloom', slug: 'bloom', tag: 'Floral Spiral' },
          { name: 'Cosmos', slug: 'cosmos', tag: 'Geometric Glyphs' },
          { name: 'Engraving', slug: 'engraving', tag: 'Hexagonal Lattice' },
          { name: 'Sunrise', slug: 'sunrise', tag: 'Circadian Mosaic' },
          { name: 'Turtles', slug: 'turtles', tag: 'Escher Tiling' },
        ],
      },
    ],
  },
];

export const findVisualCollection = (slug?: string) => visualCollections.find((collection) => collection.slug === slug);

function visualCard(slug: string): Piece {
  const collection = findVisualCollection(slug)!;
  const pieces = piecesIn(collection);
  return {
    name: collection.title,
    slug,
    contents: {
      count: `${pieces.length} items`,
      links: pieces.slice(0, 6).map((piece) => ({ name: piece.name, href: `/visuals/${slug}/${piece.slug}` })),
      more: Math.max(0, pieces.length - 6),
    },
  };
}

/** The collections on the home page. */
export const collections: Collection[] = [
  {
    number: '01',
    title: 'Games',
    slug: 'games',
    description:
      'Original browser arcade games, algorithmic puzzles, and 3D tabletop classics engineered with custom audio synthesis and real-time canvas & WebGL rendering.',
    metaDescription:
      'Original browser arcade games, algorithmic puzzles, and 3D tabletop classics including Chess, Carrom, Connect 4, Rockfall, Asteroid Field, and Apache Canyon.',
    groups: [
      {
        title: 'Arcade & Action',
        pieces: [
          {
            name: 'Rockfall', slug: 'rockfall', tag: 'Arcade / Puzzle',
            summary: 'BBC Micro Repton tribute with falling boulders, diamonds, and survey map.',
          },
          {
            name: 'Signal Lost', slug: 'signal-lost', tag: 'Action',
            summary: 'Deep-space atmospheric survival and signal recovery arcade game.',
          },
          {
            name: 'Apache Canyon', slug: 'apache-canyon', tag: 'Shooter',
            summary: 'Low-altitude canyon helicopter combat with procedural terrain.',
          },
          {
            name: 'Asteroid Field', slug: 'asteroid-field', tag: 'Arcade',
            summary: 'Vector-inspired space shooter with inertia physics and waves.',
          },
          {
            name: 'Molly Roger', slug: 'molly-roger', tag: 'Adventure',
            summary: 'Branching Victorian psychic adventure and interactive paper theatre set in London, 1845.',
          },
        ],
      },
      {
        title: 'Tabletop & Board',
        pieces: [
          {
            name: 'Chess', slug: 'chess', tag: '3D WebGL',
            summary: 'Interactive 3D chess with Stockfish-style AI, PGN/FEN import, and custom themes.',
          },
          {
            name: 'Carrom', slug: 'carrom', tag: '3D Physics',
            summary: 'Tabletop strike-and-pocket game against an AI computer opponent with real-time 3D physics.',
          },
          {
            name: 'Connect 4', slug: 'connect-4', tag: 'Strategy',
            summary: 'Classic four-in-a-row strategy game with instant browser play.',
          },
        ],
      },
      {
        title: 'Puzzle & Word',
        pieces: [
          {
            name: 'Speak & Math', slug: 'speak-and-math', tag: 'Speech / Audio',
            summary: '1980 Texas Instruments learning toy recreated with Web Speech & Audio APIs.',
          },
          {
            name: 'Anagrams', slug: 'anagrams', tag: 'Word Puzzle',
            summary: 'Timed letter-unscrambling word challenge.',
          },
        ],
      },
      {
        title: 'Notes & Documentation',
        pieces: [
          {
            name: 'About Rockfall', slug: 'about-rockfall', tag: 'Essay', article: true,
            summary: 'Design notes and embedded playable build of the Repton tribute.',
          },
          {
            name: 'About Speak & Math', slug: 'about-speak-and-math', tag: 'Essay', article: true,
            summary: 'Technical breakdown of the synthesised speech and VFD display recreation.',
          },
        ],
      },
    ],
  },
  {
    number: '02',
    title: 'Creative Instruments & Explorers',
    slug: 'creative-instruments-and-explorers',
    description:
      'Standalone creative instruments, literary archives, and geospatial map explorers.',
    metaDescription:
      'Standalone web instruments and explorers including Autonomedia, OwnZones, SH-101 synthesizer, Gutindex, Listen to Wikipedia, and OpenLayers.',
    groups: [
      {
        title: 'Audio & Literature',
        pieces: [
          {
            name: 'Autonomedia', slug: 'autonomedia', tag: 'Generative Audio',
            summary: 'Endless generative music synthesized and visualized live in the browser across Ambient, Jazz, Future Funk, Mallwave, and Splinter styles, with WAV & MP4 export.',
          },
          {
            name: 'OwnZones', slug: 'ownzones', tag: 'Audio Archive',
            summary: 'Ambient audio zones and spatial tile instrument.',
          },
          {
            name: 'SH-101', slug: 'sh-101', tag: 'Synthesizer',
            summary: 'Browser-based monophonic analog synthesizer inspired by the Roland SH-101.',
          },
          {
            name: 'Gutindex', slug: 'gutindex', tag: 'Library',
            summary: 'Fast searchable index and reader for Project Gutenberg texts.',
          },
          {
            name: 'Listen to Wikipedia', slug: 'listen-to-wikipedia', tag: 'Audio / Live Data',
            summary: 'Real-time Web Audio sonification and visualisation of live Wikipedia edits.',
          },
        ],
      },
      {
        title: 'Maps & Geospatial',
        pieces: [
          {
            name: 'OpenLayers', slug: 'openlayers', tag: 'Geospatial',
            summary: 'Dynamic cartography and interactive layered map viewer.',
          },
        ],
      },
    ],
  },
  {
    number: '03',
    title: 'Language, Signals & Text',
    slug: 'language-signals-and-text',
    description:
      'Interactive encoding trainers, constructed-language study suites, speech playgrounds, and aleatoric text machines.',
    metaDescription:
      'Language, signals, and text applications including Morse Code, Nimi Pona, Semaphore, Phonetic Alphabet, Cut Up Machine, Text Mixer, and Web Speech API.',
    groups: [
      {
        title: 'Signals & Encoding',
        pieces: [
          {
            name: 'Morse Code', slug: 'morse-code', tag: 'Trainer / Audio',
            summary: 'Interactive Morse code translator, telegraph key, and ear-training suite.',
          },
          {
            name: 'Semaphore', slug: 'semaphore', tag: 'Signals',
            summary: 'Flag semaphore encoder and visual signal animator.',
          },
          {
            name: 'Phonetic Alphabet', slug: 'phonetic-alphabet', tag: 'Reference',
            summary: 'NATO phonetic alphabet converter and spelling utility.',
          },
        ],
      },
      {
        title: 'Language, Voice & Text',
        pieces: [
          {
            name: 'Nimi Pona', slug: 'nimi-pona', tag: 'Language',
            summary: 'Toki Pona vocabulary trainer, dictionary, and sitelen pona study tool.',
          },
          {
            name: 'Cut Up Machine', slug: 'cut-up-machine', tag: 'Experimental',
            summary: 'Cut up, fold in, and rearrange text with chance operations, after Burroughs, Gysin, and Tzara.',
          },
          {
            name: 'Text Mixer', slug: 'text-mixer', tag: 'Text',
            summary: 'Rule-based text remixer with Markov chains, cut-up, fold-in, N+7, blackout, cento, lipograms, and shuffles.',
          },
          {
            name: 'Web Speech API', slug: 'web-speech-api', tag: 'Voice / Browser',
            summary: 'Browser speech synthesis and voice parameter playground.',
          },
        ],
      },
    ],
  },
  {
    number: '04',
    title: 'Developer & Web Utilities',
    slug: 'developer-and-web-utilities',
    description:
      'Syntax highlighters, URL and HTML parsers, domain diagnostics, Core Web Vitals, and brand asset lookups.',
    metaDescription:
      'Developer and web utilities including PrismJS, URL Extractor, Entity Escaper, Host IO, CrUX API, and Logo Dev.',
    groups: [
      {
        pieces: [
          {
            name: 'PrismJS', slug: 'prismjs', tag: 'Syntax',
            summary: 'Live code syntax highlighting tester and theme previewer.',
          },
          {
            name: 'URL Extractor', slug: 'url-extractor', tag: 'Crawler / SEO',
            summary: 'Fetch any web page and extract, classify, filter, and export every link, image, script, and stylesheet.',
          },
          {
            name: 'Entity Escaper', slug: 'entity-escaper', tag: 'HTML / Codecs',
            summary: 'Escape and unescape text for HTML, URLs, JavaScript, JSON, Base64, and XML with live preview.',
          },
          {
            name: 'Host IO', slug: 'host-io', tag: 'Network API',
            summary: 'Domain DNS, IP, and hosting metadata lookup.',
          },
          {
            name: 'CrUX API', slug: 'crux-api', tag: 'Performance',
            summary: 'Chrome User Experience Report Core Web Vitals explorer.',
          },
          {
            name: 'Logo Dev', slug: 'logo-dev', tag: 'Brand API',
            summary: 'Instant company logo and domain brand asset lookup.',
          },
        ],
      },
    ],
  },
  {
    number: '05',
    title: 'Generators & Data',
    slug: 'generators-and-data',
    description:
      'Deterministic avatar and genre generators alongside live financial, geographic, and daily API explorers.',
    metaDescription:
      'Generators and live data utilities including Robohash, Binary Jazz, Horoscope, Currency Freaks, and GEO DB.',
    groups: [
      {
        pieces: [
          {
            name: 'Robohash', slug: 'robohash', tag: 'Generator',
            summary: 'Deterministic robot, monster, and avatar generator from any string.',
          },
          {
            name: 'Binary Jazz', slug: 'binaryjazz', tag: 'Generator',
            summary: 'Procedural music genre and story prompt generator.',
          },
          {
            name: 'Horoscope', slug: 'horoscope', tag: 'Daily API',
            summary: 'Zodiac daily readings and astrological compatibility lookup.',
          },
          {
            name: 'Currency Freaks', slug: 'currency-freaks', tag: 'Finance API',
            summary: 'Live foreign exchange rates and currency conversion.',
          },
          {
            name: 'GEO DB', slug: 'geo-db', tag: 'Geography API',
            summary: 'Global cities, regions, and geographic coordinate search.',
          },
        ],
      },
    ],
  },
  {
    number: '06',
    title: 'Design Tools',
    slug: 'design-tools',
    description:
      'Algorithmic colour harmony generators, procedural CSS gradient designers, and generative design tools.',
    metaDescription:
      'Algorithmic colour harmony generators, procedural gradient designers, and generative design tools.',
    groups: [
      {
        pieces: [
          {
            name: 'CSS Gradient Lab', slug: 'css-gradient-lab', tag: 'Designer',
            summary: 'Interactive multi-stop CSS gradient studio with live code export.',
          },
          {
            name: 'Colour Palette', slug: 'colour-palette', tag: 'Harmony',
            summary: 'Procedural harmonic palette builder and contrast checker.',
          },
          {
            name: 'Chromatophores', slug: 'chromatophores', tag: 'Generative',
            summary: 'Interactive pixel-walk painting canvas with colour palettes, presets, timeline replay, and export.',
          },
          {
            name: 'Wiggle Studio', slug: 'wiggle-studio', tag: 'Animation',
            summary: 'Flipbook and pixel-art animation studio made with and for my 7-year-old daughter — draw, stamp stickers, wiggle pages, and export GIFs or videos.',
          },
        ],
      },
    ],
  },
  {
    number: '07',
    title: 'Music 26',
    slug: 'music-26',
    unit: 'releases',
    description:
      'Interactive reactive audio visualiser and full discography archive. Select any release to launch the visualiser or jump straight to a track.',
    metaDescription:
      'Interactive reactive audio visualizer and algorithmic sound synthesis across the Music 26 discography.',
    groups: [
      {
        title: `Releases (${MUSIC_ALBUMS.length})`,
        pieces: MUSIC_ALBUMS.map(({ name, slug, tracks }) => ({
          name,
          slug,
          contents: {
            count: `${tracks.length} ${tracks.length === 1 ? 'track' : 'tracks'}`,
            links: tracks.slice(0, 4).map((track) => ({ name: track.title, href: `/music-26/${slug}/${track.trackSlug}/` })),
            more: Math.max(0, tracks.length - 4),
          },
        })),
      },
    ],
  },
  {
    number: '08',
    title: '3D, Shaders & Visuals',
    slug: 'visuals',
    unit: 'series',
    description:
      'Real-time WebGL shaders, interactive 3D scenes, procedural fauna, CRT retroscopes, generative landscapes, and mathematical visualisations.',
    metaDescription:
      'Explore interactive 3D scenes, procedural 3D fauna, WebGL shaders, CRT retroscopes, VantaJS atmospheres, Cathedrals, Voronoi flow fields, terrain, chromatophores, and conformal maps.',
    groups: [
      { title: 'Procedural Shaders & Atmospheres', pieces: ['retroscopic', 'vantajs', 'cathedrals'].map(visualCard) },
      { title: '3D Scenes & Procedural Fauna', pieces: ['3d-scenes', 'critter-models-02', 'critter-models-01', 'css-insects'].map(visualCard) },
      { title: 'Generative Fields & Geometry', pieces: ['voronoi', 'terrain', 'chromatophores', 'conformal-maps'].map(visualCard) },
    ],
  },
];

export const findCollection = (slug?: string) => collections.find((collection) => collection.slug === slug);

/** Finds a piece by its address, such as "/games/chess" or "/visuals/retroscopic/ocean". */
export function findPiece(href: string) {
  const parts = href.split('/').filter(Boolean);
  const slug = parts.pop();
  const isInVisuals = parts.length === 2 && parts[0] === 'visuals';
  const collection = isInVisuals ? findVisualCollection(parts[1]) : findCollection(parts.join('/'));
  const piece = collection && piecesIn(collection).find((entry) => entry.slug === slug);
  return piece && { piece, collection };
}
