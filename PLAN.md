# Archive redesign: sprint plan

Status: **All seven sprints built and checked locally. Waiting for Mike to review Sprint 7, commit and deploy.**

## How we work

- Sprints run in order. Each one ends with the site working, and I stop so you can check it.
- All work stays in this folder. Mike does every commit and push.
- At the end of each sprint I report what changed, the check results, and which skills I used and for what.
- Existing URLs and the redirects in `public/_redirects` keep working throughout.

**Every sprint must pass these checks before its box is ticked:**

1. `npm run build` succeeds.
2. `npm run check` shows no new errors (47 at the start, 0 since Sprint 2).
3. The route check passes: every page that exists today still builds.
4. The pages touched are checked in a browser: desktop and mobile, light and dark.

## Starting point (measured 1 January 2027)

| Area | Today |
| --- | --- |
| Build | Passes, 278 pages |
| Type check | 47 errors |
| Automated tests | None |
| Secrets in files or git history | None found (gitleaks, 948 commits) |
| Dependency advisories | 47: 3 critical, 25 high, 17 moderate, 2 low |
| Largest pages | Apache Canyon and Asteroid Field, 1.8 MB of HTML each |
| Largest site script | `GamesViewer`, 1.8 MB |
| Largest component | `ToolsViewer.tsx`, 2,498 lines |
| Migration | Newer shared viewers and API functions exist, but the pages still use the old ones |

## Design direction

Inspired by ventriloc.ca, not a copy. Its logo, brace symbol, text, images and licensed typeface (PolySans) are not used.

| What Ventriloc does | What Archive gets |
| --- | --- |
| Large, calm headline beside floating product cards | Headline beside floating cards showing real pieces |
| Pill-shaped menu centred in the header | Pill menu with Collections, Music and Search |
| Row of partner logos | Row of real collection names and counts |
| Full-height service panels that stack as you scroll | The eight collections as stacking panels, each with a preview |
| Two-tone feature cards | Highlight cards for featured pieces |
| Sliding testimonials | Sliding row of featured pieces (no invented quotes) |
| Dark rounded footer with one huge symbol | Dark rounded footer with a large Archive "A" |
| Light grey, near-black, one warm accent | Same restraint, using Archive's existing cyan and pink accents |

Dark mode stays, although Ventriloc has none. The pieces themselves keep their own look; only the site around them changes.

---

## Sprint 1: Security and safety net

- [x] Add a route check that compares built pages with today's list of 278
- [x] Move Currency, GeoDB and Gutindex to the newer, restricted API functions
- [x] Remove the two legacy proxy functions once nothing calls them
- [x] Bring the weather and air quality functions up to the same standard (input checks, rate limits, timeouts)
- [x] Remove the unpinned third-party script loaded on every page
- [x] Restrict messages sent to embedded pieces to this site's own address
- [x] Refuse calls from other websites in the CrUX, Host.io and Logo.dev functions (added during the sprint)
- [x] Apply dependency fixes that need no major version change
- [x] Fix the error screen shown when the local dev server first starts
- [ ] **Mike:** deploy, then replace the RapidAPI and CurrencyFreaks keys

**Done when:** each API tool works through its restricted function, and tests show bad input is refused.
**Skills:** `security-patterns-code-review`, `testing-patterns`
**Result:** 35 tests pass, all 279 files build (278 pages and the 404), dependency advisories 47 to 26.
**Not tested:** live data from CurrencyFreaks rates, GeoDB, weather and air quality, because the API keys are not on this computer.

## Sprint 2: Simplify the code

- [x] Switch pages to the shared viewers already in the repo (`VisualViewer`, `EmbeddedAppViewer`, `DeveloperToolViewer`)
- [x] Break up `ToolsViewer.tsx` and replace the long condition chains in `[subId].astro`
- [x] Keep one list of collections and pieces (the home page says 10 games, the Games page says 12)
- [x] Stop shipping each piece's source several times over
- [x] Fix all 47 type errors
- [x] List unused files for Mike to approve, then remove them (147 files and 10 packages, listed at the end of this plan)

**Done when:** type check shows 0 errors, all routes still build, and every collection has been spot-checked against today's site.
**Skills:** `detect-code-smells`, `refactor`, `refactor-simplifying-conditionals`, `refactor-moving-features`, `simplify`
**Result:** type check 47 errors to 0; 179 tests pass; all 279 files build; site scripts 5.3 MB to 2.2 MB; page HTML 16.3 MB to 9.2 MB in total. Every piece page was opened in a browser with no errors, and the app pages matched today's site in size and content.
**Not tested:** real full screen, which the test browser doesn't allow (the logic behind it was tested), and live API data, as in Sprint 1.

