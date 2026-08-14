---
layout: ../../layouts/BlogLayout.astro
title: "Making a Swarm in ThreeJS"
description: "An experiment in generating a vibrant, interactive cursor-following particle swarm using ThreeJS."
order: 5
---

## Making a Swarm in ThreeJS

Visualising thousands of independent particles moving in unison is one of the most compelling ways to bring a flat webpage to life. Writing custom WebGL shaders to handle massive particle counts can be daunting but modern abstraction libraries make the process incredibly streamlined.

I recently experimented with generating an interactive swarm background using ThreeJS. The result is a vibrant cursor-following particle system that requires shockingly little code to implement. You can test the interactive demonstration below (try clicking the canvas to cycle the colours).

<div style="width: 100%; height: 500px; border-radius: 12px; overflow: hidden; border: 1px solid rgba(255,255,255,0.1); margin: 3rem 0;">
    <iframe src="/blog-demos/swarm-demo.html" style="width: 100%; height: 100%; border: none;"></iframe>
</div>

### How the Swarm Works

To achieve this effect without writing thousands of lines of boilerplate WebGL I leveraged the fantastic `threejs-toys` library. It acts as a wrapper around the core Three.js engine and exposes pre-built high-performance visual effects.

#### Importing and Initialising

The foundation of the effect relies on importing the `swarmBackground` module directly via a CDN. I used an ES module script tag to pull the dependency dynamically which avoids the need for complex build pipelines or bundlers.

```javascript
import { swarmBackground } from 'https://unpkg.com/threejs-toys@0.0.8/build/threejs-toys.module.cdn.min.js';

const bg = swarmBackground({
  el: document.getElementById('app'),
  eventsEl: document.body,
  gpgpuSize: 256,
  color: [Math.random() * 0xffffff, Math.random() * 0xffffff],
  geometry: 'default'
});
```

The configuration object passed into the function targets the `#app` container to inject the WebGL canvas. The `eventsEl` property is crucial as it binds the mouse tracking listeners to the entire document body ensuring the swarm follows the user's cursor everywhere on the screen. 

The `gpgpuSize` dictates the mathematical grid size used for calculating the particle physics on the graphics card while the `color` array accepts two random hexadecimal values to generate a dynamic gradient for the swarm instances.

#### Camera Placement and Interactivity

Once the swarm is initialised the library returns an instance object exposing the underlying Three.js scene. I adjusted the virtual camera to pull back slightly to ensure the full breadth of the swarm remains in view.

Finally I added a physical layer of interactivity. 

```javascript
bg.three.camera.position.set(0, 0, 200);

document.body.addEventListener('click', () => {
  bg.setColors([Math.random() * 0xffffff, Math.random() * 0xffffff]);
});
```

By listening for click events on the document body I can force the swarm to instantly transition to completely new random colour pairs. It provides an immediate tactile response to user engagement.

### The Complete Code

If you want to implement this interactive background on your own projects you can find the entire HTML and JavaScript package below. Simply drop it into a `.html` file and open it in your browser.

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Swarm Background (no text)</title>
  <style>
    body, html, #app {
      margin: 0;
      width: 100%;
      height: 100%;
    }

    #app {
      overflow: hidden;
      touch-action: pan-up;
    }

    #app canvas {
      display: block;
      position: fixed;
      z-index: -1;
      top: 0;
    }
  </style>
</head>
<body>
  <div id="app"></div>

  <script type="module">
    import { swarmBackground } from 'https://unpkg.com/threejs-toys@0.0.8/build/threejs-toys.module.cdn.min.js';

    const bg = swarmBackground({
      el: document.getElementById('app'),
      eventsEl: document.body,
      gpgpuSize: 256,
      color: [Math.random() * 0xffffff, Math.random() * 0xffffff],
      geometry: 'default'
    });

    bg.three.camera.position.set(0, 0, 200);

    document.body.addEventListener('click', () => {
      bg.setColors([Math.random() * 0xffffff, Math.random() * 0xffffff]);
    });
  </script>
</body>
</html>
```
