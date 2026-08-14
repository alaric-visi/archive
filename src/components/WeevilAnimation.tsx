import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

export const WeevilAnimation: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!containerRef.current || !canvasRef.current) return;

    const container = containerRef.current;
    const canvas = canvasRef.current;
    
    let animationFrameId: number;
    let dragging = false;
    let lastX = 0;
    let lastY = 0;
    let pinchD = 0;
    
    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
    renderer.setClearColor(0x000000, 0);

    let scene: THREE.Scene;
    let camera: THREE.PerspectiveCamera;
    let weevil: THREE.Group;
    
    const legParts: any[] = [];
    const antennaParts: any[] = [];
    let neck: any = null;
    let elytra: THREE.Group | null = null;
    let abdomenMesh: THREE.Mesh | null = null;

    // Use 4.0 as provided in the original HTML code
    const cam = { dist: 4.0, yaw: 0.55, pitch: 0.22, targetYaw: 0.55, targetPitch: 0.22, targetDist: 4.0, autoYaw: 0 };
    
    function updateSize() {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      renderer.setSize(w, h);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      if (camera) {
        camera.aspect = w / h;
        if (w < 480){ cam.targetDist = Math.min(Math.max(cam.targetDist, 8), 13); camera.fov = 58; }
        else if (w < 768){ camera.fov = 52; }
        else { camera.fov = 46; }
        
        if (w >= 768) {
          camera.setViewOffset(w, h, -w * 0.15, 0, w, h);
        } else {
          camera.clearViewOffset();
        }
        camera.updateProjectionMatrix();
      }
    }

    function applyCamera() {
      cam.yaw += (cam.targetYaw - cam.yaw) * 0.08;
      cam.pitch += (cam.targetPitch - cam.pitch) * 0.08;
      cam.dist += (cam.targetDist - cam.dist) * 0.08;
      const total = cam.yaw + cam.autoYaw;
      const p = Math.max(-1.35, Math.min(1.35, cam.pitch));
      camera.position.set(
        Math.sin(total) * Math.cos(p) * cam.dist,
        Math.sin(p) * cam.dist + 0.35,
        Math.cos(total) * Math.cos(p) * cam.dist
      );
      camera.lookAt(0, 0.15, 0.0);
    }

    function matte(color: number, opts: any = {}) {
      return new THREE.MeshStandardMaterial(Object.assign({
        color, roughness: 0.55, metalness: 0.12, side: THREE.DoubleSide
      }, opts));
    }

    function fuzz(geo: THREE.BufferGeometry, amp: number, freq: number) {
      const pos = geo.attributes.position as THREE.BufferAttribute;
      const v = new THREE.Vector3();
      for (let i = 0; i < pos.count; i++) {
        v.fromBufferAttribute(pos, i);
        const n = (Math.sin(v.x * freq) * Math.cos(v.y * freq * 1.3) + Math.sin(v.z * freq * 1.7)) * 0.5;
        const d = 1 + amp * n + amp * 0.4 * (Math.random() - 0.5);
        v.multiplyScalar(d);
        pos.setXYZ(i, v.x, v.y, v.z);
      }
      pos.needsUpdate = true;
      geo.computeVertexNormals();
    }

    function segmentBetween(p0: THREE.Vector3, p1: THREE.Vector3, r0: number, r1: number, material: THREE.Material, radialSeg = 10) {
      const dir = new THREE.Vector3().subVectors(p1, p0);
      const len = dir.length();
      const geo = new THREE.CylinderGeometry(r1, r0, len, radialSeg, 1, false);
      const mesh = new THREE.Mesh(geo, material);
      mesh.position.copy(p0).add(p1).multiplyScalar(0.5);
      mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.clone().normalize());
      return mesh;
    }

    const inkMat = matte(0x0a0a0c, { roughness: 0.3, metalness: 0.35 });
    const inkMat2 = matte(0x16161a, { roughness: 0.38, metalness: 0.3 });
    const redMat = matte(0xc41e10, { roughness: 0.25, metalness: 0.2 });
    const redDark = matte(0x8f130a, { roughness: 0.3, metalness: 0.18 });

    function makeLeg(side: number, cfg: any) {
      const s = side;
      const root = new THREE.Group();
      root.position.set(s * cfg.x, cfg.y, cfg.z);
      root.rotation.z = s * cfg.out;
      root.rotation.x = cfg.back || 0;

      const coxaEnd = new THREE.Vector3(s * 0.02, -0.05, 0.005);
      root.add(segmentBetween(new THREE.Vector3(0, 0, 0), coxaEnd, 0.032, 0.022, inkMat, 8));

      const swing = new THREE.Group();
      swing.position.copy(coxaEnd);
      root.add(swing);

      const A = new THREE.Vector3(s * 0.05, -cfg.len1, -0.01);
      swing.add(segmentBetween(new THREE.Vector3(0, 0, 0), A, 0.022, 0.014, inkMat2, 8));
      const kneeJoint = new THREE.Mesh(new THREE.SphereGeometry(0.015, 8, 6), inkMat);
      kneeJoint.position.copy(A);
      swing.add(kneeJoint);

      const mid = new THREE.Group();
      mid.position.copy(A);
      mid.rotation.x = cfg.baseMid;
      swing.add(mid);

      const B = new THREE.Vector3(s * 0.035, -cfg.len2, 0.02);
      mid.add(segmentBetween(new THREE.Vector3(0, 0, 0), B, 0.013, 0.007, inkMat, 8));

      const tarsus = new THREE.Group();
      tarsus.position.copy(B);
      tarsus.rotation.x = -0.25;
      mid.add(tarsus);

      let prev = new THREE.Vector3(0, 0, 0);
      for (let i = 0; i < 3; i++) {
        const segLen = cfg.len3 * (i === 0 ? 0.45 : 0.28);
        const next = new THREE.Vector3(s * 0.004, -segLen, 0.008 * i);
        tarsus.add(segmentBetween(prev, next, 0.007 - i * 0.0015, 0.0055 - i * 0.0015, i % 2 ? inkMat : inkMat2, 6));
        prev = next.clone();
      }
      for (let c = -1; c <= 1; c += 2) {
        const dir = new THREE.Vector3(c * 0.3 * s, -1, 0.1).normalize();
        tarsus.add(segmentBetween(prev, prev.clone().add(dir.multiplyScalar(0.025)), 0.004, 0.001, inkMat, 4));
      }

      legParts.push({ swing, mid, phase: cfg.phase, swingAmp: cfg.swingAmp, baseMid: cfg.baseMid });
      return root;
    }

    function makeAntenna(side: number) {
      const grp = new THREE.Group();
      grp.position.set(side * 0.035, 0.01, 0.06);
      const A = new THREE.Vector3(side * 0.05, 0.015, 0.05);
      grp.add(segmentBetween(new THREE.Vector3(0, 0, 0), A, 0.008, 0.006, inkMat, 6));
      const flagellum = new THREE.Group();
      flagellum.position.copy(A);
      grp.add(flagellum);
      const B = new THREE.Vector3(side * 0.05, -0.03, 0.055);
      flagellum.add(segmentBetween(new THREE.Vector3(0, 0, 0), B, 0.006, 0.004, inkMat, 5));
      const club = new THREE.Mesh(new THREE.SphereGeometry(0.011, 6, 6), inkMat2);
      club.position.copy(B);
      flagellum.add(club);
      antennaParts.push({ flagellum, phase: side * 0.7 });
      return grp;
    }

    function createWeevil() {
      const g = new THREE.Group();

      const abdomen = new THREE.Group();
      abdomen.position.set(0, 0.02, -0.52);
      g.add(abdomen);

      const belly = new THREE.Mesh(new THREE.SphereGeometry(1, 24, 20), inkMat2);
      belly.scale.set(0.45, 0.38, 0.60);
      abdomen.add(belly);
      abdomenMesh = belly;

      elytra = new THREE.Group();
      elytra.position.set(0, 0.06, 0.28);
      abdomen.add(elytra);
      const caseGeo = new THREE.SphereGeometry(1, 26, 20);
      fuzz(caseGeo, 0.008, 9);
      const cases = new THREE.Mesh(caseGeo, redMat);
      cases.scale.set(0.47, 0.34, 0.62);
      cases.position.set(0, 0.02, -0.28);
      elytra.add(cases);

      const seam = new THREE.Mesh(new THREE.SphereGeometry(1, 8, 12), inkMat);
      seam.scale.set(0.008, 0.345, 0.625);
      seam.position.set(0, 0.02, -0.28);
      elytra.add(seam);

      for (let row = -3; row <= 3; row++) {
        if (row === 0) continue;
        for (let k = 0; k < 9; k++) {
          const fz = -0.62 + (k / 8) * 0.58;
          const fx = row * 0.11;
          const nx = fx / 0.47, nz = (fz + 0.28) / 0.62;
          const nySq = 1 - nx * nx - nz * nz;
          if (nySq < 0.05) continue;
          const fy = Math.sqrt(nySq) * 0.34;
          const pit = new THREE.Mesh(new THREE.SphereGeometry(0.011, 5, 5), redDark);
          pit.position.set(fx, 0.02 + fy, fz);
          elytra.add(pit);
        }
      }

      const thorax = new THREE.Mesh(new THREE.SphereGeometry(1, 20, 16), inkMat);
      thorax.scale.set(0.22, 0.20, 0.30);
      thorax.position.set(0, 0.06, 0.12);
      g.add(thorax);

      const lower = new THREE.Group();
      lower.position.set(0, 0.14, 0.32);
      lower.rotation.x = -0.55;
      g.add(lower);

      const L1 = new THREE.Vector3(0, 0.55, 0.10);
      lower.add(segmentBetween(new THREE.Vector3(0, 0, 0), L1, 0.075, 0.048, inkMat, 12));
      const collar = new THREE.Mesh(new THREE.SphereGeometry(0.085, 12, 10), inkMat);
      collar.scale.set(1, 0.7, 1.1);
      lower.add(collar);
      const hinge1 = new THREE.Mesh(new THREE.SphereGeometry(0.05, 10, 8), inkMat2);
      hinge1.position.copy(L1);
      lower.add(hinge1);

      const upper = new THREE.Group();
      upper.position.copy(L1);
      upper.rotation.x = 0.85;
      lower.add(upper);

      const L2 = new THREE.Vector3(0, 0.44, 0.06);
      upper.add(segmentBetween(new THREE.Vector3(0, 0, 0), L2, 0.042, 0.028, inkMat2, 10));
      const hinge2 = new THREE.Mesh(new THREE.SphereGeometry(0.032, 10, 8), inkMat);
      hinge2.position.copy(L2);
      upper.add(hinge2);

      const head = new THREE.Group();
      head.position.copy(L2);
      head.rotation.x = -0.35;
      upper.add(head);

      const skull = new THREE.Mesh(new THREE.SphereGeometry(1, 16, 12), inkMat);
      skull.scale.set(0.065, 0.06, 0.095);
      skull.position.set(0, 0.01, 0.04);
      head.add(skull);

      [-1, 1].forEach(sx => {
        const eye = new THREE.Mesh(new THREE.SphereGeometry(0.026, 10, 8), matte(0x000000, { roughness: 0.15, metalness: 0.5 }));
        eye.position.set(sx * 0.055, 0.015, 0.05);
        head.add(eye);
        const hi = new THREE.Mesh(new THREE.SphereGeometry(0.007, 6, 6), matte(0x8a8a90, { roughness: 0.2 }));
        hi.position.set(sx * 0.066, 0.028, 0.062);
        head.add(hi);
      });

      const rostrum = segmentBetween(new THREE.Vector3(0, 0, 0.10), new THREE.Vector3(0, -0.015, 0.20), 0.022, 0.012, inkMat2, 8);
      head.add(rostrum);
      [-1, 1].forEach(sx => {
        const mand = new THREE.Mesh(new THREE.ConeGeometry(0.007, 0.02, 5), inkMat);
        mand.position.set(sx * 0.008, -0.018, 0.21);
        mand.rotation.x = Math.PI / 2 - 0.3;
        mand.rotation.z = sx * 0.4;
        head.add(mand);
      });

      head.add(makeAntenna(-1));
      head.add(makeAntenna(1));

      neck = { lower, upper, head, baseLower: -0.55, baseUpper: 0.85, baseHead: -0.35 };

      const legDefs = [
        { x: 0.18, y: -0.04, z: 0.22, out: 0.65, back: -0.2, len1: 0.24, len2: 0.26, len3: 0.13, swingAmp: 0.35, baseMid: 0.5 },
        { x: 0.22, y: -0.06, z: -0.10, out: 0.75, back: 0.1, len1: 0.28, len2: 0.30, len3: 0.14, swingAmp: 0.30, baseMid: 0.45 },
        { x: 0.26, y: -0.10, z: -0.48, out: 0.70, back: 0.45, len1: 0.30, len2: 0.34, len3: 0.15, swingAmp: 0.26, baseMid: 0.45 }
      ];
      legDefs.forEach((d, p) => {
        g.add(makeLeg(1, Object.assign({}, d, { phase: p * 2.1 })));
        g.add(makeLeg(-1, Object.assign({}, d, { phase: p * 2.1 + Math.PI })));
      });

      g.scale.setScalar(1.5);
      g.position.y = -0.15;
      return g;
    }

    function init() {
      scene = new THREE.Scene();
      scene.background = null;
      scene.fog = new THREE.FogExp2(0x000000, 0.026);

      camera = new THREE.PerspectiveCamera(46, 1, 0.1, 1000);
      updateSize();

      weevil = createWeevil();
      scene.add(weevil);

      scene.add(new THREE.HemisphereLight(0xffffff, 0x141020, 0.6));
      const key = new THREE.DirectionalLight(0xffffff, 1.4); key.position.set(4, 7, 6); scene.add(key);
      const rim = new THREE.PointLight(0x33ccff, 1.0, 60); rim.position.set(-6, 3, -4); scene.add(rim);
      const rim2 = new THREE.PointLight(0xff7733, 0.9, 60); rim2.position.set(6, -2, -3); scene.add(rim2);
      const glint = new THREE.PointLight(0xffffff, 1.0, 40); glint.position.set(2, 4, 8); scene.add(glint);

      addPointerControls();
      animate();
    }

    let gaitSpeed = 0.5, gaitTarget = 0.5, nextChange = 3;
    let elytraFlick = 0, nextFlick = 6;
    let walkTime = 0;
    
    function animate() {
      animationFrameId = requestAnimationFrame(animate);
      const t = performance.now() * 0.001;

      if (t > nextChange) {
        gaitTarget = Math.random() < 0.4 ? 0.06 : 0.45 + Math.random() * 0.5;
        nextChange = t + 2.5 + Math.random() * 4.0;
      }
      gaitSpeed += (gaitTarget - gaitSpeed) * 0.02;
      walkTime += gaitSpeed * 0.05;

      legParts.forEach(L => {
        const ph = walkTime + L.phase;
        L.swing.rotation.x = L.swingAmp * Math.sin(ph) * Math.min(1, gaitSpeed * 2);
        const recover = Math.max(0, Math.cos(ph));
        const ease = recover * recover * (3 - 2 * recover);
        L.mid.rotation.x = L.baseMid + 0.4 * ease * Math.min(1, gaitSpeed * 2);
      });

      if (neck) {
        const display = Math.max(0, 1.0 - gaitSpeed * 1.4);
        const slowBob = Math.sin(t * 0.7);
        const nod = Math.sin(t * 1.9) * 0.10 * display;
        neck.lower.rotation.x = neck.baseLower + slowBob * 0.10 + nod + Math.sin(walkTime * 2) * 0.02 * gaitSpeed;
        neck.upper.rotation.x = neck.baseUpper - slowBob * 0.14 - nod * 1.4;
        neck.head.rotation.x = neck.baseHead + slowBob * 0.05 + nod * 0.5;
        neck.head.rotation.y = Math.sin(t * 0.5) * 0.35 * display + Math.sin(t * 1.3) * 0.05;
        neck.lower.rotation.z = Math.sin(walkTime) * 0.03 * gaitSpeed + Math.sin(t * 0.4) * 0.02;
      }

      antennaParts.forEach(A => {
        A.flagellum.rotation.x = Math.sin(t * 3.1 + A.phase) * 0.25;
        A.flagellum.rotation.z = Math.cos(t * 2.4 + A.phase) * 0.15;
      });

      if (t > nextFlick) { elytraFlick = 1; nextFlick = t + 7 + Math.random() * 9; }
      elytraFlick = Math.max(0, elytraFlick - 0.03);
      if (elytra) {
        const pop = Math.sin(Math.min(1, (1 - elytraFlick)) * Math.PI);
        elytra.rotation.x = -pop * 0.12 * (elytraFlick > 0 ? 1 : 0);
      }

      if (abdomenMesh) {
        const b = 1 + Math.sin(t * 1.1) * 0.02;
        abdomenMesh.scale.set(0.45 * b, 0.38 * (2 - b), 0.60);
      }

      const busy = Math.min(1, gaitSpeed * 1.6);
      weevil.rotation.z = Math.sin(walkTime) * 0.03 * busy;
      weevil.rotation.x = Math.sin(walkTime * 2) * 0.012 * busy + Math.sin(t * 0.6) * 0.008;
      weevil.position.y = -0.15 + Math.abs(Math.sin(walkTime)) * 0.015 * busy;
      weevil.position.x = Math.sin(t * 0.09) * 0.15 * gaitSpeed;

      if (!dragging) cam.autoYaw += 0.0012 + gaitSpeed * 0.0004;
      applyCamera();

      renderer.render(scene, camera);
    }

    const onPointerDown = (e: PointerEvent) => { dragging = true; lastX = e.clientX; lastY = e.clientY; container.setPointerCapture(e.pointerId); };
    const onPointerMove = (e: PointerEvent) => {
      if (!dragging) return;
      cam.targetYaw += (e.clientX - lastX) * 0.006;
      cam.targetPitch += (e.clientY - lastY) * 0.006;
      lastX = e.clientX; lastY = e.clientY;
    };
    const onPointerStop = () => dragging = false;
    const onWheel = (e: WheelEvent) => { e.preventDefault(); cam.targetDist = Math.max(4, Math.min(15, cam.targetDist + e.deltaY * 0.01)); };
    const onTouchMove = (e: TouchEvent) => {
      if (e.touches.length === 2) {
        const dx = e.touches[0].clientX - e.touches[1].clientX, dy = e.touches[0].clientY - e.touches[1].clientY;
        const d = Math.hypot(dx, dy);
        if (pinchD) cam.targetDist = Math.max(4, Math.min(15, cam.targetDist + (pinchD - d) * 0.02));
        pinchD = d;
      }
    };
    const onTouchEnd = () => pinchD = 0;

    function addPointerControls() {
      container.addEventListener('pointerdown', onPointerDown);
      container.addEventListener('pointermove', onPointerMove);
      container.addEventListener('pointerup', onPointerStop);
      container.addEventListener('pointercancel', onPointerStop);
      container.addEventListener('pointerleave', onPointerStop);
      container.addEventListener('wheel', onWheel, { passive: false });
      container.addEventListener('touchmove', onTouchMove, { passive: true });
      container.addEventListener('touchend', onTouchEnd);
    }

    function removePointerControls() {
      container.removeEventListener('pointerdown', onPointerDown);
      container.removeEventListener('pointermove', onPointerMove);
      container.removeEventListener('pointerup', onPointerStop);
      container.removeEventListener('pointercancel', onPointerStop);
      container.removeEventListener('pointerleave', onPointerStop);
      container.removeEventListener('wheel', onWheel);
      container.removeEventListener('touchmove', onTouchMove);
      container.removeEventListener('touchend', onTouchEnd);
    }

    window.addEventListener('resize', updateSize);
    
    init();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', updateSize);
      removePointerControls();
      
      if (renderer) renderer.dispose();
      
      scene.traverse((object: any) => {
        if (!object.isMesh) return;
        if (object.geometry) object.geometry.dispose();
        if (object.material) {
          if (Array.isArray(object.material)) {
            object.material.forEach((mat: THREE.Material) => mat.dispose());
          } else {
            object.material.dispose();
          }
        }
      });
    };
  }, []);

  return (
    <div ref={containerRef} className="fixed inset-0 pointer-events-none z-0">
      <canvas 
        ref={canvasRef} 
        className="w-full h-full pointer-events-none block" 
      />
      <div className="absolute top-0 right-0 w-full md:w-[70%] h-full z-20 cursor-grab active:cursor-grabbing pointer-events-auto" style={{ touchAction: 'none' }} />
    </div>
  );
};
