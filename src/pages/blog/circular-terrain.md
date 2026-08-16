---
layout: ../../layouts/BlogLayout.astro
title: "ThreeJS: Animated Circular Terrain"
description: "Generating an animated circular terrain natively using Three.js buffer geometries and wave mathematics."
order: 18
---

# ThreeJS: Animated Circular Terrain

Generating intricate landscapes directly in the browser traditionally involves importing massive topographical displacement maps or heavily sub-divided object files. However, with raw mathematical computation mapping directly onto efficient Three.js buffers, we can generate dynamic, breathing terrains natively in pure JavaScript without external dependencies. 

In this article, we will examine the data structures, wave mathematics, and dynamic vertex colouring pipelines required to render a fully animated circular mountain range.

<div style="height: 60vh; border-radius: 12px; overflow: hidden; margin: 3rem 0; border: 1px solid rgba(255,255,255,0.1);">
  <iframe src="/blog-demos/circular-terrain-demo.html" width="100%" height="100%" style="border:none;"></iframe>
</div>

---

## Architectural Breakdown

The secret to ensuring extremely high framerates whilst rendering thousands of vertices lies in sidestepping high-level shape generators (`THREE.PlaneGeometry`) and directly instructing the GPU using a low-level `THREE.BufferGeometry`.

### Raw Buffer Instantiation

Instead of creating hundreds of individual vertex vectors, we declare enormous flat arrays. This mathematical flattening drastically reduces memory overhead. For a grid partitioned by 120 radial segments across 60 expanding rings, we must allocate an array length equivalent to exactly exactly 3 slots (X, Y, Z) for every single point:

```javascript
const radial = 120;
const rings  = 60;
const totalVerts = (rings + 1) * radial;

// The raw arrays underpinning the BufferGeometry
const positions  = new Float32Array(totalVerts * 3);
const colors     = new Float32Array(totalVerts * 3);
const baseY      = new Float32Array(totalVerts); // Safely caching the neutral Y coordinate
```

We can populate the initial geometric mesh layout using strict cylindrical coordinate conversions (`radius * Math.cos(angle)`, `radius * Math.sin(angle)`) so the land stretches seamlessly outwards to the horizon. We cache the initial topographical noise inside our `baseY` array; this represents the "rest" state of our terrain mountain peaks.

### Procedural Motion Mathematics

To transform flat geometry into a breathing, undulating ocean of polygons, we manipulate the cached Y-axis using composite wave mathematics inside the `requestAnimationFrame` loop. 

```javascript
const dist = Math.sqrt(x * x + z * z);
const ang  = Math.atan2(z, x);

// Combining three separate sine waves offsets by 
// distance, angle, and time to generate natural chaos
const wave =
    Math.sin(dist * 0.00015 - t * 0.6 + ang * 1.5) * 0.6 +
    Math.cos(dist * 0.00025 + t * 0.4 - ang * 2.5) * 0.3 +
    Math.sin(ang  * 4       + t * 0.3)              * 0.1;

// Modifying the underlying Float32 buffer index
pos.setY(i, baseY[i] * wave * 1.1);
```

By summing multiple overlapping sine waves moving at divergent frequencies, the rigid mathematical formulas translate on screen to chaotic but mesmerising liquid movement. Because we mutate the raw buffer mapped securely to the GPU, we must strictly declare `pos.needsUpdate = true` alongside an expensive bounding recalculation via `geo.computeVertexNormals()`.

### Heatmap Vertex Colouring

We enforce a `THREE.MeshPhongMaterial` wired strictly to accept vertex colours (`vertexColors: true`). Every single point in the geometry determines its own unique colour mapping depending firmly on its real-time elevation height.

The logic evaluates the normalised height against arbitrary altitude limits. Low points become deep, abyssal navy (`#010515`), whilst extreme peaks bleed into molten solar flares (`#ff8c19`):

```javascript
function updateColors() {
    const pos = geo.attributes.position;
    const col = geo.attributes.color;
    // Iterate securely over every vertice
    for (let i = 0; i < totalVerts; i++) {
        const y = pos.getY(i);
        const norm = (y / vertH) * 0.5 + 0.5; // Normalised 0-1 range
        
        let r, g, b;
        if (norm > 0.72) {
            // High Altitude (Warm Orange)
            const f = (norm - 0.72) / 0.28;
            r = 0.9 + f * 0.1; g = 0.55 + f * 0.3; b = 0.1 + f * 0.2;
        } else if (norm > 0.5) {
            // Mid Altitude (Sleek Cyan)
            const f = (norm - 0.5) / 0.22;
            r = 0.05 + f * 0.15; g = 0.55 + f * 0.25; b = 0.6 + f * 0.25;
        } // ... further checks mapping down to dark blues
        
        col.setXYZ(i, r, g, b);
    }
    col.needsUpdate = true;
}
```

By executing this colour recalibration inside the core animation loop concurrently alongside the wave mathematics, the highlights continually migrate across the surface topology seamlessly.

---

## Complete Source Code

If you wish to experiment with rendering dynamic terrains natively using pure `Float32Array` buffers, here is the complete, self-contained HTML script used for the preceding demonstration.

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Circular Terrain</title>
  <style>
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    html, body {
      width: 100%; height: 100%;
      overflow: hidden;
      background: #000a14;
    }
    canvas { display: block; width: 100% !important; height: 100% !important; }
  </style>
