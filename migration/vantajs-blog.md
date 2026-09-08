# Instructions for AI Agent

You are tasked with migrating this blog post about VantaJS to a new website. 
Below is the full markdown content of the original blog post.

Important requirements for this migration:
1. The original blog post embeds a working, interactive VantaJS gallery using an iframe. 
2. The full HTML, CSS, and JS source code for this interactive gallery is provided at the very end of this document under the "## Full Source Code" heading.
3. You must extract this source code and either:
   a) Host it as a separate HTML file on the new website and embed it via an iframe (just like the original `src="/blog/vantajs-gallery.html"`).
   b) Or, convert it into a native component (e.g., React, Vue, Astro, etc.) suitable for the new website's framework.
4. The blog post contains relative links and iframe sources (e.g., `/blog/vantajs-gallery.html`). Please update these paths to match the routing structure of the new website.

---

## VantaJS

There is a particular genre of JavaScript library that earns its reputation not through raw technical complexity but through an immediately legible sense of delight. [VantaJS](https://www.vantajs.com/) is firmly in that category. A handful of script tags and three lines of initialisation and your page has a living, breathing animated background that responds to mouse movement, touch and gyroscope input. The hard labour of WebGL is entirely hidden away.

Below is our live gallery. Use the menu button in the lower-left corner to switch between effects. The **Retroscope** button in the lower-right is, as we will explain shortly, a bit of fun.

<div style="width: 100%; height: 500px; border-radius: 12px; overflow: hidden; border: 1px solid rgba(255,255,255,0.1); margin: 3rem 0;">
    <iframe src="/blog/vantajs-gallery.html" style="width: 100%; height: 100%; border: none;"></iframe>
</div>

## What is VantaJS?

VantaJS is an open-source JavaScript library created by [Teng Bao](https://github.com/tengbao/vanta) that renders animated WebGL backgrounds directly into any HTML element on a page. It is built on top of [Three.js](https://threejs.org/) for its 3D effects and optionally uses [p5.js](https://p5js.org/) for effects that require its drawing primitives. The library abstracts the considerable complexity of both into a simple, declarative API.

The project lives at **[vantajs.com](https://www.vantajs.com/)** where you can preview all available effects with live sliders, and the full source code is on **[GitHub at tengbao/vanta](https://github.com/tengbao/vanta)**.

### What makes it different

Most canvas background libraries require you to manage an animation loop, handle resize events, construct geometry and write shader code yourself. VantaJS handles all of that internally. You provide a target element and an options object. The library instantiates a Three.js scene, attaches a renderer, builds the geometry for the chosen effect, registers pointer and touch listeners, and starts the animation loop. When you are finished with it you call `effect.destroy()` and the library tears everything down cleanly.

The interaction model is also worth noting. Many effects respond to mouse position by gently biasing the camera or particle velocities towards the cursor. On mobile, gyroscope data is optionally used instead. This gives VantaJS backgrounds a quality that static images and CSS gradients simply cannot replicate: they feel aware of the viewer.

### The available effects

The gallery covers twelve of the library's primary effects. Three.js powers most of them; Trunk and Topology additionally rely on p5.js for their organic drawing behaviour.

- **Clouds** — a rolling sky rendered as a WebGL shader with controllable sun position, cloud density and atmospheric colour grading
- **Waves** — a displaced plane mesh that simulates ocean surface movement with adjustable wave height and speed
- **Fog** — a layered volumetric fog shader with highlight, midtone, lowlight and base colour channels
- **Cells** — a Voronoi-like cellular texture that shifts and recolours over time
- **Rings** — a set of concentric torus geometries that orbit and pulse
- **Halo** — a glowing ring of light with configurable amplitude and scale
- **Globe** — a rotating wireframe sphere with a network of arcing connections
- **Net** — a proximity-based edge graph where nodes draw lines to neighbours within a set distance
- **Dots** — an instanced particle field that reacts to the pointer
- **Birds** — a flocking simulation using Reynolds steering behaviour across a configurable population
- **Trunk** — a branching tree structure drawn with p5.js, regenerating its form on palette changes
- **Topology** — an undulating contour map rendered in p5.js

---

## Code Breakdown

### Loading dependencies from CDN

The file loads all its dependencies before the closing `</head>` tag using `<script>` tags pointing to jsDelivr and Cloudflare.

```html
<script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r134/three.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/vanta@0.5.24/dist/vanta.clouds.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/vanta@0.5.24/dist/vanta.waves.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/vanta@0.5.24/dist/vanta.rings.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/vanta@0.5.24/dist/vanta.birds.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/vanta@0.5.24/dist/vanta.fog.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/vanta@0.5.24/dist/vanta.globe.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/vanta@0.5.24/dist/vanta.net.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/vanta@0.5.24/dist/vanta.cells.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/vanta@0.5.24/dist/vanta.dots.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/vanta@0.5.24/dist/vanta.halo.min.js"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/p5.js/1.1.9/p5.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/vanta@0.5.24/dist/vanta.trunk.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/vanta@0.5.24/dist/vanta.topology.min.js"></script>
```

Three.js must be loaded first because every VantaJS effect script expects `THREE` to already exist on `window` when it evaluates. Each VantaJS effect is a separate bundle — you only load what you actually use. p5.js is loaded before `trunk` and `topology` because those two effects reach for `window.p5` at initialisation time. The version pins (`@0.5.24` and `r134`) are intentional: newer Three.js releases have introduced breaking changes to the buffer attribute API that certain Vanta effects have not yet caught up with.

### CSS custom properties and palette switching

The stylesheet uses CSS custom properties to describe the entire visual language of the UI. Two sets of values are defined: a default white-on-dark theme and an overriding set that activates when `body.retro` is present.

```css
:root {
    --ui-fg: #ffffff;
    --ui-line: rgba(255, 255, 255, 0.32);
    --ui-panel: rgba(8, 12, 18, 0.58);
    --ui-hot: rgba(255, 255, 255, 0.16);
    --ui-glow: rgba(20, 136, 204, 0.45);
    --mono: ui-monospace, SFMono-Regular, "SF Mono", Menlo, Consolas, "Courier New", monospace;
}

body.retro {
    --ui-fg: #8affa0;
    --ui-line: rgba(138, 255, 160, 0.55);
    --ui-panel: rgba(2, 14, 6, 0.72);
    --ui-hot: rgba(138, 255, 160, 0.16);
    --ui-glow: rgba(138, 255, 160, 0.4);
}
```

Every button, panel, border and glow in the UI reads from these variables rather than from hard-coded colour values. This means that toggling a single class on `<body>` reprograms the entire interface from white to phosphor green in a single paint. The cascade does the work; no JavaScript loops through DOM elements touching individual `style` attributes.

### The Vanta element and its transition

The `#vanta` div is the render target. Three.js will append a `<canvas>` element inside it and drive all GPU output to that canvas.

```css
#vanta {
    position: fixed;
    inset: 0;
    touch-action: none;
    background: #000;
    filter: none;
    opacity: 1;
    transition: filter 0.6s ease, opacity 0.28s ease, background-color 0.6s ease;
}

body.retro #vanta {
    filter: grayscale(1) sepia(1) hue-rotate(75deg) saturate(6) brightness(0.9) contrast(1.25);
}

#vanta.swapping {
    opacity: 0;
}
```

Two distinct transitions operate here. When switching between effects, the JavaScript adds the `swapping` class which drops `opacity` to zero in 280ms, mounts the new effect, then removes the class so the canvas fades back in. This prevents the viewer from seeing the geometry construction flash on screen.

The Retroscope palette shift is handled entirely in CSS using a stacked `filter` chain on `body.retro #vanta`. `grayscale(1)` strips all colour from the WebGL output, `sepia(1)` adds warm tones, `hue-rotate(75deg)` swings those tones into green, and `saturate(6) brightness(0.9) contrast(1.25)` push the result towards that acid-green phosphor character. The 0.6s `transition` on `filter` means the palette change sweeps in gradually rather than cutting.

### The CRT overlay

The Retroscope effect goes beyond a colour filter. A dedicated `.crt` layer sits above the Vanta canvas at `z-index: 5`, invisible by default and fading to `opacity: 1` when `body.retro` is set.

```html
<div class="crt" aria-hidden="true">
    <div class="grain"></div>
    <div class="scanlines"></div>
    <div class="beam"></div>
    <div class="vignette"></div>
    <div class="flicker"></div>
</div>
```

Each child div contributes a distinct layer of the CRT illusion.

### Grain

```css
.grain {
    position: fixed;
    top: -50%;
    left: -50%;
    width: 200%;
    height: 200%;
    background-image: url("data:image/svg+xml,...");
    opacity: 0.05;
    mix-blend-mode: overlay;
    animation: grainMove 0.5s steps(3) infinite;
}
```

The grain texture is a data URI containing an inline SVG that uses the `feTurbulence` filter to generate fractal noise. The element is sized at 200% of the viewport in each dimension so that the `grainMove` animation can shift it by small random percentages without revealing any edges. `steps(3)` gives the animation a jittery, filmstrip quality rather than smooth motion. `mix-blend-mode: overlay` composites the noise onto whatever is below it, making it visible on mid-tones while preserving shadows and highlights.

### Scanlines

```css
.scanlines {
    position: fixed;
    inset: 0;
    background: repeating-linear-gradient(
        to bottom,
        rgba(0, 0, 0, 0)    0px,
        rgba(0, 0, 0, 0)    1px,
        rgba(0, 0, 0, 0.35) 2px,
        rgba(0, 0, 0, 0.35) 3px
    );
    mix-blend-mode: multiply;
}
```

A `repeating-linear-gradient` draws alternating 1px transparent and 1px semi-opaque bands across the full screen. This replicates the discrete horizontal lines of a cathode ray tube display. `mix-blend-mode: multiply` means the dark bands only darken what is behind them; they do not add any colour of their own.

### The beam sweep

```css
.beam {
    position: fixed;
    left: 0;
    right: 0;
    top: -3px;
    height: 3px;
    background: linear-gradient(to right, transparent, rgba(140, 255, 170, 0.55), transparent);
    filter: blur(1px);
    mix-blend-mode: screen;
    animation: sweep 9s linear infinite;
}

@keyframes sweep {
    0%   { top: -3px; }
    100% { top: 100%; }
}
```

This is the detail that sells the CRT illusion. A 3px high strip of green-tinted light travels from the top of the screen to the bottom over nine seconds on a perfectly linear timing curve, looping immediately. `mix-blend-mode: screen` makes it additive: it brightens whatever it passes over without obscuring it. The slight `blur(1px)` softens the hard edge into something that reads as an electron beam rather than a CSS rectangle.

### Vignette and flicker

```css
.vignette {
    position: fixed;
    inset: 0;
    background: radial-gradient(ellipse at center, rgba(0,0,0,0) 50%, rgba(0,0,0,0.7) 100%);
}

@keyframes flicker {
    0%, 92%, 96%, 100% { background: rgba(0, 0, 0, 0); }
    93%  { background: rgba(120, 255, 160, 0.05); }
    94%  { background: rgba(0, 0, 0, 0.08); }
    95%  { background: rgba(120, 255, 160, 0.03); }
}
```

The vignette is a static radial gradient that darkens the corners of the screen, giving the illusion of the curved glass edges of an old monitor. The `.flicker` element is transparent for most of its 6-second keyframe cycle but fires a rapid three-frame brightness fluctuation between 92% and 96% of the cycle. This irregularity is what makes the Retroscope feel inhabited rather than merely themed.

### The EFFECTS configuration array

Inside `DOMContentLoaded`, all twelve effects are described as plain objects in an array. Each entry carries enough information to mount and style the effect in both palette modes without any switch statements or conditionals scattered through the logic.

```javascript
var EFFECTS = [
    {
        id: 'clouds', label: 'Clouds', ctor: 'CLOUDS',
        base: { speed: 1 },
        normal: {
            skyColor: 0x1488cc, cloudColor: 0x6dd5fa, cloudShadowColor: 0x183550,
            sunColor: 0xff9919, sunGlareColor: 0xff6633, sunlightColor: 0xff9933
        },
        retro: {
            skyColor: 0x020805, cloudColor: 0x2fae55, cloudShadowColor: 0x000000,
            sunColor: 0x8affa0, sunGlareColor: 0xffffff, sunlightColor: 0x8affa0
        },
        bg: { normal: '#1488cc', retro: '#04120a' }
    },
    // ...and eleven more
];
```

Each object has:

- **`id`** — a stable string identifier used to select the effect
- **`label`** — the display name rendered in the menu
- **`ctor`** — the key on the global `VANTA` object, e.g. `VANTA['CLOUDS']`
- **`base`** — options passed to the constructor that apply regardless of palette
- **`normal`** — options representing the effect's default colour scheme. For effects without an explicit `normal` key, the code reads live values back from the instantiated effect immediately after mounting
- **`retro`** — the replacement colours for Retroscope mode, always in the phosphor-green palette
- **`bg`** — the `background-color` to set on `#vanta` for each mode, visible in the 280ms swap window before Three.js fills the canvas

The effects that use p5.js carry two additional flags:

```javascript
{
    id: 'trunk', label: 'Trunk', ctor: 'TRUNK',
    needsP5: true,
    restartOnPalette: true,
    // ...
}
```

`needsP5: true` tells the `available()` guard function to check that `window.p5` is defined before allowing the effect to be used. `restartOnPalette: true` marks that `setOptions` alone is not enough to repaint p5.js-based effects — the effect must be fully restarted to pick up new colours because p5.js draws onto its own canvas imperatively rather than reading from a reactive state.

### Checking availability and building the menu

```javascript
function available(e) {
    return !!VANTA[e.ctor] && (!e.needsP5 || typeof window.p5 !== 'undefined');
}

EFFECTS.forEach(function (e) {
    var b = document.createElement('button');
    b.type = 'button';
    b.role = 'menuitemradio';
    b.dataset.id = e.id;
    b.setAttribute('aria-checked', 'false');
    b.innerHTML = '<span class="dot" aria-hidden="true"></span>' +
        '<span class="lbl">' + e.label + '</span>';
    if (!available(e)) {
        b.disabled = true;
        b.title = e.label + " didn't load";
    } else {
        b.addEventListener('click', function () { select(e.id); });
    }
    menuList.appendChild(b);
});
```

The menu is built dynamically from the `EFFECTS` array rather than hardcoded in HTML. Each button is given a `role="menuitemradio"` for screen reader semantics and `aria-checked` to indicate the currently active selection. If an effect's script failed to load (a network error, for instance), the corresponding button is rendered as `disabled` with a `title` tooltip explaining why. The UI degrades gracefully — the rest of the effects remain fully functional.

### The console noise suppressor

A small self-invoking function patches `console.warn` before any effects are mounted.

```javascript
(function () {
    var NOISE = 'THREE.BufferAttribute: .length has been deprecated';
    var warn = console.warn.bind(console);
    console.warn = function (msg) {
        if (typeof msg === 'string' && msg.indexOf(NOISE) === 0) return;
        warn.apply(null, arguments);
    };
})();
```

Three.js r134 emits a deprecation warning about `.length` on `BufferAttribute` objects. This warning is a known, harmless artefact of using that particular version with VantaJS. Rather than pollute the browser console with dozens of repeated messages during development and in production, the patch intercepts any call to `console.warn` and silently drops the specific message whilst passing everything else through to the original function unchanged. The bound reference `warn` is stored before patching so nothing else is broken.

### Mounting an effect

```javascript
function mount(id) {
    var next = EFFECTS.filter(function (e) { return e.id === id; })[0];
    if (!next || !VANTA[next.ctor]) return;

    if (effect) {
        try { effect.destroy(); } catch (err) { }
        effect = null;
    }

    var opts = Object.assign({}, COMMON, next.base);
    try {
        effect = VANTA[next.ctor](opts);
    } catch (err) {
        console.error('[gallery] ' + next.label + ' failed to start:', err);
        effect = null;
        return;
    }
    def = next;

    if (!def.normalResolved) {
        def.normalResolved = def.normal || Object.keys(def.retro).reduce(function (acc, k) {
            acc[k] = effect.options[k];
            return acc;
        }, {});
    }

    Array.prototype.forEach.call(menuList.children, function (b) {
        b.setAttribute('aria-checked', String(b.dataset.id === id));
    });

    applyMode(true);
}
```

`mount` is the core function. It first destroys any currently running effect, wrapping the call in a `try/catch` because certain effects can throw during teardown if Three.js has already cleaned up their internal renderer. It then constructs the options object with `Object.assign`, merging the shared `COMMON` properties — the target element, pointer controls and minimum dimensions — with the effect-specific `base` options.

The `normalResolved` logic is worth unpacking. Some effects in the gallery have explicit `normal` colour sets defined in the configuration. Others do not — their Retroscope palette is derived entirely from the colours they use by default. For those effects, the code reads the current values directly from `effect.options` (the live options object VantaJS exposes) immediately after mounting and stores them as `normalResolved`. This means switching back from Retroscope to normal mode has something concrete to restore, regardless of whether the developer specified a `normal` palette for that effect.

### Switching with a crossfade

```javascript
function select(id) {
    openMenu(false);
    if (swapping || (def && def.id === id)) return;
    swapping = true;
    vantaEl.classList.add('swapping');
    setTimeout(function () {
        mount(id);
        vantaEl.classList.remove('swapping');
        swapping = false;
    }, 260);
}
```

`select` guards against re-selecting the current effect and against triggering a second swap whilst one is already in progress with the `swapping` boolean. It adds the `swapping` class to trigger the CSS opacity transition to zero, waits 260ms for that transition to complete, mounts the new effect, then removes the class so the canvas fades back to full opacity. The menu is closed before the swap begins so the user never sees the half-constructed state.

### Applying palette mode

```javascript
function applyMode(justMounted) {
    document.body.classList.toggle('retro', isRetro);
    if (effect && def) {
        effect.setOptions(isRetro ? def.retro : def.normalResolved);
        if (def.restartOnPalette && !(justMounted && !isRetro)) {
            try { effect.restart(); } catch (err) {
                console.error('[gallery] restart failed:', err);
            }
        }
        vantaEl.style.backgroundColor = isRetro ? def.bg.retro : def.bg.normal;
    }
    retroLbl.textContent = isRetro ? 'Normal' : 'Retroscope';
    retroBtn.setAttribute('aria-pressed', String(isRetro));
}
```

`applyMode` is called both when the Retroscope button is clicked and at the end of every `mount` call. It toggles `body.retro`, which cascades the CSS variable overrides and activates the CRT overlay. It then calls `effect.setOptions()` with the appropriate colour set. For p5.js-based effects the `restartOnPalette` flag triggers `effect.restart()` — but only when not in the initial mount of a normal-palette state, which the `justMounted && !isRetro` guard prevents. Finally it updates the button's label and `aria-pressed` attribute so the interface honestly reflects the current state.

### Hover ripple and pointer tracking

The menu uses a throttled `pointermove` listener to track cursor position for a radial gradient spotlight on each button.

```javascript
menuList.addEventListener('pointermove', function (ev) {
    if (ev.pointerType !== 'mouse') return;
    var b = ev.target.closest && ev.target.closest('button');
    if (!b || b.disabled) return;
    hoverPending = { el: b, x: ev.clientX, y: ev.clientY };
    if (!hoverFrame) hoverFrame = requestAnimationFrame(flushHover);
});

function flushHover() {
    hoverFrame = 0;
    if (!hoverPending) return;
    var r = hoverPending.el.getBoundingClientRect();
    hoverPending.el.style.setProperty('--mx', (hoverPending.x - r.left) + 'px');
    hoverPending.el.style.setProperty('--my', (hoverPending.y - r.top) + 'px');
    hoverPending = null;
}
```

Rather than updating CSS custom properties on every `pointermove` event (which fires many times per frame), the handler stores the pending update and schedules a single `requestAnimationFrame` flush. This means the DOM write happens at most once per frame, aligned with the browser's rendering pipeline. The `--mx` and `--my` properties feed the radial gradient in the button's `::before` pseudo-element, which follows the cursor inside the button's bounding box to create a spotlight-style hover glow. There is also a `rowScan` keyframe animation triggered on hover that sweeps a brighter strip horizontally across the button — a subtle echo of the CRT beam in the interface chrome itself.

### Cleanup on page hide

```javascript
window.addEventListener('pagehide', function () {
    if (effect) { try { effect.destroy(); } catch (err) { } effect = null; }
});
```

`pagehide` is preferred over `unload` for back-forward cache compatibility. When the user navigates away, the active VantaJS effect is destroyed, releasing the WebGL context and cancelling the animation frame loop. Leaving a WebGL context open on a hidden page can prevent the browser from reclaiming GPU memory, so this cleanup is important rather than cosmetic.

---

## The Retroscope: A Bit of Fun

The Retroscope mode was entirely a bit of fun. The practical brief was to build a gallery demonstrating VantaJS effects. The addition of a CRT palette mode was not in any requirements document.

The idea was simple: what would these fluid, GPU-rendered, thoroughly modern animations look like if you viewed them through the screen of a 1985 green-phosphor terminal? The answer, it turns out, is rather good. The Waves effect in particular becomes something strange and almost threatening in monochrome green. The Birds flocking simulation looks like a radar sweep. The Fog becomes genuinely eerie.

The implementation was a discipline in not reaching for canvas or WebGL. Everything in the CRT overlay is CSS: gradients for scanlines and vignette, a data URI SVG filter for grain, a moving linear gradient for the beam and keyframes for the flicker. The colour transformation is a single stacked `filter` property on the Vanta canvas. The palette switching in the VantaJS effects themselves is handled via `setOptions()` — the API VantaJS exposes precisely for this purpose. No pixels were hurt in the production of the Retroscope.

---

## Full Source Code

The complete source for the gallery is reproduced below. Save it as a single `.html` file, open it in any modern browser with an internet connection, and all twelve effects will be available immediately.

```html
<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />
    <meta name="theme-color" content="#04120a" />
    <title>VantaJS: Gallery</title>

    <script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r134/three.min.js"></script>
    <script src="https://cdn.jsdelivr.net/npm/vanta@0.5.24/dist/vanta.clouds.min.js"></script>
    <script src="https://cdn.jsdelivr.net/npm/vanta@0.5.24/dist/vanta.waves.min.js"></script>
    <script src="https://cdn.jsdelivr.net/npm/vanta@0.5.24/dist/vanta.rings.min.js"></script>
    <script src="https://cdn.jsdelivr.net/npm/vanta@0.5.24/dist/vanta.birds.min.js"></script>
    <script src="https://cdn.jsdelivr.net/npm/vanta@0.5.24/dist/vanta.fog.min.js"></script>
    <script src="https://cdn.jsdelivr.net/npm/vanta@0.5.24/dist/vanta.globe.min.js"></script>
    <script src="https://cdn.jsdelivr.net/npm/vanta@0.5.24/dist/vanta.net.min.js"></script>
    <script src="https://cdn.jsdelivr.net/npm/vanta@0.5.24/dist/vanta.cells.min.js"></script>
    <script src="https://cdn.jsdelivr.net/npm/vanta@0.5.24/dist/vanta.dots.min.js"></script>
    <script src="https://cdn.jsdelivr.net/npm/vanta@0.5.24/dist/vanta.halo.min.js"></script>
    <script src="https://cdnjs.cloudflare.com/ajax/libs/p5.js/1.1.9/p5.min.js"></script>
    <script src="https://cdn.jsdelivr.net/npm/vanta@0.5.24/dist/vanta.trunk.min.js"></script>
    <script src="https://cdn.jsdelivr.net/npm/vanta@0.5.24/dist/vanta.topology.min.js"></script>

    <style>
        :root {
            --ui-fg: #ffffff;
            --ui-line: rgba(255, 255, 255, 0.32);
            --ui-panel: rgba(8, 12, 18, 0.58);
            --ui-hot: rgba(255, 255, 255, 0.16);
            --ui-glow: rgba(20, 136, 204, 0.45);
            --mono: ui-monospace, SFMono-Regular, "SF Mono", Menlo, Consolas, "Courier New", monospace;
            --gap: 16px;
            --safe-b: max(16px, env(safe-area-inset-bottom));
            --safe-l: max(16px, env(safe-area-inset-left));
            --safe-r: max(16px, env(safe-area-inset-right));
        }

        body.retro {
            --ui-fg: #8affa0;
            --ui-line: rgba(138, 255, 160, 0.55);
            --ui-panel: rgba(2, 14, 6, 0.72);
            --ui-hot: rgba(138, 255, 160, 0.16);
            --ui-glow: rgba(138, 255, 160, 0.4);
        }

        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }

        html,
        body {
            width: 100%;
            height: 100%;
            overflow: hidden;
            overscroll-behavior: none;
            background: #000;
            font-family: var(--mono);
            -webkit-tap-highlight-color: transparent;
            -webkit-text-size-adjust: 100%;
        }

        #vanta {
            position: fixed;
            inset: 0;
            touch-action: none;
            background: #000;
            filter: none;
            opacity: 1;
            transition: filter 0.6s ease, opacity 0.28s ease, background-color 0.6s ease;
        }

        body.retro #vanta {
            filter: grayscale(1) sepia(1) hue-rotate(75deg) saturate(6) brightness(0.9) contrast(1.25);
        }

        #vanta.swapping {
            opacity: 0;
        }

        .crt {
            position: fixed;
            inset: 0;
            pointer-events: none;
            opacity: 0;
            z-index: 5;
            transition: opacity 0.6s ease;
        }

        body.retro .crt {
            opacity: 1;
        }

        .grain {
            position: fixed;
            top: -50%;
            left: -50%;
            width: 200%;
            height: 200%;
            background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
            opacity: 0.05;
            mix-blend-mode: overlay;
            animation: grainMove 0.5s steps(3) infinite;
        }

        .scanlines {
            position: fixed;
            inset: 0;
            background: repeating-linear-gradient(to bottom,
                    rgba(0, 0, 0, 0) 0px,
                    rgba(0, 0, 0, 0) 1px,
                    rgba(0, 0, 0, 0.35) 2px,
                    rgba(0, 0, 0, 0.35) 3px);
            mix-blend-mode: multiply;
        }

        .beam {
            position: fixed;
            left: 0;
            right: 0;
            top: -3px;
            height: 3px;
            background: linear-gradient(to right, transparent, rgba(140, 255, 170, 0.55), transparent);
            filter: blur(1px);
            mix-blend-mode: screen;
            animation: sweep 9s linear infinite;
        }

        .vignette {
            position: fixed;
            inset: 0;
            background: radial-gradient(ellipse at center, rgba(0, 0, 0, 0) 50%, rgba(0, 0, 0, 0.7) 100%);
        }

        .flicker {
            position: fixed;
            inset: 0;
            animation: flicker 6s infinite;
        }

        @keyframes sweep {
            0% {
                top: -3px;
            }

            100% {
                top: 100%;
            }
        }

        @keyframes grainMove {
            0% {
                transform: translate(0, 0);
            }

            33% {
                transform: translate(-4%, 5%);
            }

            66% {
                transform: translate(3%, -4%);
            }

            100% {
                transform: translate(0, 0);
            }
        }

        @keyframes flicker {

            0%,
            100% {
                background: rgba(0, 0, 0, 0);
            }

            92% {
                background: rgba(0, 0, 0, 0);
            }

            93% {
                background: rgba(120, 255, 160, 0.05);
            }

            94% {
                background: rgba(0, 0, 0, 0.08);
            }

            95% {
                background: rgba(120, 255, 160, 0.03);
            }

            96% {
                background: rgba(0, 0, 0, 0);
            }
        }

        .controls {
            position: fixed;
            z-index: 20;
            left: var(--safe-l);
            right: var(--safe-r);
            bottom: var(--safe-b);
            display: flex;
            align-items: flex-end;
            justify-content: space-between;
            gap: 12px;
            pointer-events: none;
        }

        .controls>* {
            pointer-events: auto;
        }

        button {
            font-family: var(--mono);
            color: var(--ui-fg);
            background: var(--ui-panel);
            border: 1px solid var(--ui-line);
            backdrop-filter: blur(8px);
            -webkit-backdrop-filter: blur(8px);
            cursor: pointer;
            touch-action: manipulation;
            transition: background 0.25s ease, color 0.25s ease,
                border-color 0.25s ease, box-shadow 0.25s ease, transform 0.2s ease;
        }

        button:focus-visible {
            outline: 2px solid var(--ui-fg);
            outline-offset: 3px;
        }

        #menu-btn {
            width: 56px;
            height: 56px;
            border-radius: 50%;
            position: relative;
            box-shadow: 0 0 28px var(--ui-glow);
            flex: none;
        }

        #menu-btn::before,
        #menu-btn::after {
            content: "";
            position: absolute;
            top: 50%;
            left: 50%;
            width: 20px;
            height: 2px;
            margin: -1px 0 0 -10px;
            background: currentColor;
            transition: transform 0.28s cubic-bezier(0.2, 0.8, 0.3, 1);
        }

        #menu-btn::after {
            transform: rotate(90deg);
        }

        #menu-btn[aria-expanded="true"]::before {
            transform: rotate(135deg);
        }

        #menu-btn[aria-expanded="true"]::after {
            transform: rotate(45deg);
        }

        #retro-btn {
            min-height: 48px;
            padding: 0 20px;
            border-radius: 999px;
            font-size: 13px;
            font-weight: 700;
            letter-spacing: 0.1em;
            text-transform: uppercase;
            display: inline-flex;
            align-items: center;
            gap: 10px;
            box-shadow: 0 0 28px var(--ui-glow);
        }

        #retro-btn .lamp {
            width: 8px;
            height: 8px;
            border-radius: 50%;
            background: currentColor;
            opacity: 0.35;
            transition: opacity 0.25s ease, box-shadow 0.25s ease;
        }

        body.retro #retro-btn .lamp {
            opacity: 1;
            box-shadow: 0 0 10px currentColor;
        }

        @media (hover: hover) {
            .controls button:hover {
                background: var(--ui-hot);
                transform: translateY(-1px);
            }

            #menu-btn:hover,
            #retro-btn:hover {
                box-shadow: 0 0 46px var(--ui-glow);
            }
        }

        button:active {
            transform: scale(0.96);
        }

        #menu {
            position: fixed;
            z-index: 20;
            left: var(--safe-l);
            bottom: calc(var(--safe-b) + 56px + 10px);
            width: 200px;
            max-height: calc(100vh - var(--safe-b) - 56px - 28px);
            overflow-y: auto;
            overscroll-behavior: contain;
            padding: 6px;
            border-radius: 12px;
            background: var(--ui-panel);
            border: 1px solid var(--ui-line);
            backdrop-filter: blur(12px);
            -webkit-backdrop-filter: blur(12px);
            box-shadow: 0 18px 50px rgba(0, 0, 0, 0.45);
            opacity: 0;
            visibility: hidden;
            transform: translateY(10px) scale(0.98);
            transform-origin: bottom left;
            transition: opacity 0.22s ease, transform 0.22s ease, visibility 0.22s;
        }

        #menu.open {
            opacity: 1;
            visibility: visible;
            transform: translateY(0) scale(1);
        }

        #menu {
            scrollbar-width: thin;
            scrollbar-color: #2f8f52 #02110a;
        }

        #menu::-webkit-scrollbar {
            width: 8px;
        }

        #menu::-webkit-scrollbar-track {
            background: #02110a;
            border-radius: 999px;
        }

        #menu::-webkit-scrollbar-thumb {
            background: #2f8f52;
            border: 1px solid #04120a;
            border-radius: 999px;
        }

        #menu::-webkit-scrollbar-thumb:hover {
            background: #8affa0;
        }

        #menu .eyebrow {
            display: block;
            padding: 3px 8px 6px;
            font-size: 9px;
            letter-spacing: 0.18em;
            text-transform: uppercase;
            color: var(--ui-fg);
            opacity: 0.55;
        }

        #menu button {
            --mx: 50%;
            --my: 50%;
            position: relative;
            isolation: isolate;
            overflow: hidden;
            display: flex;
            align-items: center;
            gap: 8px;
            width: 100%;
            min-height: 34px;
            padding: 0 10px;
            border: 0;
            border-radius: 7px;
            background: transparent;
            backdrop-filter: none;
            -webkit-backdrop-filter: none;
            font-size: 13px;
            letter-spacing: 0.04em;
            text-align: left;
            transition: color 0.25s ease, text-shadow 0.25s ease;
        }

        #menu button>* {
            position: relative;
            z-index: 1;
        }

        #menu button::before {
            content: "";
            position: absolute;
            inset: 0;
            z-index: 0;
            opacity: 0;
            background: radial-gradient(76px circle at var(--mx) var(--my),
                    var(--ui-hot), transparent 68%);
            transition: opacity 0.3s ease;
        }

        #menu button::after {
            content: "";
            position: absolute;
            top: 0;
            bottom: 0;
            left: -45%;
            width: 40%;
            z-index: 0;
            opacity: 0;
            background: linear-gradient(90deg, transparent, var(--ui-hot), transparent);
        }

        @keyframes rowScan {
            0% {
                opacity: 0;
                transform: translateX(0);
            }

            20% {
                opacity: 0.55;
            }

            100% {
                opacity: 0;
                transform: translateX(380%);
            }
        }

        @media (hover: hover) and (pointer: fine) {
            #menu button:not(:disabled):hover {
                text-shadow: 0 0 14px var(--ui-glow);
            }

            #menu button:not(:disabled):hover::before,
            #menu button:not(:disabled):focus-visible::before {
                opacity: 1;
            }

            #menu button:not(:disabled):hover::after {
                animation: rowScan 0.55s cubic-bezier(0.4, 0, 0.2, 1);
            }

            #menu button:not(:disabled):hover .dot {
                opacity: 1;
                background: currentColor;
                box-shadow: 0 0 10px currentColor;
            }
        }

        #menu button .dot {
            width: 6px;
            height: 6px;
            border-radius: 50%;
            border: 1px solid currentColor;
            opacity: 0.45;
            flex: none;
            transition: opacity 0.25s ease, background 0.25s ease, box-shadow 0.25s ease;
        }

        #menu button[aria-checked="true"] {
            background: var(--ui-hot);
        }

        #menu button[aria-checked="true"] .dot {
            background: currentColor;
            opacity: 1;
            box-shadow: 0 0 8px currentColor;
        }

        #menu button:disabled {
            opacity: 0.35;
            cursor: not-allowed;
            text-decoration: line-through;
        }

        #menu button:active {
            transform: none;
        }

        @media (max-width: 560px) {
            #menu {
                right: var(--safe-r);
                width: auto;
            }

            #menu .list {
                display: grid;
                grid-template-columns: 1fr 1fr;
                gap: 3px;
            }

            #menu button {
                min-height: 40px;
            }

            #menu .list button:last-child:nth-child(odd) {
                grid-column: 1 / -1;
            }

            #retro-btn {
                padding: 0 16px;
                font-size: 12px;
            }
        }

        @media (max-width: 340px) {
            #retro-btn {
                padding: 0 12px;
                letter-spacing: 0.06em;
            }
        }

        @media (prefers-reduced-motion: reduce) {

            .grain,
            .beam,
            .flicker {
                animation: none;
            }

            #menu button::after {
                animation: none !important;
            }

            * {
                transition-duration: 0.01ms !important;
            }
        }
    </style>
</head>

<body>
    <div id="vanta"></div>

    <div class="crt" aria-hidden="true">
        <div class="grain"></div>
        <div class="scanlines"></div>
        <div class="beam"></div>
        <div class="vignette"></div>
        <div class="flicker"></div>
    </div>

    <nav id="menu" role="menu" aria-label="Animations">
        <span class="eyebrow">Animation</span>
        <div class="list" id="menu-list"></div>
    </nav>

    <div class="controls">
        <button id="menu-btn" type="button" aria-expanded="false" aria-controls="menu"
            aria-label="Choose animation"></button>
        <button id="retro-btn" type="button" aria-pressed="false">
            <span class="lamp" aria-hidden="true"></span>
            <span id="retro-label">Retroscope</span>
        </button>
    </div>

    <script>
        document.addEventListener('DOMContentLoaded', function () {

            var COMMON = {
                el: "#vanta",
                mouseControls: true,
                touchControls: true,
                gyroControls: false,
                minHeight: 200.00,
                minWidth: 200.00
            };

            var EFFECTS = [
                {
                    id: 'clouds', label: 'Clouds', ctor: 'CLOUDS',
                    base: { speed: 1 },
                    normal: {
                        skyColor: 0x1488cc, cloudColor: 0x6dd5fa, cloudShadowColor: 0x183550,
                        sunColor: 0xff9919, sunGlareColor: 0xff6633, sunlightColor: 0xff9933
                    },
                    retro: {
                        skyColor: 0x020805, cloudColor: 0x2fae55, cloudShadowColor: 0x000000,
                        sunColor: 0x8affa0, sunGlareColor: 0xffffff, sunlightColor: 0x8affa0
                    },
                    bg: { normal: '#1488cc', retro: '#04120a' }
                },
                {
                    id: 'waves', label: 'Waves', ctor: 'WAVES',
                    base: {
                        scale: 1.00, scaleMobile: 1.00,
                        shininess: 150.00, waveHeight: 30.50, waveSpeed: 1.65, zoom: 1.16
                    },
                    retro: { color: 0x0d3a1f },
                    bg: { normal: '#000000', retro: '#04120a' }
                },
                {
                    id: 'fog', label: 'Fog', ctor: 'FOG',
                    base: {
                        midtoneColor: 0x826865, lowlightColor: 0x234c75,
                        blurFactor: 0.64, speed: 5.00, zoom: 1.60
                    },
                    retro: {
                        highlightColor: 0x8affa0, midtoneColor: 0x2fae55,
                        lowlightColor: 0x04331b, baseColor: 0x020805
                    },
                    bg: { normal: '#234c75', retro: '#04120a' }
                },
                {
                    id: 'cells', label: 'Cells', ctor: 'CELLS',
                    base: { scale: 1.00, color2: 0x1b1b1b, size: 1.00, speed: 4.10 },
                    retro: { color1: 0x2fae55, color2: 0x02110a, backgroundColor: 0x04331b },
                    bg: { normal: '#d7ff8f', retro: '#04120a' }
                },
                {
                    id: 'rings', label: 'Rings', ctor: 'RINGS',
                    base: { scale: 1.00, scaleMobile: 1.00 },
                    retro: { color: 0x3fdc7a, backgroundColor: 0x02110a },
                    bg: { normal: '#000000', retro: '#04120a' }
                },
                {
                    id: 'halo', label: 'Halo', ctor: 'HALO',
                    base: { amplitudeFactor: 2.10, size: 1.90 },
                    retro: { baseColor: 0x04331b, color2: 0x8affa0, backgroundColor: 0x02110a },
                    bg: { normal: '#131a43', retro: '#04120a' }
                },
                {
                    id: 'globe', label: 'Globe', ctor: 'GLOBE',
                    base: { scale: 1.00, scaleMobile: 1.00, size: 1.50 },
                    retro: { color: 0x2fae55, color2: 0x8affa0, backgroundColor: 0x02110a },
                    bg: { normal: '#23153c', retro: '#04120a' }
                },
                {
                    id: 'net', label: 'Net', ctor: 'NET',
                    base: {
                        scale: 1.00, scaleMobile: 1.00,
                        color: 0x000000, backgroundColor: 0x827330,
                        points: 8.00, maxDistance: 30.00, spacing: 14.00, showDots: false
                    },
                    retro: { color: 0x8affa0, backgroundColor: 0x02110a },
                    bg: { normal: '#827330', retro: '#04120a' }
                },
                {
                    id: 'dots', label: 'Dots', ctor: 'DOTS',
                    base: { scale: 1.00, scaleMobile: 1.00, size: 6.80, spacing: 27.00 },
                    retro: { color: 0x8affa0, color2: 0x2fae55, backgroundColor: 0x02110a },
                    bg: { normal: '#222222', retro: '#04120a' }
                },
                {
                    id: 'birds', label: 'Birds', ctor: 'BIRDS',
                    base: {
                        scale: 1.00, scaleMobile: 1.00,
                        birdSize: 1.80, wingSpan: 40.00, speedLimit: 7.00, separation: 91.00
                    },
                    retro: {
                        backgroundColor: 0x02110a, backgroundAlpha: 1.00,
                        color1: 0x1f8a44, color2: 0x8affa0, colorMode: "lerp"
                    },
                    bg: { normal: '#000000', retro: '#04120a' }
                },
                {
                    id: 'trunk', label: 'Trunk', ctor: 'TRUNK',
                    needsP5: true,
                    restartOnPalette: true,
                    base: {
                        scale: 1.00, scaleMobile: 1.00,
                        backgroundColor: 0x84c093, spacing: 4.00, chaos: 5.00
                    },
                    retro: { color: 0x8affa0, backgroundColor: 0x02110a },
                    bg: { normal: '#84c093', retro: '#04120a' }
                },
                {
                    id: 'topology', label: 'Topology', ctor: 'TOPOLOGY',
                    needsP5: true,
                    restartOnPalette: true,
                    base: {
                        scale: 1.00, scaleMobile: 1.00,
                        color: 0xe9ff08, backgroundColor: 0x212828
                    },
                    retro: { color: 0x8affa0, backgroundColor: 0x02110a },
                    bg: { normal: '#212828', retro: '#04120a' }
                }
            ];

            var vantaEl = document.getElementById('vanta');
            var menu = document.getElementById('menu');
            var menuList = document.getElementById('menu-list');
            var menuBtn = document.getElementById('menu-btn');
            var retroBtn = document.getElementById('retro-btn');
            var retroLbl = document.getElementById('retro-label');

            var effect = null;
            var def = null;
            var isRetro = false;
            var swapping = false;

            if (typeof VANTA === 'undefined') {
                menuList.innerHTML = '<span class="eyebrow">Vanta didn\'t load. Check your connection and reload.</span>';
                return;
            }

            (function () {
                var NOISE = 'THREE.BufferAttribute: .length has been deprecated';
                var warn = console.warn.bind(console);
                console.warn = function (msg) {
                    if (typeof msg === 'string' && msg.indexOf(NOISE) === 0) return;
                    warn.apply(null, arguments);
                };
            })();

            function available(e) {
                return !!VANTA[e.ctor] && (!e.needsP5 || typeof window.p5 !== 'undefined');
            }

            EFFECTS.forEach(function (e) {
                var b = document.createElement('button');
                b.type = 'button';
                b.role = 'menuitemradio';
                b.dataset.id = e.id;
                b.setAttribute('aria-checked', 'false');
                b.innerHTML = '<span class="dot" aria-hidden="true"></span>' +
                    '<span class="lbl">' + e.label + '</span>';
                if (!available(e)) {
                    b.disabled = true;
                    b.title = e.label + " didn't load";
                } else {
                    b.addEventListener('click', function () { select(e.id); });
                }
                menuList.appendChild(b);
            });

            var hoverFrame = 0;
            var hoverPending = null;

            function flushHover() {
                hoverFrame = 0;
                if (!hoverPending) return;
                var r = hoverPending.el.getBoundingClientRect();
                hoverPending.el.style.setProperty('--mx', (hoverPending.x - r.left) + 'px');
                hoverPending.el.style.setProperty('--my', (hoverPending.y - r.top) + 'px');
                hoverPending = null;
            }

            menuList.addEventListener('pointermove', function (ev) {
                if (ev.pointerType !== 'mouse') return;
                var b = ev.target.closest && ev.target.closest('button');
                if (!b || b.disabled) return;
                hoverPending = { el: b, x: ev.clientX, y: ev.clientY };
                if (!hoverFrame) hoverFrame = requestAnimationFrame(flushHover);
            });

            function openMenu(open) {
                menu.classList.toggle('open', open);
                menuBtn.setAttribute('aria-expanded', String(open));
            }

            menuBtn.addEventListener('click', function (ev) {
                ev.stopPropagation();
                openMenu(menuBtn.getAttribute('aria-expanded') !== 'true');
            });

            document.addEventListener('click', function (ev) {
                if (!menu.contains(ev.target) && ev.target !== menuBtn) openMenu(false);
            });

            document.addEventListener('keydown', function (ev) {
                if (ev.key === 'Escape') { openMenu(false); menuBtn.focus(); }
            });

            function mount(id) {
                var next = EFFECTS.filter(function (e) { return e.id === id; })[0];
                if (!next || !VANTA[next.ctor]) return;

                if (effect) {
                    try { effect.destroy(); } catch (err) { }
                    effect = null;
                }

                var opts = Object.assign({}, COMMON, next.base);
                try {
                    effect = VANTA[next.ctor](opts);
                } catch (err) {
                    console.error('[gallery] ' + next.label + ' failed to start:', err);
                    effect = null;
                    return;
                }
                def = next;

                if (!def.normalResolved) {
                    def.normalResolved = def.normal || Object.keys(def.retro).reduce(function (acc, k) {
                        acc[k] = effect.options[k];
                        return acc;
                    }, {});
                }

                Array.prototype.forEach.call(menuList.children, function (b) {
                    b.setAttribute('aria-checked', String(b.dataset.id === id));
                });

                applyMode(true);
            }

            function select(id) {
                openMenu(false);
                if (swapping || (def && def.id === id)) return;
                swapping = true;
                vantaEl.classList.add('swapping');
                setTimeout(function () {
                    mount(id);
                    vantaEl.classList.remove('swapping');
                    swapping = false;
                }, 260);
            }

            function applyMode(justMounted) {
                document.body.classList.toggle('retro', isRetro);
                if (effect && def) {
                    effect.setOptions(isRetro ? def.retro : def.normalResolved);
                    if (def.restartOnPalette && !(justMounted && !isRetro)) {
                        try { effect.restart(); } catch (err) {
                            console.error('[gallery] restart failed:', err);
                        }
                    }
                    vantaEl.style.backgroundColor = isRetro ? def.bg.retro : def.bg.normal;
                }
                retroLbl.textContent = isRetro ? 'Normal' : 'Retroscope';
                retroBtn.setAttribute('aria-pressed', String(isRetro));
            }

            retroBtn.addEventListener('click', function () {
                isRetro = !isRetro;
                applyMode();
            });

            window.addEventListener('pagehide', function () {
                if (effect) { try { effect.destroy(); } catch (err) { } effect = null; }
            });

            mount(EFFECTS[0].id);
        });
    </script>
</body>

</html>
```
