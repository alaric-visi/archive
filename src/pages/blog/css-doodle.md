---
layout: ../../layouts/BlogLayout.astro
title: "Generative 3D Typography with CSS Doodle"
order: 1
image: "/images/css-doodle-wiretap.png"
description: "Learn how to use CSS Doodle's declarative grids to create generative 3D typographic art without Canvas or JS."
---

# Generative 3D Typography with CSS Doodle

[CSS-Doodle](https://css-doodle.com/) is a brilliantly simple yet immensely powerful web component configured strictly through CSS. It functions as a declarative drawing utility that can generate complex grid patterns, algorithmic art, and intricate typographical layouts without writing extensive Canvas boilerplate or dealing with heavy JavaScript graphics contexts.

By injecting a single `<script>` into your document, you unlock the custom `<css-doodle>` tag. Within that tag, a uniquely extended CSS dialect allows you to orchestrate grids, randomized positioning, mathematical scaling, and conditional visual behaviors sequentially.

## Live Demonstration

Below is a live example illustrating a typographic 3D perspective effect rendered entirely through a 5x1 grid stack within CSS-doodle:

<div style="height: 60vh; border-radius: 12px; overflow: hidden; margin: 3rem 0; border: 1px solid rgba(255,255,255,0.1);">
  <iframe src="/blog-demos/css-doodle-demo.html" width="100%" height="100%" style="border:none;"></iframe>
</div>

## Architectural Breakdown

What makes this effect so compelling is that we're effectively tricking the browser into rendering five stacked typographical layers dynamically offset by trigonometric positioning. Let's break down the mathematical properties of the `<css-doodle>` syntax at play here.

### The Grid Framework

Our canvas initialization starts directly within the tag:

```css
@grid: 5x1 / 100vw 100vh / #000000;
```
This single line declares a fundamental web component grid of 5 columns and 1 row (`5x1`), stretched to perfectly fill the viewport (`100vw 100vh`), laid atop a pure black background. Because it's a 5x1 grid, CSS-Doodle isolates five distinct, addressable `<div>` context nodes overlaying the screen.

### Procedural Colors & Z-Indexing

```css
/* Procedurally cycle the defined color palette across nodes */
color: @pn(#FFD166, #EF476F, #06FFA5, #1B98F5, #9C27B0);

/* Invert the z-index so the first element stays on top */
z-index: @I(-@i);
```
Rather than manually declaring classes for each of the five text layers, we lean on CSS-Doodle's `@pn` utility to linearly pick numbers or strings from a list based on the node's current iterator index. The `z-index` uses the inversion function `@I()` so the "largest" (or first) node floats cleanly over the smaller consecutive shadows.

### Mathematical Scaling & Perspective

To create the illusion of depth, the nodes shrink consecutively and fan out dynamically depending on the layout space available.

```css
/* Step-stagger scaling to create linear depth */
transition: @i(*0.05s);
scale: calc(1 - .05 * @i);

/* Calculate a fanned rotation curve mathematically mapped to screen bounds */
rotate: calc(16deg / @uw * (@ux - @uw / 2) * @dx(-2));
translate: 0 calc(6vh / @uh * (@uy - @uh / 2) * @dx(-2));
```
The true power of this extension relies on the variable aliases like `@i` (current element index starting from 1) and `@uw/@uh` (the unit width/height). Here, the transformation is dynamically scaled inversely to its stack position.

If you resize your browser window against the live demo above, you will notice exactly how these properties flex elastically beneath your cursor! 

## Complete Code

If you would like to run this directly in your own environment, here is the complete, self-contained HTML file used to render the live doodle.

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0, user-scalable=no">
  <title>CSS-Doodle · Wiretap</title>
  <link href="https://fonts.googleapis.com/css2?family=Great+Vibes&display=swap" rel="stylesheet">
  <style>
    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }
    html, body {
      width: 100%;
      height: 100%;
      overflow: hidden;
      background: #000000;
    }
    css-doodle {
      display: block;
      width: 100%;
      height: 100%;
    }
  </style>
  <script src="https://cdn.jsdelivr.net/npm/css-doodle@0.39.1/css-doodle.min.js"></script>
</head>
<body>
  <css-doodle>
    <style>
      @grid: 5x1 / 100vw 100vh / #000000;
      @content: Wiretap;
      @place: center;
      @size: 100% 0;
      color: @pn(#FFD166, #EF476F, #06FFA5, #1B98F5, #9C27B0);
      z-index: @I(-@i);
      font-weight: 500;
      font-size: 28vw;
      line-height: 0;
      text-stroke: .3vw #111111;
      -webkit-text-stroke: .3vw #111111;
      transition: @i(*0.05s);
      scale: calc(1 - .05 * @i);
      rotate: calc(16deg / @uw * (@ux - @uw / 2) * @dx(-2));
      translate: 0 calc(6vh / @uh * (@uy - @uh / 2) * @dx(-2));
      font-family: 'Great Vibes', 'Dancing Script', 'Pacifico', cursive;
      letter-spacing: 0.02em;
    </style>
  </css-doodle>
  <script>
    (function() {
      let resizeTimer;
      window.addEventListener('resize', function() {
        if (resizeTimer) clearTimeout(resizeTimer);
        resizeTimer = setTimeout(() => {
          const doodle = document.querySelector('css-doodle');
          if (doodle && doodle.update) doodle.update();
        }, 80);
      });
    })();
  </script>
</body>
</html>
```
