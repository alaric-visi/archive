import { useEffect, useRef } from 'react';
import * as THREE from 'three';

const BlogArticleWireframe = () => {
    const containerRef = useRef<HTMLDivElement>(null);
    const frameId = useRef<number | null>(null);

    useEffect(() => {
        if (!containerRef.current) return;

        // --- Configuration ---
        // Adapting to White on Black theme
        const background = "#000000";
        const wireframeColor = "#ffffff";
        const wireframeOpacity = 0.15;

        // Parameters from provided code
        const planeSize = 30000;
        const segments = 12; // Fewer segments = bigger triangular look
        const speed = 8; // Keeping consistent with site speed

        // --- Scene Setup ---
        const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 1, 100000);
        camera.position.set(0, 4000, 0);
        camera.rotation.x = -Math.PI / 3.5;

        const scene = new THREE.Scene();
        scene.fog = new THREE.Fog(background, 8000, 35000);

        // --- Geometry Generation ---
        const planeGeo = new THREE.PlaneGeometry(planeSize, planeSize, segments, segments);
        const planeGeo2 = new THREE.PlaneGeometry(planeSize, planeSize, segments, segments);

        // Material
        const material = new THREE.MeshBasicMaterial({
            color: new THREE.Color(wireframeColor),
            wireframe: true,
            transparent: true,
            opacity: wireframeOpacity
        });

        const planeFront = new THREE.Mesh(planeGeo, material);
        planeFront.rotation.x = -Math.PI / 2;
        planeFront.position.z = 0;
        scene.add(planeFront);

        const planeBack = new THREE.Mesh(planeGeo2, material);
        planeBack.rotation.x = -Math.PI / 2;
        planeBack.position.z = planeSize;
        scene.add(planeBack);

        // --- Renderer ---
        const renderer = new THREE.WebGLRenderer({
            alpha: false,
            antialias: true
        });
        renderer.setSize(window.innerWidth, window.innerHeight);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        renderer.setClearColor(background, 1);
        containerRef.current.appendChild(renderer.domElement);

        // --- Animation Loop ---
        let count = 0;

        const render = () => {
            // Move planes forward
            planeFront.position.z -= speed;
            planeBack.position.z -= speed;

            // Loop planes
            if (planeFront.position.z < -planeSize) {
                planeFront.position.z = planeSize;
            }
            if (planeBack.position.z < -planeSize) {
                planeBack.position.z = planeSize;
            }

            // Gentler wave animation
            const updateVertices = (mesh: THREE.Mesh) => {
                const positionAttribute = mesh.geometry.attributes.position;
                const vertexCount = positionAttribute.count;

                for (let i = 0; i < vertexCount; i++) {
                    const x = positionAttribute.getX(i);
                    const y = positionAttribute.getY(i);

                    // Gentler wave parameters
                    const wave = Math.sin(x * 0.0004 + y * 0.0004 + count * 0.03) * 1200;

                    positionAttribute.setZ(i, wave);
                }
                positionAttribute.needsUpdate = true;
            };

            updateVertices(planeFront);
            updateVertices(planeBack);

            count += 0.04; // Slower wave animation
            renderer.render(scene, camera);
            frameId.current = requestAnimationFrame(render);
        };

        render();

        // --- Resize Handler ---
        const handleResize = () => {
            camera.aspect = window.innerWidth / window.innerHeight;
            camera.updateProjectionMatrix();
            renderer.setSize(window.innerWidth, window.innerHeight);
        };

        window.addEventListener('resize', handleResize);

        // Cleanup
        return () => {
            window.removeEventListener('resize', handleResize);
            if (frameId.current) cancelAnimationFrame(frameId.current);
            if (containerRef.current && containerRef.current.contains(renderer.domElement)) {
                containerRef.current.removeChild(renderer.domElement);
            }
            planeGeo.dispose();
            planeGeo2.dispose();
            material.dispose();
            renderer.dispose();
        };
    }, []);

    return (
        <div
            ref={containerRef}
            className="fixed inset-0 z-0 pointer-events-none"
            aria-hidden="true"
        />
    );
};

export default BlogArticleWireframe;
