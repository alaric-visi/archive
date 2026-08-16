---
layout: ../../layouts/BlogLayout.astro
title: "ThreeJS: Glowing Neural Network"
description: "An animated, glowing neural network rotating in 3D space, built natively using Three.js."
order: 20
---

## ThreeJS: Glowing Neural Network

We recently experimented with building a pure Three.js animation directly within a single HTML file without bundlers or build steps.

Below is the live result of that experiment: a beautiful glowing neural network rotating in 3D space with dynamic light sources and a starry background.

<div style="width: 100%; height: 500px; border-radius: 12px; overflow: hidden; border: 1px solid rgba(255,255,255,0.1); margin: 3rem 0;">
    <iframe src="/blog-demos/threejs-net-demo.html" style="width: 100%; height: 100%; border: none;"></iframe>
</div>

### Detailed Analysis of the Architecture

Creating a convincing 3D representation of a neural network requires a careful balance of geometry construction and atmospheric lighting. Let us break down exactly how this animation is built.

#### Scene Setup and Lighting

The foundation of any Three.js project is the scene, camera and renderer. For this experiment we use a standard `PerspectiveCamera` and a `WebGLRenderer` with antialiasing enabled for smooth edges.

However the true atmosphere comes from the complex lighting setup. We use five distinct light sources to give the scene depth and a sense of energy:

```javascript
const ambientLight = new THREE.AmbientLight(0xffffff, 0.45);
scene.add(ambientLight);

const directionalLight = new THREE.DirectionalLight(0xffffff, 0.9);
directionalLight.position.set(1, 2, 1.5);
scene.add(directionalLight);

const backLight = new THREE.PointLight(0xffaa66, 0.6);
backLight.position.set(-30, 20, -40);
scene.add(backLight);

const fillLight = new THREE.PointLight(0x66aaff, 0.4);
fillLight.position.set(0, -60, 0);
scene.add(fillLight);

const movingLight = new THREE.PointLight(0xff8855, 0.55);
movingLight.position.set(40, 30, 50);
scene.add(movingLight);
```

The `ambientLight` and `directionalLight` establish a baseline visibility. The magic happens with the three point lights. We place a warm orange `backLight` behind the network and a cool blue `fillLight` below it. Finally a `movingLight` is added which we will animate later to simulate data flowing through the network.

#### Constructing the Neural Network Nodes

To build the network we group all elements into a single `THREE.Group`. This allows us to manipulate the entire structure as one object if needed.

The nodes are distributed using spherical coordinates. We define the number of layers and the number of nodes per layer.

```javascript
for (let i = 0; i < layers; i++) {
    const currentLayerNodes = [];
    const theta = (Math.PI * 2 * i) / layers;
    const sinTheta = Math.sin(theta);
    const cosTheta = Math.cos(theta);

    for (let j = 0; j < nodesPerLayer; j++) {
        const phi = (Math.PI * 2 * j) / nodesPerLayer;
        const sinPhi = Math.sin(phi);
        const cosPhi = Math.cos(phi);

        const xPos = sphereRadiusGlobal * sinTheta * cosPhi;
        const yPos = sphereRadiusGlobal * sinTheta * sinPhi;
        const zPos = sphereRadiusGlobal * cosTheta;

        const radius = Math.max(0.35, Math.random() * maxNodeSize);
        const geometry = new THREE.SphereGeometry(radius, 24, 18);
        const node = new THREE.Mesh(geometry, nodeMaterial);
        node.position.set(xPos, yPos, zPos);

        group.add(node);
        currentLayerNodes.push(node);
    }
    layersNodes.push(currentLayerNodes);
}
```

The outer loop iterates through the layers and calculates an angle `theta` to space them evenly. The inner loop places the nodes around the circumference of each layer using an angle `phi`. We calculate the Cartesian coordinates (x, y and z) using standard trigonometric conversions.

Each node is represented by a `SphereGeometry` with a randomised radius to give the network an organic and varied appearance. We apply a highly reflective `MeshPhongMaterial` to catch the various light sources.

#### Drawing the Connections

A neural network is defined by its connections. Once we have our layers and nodes stored in the `layersNodes` array we iterate through them again to draw lines between consecutive layers.

```javascript
for (let layerIdx = 1; layerIdx < layers; layerIdx++) {
    const prevLayerNodes = layersNodes[layerIdx - 1];
    const currLayerNodes = layersNodes[layerIdx];

    for (let currNode of currLayerNodes) {
        for (let prevNode of prevLayerNodes) {
            const pointsArray = [currNode.position.clone(), prevNode.position.clone()];
            const lineGeometry = new THREE.BufferGeometry().setFromPoints(pointsArray);
            const line = new THREE.Line(lineGeometry, lineMaterial);
            group.add(line);
        }
    }
}
```

This nested loop ensures that every node in a given layer is connected to every node in the previous layer. We use `BufferGeometry` and `LineBasicMaterial` to render these connections efficiently.