## Sprint 3: Design foundations

- [x] Set colours, type sizes, spacing, corner radius and motion in one place, for light and dark (`tailwind.config.js`)
- [x] Choose an openly licensed headline typeface and host the fonts on the site (Host Grotesk, with Inter for body text)
- [x] Define the label style used 316 times (`font-label-mono`), which currently does nothing (the old name is removed; `text-label` replaces it)
- [x] Build the shared parts: button, pill, card, section heading (`src/components/ui`)
- [x] Build the new header, mobile menu and footer

**Done when:** the new header and footer work on every page, by mouse, touch and keyboard.
**Skills:** `refactor-organizing-data`, `simplify`
**Result:** type check 0 errors; 199 tests pass, including text contrast in both modes; all 279 pages build; all 164 piece pages opened in a browser and matched the version before the sprint
**Not tested:** a real touch screen, real full screen, and the glitch page change at full speed, because the test browser pauses animation while hidden. Live API data, as in Sprint 1.

## Sprint 4: Home page

- [x] Hero with headline and floating piece cards
- [x] Collection strip with real counts
- [x] Eight stacking collection panels
- [x] Highlight cards and featured row

**Done when:** Mike approves the home page at mobile, tablet and desktop sizes. This sets the look for the rest. (Mike gave the go-ahead for Sprint 5.)
**Skills:** `performance-anti-patterns`, `simplify`
**Result:** type check 0 errors; 248 tests pass; all 279 pages build; keyboard, links, sliding row, light and dark checked at 360 to 1440 pixels wide
**To change what the home page shows:** edit `src/data/homePage.ts`. Each piece needs a picture at its own address under `src/assets/previews`; a test fails if one is missing.
**Not tested:** a real phone or tablet, and browsers other than Chrome.

## Sprint 5: Inner pages

- [x] Collection pages and visual sub-collections
- [x] Fix the GeoDB and Currency tools showing a dark panel in light mode (an existing fault)
- [x] Replace the earlier colour names and small uppercase labels with the new theme colours and `text-label`
- [x] Fix the music player's dark labels on a dark panel in light mode (an existing fault: they use a `foreground` colour that was never defined)
- [x] Fix "View Code" on the smaller tools breaking long lines mid-word (an existing fault)
- [x] The frame around each piece: title, back, previous and next, full screen, view code
- [x] Article pages, music pages and 404
- [x] Search panel (⌘K)
- [x] Faults found and fixed on the way: full screen on an iPhone hid the menu with no way back; "Hide controls" in the music player didn't hide them on a computer; Speak & Math sat on a white page in dark mode; the map's Layers heading was black on black

**Done when:** every page type uses the new design, and full screen and theme switching still work.
**Skills:** `typescript-review-patterns`, `simplify`
**Result:** type check 0 errors; 263 tests pass; all 279 pages build; 35 pages, covering every page type, opened at computer and phone size with no browser errors, and a selection at tablet size. Full screen, previous and next, view code, theme switch, search and the music player were tested. About 1,200 fewer lines of code than before the sprint.
**Pictures:** 111 new ones (3.7 MB) for the collection pages, in `src/assets/previews`. A test fails if a piece has none.
**Not tested:** a real phone or tablet, browsers other than Chrome, and the tools' live data. Host.io, CrUX and Logo.dev results were checked with made-up answers.

## Sprint 6: Motion, accessibility and speed

- [x] Scroll and hover motion, switched off for visitors who prefer reduced motion
- [x] Keyboard use, focus, contrast and screen reader labels
- [x] Load heavy pieces only when needed
- [x] Before and after page sizes
- [x] Faults found and fixed on the way: the map's zoom buttons were tiny and unstyled; the arrow keys in search moved past the visible results; the music player's position bar worked only with a mouse

**Done when:** automated accessibility checks show no serious issues, and the largest pages are measurably smaller.
**Skills:** `performance-anti-patterns`, `simplify`
**Result:** type check 0 errors; 263 tests pass; all 279 pages build. The accessibility check (axe) finds no issues in 144 page views, covering every page type in light, dark and phone size. Before, it found 1,404 pieces of text too pale to read easily, and 57 unnamed controls or frames.

