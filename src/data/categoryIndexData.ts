import { MUSIC_ALBUMS } from './musicPlaylist';
import { visualSubcollections } from './mockData';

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
                summary: 'Branching Victorian psychic adventure and interactive paper theatre set in London, 1845.',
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
                summary: 'Tabletop strike-and-pocket game against an AI computer opponent with real-time 3D physics.',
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

    case 'creative-instruments-and-explorers':
      return {
        heading: 'CREATIVE INSTRUMENTS & EXPLORERS',
        description:
          'Standalone creative instruments, literary archives, and geospatial map explorers.',
        metaDescription:
          'Standalone web instruments and explorers including Autonomedia, OwnZones, SH-101 synthesizer, Gutindex, Listen to Wikipedia, and OpenLayers.',
        groups: [
          {
            title: 'Audio & Literature',
            items: [
              {
                name: 'Autonomedia',
                href: '/creative-instruments-and-explorers/autonomedia',
                tag: 'Generative Audio',
                summary: 'Endless generative music synthesized and visualized live in the browser across Ambient, Jazz, Future Funk, Mallwave, and Splinter styles, with WAV & MP4 export.',
              },
              {
                name: 'OwnZones',
                href: '/creative-instruments-and-explorers/ownzones',
                tag: 'Audio Archive',
                summary: 'Ambient audio zones and spatial tile instrument.',
              },
              {
                name: 'SH-101',
                href: '/creative-instruments-and-explorers/sh-101',
                tag: 'Synthesizer',
                summary: 'Browser-based monophonic analog synthesizer inspired by the Roland SH-101.',
              },
              {
                name: 'Gutindex',
                href: '/creative-instruments-and-explorers/gutindex',
                tag: 'Library',
                summary: 'Fast searchable index and reader for Project Gutenberg texts.',
              },
              {
                name: 'Listen to Wikipedia',
                href: '/creative-instruments-and-explorers/listen-to-wikipedia',
                tag: 'Audio / Live Data',
                summary: 'Real-time Web Audio sonification and visualisation of live Wikipedia edits.',
              },
            ],
          },
          {
            title: 'Maps & Geospatial',
            items: [
              {
                name: 'OpenLayers',
                href: '/creative-instruments-and-explorers/openlayers',
                tag: 'Geospatial',
                summary: 'Dynamic cartography and interactive layered map viewer.',
              },
            ],
          },
        ],
      };

    case 'language-signals-and-text':
      return {
        heading: 'LANGUAGE, SIGNALS & TEXT',
        description:
          'Interactive encoding trainers, constructed-language study suites, speech playgrounds, and aleatoric text machines.',
        metaDescription:
          'Language, signals, and text applications including Morse Code, Nimi Pona, Semaphore, Phonetic Alphabet, Cut Up Machine, Text Mixer, and Web Speech API.',
        groups: [
          {
            title: 'Signals & Encoding',
            items: [
              {
                name: 'Morse Code',
                href: '/language-signals-and-text/morse-code',
                tag: 'Trainer / Audio',
                summary: 'Interactive Morse code translator, telegraph key, and ear-training suite.',
              },
              {
                name: 'Semaphore',
                href: '/language-signals-and-text/semaphore',
                tag: 'Signals',
                summary: 'Flag semaphore encoder and visual signal animator.',
              },
              {
                name: 'Phonetic Alphabet',
                href: '/language-signals-and-text/phonetic-alphabet',
                tag: 'Reference',
                summary: 'NATO phonetic alphabet converter and spelling utility.',
              },
            ],
          },
          {
            title: 'Language, Voice & Text',
            items: [
              {
                name: 'Nimi Pona',
                href: '/language-signals-and-text/nimi-pona',
                tag: 'Language',
                summary: 'Toki Pona vocabulary trainer, dictionary, and sitelen pona study tool.',
              },
              {
                name: 'Cut Up Machine',
                href: '/language-signals-and-text/cut-up-machine',
                tag: 'Experimental',
                summary: 'Cut up, fold in, and rearrange text with chance operations, after Burroughs, Gysin, and Tzara.',
              },
              {
                name: 'Text Mixer',
                href: '/language-signals-and-text/text-mixer',
                tag: 'Text',
                summary: 'Rule-based text remixer with Markov chains, cut-up, fold-in, N+7, blackout, cento, lipograms, and shuffles.',
              },
              {
                name: 'Web Speech API',
                href: '/language-signals-and-text/web-speech-api',
                tag: 'Voice / Browser',
                summary: 'Browser speech synthesis and voice parameter playground.',
              },
            ],
          },
        ],
      };

    case 'developer-and-web-utilities':
      return {
        heading: 'DEVELOPER & WEB UTILITIES',
        description:
          'Syntax highlighters, URL and HTML parsers, domain diagnostics, Core Web Vitals, and brand asset lookups.',
        metaDescription:
          'Developer and web utilities including PrismJS, URL Extractor, Entity Escaper, Host IO, CrUX API, and Logo Dev.',
        groups: [
          {
            items: [
              {
                name: 'PrismJS',
                href: '/developer-and-web-utilities/prismjs',
                tag: 'Syntax',
                summary: 'Live code syntax highlighting tester and theme previewer.',
              },
              {
                name: 'URL Extractor',
                href: '/developer-and-web-utilities/url-extractor',
                tag: 'Crawler / SEO',
                summary: 'Fetch any web page and extract, classify, filter, and export every link, image, script, and stylesheet.',
              },
              {
                name: 'Entity Escaper',
                href: '/developer-and-web-utilities/entity-escaper',
                tag: 'HTML / Codecs',
                summary: 'Escape and unescape text for HTML, URLs, JavaScript, JSON, Base64, and XML with live preview.',
              },
              {
                name: 'Host IO',
                href: '/developer-and-web-utilities/host-io',
                tag: 'Network API',
                summary: 'Domain DNS, IP, and hosting metadata lookup.',
              },
              {
                name: 'CrUX API',
                href: '/developer-and-web-utilities/crux-api',
                tag: 'Performance',
                summary: 'Chrome User Experience Report Core Web Vitals explorer.',
              },
              {
                name: 'Logo Dev',
                href: '/developer-and-web-utilities/logo-dev',
                tag: 'Brand API',
                summary: 'Instant company logo and domain brand asset lookup.',
              },
            ],
          },
        ],
      };

    case 'generators-and-data':
      return {
        heading: 'GENERATORS & DATA',
        description:
          'Deterministic avatar and genre generators alongside live financial, geographic, and daily API explorers.',
        metaDescription:
          'Generators and live data utilities including Robohash, Binary Jazz, Horoscope, Currency Freaks, and GEO DB.',
        groups: [
          {
            items: [
              {
                name: 'Robohash',
                href: '/generators-and-data/robohash',
                tag: 'Generator',
                summary: 'Deterministic robot, monster, and avatar generator from any string.',
              },
              {
                name: 'Binary Jazz',
                href: '/generators-and-data/binaryjazz',
                tag: 'Generator',
                summary: 'Procedural music genre and story prompt generator.',
              },
              {
                name: 'Horoscope',
                href: '/generators-and-data/horoscope',
                tag: 'Daily API',
                summary: 'Zodiac daily readings and astrological compatibility lookup.',
              },
              {
                name: 'Currency Freaks',
                href: '/generators-and-data/currency-freaks',
                tag: 'Finance API',
                summary: 'Live foreign exchange rates and currency conversion.',
              },
              {
                name: 'GEO DB',
                href: '/generators-and-data/geo-db',
                tag: 'Geography API',
                summary: 'Global cities, regions, and geographic coordinate search.',
              },
            ],
          },
        ],
      };

    case 'design-tools':
      return {
        heading: 'DESIGN TOOLS',
        description:
          'Algorithmic colour harmony generators, procedural CSS gradient designers, and generative design tools.',
        metaDescription:
          'Algorithmic colour harmony generators, procedural gradient designers, and generative design tools.',
        groups: [
          {
            items: [
              {
                name: 'CSS Gradient Lab',
                href: '/design-tools/css-gradient-lab',
                tag: 'Designer',
                summary: 'Interactive multi-stop CSS gradient studio with live code export.',
              },
              {
                name: 'Colour Palette',
                href: '/design-tools/colour-palette',
                tag: 'Harmony',
                summary: 'Procedural harmonic palette builder and contrast checker.',
              },
              {
                name: 'Chromatophores',
                href: '/design-tools/chromatophores',
                tag: 'Generative',
                summary: 'Interactive pixel-walk painting canvas with colour palettes, presets, timeline replay, and export.',
              },
              {
                name: 'Wiggle Studio',
                href: '/design-tools/wiggle-studio',
                tag: 'Animation',
                summary: 'Flipbook and pixel-art animation studio made with and for my 7-year-old daughter — draw, stamp stickers, wiggle pages, and export GIFs or videos.',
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

    case 'visuals': {
      const colBySlug = new Map(visualSubcollections.map((c) => [c.slug, c]));
      const buildVisualCard = (colSlug: string): CategoryCardItem => {
        const col = colBySlug.get(colSlug)!;
        const preview = col.items.slice(0, 6);
        return {
          name: col.title,
          href: `/visuals/${col.slug}`,
          countLabel: `${col.items.length} items`,
          chips: preview.map((item) => ({
            label: item.name,
            href: `/visuals/${col.slug}/${item.slug}`,
          })),
          extraCount: Math.max(0, col.items.length - preview.length),
        };
      };
      return {
        heading: '3D, SHADERS & VISUALS',
        description:
          'Real-time WebGL shaders, interactive 3D scenes, procedural fauna, CRT retroscopes, generative landscapes, and mathematical visualisations.',
        metaDescription:
          'Explore interactive 3D scenes, procedural 3D fauna, WebGL shaders, CRT retroscopes, VantaJS atmospheres, Cathedrals, Voronoi flow fields, terrain, chromatophores, and conformal maps.',
        groups: [
          {
            title: 'Procedural Shaders & Atmospheres',
            items: ['retroscopic', 'vantajs', 'cathedrals'].map(buildVisualCard),
          },
          {
            title: '3D Scenes & Procedural Fauna',
            items: ['3d-scenes', 'critter-models-02', 'critter-models-01', 'css-insects'].map(buildVisualCard),
          },
          {
            title: 'Generative Fields & Geometry',
            items: ['voronoi', 'terrain', 'chromatophores', 'conformal-maps'].map(buildVisualCard),
          },
        ],
      };
    }

    case '3d-scenes':
      return {
        heading: '3D SCENES',
        description:
          'Interactive and procedural ThreeJS environments — physics-driven marine fauna, low-altitude canyon flight, deep-space structures, and mechanical cutaways.',
        metaDescription:
          'Interactive and procedural 3D WebGL scenes in ThreeJS including Pip the Pufferfish, Great White, Canyon Run, Borg Diamond, T-6 Jedi Shuttle, N-1 Starfighter, and Clawdia the Lobster.',
        groups: [
          {
            items: [
              {
                name: 'Pip',
                href: '/visuals/3d-scenes/pip',
                tag: 'ThreeJS / Scene',
                summary: 'Interactive pufferfish aquarium with puff physics and feeding.',
              },
              {
                name: 'Great White',
                href: '/visuals/3d-scenes/great-white',
                tag: 'ThreeJS / Scene',
                summary: 'Interactive great white shark kelp-forest scene with surface hunting.',
              },
              {
                name: 'Canyon Run',
                href: '/visuals/3d-scenes/canyon-run',
                tag: 'ThreeJS / Audio',
                summary: 'Swing-wing courier flying a procedural desert canyon circuit with a generative minimal-techno soundtrack.',
              },
              {
                name: 'Borg Diamond',
                href: '/visuals/3d-scenes/borg-diamond',
                tag: 'ThreeJS / Audio',
                summary: 'Audio-reactive 3D Borg Diamond unfolding and firing to a 172 BPM drum and bass score.',
              },
              {
                name: 'T-6 Jedi Shuttle',
                href: '/visuals/3d-scenes/t-6-jedi-shuttle',
                tag: 'ThreeJS / Mechanical',
                summary: 'Rotating-wing shuttle landing sequence with internal ring-gear cutaway, cabin interior, and x-ray pass.',
              },
              {
                name: 'N-1 Starfighter',
                href: '/visuals/3d-scenes/n-1-starfighter',
                tag: 'ThreeJS / Mechanical',
                summary: 'Naboo N-1 starfighter flight showcase with spinning twin turbines and dynamic studio camera passes.',
              },
              {
                name: 'Clawdia',
                href: '/visuals/3d-scenes/clawdia',
                tag: 'ThreeJS / Scene',
                summary: 'Interactive coral-reef lobster with snappy claws, tetrapod walking gait, and sand feeding.',
              },
            ],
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
              { name: 'Galaxy', href: '/visuals/retroscopic/galaxy', tag: 'CRT Shader' },
              { name: 'Ocean', href: '/visuals/retroscopic/ocean', tag: 'CRT Shader' },
              { name: 'Ocean 2', href: '/visuals/retroscopic/ocean-2', tag: 'CRT Shader' },
              { name: 'Slime', href: '/visuals/retroscopic/slime', tag: 'CRT Shader' },
              { name: 'Polyp', href: '/visuals/retroscopic/polyp', tag: 'CRT Shader' },
              { name: 'Butterfly', href: '/visuals/retroscopic/butterfly', tag: 'CRT Shader' },
              { name: 'Swarm', href: '/visuals/retroscopic/swarm', tag: 'CRT Shader' },
              { name: 'Unicorn', href: '/visuals/retroscopic/unicorn', tag: 'CRT Shader' },
            ],
          },
          {
            title: 'Geometry & Mathematics',
            items: [
              { name: '24-Cell', href: '/visuals/retroscopic/24-cell', tag: '4D Polytope' },
              { name: 'Hypersphere', href: '/visuals/retroscopic/hypersphere', tag: '4D Geometry' },
              { name: 'Torus Knot', href: '/visuals/retroscopic/torus-knot', tag: 'Topology' },
              { name: 'Icosahedron', href: '/visuals/retroscopic/icosahedron', tag: 'Polyhedron' },
              { name: 'Broken Solid', href: '/visuals/retroscopic/broken-solid', tag: 'Geometry' },
              { name: 'GLSL Grid', href: '/visuals/retroscopic/glsl-grid', tag: 'Shader Grid' },
              { name: 'Node', href: '/visuals/retroscopic/node', tag: 'Network' },
              { name: 'Constraints', href: '/visuals/retroscopic/constraints', tag: 'Kinematics' },
            ],
          },
          {
            title: 'Light & Dreamscapes',
            items: [
              { name: 'Oneiric 1', href: '/visuals/retroscopic/oneiric-1', tag: 'Dreamscape' },
              { name: 'Oneiric 2', href: '/visuals/retroscopic/oneiric-2', tag: 'Dreamscape' },
              { name: 'Liquid Crystal', href: '/visuals/retroscopic/liquid-crystal', tag: 'Optics' },
              { name: 'Silky', href: '/visuals/retroscopic/silky', tag: 'Particles' },
              { name: 'Luma', href: '/visuals/retroscopic/luma', tag: 'Luminance' },
              { name: 'Psycho Killer', href: '/visuals/retroscopic/psycho-killer', tag: 'Experimental' },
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
              { name: 'Clouds', href: '/visuals/vantajs/clouds', tag: 'Shader' },
              { name: 'Waves', href: '/visuals/vantajs/waves', tag: 'Shader' },
              { name: 'Cells', href: '/visuals/vantajs/cells', tag: 'Cellular' },
              { name: 'Halo', href: '/visuals/vantajs/halo', tag: 'Volumetric' },
            ],
          },
          {
            title: 'Geometry & Networks',
            items: [
              { name: 'Rings', href: '/visuals/vantajs/rings', tag: '3D Geometry' },
              { name: 'Globe', href: '/visuals/vantajs/globe', tag: 'Spatial' },
              { name: 'Net', href: '/visuals/vantajs/net', tag: 'Graph' },
              { name: 'Dots', href: '/visuals/vantajs/dots', tag: 'Field' },
              { name: 'Topology', href: '/visuals/vantajs/topology', tag: 'Flow Field' },
            ],
          },
          {
            title: 'Organic & Motion',
            items: [
              { name: 'Birds', href: '/visuals/vantajs/birds', tag: 'Flocking' },
              { name: 'Trunk', href: '/visuals/vantajs/trunk', tag: 'Procedural' },
            ],
          },
          {
            title: 'Notes & Documentation',
            items: [
              {
                name: 'About VantaJS',
                href: '/visuals/vantajs/about-vantajs',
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
              { name: 'Lattice', href: '/visuals/cathedrals/lattice', tag: 'WebGL Shader' },
              { name: 'Lost', href: '/visuals/cathedrals/lost', tag: 'WebGL Shader' },
              { name: 'Lucent', href: '/visuals/cathedrals/lucent', tag: 'WebGL Shader' },
              { name: 'Lumen', href: '/visuals/cathedrals/lumen', tag: 'WebGL Shader' },
              { name: 'Glass', href: '/visuals/cathedrals/glass', tag: 'WebGL Shader' },
              { name: 'Disco', href: '/visuals/cathedrals/disco', tag: 'WebGL Shader' },
              { name: 'Hyperion', href: '/visuals/cathedrals/hyperion', tag: 'WebGL Shader' },
              { name: 'Latent', href: '/visuals/cathedrals/latent', tag: 'WebGL Shader' },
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
              { name: 'Locust', href: '/visuals/critter-models-02/locust', tag: 'ThreeJS' },
              { name: 'Butterfly', href: '/visuals/critter-models-02/butterfly', tag: 'ThreeJS' },
              { name: 'Cockroach', href: '/visuals/critter-models-02/cockroach', tag: 'ThreeJS' },
              { name: 'Brazilian Treehopper', href: '/visuals/critter-models-02/brazilian-treehopper', tag: 'ThreeJS' },
              { name: 'Bumblebee', href: '/visuals/critter-models-02/bumblebee', tag: 'ThreeJS' },
              { name: 'Wasp', href: '/visuals/critter-models-02/wasp', tag: 'ThreeJS' },
              { name: 'Giraffe Weevil', href: '/visuals/critter-models-02/giraffe-weevil', tag: 'ThreeJS' },
              { name: 'Trilobite Beetle', href: '/visuals/critter-models-02/trilobite-beetle', tag: 'ThreeJS' },
            ],
          },
          {
            title: 'Arachnids, Micro & Mythic',
            items: [
              { name: 'Spider', href: '/visuals/critter-models-02/spider', tag: 'ThreeJS' },
              { name: 'Scorpion', href: '/visuals/critter-models-02/scorpion', tag: 'ThreeJS' },
              { name: 'Tardigrade', href: '/visuals/critter-models-02/tardigrade', tag: 'Microscopic' },
              { name: 'Diatoms', href: '/visuals/critter-models-02/diatoms', tag: 'Microscopic' },
              { name: 'Hammerhead Worm', href: '/visuals/critter-models-02/hammerhead-worm', tag: 'ThreeJS' },
              { name: 'Dragon', href: '/visuals/critter-models-02/dragon', tag: 'Mythic' },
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
              { name: 'Wireframe Spider', href: '/visuals/critter-models-01/wireframe-spider', tag: 'Wireframe' },
              { name: 'Wireframe Fly', href: '/visuals/critter-models-01/wireframe-fly', tag: 'Wireframe' },
              { name: 'Wireframe Scorpion', href: '/visuals/critter-models-01/wireframe-scorpion', tag: 'Wireframe' },
              { name: 'Wireframe Mosquito', href: '/visuals/critter-models-01/wireframe-mosquito', tag: 'Wireframe' },
              { name: 'Wireframe Bee', href: '/visuals/critter-models-01/wireframe-bee', tag: 'Wireframe' },
              { name: 'Wireframe Butterfly', href: '/visuals/critter-models-01/wireframe-butterfly', tag: 'Wireframe' },
              { name: 'Wireframe Locust', href: '/visuals/critter-models-01/wireframe-locust', tag: 'Wireframe' },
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
              { name: 'CSS Beetle', href: '/visuals/css-insects/css-beetle', tag: 'Pure CSS' },
              { name: 'CSS Ladybird', href: '/visuals/css-insects/css-ladybird', tag: 'Pure CSS' },
              { name: 'CSS Bluebottle', href: '/visuals/css-insects/css-bluebottle', tag: 'Pure CSS' },
              { name: 'CSS Dragonfly', href: '/visuals/css-insects/css-dragonfly', tag: 'Pure CSS' },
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
              { name: 'Study 001', href: '/visuals/voronoi/001', tag: 'Flow Field' },
              { name: 'Study 002', href: '/visuals/voronoi/002', tag: 'Flow Field' },
              { name: 'Study 003', href: '/visuals/voronoi/003', tag: 'Flow Field' },
              { name: 'Study 004', href: '/visuals/voronoi/004', tag: 'Flow Field' },
              { name: 'Study 005', href: '/visuals/voronoi/005', tag: 'Flow Field' },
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
              { name: 'Simple Polygon', href: '/visuals/terrain/simple-polygon', tag: 'Mesh' },
              { name: 'Simple Flyover', href: '/visuals/terrain/simple-flyover', tag: 'Camera' },
              { name: 'Infinite Flyover 01', href: '/visuals/terrain/infinite-flyover-01', tag: 'Streaming' },
              { name: 'Infinite Flyover 02', href: '/visuals/terrain/infinite-flyover-02', tag: 'Streaming' },
              { name: 'Hexagonal Plane', href: '/visuals/terrain/hexagonal-plane', tag: 'Hex Grid' },
              { name: 'Mountain Ridges', href: '/visuals/terrain/mountain-ridges', tag: 'Noise' },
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
              { name: 'Study 01', href: '/visuals/chromatophores/01', tag: 'Particle Field' },
              { name: 'Study 02', href: '/visuals/chromatophores/02', tag: 'Particle Field' },
              { name: 'Study 03', href: '/visuals/chromatophores/03', tag: 'Particle Field' },
              { name: 'Study 04', href: '/visuals/chromatophores/04', tag: 'Particle Field' },
            ],
          },
        ],
      };

    case 'conformal-maps':
      return {
        heading: 'CONFORMAL MAPS',
        description:
          'Interactive WebGL2 conformal mapping shaders projecting procedural botanical, geometric, woodcut, circadian, and Escher-inspired scenes onto infinite tilings of the complex plane.',
        metaDescription: 'Interactive WebGL2 conformal mapping shaders projecting procedural scenes onto infinite tilings of the complex plane.',
        groups: [
          {
            items: [
              { name: 'Bloom', href: '/visuals/conformal-maps/bloom', tag: 'Floral Spiral' },
              { name: 'Cosmos', href: '/visuals/conformal-maps/cosmos', tag: 'Geometric Glyphs' },
              { name: 'Engraving', href: '/visuals/conformal-maps/engraving', tag: 'Hexagonal Lattice' },
              { name: 'Sunrise', href: '/visuals/conformal-maps/sunrise', tag: 'Circadian Mosaic' },
              { name: 'Turtles', href: '/visuals/conformal-maps/turtles', tag: 'Escher Tiling' },
            ],
          },
        ],
      };

    default:
      return null;
  }
}

