export const navigationData = {
  leftLinks: [
    { id: 'blog', label: 'Blog', url: '/blog', active: false },
    { id: 'notes', label: 'Notes', url: '/notes', active: true }
  ],
  themeOptions: {
    light: 'White / Pride',
    dark: 'Dark / Mode'
  },
  brand: {
    name: 'OBYS',
    url: '/'
  },
  contact: {
    label: 'CONTACT',
    url: '#'
  },
  archiveProjects: [
    { number: '01', title: 'ThreeJS: Critter Models 2026', slug: 'threejs-critters' },
    { number: '02', title: 'VantaJS Shaders', slug: 'vantajs' },
    { number: '03', title: 'Cathedrals', slug: 'cathedrals' },
    { number: '04', title: 'Binaural Protocol v2.0', slug: 'binaural-protocol' },
    { number: '05', title: 'Retroscopic', slug: 'retroscopic' },
    { number: '06', title: 'Games', slug: 'games' },
    { number: '07', title: 'Voronoi', slug: 'voronoi' },
    { number: '08', title: 'Obys Logo Concept / 2026' },
    { number: '09', title: 'Supersame / 2020' },
    { number: '10', title: 'Black STN® / 2023' },
    { number: '11', title: 'Berti Nago / 2023' },
    { number: '12', title: 'Museum / 2020' },
    { number: '13', title: 'The Flatiron Room / 2024' },
    { number: '14', title: 'Obys Identity / 2026' },
    { number: '15', title: 'Makhno Studio / 2020' },
    { number: '16', title: 'Modular / 2021' },
    { number: '17', title: 'Grids Custom Font / 2025' },
    { number: '18', title: 'Nord® Amrchairs / 2023' },
    { number: '19', title: 'Lean Logotype / 2024' },
    { number: '20', title: 'Modo Elite Models / 2023' },
    { number: '21', title: 'Bauhaus 100 / 2020' },
    { number: '22', title: 'Studio SC / 2022' },
    { number: '23', title: 'Ukraine Concept / 2022' },
    { number: '24', title: 'Design Education Series / 2023' },
    { number: '25', title: 'AV Spring Summer / 2019' },
    { number: '26', title: 'Grids Version 2 / 2021' },
    { number: '27', title: 'SSS Kazoku / 2022' },
    { number: '28', title: 'Awwwards CP / 2021' },
    { number: '29', title: 'Modo Elite Models / 2023' },
    { number: '30', title: 'AI Modernism of Kharkiv / 2023' },
    { number: '31', title: 'Grids Version 3 / 2021' },
    { number: '32', title: 'Spring Summer / 2020' }
  ],
  blogPosts: [
    { "number": "01", "title": "Building a 3D Chess Engine in React", "slug": "3d-chess" },
    { "number": "02", "title": "Binaural Protocol", "slug": "binaural-protocol" },
    { "number": "03", "title": "ThreeJS: Bird Wireframe", "slug": "bird-wireframe" },
    { "number": "04", "title": "Simulating Higher Dimensions: The Calabi-Yau Manifold", "slug": "calabi-yau" },
    { "number": "05", "title": "Creating Carrom in the Browser", "slug": "carrom" },
    { "number": "06", "title": "Architectural Breakdown", "slug": "circular-terrain" },
    { "number": "07", "title": "Conformal Map 4: The Droste Effect in WebGL", "slug": "conformal-map" },
    { "number": "08", "title": "Live Demonstration", "slug": "css-doodle" },
    { "number": "09", "title": "Designing an Animated Fly in Pure CSS", "slug": "css-fly" },
    { "number": "10", "title": "Domination: Text Animation", "slug": "domination" },
    { "number": "11", "title": "Experimental Poetic Methods", "slug": "experimental-poetic-methods" },
    { "number": "12", "title": "Mapping the Poincaré Disk: Hyperbolic Tiling", "slug": "hyperbolic-tiling" },
    { "number": "13", "title": "Projecting a Hypersphere in the Browser", "slug": "hypersphere" },
    { "number": "14", "title": "A Music Spectrum Analyser: Iwà Oru Eléṣè (Night Life Sinner)", "slug": "iwa-oru-elese" },
    { "number": "15", "title": "Model I: The Dragonfly", "slug": "mesh-insects" },
    { "number": "16", "title": "Translating and Playing Morse Code in the Browser", "slug": "morse-code" },
    { "number": "17", "title": "Nazar Boncuğu", "slug": "nazar-boncugu" },
    { "number": "18", "title": "Oh La La! Flashcards for Learning French", "slug": "ooh-la-la-french-flashcards" },
    { "number": "19", "title": "Architectural Breakdown", "slug": "red-sash" },
    { "number": "20", "title": "Rockfall", "slug": "rockfall" },
    { "number": "21", "title": "Silky: A Cursor-Following Particle Grid", "slug": "silky" },
    { "number": "22", "title": "Speak & Math", "slug": "speak-and-math" },
    { "number": "23", "title": "Making a Swarm in ThreeJS", "slug": "swarm" },
    { "number": "24", "title": "ThreeJS Net", "slug": "threejs-net" },
    { "number": "25", "title": "ThreeJS: Torus Knot", "slug": "torus-knot" }
  ]
};

export const submenuData = [
  {
    title: 'Critters',
    slug: 'threejs-critters',
    items: [
      { name: 'Locust', slug: 'locust' },
      { name: 'Butterfly', slug: 'butterfly' },
      { name: 'Cockroach', slug: 'cockroach' },
      { name: 'Spider', slug: 'spider' },
      { name: 'Scorpion', slug: 'scorpion' },
      { name: 'Dragon', slug: 'dragon' },
      { name: 'Treehopper', slug: 'treehopper' },
      { name: 'Tardigrade', slug: 'tardigrade' },
      { name: 'Diatoms', slug: 'diatoms' }
    ]
  },
  {
    title: 'VantaJS',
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
      { name: 'Topology', slug: 'topology' }
    ]
  },
  {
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
    title: 'Binaural',
    slug: 'binaural-protocol',
    items: [
      { name: 'Protocol App', slug: 'app' }
    ]
  },
  {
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
    title: 'Games',
    slug: 'games',
    items: [
      { name: 'Rockfall', slug: 'rockfall' },
      { name: 'Speak & Math', slug: 'speak-and-math' },
      { name: 'Space Invaders', slug: 'space-invaders' },
      { name: 'Apache', slug: 'apache' },
      { name: 'Asteroids', slug: 'asteroids' },
      { name: 'Molly Roger', slug: 'molly-roger' }
    ]
  },
  {
    title: 'Voronoi',
    slug: 'voronoi',
    items: [
      { name: '001', slug: '001' },
      { name: '002', slug: '002' },
      { name: '003', slug: '003' },
      { name: '004', slug: '004' },
      { name: '005', slug: '005' }
    ]
  }
];
