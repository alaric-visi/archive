import { MUSIC_ALBUMS } from './musicPlaylist';

export interface CategoryCardChip {
  label: string;
  href: string;
}

export interface CategoryCardItem {
  name: string;
  href: string;
  tag?: string;
  summary?: string;
  countLabel?: string;
  chips?: CategoryCardChip[];
  extraCount?: number;
}

export interface CategoryGroup {
  title?: string;
  items: CategoryCardItem[];
}

export interface CategoryIndexConfig {
  heading: string;
  description: string;
  metaDescription: string;
  groups: CategoryGroup[];
}

export function getCategoryIndexConfig(slug: string): CategoryIndexConfig | null {
  switch (slug) {
    case 'games':
      return {
        heading: 'GAMES',
        description:
          'Original browser arcade games, algorithmic puzzles, and 3D tabletop classics engineered with custom audio synthesis and real-time canvas & WebGL rendering.',
        metaDescription:
          'Original browser arcade games, algorithmic puzzles, and 3D tabletop classics including Chess, Carrom, Connect 4, Rockfall, Asteroid Field, and Apache Canyon.',
        groups: [
          {
            title: 'Arcade & Action',
            items: [
              {
                name: 'Rockfall',
                href: '/games/rockfall',
                tag: 'Arcade / Puzzle',
                summary: 'BBC Micro Repton tribute with falling boulders, diamonds, and survey map.',
              },
              {
                name: 'Signal Lost',
                href: '/games/signal-lost',
                tag: 'Action',
                summary: 'Deep-space atmospheric survival and signal recovery arcade game.',
              },
              {
                name: 'Apache Canyon',
                href: '/games/apache-canyon',
                tag: 'Shooter',
                summary: 'Low-altitude canyon helicopter combat with procedural terrain.',
              },
              {
                name: 'Asteroid Field',
                href: '/games/asteroid-field',
                tag: 'Arcade',
                summary: 'Vector-inspired space shooter with inertia physics and waves.',
              },
              {
                name: 'Molly Roger',
                href: '/games/molly-roger',
                tag: 'Adventure',
                summary: 'High-seas naval action and cannon combat.',
              },
            ],
          },
          {
            title: 'Tabletop & Board',
            items: [
              {
                name: 'Chess',
                href: '/games/chess',
                tag: '3D WebGL',
                summary: 'Interactive 3D chess with Stockfish-style AI, PGN/FEN import, and custom themes.',
              },
              {
                name: 'Carrom',
                href: '/games/carrom',
                tag: '3D Physics',
                summary: 'Two-player tabletop strike-and-pocket game with real-time 3D physics.',
              },
              {
                name: 'Connect 4',
                href: '/games/connect-4',
                tag: 'Strategy',
                summary: 'Classic four-in-a-row strategy game with instant browser play.',
              },
            ],
          },
          {
            title: 'Puzzle & Word',
            items: [
              {
                name: 'Speak & Math',
                href: '/games/speak-and-math',
                tag: 'Speech / Audio',
                summary: '1980 Texas Instruments learning toy recreated with Web Speech & Audio APIs.',
              },
              {
                name: 'Anagrams',
                href: '/games/anagrams',
                tag: 'Word Puzzle',
                summary: 'Timed letter-unscrambling word challenge.',
              },
            ],
          },
          {
            title: 'Notes & Documentation',
            items: [
              {
                name: 'About Rockfall',
                href: '/games/about-rockfall',
                tag: 'Essay',
                summary: 'Design notes and embedded playable build of the Repton tribute.',
              },
              {
                name: 'About Speak & Math',
                href: '/games/about-speak-and-math',
                tag: 'Essay',
                summary: 'Technical breakdown of the synthesised speech and VFD display recreation.',
              },
            ],
          },
        ],
      };

    case 'app-bundle-01':
      return {
        heading: 'APP BUNDLE 01',
        description:
          'Interactive web utilities, encoding trainers, text transformation machines, and live API explorers.',
        metaDescription:
          'Interactive tools and utilities including Morse Code, Nimi Pona, Semaphore, PrismJS, Cut Up Machine, and API explorers.',
        groups: [
          {
            title: 'Language, Signals & Text',
            items: [
              {
                name: 'Morse Code',
                href: '/app-bundle-01/morse-code',
                tag: 'Trainer / Audio',
                summary: 'Interactive Morse code translator, telegraph key, and ear-training suite.',
              },
              {
                name: 'Nimi Pona',
                href: '/app-bundle-01/nimi-pona',
                tag: 'Language',
                summary: 'Toki Pona vocabulary trainer, dictionary, and sitelen pona study tool.',
              },
              {
                name: 'Semaphore',
                href: '/app-bundle-01/semaphore',
                tag: 'Signals',
                summary: 'Flag semaphore encoder and visual signal animator.',
              },
              {
                name: 'Phonetic Alphabet',
                href: '/app-bundle-01/phonetic-alphabet',
                tag: 'Reference',
                summary: 'NATO phonetic alphabet converter and spelling utility.',
              },
              {
                name: 'Cut Up Machine',
                href: '/app-bundle-01/cut-up-machine',
                tag: 'Experimental',
                summary: 'Burroughs-inspired aleatoric text slicer and recombinator.',
              },
              {
                name: 'Text Mixer',
                href: '/app-bundle-01/text-mixer',
                tag: 'Text',
                summary: 'Multi-source prose and poetry permutation utility.',
              },
              {
                name: 'Web Speech API',
                href: '/app-bundle-01/web-speech-api',
                tag: 'Voice / Browser',
                summary: 'Browser speech synthesis and voice parameter playground.',
              },
            ],
          },
          {
            title: 'Developer & Web Utilities',
            items: [
              {
                name: 'PrismJS',
                href: '/app-bundle-01/prismjs',
                tag: 'Syntax',
                summary: 'Live code syntax highlighting tester and theme previewer.',
              },
              {
                name: 'URL Extractor',
                href: '/app-bundle-01/url-extractor',
                tag: 'Parser',
                summary: 'Extract, deduplicate, and inspect URLs from arbitrary text.',
              },
              {
                name: 'Entity Escaper',
                href: '/app-bundle-01/html-entity-escaper',
                tag: 'HTML',
                summary: 'Encode and decode HTML entities cleanly.',
              },
              {
                name: 'Host IO',
                href: '/app-bundle-01/host-io',
                tag: 'Network API',
                summary: 'Domain DNS, IP, and hosting metadata lookup.',
              },
              {
                name: 'CrUX API',
                href: '/app-bundle-01/crux-api',
                tag: 'Performance',
                summary: 'Chrome User Experience Report Core Web Vitals explorer.',
              },
              {
                name: 'Logo Dev',
                href: '/app-bundle-01/logo-dev',
                tag: 'Brand API',
                summary: 'Instant company logo and domain brand asset lookup.',
              },
            ],
          },
          {
            title: 'Generators & Data',
            items: [
              {
                name: 'Robohash',
                href: '/app-bundle-01/robohash',
                tag: 'Generator',
                summary: 'Deterministic robot, monster, and avatar generator from any string.',
              },
              {
                name: 'Binary Jazz',
                href: '/app-bundle-01/binaryjazz',
                tag: 'Generator',
                summary: 'Procedural music genre and story prompt generator.',
              },
              {
                name: 'Horoscope',
                href: '/app-bundle-01/horoscope',
                tag: 'Daily API',
                summary: 'Zodiac daily readings and astrological compatibility lookup.',
              },
              {
                name: 'Currency Freaks',
                href: '/app-bundle-01/currency-freaks',
                tag: 'Finance API',
                summary: 'Live foreign exchange rates and currency conversion.',
              },
              {
                name: 'GEO DB',
                href: '/app-bundle-01/geo-db',
                tag: 'Geography API',
                summary: 'Global cities, regions, and geographic coordinate search.',
              },
            ],
          },
        ],
      };

    case 'app-bundle-02':
      return {
        heading: 'APP BUNDLE 02',
        description:
          'Standalone creative instruments, literary archives, geospatial maps, and interactive spatial experiments.',
        metaDescription:
          'Curated web applications including OwnZones, Gutindex, OpenLayers, SH-101 synthesizer, Pip, and Great White.',
        groups: [
          {
            title: 'Audio & Literature',
            items: [
              {
                name: 'OwnZones',
                href: '/app-bundle-02/ownzones',
                tag: 'Audio Archive',
                summary: 'Ambient audio zones and spatial track explorer.',
              },
              {
                name: 'SH-101',
                href: '/app-bundle-02/sh-101',
                tag: 'Synthesizer',
                summary: 'Browser-based monophonic analog synthesizer inspired by the Roland SH-101.',
              },
              {
                name: 'Gutindex',
                href: '/app-bundle-02/gutindex',
                tag: 'Library',
                summary: 'Fast searchable index and reader for Project Gutenberg texts.',
              },
            ],
          },
          {
            title: 'Maps & Interactive',
            items: [
              {
                name: 'OpenLayers',
                href: '/app-bundle-02/openlayers',
                tag: 'Geospatial',
                summary: 'Dynamic cartography and interactive layered map viewer.',
              },
              {
                name: 'Pip',
                href: '/app-bundle-02/pip',
                tag: 'Interactive',
                summary: 'Experimental interactive utility and viewport study.',
              },
              {
                name: 'Great White',
                href: '/app-bundle-02/great-white',
                tag: '3D / Visual',
                summary: 'Interactive visual study and oceanic specimen showcase.',
              },
            ],
          },
        ],
      };

    case 'colour-theory':
      return {
        heading: 'COLOUR THEORY',
        description:
          'Algorithmic colour harmony generators, procedural CSS gradient designers, and semantic palette tools.',
        metaDescription:
          'Algorithmic colour harmony generators, procedural gradient designers, and semantic CSS palette architectures.',
        groups: [
          {
            items: [
              {
                name: 'ColorMind',
                href: '/colour-theory/colormind',
                tag: 'AI Palette',
                summary: 'Deep-learning colour scheme generator with lockable swatches.',
              },
              {
                name: 'CSS Gradient Lab',
                href: '/colour-theory/css-gradient-lab',
                tag: 'Designer',
                summary: 'Interactive multi-stop CSS gradient studio with live code export.',
              },
              {
                name: 'Colour Palette',
                href: '/colour-theory/colour-palette',
                tag: 'Harmony',
                summary: 'Procedural harmonic palette builder and contrast checker.',
              },
              {
                name: 'Color API',
                href: '/colour-theory/color-api',
                tag: 'Explorer',
                summary: 'Colour space conversions, naming, and scheme exploration.',
              },
            ],
          },
        ],
      };

    case 'music-26':
      return {
        heading: 'MUSIC 26',
        description:
          'Interactive reactive audio visualiser and full discography archive. Select any release to launch the visualiser or jump straight to a track.',
        metaDescription:
          'Interactive reactive audio visualizer and algorithmic sound synthesis across the Music 26 discography.',
        groups: [
          {
            title: `Releases (${MUSIC_ALBUMS.length})`,
            items: MUSIC_ALBUMS.map((album) => {
              const previewTracks = album.tracks.slice(0, 4);
              return {
                name: album.name,
                href: `/music-26/${album.slug}`,
                countLabel: `${album.tracks.length} ${album.tracks.length === 1 ? 'track' : 'tracks'}`,
                chips: previewTracks.map((t) => ({
                  label: t.title,
                  href: `/music-26/${album.slug}/${t.trackSlug}/`,
                })),
                extraCount: Math.max(0, album.tracks.length - previewTracks.length),
              };
            }),
          },
        ],
      };

    case 'retroscopic':
      return {
        heading: 'RETROSCOPIC',
        description:
          'Real-time procedural CRT analog visualisation shaders and retroscope frequency explorations with phosphor bloom, scanline oscillation, and live GLSL editing.',
        metaDescription:
          'Real-time procedural CRT analog visualization shaders and retroscope frequency explorations engineered with phosphor bloom and scanline oscillations.',
        groups: [
          {
            title: 'Cosmic & Organic',
            items: [
              { name: 'Galaxy', href: '/retroscopic/galaxy', tag: 'CRT Shader' },
              { name: 'Ocean', href: '/retroscopic/ocean', tag: 'CRT Shader' },
              { name: 'Ocean 2', href: '/retroscopic/ocean-2', tag: 'CRT Shader' },
              { name: 'Slime', href: '/retroscopic/slime', tag: 'CRT Shader' },
              { name: 'Polyp', href: '/retroscopic/polyp', tag: 'CRT Shader' },
              { name: 'Butterfly', href: '/retroscopic/butterfly', tag: 'CRT Shader' },
              { name: 'Swarm', href: '/retroscopic/swarm', tag: 'CRT Shader' },
              { name: 'Unicorn', href: '/retroscopic/unicorn', tag: 'CRT Shader' },
            ],
          },
          {
            title: 'Geometry & Mathematics',
            items: [
              { name: '24-Cell', href: '/retroscopic/24-cell', tag: '4D Polytope' },
              { name: 'Hypersphere', href: '/retroscopic/hypersphere', tag: '4D Geometry' },
              { name: 'Torus Knot', href: '/retroscopic/torus-knot', tag: 'Topology' },
              { name: 'Icosahedron', href: '/retroscopic/icosahedron', tag: 'Polyhedron' },
              { name: 'Broken Solid', href: '/retroscopic/broken-solid', tag: 'Geometry' },
              { name: 'GLSL Grid', href: '/retroscopic/glsl-grid', tag: 'Shader Grid' },
              { name: 'Node', href: '/retroscopic/node', tag: 'Network' },
              { name: 'Constraints', href: '/retroscopic/constraints', tag: 'Kinematics' },
            ],
          },
          {
            title: 'Light & Dreamscapes',
            items: [
              { name: 'Oneiric 1', href: '/retroscopic/oneiric-1', tag: 'Dreamscape' },
              { name: 'Oneiric 2', href: '/retroscopic/oneiric-2', tag: 'Dreamscape' },
              { name: 'Liquid Crystal', href: '/retroscopic/liquid-crystal', tag: 'Optics' },
              { name: 'Silky', href: '/retroscopic/silky', tag: 'Particles' },
              { name: 'Luma', href: '/retroscopic/luma', tag: 'Luminance' },
              { name: 'Psycho Killer', href: '/retroscopic/psycho-killer', tag: 'Experimental' },
            ],
          },
        ],
      };

    case 'vantajs':
      return {
        heading: 'VANTAJS SHADERS',
        description:
          'Interactive procedural GPU background shaders and reactive dynamic atmospheres tailored from VantaJS with customised algorithmic parameters.',
        metaDescription:
          'Interactive procedural GPU background shaders and reactive dynamic atmospheres with real-time WebGL canvas controls.',
        groups: [
          {
            title: 'Atmosphere & Fluids',
            items: [
              { name: 'Clouds', href: '/vantajs/clouds', tag: 'Shader' },
              { name: 'Waves', href: '/vantajs/waves', tag: 'Shader' },
              { name: 'Cells', href: '/vantajs/cells', tag: 'Cellular' },
              { name: 'Halo', href: '/vantajs/halo', tag: 'Volumetric' },
            ],
          },
          {
            title: 'Geometry & Networks',
            items: [
              { name: 'Rings', href: '/vantajs/rings', tag: '3D Geometry' },
              { name: 'Globe', href: '/vantajs/globe', tag: 'Spatial' },
              { name: 'Net', href: '/vantajs/net', tag: 'Graph' },
              { name: 'Dots', href: '/vantajs/dots', tag: 'Field' },
              { name: 'Topology', href: '/vantajs/topology', tag: 'Flow Field' },
            ],
          },
          {
            title: 'Organic & Motion',
            items: [
              { name: 'Birds', href: '/vantajs/birds', tag: 'Flocking' },
              { name: 'Trunk', href: '/vantajs/trunk', tag: 'Procedural' },
            ],
          },
          {
            title: 'Notes & Documentation',
            items: [
              {
                name: 'About VantaJS',
                href: '/vantajs/about-vantajs',
                tag: 'Essay',
                summary: 'Notes on integrating and extending VantaJS GPU shaders.',
              },
            ],
          },
        ],
      };

    case 'cathedrals':
      return {
        heading: 'CATHEDRALS',
        description:
          'Architectural WebGL procedural geometry shaders and intricate volumetric light fields engineered with real-time reactive kinematics and dynamic lattice folds.',
        metaDescription:
          'Architectural WebGL procedural geometry shaders and intricate volumetric light fields engineered with real-time reactive kinematics.',
        groups: [
          {
            items: [
              { name: 'Lattice', href: '/cathedrals/lattice', tag: 'WebGL Shader' },
              { name: 'Lost', href: '/cathedrals/lost', tag: 'WebGL Shader' },
              { name: 'Lucent', href: '/cathedrals/lucent', tag: 'WebGL Shader' },
              { name: 'Lumen', href: '/cathedrals/lumen', tag: 'WebGL Shader' },
              { name: 'Glass', href: '/cathedrals/glass', tag: 'WebGL Shader' },
              { name: 'Disco', href: '/cathedrals/disco', tag: 'WebGL Shader' },
              { name: 'Hyperion', href: '/cathedrals/hyperion', tag: 'WebGL Shader' },
              { name: 'Latent', href: '/cathedrals/latent', tag: 'WebGL Shader' },
            ],
          },
        ],
      };

    case 'critter-models-02':
      return {
        heading: 'CRITTER MODELS 02',
        description:
          'Procedural 3D fauna. Real-time interactive WebGL models engineered with algorithmic kinematics and dynamic camera orbit controls.',
        metaDescription:
          'Procedural 3D fauna. Real-time interactive WebGL models engineered with algorithmic kinematics and dynamic camera orbit controls.',
        groups: [
          {
            title: 'Insects & Flyers',
            items: [
              { name: 'Locust', href: '/critter-models-02/locust', tag: 'ThreeJS' },
              { name: 'Butterfly', href: '/critter-models-02/butterfly', tag: 'ThreeJS' },
              { name: 'Cockroach', href: '/critter-models-02/cockroach', tag: 'ThreeJS' },
              { name: 'Brazilian Treehopper', href: '/critter-models-02/brazilian-treehopper', tag: 'ThreeJS' },
              { name: 'Bumblebee', href: '/critter-models-02/bumblebee', tag: 'ThreeJS' },
              { name: 'Wasp', href: '/critter-models-02/wasp', tag: 'ThreeJS' },
              { name: 'Giraffe Weevil', href: '/critter-models-02/giraffe-weevil', tag: 'ThreeJS' },
              { name: 'Trilobite Beetle', href: '/critter-models-02/trilobite-beetle', tag: 'ThreeJS' },
            ],
          },
          {
            title: 'Arachnids, Micro & Mythic',
            items: [
              { name: 'Spider', href: '/critter-models-02/spider', tag: 'ThreeJS' },
              { name: 'Scorpion', href: '/critter-models-02/scorpion', tag: 'ThreeJS' },
              { name: 'Tardigrade', href: '/critter-models-02/tardigrade', tag: 'Microscopic' },
              { name: 'Diatoms', href: '/critter-models-02/diatoms', tag: 'Microscopic' },
              { name: 'Hammerhead Worm', href: '/critter-models-02/hammerhead-worm', tag: 'ThreeJS' },
              { name: 'Dragon', href: '/critter-models-02/dragon', tag: 'Mythic' },
            ],
          },
        ],
      };

    case 'critter-models-01':
      return {
        heading: 'CRITTER MODELS 01',
        description:
          'Real-time wireframe WebGL procedural 3D insect and arachnid studies built with articulated mesh geometry.',
        metaDescription:
          'Real-time wireframe WebGL procedural 3D model exploration of Critter Models 01.',
        groups: [
          {
            title: 'Wireframe Specimens',
            items: [
              { name: 'Wireframe Spider', href: '/critter-models-01/wireframe-spider', tag: 'Wireframe' },
              { name: 'Wireframe Fly', href: '/critter-models-01/wireframe-fly', tag: 'Wireframe' },
              { name: 'Wireframe Scorpion', href: '/critter-models-01/wireframe-scorpion', tag: 'Wireframe' },
              { name: 'Wireframe Mosquito', href: '/critter-models-01/wireframe-mosquito', tag: 'Wireframe' },
              { name: 'Wireframe Bee', href: '/critter-models-01/wireframe-bee', tag: 'Wireframe' },
              { name: 'Wireframe Butterfly', href: '/critter-models-01/wireframe-butterfly', tag: 'Wireframe' },
              { name: 'Wireframe Locust', href: '/critter-models-01/wireframe-locust', tag: 'Wireframe' },
            ],
          },
          {
            title: 'Notes & Documentation',
            items: [
              {
                name: 'About Mesh Insects',
                href: '/critter-models-01/about-mesh-insects',
                tag: 'Essay',
                summary: 'Notes on constructing procedural wireframe insect anatomy in ThreeJS.',
              },
            ],
          },
        ],
      };

    case 'css-insects':
      return {
        heading: 'CSS: INSECTS',
        description:
          'Pure CSS insect animations engineered with layered gradients, transforms, and keyframes — zero JavaScript required.',
        metaDescription: 'Pure CSS Insect Animations engineered without JavaScript.',
        groups: [
          {
            items: [
              { name: 'CSS Beetle', href: '/css-insects/css-beetle', tag: 'Pure CSS' },
              { name: 'CSS Ladybird', href: '/css-insects/css-ladybird', tag: 'Pure CSS' },
              { name: 'CSS Bluebottle', href: '/css-insects/css-bluebottle', tag: 'Pure CSS' },
              { name: 'CSS Dragonfly', href: '/css-insects/css-dragonfly', tag: 'Pure CSS' },
            ],
          },
        ],
      };

    case 'voronoi':
      return {
        heading: 'VORONOI',
        description:
          'Real-time procedural WebGL Voronoi gradient flow fields engineered with custom algorithmic shaders and interactive blending.',
        metaDescription:
          'Real-time procedural WebGL Voronoi gradient flow fields engineered with custom algorithmic shaders.',
        groups: [
          {
            items: [
              { name: 'Study 001', href: '/voronoi/001', tag: 'Flow Field' },
              { name: 'Study 002', href: '/voronoi/002', tag: 'Flow Field' },
              { name: 'Study 003', href: '/voronoi/003', tag: 'Flow Field' },
              { name: 'Study 004', href: '/voronoi/004', tag: 'Flow Field' },
              { name: 'Study 005', href: '/voronoi/005', tag: 'Flow Field' },
            ],
          },
        ],
      };

    case 'terrain':
      return {
        heading: 'TERRAIN',
        description:
          'Real-time procedural WebGL terrain generation, elevation noise fields, and continuous flyover camera studies.',
        metaDescription: 'Real-time procedural WebGL Terrain generation and exploration.',
        groups: [
          {
            items: [
              { name: 'Simple Polygon', href: '/terrain/simple-polygon', tag: 'Mesh' },
              { name: 'Simple Flyover', href: '/terrain/simple-flyover', tag: 'Camera' },
              { name: 'Infinite Flyover 01', href: '/terrain/infinite-flyover-01', tag: 'Streaming' },
              { name: 'Infinite Flyover 02', href: '/terrain/infinite-flyover-02', tag: 'Streaming' },
              { name: 'Hexagonal Plane', href: '/terrain/hexagonal-plane', tag: 'Hex Grid' },
              { name: 'Mountain Ridges', href: '/terrain/mountain-ridges', tag: 'Noise' },
            ],
          },
        ],
      };

    case 'chromatophores':
      return {
        heading: 'CHROMATOPHORES',
        description:
          'Real-time interactive WebGL canvas particle accumulation systems and procedurally generated chromatophore expansion algorithms.',
        metaDescription:
          'Real-time interactive WebGL canvas particle accumulation system and procedurally generated chromatophore expansion algorithms.',
        groups: [
          {
            items: [
              { name: 'Study 01', href: '/chromatophores/01', tag: 'Particle Field' },
              { name: 'Study 02', href: '/chromatophores/02', tag: 'Particle Field' },
              { name: 'Study 03', href: '/chromatophores/03', tag: 'Particle Field' },
              { name: 'Study 04', href: '/chromatophores/04', tag: 'Particle Field' },
            ],
          },
        ],
      };

    case 'conformal-maps':
      return {
        heading: 'CONFORMAL MAPS',
        description:
          'Conformal mapping and recursive projection WebGL visualisations demonstrating complex logarithmic spirals and the Droste effect.',
        metaDescription: 'Conformal mapping and recursive projection WebGL visualisations.',
        groups: [
          {
            items: [
              { name: 'Map 01', href: '/conformal-maps/01', tag: 'Complex Plane' },
              { name: 'Map 02', href: '/conformal-maps/02', tag: 'Complex Plane' },
              { name: 'Map 03', href: '/conformal-maps/03', tag: 'Complex Plane' },
              { name: 'Map 04', href: '/conformal-maps/04', tag: 'Droste Effect' },
              { name: 'Map 05', href: '/conformal-maps/05', tag: 'Complex Plane' },
            ],
          },
        ],
      };

    default:
      return null;
  }
}