#### Background Atmosphere

To give the scene a sense of scale and space we add a star field and an aura sphere.

```javascript
const starFieldGeometry = new THREE.BufferGeometry();
const starCount = 1800;
const starPositions = new Float32Array(starCount * 3);
for (let i = 0; i < starCount; i++) {
    starPositions[i*3] = (Math.random() - 0.5) * 600;
    starPositions[i*3+1] = (Math.random() - 0.5) * 400;
    starPositions[i*3+2] = (Math.random() - 0.5) * 300 - 100;
}
starFieldGeometry.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
const starMaterial = new THREE.PointsMaterial({ color: 0xaaccff, size: 0.28, transparent: true, opacity: 0.5 });
const stars = new THREE.Points(starFieldGeometry, starMaterial);
scene.add(stars);

const wireframeSphereGeo = new THREE.SphereGeometry(68, 32, 16);
const wireframeMat = new THREE.MeshBasicMaterial({ color: 0x336699, wireframe: true, transparent: true, opacity: 0.07 });
const auraSphere = new THREE.Mesh(wireframeSphereGeo, wireframeMat);
scene.add(auraSphere);
```

The star field is generated using 1800 random points distributed across a wide volume. The aura sphere is a large transparent wireframe sphere that encapsulates the entire neural network adding a subtle technological aesthetic.

#### The Animation Loop

The final piece of the puzzle is movement. We use `requestAnimationFrame` to create a continuous loop.

```javascript
function animate() {
    requestAnimationFrame(animate);

    angle += 0.0022;
    const camX = orbitRadius * Math.sin(angle) * Math.cos(verticalTilt);
    const camY = orbitRadius * Math.sin(verticalTilt);
    const camZ = orbitRadius * Math.cos(angle) * Math.cos(verticalTilt);

    camera.position.set(camX, camY, camZ);
    camera.lookAt(0, 0, 0);

    animateStars();

    const intensity = 0.55 + Math.sin(Date.now() * 0.002) * 0.2;
    movingLight.intensity = intensity;

    renderer.render(scene, camera);
}
```

The camera orbits the central point (0, 0 and 0) by incrementing an angle and calculating new coordinates. We also call a helper function `animateStars` to slowly rotate the background elements and move our floating point light. The intensity of the moving light pulsates using a sine wave based on the current time which creates a breathing effect.

### Full HTML Source

For full transparency and ease of copying here is the complete HTML code responsible for rendering the 3D neural network. You can save this exact code as an `.html` file and open it in any modern browser.

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0, user-scalable=no">
    <title>3D Net</title>
    <style>
        body {
            margin: 0;
            overflow: hidden;
            font-family: 'Segoe UI', 'Inter', system-ui, -apple-system, sans-serif;
        }
        canvas {
            display: block;
            outline: none;
        }
        .info {
            position: absolute;
            bottom: 20px;
            left: 20px;
            color: rgba(255, 255, 255, 0.65);
            background: rgba(0, 0, 0, 0.5);
            backdrop-filter: blur(6px);
            padding: 6px 14px;
            border-radius: 40px;
            font-size: 13px;
            pointer-events: none;
            z-index: 10;
            font-weight: 400;
            letter-spacing: 0.3px;
            font-family: monospace;
        }
        .info a {
            color: #ff9c66;
            text-decoration: none;
            pointer-events: auto;
        }
        @media (max-width: 600px) {
            .info { font-size: 10px; bottom: 12px; left: 12px; }
        }
    </style>
