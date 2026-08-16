---
layout: ../../layouts/BlogLayout.astro
title: "Silky: Cursor-Following Particle Grid"
description: "An interactive grid of glowing particles that follows the cursor, built with vanilla JavaScript and CSS."
order: 14
---

## Silky: Cursor-Following Particle Grid

There is a category of creative coding experiment where the goal is not to compute something useful, but to make something feel good. Silky falls squarely into that category. It is a 13 by 13 grid of glowing blue particles that follows the cursor with a delayed, rippling drag. When no input is detected the grid drifts autonomously across the screen in slow, eased arcs. Every six seconds the entire formation bursts outward from the centre in a radial pulse before settling back into its resting glow.

The effect is built entirely with vanilla JavaScript and CSS. No canvas, no library, no build step.

Below is the live demonstration. Move your cursor across it to take control of the grid.

<div style="width: 100%; height: 500px; border-radius: 12px; overflow: hidden; border: 1px solid rgba(255,255,255,0.1); margin: 3rem 0;">
    <iframe src="/blog-demos/silky-demo.html" style="width: 100%; height: 100%; border: none;"></iframe>
</div>

### Building the Grid

The grid is a flat collection of 169 `<div>` elements (13 rows by 13 columns) appended to a single container. Each one represents a single particle and receives its position from straightforward arithmetic based on a fixed cell size and gap:

```javascript
var ROWS = 13, COLS = 13;
var CELL = 14, GAP = 8, STEP = CELL + GAP;
var GW = COLS * STEP, GH = ROWS * STEP;
```

`STEP` is the distance from the top-left corner of one cell to the top-left of the next. The container is sized to `GW` by `GH` pixels, and each particle element is positioned with `left` and `top` derived from its column and row index. There is one subtle adjustment worth noting: the `left` and `top` values are offset by half a cell (`CELL * 0.5`). This shifts the positioning anchor to the visual centre of each dot, so that the `translate(-50%, -50%)` in the transform chain always pivots around the true centre of the circle rather than its top-left corner.

```javascript
el.style.left = (col * STEP + CELL * 0.5) + 'px';
el.style.top  = (row * STEP + CELL * 0.5) + 'px';
el.style.transform = 'translate(-50%,-50%) translate(0px,0px) scale(' + sc + ')';
```

The full transform reads: centre the element on its anchor point, then apply a dynamic XY offset, then scale. These three stages are stacked in a single `transform` string and updated on every animation frame.

### Radial Falloff: Depth through Distance

The grid has a strong visual hierarchy: the centre particle is the largest, brightest, and most opaque, whilst those at the outer edges are small, dim, and semi-transparent. This gradient of presence is driven by a single normalised distance value `d` calculated for every particle at initialisation.

```javascript
var cR = (ROWS - 1) / 2, cC = (COLS - 1) / 2;
var maxD = Math.sqrt(cR * cR + cC * cC);

var dr = row - cR, dc = col - cC;
var d  = Math.sqrt(dr * dr + dc * dc) / maxD;
```

Here `cR` and `cC` are the fractional row and column coordinates of the grid centre. The Euclidean distance from each particle to that centre is divided by `maxD`, the distance from the very centre to the farthest corner. The result is a value of `0.0` at the centre and `1.0` at the outermost corners. Every visual property then derives from `(1 - d)`, making the centre always score highest:

```javascript
var sc  = 2 + (1 - d) * 3;          // scale: 5 at centre, 2 at edge
var op  = 0.12 + (1 - d) * 0.88;   // opacity: 1.0 at centre, 0.12 at edge
var lum = Math.round(18 + (1 - d) * 77); // HSL lightness
var gr  = (0.8 + (1 - d) * 7.2).toFixed(1); // glow radius in px
```

The luminosity and glow radius compound the effect: the centremost particle is a bright, wide-bloom light source whilst the perimeter dots are dim specks, giving the grid a convincing sense of three-dimensional depth with no actual 3D rendering involved.

### The Silky Follow Effect

The defining quality of this experiment is the way the grid follows input. Rather than all 169 particles snapping to the same position simultaneously, each one follows at a different speed determined by its distance from the centre. The inner particles are quickest and the outer ones lag behind considerably.

This is achieved through a linear interpolation applied on every tick:

