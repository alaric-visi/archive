---
layout: ../../layouts/BlogLayout.astro
title: "Domination: Text Animation"
description: "Animating typography with genuine physical weight and character, using GSAP and CSS custom properties."
order: 8
---

## Domination: Text Animation

There is a particular satisfaction in making typography feel alive. Not simply scrolling it into view or fading it up with a transition, but giving it genuine physical weight, drama, and character. This animation does exactly that. Three words cycle endlessly on a black stage: *Madness*, *Power*, and *Domination*. Each one enters with a deliberate mechanical sweep and exits with a violent rotational shove, whilst the final word in the sequence erupts into a chromatic glitch before the loop resets.

The entire effect is driven by GSAP, a small number of CSS custom properties, and a carefully layered HTML structure. No canvas, no WebGL, no heavy frameworks: just DOM elements and a sequenced timeline.

Below is the live demonstration running directly in the browser.

<div style="width: 100%; height: 400px; border-radius: 12px; overflow: hidden; border: 1px solid rgba(255,255,255,0.1); margin: 3rem 0;">
    <iframe src="/blog-demos/domination-demo.html" style="width: 100%; height: 100%; border: none;"></iframe>
</div>

### The Grid Stacking Trick

The first thing to notice is how three separate `<h1>` elements all occupy precisely the same position on screen. In a standard document flow this would be impossible, as elements stack vertically beneath each other. The solution here is CSS Grid with explicit placement:

```css
.container {
  display: grid;
  grid-template-columns: 1fr;
  grid-template-rows: 1fr;
}

h1 {
  grid-row: 1;
  grid-column: 1;
}
```

By placing every `h1` in row 1, column 1 of the same grid, the browser stacks all three elements directly on top of one another within an identical bounding box. This is the foundational technique that makes the sequential reveal work: each word is always present in the DOM, just invisible or off-screen. GSAP then animates them into and out of the single visible slot without any absolute positioning gymnastics on the container itself.

### CSS Custom Properties as Animation Targets

The gradient text reveal effect, where the solid white word appears to be progressively uncovered from a transparent ghost, is achieved through an `::after` pseudo-element and two animatable CSS custom properties: `--t` and `--l`.

```css
h1:after {
  content: attr(data-word);
  position: absolute;
  top: 50%; left: 50%;
  transform: translate(-50%, -50%);
  background: linear-gradient(135deg, #fff 0%, #e0e0e0 100%);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  clip-path: inset(var(--t, 0%) 0 0 var(--l, 100%));
}
```

The `clip-path: inset()` function cuts a rectangular hole into the element. The top inset is controlled by `--t` and the left inset by `--l`. When `--l` is `100%` the clip precisely covers the full width from the left, hiding the white `::after` layer entirely and leaving only the faint ghost text on the `h1` itself visible. As `--l` is tweened down to `0%` the white gradient text is progressively uncovered from right to left, creating a directional wipe reveal.

GSAP can tween CSS custom properties directly by referencing them as string keys:

```javascript
tl.to(incoming, {
  '--t': '0%',
  duration: 1,
  ease: 'sine.inOut'
});
```

This is a powerful pattern that bridges the gap between JavaScript animation logic and CSS rendering without requiring inline style manipulation on every property individually.

### The Entrance and Exit Choreography

