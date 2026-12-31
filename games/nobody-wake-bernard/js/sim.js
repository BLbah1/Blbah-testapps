// The rules. No drawing in here: it runs just as well with nobody watching.
import { CLOCK, TOWER } from './stats.js';
import { TOWN, townTick, townOpen, townHero, townFloors } from './boss.js';
export const DT = 1 / 120,
  G = 58;
const clamp = (v, a, b) => (v < a ? a : v > b ? b : v),
  lerp = (a, b, t) => a + (b - a) * t,
  sgn = v => (v < 0 ? -1 : 1),
  hyp = Math.hypot;
export const HERO = {
  run: 9.6,
  acc: 95,
  dec: 120,
  air: 62,
  jump: 24.3,
  cut: 2.3,
  fall: 1.32,
  max: 27,
  coyote: 0.1,
  buffer: 0.14,
  glide: 3.4,
  bounce: 16.5,
  high: 21.5,
  w: 0.34,
  h: 1.35,
};
export function rnd(seed) {
  let s = seed >>> 0 || 1;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
// a smooth line through points
export function curve(pts, step = 0.1) {
  const n = pts.length,
    x0 = pts[0][0],
    x1 = pts[n - 1][0],
    m = pts.map((p, i) => {
      const a = pts[Math.max(0, i - 1)],
        b = pts[Math.min(n - 1, i + 1)];
      return (b[1] - a[1]) / (b[0] - a[0] || 1);
    }),
    N = Math.round((x1 - x0) / step),
    h = new Float32Array(N + 2);
  let k = 0;
  for (let i = 0; i <= N; i++) {
    const x = x0 + i * step;
    while (k < n - 2 && x > pts[k + 1][0]) k++;
    const [ax, ay] = pts[k],
      [bx, by] = pts[k + 1],
      w = bx - ax,
      u = clamp((x - ax) / w, 0, 1),
      u2 = u * u,
      u3 = u2 * u;
    h[i] = (2 * u3 - 3 * u2 + 1) * ay + (u3 - 2 * u2 + u) * w * m[k] + (-2 * u3 + 3 * u2) * by + (u3 - u2) * w * m[k + 1];
  }
  h[N + 1] = h[N];
  return { x0, x1, step, h };
}
const BREATH = 5.2; // one breath, in seconds
export function breath(t) {
  const u = (t % BREATH) / BREATH;
  const s = v => v * v * (3 - 2 * v);
  return u < 0.42 ? s(u / 0.42) : u < 0.5 ? 1 : u < 0.94 ? 1 - s((u - 0.5) / 0.44) : 0;
}
export const phase = t => (t % BREATH) / BREATH;

export class Sim {
  constructor(level, o = {}) {
    this.L = level;
    this.o = o;
    this.R = rnd(o.seed || 7);
    this.t = 0;
    this.ev = [];
    this.perk = o.perks || {};
    const P = this.perk;
    this.F = level.floors.map((f, i) => ({ ...f, i, c: curve(f.pts) }));
    this.F.forEach(f => {
      f.x0 = f.c.x0;
      f.x1 = f.c.x1;
    });
    this.z = (o.z ?? level.z) + (P.pockets ? 40 * P.pockets : 0);
    this.sleep = this.sleepMax = (level.sleep || 10) + (P.deep || 0) * 2;
    this.wave = 0;
    this.calm = level.calm0 ?? 14;
    this.on = false;
    this.queue = [];
    this.clocks = [];
    this.towers = [];
    this.shots = [];
    this.zs = [];
    this.birds = [];
    this.sheep = [];
    this.webs = [];
    this.over = 0;
    this.stir = 0;
    this.stirT = 9;
    this.id = 1;
    this.stats = { stomps: 0, best: 0, kicks: 0, out: 0, rung: 0, caught: 0, built: 0 };
    this.moves = new Set(o.moves || []);
    this.can = new Set(o.towers || ['pillow']);
    this.breathT = o.t0 || 0;
    this.lastB = 0;
    this.slots = level.slots.map((s, i) => ({ ...s, i, tower: null }));
    const s = level.start || [8, 0];
    this.h = {
      x: s[0],
      y: 0,
      vx: 0,
      vy: 0,
      f: this.F[s[1]],
      face: 1,
      coy: 0,
      buf: 0,
      hold: 0,
      stun: 0,
      inv: 0,
      combo: 0,
      skip: null,
      skipT: 0,
      glide: 0,
      dive: 0,
      flap: 0,
      air: 0,
      run: 0,
      land: 0,
      near: null,
      ride: null,
      drop: 0,
      chain: 1,
    };
    this.h.y = this.top(this.h.f, this.h.x);
    this.in = { x: 0, jump: 0, down: 0 };
    this.pj = 0;
    this.pd = 0;
    this.flow = o.flow || 1;
  }
  emit(k, d) {
    this.ev.push({ k, ...d });
  }
  // ---- the ground ----
  base(f, x) {
    const c = f.c,
      u = clamp((x - (f.ox || 0) - c.x0) / c.step, 0, c.h.length - 2),
      i = u | 0;
    return c.h[i] + (c.h[i + 1] - c.h[i]) * (u - i);
  }
  lift(x, t = this.t) {
    const B = this.L.breath;
    let d = B.a || 0;
    for (const g of B.g || []) d += g[2] * Math.exp(-(((x - g[0]) / g[1]) ** 2));
    return d * breath(t + this.breathT) + this.jolt(x, t);
  }
  jolt(x, t) {
    const s = t - this.stirT;
    if (s < 0 || s > 1.6) return 0;
    const u = s * 14 - Math.max(0, (this.L.w - x) * 0.16);
    return u < 0 ? 0 : Math.sin(u) * Math.exp(-u * 0.28) * 0.55 * this.stir;
  }
  own(f, t = this.t) {
    return f.mov ? f.mov.a * breath(t * f.mov.k + f.mov.p) : 0;
  }
  top(f, x, t = this.t) {
    return this.base(f, x) + (f.free ? 0 : this.lift(x, t)) + (f.mov ? this.own(f, t) : 0) + (f.oy || 0);
  }
  slope(f, x) {
    return (this.top(f, x + 0.25) - this.top(f, x - 0.25)) / 0.5;
  }
  under(x, y, skip, you) {
    let b = null,
      by = -1e9;
    for (const f of this.F)
      if (x >= f.x0 && x <= f.x1 && f !== skip && !f.off && (you || !f.you)) {
        const h = this.top(f, x);
        if (h <= y + 0.05 && h > by) ((by = h), (b = f));
      }
    return b;
  }
  cross(x, y0, y1, px, t0, skip, you) {
    let b = null,
      by = -1e9;
    for (const f of this.F)
      if (x >= f.x0 && x <= f.x1 && f !== skip && !f.off && (you || !f.you)) {
        const h = this.top(f, x),
          was = this.top(f, clamp(px, f.x0, f.x1), t0) - (f.dy || 0);
        if (y0 >= was - 0.12 && y1 <= h && h > by) ((by = h), (b = f));
      }
    return b;
  }
  gateAt() {
    const g = this.L.gate;
    return [g[0], this.top(this.F[g[1]], g[0])];
  }
  // how far along the way somebody is, for towers that pick the one in front
  far(c) {
    const f = c.f || this.F[c.lf || 0];
    if (!f) return 0;
    const p = this.L.path.indexOf(f.i);
    return p < 0 ? 0 : p * 1000 + (f.dir > 0 ? c.x - f.x0 : f.x1 - c.x);
  }
  // ---- one tick ----
  step(inp) {
    if (inp) Object.assign(this.in, inp);
    const t0 = this.t;
    this.t += DT;
    this.t0 = t0;
    if (this.over) {
      this.overT = (this.overT || 0) + DT;
    }
    if (this.town && !this.still) townTick(this, DT);
    this.waves();
    this.snore();
    this.hero();
    if (!this.still) {
      for (const c of this.clocks) this.clock(c);
      this.bump();
      this.fly();
      this.flock();
    }
    for (const w of this.towers) this.still ? (w.y = this.top(w.f, w.x)) : this.tower(w);
    if (!this.still) this.shoot();
    else for (const c of this.clocks) if (c.f && !c.S.boss) c.y = this.top(c.f, c.x);
    this.drift();
    this.clocks = this.clocks.filter(c => !c.gone);
    this.birds = this.birds.filter(b => !b.gone);
    this.webs = this.webs.filter(w => w.t > this.t);
    if (this.L.tick) this.L.tick(this);
  }
  // ---- minutes ----
  waves() {
    if (this.over || this.hold) return;
    const W = this.L.waves;
    if (!this.on) {
      if (this.wave >= W.length) return;
      this.calm -= DT;
      if (this.calm <= 0) this.go();
      return;
    }
    this.wt += DT;
    while (this.queue.length && this.queue[0].t <= this.wt) {
      const q = this.queue.shift();
      this.spawn(q.k, q);
    }
    if (!this.queue.length && !this.clocks.length && !this.birds.length && !(this.town && !this.town.done)) {
      this.on = false;
      {
        const hurt = this.stats.rung - (this.rung0 || 0);
        this.rung0 = this.stats.rung;
        if (!this.o.fixed) this.flow = clamp(this.flow + (hurt === 0 ? 0.1 : hurt < 3 ? 0 : -0.12), 0.85, 2.2);
      }
      this.wave++;
      this.emit('cleared', { wave: this.wave });
      if (this.wave >= W.length) {
        this.over = 1;
        this.emit('won', {});
      } else {
        this.calm = this.L.calm || 9;
        this.trail();
      }
    }
  }
  // the crowd leans on you a little when you're doing well, and lets go when you're not
  groups(w = this.wave) {
    const f = this.L.boss === w ? Math.min(1.15, this.flow) : this.flow;
    return this.L.waves[w].map(([k, n, gap = 1.2, ...r]) => {
      const m = k === 'grand' ? n : Math.max(1, Math.round(n * f));
      return [k, m, m > 1 ? ((gap * Math.max(1, n - 1)) / (m - 1)) * (0.55 + 0.45 * f) : gap, ...r];
    });
  }
  go(early) {
    if (this.on || this.over || this.wave >= this.L.waves.length) return;
    if (early && this.calm > 2) {
      const b = Math.ceil(this.calm);
      this.gain(b, this.h.x, this.h.y + 2);
      this.emit('early', { n: b });
    }
    this.on = true;
    this.wt = 0;
    this.calm = 0;
    for (const z of this.zs)
      if (z.still) {
        z.still = 0;
        z.free = 1;
        z.vx = -1 - this.R() * 2;
        z.vy = 0.4;
      }
    const q = [];
    let at = 0;
    for (const g of this.groups()) {
      const [k, n, gap = 1.2, wait = 0, opt] = g;
      if (!(opt && opt.with)) at += wait;
      let t = opt && opt.with ? opt.at || 0 : at;
      for (let i = 0; i < n; i++) q.push({ t: t + i * gap, k, ...(opt || {}) });
      if (!(opt && opt.with)) at += (n - 1) * gap + 1;
    }
    this.queue = q.sort((a, b) => a.t - b.t);
    this.emit('wave', { n: this.wave });
    if (this.L.boss === this.wave) this.town = TOWN(this);
  }
  spawn(k, o = {}) {
    const S = CLOCK[k],
      f = this.F[o.f ?? this.L.path[0]],
      x = o.x ?? (f.dir > 0 ? (this.L.in ?? f.x0 + 0.5) : f.x1 - 0.5),
      hp = S.hp * (this.L.hard || 1) * (this.o.easy ? 1 - 0.12 * this.o.easy : 1) * (1 + Math.max(0, this.flow - 1.15) * 0.6),
      c = {
        id: this.id++,
        k,
        S,
        x,
        y: 0,
        vx: 0,
        vy: 0,
        f,
        lf: f.i,
        st: 'walk',
        t: 0,
        hp,
        max: hp,
        slow: 1,
        slowT: 0,
        ang: 0,
        gait: this.R() * 6,
        hit: 0,
        dir: f.dir,
        lives: S.lives || 1,
        cd: S.every || 0,
        under: 0,
      };
    c.y = this.top(f, x);
    if (o.y != null) {
      c.y = o.y;
      c.f = null;
      c.st = 'fall';
    }
    if (S.dig) {
      c.under = 1;
      c.digT = 3;
    }
    this.clocks.push(c);
    this.emit('spawn', { c });
    return c;
  }
  // ---- in the quiet: a string of Z's hung along a jump somebody could really make ----
  trail() {
    for (const z of this.zs) if (z.still) z.gone = 1;
    const L = this.L;
    if (L.walk || this.o.ghost) return;
    const G = new Sim({ ...L, tick: null }, { ghost: 1, moves: [...this.moves], perks: {}, t0: 0 });
    G.hold = 1;
    let best = null,
      bs = -1;
    for (let k = 0; k < 26; k++) {
      const h = G.h,
        pt = this.towers.filter(w => w.k === 'pillow'),
        pw = pt.length && this.R() < 0.34 ? pt[Math.floor(this.R() * pt.length)] : null,
        sp = pw
          ? { x: pw.x, f: pw.slot.f, up: pw.s.roof - 0.5 }
          : (L.springs || []).length && this.R() < 0.3
            ? L.springs[Math.floor(this.R() * L.springs.length)]
            : null,
        f = sp ? G.F[sp.f] : G.F[Math.floor(this.R() * L.floors.length)],
        lo = Math.max(1.5, f.x0 + 0.6),
        hi = Math.min(L.w - 1.5, f.x1 - 0.6);
      if (hi <= lo) continue;
      const x0 = sp ? sp.x : lerp(lo, hi, this.R()),
        dir = x0 < 8 ? 1 : x0 > L.w - 8 ? -1 : this.R() < 0.5 ? -1 : 1,
        float = this.moves.has('glide') && this.R() < 0.7,
        run = 0.45 + this.R() * 0.55;
      Object.assign(h, { x: x0, y: G.top(f, x0), vx: dir * 9 * run, vy: 0, f, coy: 0, buf: 0, glide: 0, dive: 0, spring: 0, skip: null });
      G.pj = 0;
      G.zs.length = 0;
      if (sp) {
        h.f = null;
        h.vy = pw ? 30 : 31;
        h.spring = 0.5;
        h.y += 0.6 + (sp.up || 0);
      }
      const P = [];
      let d = 0,
        px = h.x,
        py = h.y,
        land = null;
      for (let i = 0; i < 330; i++) {
        G.step({ x: dir * run, jump: sp ? (float && h.vy < 0 ? 1 : 0) : i < 3 ? (i > 0 ? 1 : 0) : h.vy > 0 || float ? 1 : 0, down: 0 });
        G.ev.length = 0;
        d += hyp(h.x - px, h.y - py);
        px = h.x;
        py = h.y;
        if (d > 1.45) {
          d = 0;
          P.push([h.x, h.y + 0.85]);
        }
        if (i > 12 && h.f) {
          land = h.f;
          break;
        }
        if (h.x < 1.2 || h.x > L.w - 1.2 || h.y > L.h - 0.5) break;
      }
      if (!land || P.length < 6) continue;
      const n = Math.min(P.length, 11);
      let hit = 0;
      for (const w of this.towers) for (const q of P) if (hyp(q[0] - w.x, q[1] - w.y - 0.8) < 1.5) hit++;
      const sc = n + (land !== f ? 5 : 0) + (pw ? 1.5 : 0) + (float ? 2 : 0) - hit * 2 - (this.lastT === x0 ? 4 : 0) + this.R() * 4;
      if (sc > bs) {
        bs = sc;
        best = P.slice(0, n);
        this.bestX = x0;
      }
    }
    if (!best) return;
    this.lastT = this.bestX;
    best.forEach(([x, y], i) =>
      this.zs.push({ x, y, x0: x, y0: y, vx: 0, vy: 0, n: i === best.length - 1 ? 8 : 1, ph: i * 0.5, t: -i * 0.07, still: 1 }),
    );
    this.emit('trail', { x: best[0][0], y: best[0][1], n: best.length });
  }
  // ---- Z's: his breath is the money ----
  snore() {
    if (this.over || this.L.noZ) return;
    const p = phase(this.t + this.breathT),
      n = Math.round((this.L.zn || 7) + (this.perk.loud || 0) * 2),
      k = Math.floor(clamp((p - 0.5) / 0.34, 0, 1) * n);
    if (p < 0.1) this.zk = 0;
    if (this.zk == null) this.zk = k;
    while (this.zk < k) {
      this.zk++;
      const Y = this.L.zy || [6, 15],
        big = this.R() < 0.09;
      this.zs.push({
        x: this.L.w + 1.5 + this.R(),
        y: lerp(Y[0], Y[1], this.R()),
        vx: -(4.6 + this.R() * 1.6),
        vy: (this.R() - 0.5) * 0.6,
        n: big ? 5 : 1,
        ph: this.R() * 6,
        t: 0,
        free: 1,
      });
    }
    if (p > 0.5 && this.lastB <= 0.5) this.emit('snore', {});
    if (p < 0.1 && this.lastB > 0.5) this.emit('breathe', {});
    this.lastB = p;
  }
  puff(x, y, n, o = {}) {
    let k = 0;
    while (n > 0 && k++ < 14) {
      const v = n >= 10 ? 5 : 1;
      n -= v;
      this.zs.push({ x, y, vx: (this.R() - 0.5) * 7, vy: 4 + this.R() * 5, n: v, ph: this.R() * 6, t: 0, pop: 1, ...o });
    }
  }
  gain(n, x, y) {
    this.z += n;
    this.stats.caught += n;
    this.emit('z', { n, x, y });
  }
  drift() {
    const h = this.h,
      reach = 1.15 + (this.perk.hands || 0) * 1.1;
    for (const z of this.zs) {
      z.t += DT;
      if (z.still) {
        z.y = z.y0 + Math.sin(this.t * 2.2 + z.ph) * 0.1;
        if (z.t < 0) continue;
      } else if (z.free) {
        z.vx += (-2.1 - z.vx) * 0.55 * DT;
        z.x += z.vx * DT;
        z.y += (Math.sin(z.t * 1.9 + z.ph) * 0.7 + z.vy * 0.3) * DT;
      } else {
        z.vy -= 9 * DT;
        z.vx *= 1 - 1.8 * DT;
        z.vy = Math.max(z.vy, -1.1);
        z.x += z.vx * DT;
        z.y += z.vy * DT;
        const f = this.under(z.x, z.y + 0.6);
        if (f && z.y < this.top(f, z.x) + 0.55) {
          z.y = this.top(f, z.x) + 0.55;
          z.vy = Math.abs(z.vy) * 0.3;
        }
        if (z.t > 11) z.gone = 1;
      }
      let tx = h.x,
        ty = h.y + 0.8,
        best = hyp(z.x - tx, z.y - ty),
        pull = 0;
      if (best < (z.still ? 1.35 : reach + 1.4) && z.t > 0.25) pull = 1;
      if (!pull && !z.still)
        for (const w of this.towers)
          if (w.k === 'lamp') {
            const d = hyp(z.x - w.x, z.y - (w.y + 1.6));
            if (d < w.s.pull) {
              tx = w.x;
              ty = w.y + 1.6;
              best = d;
              pull = 2;
              break;
            }
          }
      if (pull) {
        const v = pull === 1 ? 16 : 5;
        z.x += ((tx - z.x) / best) * v * DT;
        z.y += ((ty - z.y) / best) * v * DT;
        if (best < (pull === 1 ? 0.75 : 0.5)) {
          z.gone = 1;
          const lamp = pull === 2 && this.towers.find(w => w.k === 'lamp' && Math.abs(w.x - tx) < 0.01);
          this.gain(z.n + (lamp ? lamp.s.more * z.n : 0), z.x, z.y);
        }
      }
      if (z.x < -3 || z.y < -4) z.gone = 1;
    }
    this.zs = this.zs.filter(z => !z.gone);
  }
  // ---- Nod ----
  hero() {
    const h = this.h,
      I = this.in,
      P = this.perk;
    h.stun = Math.max(0, h.stun - DT);
    h.inv = Math.max(0, h.inv - DT);
    h.land = Math.max(0, h.land - DT);
    h.skipT -= DT;
    if (h.skipT <= 0) h.skip = null;
    const jp = I.jump && !this.pj,
      dp = I.down && !this.pd;
    this.pj = I.jump;
    this.pd = I.down;
    if (jp) h.buf = HERO.buffer;
    else h.buf -= DT;
    const ax = h.stun ? 0 : I.x;
    if (this.frozen) {
      h.vx = 0;
      h.buf = 0;
    }
    const px = h.x,
      py = h.y,
      fast = HERO.run * (1 + (P.shoes || 0) * 0.08);
    const want = this.frozen ? 0 : ax * fast;
    if (h.f) {
      const a = Math.abs(want) > 0.1 && want * h.vx >= 0 ? HERO.acc : HERO.dec;
      h.vx += clamp(want - h.vx, -a * DT, a * DT);
    } else if (!h.stun) h.vx += clamp(want - h.vx, -HERO.air * DT, HERO.air * DT);
    if (Math.abs(ax) > 0.15 && !h.stun) h.face = sgn(ax);
    if (h.f) {
      h.coy = HERO.coyote;
      h.air = 0;
      h.flaps = P.wind ? 1 : 0;
      const sl = this.slope(h.f, h.x);
      if (h.f.dx) h.x += h.f.dx;
      h.x += (h.vx * DT) / Math.sqrt(1 + sl * sl * 0.35);
      h.run += Math.abs(h.vx) * DT;
      if (h.x < h.f.x0 || h.x > h.f.x1) {
        h.f = null;
        h.vy = 0;
      } else h.y = this.top(h.f, h.x);
      if (dp && !this.frozen && h.f && !h.f.solid) {
        h.skip = h.f;
        h.skipT = 0.3;
        h.f = null;
        h.vy = -3;
        h.y -= 0.14;
        h.coy = 0;
        this.emit('dropdown', { x: h.x, y: h.y });
      }
    } else {
      h.coy -= DT;
      h.air += DT;
      let g = G * (h.vy > 0 ? (I.jump || h.spring > 0 ? 1 : HERO.cut) : HERO.fall);
      if (Math.abs(h.vy) < 2.4 && I.jump) g *= 0.55;
      h.spring = Math.max(0, (h.spring || 0) - DT);
      h.vy -= g * DT;
      h.glide = this.moves.has('glide') && I.jump && h.vy < -HERO.glide && !h.dive && !h.stun ? 1 : 0;
      if (h.glide) h.vy = Math.max(h.vy, -HERO.glide);
      h.vy = Math.max(h.vy, h.dive ? -34 : -HERO.max);
      if (dp && !h.stun && this.moves.has('flop') && h.air > 0.06) {
        h.dive = 1;
        h.vy = -30;
        h.vx *= 0.3;
        this.emit('dive', { x: h.x, y: h.y });
      }
      const gu = this.gust ? this.gust(h.x, h.y) : 0;
      if (gu) h.vy += gu * DT * (h.glide ? 1.6 : 1);
      h.x += h.vx * DT;
      h.y += h.vy * DT;
      if (h.vy <= 0 || this.top) {
        const f = h.vy > 4 ? null : this.cross(h.x, py, h.y, px, this.t0, h.skip, 1);
        if (f) {
          const hit = -h.vy;
          h.f = f;
          h.y = this.top(f, h.x);
          h.vy = 0;
          h.combo = 0;
          h.chain++;
          h.land = 0.2;
          this.emit('land', { x: h.x, y: h.y, f: f.i, v: hit, dive: h.dive });
          if (h.dive) {
            h.dive = 0;
            this.flop();
          }
        }
      }
    }
    h.x = clamp(h.x, 0.6, this.L.w - 0.6);
    if (h.buf > 0 && !h.stun && !this.frozen) {
      if (h.f || h.coy > 0) {
        const up = h.f ? (this.top(h.f, h.x) - this.top(h.f, h.x, this.t - 0.05)) / 0.05 : 0;
        h.f = null;
        h.coy = 0;
        h.buf = 0;
        h.vy = HERO.jump * (1 + (P.socks || 0) * 0.07) + clamp(up, 0, 5) * 1.1;
        this.emit('jump', { x: h.x, y: h.y, lift: up > 1.2 });
      } else if (h.flaps > 0 && h.vy < 9) {
        h.flaps--;
        h.buf = 0;
        h.vy = HERO.jump * 0.86;
        h.dive = 0;
        this.emit('flap', { x: h.x, y: h.y });
      }
    }
    if (h.y < -3) {
      h.y = 20;
      h.vy = 0;
      h.x = clamp(h.x, 3, this.L.w - 3);
      this.emit('fell', {});
    }
    // springs and tower tops
    if (!h.f && h.vy < 0) {
      for (const s of this.L.springs || []) {
        const y = this.top(this.F[s.f], s.x) + 0.55;
        if (Math.abs(h.x - s.x) < 0.95 && py >= y && h.y <= y) {
          h.vy = 31;
          h.spring = 0.5;
          h.dive = 0;
          h.y = y;
          s.hit = this.t;
          this.emit('boing', { x: s.x, y, big: 1 });
        }
      }
      for (const w of this.towers) {
        if (w.k === 'lamp') continue;
        const e8 = this.e8;
        if (e8 && e8.st === 'sleep' && Math.abs(e8.x - w.x) < 1.8 && Math.abs(e8.y - w.y) < 2) continue;
        const y = w.y + w.s.roof;
        if (Math.abs(h.x - w.x) < 0.95 && py >= y && h.y <= y && !I.down) {
          h.y = y;
          h.dive = 0;
          if (w.k === 'pillow') {
            h.vy = 30;
            h.spring = 0.5;
            w.squash = this.t;
            this.emit('boing', { x: w.x, y, w });
          } else {
            h.vy = I.jump ? 24 : 15;
            w.squash = this.t;
            this.emit('roof', { x: w.x, y, w });
          }
          h.combo = 0;
          h.chain++;
        }
      }
    }
    // clocks: from above it's a snooze, from the side it hurts
    if (this.town && !h.stun) townHero(this, h, py);
    if (!h.stun)
      for (const c of this.clocks) {
        if (c.st === 'dead' || c.gone || c.st === 'ringing' || c.S.boss) continue;
        const S = c.S,
          r = S.r,
          top = c.under ? c.y + 0.55 : c.y + S.h,
          dx = h.x - c.x;
        if (Math.abs(dx) > r * 0.95 + HERO.w) continue;
        const asleep = c.st === 'sleep';
        const above = h.vy < 1.5 && !h.f && py >= c.y + S.h * (S.tall ? 0.8 : 0.42) - 0.1 && h.y <= top + 0.1;
        if (above && c.lastS !== h.combo + 1000 * (h.air > 0.05 ? 0 : 1)) {
          if (c.stT && this.t - c.stT < 0.16) continue;
          this.stomp(c);
          return;
        }
        if (c.me) {
          if (c.slow < 1 && c.st !== 'sleep') {
            c.slowT = 0;
            c.slow = 1;
            this.emit('untie', { x: c.x, y: c.y + 0.6 });
          }
          continue;
        }
        if (c.under || h.y > top - 0.25 || h.y + HERO.h < c.y + 0.1) continue;
        if (asleep) {
          if (c.kT && this.t - c.kT < 0.25) continue;
          if (!S.heavy) {
            const d = Math.abs(h.vx) > 2 ? sgn(h.vx) : sgn(-dx) || h.face;
            if (sgn(-dx) === d || Math.abs(dx) < 0.2) this.kick(c, d);
          }
        } else if (!h.inv && c.st !== 'held' && !this.kind) {
          this.hurt(c);
          return;
        }
      }
    if (!h.stun && !h.f && h.vy < 1.5)
      for (const b of this.birds)
        if (!b.gone && Math.abs(b.x - h.x) < 0.8 && py >= b.y && h.y <= b.y + 0.5) {
          b.gone = 1;
          h.vy = I.jump ? HERO.high : HERO.bounce;
          h.combo++;
          this.emit('stomp', { x: b.x, y: b.y, n: h.combo, bird: 1 });
          this.puff(b.x, b.y, 1 + h.combo);
          return;
        }
    for (const s of this.sheep)
      if (!s.gone && !h.f && h.vy < 0 && Math.abs(s.x - h.x) < 0.9 && py >= s.y + 1.0 && h.y <= s.y + 1.05) {
        h.vy = I.jump ? 24 : 15;
        h.y = s.y + 1.05;
        s.sq = this.t;
        this.emit('roof', { x: s.x, y: s.y + 1, sheep: 1 });
      }
    let near = null,
      nd = 1.7;
    for (const s of this.slots) {
      const y = this.top(this.F[s.f], s.x),
        d = Math.abs(s.x - h.x);
      if (d < nd && Math.abs(h.y - y) < 1.3) ((nd = d), (near = s));
    }
    h.near = near;
  }
  stomp(c) {
    if (c.me) {
      const h = this.h;
      h.vy = this.in.jump ? HERO.high : HERO.bounce;
      h.spring = 0;
      h.dive = 0;
      c.stT = this.t;
      c.sq = this.t;
      if (c.st === 'sleep') this.rouse(c);
      else this.emit('bonk', { x: c.x, y: c.y + 1 });
      return;
    }
    const h = this.h,
      P = this.perk,
      fresh = c.cb !== h.chain;
    if (fresh) {
      h.combo++;
      c.cb = h.chain;
    }
    h.y = Math.max(h.y, c.y + (c.under ? 0.5 : c.S.h * 0.8));
    h.dive && (h.vyD = 1);
    const hard = h.dive ? 2 : 0;
    h.dive = 0;
    h.vy = this.in.jump ? HERO.high : HERO.bounce;
    h.spring = 0;
    c.stT = this.t;
    this.stats.stomps++;
    this.stats.best = Math.max(this.stats.best, h.combo);
    const n = h.combo;
    this.emit('stomp', { x: c.x, y: c.y + c.S.h, n, c, fresh });
    if (c.under) {
      c.under = 0;
      c.digT = 5;
    }
    c.sq = this.t;
    this.nap(c, (c.S.nap || 3.4) + (P.nap || 0) * 1.5);
    this.hurtClock(c, 1 + (P.heavy || 0) + hard, 'you');
    if (n > 1 && fresh) this.puff(c.x, c.y + c.S.h, Math.min(n - 1, 4));
    if (n >= 4 && P.yawn) for (const o of this.clocks) if (o !== c && hyp(o.x - c.x, o.y - c.y) < 6) this.nap(o, 2.5);
  }
  flop() {
    const h = this.h;
    this.emit('flop', { x: h.x, y: h.y });
    for (const c of this.clocks)
      if (Math.abs(c.x - h.x) < 2.6 && Math.abs(c.y - h.y) < 1.2 && c.st !== 'dead') {
        this.nap(c, 2);
        this.hurtClock(c, 1, 'you');
        if (c.st === 'sleep' && !c.S.heavy) {
          c.vx = sgn(c.x - h.x) * 7;
          c.vy = 6;
          c.f = null;
          c.lf = c.lf;
        }
      }
  }
  kick(c, d) {
    const h = this.h;
    c.kT = this.t;
    c.f = null;
    c.vy = 5.5;
    c.vx = d * (15 + Math.abs(h.vx) * 0.25);
    c.y += 0.05;
    c.kick = 2.4 * (1 + (this.perk.bowl || 0) * 0.8);
    c.hits = 0;
    c.t = Math.max(c.t, 1.6);
    this.stats.kicks++;
    this.emit('kick', { x: c.x, y: c.y + 0.5, d, c });
  }
  hurt(c) {
    const h = this.h;
    h.stun = 0.42;
    h.inv = 1.5;
    h.vx = sgn(h.x - c.x) * 9;
    h.vy = 11;
    h.f = null;
    h.glide = h.dive = 0;
    h.combo = 0;
    h.chain++;
    const n = Math.min(4, Math.floor(this.z));
    this.z -= n;
    this.puff(h.x, h.y + 1, n, { t: -0.6 });
    this.emit('ouch', { x: h.x, y: h.y + 0.8, n, c });
  }
  // ---- clocks ----
  nap(c, t) {
    if (c.S.boss || (c.me && !c.doze)) return;
    if (c.st === 'dead' || c.st === 'ringing' || c.gone) return;
    if (c.S.heavy) t *= 0.42;
    if (c.st === 'held') return;
    if (c.st === 'hop') {
      c.vx = c.hop.vx * 0.4;
      c.vy = 0;
      c.f = null;
    } else if (c.st !== 'sleep') c.vx *= 0.2;
    if (c.st !== 'sleep' || c.t < t) c.t = t;
    if (c.st !== 'sleep') this.emit('nap', { c, x: c.x, y: c.y + c.S.h });
    c.st = 'sleep';
    c.hop = null;
  }
  hurtClock(c, d, by) {
    if (c.st === 'dead' || c.gone) return;
    if (c.S.boss) {
      townOpen(this, c, d);
      return;
    }
    if (c.me) {
      this.drowse(c, d);
      return;
    }
    c.hp -= d;
    if (d > 0.25) c.hit = this.t;
    if (c.hp <= 0) {
      if (c.lives > 1) {
        c.lives--;
        c.hp = c.max * 0.6;
        c.max *= 0.6;
        c.st = 'sleep';
        c.t = 0.9;
        c.flip = this.t;
        this.emit('flip', { c, x: c.x, y: c.y });
        return;
      }
      c.st = 'dead';
      c.gone = 1;
      this.stats.out++;
      this.emit('out', { c, x: c.x, y: c.y + c.S.h * 0.5, by });
      {
        const n = c.S.z * (this.L.drop || 1),
          w = Math.floor(n);
        this.puff(c.x, c.y + c.S.h * 0.5, w + (this.R() < n - w ? 1 : 0));
      }
      if (c.S.onDead) c.S.onDead(this, c);
    }
  }
  clock(c) {
    const S = c.S;
    if (S.boss) return;
    c.slowT -= DT;
    if (c.slowT <= 0) c.slow = 1;
    if (c.quick > 0) c.quick -= DT;
    if (c.gone) return;
    const v =
      S.v *
      (1 - 0.035 * (this.o.easy || 0) + (this.flow - 1) * 0.2) *
      c.slow *
      (c.quick > 0 ? 1.7 : 1) *
      (this.L.pace || 1) *
      (c.me ? 2 - (c.grit || 1) : 1);
    if (c.st === 'walk') {
      const f = c.f;
      if (!f) {
        c.st = 'fall';
        return;
      }
      const goal = f.up ? f.up.x : this.L.gate[1] === f.i ? this.L.gate[0] : null;
      c.dir = goal != null && (goal - c.x) * f.dir < -0.3 ? -f.dir : f.dir;
      c.gait += v * DT * 2.4;
      let sp = v;
      if (S.roll) {
        const sl = this.slope(f, c.x) * c.dir;
        c.vr = clamp((c.vr || v) + (-sl * 9 - ((c.vr || v) - v) * 0.8) * DT, v * 0.45, v * 2.6);
        sp = c.vr * c.slow;
        c.ang -= (c.dir * sp * DT) / S.r;
      }
      c.x += c.dir * sp * DT;
      c.lf = f.i;
      if (c.x < f.x0 - 0.02 || c.x > f.x1 + 0.02) {
        c.f = null;
        c.vx = c.dir * sp;
        c.vy = 0;
        c.st = 'fall';
        return;
      }
      c.y = this.top(f, c.x);
      if (S.dig) {
        c.digT -= DT;
        if (c.digT <= 0) {
          c.under = c.under ? 0 : 1;
          c.digT = c.under ? 3.4 : 2.6;
          this.emit(c.under ? 'dig' : 'pop', { x: c.x, y: c.y, c });
        }
      }
      if (S.bird && !c.under && (c.sent || 0) < 4) {
        c.cd -= DT;
        if (c.cd <= 0 && this.birds.length > (this.flow > 1.6 ? 3 : 2)) c.cd = 1.2;
        else if (c.cd <= 0) {
          c.cd = S.every;
          c.sent = (c.sent || 0) + 1;
          c.open = this.t;
          this.birds.push({ id: this.id++, x: c.x, y: c.y + S.h * 0.8, vx: 0, vy: 2, hp: 2 * (this.L.hard || 1), t: 0 });
          this.emit('cuckoo', { x: c.x, y: c.y + S.h, c });
        }
      }
      if (S.fuse) {
        c.cd -= DT;
        if (c.cd <= 0) {
          c.cd = S.every * 1.2;
          this.emit('brring', { x: c.x, y: c.y + 0.6, c });
          for (const o of this.clocks)
            if (hyp(o.x - c.x, o.y - c.y) < 8) {
              if (o.st === 'sleep' && o !== c) o.t = Math.min(o.t, 0.15);
              o.quick = 4;
            }
        }
      }
      const sp1 = f.up;
      if (sp1 && Math.abs(c.x - sp1.x) < 0.3) {
        c.st = 'crouch';
        c.t = 0.32;
        c.x = sp1.x;
        return;
      }
      const g = this.L.gate;
      if (g[1] === f.i && Math.abs(c.x - g[0]) < 0.3) {
        c.st = 'gate';
        c.t = S.wind || 1.15;
        this.emit('windup', { c, x: c.x, y: c.y });
      }
    } else if (c.st === 'crouch') {
      c.t -= DT;
      c.y = this.top(c.f, c.x);
      if (c.t <= 0) {
        const u = c.f.up,
          to = this.F[u.to],
          y1 = this.top(to, u.tx),
          T = u.T || 1;
        c.hop = { x0: c.x, y0: c.y, x1: u.tx, t: 0, T, h: Math.max(2.4, (y1 - c.y) * 0.5 + 1.6), to, vx: (u.tx - c.x) / T };
        c.st = 'hop';
        c.f = null;
        const sp = (this.L.springs || []).find(s => s.f === c.lf && Math.abs(s.x - c.x) < 1.5);
        if (sp) sp.hit = this.t;
        this.emit('hop', { x: c.x, y: c.y, c });
      }
    } else if (c.st === 'hop') {
      const p = c.hop;
      p.t += DT;
      const u = p.t / p.T,
        y1 = this.top(p.to, p.x1);
      c.x = lerp(p.x0, p.x1, u);
      const base = lerp(p.y0, y1, u);
      c.y = base + 4 * p.h * u * (1 - u);
      if (u >= 1) {
        c.f = p.to;
        c.lf = c.f.i;
        c.st = 'walk';
        c.hop = null;
        c.y = y1;
        this.emit('step', { x: c.x, y: c.y });
      }
    } else if (c.st === 'fall') {
      this.tumble(c, 'walk');
    } else if (c.st === 'sleep') {
      c.t -= DT;
      if (c.f) {
        const f = c.f,
          sl = this.slope(f, c.x);
        if (S.heavy) c.vx = 0;
        else {
          c.vx += -sl * (c.roll0 ? 16 : 24) * DT;
          const fr = Math.abs(sl) < 0.1 ? 5.5 : 1.6;
          c.vx -= clamp(c.vx, -fr * DT, fr * DT);
        }
        c.x += c.vx * DT;
        c.ang -= (c.vx * DT) / S.r;
        if (c.x < f.x0 || c.x > f.x1) {
          c.f = null;
          c.vy = 0;
        } else {
          c.y = this.top(f, c.x);
          c.lf = f.i;
        }
        if (c.x < 0.2) {
          c.x = 0.2;
          c.vx = Math.abs(c.vx) * 0.4;
        }
      } else this.tumble(c, 'sleep');
      if (c.kick > 0 && Math.abs(c.vx) < 3 && c.f) c.kick = 0;
      if (c.t <= 0 && c.f && c.me) this.rouse(c);
      else if (c.t <= 0 && c.f) {
        c.st = 'walk';
        c.kick = 0;
        c.wokeT = this.t;
        c.vr = 0;
        if (S.dig) c.digT = 1.4;
        this.emit('woke', { c, x: c.x, y: c.y + S.h });
      }
    } else if (c.st === 'held') {
      c.t -= DT;
      if (c.f) c.y = this.top(c.f, c.x);
      if (c.t <= 0) c.st = c.f ? 'walk' : 'fall';
    } else if (c.st === 'gate') {
      c.y = this.top(c.f, c.x);
      c.t -= DT;
      if (c.t <= 0) {
        c.st = 'ringing';
        c.t = 0.8;
        const n = S.loud || 1;
        this.sleep -= n;
        this.stats.rung++;
        this.stir = Math.min(1.8, 0.8 + n * 0.25);
        this.stirT = this.t;
        this.emit('ring', { c, x: c.x, y: c.y + S.h * 0.6, n });
        if (this.sleep <= 0 && !this.over) {
          this.sleep = 0;
          this.over = -1;
          this.emit('lost', {});
        }
      }
    } else if (c.st === 'ringing') {
      c.y = this.top(c.f, c.x);
      c.t -= DT;
      if (c.t <= 0) c.gone = 1;
    }
  }
  tumble(c, then) {
    const py = c.y,
      px = c.x;
    c.vy -= G * 0.8 * DT;
    c.vy = Math.max(c.vy, -24);
    c.x += c.vx * DT;
    c.y += c.vy * DT;
    c.ang -= (c.vx * DT) / c.S.r;
    if (c.x < 0.3) {
      c.x = 0.3;
      c.vx = Math.abs(c.vx) * 0.5;
    }
    if (c.x > this.L.w - 0.3) {
      c.x = this.L.w - 0.3;
      c.vx = -Math.abs(c.vx) * 0.5;
    }
    const f = c.vy <= 0 ? this.cross(c.x, py, c.y, px, this.t0, null) : null;
    if (f) {
      c.y = this.top(f, c.x);
      const hit = -c.vy;
      if (hit > 11 && then === 'sleep') {
        c.vy = hit * 0.28;
        this.emit('clank', { x: c.x, y: c.y, v: hit });
      } else {
        c.f = f;
        c.lf = f.i;
        c.vy = 0;
        if (then === 'walk') {
          c.st = 'walk';
          c.vx = 0;
        }
        this.emit('clank', { x: c.x, y: c.y, v: hit });
      }
    }
    if (c.y < -4) {
      c.y = 16;
      c.x = clamp(c.x, 2, this.L.w - 2);
      c.vy = 0;
    }
  }
  // a rolling clock bowls the others over
  bump() {
    for (const a of this.clocks) {
      if (a.st !== 'sleep' || Math.abs(a.vx) < 4.5 || a.gone) continue;
      for (const b of this.clocks) {
        if (a === b || b.gone || b.under || b.st === 'ringing' || b.st === 'held') continue;
        const dx = b.x - a.x;
        if (dx * a.vx < 0 || Math.abs(dx) > a.S.r + b.S.r || Math.abs(b.y - a.y) > 1.1) continue;
        if (b.hb && this.t - b.hb < 0.3) continue;
        b.hb = this.t;
        a.hits = (a.hits || 0) + 1;
        const v = a.vx;
        this.nap(b, 2.4);
        if (!b.S.heavy) {
          b.vx = v * 0.72;
          b.vy = 3.5;
          b.f = null;
          b.y += 0.05;
          b.kick = (a.kick || 1.2) * 0.8;
        }
        a.vx *= b.S.heavy ? -0.4 : 0.72;
        this.hurtClock(b, a.kick || 1.2, 'bowl');
        this.hurtClock(a, 0.5, 'bowl');
        this.emit('crash', { x: (a.x + b.x) / 2, y: a.y + 0.6, n: a.hits });
        if (a.hits > 1) this.puff(b.x, b.y + 1, 1);
        if (a.gone) break;
      }
    }
  }
  fly() {
    const [gx, gy] = this.gateAt();
    for (const b of this.birds) {
      b.t += DT;
      const dx = gx - b.x,
        dy = gy + 2.4 - b.y,
        d = hyp(dx, dy) || 1,
        v = b.t < 0.5 ? 1 : 3.1;
      b.x += (dx / d) * v * DT;
      b.y += (dy / d) * v * DT + Math.cos(b.t * 5 + b.id) * 1.5 * DT + (b.t < 0.5 ? 3 * DT : 0);
      b.face = sgn(dx);
      if (d < 0.7) {
        b.gone = 1;
        this.sleep -= 1;
        this.stats.rung++;
        this.stir = 0.7;
        this.stirT = this.t;
        this.emit('ring', { x: b.x, y: b.y, n: 1, bird: 1 });
        if (this.sleep <= 0 && !this.over) {
          this.sleep = 0;
          this.over = -1;
          this.emit('lost', {});
        }
      }
    }
  }
  // ---- towers ----
  price(k) {
    return Math.round(TOWER[k].cost * (1 - 0.1 * (this.perk.cheap || 0)));
  }
  build(k, slot = this.h.near) {
    if (!slot || slot.tower || !this.can.has(k)) return 0;
    const c = this.price(k);
    if (this.z < c) return 0;
    this.z -= c;
    const f = this.F[slot.f],
      w = {
        id: this.id++,
        k,
        slot,
        x: slot.x,
        y: this.top(f, slot.x),
        f,
        lv: 1,
        br: 0,
        cd: 0.6,
        s: TOWER[k].lv[0],
        spent: c,
        born: this.t,
        aim: 0,
        kits: 0,
        face: -f.dir,
      };
    slot.tower = w;
    this.towers.push(w);
    this.stats.built++;
    this.emit('build', { w, x: w.x, y: w.y });
    return w;
  }
  next(w) {
    const T = TOWER[w.k];
    return w.lv === 1 ? [T.lv[1]] : w.lv === 2 ? [T.lv[2], T.lv[3]] : [];
  }
  upgrade(w, b = 0) {
    const n = this.next(w)[b];
    if (!n) return 0;
    const c = Math.round(n.cost * (1 - 0.1 * (this.perk.cheap || 0)));
    if (this.z < c) return 0;
    this.z -= c;
    w.spent += c;
    w.lv++;
    if (w.lv === 3) w.br = b + 1;
    w.s = n;
    w.up = this.t;
    this.emit('upgrade', { w, x: w.x, y: w.y });
    return 1;
  }
  unpick(w) {
    const b = Math.round(w.spent * 0.7);
    w.slot.tower = null;
    w.dead = 1;
    this.towers = this.towers.filter(v => v !== w);
    this.puff(w.x, w.y + 1, b, {});
    this.emit('unpick', { w, x: w.x, y: w.y });
  }
  pet(w) {
    if (w.k !== 'cat' || (w.petT && this.t - w.petT < 12)) return 0;
    w.petT = this.t;
    w.purr = this.t + 8;
    this.emit('pet', { w, x: w.x, y: w.y });
    return 1;
  }
  speed(w) {
    let k = 1;
    for (const l of this.towers) if (l.k === 'lamp' && l !== w && hyp(l.x - w.x, l.y - w.y) < l.s.glow) k = Math.max(k, 1 + l.s.warm);
    if (w.purr > this.t) k *= 2;
    return k * (1 + (w.k === 'pillow' ? 0.2 * (this.perk.feather || 0) : 0));
  }
  target(w, r, o = {}) {
    let b = null,
      bs = -1e9;
    const wy = w.y + 1.2;
    for (const c of this.clocks) {
      if (c.gone || c.under || c.st === 'ringing' || c.st === 'dead') continue;
      if (o.awake && (c.st === 'sleep' || c.S.boss)) continue;
      if (this.L.walk && (!c.me || c.st === 'sleep' || c.st === 'gate')) continue;
      if (o.skip && o.skip.has(c.id)) continue;
      const d = hyp(c.x - w.x, c.y + c.S.h * 0.5 - wy);
      if (d > r) continue;
      const s = (o.strong ? c.hp * 100 : 0) + this.far(c) - (c.st === 'sleep' ? 500 : 0) - (o.fresh && c.slow < 1 ? 4000 : 0);
      if (s > bs) ((bs = s), (b = c));
    }
    if (o.birds)
      for (const c of this.birds) {
        if (c.gone) continue;
        const d = hyp(c.x - w.x, c.y - wy);
        if (d < r + 1 && 5e5 > bs) ((bs = 5e5), (b = c));
      }
    return b;
  }
  tower(w) {
    w.y = this.top(w.f, w.x);
    if (w.off && w.off <= this.t) {
      w.off = 0;
      w.cd = Math.max(w.cd, 0.8);
      this.emit('back', { w, x: w.x, y: w.y });
    }
    if (this.over > 0 || w.off > this.t || this.quiet) return;
    const s = w.s,
      k = this.speed(w);
    w.cd -= DT * k;
    if (w.k === 'lamp') return;
    if (w.k === 'book') {
      for (const c of this.clocks) if (!c.gone && !c.under && hyp(c.x - w.x, c.y + 0.6 - w.y - 1) < s.r) this.hurtClock(c, s.dps * DT * k, w);
      if (w.cd <= 0) {
        w.cd = s.cd;
        let n = 0;
        for (const c of this.clocks)
          if (!c.gone && !c.under && c.st === 'walk' && hyp(c.x - w.x, c.y + 0.6 - w.y - 1) < s.r && this.R() < s.yawn) {
            this.nap(c, 2.2);
            n++;
          }
        w.shotT = this.t;
        this.emit('read', { w, x: w.x, y: w.y + 1.6, n });
      }
      return;
    }
    if (w.cd > 0) return;
    if (w.k === 'sheep') {
      if (!(this.on || this.L.walk) || !this.clocks.length) return;
      w.cd = s.cd;
      w.n = w.n || 0;
      for (let i = 0; i < s.n; i++) {
        w.n++;
        const big = s.ram || (w.n % 5 === 0 && w.lv > 1);
        this.sheep.push({
          id: this.id++,
          x: w.x,
          y: w.y + 0.2,
          vx: 0,
          vy: 9,
          f: null,
          d: -w.f.dir,
          bumps: s.bumps,
          dmg: s.dmg,
          knock: s.knock,
          big,
          go: 0,
          wait: i * 0.45,
          w,
          run: 0,
          t: 0,
          count: w.n,
        });
      }
      w.shotT = this.t;
      this.emit('sheep', { w, x: w.x, y: w.y + 1.4, n: w.n });
      return;
    }
    if (w.k === 'cat') {
      const used = new Set();
      let n = 0;
      for (let i = 0; i < s.n; i++) {
        const c = this.target(w, s.r, { strong: 1, birds: 1, awake: 1, skip: used });
        if (!c) break;
        used.add(c.id);
        n++;
        if (!c.S) {
          c.gone = 1;
          this.puff(c.x, c.y, 1);
          this.emit('catch', { w, x: c.x, y: c.y });
          w.leap = { x: c.x, y: c.y, t: this.t, T: 0.8 };
        } else {
          c.st = 'held';
          c.t = s.hold;
          if (!c.f) c.f = this.under(c.x, c.y + 0.5);
          c.vx = 0;
          w.sit = { c, t: this.t, T: s.hold };
          this.emit('pounce', { w, c, x: c.x, y: c.y + c.S.h });
          c.bleed = { d: s.dmg / s.hold, t: s.hold };
          if (s.splash)
            for (const o of this.clocks)
              if (o !== c && hyp(o.x - c.x, o.y - c.y) < s.splash) {
                this.nap(o, 2);
                this.hurtClock(o, s.dmg * 0.3, w);
              }
        }
      }
      if (n) {
        w.cd = s.cd + (s.hold || 0);
        w.shotT = this.t;
      } else w.cd = 0.15;
      return;
    }
    // pillow, yarn: throw
    const used = new Set();
    let n = 0;
    for (let i = 0; i < s.n; i++) {
      const c = this.target(w, s.r, { birds: w.k === 'pillow', skip: used, fresh: w.k === 'yarn' }) || (i ? null : null);
      if (!c) break;
      used.add(c.id);
      n++;
      const h = c.S ? c.S.h * 0.5 : 0,
        sx = w.x,
        sy = w.y + s.roof + 0.3,
        d = hyp(c.x - sx, c.y + h - sy),
        T = clamp(d / s.v, 0.22, 0.9);
      this.shots.push({
        id: this.id++,
        k: w.k,
        w,
        c,
        x0: sx,
        y0: sy,
        x: sx,
        y: sy,
        t: 0,
        T,
        arc: 0.5 + d * 0.1,
        dmg: s.dmg,
        knock: s.knock || 0,
        splash: s.splash || 0,
        big: s.big,
        slow: s.slow,
        st: s.st,
        root: s.root,
        web: s.web,
        tx: c.x,
        ty: c.y + h,
        spin: this.R() * 6,
      });
      w.face = sgn(c.x - w.x);
    }
    if (n) {
      w.cd = s.cd;
      w.shotT = this.t;
      this.emit('throw', { w, x: w.x, y: w.y + s.roof });
    } else w.cd = 0.08;
  }
  shoot() {
    for (const c of this.clocks)
      if (c.bleed) {
        c.bleed.t -= DT;
        this.hurtClock(c, c.bleed.d * DT, 'cat');
        if (c.bleed.t <= 0 || c.st !== 'held') c.bleed = null;
      }
    for (const s of this.shots) {
      s.t += DT;
      const c = s.c;
      if (c && !c.gone && c.st !== 'dead') {
        s.tx = c.x;
        s.ty = c.y + (c.S ? c.S.h * 0.5 : 0);
      }
      const u = Math.min(1, s.t / s.T);
      s.x = lerp(s.x0, s.tx, u);
      s.y = lerp(s.y0, s.ty, u) + 4 * s.arc * u * (1 - u);
      if (u >= 1) {
        s.gone = 1;
        const hit = [];
        if (s.splash) {
          for (const o of this.clocks) if (!o.gone && !o.under && hyp(o.x - s.x, o.y + o.S.h * 0.5 - s.y) < s.splash + o.S.r * 0.5) hit.push(o);
        } else if (c && !c.gone && c.S && !c.under) hit.push(c);
        if (c && !c.S && !c.gone) {
          c.hp -= s.dmg;
          if (c.hp <= 0) {
            c.gone = 1;
            this.puff(c.x, c.y, 1);
            this.emit('birdout', { x: c.x, y: c.y });
          }
        }
        for (const o of hit) {
          if (s.slow) {
            o.slow = Math.min(o.slow, s.slow);
            o.slowT = s.st;
            if (s.root && !o.S.heavy && o.st === 'walk') {
              o.st = 'held';
              o.t = s.root;
            }
          }
          if (s.knock && !o.S.heavy && o.f && o.st === 'walk') {
            o.x = clamp(o.x - o.dir * s.knock * 0.35, o.f.x0 + 0.1, o.f.x1 - 0.1);
            o.kn = this.t;
          }
          this.hurtClock(o, s.dmg, s.w);
        }
        if (s.web) {
          const f = this.under(s.x, s.y + 1);
          if (f) this.webs.push({ x: s.x, f, r: s.web, t: this.t + 5, slow: s.slow });
        }
        this.emit('hit', { x: s.x, y: s.y, s });
      }
    }
    this.shots = this.shots.filter(s => !s.gone);
    for (const w of this.webs)
      for (const c of this.clocks)
        if (c.f === w.f && Math.abs(c.x - w.x) < w.r) {
          c.slow = Math.min(c.slow, w.slow);
          c.slowT = Math.max(c.slowT, 0.3);
        }
  }
  flock() {
    for (const s of this.sheep) {
      s.t += DT;
      if (s.wait > 0) {
        s.wait -= DT;
        s.y = s.w.y + 0.2;
        continue;
      }
      if (!s.f) {
        const py = s.y;
        s.vy -= 38 * DT;
        s.x += (s.go ? s.d * 3 : s.d * 4.4) * DT;
        s.y += s.vy * DT;
        const f = s.vy < 0 ? this.cross(s.x, py, s.y, s.x, this.t0, null) : null;
        if (f) {
          s.f = f;
          s.y = this.top(f, s.x);
          s.d = -f.dir;
          s.go = 1;
        }
        if (s.y < -3) s.gone = 1;
        continue;
      }
      const f = s.f;
      s.x += s.d * 5.6 * DT;
      s.run += 5.6 * DT;
      if (s.x < f.x0 || s.x > f.x1) {
        s.f = null;
        s.vy = 4;
        continue;
      }
      s.y = this.top(f, s.x);
      if (s.x < 0.3 || s.run > (s.big ? 42 : 30) || s.x > this.L.w - 0.3) {
        s.gone = 1;
        this.emit('poof', { x: s.x, y: s.y + 0.5 });
        continue;
      }
      for (const c of this.clocks) {
        if (c.gone || c.under || c.st === 'ringing' || c.st === 'hop' || (c.sh && c.sh === s.id)) continue;
        if (Math.abs(c.x - s.x) < c.S.r + 0.55 && Math.abs(c.y - s.y) < 1.3) {
          c.sh = s.id;
          s.bumps--;
          const heavy = c.S.heavy;
          this.nap(c, 1.3);
          if (!heavy) {
            c.vx = s.d * s.knock * 3;
            c.vy = 4;
            c.f = null;
            c.y += 0.05;
          }
          this.hurtClock(c, s.dmg * (s.big ? 2 : 1), s.w);
          this.emit('baa', { x: c.x, y: c.y + 0.8 });
          if (s.bumps <= 0) {
            s.gone = 1;
            this.emit('poof', { x: s.x, y: s.y + 0.5 });
            break;
          }
        }
      }
    }
    this.sheep = this.sheep.filter(s => !s.gone);
  }
  // ---- going back to the start of a minute ----
  snap() {
    return {
      tucks: this.tucks || 0,
      flow: this.flow,
      z: Math.round(this.z),
      sleep: this.sleep,
      wave: this.wave,
      towers: this.towers.map(w => ({ k: w.k, i: w.slot.i, lv: w.lv, br: w.br, spent: w.spent })),
      stats: { ...this.stats },
    };
  }
  put(q) {
    const sl = this.slots[q.i];
    if (!sl || sl.tower) return null;
    const T = TOWER[q.k],
      f = this.F[sl.f],
      w = {
        id: this.id++,
        k: q.k,
        slot: sl,
        x: sl.x,
        y: this.top(f, sl.x),
        f,
        lv: q.lv,
        br: q.br || 0,
        cd: 0.6,
        s: T.lv[q.lv < 3 ? q.lv - 1 : 1 + q.br],
        spent: q.spent || T.cost,
        born: -9,
        aim: 0,
        face: -f.dir,
      };
    sl.tower = w;
    this.towers.push(w);
    return w;
  }
  back(p) {
    this.tucks = p.tucks || 0;
    this.flow = p.flow || 1;
    this.rung0 = (p.stats && p.stats.rung) || 0;
    this.z = p.z;
    this.sleep = p.sleep;
    this.wave = p.wave;
    Object.assign(this.stats, p.stats);
    for (const q of p.towers) this.put(q);
    return this;
  }
  // ---- the last level: Eight walks, and everything you built is still switched on ----
  eight(x = 2) {
    const S = { r: 0.42, h: 1.12, hp: 5, v: 1.85, z: 0, nap: 0 },
      f = this.F[0],
      c = {
        id: this.id++,
        k: 'eight',
        S,
        me: 1,
        x,
        y: this.top(f, x),
        vx: 0,
        vy: 0,
        f,
        lf: 0,
        st: 'walk',
        t: 0,
        hp: 5,
        max: 5,
        slow: 1,
        slowT: 0,
        ang: 0,
        gait: 0,
        hit: 0,
        dir: 1,
        lives: 1,
        cd: 0,
        under: 0,
      };
    this.clocks.push(c);
    return (this.e8 = c);
  }
  drowse(c, d) {
    if (c.st === 'sleep' || c.st === 'gate' || c.st === 'hop') return;
    c.hp -= d * 0.62 * (c.grit || 1);
    if (d > 0.25) c.hit = this.t;
    if (c.hp <= 0) {
      c.hp = 0;
      c.grit = Math.max(0.42, (c.grit || 1) * 0.88);
      if (c.st === 'held') c.st = 'walk';
      c.doze = 1;
      this.nap(c, 25);
      c.doze = 0;
      c.vx = -c.dir * 2.2;
      this.emit('nodoff', { x: c.x, y: c.y + 1 });
    }
  }
  rouse(c) {
    c.st = c.f ? 'walk' : 'fall';
    c.hp = c.max;
    c.t = 0;
    c.ang = 0;
    c.kick = 0;
    c.wokeT = this.t;
    this.emit('rouse', { x: c.x, y: c.y + 1 });
  }
  // tuck him in: a stitch back in his eyelid, dearer every time
  tuckCost() {
    return 50 + 30 * (this.tucks || 0);
  }
  tuck() {
    const c = this.tuckCost();
    if (this.sleep >= this.sleepMax || this.z < c) return 0;
    this.z -= c;
    this.tucks = (this.tucks || 0) + 1;
    this.sleep = Math.min(this.sleepMax, this.sleep + 1);
    const [x, y] = this.gateAt();
    this.emit('tuck', { x: x + 1, y: y + 1 });
    return 1;
  }
  hush(w) {
    if (!w || w.off > this.t) return 0;
    w.off = this.t + 15;
    this.emit('hush', { w, x: w.x, y: w.y });
    return 1;
  }
}
