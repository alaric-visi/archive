import { MUSIC_ALBUMS } from './musicPlaylist';

export const navigationData = {
  leftLinks: [
    { id: 'notes', label: 'Notes', url: '/', active: true }
  ],
  themeOptions: {
    light: 'Light / Mode',
    dark: 'Dark / Mode'
  },
  brand: {
    name: "ARCHIVE",
    url: '/'
  },
  contact: {
    label: 'CONTACT',
    url: '#'
  },
  archiveProjects: [
    { number: '01', title: 'Games', slug: 'games' },
    { number: '02', title: 'Creative Instruments & Explorers', slug: 'creative-instruments-and-explorers' },
    { number: '03', title: 'Language, Signals & Text', slug: 'language-signals-and-text' },
    { number: '04', title: 'Developer & Web Utilities', slug: 'developer-and-web-utilities' },
    { number: '05', title: 'Generators & Data', slug: 'generators-and-data' },
    { number: '06', title: 'Design Tools', slug: 'design-tools' },
    { number: '07', title: 'Music 26', slug: 'music-26' },
    { number: '08', title: '3D, Shaders & Visuals', slug: 'visuals' }
  ],
  blogPosts: [
    { "number": "01", "title": "Building a 3D Chess Engine in React", "slug": "3d-chess" },
    { "number": "03", "title": "ThreeJS: Bird Wireframe", "slug": "bird-wireframe" },
    { "number": "04", "title": "Simulating Higher Dimensions: The Calabi-Yau Manifold", "slug": "calabi-yau" },
    { "number": "05", "title": "Creating Carrom in the Browser", "slug": "carrom" },
    { "number": "06", "title": "Architectural Breakdown", "slug": "circular-terrain" },
    { "number": "07", "title": "Conformal Maps 4: The Droste Effect in WebGL", "slug": "conformal-maps" },
    { "number": "08", "title": "Live Demonstration", "slug": "css-doodle" },
    { "number": "09", "title": "Designing an Animated Fly in Pure CSS", "slug": "css-fly" },
    { "number": "10", "title": "Domination: Text Animation", "slug": "domination" },
    { "number": "11", "title": "Experimental Poetic Methods", "slug": "experimental-poetic-methods" },
    { "number": "12", "title": "Mapping the Poincaré Disk: Hyperbolic Tiling", "slug": "hyperbolic-tiling" },
    { "number": "13", "title": "Projecting a Hypersphere in the Browser", "slug": "hypersphere" },
    { "number": "14", "title": "A Music Spectrum Analyser: Iwà Oru Eléṣè (Night Life Sinner)", "slug": "iwa-oru-elese" },
    { "number": "16", "title": "Translating and Playing Morse Code in the Browser", "slug": "morse-code" },
    { "number": "17", "title": "Nazar Boncuğu", "slug": "nazar-boncugu" },
    { "number": "18", "title": "Oh La La! Flashcards for Learning French", "slug": "ooh-la-la-french-flashcards" },
    { "number": "19", "title": "Architectural Breakdown", "slug": "red-sash" },
    { "number": "21", "title": "Silky: A Cursor-Following Particle Grid", "slug": "silky" },
    { "number": "23", "title": "Making a Swarm in ThreeJS", "slug": "swarm" },
    { "number": "24", "title": "ThreeJS Net", "slug": "threejs-net" },
    { "number": "25", "title": "ThreeJS: Torus Knot", "slug": "torus-knot" }
  ]
};