</head>
<body>
    <script type="importmap">
        {
            "imports": {
                "three": "https://unpkg.com/three@0.128.0/build/three.module.js"
            }
        }
    </script>

    <script type="module">
        import * as THREE from 'three';

        const scene = new THREE.Scene();
        scene.background = new THREE.Color(0x000000);

        const camera = new THREE.PerspectiveCamera(
            75,
            window.innerWidth / window.innerHeight,
            0.1,
            1000
        );

        const renderer = new THREE.WebGLRenderer({ antialias: true });
        renderer.setSize(window.innerWidth, window.innerHeight);
        renderer.setPixelRatio(window.devicePixelRatio);
        document.body.appendChild(renderer.domElement);

        const ambientLight = new THREE.AmbientLight(0xffffff, 0.45);
        scene.add(ambientLight);

        const directionalLight = new THREE.DirectionalLight(0xffffff, 0.9);
        directionalLight.position.set(1, 2, 1.5);
        scene.add(directionalLight);

        const backLight = new THREE.PointLight(0xffaa66, 0.6);
        backLight.position.set(-30, 20, -40);
        scene.add(backLight);

        const fillLight = new THREE.PointLight(0x66aaff, 0.4);
        fillLight.position.set(0, -60, 0);
        scene.add(fillLight);

        const movingLight = new THREE.PointLight(0xff8855, 0.55);
        movingLight.position.set(40, 30, 50);
        scene.add(movingLight);

        function createNeuralNetwork(layers, nodesPerLayer, maxNodeSize) {
            const group = new THREE.Group();
            const sphereRadiusGlobal = 50;

            const nodeMaterial = new THREE.MeshPhongMaterial({
                color: 0xFF9C66,
                shininess: 70,
                emissive: 0x221100,
                flatShading: false
            });

            const lineMaterial = new THREE.LineBasicMaterial({ color: 0xFFFFFF });

            const layersNodes = [];

            for (let i = 0; i < layers; i++) {
                const currentLayerNodes = [];
                const theta = (Math.PI * 2 * i) / layers;
                const sinTheta = Math.sin(theta);
                const cosTheta = Math.cos(theta);

                for (let j = 0; j < nodesPerLayer; j++) {
                    const phi = (Math.PI * 2 * j) / nodesPerLayer;
                    const sinPhi = Math.sin(phi);
                    const cosPhi = Math.cos(phi);

                    const xPos = sphereRadiusGlobal * sinTheta * cosPhi;
                    const yPos = sphereRadiusGlobal * sinTheta * sinPhi;
                    const zPos = sphereRadiusGlobal * cosTheta;

                    const radius = Math.max(0.35, Math.random() * maxNodeSize);
                    const geometry = new THREE.SphereGeometry(radius, 24, 18);
                    const node = new THREE.Mesh(geometry, nodeMaterial);
                    node.position.set(xPos, yPos, zPos);

                    group.add(node);
                    currentLayerNodes.push(node);
                }
                layersNodes.push(currentLayerNodes);
            }

            for (let layerIdx = 1; layerIdx < layers; layerIdx++) {
                const prevLayerNodes = layersNodes[layerIdx - 1];
                const currLayerNodes = layersNodes[layerIdx];

                for (let currNode of currLayerNodes) {
                    for (let prevNode of prevLayerNodes) {
                        const pointsArray = [currNode.position.clone(), prevNode.position.clone()];
                        const lineGeometry = new THREE.BufferGeometry().setFromPoints(pointsArray);
                        const line = new THREE.Line(lineGeometry, lineMaterial);
                        group.add(line);
                    }
                }
            }

            return group;
        }

        const neuralNetwork = createNeuralNetwork(10, 15, 2.2);
        scene.add(neuralNetwork);

        const starFieldGeometry = new THREE.BufferGeometry();
        const starCount = 1800;
        const starPositions = new Float32Array(starCount * 3);
        for (let i = 0; i < starCount; i++) {
            starPositions[i*3] = (Math.random() - 0.5) * 600;
            starPositions[i*3+1] = (Math.random() - 0.5) * 400;
            starPositions[i*3+2] = (Math.random() - 0.5) * 300 - 100;
        }
        starFieldGeometry.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
        const starMaterial = new THREE.PointsMaterial({ color: 0xaaccff, size: 0.28, transparent: true, opacity: 0.5 });
        const stars = new THREE.Points(starFieldGeometry, starMaterial);
        scene.add(stars);

        const wireframeSphereGeo = new THREE.SphereGeometry(68, 32, 16);
        const wireframeMat = new THREE.MeshBasicMaterial({ color: 0x336699, wireframe: true, transparent: true, opacity: 0.07 });
        const auraSphere = new THREE.Mesh(wireframeSphereGeo, wireframeMat);
        scene.add(auraSphere);

        let angle = 0;
        const orbitRadius = 110;
        const verticalTilt = Math.PI / 9;

        function animateStars() {
            stars.rotation.y += 0.0004;
            stars.rotation.x += 0.0002;
            auraSphere.rotation.y += 0.0006;
            auraSphere.rotation.x += 0.0003;
            movingLight.position.x = 45 * Math.sin(Date.now() * 0.0006);
            movingLight.position.z = 45 * Math.cos(Date.now() * 0.0007);
        }

        function animate() {
            requestAnimationFrame(animate);

            angle += 0.0022;
            const camX = orbitRadius * Math.sin(angle) * Math.cos(verticalTilt);
            const camY = orbitRadius * Math.sin(verticalTilt);
            const camZ = orbitRadius * Math.cos(angle) * Math.cos(verticalTilt);

            camera.position.set(camX, camY, camZ);
            camera.lookAt(0, 0, 0);

            animateStars();

            const intensity = 0.55 + Math.sin(Date.now() * 0.002) * 0.2;
            movingLight.intensity = intensity;

            renderer.render(scene, camera);
        }

        animate();

        window.addEventListener('resize', onWindowResize, false);
        function onWindowResize() {
            const width = window.innerWidth;
            const height = window.innerHeight;
            renderer.setSize(width, height);
            camera.aspect = width / height;
            camera.updateProjectionMatrix();
        }

        console.log('3D Neural Network ready | Layers: 10, Nodes per layer: 15, Connections: 2025');
    </script>
</body>
</html>
```