Each transition is a carefully layered GSAP timeline. The incoming word slides in from the right using `xPercent` (equivalent to a `translateX` expressed as a percentage of the element's own width), whilst the outgoing word simultaneously rotates and sweeps off to the left.

```javascript
tl.to(incoming, {
  xPercent: 0,
  opacity: 1,
  duration: 1,
  ease: 'back.out(0.6)'
}, '+=0.1');

tl.to(outgoing, {
  xPercent: -100,
  rotate: 75,
  duration: 1,
  ease: 'power2.in'
}, '<');
```

The position label `'<'` on the second tween tells GSAP to start it at the same moment as the previous tween, making both the exit and entry run in parallel. The `back.out(0.6)` easing on the incoming word provides a slight elastic overshoot, as though the word physically decelerates and bounces against an invisible wall. The `power2.in` on the exit produces the opposite feeling: a slow initial pull then a dramatic acceleration off-screen, accentuated by the 75-degree rotation that sends the word tumbling away.

`transformOrigin` is set to `'120% 100%`' on all words at initialisation, shifting the rotation pivot to a point outside and below the text. This ensures the outgoing word appears to fold away from the bottom-right corner rather than spinning around its own centre, which produces a much more dramatic and physically plausible sweep motion.

### The Glitch Effect

The `Domination` word is distinguished by a dedicated post-entry glitch sequence. Two additional `<span>` elements, one red and one cyan, are injected directly into the `#domination` element and positioned identically over the original text.

```javascript
domEl.insertAdjacentHTML('beforeend',
  `<span class="glitch-clone red"  aria-hidden="true">Domination</span>` +
  `<span class="glitch-clone blue" aria-hidden="true">Domination</span>`
);
```

```css
#domination .glitch-clone.red  { color: #ff003c; mix-blend-mode: screen; }
#domination .glitch-clone.blue { color: #00e5ff; mix-blend-mode: screen; }
```

The `mix-blend-mode: screen` declaration is the visual key here. Screen blending causes a colour channel to lighten the pixels beneath it rather than overlay them, which is precisely how chromatic aberration manifests on a dark background: isolated red and cyan fringing around an otherwise white form.

The `glitchEffect()` function constructs a GSAP timeline by programmatically looping 10 times and inserting randomised tween pairs at calculated time offsets. Each iteration fires a tiny rapid translate on both colour clones in opposing directions, whilst simultaneously applying a random `skewX` to the parent `#domination` element:

```javascript
function glitchEffect() {
  const tl = gsap.timeline();
  const hits = 10;

  for (let i = 0; i < hits; i++) {
    const t = (i / hits) * 1.6;
    const rx = (Math.random() - 0.5) * 18;
    const ry = (Math.random() - 0.5) * 6;
    const dur = 0.04 + Math.random() * 0.06;

    tl.to(redClone,  { x: rx,  y: ry,  opacity: 0.85, duration: dur, ease: 'none' }, t)
      .to(redClone,  { x: 0,   y: 0,   opacity: 0,    duration: dur, ease: 'none' }, t + dur);

    tl.to(blueClone, { x: -rx, y: -ry, opacity: 0.85, duration: dur, ease: 'none' }, t + 0.01)
      .to(blueClone, { x: 0,   y: 0,   opacity: 0,    duration: dur, ease: 'none' }, t + dur + 0.01);

    tl.to(domEl, { skewX: (Math.random() - 0.5) * 8, duration: dur, ease: 'none' }, t)
      .to(domEl, { skewX: 0, duration: dur * 0.5, ease: 'none' }, t + dur);
  }

  return tl;
}
```

Each clone pair is offset by `0.01` seconds from the other, which prevents them from ever appearing perfectly synchronised. This is a deliberate design choice that replicates the way real analogue signal interference never affects both colour channels identically. The `ease: 'none'` setting is essential: linear movement here feels mechanical and abrupt rather than organic, which is exactly the quality a glitch should have.

### State Reset and Loop Safety

Because all three words share the same grid cell and are never removed from the DOM, careful state hygiene is required at the start of each transition. A `gsap.set()` call resets the incoming word's clip-path properties, positional transforms, opacity, and (specifically for `Domination`) the skew and clone opacities before any animation begins:

```javascript
tl.set(incoming, {
  xPercent: 100,
  rotate: 0,
  opacity: 0,
  '--t': '100%',
  '--l': '0%'
});

if (isDomination) {
  tl.set([redClone, blueClone], { x: 0, y: 0, opacity: 0 });
  tl.set(domEl, { skewX: 0 });
}
```

Without this reset, a second pass through the loop could inherit residual GSAP-applied inline style values from the previous iteration, causing the animation to start from an unexpected visual state. The `gsap.set()` call is synchronous and applies instantly, ensuring a clean slate before the first tween fires.

### The Continuous Loop

The loop is sustained not by a `setInterval` or a `requestAnimationFrame` counter, but by the GSAP timeline's `onComplete` callback:

```javascript
const tl = gsap.timeline({ onComplete: animateNext });
```

Every time a timeline finishes, `animateNext` is called again with an incremented `current` counter. This pattern is preferable to interval-based looping because the next call only ever fires after the preceding animation has fully completed, so there is no risk of overlapping timelines or drift caused by frame-rate variance.

### The Complete Code

The entire demonstration runs from a single self-contained HTML file with no build step required. For those wishing to dissect the sequencing logic or experiment with alternative easing curves, the full unminified source is reproduced below.

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0, user-scalable=no">
  <title>Perspective · Creative Loop</title>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }

    body {
      display: grid;
      place-items: center;
      min-height: 100vh;
      background: black;
      font-family: system-ui, 'Segoe UI', 'Roboto', 'Helvetica Neue', sans-serif;
      overflow-x: hidden;
    }

    .container {
      display: grid;
      grid-template-columns: 1fr;
      grid-template-rows: 1fr;
      width: 100%;
      max-width: 1200px;
      padding: 1rem;
      perspective: 800px;
    }

    h1 {
      grid-row: 1;
      grid-column: 1;
      font-size: clamp(2.8rem, 12vw, 6rem);
      font-weight: 800;
      letter-spacing: -0.02em;
      color: hsl(0 0% 98% / 0.2);
      text-shadow: 0 0 1px rgba(255,255,255,0.3);
      position: relative;
      text-align: center;
      margin: 0;
      line-height: 1.2;
      backface-visibility: hidden;
      will-change: transform, opacity;
    }

    h1:after {
      content: attr(data-word);
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      width: 100%;
      text-align: center;
      background: linear-gradient(135deg, #fff 0%, #e0e0e0 100%);
      -webkit-background-clip: text;
      background-clip: text;
      color: transparent;
      font-weight: 800;
      letter-spacing: -0.02em;
      clip-path: inset(var(--t, 0%) 0 0 var(--l, 100%));
      pointer-events: none;
    }

    @supports not (background-clip: text) {
      h1:after { background: none; color: hsl(0 0% 98%); }
    }

    #domination .glitch-clone {
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      width: 100%;
      text-align: center;
      font-size: inherit;
      font-weight: 800;
      letter-spacing: -0.02em;
      opacity: 0;
      pointer-events: none;
      white-space: nowrap;
    }
    #domination .glitch-clone.red  { color: #ff003c; mix-blend-mode: screen; }
    #domination .glitch-clone.blue { color: #00e5ff; mix-blend-mode: screen; }
  </style>
  <script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js"></script>
