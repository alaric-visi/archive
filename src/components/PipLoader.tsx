import React, { useEffect, useRef } from 'react';
import './PipLoader.css';

export const PipLoader: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    
    const buf = document.createElement('canvas');
    const bctx = buf.getContext('2d');
    if (!bctx) return;
    
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const WHITE = '#FFFFFF';
    const GHOST_A = '#FF2E88', GHOST_B = '#2EE6FF';   // glitch ghosts split into pink and cyan
    const EYE = '#FFC21A'; // Hardcoding fallback since CSS variable reading might be tricky without DOM mount completion, or we can just read it:
    
    let W = 0, H = 0, dpr = 1;
    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      const r = canvas!.getBoundingClientRect();
      W = Math.round(r.width * dpr); H = Math.round(r.height * dpr);
      canvas!.width = buf.width = W;
      canvas!.height = buf.height = H;
    }
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);
    resize();

    const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
    const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
    const smooth = (t: number) => t * t * (3 - 2 * t);
    const add = (a: number[], b: number[]) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
    const mul = (a: number[], s: number) => [a[0] * s, a[1] * s, a[2] * s];
    const cross = (a: number[], b: number[]) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
    const norm = (a: number[]) => { const l = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };
    const mix3 = (a: number[], b: number[], t: number) => [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)];

    const HUES = [0, 50, 100, 160, 210, 260, 310, 360];
    const paint: Record<string, CanvasGradient | string> = {};
    function rainbow(cx: number, cy: number, angle: number, light: number) {
      const g = (bctx as any).createConicGradient
        ? (bctx as any).createConicGradient(angle, cx, cy)
        : bctx!.createLinearGradient(cx - W * 0.3, cy, cx + W * 0.3, cy);
      HUES.forEach((h, i) => g.addColorStop(i / (HUES.length - 1), `hsl(${h % 360}, 100%, ${light}%)`));
      return g;
    }

    const L = 0.62, RD = 0.42, RI = 0.66;
    function profile(th: number, k: number) {
      const s = Math.max(0, Math.sin(th)), c = Math.cos(th);
      const xd = -L * c, rd = RD * Math.pow(s, 0.85) * (0.55 + 0.45 * Math.pow((1 - c) / 2, 0.7));
      const xi = -RI * c + 0.03, ri = RI * s;
      return [lerp(xd, xi, k), lerp(rd, ri, k)];
    }
    const surf = (th: number, phi: number, k: number) => { const [x, r] = profile(th, k); return [x, r * Math.sin(phi), r * Math.cos(phi)]; };

    function frameAt(th: number, phi: number, k: number) {
      const h = 1e-3;
      th = Math.min(Math.PI - h, Math.max(h, th));
      const [x0, r0] = profile(th - h, k), [x1, r1] = profile(th + h, k);
      const dX = x1 - x0, dR = r1 - r0, sp = Math.sin(phi), cp = Math.cos(phi);
      return {
        p: surf(th, phi, k),
        n: norm([-dR, dX * sp, dX * cp]),
        fwd: norm([dX, dR * sp, dR * cp]),
        side: [0, cp, -sp]
      };
    }

    function addOutline(out: any[], k: number, cam: number[]) {
      const rho = Math.hypot(cam[1], cam[2]), psi = Math.atan2(cam[1], cam[2]);
      const qAt = (th: number) => {
        const h = 1e-3, [x0, r0] = profile(th - h, k), [x1, r1] = profile(th + h, k);
        return x1 - x0 > 1e-9 ? (r1 - r0) * cam[0] / ((x1 - x0) * rho) : Infinity;
      };
      const edge = (thIn: number, thOut: number) => {
        for (let j = 0; j < 14; j++) {
          const m = (thIn + thOut) / 2;
          if (Math.abs(qAt(m)) <= 1) thIn = m; else thOut = m;
        }
        return thIn;
      };
      const trace = (a: number, b: number) => {
        const N = 40, plus = [], minus = [];
        for (let j = 0; j <= N; j++) {
          const th = a + (b - a) * (1 - Math.cos(Math.PI * j / N)) / 2;
          const ang = Math.acos(Math.max(-1, Math.min(1, qAt(th))));
          plus.push(surf(th, psi + ang, k));
          minus.push(surf(th, psi - ang, k));
        }
        out.push({ pts: plus.concat(minus.reverse()), color: 'rainbowHi', w: 1.5 });
      };
      const STEPS = 48;
      let from = 0, prevTh = 0, prevOk = false;
      for (let i = 1; i <= STEPS; i++) {
        const th = Math.PI * i / STEPS, ok = i < STEPS && Math.abs(qAt(th)) <= 1;
        if (ok && !prevOk) from = edge(th, prevTh);
        if (!ok && prevOk) trace(from, edge(prevTh, th));
        prevTh = th; prevOk = ok;
      }
    }

    function addContours(out: any[], k: number) {
      for (const f of [0.3, 0.52, 0.74]) {
        out.push({ pts: Array.from({ length: 29 }, (_, j) => surf(f * Math.PI, 2 * Math.PI * j / 28, k)), color: 'rainbow', w: 0.8, dim: true });
      }
      for (const phi of [Math.PI / 2, -Math.PI / 2, 0, Math.PI]) {
        out.push({ pts: Array.from({ length: 25 }, (_, j) => surf((0.04 + 0.92 * j / 24) * Math.PI, phi, k)), color: 'rainbow', w: 0.8, dim: true });
      }
    }

    const TH_EYE = 0.78 * Math.PI, PHI_EYE = 0.42;
    const EYES = [PHI_EYE, Math.PI - PHI_EYE];
    const disc = (c: number[], u: number[], v: number[], r: number, n = 16) =>
      Array.from({ length: n + 1 }, (_, j) => { const a = 2 * Math.PI * j / n; return add(c, add(mul(u, Math.cos(a) * r), mul(v, Math.sin(a) * r))); });

    function addFace(out: any[], k: number, mouth: number) {
      for (const phi of EYES) {
        const f = frameAt(TH_EYE, phi, k);
        const c = add(f.p, mul(f.n, 0.02));
        out.push({ pts: disc(c, f.fwd, f.side, 0.072), color: 'rainbowHi', w: 1.2 });
        out.push({ pts: disc(add(c, mul(f.n, 0.006)), f.fwd, f.side, 0.048), color: EYE, w: 1.2, fill: 0.22, glow: 0.3 });
        const pupil = add(add(c, mul(f.n, 0.012)), mul(f.fwd, 0.012));
        out.push({ pts: disc(pupil, f.fwd, f.side, 0.02, 10), color: WHITE, w: 1, fill: 0.9 });
      }
      const [xn] = profile(Math.PI, k);
      const mc = [xn + 0.012, -0.03, 0];
      out.push({ pts: disc(mc, [0, 1, 0], [0, 0, 1], 1, 16).map(([x, y, z]) => [x, mc[1] + (y - mc[1]) * (0.012 + 0.03 * mouth), z * (0.035 + 0.012 * mouth)]),
                 color: 'rainbowHi', w: 1.2 });
    }

    const SPIKES: any[] = [];
    for (let i = 0; i < 120; i++) {
      const th = Math.acos(1 - 2 * (i + 0.5) / 120), phi = i * 2.39996323;
      if (th < 0.13 * Math.PI || th > 0.92 * Math.PI) continue;
      const nearEye = EYES.some((pe) => {
        const dp = Math.atan2(Math.sin(phi - pe), Math.cos(phi - pe)) * Math.sin(th);
        return Math.hypot(th - TH_EYE, dp) < 0.3;
      });
      if (nearEye) continue;
      const hash = Math.sin(i * 12.9898) * 43758.5453;
      SPIKES.push({ th, phi, len: 0.8 + 0.4 * (hash - Math.floor(hash)) });
    }
    function addSpikes(out: any[], k: number) {
      const up = smooth(clamp01(k));
      const len = lerp(0.035, 0.16, up);
      for (const s of SPIKES) {
        const f = frameAt(s.th, s.phi, k);
        const flat = add(mul(f.fwd, -0.95), mul(f.n, 0.25));
        const d = norm(mix3(flat, f.n, up));
        out.push({ pts: [f.p, add(f.p, mul(d, len * s.len))], color: 'rainbow', w: lerp(0.8, 1.1, up), dim: up < 0.3 });
      }
    }

    function addFan(out: any[], root: number[], A: number[], B: number[], len: number, a0: number, a1: number, n: number, ripple: number, phase: number) {
      const normal = norm(cross(A, B)), tips = [];
      for (let i = 0; i < n; i++) {
        const a = lerp(a0, a1, i / (n - 1));
        const l = len * (0.82 + 0.18 * Math.sin(Math.PI * i / (n - 1)));
        const d = add(mul(A, Math.cos(a)), mul(B, Math.sin(a)));
        const wave = mul(normal, ripple * Math.sin(phase - i * 0.9));
        const tip = add(add(root, mul(d, l)), wave);
        tips.push(tip);
        out.push({ pts: [root, add(add(root, mul(d, l * 0.5)), mul(wave, 0.3)), tip], color: 'rainbow', w: 0.8, dim: true });
      }
      out.push({ pts: tips, color: 'rainbowHi', w: 1.1 });
    }

    function addFins(out: any[], k: number, swim: any) {
      const kc = clamp01(k);
      const tw = lerp(0.42, 0.12, kc) * Math.sin(swim.tail);
      const back = [-Math.cos(tw), 0, Math.sin(tw)];
      const [xt] = profile(0, k);
      addFan(out, [xt + 0.01, 0, 0], back, [0, 1, 0], 0.28, -0.8, 0.8, 9, 0.025, swim.tail * 2);
      const dw = lerp(0.5, 0.25, kc) * Math.sin(swim.tail + 1.2);
      const dback = [-Math.cos(dw), 0, Math.sin(dw)];
      addFan(out, surf(0.2 * Math.PI, Math.PI / 2, k), dback, [0, 1, 0], 0.16, 0.2, 1.25, 6, 0.02, swim.tail * 2);
      addFan(out, surf(0.2 * Math.PI, -Math.PI / 2, k), dback, [0, -1, 0], 0.15, 0.2, 1.2, 6, 0.02, swim.tail * 2);
      [-0.15, Math.PI + 0.15].forEach((phi, i) => {
        const f = frameAt(0.64 * Math.PI, phi, k);
        const beat = 0.55 + 0.4 * Math.sin(swim.fins + i * Math.PI);
        const A = norm(add(mul(f.fwd, -Math.cos(beat)), mul(f.n, Math.sin(beat))));
        addFan(out, f.p, A, f.side, 0.15, -0.8, 0.8, 6, 0.02, swim.fins);
      });
    }

    const PERIOD = reduced ? 6 : 3.6;
    const backOut = (u: number) => 1 + 2.70158 * (u - 1) ** 3 + 1.70158 * (u - 1) ** 2;
    function puff(q: number) {
      if (q < 0.28) return [0, 0, false] as const;
      if (q < 0.34) return [0, smooth((q - 0.28) / 0.06), false] as const;
      if (q < 0.44) { const u = (q - 0.34) / 0.1; return [backOut(u), 1 - smooth(u), false] as const; }
      if (q < 0.72) return [1 + 0.025 * Math.sin((q - 0.44) / 0.28 * Math.PI * 4), 0, false] as const;
      if (q < 0.94) { const u = (q - 0.72) / 0.22; return [1 - smooth(u), 0.6 * Math.sin(Math.PI * Math.min(1, u * 1.2)), true] as const; }
      return [0, 0, false] as const;
    }

    const bubbles: any[] = [];
    function spawnBubble(k: number, rotY: number, bob: number) {
      if (bubbles.length > 60) return;
      const [xn] = profile(Math.PI, k);
      const mx = xn + 0.03, cr = Math.cos(rotY), sr = Math.sin(rotY);
      const speed = 0.4 + Math.random() * 0.5;
      bubbles.push({
        x: mx * cr, y: -0.03 + bob, z: -mx * sr,
        vx: cr * speed + (Math.random() - 0.5) * 0.25, vy: (Math.random() - 0.3) * 0.2, vz: -sr * speed + (Math.random() - 0.5) * 0.25,
        r: 0.012 + Math.random() * 0.028, age: 0, life: 1.6 + Math.random(), seed: Math.random() * 6.28
      });
    }
    function stepBubbles(dt: number) {
      for (let i = bubbles.length - 1; i >= 0; i--) {
        const b = bubbles[i];
        b.age += dt;
        if (b.age > b.life) { bubbles.splice(i, 1); continue; }
        const drag = Math.exp(-dt * 2.5);
        b.vx *= drag; b.vz *= drag;
        b.vy += (0.3 + b.r * 8 - b.vy) * (1 - Math.exp(-dt * 1.5));
        b.x += (b.vx + Math.sin(b.age * 6 + b.seed) * 0.05) * dt;
        b.y += b.vy * dt;
        b.z += b.vz * dt;
      }
    }

    const CENTER_Y = 0.0, SCALE = 0.38, PERSP = 4.2;
    const view = (rotY: number, tilt: number, bob: number) =>
      ({ cr: Math.cos(rotY), sr: Math.sin(rotY), ct: Math.cos(tilt), st: Math.sin(tilt), bob });
    function project(p: number[], v: any, jitter: number) {
      let x = p[0], y = p[1] - CENTER_Y + v.bob, z = p[2];
      if (jitter) { x += (Math.random() - .5) * jitter; y += (Math.random() - .5) * jitter; }
      const x1 = x * v.cr + z * v.sr, z1 = -x * v.sr + z * v.cr;
      const y1 = y * v.ct - z1 * v.st, z2 = y * v.st + z1 * v.ct;
      const s = W * SCALE * PERSP / (PERSP - z2);
      return [W / 2 + x1 * s, H / 2 - y1 * s, z2, s];
    }

    function strokeAll(polys: any[], v: any, color: string | null, alpha: number, ox: number, oy: number, jitter: number) {
      for (const poly of polys) {
        bctx!.beginPath();
        let depth = 0;
        if (poly.r) {
          const [sx, sy, sz, s] = project(poly.c, v, jitter);
          bctx!.arc(sx + ox, sy + oy, poly.r * s, 0, 2 * Math.PI);
          depth = sz;
        } else {
          for (let i = 0; i < poly.pts.length; i++) {
            const [sx, sy, sz] = project(poly.pts[i], v, jitter);
            depth += sz;
            if (i === 0) bctx!.moveTo(sx + ox, sy + oy); else bctx!.lineTo(sx + ox, sy + oy);
          }
          depth /= poly.pts.length;
        }
        const fade = 0.5 + 0.5 * Math.min(1, Math.max(0, (depth + 1.2) / 2.4));
        const a = alpha * fade * (poly.dim ? 0.55 : 1) * (poly.alpha ?? 1);
        bctx!.strokeStyle = bctx!.fillStyle = color || paint[poly.color] || poly.color;
        if (poly.fill) { bctx!.globalAlpha = a * poly.fill; bctx!.fill(); }
        if (poly.glow) { bctx!.globalAlpha = a * poly.glow; bctx!.lineWidth = poly.w * 4 * dpr; bctx!.stroke(); }
        bctx!.globalAlpha = a;
        bctx!.lineWidth = poly.w * dpr;
        bctx!.stroke();
      }
      bctx!.globalAlpha = 1;
    }

    let glitch = 0, glitchStrength = 0;
    let rot = 0, last = performance.now();
    let frozenRot: number | null = null;
    const swim = { tail: 0, fins: 0 };
    let bubbleDue = 0;
    let animId: number;

    function frame(now: number) {
      if (W === 0 || H === 0) {
        resize();
        if (W === 0 || H === 0) { last = now; animId = requestAnimationFrame(frame); return; }
      }
      const dt = Math.min(50, now - last) / 1000; last = now;
      rot += dt * (reduced ? 0.3 : 0.75);

      if (!reduced && glitch <= 0 && Math.random() < 0.025) {
        glitch = 4 + Math.floor(Math.random() * 10);
        glitchStrength = 0.4 + Math.random() * 0.6;
        if (Math.random() < 0.4) frozenRot = rot + (Math.random() - .5) * 1.2;
      }
      const g = glitch > 0;
      if (g) glitch--; else frozenRot = null;

      const t = now / 1000;
      const bob = Math.sin(t * 2.2) * 0.04;
      const tilt = 0.32 + Math.sin(t * 0.9) * 0.06;
      const rotY = frozenRot ?? rot;
      const fishView = view(rotY, tilt, bob);
      const waterView = view(0, tilt, 0);

      const [k, mouth, blowing] = puff((t / PERIOD) % 1);
      const slow = reduced ? 0.5 : 1;
      swim.tail += dt * 2 * Math.PI * lerp(2.2, 0.8, clamp01(k)) * slow;
      swim.fins += dt * 2 * Math.PI * 4.5 * slow;

      const [fx, fy] = project([0, 0, 0], fishView, 0);
      paint.rainbow = rainbow(fx, fy, t * 0.9, 62);
      paint.rainbowHi = rainbow(fx, fy, t * 0.9, 74);

      const fish: any[] = [];
      addContours(fish, k);
      addSpikes(fish, k);
      addOutline(fish, k, [-fishView.ct * fishView.sr, fishView.st, fishView.ct * fishView.cr]);
      addFins(fish, k, swim);
      addFace(fish, k, mouth);

      bubbleDue += dt * (blowing ? 18 : 0.7);
      while (bubbleDue >= 1) { bubbleDue--; spawnBubble(k, rotY, bob); }
      stepBubbles(dt);
      const water = bubbles.map((b) => ({
        c: [b.x, b.y, b.z], r: b.r, color: `hsl(${(b.seed * 57 + b.age * 140) % 360}, 100%, 75%)`, w: 1.0,
        alpha: Math.min(1, b.age / 0.12) * Math.min(1, (b.life - b.age) / 0.4)
      }));

      bctx!.clearRect(0, 0, W, H);
      bctx!.lineJoin = 'round'; bctx!.lineCap = 'round';
      bctx!.globalCompositeOperation = 'lighter';
      const drawScene = (color: string | null, alpha: number, ox: number, oy: number, jitter: number) => {
        strokeAll(fish, fishView, color, alpha, ox, oy, jitter);
        strokeAll(water, waterView, color, alpha, ox, oy, jitter);
      };
      const baseJit = reduced ? 0 : 0.005;
      if (g) {
        const off = (4 + Math.random() * 8) * dpr * glitchStrength;
        drawScene(GHOST_A, 0.7, -off, 0, 0.03 * glitchStrength);
        drawScene(GHOST_B, 0.6, off, (Math.random() - .5) * 2 * dpr, 0.03 * glitchStrength);
      }
      drawScene(null, g ? 0.85 : 1, 0, 0, g ? 0.02 : baseJit);
      bctx!.globalCompositeOperation = 'source-over';

      ctx!.clearRect(0, 0, W, H);
      if (g) {
        let y = 0;
        while (y < H) {
          const h = Math.min(H - y, Math.max(2, Math.floor((4 + Math.random() * 30) * dpr)));
          const shift = Math.random() < 0.35 ? (Math.random() - .5) * 40 * dpr * glitchStrength : 0;
          ctx!.drawImage(buf, 0, y, W, h, shift, y, W, h);
          y += h;
        }
        const blocks = Math.floor(Math.random() * 4);
        for (let i = 0; i < blocks; i++) {
          ctx!.fillStyle = [WHITE, GHOST_A, GHOST_B][i % 3];
          ctx!.globalAlpha = 0.18 + Math.random() * 0.3;
          ctx!.fillRect(Math.random() * W, Math.random() * H, (10 + Math.random() * 60) * dpr, (1 + Math.random() * 3) * dpr);
        }
        ctx!.globalAlpha = 1;
      } else {
        ctx!.drawImage(buf, 0, 0);
      }

      animId = requestAnimationFrame(frame);
    }
    animId = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(animId);
      resizeObserver.disconnect();
    };
  }, []);

  return (
    <div className="pip-loader-container flex items-center justify-center w-full h-full">
      <div className="orb" role="status" aria-label="Loading">
        <svg className="pip-loader-ring" viewBox="0 0 100 100" aria-hidden="true">
          <circle className="track" cx="50" cy="50" r="48" />
          <circle className="arc" cx="50" cy="50" r="48" />
        </svg>
        <div className="window">
          <canvas ref={canvasRef} id="fish" aria-hidden="true"></canvas>
        </div>
      </div>
    </div>
  );
};