| Page (computer, nothing stored, 5.5 seconds after opening) | Before | After |
| --- | --- | --- |
| OpenLayers map | 11,095 KB | 479 KB |
| OpenLayers map, on a phone | 10,933 KB | 188 KB |
| Music player | 4,212 KB | about 1,700 KB |
| PrismJS | 419 KB | 224 KB |
| Gutindex | 503 KB | 434 KB |
| SH-101 | 284 KB | 244 KB |

Home, collection and article pages are unchanged (177 to 479 KB). Sizes are as sent, compressed.

**Not tested:** the insides of the framed pieces, which keep their own design; a real screen reader; a real phone; browsers other than Chrome. Firefox may show cards without the scroll motion. In PrismJS, only the first colour theme was checked for contrast.
**Left for Mike:** `public/kmz/AgeOfEarthLithosphere.kmz` (10.8 MB) is no longer used by the site. Its three map pictures are now separate files beside it.

## Sprint 7: Final review and handover

- [x] Full security, code and simplification review of the finished work
- [x] Tighten the content security policy and test it against every collection
- [x] Report on the Astro 5 to 7 upgrade, which the remaining advisories need, for Mike to decide
- [x] Update the README
- [x] Final summary of skills used and what each one found

**Done when:** all checks pass and no high-severity finding is left unexplained.
**Skills:** `security-patterns-code-review`, `code-review`, `simplify`, `engineering:documentation`. `security-review` could not run (see the skills log).
**Result:** type check 0 errors; 283 tests pass; all 279 pages build; the accessibility check finds no issues in 144 page views.

**Faults found and fixed**

- The URL Extractor never finished if a website dropped the connection part-way through a compressed page.
- The README said git ignored `.env`, but it didn't, so a key could have been committed. None ever was.
- A Host.io lookup of `..` sent the server's token to a different Host.io address.
- The CrUX, Host.io and Logo.dev functions had no time limit, and could show raw error text that includes a key.

**Security policy:** the browser now loads only from the outside addresses listed in `public/_headers`. All 279 pages and 32 article demos were opened with it on, and the controls were clicked on 167 pages covering every collection. Nothing was blocked. It still allows inline scripts, because the pieces are built from them.

### Astro 5 to 7: recommended, as its own piece of work

Tried on a copy outside this folder. The project itself is still on Astro 5.

| | Now (Astro 5) | Trial (Astro 7) |
| --- | --- | --- |
| Advisories | 26: 1 critical, 13 high | 17: 0 critical, 3 high |
| Pages built | 279 | 279 |
| Type check and tests | Pass | Pass |
| Visible wording | | Same, apart from lost spaces on the home page |

**What it takes:** update Astro, its React and Netlify parts, Vite and the Netlify dev plugin; drop `@astrojs/tailwind`, which stops at Astro 5 (Tailwind 3 carries on through the existing `postcss.config.js`); fix the spacing on the home page; use Node 22.23.4 or newer on Netlify.
**Still to check if it goes ahead:** how the pages look and behave in a browser, `npm run dev`, and a Netlify preview.

**Why the remaining high and critical advisories can wait**

- `astro` (critical), `zod`, `zod-to-ts`: the faults need pages made on request, server islands or `define:vars`. This site is static and uses none of them.
- `sharp`, `domutils`, `css-select`: run only during the build, on Mike's own files.
- `@netlify/dev`, `functions-dev`, `images`, `zip-it-and-ship-it`, `extract-zip`, `ipx`, `toml`: used only by `npm run dev`.
- `tar`: unpacks Netlify's own build tools. Its fix is a major version those tools don't accept yet, so it stays after the upgrade too.

**Not tested:** live data from CurrencyFreaks, GeoDB, weather, air quality, CrUX, Host.io and Logo.dev, because the keys are not on this computer; the policy on Netlify itself; Morse hardware keys; browsers other than Chrome.
**Older faults left alone:** the "Retroscope" button on Vanta "Net" gives an error, and NASA refuses the map's population layer.

---

## Skills log

Only skills actually used are listed here.

