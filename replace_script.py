import re

with open('src/components/RobotDanceLoader.astro', 'r') as f:
    content = f.read()

new_script = """    // ---------- Skeleton ----------
    const SPINE = 0.72, NECK = 0.1, HEAD_R = 0.17;
    const UPPER_ARM = 0.36, FOREARM = 0.34;
    const THIGH = 0.44, SHIN = 0.44;
    const FLOOR_Y = -1.0;

    // ---------- Robot dance ----------
    const s = Math.sin, c = Math.cos, PI = Math.PI, TAU = PI * 2, H_PI = PI / 2;
    const BPM_ROBOT = 100, BPM_BD = 108;
    
    type Pose = any;
    
    const P = (o: Pose) => Object.assign({
      leanSide: 0, leanFwd: 0, headTilt: 0, headTurn: 0, headNod: 0,
      pitch: 0, roll: 0, spin: 0, yaw: 0, air: 0, tx: 0, tz: 0,
      legR: STANCE, legL: STANCE
    }, o);
    const STANCE = { abd: 0.1, fwd: 0, knee: 0, toe: 0 };
    // arm shapes
    const BOX    = { abd: 0.15, fwd: 0, eAbd: 0, eFwd: H_PI };
    const UP     = { abd: 0.15, fwd: 0, eAbd: 0, eFwd: PI };
    const FRONT  = { abd: 0.05, fwd: H_PI, eAbd: 0, eFwd: H_PI };
    const GOAL   = { abd: H_PI, fwd: 0, eAbd: H_PI, eFwd: 0 };
    const DROP   = { abd: H_PI, fwd: 0, eAbd: -H_PI, eFwd: 0 };
    const POINT  = { abd: 0.1, fwd: H_PI, eAbd: 0, eFwd: 0 };
    const HANG   = { abd: 0.06, fwd: 0, eAbd: 0, eFwd: 0 };

    const easeOutBack = (x: number) => 1 + 2.4 * Math.pow(x - 1, 3) + 1.4 * Math.pow(x - 1, 2);
    const SNAP = 0.2;
    const snap = (f: number) => (f < SNAP ? easeOutBack(f / SNAP) : 1);

    function blend(a: any, b: any, w: number): any {
      if (typeof a === 'number') return a + (b - a) * w;
      const o: any = {};
      for (const k in a) o[k] = blend(a[k], b[k], w);
      return o;
    }
    const keyed = (keys: any[], hits: number) => (b: number) => {
      const x = Math.max(0, b) * hits, i = Math.floor(x) % keys.length;
      const prev = x < 1 ? keys[0] : keys[(i - 1 + keys.length) % keys.length];
      return blend(prev, keys[i], snap(x - Math.floor(x)));
    };

    // 1. Classic robot arms
    const robotArms = keyed([
      P({ armR: BOX,   armL: BOX }),
      P({ armR: UP,    armL: BOX,   headTurn: 0.6 }),
      P({ armR: BOX,   armL: UP,    headTurn: -0.6 }),
      P({ armR: FRONT, armL: FRONT, yaw: 0.45 }),
      P({ armR: GOAL,  armL: GOAL,  yaw: -0.45 }),
      P({ armR: DROP,  armL: DROP,  headNod: 0.3 }),
      P({ armR: POINT, armL: BOX,   headTurn: 0.5, yaw: 0.3 }),
      P({ armR: BOX,   armL: POINT, headTurn: -0.5, yaw: -0.3 })
    ], 1);

    // 2. Arm wave in strobe
    const armWave = (b: number) => {
      const q = Math.floor(Math.max(0, b) * 6) / 6;
      const w = q * PI;
      const r = (i: number) => Math.max(0, s(w - i * 0.8));
      const dir = Math.floor(q / 2) % 2 === 0 ? 1 : -1;
      const j = (i: number) => r(dir > 0 ? i : 3 - i);
      return P({
        armR: { abd: H_PI - 0.1 + 0.35 * j(1), fwd: 0.1, eAbd: 0.9 * j(0) - 0.2 * j(1), eFwd: 0 },
        armL: { abd: H_PI - 0.1 + 0.35 * j(2), fwd: 0.1, eAbd: 0.9 * j(3) - 0.2 * j(2), eFwd: 0 },
        leanSide: 0.08 * (j(1) - j(2)), headTilt: 0.15 * (j(2) - j(1)),
        legR: { abd: 0.12, fwd: 0.08 * (j(1) + j(2)), knee: 0.16 * (j(1) + j(2)), toe: 0 },
        legL: { abd: 0.12, fwd: 0.08 * (j(1) + j(2)), knee: 0.16 * (j(1) + j(2)), toe: 0 }
      });
    };

    // 3. Tick walk
    const tickWalk = (() => {
      const keys = [];
      const lift = { abd: 0.08, fwd: 0.9, knee: 1.57, toe: 0 };
      const arm = (f: number) => ({ abd: 0.12, fwd: f, eAbd: 0, eFwd: H_PI });
      for (let n = 0; n < 8; n++) {
        const yaw = Math.floor(n / 2) * H_PI;
        const up = n % 2 === 0, right = n % 4 === 0;
        keys.push(P({
          legR: up && right ? lift : STANCE, legL: up && !right ? lift : STANCE,
          armR: arm(up ? (right ? -0.5 : 0.5) : 0), armL: arm(up ? (right ? 0.5 : -0.5) : 0),
          yaw, headTurn: up ? (right ? -0.3 : 0.3) : 0
        }));
      }
      return keyed(keys, 1);
    })();

    // 4. Power down and reboot
    const slump = (d: number) => ({ abd: 0.1, fwd: 0.45 * d, knee: 0.9 * d, toe: 0 });
    const hangFwd = (f: number) => ({ abd: 0.06, fwd: f, eAbd: 0, eFwd: 0.2 });
    const REBOOT_BEAT = 6;
    const powerDown = keyed([
      P({ armR: BOX, armL: BOX }),
      P({ armR: BOX, armL: BOX, headNod: 0.55 }),
      P({ armR: HANG, armL: BOX, headNod: 0.55, leanSide: 0.08 }),
      P({ armR: HANG, armL: HANG, headNod: 0.6, leanFwd: 0.25, headTilt: 0.2 }),
      P({ armR: hangFwd(0.6), armL: hangFwd(0.6), headNod: 0.8, leanFwd: 0.6, legR: slump(0.6), legL: slump(0.6), headTilt: 0.25 }),
      P({ armR: hangFwd(0.9), armL: hangFwd(0.9), headNod: 0.9, leanFwd: 0.9, legR: slump(1), legL: slump(1), headTilt: 0.3 }),
      P({ armR: GOAL, armL: GOAL, headNod: -0.15 }),
      P({ armR: BOX, armL: BOX })
    ], 1);

    const SCHEDULE: [Function, number][] = [[robotArms, 8], [armWave, 8], [tickWalk, 8], [powerDown, 8]];
    const TOTAL = SCHEDULE.reduce((n, [, len]) => n + len, 0);
    const REBOOT_AT = 8 + 8 + 8 + REBOOT_BEAT;

    const wrap = (a: number) => ((((a + PI) % TAU) + TAU) % TAU) - PI;
    const FADE = 0.2;
    function poseAtRobot(beat: number) {
      let m = ((beat % TOTAL) + TOTAL) % TOTAL, i = 0;
      while (m >= SCHEDULE[i][1]) { m -= SCHEDULE[i][1]; i++; }
      const [fn, len] = SCHEDULE[i];
      const cur = fn(m, len);
      if (m > len - FADE) {
        const [nfn, nlen] = SCHEDULE[(i + 1) % SCHEDULE.length];
        const next = nfn(0, nlen);
        cur.yaw = wrap(cur.yaw); next.yaw = wrap(next.yaw);
        const w = snap((m - (len - FADE)) / FADE * SNAP);
        return blend(cur, next, w);
      }
      return cur;
    }

    // ---------- Breaking moves ----------
    const bump = (b: number) => Math.abs(s(b * PI));
    const alt = (b: number) => (Math.floor(b) % 2 === 0 ? 1 : -1);
    const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
    const spinCurve = (u: number, turns: number) => TAU * turns * (u - s(TAU * u) / TAU);
    const BD_P = (o: Pose) => Object.assign({ leanSide: 0, leanFwd: 0, headTilt: 0, pitch: 0, roll: 0, spin: 0, yaw: 0 }, o);
  
    const toprock = (b: number) => {
      const a = alt(b), k = bump(b);
      const cross = { abd: -0.22, fwd: 0.35, knee: 0.35 };
      const plant = { abd: 0.12, fwd: -0.05, knee: 0.15 + 0.2 * k };
      const open  = { abd: 1.25, fwd: 0.2, eAbd: 0.5, eFwd: 0 };
      const guard = { abd: 0.35, fwd: 0.9, eAbd: 0, eFwd: 1.5 };
      return BD_P({
        armR: a > 0 ? open : guard, armL: a > 0 ? guard : open,
        legR: a > 0 ? cross : plant, legL: a > 0 ? plant : { abd: -0.22, fwd: 0.35, knee: 0.35 },
        leanFwd: 0.12, yaw: a * 0.35 * k, headTilt: -a * 0.1
      });
    };
  
    const windmill = (b: number, len: number) => {
      const u = clamp01(b / len), ang = spinCurve(u, 3);
      return BD_P({
        armR: { abd: 0.3, fwd: 0.6, eAbd: -0.6, eFwd: 1.2 },
        armL: { abd: 0.3, fwd: 0.6, eAbd: -0.6, eFwd: 1.2 },
        legR: { abd: 0.85, fwd: 0.15, knee: 0 },
        legL: { abd: 0.85, fwd: 0.15, knee: 0 },
        pitch: 1.85, spin: ang, yaw: ang / 3
      });
    };
  
    const headspin = (b: number, len: number) => {
      const u = clamp01(b / len), ang = spinCurve(u, 5);
      return BD_P({
        armR: { abd: 1.35, fwd: 0.1, eAbd: 0.4, eFwd: 0 },
        armL: { abd: 1.35, fwd: 0.1, eAbd: 0.4, eFwd: 0 },
        legR: { abd: 0.5, fwd: 0, knee: 0.05 },
        legL: { abd: 0.5, fwd: 0, knee: 0.05 },
        pitch: PI + 0.06 * s(b * PI / 2), spin: ang
      });
    };
  
    const freeze = (side: number) => (b: number) => {
      const r = 1.15, p = 0.45, tremble = 0.015 * s(b * 23);
      const support = { abd: r, fwd: p, eAbd: 0, eFwd: 0 };
      const flair   = { abd: 2.1, fwd: 0.3, eAbd: 0.4, eFwd: 0 };
      const tuckA = { abd: 0.3, fwd: 1.4, knee: 1.8 }, tuckB = { abd: 0.2, fwd: 0.9, knee: 1.2 };
      return BD_P({
        armL: side < 0 ? support : flair, armR: side < 0 ? flair : support,
        legR: side < 0 ? tuckA : tuckB, legL: side < 0 ? tuckB : tuckA,
        pitch: p + tremble, roll: -side * r, yaw: side * 0.5, headTilt: side * 0.2
      });
    };
  
    const BD_SCHEDULE: [Function, number][] = [
      [toprock, 8], [windmill, 8], [freeze(-1), 4],
      [toprock, 8], [headspin, 8], [freeze(1), 4]
    ];
    const BD_TOTAL = BD_SCHEDULE.reduce((n, [, len]) => n + len, 0);
  
    const BD_FADE = 1.5; 
    function poseAtBD(beat: number) {
      let m = ((beat % BD_TOTAL) + BD_TOTAL) % BD_TOTAL, i = 0;
      while (m >= BD_SCHEDULE[i][1]) { m -= BD_SCHEDULE[i][1]; i++; }
      const [fn, len] = BD_SCHEDULE[i];
      const cur = fn(m, len);
      if (m > len - BD_FADE) {
        const [nfn, nlen] = BD_SCHEDULE[(i + 1) % BD_SCHEDULE.length];
        const next = nfn(m - len, nlen);
        for (const q of [cur, next]) { q.spin = wrap(q.spin || 0); q.yaw = wrap(q.yaw || 0); }
        let w = (m - (len - BD_FADE)) / BD_FADE;
        w = w * w * (3 - 2 * w);
        return blend(cur, next, w);
      }
      return cur;
    }

    // Build line segments for the figure (ROBOT)
    function buildFigureRobot(pose: any) {
      const hipR = [0.08, 0, 0], hipL = [-0.08, 0, 0];
      const leg = (hip: number[], side: number, L: any) => {
        const knee = add(hip, mul(limbDir(side, L.abd, L.fwd), THIGH));
        const shinDir = limbDir(side, L.abd * 0.6, L.fwd - L.knee);
        const foot = add(knee, mul(shinDir, SHIN));
        const flat = rotY([0, 0, 0.13], side * 0.12);
        const toeTip = add(foot, add(mul(flat, 1 - L.toe), mul(shinDir, 0.13 * L.toe)));
        return [hip, knee, foot, toeTip];
      };
      const lr = leg(hipR, 1, pose.legR), ll = leg(hipL, -1, pose.legL);

      const up = rotZ(rotX([0, 1, 0], pose.leanFwd), -pose.leanSide);
      const neck = mul(up, SPINE);
      const shoulder = mul(up, SPINE - 0.06);
      const headOrient = (v: number[]) => rotZ(rotX(v, pose.leanFwd + pose.headNod), -pose.leanSide - pose.headTilt);
      const headC = add(neck, mul(headOrient([0, 1, 0]), NECK + HEAD_R));

      const arm = (side: number, A: any) => {
        const d1 = rotZ(limbDir(side, A.abd, A.fwd), -pose.leanSide);
        const elbow = add(shoulder, mul(d1, UPPER_ARM));
        const d2 = rotZ(limbDir(side, A.abd + A.eAbd, A.fwd + A.eFwd), -pose.leanSide);
        return [shoulder, elbow, add(elbow, mul(d2, FOREARM))];
      };
      const ar = arm(1, pose.armR), al = arm(-1, pose.armL);

      const body = (p: number[]) => rotY(p, pose.yaw);
      let lowest = Infinity;
      for (const p of [...lr, ...ll]) lowest = Math.min(lowest, body(p)[1]);
      const dy = FLOOR_Y - lowest + 0.01 + pose.air;

      const polys: any[] = [];
      const place = (p: number[]) => { const q = body(p); return [q[0] + (pose.tx||0), q[1] + dy, q[2] + (pose.tz||0)]; };
      const line = (pts: number[][], w = 2.4) => polys.push({ pts: pts.map(place), color: WHITE, w });

      line([[0, 0, 0], neck]);
      line([hipR, [0, 0, 0], hipL]);
      line([add(shoulder, rotZ([0.1, 0, 0], -pose.leanSide)), shoulder, add(shoulder, rotZ([-0.1, 0, 0], -pose.leanSide))], 2.0);
      line(ar); line(al);
      line(lr.slice(0, 3)); line(ll.slice(0, 3));
      line([lr[2], lr[3]], 2.0); line([ll[2], ll[3]], 2.0);

      const headPt = (v: number[]) => place(add(headC, headOrient(rotY(v, pose.headTurn || 0))));
      for (const lat of [-0.5, 0, 0.5]) {
        const pts = [], r = HEAD_R * c(lat), y = HEAD_R * s(lat);
        for (let k = 0; k <= 18; k++) { const a = TAU * k / 18; pts.push(headPt([r * c(a), y, r * s(a)])); }
        polys.push({ pts, color: WHITE, w: 1.2, dim: lat !== 0 });
      }
      for (let m = 0; m < 4; m++) {
        const pts = [], a = PI * m / 4;
        for (let k = 0; k <= 18; k++) { const t = TAU * k / 18; pts.push(headPt([HEAD_R * c(t) * c(a), HEAD_R * s(t), HEAD_R * c(t) * s(a)])); }
        polys.push({ pts, color: WHITE, w: 1.0, dim: true });
      }
      {
        const pts = [];
        for (let k = 0; k <= 10; k++) {
          const a = -0.8 + 1.6 * k / 10;
          pts.push(headPt([HEAD_R * 1.04 * s(a), 0.03, HEAD_R * 1.04 * c(a)]));
        }
        polys.push({ pts, color: WHITE, w: 2.4 });
      }
      for (const A of [ar, al]) {
        const h = A[2], pts = [];
        for (let k = 0; k <= 10; k++) { const a = TAU * k / 10; pts.push(place(add(h, [0.035 * c(a), 0.035 * s(a), 0]))); }
        polys.push({ pts, color: WHITE, w: 1.2 });
      }
      return polys;
    }

    // Build line segments for the figure (BREAKDANCE)
    function buildFigureBD(pose: any) {
      const hipR = [0.07, 0, 0], hipL = [-0.07, 0, 0];
      const leg = (hip: number[], side: number, L: any) => {
        const knee = add(hip, mul(limbDir(side, L.abd, L.fwd), THIGH));
        const foot = add(knee, mul(limbDir(side, L.abd * 0.6, L.fwd - (L.knee || 0)), SHIN));
        return [hip, knee, foot];
      };
      const lr = leg(hipR, 1, pose.legR), ll = leg(hipL, -1, pose.legL);
  
      const up = rotZ(rotX([0, 1, 0], pose.leanFwd), -pose.leanSide);
      const neck = mul(up, SPINE);
      const shoulder = mul(up, SPINE - 0.06);
      const headC = add(neck, mul(rotZ(up, -pose.headTilt), NECK + HEAD_R));
  
      const arm = (side: number, A: any) => {
        const d1 = rotZ(limbDir(side, A.abd, A.fwd), -pose.leanSide);
        const elbow = add(shoulder, mul(d1, UPPER_ARM));
        const d2 = rotZ(limbDir(side, A.abd + (A.eAbd || 0), A.fwd + (A.eFwd || 0)), -pose.leanSide);
        return [shoulder, elbow, add(elbow, mul(d2, FOREARM))];
      };
      const ar = arm(1, pose.armR), al = arm(-1, pose.armL);
  
      const body = (p: number[]) => rotY(rotZ(rotX(rotY(p, pose.spin || 0), pose.pitch), pose.roll), pose.yaw);
  
      let lowest = body(headC)[1] - HEAD_R;
      for (const p of [...lr, ...ll, ...ar, ...al, neck, [0, 0, 0]]) lowest = Math.min(lowest, body(p)[1]);
      const dy = FLOOR_Y - lowest + 0.02;
  
      const polys: any[] = [];
      const place = (p: number[]) => { const q = body(p); return [q[0], q[1] + dy, q[2]]; };
      const line = (pts: number[][], w = 2.4) => polys.push({ pts: pts.map(place), color: WHITE, w });
  
      line([[0, 0, 0], neck]);
      line([hipR, [0, 0, 0], hipL]);
      line(ar); line(al); line(lr); line(ll);
      for (const L of [lr, ll]) line([L[2], add(L[2], [0, 0, 0.12])], 2.0);
  
      const headPt = (v: number[]) => place(add(headC, rotZ(v, -pose.headTilt)));
      for (const lat of [-0.5, 0, 0.5]) {
        const pts = [], r = HEAD_R * c(lat), y = HEAD_R * s(lat);
        for (let k = 0; k <= 18; k++) { const a = TAU * k / 18; pts.push(headPt([r * c(a), y, r * s(a)])); }
        polys.push({ pts, color: WHITE, w: 1.2, dim: lat !== 0 });
      }
      for (let m = 0; m < 4; m++) {
        const pts = [], a = PI * m / 4;
        for (let k = 0; k <= 18; k++) { const t = TAU * k / 18; pts.push(headPt([HEAD_R * c(t) * c(a), HEAD_R * s(t), HEAD_R * c(t) * s(a)])); }
        polys.push({ pts, color: WHITE, w: 1.0, dim: true });
      }
      for (const A of [ar, al]) {
        const h = A[2], pts = [];
        for (let k = 0; k <= 10; k++) { const a = TAU * k / 10; pts.push(place(add(h, [0.035 * c(a), 0.035 * s(a), 0]))); }
        polys.push({ pts, color: WHITE, w: 1.2 });
      }
      return polys;
    }

    // Grid floor
    const TILES = 5, TILE = 0.3, HALF = TILES * TILE / 2;
    function buildFloor(beat: number, mode: string) {
      const polys = [];
      for (let i = 0; i <= TILES; i++) {
        const v = -HALF + i * TILE;
        polys.push({ pts: [[-HALF, FLOOR_Y, v], [HALF, FLOOR_Y, v]], color: FLOOR, w: 0.9, dim: true });
        polys.push({ pts: [[v, FLOOR_Y, -HALF], [v, FLOOR_Y, HALF]], color: FLOOR, w: 0.9, dim: true });
      }
      let seed = Math.floor(beat) * 7919 + 13;
      const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
      const glow = mode === 'breakdance' ? (1 - (beat % 1)) : ((beat % 1) < SNAP ? 1 : 0.35);
      for (let n = 0; n < (mode === 'breakdance' ? 5 : 4); n++) {
        const i = Math.floor(rnd() * TILES), j = Math.floor(rnd() * TILES);
        const x0 = -HALF + i * TILE + 0.04, z0 = -HALF + j * TILE + 0.04, x1 = x0 + TILE - 0.08, z1 = z0 + TILE - 0.08;
        polys.push({ pts: [[x0, FLOOR_Y, z0], [x1, FLOOR_Y, z0], [x1, FLOOR_Y, z1], [x0, FLOOR_Y, z1], [x0, FLOOR_Y, z0]],
          color: WHITE, w: 1.3, alpha: mode === 'breakdance' ? (0.25 + 0.75 * glow) : glow });
      }
      return polys;
    }

    // ---------- Projection ----------
    const CENTER_Y = -0.05;
    function project(p: number[], view: any, jitter: number) {
      let [x, y, z] = p;
      y -= CENTER_Y;
      if (jitter) { x += (Math.random()-.5)*jitter; y += (Math.random()-.5)*jitter; }
      const cy = Math.cos(view.yaw), sy = Math.sin(view.yaw);
      const x1 = x * cy + z * sy, z1 = -x * sy + z * cy;
      const cx = Math.cos(view.pitch), sx = Math.sin(view.pitch);
      const y1 = y * cx - z1 * sx, z2 = y * sx + z1 * cx;
      const d = 5, persp = d / (d - z2);
      const scale = W * 0.27;
      return [W/2 + x1 * scale * persp, H/2 - y1 * scale * persp, z2];
    }

    function strokeAll(polys: any[], view: any, color: any, alpha: number, ox: number, oy: number, jitter: number) {
      for (const poly of polys) {
        bctx!.beginPath();
        let depthSum = 0;
        poly.pts.forEach((p: number[], i: number) => {
          const [sx, sy, sz] = project(p, view, jitter);
          depthSum += sz;
          if (i === 0) bctx!.moveTo(sx + ox, sy + oy); else bctx!.lineTo(sx + ox, sy + oy);
        });
        const depth = depthSum / poly.pts.length;
        const fade = 0.45 + 0.55 * Math.min(1, Math.max(0, (depth + 1.2) / 2.4));
        bctx!.globalAlpha = alpha * fade * (poly.dim ? 0.55 : 1) * (poly.alpha ?? 1);
        bctx!.strokeStyle = color || poly.color;
        bctx!.lineWidth = poly.w * dpr;
        bctx!.stroke();
      }
      bctx!.globalAlpha = 1;
    }

    // ---------- Loop ----------
    let glitch = 0, glitchStrength = 0;
    let orbit = 0, last = performance.now();
    let beatShift = 0, lastCyc = 0;
    let animationId: number;
    let frozenBeat: number | null = null;
    let elapsed = 0;

    function frame(now: number) {
      // Allow component to unmount cleanly
      if (!document.getElementById('dancer')) return;

      if (W === 0 || H === 0) {
        resize();
        if (W === 0 || H === 0) { last = now; animationId = requestAnimationFrame(frame); return; }
      }
      const dt = Math.min(50, now - last) / 1000; last = now;
      elapsed += dt;
      orbit += dt * (reduced ? 0.15 : 0.45);
      
      const mode = elapsed > 7 ? 'breakdance' : 'robot';
      const BPM = mode === 'breakdance' ? BPM_BD : BPM_ROBOT;

      const t = now / 1000;
      let beat = t * (reduced ? BPM / 3 : BPM) / 60;

      if (mode === 'robot') {
        if (!reduced && glitch <= 0 && Math.random() < 0.025) {
          glitch = 4 + Math.floor(Math.random() * 10);
          glitchStrength = 0.4 + Math.random() * 0.6;
          beatShift = Math.random() < 0.5 ? -Math.random() * 0.4 : 0;
        }
        const cyc = ((beat % TOTAL) + TOTAL) % TOTAL;
        if (!reduced && lastCyc < REBOOT_AT && cyc >= REBOOT_AT) {
          glitch = 12; glitchStrength = 1; beatShift = 0;
        }
        lastCyc = cyc;
        const g = glitch > 0;
        if (g) glitch--; else beatShift = 0;
        beat += beatShift;
      } else {
        if (!reduced && glitch <= 0 && Math.random() < 0.025) {
          glitch = 4 + Math.floor(Math.random() * 10);
          glitchStrength = 0.4 + Math.random() * 0.6;
          if (Math.random() < 0.5) frozenBeat = beat - Math.random() * 0.5;
        }
        const g = glitch > 0;
        if (g) glitch--; else frozenBeat = null;
        if (frozenBeat !== null) beat = frozenBeat;
      }

      const view = { yaw: orbit, pitch: mode === 'breakdance' ? (0.3 + Math.sin(t * 0.7) * 0.04) : (0.22 + Math.sin(t * 0.7) * 0.04) };
      
      const isDark = document.documentElement.classList.contains('dark');
      WHITE = isDark ? '#FFFFFF' : '#000000';
      FLOOR = isDark ? '#8C8C8C' : '#A0A0A0';
      GHOST_A = isDark ? '#8C8C8C' : '#909090';
      GHOST_B = isDark ? '#E0E0E0' : '#404040';

      const pose = mode === 'breakdance' ? poseAtBD(beat) : poseAtRobot(beat);
      const polys = buildFloor(beat, mode).concat(mode === 'breakdance' ? buildFigureBD(pose) : buildFigureRobot(pose));

      bctx!.clearRect(0, 0, W, H);
      bctx!.lineJoin = 'round'; bctx!.lineCap = 'round';
      bctx!.globalCompositeOperation = isDark ? 'lighter' : 'source-over';
      const g = glitch > 0;
      if (g) {
        const off = (4 + Math.random() * 8) * dpr * glitchStrength;
        strokeAll(polys, view, GHOST_A, 0.7, -off, 0, 0.03 * glitchStrength);
        strokeAll(polys, view, GHOST_B, 0.6, off, (Math.random()-.5)*2*dpr, 0.03 * glitchStrength);
      }
      strokeAll(polys, view, null, g ? 0.85 : 1, 0, 0, g ? 0.02 : (reduced ? 0 : 0.004));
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

      animationId = requestAnimationFrame(frame);
    }
    
    // Start loop
    animationId = requestAnimationFrame(frame);
  }

  // Support View Transitions
  document.addEventListener('astro:page-load', () => {
    initRobotDancer();
  });
})();
</script>
"""

match = re.search(r'    // ---------- Skeleton ----------.*</script>', content, re.DOTALL)
if match:
    new_content = content[:match.start()] + new_script
    with open('src/components/RobotDanceLoader.astro', 'w') as f:
        f.write(new_content)
    print("Success")
else:
    print("Match not found")
