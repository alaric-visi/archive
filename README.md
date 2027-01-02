# Archive

A personal interactive web archive by Mike Higgins — **279 statically generated routes** spanning browser arcade games, procedural 3D fauna, WebGL2 shaders, generative music instruments, an interactive audio visualiser, geospatial cartography, and developer utilities.

**Live site:** [archive.mikehiggins.me.uk](https://archive.mikehiggins.me.uk)  
**Repository:** [github.com/alaric-visi/archive](https://github.com/alaric-visi/archive)

---

## Screenshots

### Home — Light & Dark Modes
<table>
  <tr>
    <td width="50%">
      <img src="docs/screenshots/home-light.png" alt="Archive home page in light mode with floating piece preview mosaic" />
      <p align="center"><em>Home (Light Mode)</em></p>
    </td>
    <td width="50%">
      <img src="docs/screenshots/home-dark.png" alt="Archive home page in dark mode" />
      <p align="center"><em>Home (Dark Mode)</em></p>
    </td>
  </tr>
</table>

### Collections — Preview Cards & Subcollections
<table>
  <tr>
    <td width="50%">
      <img src="docs/screenshots/visuals-collection.png" alt="3D, Shaders and Visuals collection index showing Retroscopic, VantaJS Shaders, and Cathedrals preview cards" />
      <p align="center"><em>3D, Shaders &amp; Visuals Collection</em></p>
    </td>
    <td width="50%">
      <img src="docs/screenshots/games-collection.png" alt="Games collection index showing Rockfall, Signal Lost, and Apache Canyon preview cards" />
      <p align="center"><em>Games Collection</em></p>
    </td>
  </tr>
</table>

### Interactive Viewers — WebGL2 Shaders, 3D Scenes & Audio Visualiser
<table>
  <tr>
    <td width="50%">
      <img src="docs/screenshots/retroscopic-butterfly.png" alt="Retroscopic Butterfly WebGL2 green-phosphor CRT shader with sibling navigation and fullscreen controls" />
      <p align="center"><em>Retroscopic — Butterfly (WebGL2 CRT Shader)</em></p>
    </td>
    <td width="50%">
      <img src="docs/screenshots/3d-scene-pip.png" alt="Pip the Pufferfish interactive 3D Three.js aquarium scene" />
      <p align="center"><em>3D Scenes — Pip (Three.js Interactive Aquarium)</em></p>
    </td>
  </tr>
</table>

![Audio Aura spectrum visualiser playing Junkies For The 808 in Liquid mode with real-time Web Audio EQ, stereo, reverb, and compression controls](docs/screenshots/music-26-visualizer.png)
<p align="center"><em>Music 26 — Audio Aura Spectrum Visualiser</em></p>

---

## Collections Overview

All navigation menus, collection index pages, `⌘K` search results, breadcrumbs, and static route generation are driven from a single source of truth in [`src/data/catalogue.ts`](src/data/catalogue.ts).

| # | Collection | Route | Highlights |
| --- | --- | --- | --- |
| **01** | **Games** | `/games` | Rockfall, Signal Lost, Apache Canyon, Asteroid Field, Molly Roger, 3D Chess, Carrom (AI), Connect 4, Speak &amp; Math, Anagrams + design essays |
| **02** | **Creative Instruments &amp; Explorers** | `/creative-instruments-and-explorers` | Autonomedia (generative music + WAV/MP4 export), OwnZones, SH-101 Synth, Gutindex, Listen to Wikipedia, OpenLayers (Vivid Maps) |
| **03** | **Language, Signals &amp; Text** | `/language-signals-and-text` | Morse Code (multi-section trainer), Nimi Pona (Toki Pona), Semaphore, Phonetic Alphabet, Cut Up Machine, Text Mixer, Web Speech API |
| **04** | **Developer &amp; Web Utilities** | `/developer-and-web-utilities` | Prism.js Studio, URL Extractor, HTML Entity Escaper, Host.io, CrUX API (Core Web Vitals), Logo.dev |
| **05** | **Generators &amp; Data** | `/generators-and-data` | Robohash Explorer, Binary Jazz, Horoscope, Currency Freaks, GeoDB |
| **06** | **Design Tools** | `/design-tools` | CSS Gradient Lab, Colour Palette Generator, Chromatophores, Wiggle Studio |
| **07** | **Music 26** | `/music-26` | 20+ releases &amp; 80+ tracks with **Audio Aura** (11 real-time canvas/WebGL visualiser modes &amp; Web Audio DSP) |
| **08** | **3D, Shaders &amp; Visuals** | `/visuals` | 11 subcollections: Retroscopic (22 WebGL2 shaders), VantaJS (12), Cathedrals (8), 3D Scenes (7), Critter Models 02 (14), Critter Models 01 (7), CSS Insects (4), Voronoi (5), Terrain (6), Chromatophores (4), Conformal Maps (5) |

---

## Architecture

The site uses a **hybrid static-shell + isolated-bundle** architecture:

```text
┌────────────────────────────────────────────────────────────────────────────┐
│                        Astro 5 Static Site (dist/)                         │
│   279 pre-rendered HTML routes · ClientRouter View Transitions · Sitemap   │
├────────────────────────────────────────────────────────────────────────────┤
│  Catalogue & Routing Layer (src/data/catalogue.ts, src/pages/*)            │
│   • Unified layouts (Layout.astro, PieceLayout.astro, NoteLayout.astro)    │
│   • 152 build-time optimised WebP preview cards (src/assets/previews/)     │
│   • Persistent NavigationBar, CollectionsMenu, ⌘K ArchiveIndexDrawer       │
├────────────────────────────────────────────────────────────────────────────┤
│  React 19 Island Viewers (src/components/*)                                │
│   • VisualViewer / Scene3DViewer / CritterViewer  → WebGL / 3D iframes     │
│   • EmbeddedAppViewer / MorseCodeViewer / OwnZonesViewer → App iframes     │
│   • ToolPageViewer / AudioAura / VividMaps        → Native React islands   │
│   • PieceBar + VisualSiblingNav + persistent documentElement fullscreen    │
├─────────────────────────────────────┬──────────────────────────────────────┤
│  Isolated Static Piece Bundles      │  Serverless API Proxies              │
│  public/pieces/* &                  │  netlify/functions/*.mts             │
│  public/embedded-apps/*             │   • Fixed upstream allowlist         │
│   • Self-contained Vite/WebGL2/     │   • sec-fetch-site CSRF protection   │
│     Three.js/Web Audio builds       │   • redirect: 'manual' + 10s timeout │
│   • Sandboxed per-piece dependencies│   • Server-side API key isolation    │
└─────────────────────────────────────┴──────────────────────────────────────┘
```

### Key Technical Patterns

1. **Single-Source Catalogue (`src/data/catalogue.ts`)**  
   Every collection, group, piece, slug, tag, and summary is declared in `src/data/catalogue.ts`. Static route generation (`getStaticPaths`), collection index pages (`CollectionPage.astro`), breadcrumbs (`src/lib/breadcrumbs.ts`), and the `⌘K` search drawer (`ArchiveIndexDrawer.tsx`) all derive from this module.
2. **Isolated Piece Bundles (`public/pieces/` & `public/embedded-apps/`)**  
   Heavy WebGL2, Three.js, PixiJS, and Web Audio experiments are pre-built as self-contained relative-base (`base: './'`) bundles and mounted inside isolated `<iframe>` shells. This keeps the main Archive bundle lean, prevents library version conflicts (e.g., Three.js `0.128` vs `0.160` vs `0.187`), and isolates WebGL context lifecycles.
3. **First-Frame WebGL Loading Handoff (`src/hooks/useFirstFrame.ts`)**  
   Heavy 3D models (`CritterViewer`) and 3D scenes (`Scene3DViewer`) display bespoke per-piece animated SVG loaders (`CritterLoader`, `Scene3DLoader`) until the iframe fires `load` **and** completes two `requestAnimationFrame` ticks inside the child window (with a 12-second safety fallback), preventing white/black flashes during shader compilation and procedural geometry generation.
4. **Persistent Fullscreen Across Sibling Routes (`src/hooks/useFullscreen.ts` & `Layout.astro`)**  
   Fullscreen is requested on `document.documentElement` rather than a per-page container element. Because Astro's `<ClientRouter />` swaps `document.body` without detaching `<html>`, fullscreen remains uninterrupted when switching between sibling 3D scenes or Retroscopic shaders via `VisualSiblingNav`. `astro:before-swap` preserves the `scene3d-fullscreen` root class on sibling navigations and cleanly calls `document.exitFullscreen()` when navigating outside the collection.
5. **Cross-Document Theme Synchronisation (`src/hooks/useIsDark.ts`)**  
   Theme preference (`light` / `dark`) is applied synchronously before first paint in `Layout.astro`, preserved across `astro:before-swap` transitions, and propagated to theme-aware iframes via `data-theme`, `.dark` class toggling, or `postMessage`.
6. **Build-Time Sitemap Flattening (`astro.config.mjs`)**  
   A custom `flatten-sitemap` Astro integration copies `@astrojs/sitemap`'s chunked `sitemap-0.xml` directly to `/sitemap.xml`, removes chained index files, and emits `robots.txt` pointing to the flattened sitemap.
7. **Build-Time Image Optimisation**  
   `@astrojs/netlify` is configured with `imageCDN: false` so all 152 preview images in `src/assets/previews/` are resized and encoded at build time via `PiecePicture.astro`, with zero runtime dependency on Netlify Image CDN.

---

## Tech Stack

| Layer | Technologies |
| --- | --- |
| **Framework &amp; Build** | [Astro 5.18](https://astro.build/) (`output: 'static'`), Vite 6, TypeScript 5.9, `@astrojs/netlify` |
| **UI &amp; Styling** | [React 19](https://react.dev/), [Tailwind CSS 3.4](https://tailwindcss.com/) (CSS custom property design tokens for light/dark), Radix UI (`Select`, `Slider`, `Slot`), `lucide-react`, `class-variance-authority` |
| **Typography** | Self-hosted variable fonts via `@fontsource-variable/host-grotesk` and `@fontsource-variable/inter` |
| **Geospatial** | [OpenLayers 10](https://openlayers.org/), `jszip` (KMZ/KML layer parsing) |
| **Graphics &amp; Audio (Pieces)** | WebGL2 / GLSL ES 3.0, Three.js, React Three Fiber, PixiJS, 2D Canvas, Web Audio API, Web Speech API |
| **Serverless Backend** | Netlify Functions v2 (`netlify/functions/*.mts`) |
| **Testing &amp; Verification** | [Vitest 5](https://vitest.dev/), `astro check`, custom route verifier (`scripts/check-routes.mjs`), [gitleaks](https://github.com/gitleaks/gitleaks) |

---

## Serverless Proxy Architecture

API-backed utilities never expose secrets to the browser. All third-party calls are routed through **10 fixed-destination Netlify Functions** in `netlify/functions/` backed by shared hardening helpers in [`netlify/lib/upstream.ts`](netlify/lib/upstream.ts):

| Function | Endpoint / Purpose | Required Env Var |
| --- | --- | --- |
| `crux-proxy.mts` | Chrome UX Report Core Web Vitals lookup | `CRUX_API` |
| `currency.mts` | Live foreign exchange rates | `CURRENCY_FREAKS_API_KEY` |
| `host-proxy.mts` | Domain DNS, IP &amp; hosting metadata | `HOST_TOKEN` |
| `logo-dev-proxy.mts` | Brand logo &amp; domain asset lookup | `LOGO_DEV_SECRET` |
| `weather-proxy.mts` | OpenWeatherMap XYZ map tiles | `OPENWEATHER_API_KEY` |
| `air-quality-proxy.mts` | WAQI air quality XYZ map tiles | `AIR_QUALITY_OPEN_DATA_API` |
| `geo-db.mts` | RapidAPI GeoDB cities &amp; coordinates | `RAPIDAPI_KEY` |
| `gutenberg.mts` | Project Gutenberg catalogue &amp; text proxy | — |
| `horoscope.mts` | Daily zodiac readings | — |
| `fetch-page.mts` | Page HTML fetcher for URL Extractor (with SSRF protections in `netlify/lib/page-proxy.ts`) | — |

### Security Hardening in `netlify/lib/upstream.ts`
- **Fixed destinations:** Each function constructs its upstream `URL` strictly from validated parameters; callers never supply arbitrary target URLs or headers.
- **Cross-site protection:** `rejectCrossSite()` inspects `Sec-Fetch-Site` and returns `403` for cross-origin callers.
- **No redirect key-leaking:** `fetchUpstream()` enforces `redirect: 'manual'` and a 10-second `AbortSignal.timeout(10_000)`.
- **Sanitised error responses:** Upstream exceptions are never echoed to clients (preventing API keys in request URLs from leaking in error strings).
- **Tile coordinate bounds:** `tilePath()` validates `z <= 22`, `0 <= x, y < 2^z` with strict integer regexes before proxying map tiles.

---

## Security Policy &amp; Redirects

- **[`public/_headers`](public/_headers):** Enforces `X-Content-Type-Options: nosniff`, `X-Frame-Options: SAMEORIGIN`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy`, and a strict `Content-Security-Policy` allowlisting every external origin required by embedded pieces. Bare piece files under `/pieces/*` send `X-Robots-Tag: noindex` so search engines index only the canonical Archive wrapper pages.
- **[`public/_redirects`](public/_redirects):** Maintains 90+ permanent `301` redirects from legacy routes (`/colour-theory/*` → `/design-tools/*`, `/visuals/3d-scenes/diamond-vessel` → `/visuals/3d-scenes/borg-diamond`, `/visuals/3d-scenes/n1-starfighter` → `/visuals/3d-scenes/n-1-starfighter`, `/apps/*`, `/board-games/*`, `/notes/*`, etc.) plus `/404.html` fallback.

> **Testing CSP changes:** Netlify applies `public/_headers` on deployed previews and production, while `npm run dev` / `npm run preview` do not enforce the full CSP. Deploy to a Netlify preview, exercise all interactive controls in a piece, and check DevTools Console for any blocked origins.

---

## Getting Started

Requires **Node.js 22.12+** and **npm**.

```bash
npm install
npm run dev
```

The site runs locally at `http://localhost:4321` with `@netlify/vite-plugin` emulating `netlify/functions/` (with edge functions disabled in dev).

### Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Starts Astro dev server + local Netlify Functions emulator on `:4321` |
| `npm run build` | Builds static site + Netlify adapter output into `dist/` and flattens `sitemap.xml` |
| `npm run preview` | Serves the built `dist/` output locally (without Netlify Functions) |
| `npm run check` | Runs `astro check` across all `.astro`, `.ts`, and `.tsx` files |
| `npm test` | Runs Vitest suites (`src/tests/*.test.ts` and `netlify/tests/functions.test.ts`) |
| `npm run check:routes` | Verifies every one of the 279 routes in `scripts/routes.txt` exists in `dist/` |

### Pre-Commit Verification

```bash
npm run check && npm test && npm run build && npm run check:routes
```

### Environment Variables

Store secrets in a gitignored `.env` file locally, or in Netlify site settings for production:

| Variable | Used By |
| --- | --- |
| `CRUX_API` | `netlify/functions/crux-proxy.mts` (Chrome UX Report) |
| `CURRENCY_FREAKS_API_KEY` | `netlify/functions/currency.mts` (Currency Freaks) |
| `HOST_TOKEN` | `netlify/functions/host-proxy.mts` (Host.io) |
| `LOGO_DEV_SECRET` | `netlify/functions/logo-dev-proxy.mts` (Logo.dev) |
| `OPENWEATHER_API_KEY` | `netlify/functions/weather-proxy.mts` (OpenLayers weather tiles) |
| `AIR_QUALITY_OPEN_DATA_API` | `netlify/functions/air-quality-proxy.mts` (OpenLayers air quality tiles) |
| `RAPIDAPI_KEY` | `netlify/functions/geo-db.mts` (GeoDB) |
| `SITE_URL` | Optional canonical site URL override (defaults to `https://archive.mikehiggins.me.uk`) |

---

## Project Structure

```text
archive/
├── astro.config.mjs                # Astro 5 static build, Netlify adapter, flatten-sitemap hook
├── netlify.toml                    # Build command & dist/ publish directory
├── tailwind.config.js              # Semantic light/dark tokens, typography, spacing
├── .gitleaks.toml                  # Secret-scanning configuration
├── docs/screenshots/               # README screenshots
├── netlify/
│   ├── functions/                  # 10 fixed-destination serverless API proxies (*.mts)
│   ├── lib/                        # Shared upstream & page-proxy hardening helpers
│   └── tests/                      # Vitest unit tests for Netlify Functions
├── public/
│   ├── _headers                    # CSP, security headers, /pieces/* noindex
│   ├── _redirects                  # 301 legacy route preservation & 404 fallback
│   ├── embedded-apps/              # Self-contained built web apps & games
│   └── pieces/                     # Self-contained visual/shader/3D scene bundles
├── scripts/
│   ├── check-routes.mjs            # Post-build static route completeness verifier
│   └── routes.txt                  # Manifest of all 279 required output routes
└── src/
    ├── assets/previews/            # 152 build-time WebP piece preview thumbnails
    ├── components/                 # Viewers, NavigationBar, PieceBar, Loaders, AudioAura, VividMaps, ui/
    ├── data/                       # catalogue.ts, homePage.ts, visualPieces.ts, embeddedApps.ts, toolPages.ts, previews.ts
    ├── hooks/                      # useFirstFrame, useFullscreen, useIsDark, useRootClass, useSource, useAudioVisualizer
    ├── layouts/                    # Layout.astro, PieceLayout.astro, NoteLayout.astro
    ├── lib/                        # breadcrumbs.ts, glitchNavigate.ts, utils.ts
    ├── pages/                      # Dynamic & static Astro routes
    └── tests/                      # Vitest suites (catalogue, breadcrumbs, collectionPages, homePage, theme)
```

### Adding a New Piece

1. Place the built static files under `public/pieces/<collection>/<slug>/` or `public/embedded-apps/<slug>/` (built with `base: './'`).
2. Register the piece under its collection in [`src/data/catalogue.ts`](src/data/catalogue.ts).
3. Configure its viewer metadata in [`src/data/visualPieces.ts`](src/data/visualPieces.ts), [`src/data/embeddedApps.ts`](src/data/embeddedApps.ts), or [`src/data/toolPages.ts`](src/data/toolPages.ts).
4. Add a preview thumbnail to `src/assets/previews/` matching its route path.
5. Add the new route to [`scripts/routes.txt`](scripts/routes.txt).
6. If the piece calls any external domain, add that origin to [`public/_headers`](public/_headers).

---

## Secret Scanning

This repository includes [`.gitleaks.toml`](.gitleaks.toml). Scan both git history and the working tree locally with:

```bash
gitleaks git --redact
gitleaks dir --redact
```

---

## License

Licensed under the [MIT License](LICENSE). See [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) for third-party licenses and attributions.