```javascript
var FOLLOW_MIN = 0.04;  // fastest (centre)
var FOLLOW_MAX = 0.012; // slowest (edge)

function followSpeed(d) {
  return FOLLOW_MIN + (FOLLOW_MAX - FOLLOW_MIN) * d;
}
```

Each particle stores `cx` and `cy` as its current interpolated position. On every animation frame these values are nudged towards the target `curX` and `curY` by the lerp factor appropriate to that particle's distance:

```javascript
p.cx = lerp(p.cx, curX, sp);
p.cy = lerp(p.cy, curY, sp);
```

Where `lerp` is simply `a + (b - a) * t`. Because `t` is a small fractional value (between 0.012 and 0.04) computed 60 times per second, the movement feels organic rather than mechanical. The centre particles arrive at the target quickly, then the formation gradually stretches and drags as the outer rows catch up. This differential lag is what produces the silk-like trailing sensation.

### Autonomous Motion

When no pointer input has been received for 1.5 seconds the grid switches to an autonomous pilot mode, sweeping across the viewport in a pre-calculated path. Two separate functions generate the X and Y target coordinates from the elapsed time:

```javascript
function autoX(e) {
  var dur = 6000;
  var t   = (e % dur) / dur;
  var dir = (Math.floor(e / dur) % 2 === 0) ? 1 : -1;
  var pos = (dir === 1) ? easeInOutExpo(t) : 1 - easeInOutExpo(t);
  return (pos * 2 - 1) * vw * 0.4 + Math.sin(e * 0.0007) * vw * 0.2;
}
function autoY(e) {
  var dur = 2000;
  var t   = (e % dur) / dur;
  var dir = (Math.floor(e / dur) % 2 === 0) ? 1 : -1;
  var pos = (dir === 1) ? easeInOutQuad(t) : 1 - easeInOutQuad(t);
  return (pos * 2 - 1) * vh * 0.4 + Math.cos(e * 0.00012) * vh * 0.2;
}
```

The X axis sweeps on a 6-second period using an exponential ease, alternating direction each cycle. The Y axis uses a shorter 2-second period with a quadratic ease. A slow sinusoidal wobble is layered on top of each axis via `Math.sin` and `Math.cos` with deliberately mismatched frequencies. The combination of two differently-timed back-and-forth sweeps plus an independent oscillation produces a path that feels improvised and alive rather than rigidly looping.

The alternating direction is handled by inspecting whether the current cycle index is even or odd. On even cycles the easing runs forwards; on odd cycles it runs in reverse (`1 - easeInOutExpo(t)`). This ensures the grid arrives at each extreme with a smooth deceleration and departs from it with an equally smooth acceleration rather than snapping back.

When the user moves their pointer, a flag (`autoActive`) is set to false and an idle timer is started. After 1.5 seconds of inactivity the timer fires, re-enables the autonomous mode, and resets the `autoStart` timestamp with a small `200ms` offset to avoid a visual jump caused by the cursor's last known position diverging from where the auto path would resume:

```javascript
idleTimer = setTimeout(function () {
  autoActive = true;
  autoStart  = performance.now() - 200;
  lastPulseCycle = -1;
}, 1500);
```

### The Radial Pulse

Every 6 seconds (aligned to the X-axis sweep cycle) the entire grid pulses outward from the centre in a ripple. The `pulse()` function iterates over all particles and, using the stored `d` value, schedules each one with a `setTimeout` delay proportional to its distance from the centre:

```javascript
function pulse() {
  particles.forEach(function (p, i) {
    var delay = Math.round(p.d * 400);
    // ...
    setTimeout(function () {
      el.style.opacity = 1;
      p.pulseScale     = sc * 2.5;

      setTimeout(function () {
        el.style.opacity = op;
        p.pulseScale     = null;
      }, 160);
    }, delay);
  });
}
```

The centre particle fires immediately whilst the outermost corners wait up to 400 milliseconds. This stagger produces the distinctive ripple: a bright flash that rolls from the middle to the perimeter. The scale is temporarily multiplied by 2.5 during the burst and then released, with the CSS `transition` on `opacity` providing the smooth fade back to the resting state. The `pulseScale` flag is checked in the main render loop each frame so the enlarged scale is honoured correctly alongside the lerped position.

### Blending and Glow

