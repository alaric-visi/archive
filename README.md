# Archive

Personal interactive archive by Mike Higgins — a curated collection of browser games, procedural fauna, spatial systems, generative art, WebGL shaders, music, and creative/developer utilities.

**Live site:** [archive.mikehiggins.me.uk](https://archive.mikehiggins.me.uk)  
**Repository:** [github.com/alaric-visi/archive](https://github.com/alaric-visi/archive)

## Collections

1. **Games** — Browser arcade games, word/math puzzles, and 3D tabletop classics including 3D Chess, Carrom, Connect 4, Rockfall, Asteroid Field, Apache Canyon, Signal Lost, Molly Roger, Speak & Math, and Anagrams.
2. **Creative Instruments & Explorers** — Interactive audio/visual instruments, Web Audio synthesizers, and spatial explorers.
3. **Language, Signals & Text** — Morse code, semaphore, phonetic alphabet, Toki Pona, cut-up machine, and text transformation tools.
4. **Developer & Web Utilities** — CrUX API explorer, Host.io lookup, HTML Entity Escaper, Prism.js Studio, URL Extractor, Logo.dev, and Web Speech utilities.
5. **Generators & Data** — Currency converter, GeoDB explorer, Horoscope, Robohash, Binary Jazz, and data-driven tools.
6. **Design Tools** — CSS Gradient Lab, Colour Palette generator, Chromatophores, and Wiggle Studio.
7. **Music 26** — Curated albums and interactive audio visualizers.
8. **3D, Shaders & Visuals** — Three.js / WebGL scenes, GLSL shaders, Retroscopic, Voronoi studies, Cathedrals, Vanta.js, procedural terrain, and animated fauna.

## Tech Stack

- **Framework:** [Astro 5](https://astro.build/), built as static pages and hosted on Netlify
- **UI:** [React 19](https://react.dev/), TypeScript, [Tailwind CSS 3](https://tailwindcss.com/), Radix UI
- **Fonts:** Host Grotesk and Inter, hosted with the site
- **Map:** [OpenLayers](https://openlayers.org/)
- **API tools:** Netlify Functions, which keep the API keys on the server

Most pieces are self-contained pages under `public/`, each with its own libraries (Three.js, PixiJS, Vanta.js and others).

## Getting Started

You need Node.js 22.12 or newer, and npm.

```bash
npm install
npm run dev
```

The site opens at `http://localhost:4321`. The API functions run there too. Tools that need a key say so until you add one (see [Environment Variables](#environment-variables)).

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the site locally, with the API functions |
| `npm run build` | Builds the site into `dist/` |
| `npm run preview` | Serves the built site locally, without the API functions |
| `npm run check` | Checks types in Astro and TypeScript files |
| `npm test` | Runs the automated tests |
| `npm run check:routes` | After a build, fails if a page listed in `scripts/routes.txt` is missing |

Before you commit, run:

```bash
npm run check && npm test && npm run build && npm run check:routes
```

## Where Things Are

| Path | Contents |
| --- | --- |
| `src/data/catalogue.ts` | Every collection and piece. The home page, menus, search and page addresses come from it |
| `src/data/homePage.ts` | The pieces shown on the home page |
| `src/data/visualPieces.ts`, `embeddedApps.ts`, `toolPages.ts` | How each kind of piece is shown |
| `src/assets/previews/` | One picture per piece, at the same path as its page |
| `src/components/`, `src/layouts/` | The site around the pieces. Shared parts are in `components/ui/` |
| `tailwind.config.js` | Colours, text sizes, spacing and motion, for light and dark |
| `public/pieces/`, `public/embedded-apps/` | The pieces themselves |
| `public/_headers`, `public/_redirects` | Security headers, and old addresses that still work |
| `netlify/functions/`, `netlify/lib/` | The API functions and their shared code |
| `scripts/routes.txt` | Every page that must exist |

### Adding a piece

1. Put its files in `public/pieces/<collection>/` or `public/embedded-apps/<name>/`.
2. Add it to its collection in `src/data/catalogue.ts`.
3. Say how to show it in `embeddedApps.ts`, `toolPages.ts` or `visualPieces.ts`.
4. Add its picture to `src/assets/previews/`.
5. Add its page to `scripts/routes.txt`.
6. If it loads anything from another website, update the security policy, as below.

## Security Policy

`public/_headers` lists every outside address the site may load from. The browser blocks anything else, so a piece that uses a new address won't work fully until you add it.

Netlify applies this file, but `npm run dev` and `npm run preview` don't. To test a change:

1. Deploy it to a Netlify preview.
2. Open the piece and use its controls, because some things load only after a click.
3. Look in the browser console for "Content Security Policy". The message names the blocked address and the rule to add it to.

## Environment Variables

Put these in `.env`, which git ignores, or in the Netlify site settings:

| Variable | Used by |
| --- | --- |
| `CRUX_API` | Chrome UX Report |
| `CURRENCY_FREAKS_API_KEY` | Currency converter |
| `HOST_TOKEN` | Host.io |
| `LOGO_DEV_SECRET` | Logo.dev |
| `OPENWEATHER_API_KEY` | Weather layers on the map |
| `AIR_QUALITY_OPEN_DATA_API` | Air quality layers on the map |
| `RAPIDAPI_KEY` | GeoDB |
| `SITE_URL` | Optional. The site's address, if not `https://archive.mikehiggins.me.uk` |

Each function calls one fixed service with checked input, so a key can't be sent anywhere else. New functions should use the helpers in `netlify/lib/upstream.ts`, which add the time limit, refuse other websites and keep keys out of error messages.

## Secret Scanning

This repository includes a [`.gitleaks.toml`](.gitleaks.toml) configuration. You can scan both git history and the working tree locally with:

```bash
gitleaks git --redact
gitleaks dir --redact
```

## License

Licensed under the [MIT License](LICENSE). See [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) for third-party licenses and attributions.