| Sprint | Skill | Used for | Result |
| --- | --- | --- | --- |
| Planning | `security-patterns-code-review` | Checking API functions, embedded pages, scripts and headers | Set the Sprint 1 list |
| Planning | `detect-code-smells` | Finding duplicate, oversized and unused code | Set the Sprint 2 list |
| 1 | `security-patterns-code-review` | Checklist for the API function changes and a manual review of the full diff | Found three more functions that answered other websites; fixed |
| 1 | `testing-patterns` | Writing the API function tests | 15 tests failed on the old code; all 35 pass now |
| 1 | `security-review` | Attempted, did not run | Needs a git reference this copy of the repo lacks; the manual review replaced it |
| 2 | `refactor` | Order of work for the clean-up. Its branch and commit steps were left out, because Mike handles git | One list, shared viewers, smaller files |
| 2 | `refactor-moving-features` | Moving Morse Code and the small tools out of `ToolsViewer.tsx`, and all names into one list | `ToolsViewer.tsx` (2,498 lines) is no longer used |
| 2 | `refactor-simplifying-conditionals` | Replacing the condition chains in `[subId].astro` | 500 lines to 95 |
| 2 | `simplify` | Review of the finished Sprint 2 changes | Removed a list kept in three places, duplicate buttons and four copies of an icon |
| 3 | `refactor-organizing-data` | Moving colours, sizes and the header height (written by hand in 20 places) into one set of named values | One file now controls the look, for light and dark |
| 3 | `simplify` | Its checklist, used for a review of the finished Sprint 3 changes | One shared easing value; dead code removed from the header; page-change code and breadcrumbs moved into their own files |
| 4 | `performance-anti-patterns` | Its checklist, used while building the home page | Still pictures instead of live pieces, in several sizes and loaded as you scroll; no constantly running animation |
| 4 | `simplify` | Review of the finished Sprint 4 changes | Breadcrumbs and home page share one piece lookup; one site-wide rule keeps links clear of the header |
| 5 | `typescript-review-patterns` | Checklist while writing the shared piece controls | Full screen is properly typed, with no `any`; loading errors are shown; sound is paused on leaving the music player |
| 5 | `simplify` | Review of the finished Sprint 5 changes | One page wrapper instead of five copies; a leftover rule that blocked clicks removed; unused dropdown parts and the unused card part deleted |
| 6 | `performance-anti-patterns` | Checklist for what each page downloads | Map 11 MB to 0.5 MB; 12 code languages loaded instead of every one; nothing heavy sent to phones that can't show it; one package removed |
| 6 | `simplify` | Review of the finished Sprint 6 changes | Six copies of a music slider became one list; unused counters removed |
| 7 | `security-patterns-code-review` | Checklist for a manual security review of all the changes | `.env` not ignored by git; a Host.io lookup that reached the wrong address; functions that could show a key in an error |
| 7 | `security-review` | Attempted again, did not run | Same missing git reference as in Sprint 1; the manual review replaced it |
| 7 | `code-review` | Two passes over all the uncommitted changes | The URL Extractor fault, and the security faults above |
| 7 | `simplify` | Its checklist, used on the Sprint 7 changes | Three functions share one set of helpers instead of a copy each |
| 7 | `engineering:documentation` | Updating the README | Removed four libraries no longer used; added setup, project layout, adding a piece and testing the security policy |

---

## Unused files removed in Sprint 2 (approved by Mike)

No page used these 147 files (4.9 MB). After removal, the type check shows 0 errors, all tests pass and the same 279 files build. All are in git history, so any can be brought back.