export const visualSubcollections = [
  {
    number: '01',
    title: 'Retroscopic',
    slug: 'retroscopic',
    items: [
      { name: 'Galaxy', slug: 'galaxy' },
      { name: 'Ocean', slug: 'ocean' },
      { name: 'Slime', slug: 'slime' },
      { name: '24-Cell', slug: '24-cell' },
      { name: 'Unicorn', slug: 'unicorn' },
      { name: 'Polyp', slug: 'polyp' },
      { name: 'Oneiric 1', slug: 'oneiric-1' },
      { name: 'Oneiric 2', slug: 'oneiric-2' },
      { name: 'Node', slug: 'node' },
      { name: 'Torus Knot', slug: 'torus-knot' },
      { name: 'GLSL Grid', slug: 'glsl-grid' },
      { name: 'Liquid Crystal', slug: 'liquid-crystal' },
      { name: 'Silky', slug: 'silky' },
      { name: 'Butterfly', slug: 'butterfly' },
      { name: 'Ocean 2', slug: 'ocean-2' },
      { name: 'Icosahedron', slug: 'icosahedron' },
      { name: 'Luma', slug: 'luma' },
      { name: 'Swarm', slug: 'swarm' },
      { name: 'Broken Solid', slug: 'broken-solid' },
      { name: 'Hypersphere', slug: 'hypersphere' },
      { name: 'Constraints', slug: 'constraints' },
      { name: 'Psycho Killer', slug: 'psycho-killer' }
    ]
  },
  {
    number: '02',
    title: 'VantaJS Shaders',
    slug: 'vantajs',
    items: [
      { name: 'Clouds', slug: 'clouds' },
      { name: 'Waves', slug: 'waves' },
      { name: 'Cells', slug: 'cells' },
      { name: 'Rings', slug: 'rings' },
      { name: 'Halo', slug: 'halo' },
      { name: 'Globe', slug: 'globe' },
      { name: 'Net', slug: 'net' },
      { name: 'Dots', slug: 'dots' },
      { name: 'Birds', slug: 'birds' },
      { name: 'Trunk', slug: 'trunk' },
      { name: 'Topology', slug: 'topology' },
      { name: 'About VantaJS', slug: 'about-vantajs' }
    ]
  },
  {
    number: '03',
    title: 'Cathedrals',
    slug: 'cathedrals',
    items: [
      { name: 'Lattice', slug: 'lattice' },
      { name: 'Lost', slug: 'lost' },
      { name: 'Lucent', slug: 'lucent' },
      { name: 'Lumen', slug: 'lumen' },
      { name: 'Glass', slug: 'glass' },
      { name: 'Disco', slug: 'disco' },
      { name: 'Hyperion', slug: 'hyperion' },
      { name: 'Latent', slug: 'latent' }
    ]
  },
  {
    number: '04',
    title: '3D Scenes',
    slug: '3d-scenes',
    items: [
      { name: 'Pip', slug: 'pip' },
      { name: 'Great White', slug: 'great-white' },
      { name: 'Canyon Run', slug: 'canyon-run' },
      { name: 'Borg Diamond', slug: 'borg-diamond' },
      { name: 'T-6 Jedi Shuttle', slug: 't-6-jedi-shuttle' },
      { name: 'N-1 Starfighter', slug: 'n-1-starfighter' },
      { name: 'Clawdia', slug: 'clawdia' }
    ]
  },
  {
    number: '05',
    title: 'Critter Models 02',
    slug: 'critter-models-02',
    items: [
      { name: 'Locust', slug: 'locust' },
      { name: 'Butterfly', slug: 'butterfly' },
      { name: 'Cockroach', slug: 'cockroach' },
      { name: 'Spider', slug: 'spider' },
      { name: 'Scorpion', slug: 'scorpion' },
      { name: 'Dragon', slug: 'dragon' },
      { name: 'Brazilian Treehopper', slug: 'brazilian-treehopper' },
      { name: 'Tardigrade', slug: 'tardigrade' },
      { name: 'Diatoms', slug: 'diatoms' },
      { name: 'Bumblebee', slug: 'bumblebee' },
      { name: 'Wasp', slug: 'wasp' },
      { name: 'Hammerhead Worm', slug: 'hammerhead-worm' },
      { name: 'Giraffe Weevil', slug: 'giraffe-weevil' },
      { name: 'Trilobite Beetle', slug: 'trilobite-beetle' }
    ]
  },
  {
    number: '06',
    title: 'Critter Models 01',
    slug: 'critter-models-01',
    items: [
      { name: 'Wireframe Spider', slug: 'wireframe-spider' },
      { name: 'Wireframe Fly', slug: 'wireframe-fly' },
      { name: 'Wireframe Scorpion', slug: 'wireframe-scorpion' },
      { name: 'Wireframe Mosquito', slug: 'wireframe-mosquito' },
      { name: 'Wireframe Bee', slug: 'wireframe-bee' },
      { name: 'Wireframe Butterfly', slug: 'wireframe-butterfly' },
      { name: 'Wireframe Locust', slug: 'wireframe-locust' }
    ]
  },
  {
    number: '07',
    title: 'CSS: Insects',
    slug: 'css-insects',
    items: [
      { name: 'CSS Beetle', slug: 'css-beetle' },
      { name: 'CSS Ladybird', slug: 'css-ladybird' },
      { name: 'CSS Bluebottle', slug: 'css-bluebottle' },
      { name: 'CSS Dragonfly', slug: 'css-dragonfly' }
    ]
  },
  {
    number: '08',
    title: 'Voronoi',
    slug: 'voronoi',
    items: [
      { name: '001', slug: '001' },
      { name: '002', slug: '002' },
      { name: '003', slug: '003' },
      { name: '004', slug: '004' },
      { name: '005', slug: '005' }
    ]
  },
  {
    number: '09',
    title: 'Terrain',
    slug: 'terrain',
    items: [
      { name: 'Simple Polygon', slug: 'simple-polygon' },
      { name: 'Simple Flyover', slug: 'simple-flyover' },
      { name: 'Infinite Flyover 01', slug: 'infinite-flyover-01' },
      { name: 'Infinite Flyover 02', slug: 'infinite-flyover-02' },
      { name: 'Hexagonal Plane', slug: 'hexagonal-plane' },
      { name: 'Mountain Ridges', slug: 'mountain-ridges' }
    ]
  },
  {
    number: '10',
    title: 'Chromatophores',
    slug: 'chromatophores',
    items: [
      { name: '01', slug: '01' },
      { name: '02', slug: '02' },
      { name: '03', slug: '03' },
      { name: '04', slug: '04' }
    ]
  },
  {
    number: '11',
    title: 'Conformal Maps',
    slug: 'conformal-maps',
    items: [
      { name: 'Bloom', slug: 'bloom' },
      { name: 'Cosmos', slug: 'cosmos' },
      { name: 'Engraving', slug: 'engraving' },
      { name: 'Sunrise', slug: 'sunrise' },
      { name: 'Turtles', slug: 'turtles' }
    ]
  }
];

