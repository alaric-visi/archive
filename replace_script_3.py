import re

with open('src/components/RobotDanceLoader.astro', 'r') as f:
    content = f.read()

new_script = """    // ---------- Skeleton ----------
    const SPINE = 0.72, NECK = 0.1, HEAD_R = 0.17;
    const UPPER_ARM = 0.36, FOREARM = 0.34;
    const THIGH = 0.44, SHIN = 0.44;
    const FLOOR_Y = -1.0;

    // ---------- Math & Utilities ----------
    const s = Math.sin, c = Math.cos, PI = Math.PI, TAU = PI * 2, H_PI = PI / 2;
    const BPM_ROBOT = 100, BPM_BD = 108, BPM_DNB = 174;
    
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

    // ---------- Robot Dance ----------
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

    // ---------- Breakdance ----------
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

    // ---------- Drum & bass skank ----------
    const sub = (a: number[], b: number[]) => [a[0]-b[0], a[1]-b[1], a[2]-b[2]];
    const dot = (a: number[], b: number[]) => a[0]*b[0] + a[1]*b[1] + a[2]*b[2];
    const length = (a: number[]) => Math.hypot(a[0], a[1], a[2]);
    const norm = (a: number[]) => mul(a, 1 / (length(a) || 1));
    const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
    const smooth = (x: number) => { x = clamp(x, 0, 1); return x * x * (3 - 2 * x); };
    const lerp = (a: number, b: number, w: number) => a + (b - a) * w;
    const fract = (x: number) => ((x % 1) + 1) % 1;

    function ik(hip: number[], target: number[], a: number, b: number, hint: number[]) {
      const toT = sub(target, hip);
      const d = Math.min(a + b - 1e-4, Math.max(0.05, length(toT)));
      const u = norm(toT);
      const cosA = (a * a + d * d - b * b) / (2 * a * d);
      const sinA = Math.sqrt(Math.max(0, 1 - cosA * cosA));
      const n = norm(sub(hint, mul(u, dot(hint, u))));
      return [add(hip, add(mul(u, a * cosA), mul(n, a * sinA))), add(hip, mul(u, d))];
    }

    const G = 9.81 / 0.83;
    let currentDNB_BPM = BPM_DNB;
    const secPerBeat = () => 60 / currentDNB_BPM;
    function jump(b: number, period: number, height: number) {
      const flight = Math.min(period * 0.75, Math.sqrt(8 * height / G) / secPerBeat());
      const ground = period - flight;
      const ph = ((b % period) + period) % period;
      const takeoff = ground / 2, landing = takeoff + flight;
      if (ph >= takeoff && ph <= landing) {
        const u = (ph - takeoff) / flight;
        return { air: 4 * height * u * (1 - u), flying: true, crouch: 0 };
      }
      const g = ph < takeoff ? ph + ground / 2 : ph - landing;
      return { air: 0, flying: false, crouch: s(PI * g / ground) };
    }

    const BUILD = 16, DROP = 32, HALF = 16, TOTAL_DNB = BUILD + DROP + HALF;
    const section = (beat: number) => {
      const m = ((beat % TOTAL_DNB) + TOTAL_DNB) % TOTAL_DNB;
      if (m < BUILD) return ['build', m];
      if (m < BUILD + DROP) return ['drop', m - BUILD];
      return ['half', m - BUILD - DROP];
    };

    function drums(step: number) {
      const [sec, b] = section(step / 4) as [string, number];
      const st = ((Math.round(step) % 16) + 16) % 16;
      const bar = Math.floor(b / 4);
      const hit = { kick: false, snare: false, hat: false };
      if (sec === 'build') {
        if (bar < 3) {
          hit.kick = st === 0;
          hit.snare = bar === 2 && (st === 4 || st === 12);
          hit.hat = st % 2 === 0;
        } else {
          if (st < 8) hit.snare = st % 2 === 0;
          else if (st < 12) hit.snare = true;
        }
      } else if (sec === 'drop') {
        hit.kick = st === 0 || st === 10;
        hit.snare = st === 4 || st === 12;
        hit.hat = st % 2 === 0 || st === 7 || st === 15;
      } else {
        hit.kick = st === 0 || st === 11;
        hit.snare = st === 8;
        hit.hat = st % 4 === 2;
      }
      return hit;
    }
    function since(beat: number, type: 'kick'|'snare'|'hat') {
      const step = Math.floor(beat * 4);
      for (let k = 0; k < 16; k++) if (drums(step - k)[type]) return { dt: beat - (step - k) / 4, step: step - k };
      return { dt: 99, step: 0 };
    }

    const foot = (x: number, y: number, z: number, point = 0) => ({ x, y, z, point });
    const base = (o: any) => Object.assign({ hipH: 0.82, px: 0, air: 0, lean: 0.08, leanSide: 0, yaw: 0, headTurn: 0, headNod: 0, kneeOut: 0.35 }, o);
    const FIST = (f: number, e: number) => ({ abd: 0.35, fwd: f, eAbd: -0.1, eFwd: e });

    function dnb_build(b: number) {
      const bar = Math.floor(b / 4);
      const rate = b < 12 ? 1 : b < 14 ? 2 : 4;
      const dip = (1 + c(TAU * b * rate)) / 2;
      const pre = smooth((b - 14.5) / 0.5);
      let air = 0, fly = 0;
      if (b >= 15) {
        const u = b - 15, T = secPerBeat(), H = G * T * T / 8;
        air = 4 * H * u * (1 - u); fly = s(PI * u);
      }
      const pump = { abd: 2.5, fwd: 0.35, eAbd: 0.15 * dip, eFwd: 0.35 * dip };
      const bothUp = smooth((b - 12) / 2);
      const armR = blend(pump, { abd: 2.7, fwd: 0.2, eAbd: 0, eFwd: 0 }, bothUp);
      const armL = blend(bar < 2 ? FIST(0.9, 1.4) : pump, { abd: 2.7, fwd: 0.2, eAbd: 0, eFwd: 0 }, bothUp);
      const feetY = 0.06;
      return base({
        fR: foot(0.16, feetY, 0.02), fL: foot(-0.16, feetY, 0.02),
        hipH: 0.83 - 0.05 * dip * (1 - pre) - 0.28 * pre * (1 - fly) , air,
        lean: 0.08 + 0.3 * pre * (1 - fly), headNod: 0.2 * dip * (1 - pre) + 0.3 * pre - 0.3 * fly,
        armR: blend(armR, { abd: 0.5, fwd: -0.6, eAbd: 0, eFwd: 0.3 }, pre * (1 - fly)),
        armL: blend(armL, { abd: 0.5, fwd: -0.6, eAbd: 0, eFwd: 0.3 }, pre * (1 - fly))
      });
    }

    function skank(b: number) {
      const j = jump(b, 0.5, 0.02);
      const kR = 0.5 + 0.5 * clamp(c(TAU * b) * 3, -1, 1);
      const kL = 1 - kR;
      const side = Math.floor(b / 8) % 2 === 1;
      const kick = (sd: number, k: number) => side
        ? foot(sd * lerp(0.12, 0.46, k), lerp(0.06, 0.14, k), lerp(0.02, 0.08, k), 0.4 * k)
        : foot(sd * lerp(0.12, 0.2, k), lerp(0.06, 0.12, k), lerp(0.02, 0.4, k), 0.5 * k);
      const land = Math.pow(clamp(1 - b / 0.6, 0, 1), 2);
      const nod = Math.pow(1 - fract(b), 3);
      return base({
        fR: kick(1, kR), fL: kick(-1, kL),
        hipH: 0.78 - 0.05 * j.crouch - 0.3 * land, air: j.air,
        lean: 0.16 + 0.2 * land, headNod: 0.28 * nod,
        yaw: 0.22 * (kR - kL), headTurn: -0.12 * (kR - kL),
        armR: FIST(0.25 + 0.95 * kL, 1.5 - 0.7 * kL),
        armL: FIST(0.25 + 0.95 * kR, 1.5 - 0.7 * kR)
      });
    }

    function halftime(b: number) {
      const f = fract(b / 2), k = s(PI * Math.pow(f, 0.75));
      const right = Math.floor(b / 2) % 2 === 0;
      const sn = since(b + BUILD + DROP, 'snare').dt;
      const hit = Math.exp(-sn * 3);
      const lift = (sd: number) => foot(sd * 0.24, 0.06 + 0.26 * k, 0.12 * k, 0.2 * k);
      return base({
        fR: right ? lift(1) : foot(0.24, 0.06, 0.03), fL: right ? foot(-0.24, 0.06, 0.03) : lift(-1),
        hipH: 0.76 - 0.14 * hit, lean: 0.2 + 0.15 * hit, headNod: 0.1 + 0.55 * hit,
        leanSide: (right ? -1 : 1) * 0.07 * k, kneeOut: 0.5,
        armR: { abd: 0.45, fwd: lerp(1.1, 0.35, hit), eAbd: 0, eFwd: lerp(1.4, 0.3, hit) },
        armL: { abd: 0.45, fwd: lerp(1.1, 0.35, hit), eAbd: 0, eFwd: lerp(1.4, 0.3, hit) }
      });
    }

    function poseAtDNB(beat: number) {
      const [sec, b] = section(beat) as [string, number];
      if (sec === 'build') return dnb_build(b);
      if (sec === 'drop') {
        const p = skank(b);
        if (b > DROP - 0.5) return blend(p, halftime(0), smooth((b - (DROP - 0.5)) / 0.5));
        return p;
      }
      const p = halftime(b);
      if (b > HALF - 1) return blend(p, dnb_build(0), smooth((b - (HALF - 1)) / 1));
      return p;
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

    // Build line segments for the figure (DRUM & BASS)
    function buildFigureDNB(pose: any) {
      const pelvisY = FLOOR_Y + pose.hipH + pose.air;
      const pelvis = [pose.px, pelvisY, 0];
      const hipR = [pose.px + 0.09, pelvisY, 0], hipL = [pose.px - 0.09, pelvisY, 0];
      const ANK = 0.06;
      const legPts = (hip: number[], side: number, F: any) => {
        const target = [F.x, FLOOR_Y + F.y + pose.air, F.z];
        const [knee, ank] = ik(hip, target, THIGH, SHIN, norm([side * pose.kneeOut, 0.15, 1]));
        const turn = side * 0.2;
        return { knee, ank, heel: add(ank, rotY([0, -ANK, -0.03], turn)), toe: add(ank, rotY(rotX([0, -ANK, 0.14], F.point), turn)) };
      };
      const LR = legPts(hipR, 1, pose.fR), LL = legPts(hipL, -1, pose.fL);
  
      const up = rotZ(rotX([0, 1, 0], pose.lean), -pose.leanSide);
      const neck = add(pelvis, mul(up, SPINE));
      const shoulder = add(pelvis, mul(up, SPINE - 0.06));
      const headOrient = (v: number[]) => rotZ(rotX(rotY(v, pose.headTurn), pose.lean + pose.headNod), -pose.leanSide);
      const headC = add(neck, mul(headOrient([0, 1, 0]), NECK + HEAD_R));
      const torso = (v: number[]) => rotZ(rotX(v, pose.lean * 0.5), -pose.leanSide);
      const arm = (side: number, A: any) => {
        const elbow = add(shoulder, mul(torso(limbDir(side, A.abd, A.fwd)), UPPER_ARM));
        return [shoulder, elbow, add(elbow, mul(torso(limbDir(side, A.abd + A.eAbd, A.fwd + A.eFwd)), FOREARM))];
      };
      const ar = arm(1, pose.armR), al = arm(-1, pose.armL);
  
      const place = (p: number[]) => rotY(p, pose.yaw);
      const polys: any[] = [];
      const line = (pts: number[][], w = 2.4) => polys.push({ pts: pts.map(place), color: WHITE, w });
      line([pelvis, neck]);
      line([hipR, pelvis, hipL]);
      line([add(shoulder, torso([0.1, 0, 0])), shoulder, add(shoulder, torso([-0.1, 0, 0]))], 2.0);
      line(ar); line(al);
      line([hipR, LR.knee, LR.ank]); line([hipL, LL.knee, LL.ank]);
      for (const L of [LR, LL]) line([L.ank, L.heel, L.toe, L.ank], 2.0);
  
      const headPt = (v: number[]) => place(add(headC, headOrient(v)));
      for (const lat of [-0.5, 0, 0.5]) {
        const pts = [], r = HEAD_R * c(lat), y = HEAD_R * s(lat);
        for (let k = 0; k <= 18; k++) { const a = TAU * k / 18; pts.push(headPt([r * c(a), y, r * s(a)])); }
        polys.push({ pts, color: WHITE, w: 1.2, dim: lat !== 0 });
      }
      for (let m = 0; m < 4; m++) {
        const pts = [], a = PI * m / 4;
        for (let k = 0; k <= 18; k++) { const q = TAU * k / 18; pts.push(headPt([HEAD_R * c(q) * c(a), HEAD_R * s(q), HEAD_R * c(q) * s(a)])); }
        polys.push({ pts, color: WHITE, w: 1.0, dim: true });
      }
      // cap, peak forward
      {
        const pts = [];
        for (let k = 0; k <= 18; k++) { const a = PI * k / 18; pts.push(headPt([HEAD_R * 1.06 * c(a), HEAD_R * 0.25, HEAD_R * 1.06 * s(a)])); }
        polys.push({ pts, color: WHITE, w: 1.4 });
        const peak = [];
        for (let k = 0; k <= 10; k++) { const a = PI * k / 10; peak.push(headPt([HEAD_R * 0.95 * c(a), HEAD_R * 0.22, HEAD_R + 0.1 * s(a)])); }
        polys.push({ pts: peak, color: WHITE, w: 1.4 });
        for (const q of [0.35, 0.7]) {
          const arc = [];
          for (let k = 0; k <= 12; k++) { const a = PI * k / 12; arc.push(headPt([HEAD_R * 1.04 * c(a) * c(q), HEAD_R * (0.25 + 0.75 * s(q)), HEAD_R * 1.04 * s(a) * c(q)])); }
          polys.push({ pts: arc, color: WHITE, w: 1.0, dim: true });
        }
      }
      for (const A of [ar, al]) {
        const h = A[2], pts = [];
        for (let k = 0; k <= 10; k++) { const a = TAU * k / 10; pts.push(place(add(h, [0.04 * c(a), 0.04 * s(a), 0]))); }
        polys.push({ pts, color: WHITE, w: 1.4 });
      }
      return polys;
    }

    // Grid floor
    const TILES = 5, TILE = 0.3, HALF = TILES * TILE / 2;
    const N_DNB = 7, TILE_DNB = 0.26, HALF_W_DNB = N_DNB * TILE_DNB / 2;
    const hash = (n: number) => { let x = Math.imul(n ^ 0x9e3779b9, 0x85ebca6b); x ^= x >>> 13; x = Math.imul(x, 0xc2b2ae35); x ^= x >>> 16; return (x >>> 0) / 4294967296; };
    let floorBeat = 0;

    function buildFloor(beat: number, mode: string) {
      if (mode === 'dnb') {
        const [sec, b] = section(beat) as [string, number];
        const K = since(beat, 'kick'), S = since(beat, 'snare'), Hh = since(beat, 'hat');
        const snareIdx = S.step;
        const polys = [];
        for (let i = 0; i <= N_DNB; i++) {
          const v = -HALF_W_DNB + i * TILE_DNB;
          polys.push({ pts: [[-HALF_W_DNB, FLOOR_Y, v], [HALF_W_DNB, FLOOR_Y, v]], color: FLOOR, w: 0.8, dim: true });
          polys.push({ pts: [[v, FLOOR_Y, -HALF_W_DNB], [v, FLOOR_Y, HALF_W_DNB]], color: FLOOR, w: 0.8, dim: true });
        }
        const riser = sec === 'build' && b >= 12 ? smooth((b - 12) / 3) * 0.35 : 0;
        const hatTile = Math.floor(hash(Hh.step) * N_DNB * N_DNB);
        const rowMode = Math.floor(hash(snareIdx + 7) * 2), rowPick = Math.floor(hash(snareIdx + 3) * N_DNB);
        for (let i = 0; i < N_DNB; i++) for (let j = 0; j < N_DNB; j++) {
          const cx = -HALF_W_DNB + (i + 0.5) * TILE_DNB, cz = -HALF_W_DNB + (j + 0.5) * TILE_DNB;
          const d = Math.hypot(cx, cz);
          let v = 0;
          const r = K.dt * 2.2;
          v += Math.exp(-K.dt * 2.5) * Math.exp(-Math.pow(d - r, 2) / 0.03);
          if ((rowMode ? i : j) === rowPick) v += Math.exp(-S.dt * 4);
          if (i * N_DNB + j === hatTile) v += 0.7 * Math.exp(-Hh.dt * 9);
          if (sec !== 'build') {
            const rate = sec === 'half' ? 2 : 0.5;
            v += 0.22 * (0.5 + 0.5 * s(cx * 3.2 - cz * 1.4 - beat * PI * rate));
          }
          v += riser * (0.5 + 0.5 * s(beat * TAU * 4 + d * 6));
          v = clamp(v, 0, 1);
          if (v < 0.06) continue;
          for (const [inset, th] of [[0.025, 0], [0.065, 0.45], [0.1, 0.75]]) {
            if (v <= th) break;
            const x0 = cx - TILE_DNB / 2 + inset, x1 = cx + TILE_DNB / 2 - inset, z0 = cz - TILE_DNB / 2 + inset, z1 = cz + TILE_DNB / 2 - inset;
            polys.push({ pts: [[x0, FLOOR_Y, z0], [x1, FLOOR_Y, z0], [x1, FLOOR_Y, z1], [x0, FLOOR_Y, z1], [x0, FLOOR_Y, z0]],
              color: WHITE, w: 1.3, alpha: v });
          }
        }
        return polys;
      } else {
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
    }

    // ---------- Projection ----------
    const CENTER_Y = -0.05;
    let focusX = 0, focusZ = 0;
    function project(p: number[], view: any, jitter: number, mode: string) {
      let [x, y, z] = p;
      if (mode === 'dnb') {
        x -= focusX; y -= 0.12; z -= focusZ;
      } else {
        y -= CENTER_Y;
      }
      if (jitter) { x += (Math.random()-.5)*jitter; y += (Math.random()-.5)*jitter; }
      const cy = Math.cos(view.yaw), sy = Math.sin(view.yaw);
      const x1 = x * cy + z * sy, z1 = -x * sy + z * cy;
      const cx = Math.cos(view.pitch), sx = Math.sin(view.pitch);
      const y1 = y * cx - z1 * sx, z2 = y * sx + z1 * cx;
      const d = 5, persp = d / (d - z2);
      const scale = W * (mode === 'dnb' ? 0.265 : 0.27);
      return [W/2 + x1 * scale * persp, H/2 - y1 * scale * persp, z2];
    }

    function strokeAll(polys: any[], view: any, color: any, alpha: number, ox: number, oy: number, jitter: number, mode: string) {
      for (const poly of polys) {
        bctx!.beginPath();
        let depthSum = 0;
        poly.pts.forEach((p: number[], i: number) => {
          const [sx, sy, sz] = project(p, view, jitter, mode);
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
    let prevStep: number | null = null;
    let elapsed = 0;
    const ringEl = document.querySelector('.loader-ring') as HTMLElement | null;

    function frame(now: number) {
      if (!document.getElementById('dancer')) return;
      if (W === 0 || H === 0) {
        resize();
        if (W === 0 || H === 0) { last = now; animationId = requestAnimationFrame(frame); return; }
      }
      const dt = Math.min(50, now - last) / 1000; last = now;
      elapsed += dt;
      
      const cycle = elapsed % 36;
      let mode = 'robot';
      if (cycle >= 12 && cycle < 24) mode = 'breakdance';
      else if (cycle >= 24) mode = 'dnb';

      orbit += dt * (reduced ? 0.15 : (mode === 'dnb' ? 0.4 : 0.45));
      const BPM = mode === 'dnb' ? BPM_DNB : (mode === 'breakdance' ? BPM_BD : BPM_ROBOT);
      currentDNB_BPM = BPM; // Update for DNB secPerBeat calculations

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
      } else if (mode === 'breakdance') {
        if (!reduced && glitch <= 0 && Math.random() < 0.025) {
          glitch = 4 + Math.floor(Math.random() * 10);
          glitchStrength = 0.4 + Math.random() * 0.6;
          if (Math.random() < 0.5) frozenBeat = beat - Math.random() * 0.5;
        }
        const g = glitch > 0;
        if (g) glitch--; else frozenBeat = null;
        if (frozenBeat !== null) beat = frozenBeat;
      } else if (mode === 'dnb') {
        const step = Math.floor(beat * 4);
        if (prevStep !== null && !reduced) {
          for (let st = prevStep + 1; st <= step; st++) {
            const [sec, b] = section(st / 4) as [string, number];
            if (sec === 'drop' && Math.abs(b) < 0.01) {
              glitch = 14; glitchStrength = 1; beatShift = 0;
            } else if (glitch <= 0 && drums(st).snare && sec !== 'build' && Math.random() < 0.3) {
              glitch = 3 + Math.floor(Math.random() * 6);
              glitchStrength = 0.4 + Math.random() * 0.5;
              beatShift = Math.random() < 0.4 ? -0.25 : 0;
            }
          }
        }
        prevStep = step;
        const g = glitch > 0;
        if (g) glitch--; else beatShift = 0;
        beat += beatShift;
      }

      if (mode === 'dnb' && ringEl) {
        const kEnv = Math.exp(-since(beat, 'kick').dt * 5);
        ringEl.style.transform = `rotate(-90deg) scale(${1 + 0.035 * kEnv})`;
      } else if (ringEl) {
        ringEl.style.transform = `rotate(-90deg) scale(1)`;
      }

      let pitch = 0.22 + Math.sin(t * 0.7) * 0.04;
      if (mode === 'breakdance') pitch = 0.3 + Math.sin(t * 0.7) * 0.04;
      if (mode === 'dnb') pitch = 0.28 + Math.sin(t * 0.7) * 0.04;
      const view = { yaw: orbit, pitch };
      
      const isDark = document.documentElement.classList.contains('dark');
      WHITE = isDark ? '#FFFFFF' : '#000000';
      FLOOR = isDark ? '#8C8C8C' : '#A0A0A0';
      GHOST_A = isDark ? '#8C8C8C' : '#909090';
      GHOST_B = isDark ? '#E0E0E0' : '#404040';

      focusX = 0; focusZ = 0; floorBeat = beat;
      let pose;
      if (mode === 'dnb') pose = poseAtDNB(beat);
      else if (mode === 'breakdance') pose = poseAtBD(beat);
      else pose = poseAtRobot(beat);

      let polysFloor = buildFloor(beat, mode);
      let polysFig = [];
      if (mode === 'dnb') polysFig = buildFigureDNB(pose);
      else if (mode === 'breakdance') polysFig = buildFigureBD(pose);
      else polysFig = buildFigureRobot(pose);

      const polys = polysFloor.concat(polysFig);

      bctx!.clearRect(0, 0, W, H);
      bctx!.lineJoin = 'round'; bctx!.lineCap = 'round';
      bctx!.globalCompositeOperation = isDark ? 'lighter' : 'source-over';
      const g = glitch > 0;
      if (g) {
        const off = (4 + Math.random() * 8) * dpr * glitchStrength;
        strokeAll(polys, view, GHOST_A, 0.7, -off, 0, 0.03 * glitchStrength, mode);
        strokeAll(polys, view, GHOST_B, 0.6, off, (Math.random()-.5)*2*dpr, 0.03 * glitchStrength, mode);
      }
      strokeAll(polys, view, null, g ? 0.85 : 1, 0, 0, g ? 0.02 : (reduced ? 0 : 0.004), mode);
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
    
    animationId = requestAnimationFrame(frame);
  }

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