</head>
<body>
<div class="container">
  <h1 data-word="Madness">Madness</h1>
  <h1 data-word="Power">Power</h1>
  <h1 data-word="Domination" id="domination">Domination</h1>
</div>

<script>
(function () {
  const words = Array.from(document.querySelectorAll('.container h1'));
  const total = words.length;
  let current = 0;

  const domEl = document.getElementById('domination');
  domEl.insertAdjacentHTML('beforeend',
    `<span class="glitch-clone red"  aria-hidden="true">Domination</span>` +
    `<span class="glitch-clone blue" aria-hidden="true">Domination</span>`
  );
  const redClone  = domEl.querySelector('.glitch-clone.red');
  const blueClone = domEl.querySelector('.glitch-clone.blue');

  gsap.set(words, {
    xPercent: 100,
    transformOrigin: '120% 100%',
    opacity: 0,
    rotate: 0,
    '--t': '0%',
    '--l': '100%'
  });
  gsap.set([redClone, blueClone], { opacity: 0 });

  function glitchEffect() {
    const tl = gsap.timeline();
    const hits = 10;

    for (let i = 0; i < hits; i++) {
      const t = (i / hits) * 1.6;
      const rx = (Math.random() - 0.5) * 18;
      const bx = (Math.random() - 0.5) * 18;
      const ry = (Math.random() - 0.5) * 6;
      const by = (Math.random() - 0.5) * 6;
      const dur = 0.04 + Math.random() * 0.06;

      tl.to(redClone, { x: rx, y: ry, opacity: 0.85, duration: dur, ease: 'none' }, t)
        .to(redClone, { x: 0,  y: 0,  opacity: 0,    duration: dur, ease: 'none' }, t + dur);

      tl.to(blueClone, { x: -rx, y: -by, opacity: 0.85, duration: dur, ease: 'none' }, t + 0.01)
        .to(blueClone, { x: 0,   y: 0,   opacity: 0,    duration: dur, ease: 'none' }, t + dur + 0.01);

      tl.to(domEl, { skewX: (Math.random() - 0.5) * 8, duration: dur, ease: 'none' }, t)
        .to(domEl, { skewX: 0, duration: dur * 0.5, ease: 'none' }, t + dur);
    }

    tl.set([redClone, blueClone], { x: 0, y: 0, opacity: 0 });
    tl.set(domEl, { skewX: 0 });
    tl.to({}, { duration: 0.4 });
    return tl;
  }

  function animateNext() {
    const incoming = words[current % total];
    const outgoing = words[(current - 1 + total) % total];
    const isDomination = incoming === domEl;

    const tl = gsap.timeline({ onComplete: animateNext });

    tl.set(incoming, {
      xPercent: 100,
      rotate: 0,
      opacity: 0,
      '--t': '100%',
      '--l': '0%'
    });

    if (isDomination) {
      tl.set([redClone, blueClone], { x: 0, y: 0, opacity: 0 });
      tl.set(domEl, { skewX: 0 });
    }

    tl.to(incoming, {
      xPercent: 0,
      opacity: 1,
      duration: 1,
      ease: 'back.out(0.6)'
    }, '+=0.1');

    tl.to(outgoing, {
      xPercent: -100,
      rotate: 75,
      duration: 1,
      ease: 'power2.in'
    }, '<');

    tl.to(incoming, {
      '--t': '0%',
      duration: 1,
      ease: 'sine.inOut'
    }, '<+0.1');

    tl.to(outgoing, {
      '--l': '100%',
      duration: 1,
      ease: 'sine.inOut'
    }, '<');

    tl.to(outgoing, {
      opacity: 0,
      duration: 0.9,
      ease: 'power2.in'
    }, '<+0.1');

    tl.set(outgoing, {
      xPercent: 100,
      rotate: 0,
      opacity: 0,
      '--t': '0%',
      '--l': '100%'
    });

    if (isDomination) {
      tl.add(glitchEffect());
    } else {
      tl.to({}, { duration: 1.0 });
    }

    current++;
  }

  animateNext();

  window.addEventListener('resize', () => {
    gsap.set(words, { transformOrigin: '120% 100%' });
  });
})();
</script>
</body>
</html>
```