- `src/assets/` (3): `hero.png`, `react.svg`, `vite.svg`
- `src/components/` (24): `ArchiveSidebar.tsx`, `BackToProjects.tsx`, `BlogArticleWireframe.tsx`, `CanyonRunViewer.tsx`, `CarromViewer.tsx`, `CathedralViewer.tsx`, `ChessViewer.tsx`, `ChromatophoresViewer.tsx`, `ClawdiaViewer.tsx`, `ConformalMapViewer.tsx`, `Critter01Viewer.tsx`, `CssInsectsViewer.tsx`, `DiamondVesselViewer.tsx`, `GamesViewer.tsx`, `GreatWhiteViewer.tsx`, `ListenToWikipediaViewer.tsx`, `N1StarfighterViewer.tsx`, `PipViewer.tsx`, `RockfallViewer.tsx`, `T6JediShuttleViewer.tsx`, `TerrainViewer.tsx`, `ToolsViewer.tsx`, `VantaViewer.tsx`, `VoronoiViewer.tsx`
- `src/components/chess/` (7): `CapturedPieces.tsx`, `ChessBoard3D.tsx`, `ChessPiece3D.tsx`, `ChessPieceFantasy3D.tsx`, `ChessPieceSciFi3D.tsx`, `GamePanel.tsx`, `MoveHistory.tsx`
- `src/components/gradient-lab/` (9): `CodeOutput.tsx`, `ColourPicker.tsx`, `DirectionPicker.tsx`, `FormatSelector.tsx`, `GradientDesigner.tsx`, `GradientLabLoader.tsx`, `GradientPreview.tsx`, `GradientShowcase.tsx`, `StyleSelector.tsx`
- `src/components/palette-perfector/` (3): `ColorCard.tsx`, `HeroSection.tsx`, `PaletteGrid.tsx`
- `src/components/ui/` (1): `label.tsx`
- `src/data/` (83): `all-you-twin.html`, `categoryIndexData.ts`, `cathedral-disco.html`, `cathedral-glass.html`, `cathedral-hyperion.html`, `cathedral-latent.html`, `cathedral-lattice.html`, `cathedral-lost.html`, `cathedral-lucent.html`, `cathedral-lumen.html`, `chromatophores-01.html`, `chromatophores-02.html`, `chromatophores-03.html`, `chromatophores-04.html`, `conformal-map-bloom.html`, `conformal-map-cosmos.html`, `conformal-map-engraving.html`, `conformal-map-sunrise.html`, `conformal-map-turtles.html`, `critter01-wireframe-bee.html`, `critter01-wireframe-butterfly.html`, `critter01-wireframe-fly.html`, `critter01-wireframe-locust.html`, `critter01-wireframe-mosquito.html`, `critter01-wireframe-scorpion.html`, `critter01-wireframe-spider.html`, `css-beetle.html`, `css-bluebottle.html`, `css-dragonfly.html`, `css-ladybird.html`, `gutindex.html`, `mockData.ts`, `nomo-chant.html`, `numerous-under-one.html`, `planet-work.html`, `robohash-loader.html`, `sh-101.html`, `skoodu.html`, `symbol-hg.html`, `terrain-hexagonal-plane.html`, `terrain-infinite-flyover-01.html`, `terrain-infinite-flyover-02.html`, `terrain-mountain-ridges.html`, `terrain-simple-flyover.html`, `terrain-simple-polygon.html`, `tools-binaryjazz.html`, `tools-colour-palette.html`, `tools-crux-api.html`, `tools-currency-freaks.html`, `tools-cut-up-machine.html`, `tools-geo-db.html`, `tools-horoscope.html`, `tools-host-io.html`, `tools-html-entity-escaper.html`, `tools-logo-dev.html`, `tools-morse-code.html`, `tools-phonetic-alphabet.html`, `tools-prismjs.html`, `tools-robohash.html`, `tools-semaphore.html`, `tools-text-mixer.html`, `tools-toki-pona.html`, `tools-url-extractor.html`, `tools-web-speech-api.html`, `torque-region.html`, `tumbler-garden.html`, `vantajs-birds.html`, `vantajs-cells.html`, `vantajs-clouds.html`, `vantajs-dots.html`, `vantajs-globe.html`, `vantajs-halo.html`, `vantajs-net.html`, `vantajs-rings.html`, `vantajs-topology.html`, `vantajs-trunk.html`, `vantajs-waves.html`, `voronoi-001.html`, `voronoi-002.html`, `voronoi-003.html`, `voronoi-004.html`, `voronoi-005.html`, `zones.html`
- `src/data/games/` (6): `anagrams.html`, `apache.html`, `asteroids.html`, `connect-4.html`, `rockfall.html`, `speak-and-math.html`
- `src/hooks/carrom/` (1): `useGameSounds.ts`
- `src/hooks/chess/` (2): `useChessGame.ts`, `useStockfish.ts`
- `src/hooks/` (1): `usePalette.ts`
- `src/lib/gradient-lab/` (1): `utils.ts`
- `src/lib/insect/` (5): `insect-exporter.ts`, `insect-sockets.ts`, `insect-store.ts`, `insect-types.ts`, `part-refs.ts`
- `src/types/chess/` (1): `chess.ts`

**Packages removed with them (10):** `@react-spring/three`, `@react-three/drei`, `@react-three/fiber`, `chess.js`, `next-themes`, `sonner`, `three`, `tone`, `vanta`, `@types/three`. Nothing else in the project imported them; the embedded pieces carry their own copies.

**Kept, because this is their only copy outside git history:** `src/data/tools-satu-dua-tiga.html` (an Indonesian counting lesson that isn't on the site), and the Great White, Pip and Robot Dance loaders (`GreatWhiteLoader.tsx` and `.css`, `PipLoader.tsx` and `.css`, `RobotDanceLoader.astro`).
