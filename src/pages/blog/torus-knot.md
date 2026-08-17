---
layout: ../../layouts/BlogLayout.astro
title: "ThreeJS: Metallic Torus Knot"
description: "An animated, metallic torus knot rotating in 3D space with environment maps and dynamic lighting."
order: 22
---

# ThreeJS: Metallic Torus Knot


We recently experimented with building a pure Three.js animation directly within a single HTML file—no bundlers, no build steps, just raw web technologies.

Below is the live result of that experiment: a beautifully lit torus knot rotating in 3D space with a physical material responding to environment maps and multiple dynamic light sources.

<div style="width: 100%; height: 500px; border-radius: 12px; overflow: hidden; border: 1px solid rgba(255,255,255,0.1); margin: 3rem 0;">
    <iframe src="/blog-demos/torus-knot-demo.html" style="width: 100%; height: 100%; border: none;"></iframe>
</div>

### How It Works

The animation is driven by a single HTML file that imports Three.js via an ES module wrapper (`esm.sh`). This bypasses the need for NPM installations and allows the browser to natively resolve the imports.

We generate a `TorusKnotGeometry` and map a `MeshPhysicalMaterial` onto it. The magic comes from the lighting—a combination of `AmbientLight`, `DirectionalLight`, `PointLight`, and `SpotLight` dancing across the knot's metallic surface, reflecting a cube texture environment map to give it a hyper-realistic sheen.

### The Code

We embedded the entire configuration directly into the `<script type="module">` tag. This approach keeps the experiment self-contained:

```javascript
const geometry = new THREE.TorusKnotGeometry(1.2, 0.35, 256, 64, 2, 3);
const material = new THREE.MeshPhysicalMaterial({
    color: 0xc0c0e0,
    roughness: 0.15,
    metalness: 1,
    clearcoat: 1,
    clearcoatRoughness: 0.1,
    emissive: 0x000000,
    envMapIntensity: 2.5,
    side: THREE.DoubleSide
});
```

Because it's a standalone file, we're able to securely drop it into this blog post using a standard `iframe`, sandboxing the WebGL context from the rest of the React application's DOM.

### Full HTML Source

For full transparency and ease of copying, here is the complete, single-file HTML code responsible for rendering the torus knot. You can save this exact code as an `.html` file and open it in any modern browser.

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>twisted metal – pure Three.js (CORS‑safe)</title>
    <style>
        body { margin: 0; overflow: hidden; background-color: black; }
        .info {
            position: fixed;
            bottom: 16px;
            right: 20px;
            color: rgba(220, 220, 240, 0.5);
            font-size: 14px;
            letter-spacing: 1px;
            pointer-events: none;
            z-index: 10;
            backdrop-filter: blur(4px);
            padding: 6px 16px;
            border-radius: 40px;
            background: rgba(20, 20, 30, 0.3);
            border: 0.5px solid rgba(255,255,255,0.1);
        }
    </style>
    <!-- Import map using esm.sh (CORS headers allow null origin) -->
    <script type="importmap">
        {
            "imports": {
                "three": "https://esm.sh/three@0.128.0",
                "three/addons/": "https://esm.sh/three@0.128.0/examples/jsm/"
            }
        }
    </script>
</head>
<body>
    <div class="info">🌀 Torus Knot • pure Three.js</div>

    <script type="module">
        import * as THREE from 'three';
        // Note: No Environment import – we'll create a simple cube environment manually

        // --- Setup scene, camera, renderer ---
        const scene = new THREE.Scene();
        scene.background = new THREE.Color(0x000000);

        const camera = new THREE.PerspectiveCamera(50, window.innerWidth / window.innerHeight, 0.1, 1000);
        camera.position.set(0, 0, 6);

        const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
        renderer.setSize(window.innerWidth, window.innerHeight);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        renderer.toneMapping = THREE.ACESFilmicToneMapping;
        renderer.toneMappingExposure = 0.8;
        document.body.appendChild(renderer.domElement);

        // --- Lighting ---
        const ambientLight = new THREE.AmbientLight(0x404060);
        scene.add(ambientLight);

        const dirLight1 = new THREE.DirectionalLight(0xe2e8f0, 1);
        dirLight1.position.set(5, 5, 5);
        scene.add(dirLight1);

        const dirLight2 = new THREE.DirectionalLight(0x94a3b8, 0.6);
        dirLight2.position.set(-5, -3, 2);
        scene.add(dirLight2);

        const spotLight = new THREE.SpotLight(0xcbd5e1, 2);
        spotLight.position.set(0, 8, 4);
        spotLight.angle = 0.5;
        spotLight.penumbra = 1;
        scene.add(spotLight);

        const pointLight = new THREE.PointLight(0xffffff, 1.5);
        pointLight.position.set(2, 3, 4);
        scene.add(pointLight);

        // --- Environment map (city-like) using a simple cube texture from threejs.org examples ---
        const envTexture = new THREE.CubeTextureLoader().load([
            'https://threejs.org/examples/textures/cube/SwedishRoyalCastle/px.jpg',
            'https://threejs.org/examples/textures/cube/SwedishRoyalCastle/nx.jpg',
            'https://threejs.org/examples/textures/cube/SwedishRoyalCastle/py.jpg',
            'https://threejs.org/examples/textures/cube/SwedishRoyalCastle/ny.jpg',
            'https://threejs.org/examples/textures/cube/SwedishRoyalCastle/pz.jpg',
            'https://threejs.org/examples/textures/cube/SwedishRoyalCastle/nz.jpg'
        ]);
        scene.environment = envTexture;
        // Optionally set background to the same texture for a more immersive feel
        // scene.background = envTexture;

        // --- Create the torus knot ---
        const geometry = new THREE.TorusKnotGeometry(1.2, 0.35, 256, 64, 2, 3);
        const material = new THREE.MeshPhysicalMaterial({
            color: 0xc0c0e0,
            roughness: 0.15,
            metalness: 1,
            clearcoat: 1,
            clearcoatRoughness: 0.1,
            emissive: 0x000000,
            envMapIntensity: 2.5,
            side: THREE.DoubleSide
        });
        const knot = new THREE.Mesh(geometry, material);
        knot.scale.set(2.6, 2.6, 2.6);
        scene.add(knot);

        // --- Animation loop ---
        function animate() {
            requestAnimationFrame(animate);

            const time = performance.now() / 1000; // seconds
            knot.rotation.x = time * 0.5;
            knot.rotation.y = time * 0.8;
            knot.rotation.z = time * 0.3;

            pointLight.intensity = 1.8 + Math.sin(time * 3) * 0.4;

            renderer.render(scene, camera);
        }

        animate();

        // --- Handle window resize ---
        window.addEventListener('resize', onWindowResize, false);
        function onWindowResize() {
            camera.aspect = window.innerWidth / window.innerHeight;
            camera.updateProjectionMatrix();
            renderer.setSize(window.innerWidth, window.innerHeight);
        }
    </script>
</body>
</html>
```