export const submenuData = [
  {
    title: 'Games',
    slug: 'games',
    items: [
      { name: 'Rockfall', slug: 'rockfall' },
      { name: 'Speak & Math', slug: 'speak-and-math' },
      { name: 'Signal Lost', slug: 'signal-lost' },
      { name: 'Apache Canyon', slug: 'apache-canyon' },
      { name: 'Asteroid Field', slug: 'asteroid-field' },
      { name: 'Molly Roger', slug: 'molly-roger' },
      { name: 'Anagrams', slug: 'anagrams' },
      { name: 'Chess', slug: 'chess' },
      { name: 'Carrom', slug: 'carrom' },
      { name: 'Connect 4', slug: 'connect-4' }
    ]
  },
  {
    title: 'Creative Instruments & Explorers',
    slug: 'creative-instruments-and-explorers',
    coverImage: '/assets/ui/apps-2026.png',
    items: [
      { name: 'Autonomedia', slug: 'autonomedia' },
      { name: 'OwnZones', slug: 'ownzones' },
      { name: 'SH-101', slug: 'sh-101' },
      { name: 'Gutindex', slug: 'gutindex' },
      { name: 'Listen to Wikipedia', slug: 'listen-to-wikipedia' },
      { name: 'OpenLayers', slug: 'openlayers' }
    ]
  },
  {
    title: 'Language, Signals & Text',
    slug: 'language-signals-and-text',
    items: [
      { name: 'Morse Code', slug: 'morse-code' },
      { name: 'Nimi Pona', slug: 'nimi-pona' },
      { name: 'Semaphore', slug: 'semaphore' },
      { name: 'Phonetic Alphabet', slug: 'phonetic-alphabet' },
      { name: 'Cut Up Machine', slug: 'cut-up-machine' },
      { name: 'Text Mixer', slug: 'text-mixer' },
      { name: 'Web Speech API', slug: 'web-speech-api' }
    ]
  },
  {
    title: 'Developer & Web Utilities',
    slug: 'developer-and-web-utilities',
    items: [
      { name: 'PrismJS', slug: 'prismjs' },
      { name: 'URL Extractor', slug: 'url-extractor' },
      { name: 'Entity Escaper', slug: 'entity-escaper' },
      { name: 'Host IO', slug: 'host-io' },
      { name: 'CrUX API', slug: 'crux-api' },
      { name: 'Logo Dev', slug: 'logo-dev' }
    ]
  },
  {
    title: 'Generators & Data',
    slug: 'generators-and-data',
    items: [
      { name: 'Robohash', slug: 'robohash' },
      { name: 'Binary Jazz', slug: 'binaryjazz' },
      { name: 'Horoscope', slug: 'horoscope' },
      { name: 'Currency Freaks', slug: 'currency-freaks' },
      { name: 'GEO DB', slug: 'geo-db' }
    ]
  },
  {
    title: 'Design Tools',
    slug: 'design-tools',
    items: [
      { name: 'CSS Gradient Lab', slug: 'css-gradient-lab' },
      { name: 'Colour Palette', slug: 'colour-palette' },
      { name: 'Chromatophores', slug: 'chromatophores' },
      { name: 'Wiggle Studio', slug: 'wiggle-studio' }
    ]
  },
  {
    title: 'Music 26',
    slug: 'music-26',
    items: MUSIC_ALBUMS.map((album) => ({ name: album.name, slug: album.slug }))
  },
  {
    title: '3D, Shaders & Visuals',
    slug: 'visuals',
    items: visualSubcollections.map((c) => ({ name: c.title, slug: c.slug }))
  }
];
