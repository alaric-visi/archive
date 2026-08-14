import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

export const WaspAnimation: React.FC = () => {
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
    let bee: THREE.Group;
    
    const legParts: any[] = [];
    const wingParts: any[] = [];
    const antennaParts: any[] = [];
    const abdomenSegs: any[] = [];
    const iriMats: THREE.MeshStandardMaterial[] = [];
    let hueShift = 0;

    const cam = { dist: 3.23, yaw: 0.5, pitch: 0.22, targetYaw: 0.5, targetPitch: 0.22, targetDist: 3.23, autoYaw: 0 };
    
    function updateSize() {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      renderer.setSize(w, h);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      if (camera) {
        camera.aspect = w / h;
        if (w < 480){ cam.targetDist = Math.min(Math.max(cam.targetDist, 8.5), 13); camera.fov = 58; }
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
      camera.lookAt(0, -0.02, 0.05);
    }

    function matte(color: number, opts: any = {}) {
      return new THREE.MeshStandardMaterial(Object.assign({
        color, roughness: 0.55, metalness: 0.12, side: THREE.DoubleSide
      }, opts));
    }

    function shimmer(baseHue: number, opts: any = {}) {
      const { sat = 0.35, light = 0.72, roughness = 0.15, metalness = 0.05, opacity = 0.4, transparent = true } = opts;
      const m = new THREE.MeshStandardMaterial({
        color: 0xffffff, roughness, metalness, side: THREE.DoubleSide, transparent, opacity, depthWrite: false
      });
      m.userData = { offset: baseHue, sat, light };
      m.color.setHSL(((baseHue % 1) + 1) % 1, sat, light);
      iriMats.push(m);
      return m;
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

    function makeAntenna(side: number) {
      const grp = new THREE.Group();
      const mat = matte(0x14100c, { roughness: 0.45, metalness: 0.2 });
      grp.position.set(side * 0.045, 0.09, 0.10);
      const A = new THREE.Vector3(side * 0.03, 0.06, 0.09);
      grp.add(segmentBetween(new THREE.Vector3(0, 0, 0), A, 0.022, 0.016, mat, 8));
      const flagellum = new THREE.Group();
      flagellum.position.copy(A);
      grp.add(flagellum);
      const nSeg = 7;
      let prev = new THREE.Vector3(0, 0, 0);
      for (let i = 1; i <= nSeg; i++) {
        const f = i / nSeg;
        const next = new THREE.Vector3(
          side * (0.04 + 0.10 * f),
          0.05 - 0.28 * f * f,
          0.12 + 0.42 * f
        );
        flagellum.add(segmentBetween(prev, next, 0.015 - f * 0.006, 0.013 - f * 0.006, mat, 6));
        const joint = new THREE.Mesh(new THREE.SphereGeometry(0.014 - f * 0.006, 6, 6), mat);
        joint.position.copy(next);
        flagellum.add(joint);
        prev = next.clone();
      }
      antennaParts.push({ grp, flagellum, phase: side * 0.6 });
      return grp;
    }

    function makeLeg(side: number, cfg: any) {
      const s = side;
      const chitinDark = matte(0x0d0a06, { roughness: 0.35, metalness: 0.35 });
      const chitinMid = matte(0x1c1206, { roughness: 0.4, metalness: 0.3 });

      const root = new THREE.Group();
      root.position.set(s * cfg.x, cfg.y, cfg.z);
      root.rotation.z = s * cfg.out;
      root.rotation.x = cfg.back || 0;

      const coxaEnd = new THREE.Vector3(s * 0.025, -cfg.lenCoxa, 0.01);
      root.add(segmentBetween(new THREE.Vector3(0, 0, 0), coxaEnd, 0.036, 0.024, chitinDark, 10));
      const coxaJoint = new THREE.Mesh(new THREE.SphereGeometry(0.024, 10, 8), chitinDark);
      coxaJoint.position.copy(coxaEnd);
      root.add(coxaJoint);

      const swing = new THREE.Group();
      swing.position.copy(coxaEnd);
      root.add(swing);

      const A = new THREE.Vector3(s * 0.05, -cfg.len1, -0.02);
      swing.add(segmentBetween(new THREE.Vector3(0, 0, 0), A, 0.026, 0.016, chitinMid, 10));
      const femurJoint = new THREE.Mesh(new THREE.SphereGeometry(0.016, 8, 8), chitinMid);
      femurJoint.position.copy(A);
      swing.add(femurJoint);

      const mid = new THREE.Group();
      mid.position.copy(A);
      mid.rotation.x = cfg.baseMid;
      swing.add(mid);

      const B = new THREE.Vector3(s * 0.045, -cfg.len2, 0.03);
      mid.add(segmentBetween(new THREE.Vector3(0, 0, 0), B, 0.015, 0.008, chitinDark, 10));

      const tarsus = new THREE.Group();
      tarsus.position.copy(B);
      tarsus.rotation.x = -0.3;
      mid.add(tarsus);

      let prev = new THREE.Vector3(0, 0, 0);
      const nTar = 3;
      for (let i = 0; i < nTar; i++) {
        const segLen = cfg.len3 * (i === 0 ? 0.46 : 0.27);
        const next = new THREE.Vector3(s * 0.005, -segLen, 0.010 * i);
        const r0 = 0.009 - i * 0.002, r1 = 0.007 - i * 0.002;
        tarsus.add(segmentBetween(prev, next, r0, r1, i % 2 ? chitinDark : chitinMid, 8));
        prev = next.clone();
      }
      const C = prev;

      for (let c = -1; c <= 1; c += 2) {
        const dir = new THREE.Vector3(c * 0.3 * s, -1, 0.12).normalize();
        const tip = C.clone().add(dir.multiplyScalar(0.035));
        tarsus.add(segmentBetween(C, tip, 0.005, 0.001, chitinDark, 5));
      }

      legParts.push({ swing, mid, tarsus, phase: cfg.phase, swingAmp: cfg.swingAmp, baseMid: cfg.baseMid });
      return root;
    }

    function makeWingShape(len: number, wide: number) {
      const shape = new THREE.Shape();
      shape.moveTo(0, 0);
      shape.bezierCurveTo(len * 0.18, wide * 0.15, len * 0.30, wide * 0.95, len * 0.62, wide * 0.88);
      shape.bezierCurveTo(len * 0.92, wide * 0.80, len * 1.02, wide * 0.30, len * 0.98, 0);
      shape.bezierCurveTo(len * 0.70, -wide * 0.12, len * 0.28, -wide * 0.05, 0, 0);
      return shape;
    }

    function makeWing(side: number, cfg: any) {
      const grp = new THREE.Group();
      grp.position.set(side * cfg.x, cfg.y, cfg.z);
      grp.scale.x = side;
      grp.rotation.y = -0.10;
      grp.rotation.z = 0.05;

      const flat = new THREE.Group();
      flat.rotation.x = -Math.PI / 2;
      grp.add(flat);

      const mat = shimmer(0.10, { opacity: 0.30, light: 0.55, sat: 0.4, roughness: 0.2 });
      const shape = makeWingShape(cfg.len, cfg.wide);
      const geo = new THREE.ShapeGeometry(shape, 8);
      const mesh = new THREE.Mesh(geo, mat);
      flat.add(mesh);

      const veinMat = matte(0x2a2418, { roughness: 0.4, metalness: 0.1 });
      const nVeins = 4;
      for (let i = 0; i < nVeins; i++) {
        const f = (i + 1) / (nVeins + 1);
        const p0 = new THREE.Vector3(0, 0, 0);
        const p1 = new THREE.Vector3(cfg.len * (0.32 + f * 0.62), cfg.wide * (f * 0.55 - 0.06), 0);
        flat.add(segmentBetween(p0, p1, 0.004, 0.0015, veinMat, 4));
      }

      wingParts.push({ grp, flat, baseZ: grp.rotation.z, phase: cfg.phase, isFront: cfg.front });
      return grp;
    }

    function createBee() {
      const g = new THREE.Group();
      const body = new THREE.Group();
      g.add(body);

      const zHead = 1.30, zTail = -1.80, span = zHead - zTail;
      const radiusAt = (u: number) => {
        const head = 0.155 * Math.exp(-Math.pow((u - 0.02) / 0.09, 2));
        const thorax = 0.29 * Math.exp(-Math.pow((u - 0.19) / 0.12, 2));
        const abdomen = 0.34 * Math.exp(-Math.pow((u - 0.64) / 0.16, 2));
        const taper = Math.max(0.02, 1 - Math.pow(Math.max(0, (u - 0.82) / 0.18), 1.8));
        const base = head * 0.85 + thorax + abdomen * taper;
        const waistPinch = 1 - 0.62 * Math.exp(-Math.pow((u - 0.395) / 0.045, 2));
        return Math.max(0.045, base * waistPinch);
      };

      const stripeColor = (u: number) => {
        if (u < 0.42) return 0x0b0906;
        if (u < 0.50) return 0xf5c400;
        if (u < 0.58) return 0x0b0906;
        if (u < 0.66) return 0xf5c400;
        if (u < 0.74) return 0x0b0906;
        if (u < 0.82) return 0xf5c400;
        return 0x0b0906;
      };

      const N = 25;
      const dz = span / (N - 1);
      for (let i = 0; i < N; i++) {
        const u = i / (N - 1);
        const z = zHead - u * span;
        const rr = radiusAt(u);
        const col = stripeColor(u);
        const mat = matte(col, { roughness: 0.32, metalness: 0.28 });
        const geo = new THREE.SphereGeometry(1, 24, 20);
        fuzz(geo, 0.015, 6);
        const wide = rr * 1.0, tall = rr * 0.88, depth = Math.max(dz * 0.85, rr * 0.98);
        const seg = new THREE.Mesh(geo, mat);
        seg.scale.set(wide, tall, depth);
        seg.position.set(0, -0.015 * (1 - u) * 10 * 0.02, z);
        body.add(seg);
        abdomenSegs.push({ mesh: seg, base: new THREE.Vector3(wide, tall, depth), u, isFuzzy: false });
      }

      const petioleMat = matte(0x0b0906, { roughness: 0.32, metalness: 0.28 });
      const zWaistA = zHead - 0.33 * span, zWaistB = zHead - 0.47 * span;
      body.add(segmentBetween(
        new THREE.Vector3(0, -0.005, zWaistA),
        new THREE.Vector3(0, -0.015, zWaistB),
        radiusAt(0.33) * 0.75, radiusAt(0.47) * 0.8, petioleMat, 14));

      const zHeadFace = zHead + 0.02;
      const headGroup = new THREE.Group();
      headGroup.position.set(0, 0, zHeadFace);
      body.add(headGroup);

      const headMat = matte(0x0b0906, { roughness: 0.32, metalness: 0.28 });
      const headMesh = new THREE.Mesh(new THREE.SphereGeometry(1, 22, 18), headMat);
      headMesh.scale.set(0.16, 0.15, 0.16);
      headMesh.position.set(0, 0.01, -0.02);
      headGroup.add(headMesh);

      const eyeMat = matte(0x0c0a12, { roughness: 0.2, metalness: 0.4 });
      [-1, 1].forEach(sx => {
        const eye = new THREE.Mesh(new THREE.SphereGeometry(1, 16, 14), eyeMat);
        eye.scale.set(0.07, 0.11, 0.13);
        eye.position.set(sx * 0.115, 0.03, -0.01);
        eye.rotation.y = sx * 0.35;
        headGroup.add(eye);
        const hi = new THREE.Mesh(new THREE.SphereGeometry(0.014, 8, 8), matte(0x9fa6b0, { roughness: 0.15 }));
        hi.position.set(sx * 0.145, 0.075, 0.05);
        headGroup.add(hi);
      });

      const ocelliMat = matte(0x2a1c08, { roughness: 0.4 });
      for (let i = -1; i <= 1; i++) {
        const o = new THREE.Mesh(new THREE.SphereGeometry(0.011, 6, 6), ocelliMat);
        o.position.set(i * 0.028, 0.135, 0.035);
        headGroup.add(o);
      }

      const mandMat = matte(0x120c06, { roughness: 0.3, metalness: 0.3 });
      [-1, 1].forEach(sx => {
        const mand = new THREE.Mesh(new THREE.ConeGeometry(0.028, 0.09, 8), mandMat);
        mand.position.set(sx * 0.045, -0.095, 0.125);
        mand.rotation.x = Math.PI / 2 - 0.55;
        mand.rotation.z = sx * 0.45;
        headGroup.add(mand);
      });

      headGroup.add(makeAntenna(-1));
      headGroup.add(makeAntenna(1));

      const stingMat = matte(0x0e0a06, { roughness: 0.3, metalness: 0.3 });
      const sting = segmentBetween(new THREE.Vector3(0, 0, zTail + 0.12), new THREE.Vector3(0, -0.02, zTail - 0.14), 0.02, 0.001, stingMat, 6);
      body.add(sting);

      const wingBaseY = 0.22, wingBaseZ = zHead - 0.18 * span;
      const tegulaMat = matte(0x3a2a10, { roughness: 0.35, metalness: 0.25 });
      [
        { front: true, x: 0.09, y: wingBaseY, z: wingBaseZ, len: 1.65, wide: 0.44, phase: 0 },
        { front: false, x: 0.14, y: wingBaseY - 0.03, z: wingBaseZ - 0.14, len: 1.30, wide: 0.34, phase: 0.15 }
      ].forEach(w => {
        body.add(makeWing(-1, w));
        body.add(makeWing(1, w));
        [-1, 1].forEach(sx => {
          const teg = new THREE.Mesh(new THREE.SphereGeometry(0.045, 10, 8), tegulaMat);
          teg.scale.set(1, 0.7, 1.2);
          teg.position.set(sx * w.x, w.y - 0.01, w.z);
          body.add(teg);
        });
      });

      const legDefs = [
        { u: 0.13, out: 0.78, back: -0.15, lenCoxa: 0.06, len1: 0.32, len2: 0.34, len3: 0.20, swingAmp: 0.32, baseMid: 0.45 },
        { u: 0.21, out: 0.82, back: 0.05, lenCoxa: 0.07, len1: 0.34, len2: 0.36, len3: 0.22, swingAmp: 0.28, baseMid: 0.42 },
        { u: 0.29, out: 0.72, back: 0.35, lenCoxa: 0.08, len1: 0.36, len2: 0.40, len3: 0.24, swingAmp: 0.24, baseMid: 0.42 }
      ];
      legDefs.forEach((d, p) => {
        const rr = radiusAt(d.u);
        const cfg = Object.assign({}, d, {
          x: rr * 0.7,
          y: -rr * 0.35,
          z: zHead - d.u * span
        });
        g.add(makeLeg(1, Object.assign({}, cfg, { phase: p * 1.4 })));
        g.add(makeLeg(-1, Object.assign({}, cfg, { phase: p * 1.4 + Math.PI })));
      });

      g.scale.setScalar(1.1);
      return g;
    }

    function init() {
      scene = new THREE.Scene();
      scene.background = null;
      scene.fog = new THREE.FogExp2(0x000000, 0.024);

      camera = new THREE.PerspectiveCamera(46, 1, 0.1, 1000);
      updateSize();

      bee = createBee();
      scene.add(bee);

      scene.add(new THREE.HemisphereLight(0xfff2cf, 0x101830, 0.7));
      const key = new THREE.DirectionalLight(0xfff2d0, 1.4); key.position.set(4, 7, 6); scene.add(key);
      const rim = new THREE.PointLight(0xffd35c, 1.1, 60); rim.position.set(-6, 3, -2); scene.add(rim);
      const rim2 = new THREE.PointLight(0x6fa8ff, 0.9, 60); rim2.position.set(6, -1, -4); scene.add(rim2);
      const under = new THREE.PointLight(0xffaa33, 0.5, 40); under.position.set(0, -5, 3); scene.add(under);
      const glint = new THREE.PointLight(0xffffff, 0.9, 40); glint.position.set(2, 4, 8); scene.add(glint);

      addPointerControls();
      animate();
    }

    let flightSpeed = 0.6, flightTarget = 0.6, nextChange = 3;
    function animate() {
      animationFrameId = requestAnimationFrame(animate);
      const now = performance.now();
      const t = now * 0.001;

      hueShift = (t * 0.03) % 1;
      for (let i = 0; i < iriMats.length; i++) {
        const m = iriMats[i];
        m.color.setHSL((hueShift + m.userData.offset) % 1, m.userData.sat, m.userData.light);
      }

      if (t > nextChange) {
        flightTarget = Math.random() < 0.25 ? 0.15 : 0.7 + Math.random() * 0.8;
        nextChange = t + 2.5 + Math.random() * 3.0;
      }
      flightSpeed += (flightTarget - flightSpeed) * 0.02;

      const wingFreq = 24 + flightSpeed * 14;
      const wingAmp = 0.06 + flightSpeed * 0.30;
      wingParts.forEach(W => {
        const flap = Math.sin(t * wingFreq + W.phase);
        W.grp.rotation.z = W.baseZ + flap * wingAmp * (W.isFront ? 1 : 0.8);
        W.flat.rotation.y = flap * 0.08;
      });

      antennaParts.forEach((A, i) => {
        A.flagellum.rotation.x = Math.sin(t * 2.2 + A.phase) * 0.18;
        A.flagellum.rotation.y = Math.cos(t * 1.7 + A.phase) * 0.12;
      });

      const tuck = 1 - Math.min(1, flightSpeed / 1.2);
      legParts.forEach(L => {
        const ph = t * 3.0 + L.phase;
        const dangle = Math.sin(ph) * 0.05 * flightSpeed;
        L.swing.rotation.x = L.swingAmp * (0.15 + tuck * 0.85) + dangle;
        L.mid.rotation.x = L.baseMid + tuck * 0.4 + Math.sin(ph * 0.7) * 0.05;
      });

      for (let i = 0; i < abdomenSegs.length; i++) {
        const sd = abdomenSegs[i];
        const pulse = 1 + Math.sin(t * 3.0 - sd.u * 4.0) * (sd.isFuzzy ? 0.01 : 0.025);
        sd.mesh.scale.set(sd.base.x, sd.base.y * pulse, sd.base.z * (2 - pulse));
      }

      const hover = Math.sin(t * wingFreq * 0.5) * 0.015 * flightSpeed;
      bee.position.y = -0.05 + Math.sin(t * 1.3) * 0.08 + hover;
      bee.position.x = Math.sin(t * 0.6) * 0.12 * flightSpeed;
      bee.rotation.z = Math.sin(t * 0.6) * 0.08 * flightSpeed;
      bee.rotation.x = 0.05 + Math.sin(t * 0.9) * 0.03;
      bee.rotation.y = Math.sin(t * 0.35) * 0.15 * flightSpeed;

      if (!dragging) cam.autoYaw += 0.0012 + flightSpeed * 0.0003;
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