All 169 particles carry `mix-blend-mode: plus-lighter`. This compositing mode adds the colour values of overlapping pixels rather than blending them. When the scaled centre particles overlap each other and their surrounding neighbours during a pulse, the additive addition rapidly pushes the overlapping region towards pure white, producing a convincing bloom without any post-processing or canvas effects.

The outermost `#stage` element carries a CSS animation that oscillates the entire composition between a dim and a bright `drop-shadow` filter over 4 seconds. This ambient breathing effect is independent of any JavaScript and adds a resting pulse to the scene even when the grid is stationary:

```css
@keyframes pulse-glow {
  from { filter: brightness(1)    drop-shadow(0 0 3px  rgba(120,180,255,.3)); }
  to   { filter: brightness(1.06) drop-shadow(0 0 10px rgba(160,210,255,.7)); }
}

#stage { animation: pulse-glow 4s infinite alternate ease-in-out; }
```

### The Complete Code

The full source runs from a single self-contained HTML file. There are no external dependencies and no build tools required.

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0, user-scalable=no, viewport-fit=cover">
  <title>Being Silky</title>
  <style>
    *, *::before, *::after {
      margin: 0; padding: 0;
      box-sizing: border-box;
      user-select: none;
      -webkit-tap-highlight-color: transparent;
    }

    html, body {
      width: 100%; height: 100%;
      overflow: hidden;
      background: #000;
      touch-action: none;
    }

    #stage {
      position: fixed;
      inset: 0;
      display: flex;
      align-items: center;
      justify-content: center;
      pointer-events: none;
    }

    #grid {
      position: relative;
    }

    .p {
      position: absolute;
      border-radius: 50%;
      will-change: transform, opacity;
      mix-blend-mode: plus-lighter;
    }

    @keyframes pulse-glow {
      from { filter: brightness(1)    drop-shadow(0 0 3px rgba(120,180,255,.3)); }
      to   { filter: brightness(1.06) drop-shadow(0 0 10px rgba(160,210,255,.7)); }
    }

    #stage { animation: pulse-glow 4s infinite alternate ease-in-out; }
  </style>
</head>
<body>
<div id="stage">
  <div id="grid"></div>