</head>
<body>
  <canvas id="c"></canvas>
  <script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"></script>
  <script>
  (function(){
    const canvas = document.getElementById('c');

    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
    renderer.setPixelRatio(window.devicePixelRatio || 1);
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setClearColor(0x000a14, 1);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x000a14, 0.0000045);

    const camera = new THREE.PerspectiveCamera(50, window.innerWidth / window.innerHeight, 1, 800000);
    camera.position.set(0, 28000, 42000);
    camera.lookAt(0, 0, 0);

    scene.add(new THREE.AmbientLight(0x0a1a2e, 1.2));

    const sun = new THREE.DirectionalLight(0x7faaff, 1.5);
    sun.position.set(30000, 50000, 20000);
    scene.add(sun);

    const warm = new THREE.PointLight(0xff6030, 2.0, 120000);
    warm.position.set(0, 20000, 0);
    scene.add(warm);

    const radial = 120;
    const rings  = 60;
    const radius = 60000;
    const vertH  = 10000;

    const totalVerts = (rings + 1) * radial;
    const positions  = new Float32Array(totalVerts * 3);
    const colors     = new Float32Array(totalVerts * 3);
    const baseY      = new Float32Array(totalVerts);

    // Initial topographical generation
    for (let r = 0; r <= rings; r++) {
      const rr = (r / rings) * radius;
      for (let s = 0; s < radial; s++) {
        const ang = (s / radial) * Math.PI * 2;
        const idx = r * radial + s;
        const x = Math.cos(ang) * rr;
        const z = Math.sin(ang) * rr;
        // Introduce random noise scaled down toward the periphery
        const y = (Math.random() - 0.5) * vertH * (0.3 + 0.7 * (r / rings));
        positions[idx * 3]     = x;
        positions[idx * 3 + 1] = y;
        positions[idx * 3 + 2] = z;
        baseY[idx] = y;
      }
    }

    // Mapping face connections
    const indices = [];
    for (let r = 0; r < rings; r++) {
      for (let s = 0; s < radial; s++) {
        const v1 = r * radial + s;
        const v2 = r * radial + (s + 1) % radial;
        const v3 = (r + 1) * radial + s;
        const v4 = (r + 1) * radial + (s + 1) % radial;
        indices.push(v1, v2, v3);
        indices.push(v2, v4, v3);
      }
    }

    const geo = new THREE.BufferGeometry();
    geo.setIndex(indices);
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('color',    new THREE.BufferAttribute(colors, 3));

    const mat = new THREE.MeshPhongMaterial({
      vertexColors: true,
      wireframe: true,
      shininess: 80,
      opacity: 0.85,
      transparent: true
    });

    const mesh = new THREE.Mesh(geo, mat);
    scene.add(mesh);

    const camR = Math.sqrt(camera.position.x ** 2 + camera.position.z ** 2);
    let t = 0;

    function updateColors() {
      const pos = geo.attributes.position;
      const col = geo.attributes.color;
      for (let i = 0; i < totalVerts; i++) {
        const y    = pos.getY(i);
        const norm = (y / vertH) * 0.5 + 0.5;
        let r, g, b;
        // Dynamically colourise mapping elevation logic natively
        if (norm > 0.72) {
          const f = (norm - 0.72) / 0.28;
          r = 0.9 + f * 0.1; g = 0.55 + f * 0.3; b = 0.1 + f * 0.2;
        } else if (norm > 0.5) {
          const f = (norm - 0.5) / 0.22;
          r = 0.05 + f * 0.15; g = 0.55 + f * 0.25; b = 0.6 + f * 0.25;
        } else if (norm > 0.28) {
          const f = (norm - 0.28) / 0.22;
          r = 0.02 + f * 0.03; g = 0.15 + f * 0.4; b = 0.5 + f * 0.25;
        } else {
          const f = norm / 0.28;
          r = 0.05 + f * 0.05; g = 0.02 + f * 0.13; b = 0.15 + f * 0.35;
        }
        col.setXYZ(i, r, g, b);
      }
      col.needsUpdate = true;
    }

    function animate() {
      requestAnimationFrame(animate);
      t += 0.012;

      const pos = geo.attributes.position;
      for (let i = 0; i < totalVerts; i++) {
        const x    = pos.getX(i);
        const z    = pos.getZ(i);
        const dist = Math.sqrt(x * x + z * z);
        const ang  = Math.atan2(z, x);
        const wave =
          Math.sin(dist * 0.00015 - t * 0.6 + ang * 1.5) * 0.6 +
          Math.cos(dist * 0.00025 + t * 0.4 - ang * 2.5) * 0.3 +
          Math.sin(ang  * 4       + t * 0.3)              * 0.1;
        pos.setY(i, baseY[i] * wave * 1.1);
      }
      pos.needsUpdate = true;
      geo.computeVertexNormals();

      updateColors();

      // Fluid orbital camera movements
      const camAng = t * 0.018;
      const breathe = 1 + 0.06 * Math.sin(t * 0.25);
      camera.position.x = Math.sin(camAng) * camR * breathe;
      camera.position.z = Math.cos(camAng) * camR * breathe;
      camera.position.y = 26000 + 4000 * Math.sin(t * 0.18);
      camera.lookAt(0, 1500, 0);

      warm.position.x = Math.cos(t * 0.3) * 35000;
      warm.position.z = Math.sin(t * 0.3) * 35000;

      renderer.render(scene, camera);
    }

    animate();

    window.addEventListener('resize', () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    });
  })();
  </script>
</body>
</html>
```
