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
6. **Colour Theory** — Generative colour and palette experiments including Chromatophores and Palette Perfector.
7. **Music 26** — Curated albums and interactive audio visualizers.
8. **3D, Shaders & Visuals** — Three.js / WebGL scenes, GLSL shaders, Retroscopic, Voronoi studies, Cathedrals, Vanta.js, procedural terrain, and animated fauna.

## Tech Stack

- **Framework:** [Astro 5](https://astro.build/) (static output with `@astrojs/netlify` adapter and `@astrojs/sitemap`)
- **UI:** [React 19](https://react.dev/), TypeScript, [Tailwind CSS](https://tailwindcss.com/), Radix UI, Framer Motion
- **3D, Graphics & Audio:** [Three.js](https://threejs.org/), React Three Fiber, Drei, Tone.js, OpenLayers, Vanta.js
- **Serverless Proxies:** Netlify Functions (`netlify/functions/`)

## Getting Started

### Prerequisites

- Node.js (v20+ recommended)
- npm

### Install & Run Locally

```bash
npm install
npm run dev
```

### Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the local Astro development server |
| `npm run build` | Build the static site to `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run check` | Run Astro and TypeScript checks |

## Environment Variables

API-backed utilities use Netlify Functions under `netlify/functions/`. To run them locally with `netlify dev` or in production, set the relevant variables in `.env` (gitignored) or in your Netlify site settings:

- `SITE_URL` — Canonical site URL (defaults to `https://archive.mikehiggins.me.uk`)
- `CRUX_API` — Chrome UX Report API key
- `CURRENCY_FREAKS_API_KEY` — CurrencyFreaks API key
- `HOST_TOKEN` — Host.io API token
- `LOGO_DEV_SECRET` — Logo.dev secret key
- `OPENWEATHER_API_KEY` — OpenWeather API key
- `AIR_QUALITY_OPEN_DATA_API` — World Air Quality Index token
- `RAPIDAPI_KEY` — RapidAPI key (GeoDB)

## Secret Scanning

This repository includes a [`.gitleaks.toml`](.gitleaks.toml) configuration. You can scan both git history and the working tree locally with:

```bash
gitleaks git --redact
gitleaks dir --redact
```

## License

Licensed under the [MIT License](LICENSE). See [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) for third-party licenses and attributions.