</div>
<script>
(function () {
  'use strict';

  var ROWS = 13, COLS = 13;
  var CELL = 14, GAP = 8, STEP = CELL + GAP;
  var GW = COLS * STEP, GH = ROWS * STEP;
  var COUNT = ROWS * COLS;

  var vw = window.innerWidth  * 0.5;
  var vh = window.innerHeight * 0.5;

  var grid = document.getElementById('grid');
  grid.style.width  = GW + 'px';
  grid.style.height = GH + 'px';

  var particles = [];
  var baseScale = [], baseOpacity = [];
  var cR = (ROWS - 1) / 2, cC = (COLS - 1) / 2;
  var maxD = Math.sqrt(cR * cR + cC * cC);

  for (var i = 0; i < COUNT; i++) {
    var row = Math.floor(i / COLS);
    var col = i % COLS;

    var dr = row - cR, dc = col - cC;
    var d  = Math.sqrt(dr * dr + dc * dc) / maxD;

    var sc  = 2 + (1 - d) * 3;
    var op  = 0.12 + (1 - d) * 0.88;
    var lum = Math.round(18 + (1 - d) * 77);
    var gr  = (0.8 + (1 - d) * 7.2).toFixed(1);

    baseScale[i]   = sc;
    baseOpacity[i] = op;

    var el = document.createElement('div');
    el.className = 'p';
    el.style.width      = CELL + 'px';
    el.style.height     = CELL + 'px';
    el.style.left       = (col * STEP) + 'px';
    el.style.top        = (row * STEP) + 'px';
    el.style.background = 'hsl(210,85%,' + lum + '%)';
    el.style.boxShadow  = '0 0 ' + gr + 'px rgba(100,170,255,.85)';
    el.style.zIndex     = Math.round(COUNT * (1 - d));
    el.style.opacity    = op;
    el.style.transform  = 'translate(-50%,-50%) translate(0px,0px) scale(' + sc + ')';
    el.style.left       = (col * STEP + CELL * 0.5) + 'px';
    el.style.top        = (row * STEP + CELL * 0.5) + 'px';

    grid.appendChild(el);
    particles.push({ el: el, d: d, tx: 0, ty: 0, cx: 0, cy: 0 });
  }

  var curX = 0, curY = 0;

  function easeInOutExpo(t) {
    if (t === 0) return 0;
    if (t === 1) return 1;
    t *= 2;
    return t < 1
      ? 0.5 * Math.pow(2, 10 * (t - 1))
      : 0.5 * (2 - Math.pow(2, -10 * (t - 1)));
  }
  function easeInOutQuad(t) {
    return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
  }
  function lerp(a, b, t) { return a + (b - a) * t; }

  var FOLLOW_MIN = 0.04;   /* centre particles — fastest  */
  var FOLLOW_MAX = 0.012;  /* edge particles  — slowest   */

  function followSpeed(d) {
    return FOLLOW_MIN + (FOLLOW_MAX - FOLLOW_MIN) * d;
  }

  function pulse() {
    particles.forEach(function (p, i) {
      var delay = Math.round(p.d * 400);
      var sc    = baseScale[i];
      var op    = baseOpacity[i];
      var el    = p.el;

      setTimeout(function () {
        /* burst outward */
        el.style.transition = 'opacity 0.15s ease-out, filter 0.15s ease-out';
        el.style.opacity    = 1;
        p.pulseScale        = sc * 2.5;

        setTimeout(function () {
          /* settle back */
          el.style.transition = 'opacity 0.6s ease-in-out, filter 0.6s ease-in-out';
          el.style.opacity    = op;
          p.pulseScale        = null;
        }, 160);
      }, delay);
    });
  }

  var lastPulseCycle = -1;
  var autoStart = performance.now();
  var autoActive = true;

  function autoX(e) {
    var dur = 6000;
    var t   = (e % dur) / dur;
    var dir = (Math.floor(e / dur) % 2 === 0) ? 1 : -1;
    var pos = (dir === 1) ? easeInOutExpo(t) : 1 - easeInOutExpo(t);
    return (pos * 2 - 1) * vw * 0.4 + Math.sin(e * 0.0007) * vw * 0.2;
  }
  function autoY(e) {
    var dur = 2000;
    var t   = (e % dur) / dur;
    var dir = (Math.floor(e / dur) % 2 === 0) ? 1 : -1;
    var pos = (dir === 1) ? easeInOutQuad(t) : 1 - easeInOutQuad(t);
    return (pos * 2 - 1) * vh * 0.4 + Math.cos(e * 0.00012) * vh * 0.2;
  }

  function tick(now) {
    if (autoActive) {
      var elapsed = now - autoStart;
      curX = autoX(elapsed);
      curY = autoY(elapsed);

      var cycle = Math.floor(elapsed / 6000);
      if (cycle > lastPulseCycle) { lastPulseCycle = cycle; pulse(); }
    }

    for (var i = 0; i < COUNT; i++) {
      var p  = particles[i];
      var sp = followSpeed(p.d);
      p.cx   = lerp(p.cx, curX, sp);
      p.cy   = lerp(p.cy, curY, sp);

      var sc = (p.pulseScale !== undefined && p.pulseScale !== null)
               ? p.pulseScale : baseScale[i];

      p.el.style.transform =
        'translate(-50%,-50%) translate(' + p.cx.toFixed(2) + 'px,' +
        p.cy.toFixed(2) + 'px) scale(' + sc + ')';
    }

    requestAnimationFrame(tick);
  }

  requestAnimationFrame(tick);
  setTimeout(pulse, 200);

  var idleTimer = null;

  function onMove(e) {
    var ev = (e.touches && e.touches.length) ? e.touches[0] : e;
    if (!ev) return;
    autoActive = false;
    clearTimeout(idleTimer);
    curX = ev.pageX - vw;
    curY = ev.pageY - vh;
    idleTimer = setTimeout(function () {
      autoActive = true;
      autoStart  = performance.now() - 200; /* slight offset to avoid jump */
      lastPulseCycle = -1;
    }, 1500);
  }

  document.addEventListener('mousemove',  onMove);
  document.addEventListener('touchmove',  onMove, { passive: true });
  document.addEventListener('touchstart', onMove, { passive: true });

  window.addEventListener('resize', function () {
    vw = window.innerWidth  * 0.5;
    vh = window.innerHeight * 0.5;
  });

}());
</script>
</body>
</html>
```
