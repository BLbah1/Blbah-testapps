// Turns the state of the game into a picture.
import { breath, phase, HERO } from './sim.js';
const { sin, cos, abs, max, min, PI, hypot, exp, floor } = Math,
  lerp = (a, b, t) => a + (b - a) * t,
  cl = (v, a, b) => (v < a ? a : v > b ? b : v),
  R = Math.random,
  sg = v => (v < 0 ? -1 : 1),
  ease = t => t * t * (3 - 2 * t);
export const WARM = [1, 0.66, 0.3],
  COOL = [0.55, 0.7, 1],
  CREAM = [1, 0.93, 0.76],
  RED = [1, 0.22, 0.12];
const BODY = {
  twin: { up: 0.92, z: 0.62, boot: 'boot', sp: 0.25, st: 0.24 },
  beep: { up: 0.6, z: 0.4, boot: 'boot2', sp: 0.18, st: 0.17 },
  pocket: { up: 0.6, z: 0.6 },
  cuckoo: { up: 0.86, z: 0.62, boot: 'boot3', sp: 0.27, st: 0.2 },
  wrist: { up: 0.7, z: 0.5 },
  egg: { up: 0.8, z: 0.56, boot: 'boot', sp: 0.2, st: 0.2 },
  sand: { up: 0.96, z: 0.5, boot: 'boot3', sp: 0.2, st: 0.18, lie: 1 },
  grand: { up: 0.16, z: 0.16, boot: 'boot3', sp: 0.5, st: 0.3, s: 1.3, base: 1 },
};
export class View {
  constructor(g) {
    this.g = g;
    this.fx = [];
    this.dents = [];
    this.cam = { x: 10, y: 9, w: 32, h: 18, sh: 0, z: 1, k: 1 };
    this.tail = Array.from({ length: 15 }, () => ({ x: 0, y: 0, px: 0, py: 0 }));
    this.p = {};
    this.blink = 2;
    this.idle = 0;
    this.t = 0;
    this.sw = 0;
    this.swv = 0;
    this.calm = false;
    this.eight = null;
    this.actors = {};
    this.sink = 0;
    this.lamp = 1;
  }
  // ---- camera ----
  frame(W, H, s, dt, o = {}) {
    const c = this.cam,
      asp = W / H,
      wide = asp > 1.05,
      L = s.L;
    let vh, vw;
    if (wide) {
      vh = o.vh || Math.max(15.5, Math.min(18.6, 33 / asp));
      vw = vh * asp;
      if (vw > L.w + 2) {
        vw = L.w + 2;
        vh = vw / asp;
      }
    } else {
      vw = o.vw || cl(17 * (W / 420), 14.5, 26);
      vh = vw / asp;
    }
    c.low = wide ? 0 : o.low || 0.34;
    c.tw = vw;
    c.th = vh;
    const h = s.h;
    const look = h.face * 1.8 + h.vx * 0.16;
    let tx = h.x + look,
      ty = h.y + 2.6;
    if (o.at) {
      tx = o.at[0];
      ty = o.at[1];
      const z = o.at[2] || 1;
      vw *= z;
      vh *= z;
    }
    const seen = vh * (1 - c.low);
    if (c.snap) {
      c.w = vw;
      c.h = vh;
      c.lx = tx;
      c.x = tx;
      c.y = ty;
    }
    const k = 1 - exp(-dt * (o.at ? 3.2 : 3.4));
    c.w = lerp(c.w, vw, k);
    c.h = c.w / asp;
    c.lx = c.lx == null ? tx : lerp(c.lx, tx, 1 - exp(-dt * (o.at ? 3.2 : 4.2)));
    const hw = c.w / 2,
      vis = c.h * (1 - c.low);
    let x = cl(c.lx, hw - 1, L.w + 1 - hw);
    if (hw * 2 > L.w + 2) x = L.w / 2;
    let bot = o.at
      ? ty - vis * 0.5
      : L.h <= vis
        ? wide
          ? 0
          : /face|ear|eight/.test(L.id)
            ? L.h - vis - 0.3
            : (L.h - vis) * 0.2
        : cl(ty - vis * 0.5, 0, L.h - vis);
    if (o.at) bot = cl(bot, 0, max(0, L.h - vis));
    if (wide && !o.at) bot = max(0, bot);
    c.x = x;
    c.b = c.b == null || c.snap ? bot : lerp(c.b, bot, 1 - exp(-dt * 3.6));
    c.y = c.b - c.h * c.low + c.h / 2;
    c.snap = 0;
    c.sh = max(0, c.sh - dt * 1.7);
  }
  shake(a) {
    if (!this.calm) this.cam.sh = min(1, max(this.cam.sh, a));
  }
  view(f = 1, fy = f, ox = 0, oy = 0) {
    const c = this.cam,
      s = c.sh * c.sh * 0.5,
      t = this.t;
    return [(c.x - ox) * f + ox + sin(t * 61) * s, (c.y - oy) * fy + oy + sin(t * 47 + 1) * s, 2 / c.w, 2 / c.h];
  }
  dent(x, y, a, r = 1.1, o = {}) {
    this.dents.unshift({ x, y, a, r, t: 0, w: o.w || 13, k: o.k || 5.2 });
    if (this.dents.length > 9) this.dents.pop();
  }
  // ---- little things that fly about ----
  add(o) {
    if (this.fx.length > 420) this.fx.shift();
    this.fx.push({ t: 0, T: 1, vx: 0, vy: 0, g: 0, r: 0, vr: 0, s: 1, a: 1, dr: 0, ...o });
  }
  burst(x, y, n, f) {
    for (let i = 0; i < n; i++) this.add(f(i, R()));
  }
  feathers(x, y, n = 6, s = 1) {
    this.burst(x, y, n, () => ({
      k: 'feather',
      x: x + (R() - 0.5) * 0.6,
      y: y + (R() - 0.5) * 0.5,
      vx: (R() - 0.5) * 7,
      vy: 1.5 + R() * 4,
      g: 3.2,
      dr: 2.6,
      r: R() * 6,
      vr: (R() - 0.5) * 5,
      s: (0.55 + R() * 0.5) * s,
      T: 1.1 + R() * 0.9,
      sway: 1,
    }));
  }
  parts(x, y, n = 8) {
    const K = ['gear', 'gear2', 'spiral', 'screw', 'gear2'];
    this.burst(x, y, n, i => ({
      k: K[i % 5],
      x,
      y,
      vx: (R() - 0.5) * 13,
      vy: 5 + R() * 9,
      g: 32,
      r: R() * 6,
      vr: (R() - 0.5) * 22,
      s: 0.8 + R() * 0.5,
      T: 0.9 + R() * 0.6,
      bounce: 1,
    }));
  }
  puff(x, y, n = 6, s = 1, c) {
    this.burst(x, y, n, i => {
      const a = (i / n) * PI * 2 + R();
      return {
        k: 'cotton',
        x: x + cos(a) * 0.2,
        y: y + sin(a) * 0.15,
        vx: cos(a) * (2 + R() * 2.5) * s,
        vy: sin(a) * (1.4 + R() * 1.6) * s + 1,
        dr: 3.4,
        r: R() * 6,
        vr: (R() - 0.5) * 3,
        s: (0.45 + R() * 0.4) * s,
        grow: 0.5,
        T: 0.5 + R() * 0.35,
        tint: c,
      };
    });
  }
  sparks(x, y, n = 6, c = CREAM, v = 9) {
    this.burst(x, y, n, () => {
      const a = R() * 6.28,
        q = v * (0.4 + R() * 0.7);
      return { glow: 0.16, c, x, y, vx: cos(a) * q, vy: sin(a) * q, dr: 4, g: 6, T: 0.3 + R() * 0.3 };
    });
  }
  word(g, x, y, h = 0.9, c = CREAM, o = {}) {
    this.add({ gl: g, x, y, h, c, vy: 2.4, dr: 2, T: 0.95, ...o });
  }
  tickFx(dt, s) {
    for (const p of this.fx) {
      p.t += dt;
      p.vy -= p.g * dt;
      if (p.dr) {
        const k = exp(-p.dr * dt);
        p.vx *= k;
        p.vy *= k;
      }
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      if (p.sway) p.x += sin(p.t * 5 + p.r) * dt * 0.9;
      p.r += p.vr * dt;
      if (p.bounce && s && p.vy < 0) {
        const f = s.under(p.x, p.y + 0.4);
        if (f && p.y < s.top(f, p.x) + 0.12) {
          p.y = s.top(f, p.x) + 0.12;
          p.vy *= -0.42;
          p.vx *= 0.6;
          p.vr *= 0.5;
        }
      }
    }
    this.fx = this.fx.filter(p => p.t < p.T);
    for (const d of this.dents) d.t += dt;
    this.dents = this.dents.filter(d => d.t < 1.1);
  }
  drawFx() {
    const g = this.g;
    for (const p of this.fx) {
      const u = p.t / p.T,
        a = p.a * (u > 0.6 ? 1 - (u - 0.6) / 0.4 : 1);
      if (p.glow) g.glow(p.x, p.y, p.glow * (1 - u * 0.5) * 2, p.c, a);
      else if (p.ring)
        g.ring(
          p.x,
          p.y,
          lerp(p.r0 || 0.2, p.ring, 1 - (1 - u) ** 2.2),
          p.w || 0.3,
          p.c || CREAM,
          (1 - u) * p.a,
          p.solid || 0,
          p.ry && lerp(p.r0 || 0.2, p.ring, 1 - (1 - u) ** 2.2) * p.ry,
        );
      else if (p.gl) {
        const pop = u < 0.15 ? 0.5 + (u / 0.15) * 0.65 : u < 0.25 ? 1.15 - (u - 0.15) * 1.5 : 1;
        g.glyph(p.gl, p.x + 0.03, p.y - 0.05, p.h * pop, [0.02, 0.01, 0.05], a * 0.55, p.r);
        g.glyph(p.gl, p.x, p.y, p.h * pop, p.c, a, p.r);
      } else g.spr(p.k, p.x, p.y, { r: p.r, s: p.s * (1 + (p.grow || 0) * u), a, tint: p.tint, flip: p.flip });
    }
  }
  // ---- the ground under everything ----
  setLevel(s) {
    const g = this.g,
      B = s.L.breath;
    g.lvl.g = B.g || [];
    g.lvl.w = s.L.w;
    g.lvl.b = [breath(s.t + s.breathT), B.a || 0, s.t - s.stirT < 1.6 ? s.t - s.stirT : 0, s.stir];
    g.dents = this.dents.map(d => [d.x, d.y, d.a * exp(-d.k * d.t) * cos(d.w * d.t), d.r]).filter(d => abs(d[2]) > 0.004);
    if (this.sink > 0.004) g.dents.unshift([this.sx, this.sy, this.sink, 0.95]);
    g.lumps = [];
    for (const c of s.clocks) if (c.under) g.lumps.push([c.x, c.y + 0.15, 0.82 + sin(c.gait * 2) * 0.06, 0.72]);
  }
  // ---- the things ----
  beat(k, id) {
    return floor(this.t * (k === 'beep' ? 4 : k === 'grand' ? 1 : 2) + (id % 2) * 0.02) % 2 ? 'tick' : 'tock';
  }
  clock(s, c) {
    if (c.S.boss) return this.town(s, c);
    if (c.me) return this.eighth(s, c);
    const g = this.g,
      B = BODY[c.k],
      S = c.S,
      d = c.dir * (c.st === 'sleep' ? 1 : 1),
      fl = c.dir < 0;
    if (c.under) return;
    const t = this.t,
      hit = max(0, 1 - (s.t - c.hit) / 0.12),
      lit = 1;
    let face = this.beat(c.k, c.id),
      y = c.y + B.up,
      r = 0,
      sx = 1,
      sy = 1,
      x = c.x;
    const sq = c.sq ? max(0, 1 - (s.t - c.sq) / 0.22) : 0;
    const f = c.f;
    if (f && c.st !== 'hop') g.shade(c.x, c.y + 0.02, S.r * 1.15, 0.16, 0.42);
    const kn = c.kn ? max(0, 1 - (s.t - c.kn) / 0.25) : 0;
    if (c.st === 'sleep') {
      const slow = min(1, abs(c.vx) / 3);
      r = B.lie ? (PI / 2) * sg(c.dir) + c.ang : B.base ? 0 : c.ang;
      y = c.y + (B.lie ? 0.5 : B.z) - sq * 0.12;
      if (B.base) y = c.y + 0.03;
      const wake = c.t < 0.55 ? sin(t * 60) * 0.05 * (1 - c.t / 0.55) : 0;
      if (B.base) r = sin(t * 1.4) * 0.02;
      r += wake;
      sy = 1 - sq * 0.3;
      sx = 1 + sq * 0.2;
      if (!slow && !B.base) {
        const breathe = sin(t * 2.6 + c.id) * 0.025;
        sy += breathe;
      }
      g.spr(c.k + '_sleep', x, y, { r, sx, sy, flash: hit * 0.45, flip: fl, lit });
    } else {
      let bob = 0,
        legs = 1;
      const ga = c.gait * 1.35;
      if (c.st === 'walk') {
        bob = abs(sin(ga)) * 0.09;
        r = sin(ga) * 0.075 * (S.heavy ? 0.35 : 1) - (c.quick > 0 ? 0.14 * c.dir : 0);
      }
      if (c.st === 'crouch') {
        const u = 1 - c.t / 0.32;
        sy = 1 - 0.32 * ease(u);
        sx = 1 + 0.2 * ease(u);
      }
      if (c.st === 'hop') {
        const p = c.hop,
          u = p.t / p.T,
          v = 1 - 2 * u;
        sy = 1 + abs(v) * 0.13;
        sx = 1 - abs(v) * 0.08;
        r = -c.dir * v * -0.18;
        face = u < 0.5 ? 'shock' : 'tick';
      }
      if (c.st === 'fall') {
        face = 'shock';
        r = sin(t * 18) * 0.15;
      }
      if (c.st === 'held') {
        face = 'shock';
        sy = 0.86;
        sx = 1.08;
        legs = 0.6;
        r = sin(t * 22) * 0.04;
      }
      if (c.st === 'gate') {
        const u = 1 - c.t / (S.wind || 1.15);
        face = 'shock';
        const a = 0.03 + u * 0.07;
        x += sin(t * 70) * a;
        sy = 1 + u * 0.16;
        sx = 1 + u * 0.12;
        bob = u * 0.1;
      }
      if (c.st === 'ringing') {
        face = 'ring';
        x += sin(t * 90) * 0.1;
        r = sin(t * 80) * 0.12;
        sy = sx = 1.14;
        bob = abs(sin(t * 24)) * 0.3;
      }
      if (kn) r -= c.dir * kn * 0.3;
      sy *= 1 - sq * 0.35;
      sx *= 1 + sq * 0.22;
      if (c.k === 'pocket' && c.st === 'walk') {
        g.spr('pocket_' + face, x, c.y + 0.62, { r: c.ang, flash: hit * 0.45 });
      } else {
        if (B.boot && !(c.st === 'hop'))
          for (const q of [1, -1]) {
            const ph = ga + (q > 0 ? 0 : PI),
              w = c.st === 'walk' ? 1 : 0;
            g.spr(B.boot, x + (q * B.sp + cos(ph) * B.st * w) * c.dir, c.y + max(0, sin(ph)) * 0.15 * w + (c.st === 'ringing' ? bob : 0), {
              flip: fl,
              r: w * sin(ph) * 0.35 * c.dir,
              s: B.s || 1,
            });
          }
        else if (B.boot)
          for (const q of [1, -1])
            g.spr(B.boot, x + q * B.sp * 0.8 * c.dir, y - B.up + 0.05 - (q > 0 ? 0.02 : 0.1), { flip: fl, r: -0.5 * c.dir, s: B.s || 1 });
        const nm = c.k === 'cuckoo' && c.open && s.t - c.open < 0.5 ? 'cuckoo_open' : c.k + '_' + face;
        if (c.k === 'grand') {
          const a = sin(t * PI * 1) * 0.26;
          g.spr(nm, x, c.y + 0.14 + bob * 0.6, { r, sx, sy, flash: hit * 0.38, flip: fl });
          g.spr('pend', x + c.dir * 0.03 - sin(r) * 2, c.y + 0.14 + bob * 0.6 + 1.98, { r: a, s: 0.86, flash: hit * 0.38 });
        } else g.spr(nm, x, c.y + (B.up + bob) * lerp(1, sy, 0.6), { r, sx, sy, flash: hit * 0.45, flip: fl });
      }
    }
    if (c.slow < 1 && c.st !== 'dead')
      g.spr(c.id % 2 ? 'tang' : 'tang2', x, c.y + S.h * 0.48, {
        s: S.r * 1.25,
        sy: 1.0,
        r: sin(c.id) * 0.4 + (c.st === 'sleep' ? c.ang : r),
        a: min(1, c.slowT * 3),
      });
    if (c.hp < c.max - 0.05 && c.st !== 'ringing') {
      const w = S.r * 1.7,
        y1 = c.y + S.h + 0.38 + (S.heavy ? 0.3 : 0),
        k = cl(c.hp / c.max, 0, 1);
      g.bar(c.x, y1, w + 0.1, 0.2, [0.02, 0.012, 0.04], 0.75);
      if (k > 0.02) g.bar(c.x - (w * (1 - k)) / 2, y1, w * k, 0.11, k > 0.5 ? [1, 0.72, 0.25] : [1, 0.34, 0.16], 1);
    }
    if (c.st === 'sleep' && c.f && R() < 0.012)
      this.add({ gl: 'z', x: c.x + 0.3, y: c.y + S.h * 0.8, h: 0.42, c: [0.75, 0.88, 1], vx: 0.5, vy: 0.9, r: -0.1, vr: 0.2, T: 1.3, a: 0.85 });
  }
  tower(s, w) {
    const g = this.g,
      t = this.t,
      age = s.t - w.born,
      pop = age < 0.35 ? 1 + sin((age / 0.35) * PI) * 0.22 - (1 - age / 0.35) * 0.5 : 1,
      up = w.up ? max(0, 1 - (s.t - w.up) / 0.4) : 0,
      sq = w.squash ? s.t - w.squash : 9,
      sy0 = sq < 0.5 ? 1 - 0.34 * exp(-sq * 9) * cos(sq * 26) : 1,
      k = pop * (1 + up * 0.16),
      y = w.y + 0.12,
      x = w.x,
      st = w.shotT ? s.t - w.shotT : 9,
      v = w.lv < 3 ? w.lv : 2 + w.br;
    const off = w.off > s.t;
    g.shade(x, y, 1.25, 0.2, 0.38);
    if (w.k === 'pillow') {
      const f = w.face || 1,
        sw = st < 0.16 ? lerp(1.0, -1.05, ease(st / 0.16)) : lerp(-1.05, 1.0, ease(cl((st - 0.16) / 0.5, 0, 1)));
      if (v < 4 || 1) {
        const px = x - f * 0.15,
          py = y + 1.0 + 0.1 * v,
          a = sw * f;
        g.spr('spoon', px, py, { r: a, s: k * (v === 4 ? 1.35 : 1) });
        if (st > 0.55 && !off) {
          const L_ = 1.0 * k * (v === 4 ? 1.35 : 1);
          g.spr(v === 4 ? 'psB' : 'ps' + (w.id % 3), px - sin(a) * L_ + 0, py + cos(a) * L_ + 0.1, { r: a, s: (v === 4 ? 0.62 : 0.78) * k });
        }
      }
      g.spr('pil' + v, x, y, { s: k, sy: sy0, sx: 2 - sy0 > 1 ? 1 + (1 - sy0) * 0.4 : 1 });
    }
    if (w.k === 'yarn') {
      const j = st < 0.3 ? sin(st * 40) * 0.3 * (1 - st / 0.3) : sin(t * 1.3 + w.id) * 0.04;
      g.spr('need1', x + 0.25, y + 0.75, { r: 0.5 + j, s: k });
      g.spr('need2', x - 0.2, y + 0.75, { r: -0.42 - j, s: k });
      g.spr('yar' + min(3, v), x, y, { s: k * (v > 2 ? 1.05 : 1), sy: sy0 });
    }
    if (w.k === 'sheep') {
      const rdy = cl(1 - w.cd / 1.2, 0, 1);
      if (s.on || rdy) g.spr(v === 4 ? 'rm0' : 'sh0', x + 0.1, y + 0.12 + abs(sin(t * 5)) * 0.06 * rdy, { s: 0.86 * k, flip: w.f.dir > 0 });
      g.spr('pen' + min(3, v), x, y, { s: k, sy: sy0 });
      const n = String(w.n || 0);
      g.glyph(n.length > 1 ? null : 'd' + n, x - 1.12 * k, y + 1.73 * k, 0.42 * k, [1, 0.95, 0.82]);
      if (n.length > 1)
        [...n].slice(-2).forEach((q, i) => g.glyph('d' + q, x - 1.12 * k + (i - 0.5) * 0.27, y + 1.73 * k, 0.38 * k, [1, 0.95, 0.82]));
    }
    if (w.k === 'cat') this.cat(s, w, x, y, k, v, off);
    if (w.k === 'book') {
      const rd = st < 1;
      if (off) g.spr('bo_shut', x, y, { s: k });
      else {
        g.spr('bo' + min(3, v) + (rd && floor(t * 7) % 2 ? 'r' : ''), x, y, { s: k, sy: sy0, r: sin(t * 0.9) * 0.015 });
        if (rd && R() < 0.09)
          this.word(['blah', 'and', 'thus', 'also'][floor(R() * 4)], x + (R() - 0.5) * 1.6, y + 1.7, 0.34, [0.9, 0.86, 0.75], {
            vx: (R() - 0.5) * 2.4,
            vy: 1.6,
            T: 1.2,
            a: 0.85,
          });
      }
    }
    if (w.k === 'lamp') {
      const on = off ? 0 : 1,
        fl = 0.96 + sin(t * 7 + w.id) * 0.02 + sin(t * 2.3) * 0.02;
      g.spr('la' + v, x, y, { s: k, flash: 0, lit: 0.6, tint: off ? [0.35, 0.35, 0.4] : W });
      if (on) {
        g.glow(x, y + 1.75, 2.6 * fl, v === 3 ? [1, 0.42, 0.22] : v === 4 ? [0.7, 0.8, 1] : [1, 0.66, 0.3], 0.26);
        this.L.push({ x, y: y + 1.5, r: 7.5, c: v === 3 ? [1, 0.5, 0.3] : v === 4 ? [0.75, 0.85, 1] : WARM, k: 0.8 * fl, z: 2 });
      }
    }
  }
  // the town clock, on foot
  town(s, c) {
    const g = this.g,
      t = this.t,
      y = c.y - c.sit * 1.35 + (c.bob || 0),
      sw = c.st === 'walk' ? sin(c.gait) * 0.028 : 0,
      sh = c.st === 'ring' ? sin(t * 70) * 0.08 : 0,
      sq = c.sq ? exp(-(s.t - c.sq) * 7) * cos((s.t - c.sq) * 24) : 0,
      rot = sw + sh * 0.4,
      x = c.x + sh;
    const at = (dx, dy) => [x + dx * cos(rot) - dy * sin(rot), y + dx * sin(rot) + dy * cos(rot)];
    g.shade(x, c.y + 0.05, 3.1, 0.34, 0.5);
    const hit = max(0, 1 - (s.t - c.hit) / 0.12) * 0.16,
      open = c.lid;
    for (const q of [1, -1]) {
      const p = c.gait + (q > 0 ? 0 : PI),
        w = c.st === 'walk' || c.st === 'slip' ? 1 : 0,
        up = max(0, cos(p)) * 0.55 * w,
        dx = q * 0.95 + sin(p) * 0.85 * w;
      g.spr('t_leg', x + dx + c.sit * q * 0.5, c.y + up, {
        r: w * -cos(p) * 0.16 + c.sit * -q * 0.34,
        sy: 1 - c.sit * 0.28,
        tint: q < 0 ? [0.8, 0.8, 0.88] : W,
      });
    }
    g.spr('t_btn', ...at(0, 12.3), {
      r: rot,
      sy: 1 - (c.sq && s.t - c.sq < 0.5 ? 0.5 * exp(-(s.t - c.sq) * 6) : 0),
      flash: open > 0.5 ? 0.12 + 0.12 * sin(t * 9) : 0,
    });
    g.spr('t_body', ...at(0, 0), { r: rot, sy: 1 - sq * 0.03, flash: hit * 0.38 });
    const F =
      c.st === 'done' || c.st === 'dozed'
        ? 'sleep'
        : c.st === 'open'
          ? 'shock'
          : c.st === 'ring' || c.st === 'slip'
            ? 'ring'
            : floor(t * 1) % 2
              ? 'tick'
              : 'tock';
    g.spr('t_' + F, ...at(-0.04, 7.46), { r: rot, s: 0.8, flash: hit * 0.4 });
    const a = open * -1.85,
      hx = 2.25,
      L = [hx + -hx * cos(a), 12.42 + -hx * sin(a)];
    g.spr('t_lid', ...at(...L), { r: rot + a, flash: hit * 0.38 });
    if (open > 0.4) g.glow(...at(0, 13.1), 2.6, [1, 0.5, 0.25], 0.35 + 0.2 * sin(t * 9));
    if (c.st === 'open') {
      const u = (t * 1.6) % 1;
      g.ring(...at(0, 13.2), 1 + u * 2.2, 0.22, [1, 0.85, 0.4], 1 - u);
    }
    if ((c.st === 'done' || c.st === 'dozed') && R() < 0.03)
      this.add({ gl: 'z', x: x + 1.4, y: y + 9, h: 1, c: [0.75, 0.88, 1], vx: 0.7, vy: 1.4, r: -0.1, vr: 0.2, T: 2, a: 0.9 });
  }
  // Eight, on the last walk
  eighth(s, c) {
    const g = this.g,
      t = this.t,
      zz = c.st === 'sleep',
      sq = c.sq ? max(0, 1 - (s.t - c.sq) / 0.22) : 0,
      hit = max(0, 1 - (s.t - c.hit) / 0.2);
    const low = c.hp / c.max;
    if (c.f && !c.hop) g.shade(c.x, c.y + 0.03, 0.45, 0.12, 0.42);
    this.small(
      s,
      {
        x: c.x,
        y: c.y + (zz ? -0.12 : 0) - sq * 0.1,
        face: c.dir,
        walk: c.st === 'walk',
        gait: c.gait * 1.6,
        fc: zz ? 'shut' : c.st === 'hop' || c.st === 'fall' || c.st === 'held' ? 'wide' : hit > 0 ? 'shut' : low < 0.45 ? 'low' : 'open',
        r: zz ? c.ang : c.st === 'walk' ? -0.05 * c.dir : 0,
        s: 1 + sq * 0.1,
        nofeet: zz,
        air: c.st === 'hop',
      },
      0,
    );
    if (c.slow < 1) g.spr('tang', c.x, c.y + 0.5, { s: 0.7, a: min(1, c.slowT * 3) });
    const n = 5,
      k = Math.ceil(low * n - 0.01);
    for (let i = 0; i < n; i++) g.ring(c.x + (i - 2) * 0.3, c.y + 1.66, 0.13, i < k ? 1 : 0.3, i < k ? [1, 0.82, 0.36] : [0.6, 0.55, 0.8], 0.95, 0);
    if (zz && R() < 0.03)
      this.add({ gl: 'z', x: c.x + 0.3, y: c.y + 1.1, h: 0.5, c: [0.75, 0.88, 1], vx: 0.5, vy: 0.9, r: -0.1, vr: 0.2, T: 1.3, a: 0.9 });
  }
  // the way they'll come: a line of running stitches, only while it's quiet
  way(s, a) {
    if (a < 0.02) return;
    const g = this.g,
      L = s.L,
      t = this.t,
      P = L.path;
    let d = 0;
    const dot = (x, y, r) => {
      const w = 0.5 + 0.5 * sin(d * 0.55 - t * 5.2);
      g.bar(x, y, 0.46, 0.13, [1, 0.86, 0.55], a * (0.16 + 0.62 * w * w * w), r);
    };
    for (let i = 0; i < P.length; i++) {
      const f = s.F[P[i]],
        u = f.up,
        x0 = i ? s.F[P[i - 1]].up.tx : max(f.x0, -0.5),
        x1 = u ? u.x : L.gate[0],
        k = sg(x1 - x0),
        n = floor(abs(x1 - x0) / 0.95);
      for (let j = 0; j <= n; j++) {
        const x = x0 + k * j * 0.95;
        d++;
        dot(x, s.top(f, x) + 0.3, Math.atan(s.slope(f, x)));
      }
      if (u) {
        const y0 = s.top(f, u.x) + 0.4,
          q = s.F[u.to],
          y1 = s.top(q, u.tx) + 0.3,
          h = max(2.4, (y1 - y0) * 0.5 + 1.6),
          m = 9;
        for (let j = 1; j < m; j++) {
          const v = j / m,
            x = lerp(u.x, u.tx, v),
            y = lerp(y0, y1, v) + 4 * h * v * (1 - v),
            dy = y1 - y0 + 4 * h * (1 - 2 * v);
          d++;
          dot(x, y, Math.atan2(dy, u.tx - u.x));
        }
      }
    }
  }
  // buttons that are waiting for something, and how far a tower would reach
  spots(s, can, sel) {
    const g = this.g,
      t = this.t;
    for (const q of s.slots) {
      if (q.tower) continue;
      const y = s.top(s.F[q.f], q.x) + 0.1,
        near = s.h.near === q;
      if (near) g.spr('btnring', q.x, y + 0.02, { s: 1.04 + sin(t * 6) * 0.035, a: 0.95, lit: 0 });
      else if (can) {
        const u = (t * 0.55 + q.i * 0.37) % 1;
        g.ring(q.x, y, 1 + u * 0.55, 0.16, [1, 0.8, 0.4], (1 - u) * 0.4, 0, 0.24 + u * 0.12);
      }
    }
    if (sel) {
      const [x, y, r] = sel;
      if (r < 50) {
        g.ring(x, y + 1.2, r, 0.022, [1, 0.86, 0.5], 0.5);
        g.glow(x, y + 1.2, r, [1, 0.8, 0.45], 0.05, 0);
      }
    }
  }
  cat(s, w, x, y, k, v, off) {
    const g = this.g,
      t = this.t,
      A = v === 4 ? 'cb' : 'ca',
      big = v === 4 ? 1.22 : 1;
    g.spr('cu' + min(3, v), x, y + 0.22, { s: k });
    const purr = w.purr > s.t;
    const one = (P, dx, sit) => {
      if (sit) {
        const c = sit.c,
          u = s.t - sit.t,
          alive = !c.gone && c.st === 'held';
        if (alive) sit.end = null;
        else if (sit.end == null) ((sit.end = s.t), (sit.ex = c.x), (sit.ey = c.y + (c.S ? c.S.h : 0)));
        const tx = alive ? c.x : sit.ex,
          ty = alive ? c.y + c.S.h * 0.82 : sit.ey;
        if (u < 0.26) {
          const q = u / 0.26;
          g.spr(P + '_leap', lerp(x, tx, q), lerp(y + 0.5, ty, q) + sin(q * PI) * 1.4, {
            s: big,
            flip: tx < x,
            r: (tx < x ? 1 : -1) * (0.5 - q) * -1,
          });
          return;
        }
        if (alive) {
          g.spr(P + '_loaf', tx, ty - 0.08, { s: big, sy: 1 + sin(t * 5) * 0.03, flip: c.dir < 0 });
          return;
        }
        const e = (s.t - sit.end) / 0.4;
        if (e < 1) {
          g.spr(P + '_leap', lerp(tx, x, e), lerp(ty, y + 0.4, e) + sin(e * PI) * 1.6, {
            s: big,
            flip: x < tx,
            r: (x < tx ? 1 : -1) * (0.5 - e) * -1,
          });
          return;
        }
      }
      g.spr(P + '_tail', x + dx - 0.32, y + 0.42, { r: sin(t * (purr ? 3.4 : 1.7) + dx) * 0.22, s: k * big });
      g.spr(P + (off ? '_sleep' : purr ? '_happy' : '_sit'), x + dx, y + 0.34, { s: k * big, sy: 1 + sin(t * 2.2 + dx) * 0.012 });
    };
    if (v === 3) {
      one('ca', -0.34, w.sit);
      one('cb', 0.36, w.sit2);
    } else one(A, 0, w.sit);
    if (purr && R() < 0.03) this.word('heart', x + (R() - 0.5), y + 2, 0.4, [1, 0.5, 0.5], { vy: 1.4 });
  }
  hero(s, dt, o = {}) {
    const g = this.g,
      h = s.h,
      t = this.t,
      P = this.p,
      f = h.face,
      act = this.actors.nod;
    const goal = this.pose(s, h, dt, act);
    const k = 1 - exp(-dt * 20),
      kk = 1 - exp(-dt * 13);
    for (const q in goal) {
      if (q === 'fc') continue;
      const v = goal[q];
      if (Array.isArray(v)) {
        P[q] = P[q] || v.slice();
        v.forEach((n, i) => (P[q][i] = lerp(P[q][i], n, k)));
      } else P[q] = P[q] == null ? v : lerp(P[q], v, q === 'sq' ? 1 : kk);
    }
    const lsq = h.land > 0 ? 1 - 0.24 * sin((h.land / 0.2) * PI) * min(1, (h.lv || 12) / 20) : 1;
    const sy = P.sq * lsq,
      sx = 2 - sy > 1 ? 1 + (1 - sy) * 0.55 : 1 / Math.sqrt(sy);
    const an = P.lean * f,
      C = cos(an),
      S = sin(an);
    const ex = o.acc || 0,
      X = h.x + h.vx * ex,
      Y = h.y + (h.f ? (h.f.dx ? 0 : s.top(h.f, X) - h.y) : h.vy * ex) + P.by - (h.f ? this.sink * 0.9 : 0) + 0.1;
    const at = (x, y) => {
      const a = x * f * sx,
        b = y * sy;
      return [X + a * C - b * S, Y + a * S + b * C];
    };
    const gh = h.f
      ? s.top(h.f, X)
      : (() => {
          const q = s.under(X, h.y + 0.3);
          return q ? s.top(q, X) : -9;
        })();
    if (gh > -5) {
      const d = max(0, h.y - gh);
      g.shade(X, gh + 0.06, 0.62 * cl(1.15 - d * 0.1, 0.3, 1.1), 0.15, 0.5 * cl(1 - d * 0.11, 0, 1));
    }
    const blinkA = h.inv > 0 && !h.stun && floor(t * 14) % 2 ? 0.45 : 1;
    const O = { flip: f < 0, a: blinkA, flash: h.stun > 0.3 ? 0.6 : 0, lit: LITN };
    const hd = at(P.hx, P.hy + 0.02),
      hr = an + P.hr * f;
    const tip = [hd[0] + (-0.52 * f * cos(hr) - 0.79 * sin(hr)), hd[1] + (-0.52 * f * sin(hr) + 0.79 * cos(hr))];
    this.moveTail(tip, dt, s, f, h);
    const N = this.tail,
      last = N[N.length - 1];
    const b2 = at(P.a2[0], P.a2[1]),
      f2 = at(P.f2[0], P.f2[1]),
      f1 = at(P.f1[0], P.f1[1]),
      a1 = at(P.a1[0], P.a1[1]);
    g.spr(P.a2[1] > 1.2 ? 'hand5' : 'hand', b2[0], b2[1], { ...O, r: an + P.a2[2] * f });
    g.spr('slip', f2[0], f2[1], { ...O, r: an + P.f2[2] * f, tint: [0.82, 0.82, 0.9] });
    const nk = at(0, 0.84);
    g.spr('shirt', nk[0], nk[1], { ...O, r: an, sx, sy: sy * (0.97 + (P.stretch || 0)), skew: P.skew * f });
    g.spr('slip', f1[0], f1[1], { ...O, r: an + P.f1[2] * f });
    g.spr('h_' + goal.fc, hd[0], hd[1], { ...O, r: hr });
    g.ribbon('tail', N, 1, { a: blinkA, lit: LITN });
    g.spr('npom', last.x, last.y, { s: 1.12, a: blinkA, lit: LITN, r: Math.atan2(last.y - N[N.length - 3].y, last.x - N[N.length - 3].x) });
    if (!o.noLamp) {
      const va = h.vx * 0.02;
      this.swv += (-this.sw * 60 - this.swv * 5 - (h.vx - (this.lvx || 0)) * 2.2) * dt;
      this.lvx = h.vx;
      this.sw = cl(this.sw + this.swv * dt, -1.3, 1.3);
      const la = this.sw * 0.6 - va,
        lx = a1[0] + sin(la) * 0.02,
        ly = a1[1] - 0.02;
      g.spr('lant', lx + sin(la) * 0.52, ly - cos(la) * 0.52, { r: la, a: blinkA, flip: f < 0, lit: 0.2 });
      const gx = lx + sin(la) * 0.35,
        gy = ly - cos(la) * 0.34,
        fl = 1 + sin(t * 11) * 0.03 + sin(t * 17.3) * 0.025;
      g.glow(gx, gy, 1.25 * fl, WARM, 0.2 * this.lamp);
      this.L.unshift({ x: gx, y: gy, r: 7.6 * fl, c: WARM, k: 0.85 * this.lamp, z: 2.2 });
    }
    g.spr(P.a1[1] > 1.2 ? 'hand5' : 'hand', a1[0], a1[1], { ...O, r: an + P.a1[2] * f });
    if (h.stun > 0)
      for (let i = 0; i < 3; i++) {
        const a = t * 7 + i * 2.1;
        g.glow(hd[0] + cos(a) * 0.7, hd[1] + 0.75 + sin(a) * 0.16, 0.2, [1, 0.85, 0.4], 0.9);
      }
    this.headAt = hd;
  }
  pose(s, h, dt, act) {
    const t = this.t,
      run = h.run * 1.32,
      v = abs(h.vx),
      mv = h.f && v > 1.2;
    this.blink -= dt;
    if (this.blink < -0.13) this.blink = 1.6 + R() * 3.2;
    const bl = this.blink < 0;
    if (act) {
      this.idle = 0;
      const b = {
        by: 0,
        lean: 0,
        sq: 1 + sin(t * 2.4) * 0.012,
        hx: 0,
        hy: 1.13,
        hr: act.hr || 0,
        f1: [0.16, 0, 0],
        f2: [-0.17, 0, 0],
        a1: [0.42, 0.5, 0],
        a2: [-0.4, 0.42, 0],
        skew: 0,
        fc: bl && !act.noblink && !['sleep', 'shout', 'yawn', 'happy', 'blink'].includes(act.fc) ? 'blink' : act.fc || 'idle',
        stretch: 0,
      };
      if (act.talk && !bl) {
        if (floor(t * 9) % 2) b.fc = act.mouth || 'talk';
        b.hr += sin(t * 9) * 0.02;
        b.a2 = [-0.42, 0.5 + sin(t * 6) * 0.06, 0.2];
      }
      return Object.assign(b, act.pose || {});
    }
    if (h.stun)
      return {
        by: 0,
        lean: 0.5,
        sq: 0.95,
        hx: 0,
        hy: 1.08,
        hr: sin(t * 30) * 0.2,
        f1: [0.3, 0.12, 0.8],
        f2: [-0.25, 0.2, -0.6],
        a1: [0.6, 1.0, 0.5],
        a2: [-0.6, 1.0, -0.5],
        skew: 0,
        fc: 'wide',
        stretch: 0,
      };
    if (h.glide) {
      const w = sin(t * 3.4) * 0.1;
      return {
        by: 0,
        lean: w - h.vx * 0.012,
        sq: 1.04,
        hx: 0,
        hy: 1.13,
        hr: -w,
        f1: [0.14 + sin(t * 5) * 0.05, -0.02, -0.3],
        f2: [-0.12 + sin(t * 5 + 1) * 0.05, 0.04, 0.3],
        a1: [0.42, 1.56, 0],
        a2: [-0.42, 1.56, 0],
        skew: 0,
        fc: 'smile',
        stretch: 0.02,
      };
    }
    if (h.dive)
      return {
        by: 0,
        lean: 0,
        sq: 1.12,
        hx: 0,
        hy: 1.1,
        hr: 0,
        f1: [0.09, -0.04, 0],
        f2: [-0.09, -0.04, 0],
        a1: [0.5, 1.35, 0.4],
        a2: [-0.5, 1.35, -0.4],
        skew: 0,
        fc: 'mad',
        stretch: 0,
      };
    if (!h.f) {
      const up = h.vy > 2;
      return up
        ? {
            by: 0,
            lean: -h.vx * 0.012,
            sq: 1.1,
            hx: 0,
            hy: 1.12,
            hr: 0.08,
            f1: [0.14, 0.06, -0.5],
            f2: [-0.2, 0.02, 0.7],
            a1: [0.46, 0.86, 0.4],
            a2: [-0.46, 0.92, -0.4],
            skew: 0,
            fc: 'up',
            stretch: 0.03,
          }
        : {
            by: 0,
            lean: -h.vx * 0.008,
            sq: 1.03,
            hx: 0,
            hy: 1.14,
            hr: -0.05,
            f1: [0.22, 0.1, 0.35],
            f2: [-0.2, 0.02, -0.25],
            a1: [0.54, 1.05, 0.5],
            a2: [-0.54, 1.05, -0.5],
            skew: 0,
            fc: h.vy < -17 ? 'wide' : 'open',
            stretch: 0,
          };
    }
    if (mv) {
      this.idle = 0;
      const q = cl(v / HERO.run, 0.4, 1.1),
        a = run,
        b = run + PI;
      return {
        by: abs(sin(run)) * 0.1 * q,
        lean: -0.15 * q,
        sq: 1,
        hx: 0.04,
        hy: 1.13 + sin(run * 2) * 0.015,
        hr: 0.07,
        f1: [cos(a) * 0.38 * q, max(0, sin(a)) * 0.24, sin(a + 0.6) * -0.6],
        f2: [cos(b) * 0.38 * q, max(0, sin(b)) * 0.24, sin(b + 0.6) * -0.6],
        a1: [0.44 + cos(b) * 0.1, 0.56 + sin(run * 2) * 0.03, 0.2],
        a2: [-0.2 + cos(a) * 0.34 * -1, 0.5 + abs(cos(a)) * 0.08, cos(a) * 0.6],
        skew: -0.06 * q,
        fc: bl ? 'blink' : 'idle',
        stretch: 0,
      };
    }
    this.idle += dt;
    const I = this.idle,
      nod = I > 5 && I % 9 > 5 ? ease(cl(((I % 9) - 5) / 2.6, 0, 1)) : 0,
      snap = I > 9 && I % 9 < 0.5;
    return {
      by: 0,
      lean: sin(t * 1.1) * 0.012,
      sq: 1 + sin(t * 2.3) * 0.014 - nod * 0.03,
      hx: nod * 0.06,
      hy: 1.13 - nod * 0.06,
      hr: -nod * 0.34 + sin(t * 1.3) * 0.015,
      f1: [0.16, 0, 0],
      f2: [-0.17, 0, 0],
      a1: [0.44, 0.5 - nod * 0.06, 0],
      a2: [-0.4, 0.42 - nod * 0.05, 0],
      skew: 0,
      fc: snap ? 'wide' : nod > 0.75 ? 'sleep' : nod > 0.25 ? 'low' : bl ? 'blink' : 'idle',
      stretch: 0,
    };
  }
  moveTail(tip, dt, s, f, h) {
    const N = this.tail,
      L = 2.02 / (N.length - 1),
      n = 3,
      d = min(dt, 0.033) / n;
    if (hypot(N[0].x - tip[0], N[0].y - tip[1]) > 6 || !this.tailOk) {
      N.forEach((q, i) => {
        q.x = q.px = tip[0] - f * i * L * 0.6;
        q.y = q.py = tip[1] - i * L * 0.7;
      });
      this.tailOk = 1;
    }
    const ox = N[0].x,
      oy = N[0].y;
    for (let k = 1; k <= n; k++) {
      N[0].x = lerp(ox, tip[0], k / n);
      N[0].y = lerp(oy, tip[1], k / n);
      for (let i = 1; i < N.length; i++) {
        const q = N[i],
          vx = (q.x - q.px) * exp(-d * 3.2),
          vy = (q.y - q.py) * exp(-d * 3.2);
        q.px = q.x;
        q.py = q.y;
        const lift = h.glide ? 52 : 0,
          w = sin(this.t * 3 + i * 0.5) * 2.2;
        q.x += vx + (w * 0.4 - (i < 4 ? f * (4 - i) * 9 : 0)) * d * d;
        q.y += vy + (-34 + lift + (h.dive ? 60 : 0) + (i < 3 ? 26 : 0)) * d * d;
      }
      for (let j = 0; j < 7; j++) {
        for (let i = 1; i < N.length; i++) {
          const a = N[i - 1],
            b = N[i],
            dx = b.x - a.x,
            dy = b.y - a.y,
            l = hypot(dx, dy) || 1e-4,
            e = (l - L) / l;
          if (i === 1) {
            b.x -= dx * e;
            b.y -= dy * e;
          } else {
            a.x += dx * e * 0.5;
            a.y += dy * e * 0.5;
            b.x -= dx * e * 0.5;
            b.y -= dy * e * 0.5;
          }
        }
        N[0].x = lerp(ox, tip[0], k / n);
        N[0].y = lerp(oy, tip[1], k / n);
      }
      if (s && h.f)
        for (let i = 2; i < N.length; i++) {
          const q = N[i],
            fl = h.f;
          if (q.x > fl.x0 && q.x < fl.x1) {
            const y = s.top(fl, q.x) + 0.17;
            if (q.y < y) {
              q.y = y;
              q.px = lerp(q.px, q.x, 0.3);
            }
          }
        }
    }
  }
  small(s, e, dt) {
    const g = this.g,
      t = this.t,
      f = e.face || 1;
    const wk = e.walk ? 1 : 0,
      ga = e.gait || 0,
      y = e.y + 0.56 + abs(sin(ga)) * 0.07 * wk;
    if (!e.nofeet && !e.air) g.shade(e.x, e.y + 0.04, 0.42, 0.11, 0.42);
    if (!e.nofeet)
      for (const q of [1, -1]) {
        const p = ga + (q > 0 ? 0 : PI);
        g.spr('eboot', e.x + (q * 0.15 + cos(p) * 0.14 * wk) * f, e.y + 0.02 + max(0, sin(p)) * 0.1 * wk, { flip: f < 0 });
      }
    let fc = e.fc || 'half';
    this.eb = (this.eb ?? 2) - dt;
    if (this.eb < -0.14) this.eb = 2 + R() * 3;
    if (this.eb < 0 && ['half', 'open', 'wide', 'low'].includes(fc)) fc = 'shut';
    if (e.talk && floor(t * 8.5) % 2) fc = { half: 'halfo', open: 'halfo', wide: 'wideo', sad: 'sado', low: 'halfo', opens: 'halfo' }[fc] || fc;
    g.spr('e_' + fc, e.x + (e.dx || 0), y + (e.dy || 0), {
      flip: f < 0,
      r: (e.r || 0) + sin(ga) * 0.06 * wk + (e.talk ? sin(t * 10) * 0.025 : sin(t * 1.7) * 0.012),
      s: e.s || 1,
      sy: 1 + sin(t * 2.6) * 0.012,
    });
    this.eightAt = [e.x, y];
  }
  props(s) {
    const g = this.g;
    for (const p of s.L.springs || []) {
      const u = p.hit != null ? s.t - p.hit : 9,
        k = u < 0.9 ? 1 + 0.75 * exp(-u * 6) * cos(u * 24) - (u < 0.03 ? 0.6 : 0) : 1,
        y = s.top(s.F[p.f], p.x) + 0.06,
        h = max(0.25, 0.55 * k);
      g.shade(p.x, y, 0.62, 0.14, 0.4);
      g.spr('coil', p.x, y, { sx: 1.05, sy: h });
      g.spr('plate', p.x, y + h * 1.02, { s: 1.15, tint: p.you ? [0.8, 1.1, 1.3] : W });
    }
    const [gx, gy] = s.gateAt();
    g.shade(gx + 1.15, gy + 0.08, 0.5, 0.12, 0.4);
    g.spr('gate', gx + 1.15, gy + 0.05, { s: 1.05, r: s.t - s.stirT < 1.4 ? sin(s.t * 30) * 0.05 * (1.4 - s.t + s.stirT) : 0 });
    for (const w of s.webs) g.spr('web', w.x, s.top(w.f, w.x) + 0.1, { sx: w.r / 2.6, a: min(1, (w.t - s.t) * 2) });
  }
  zeds(s) {
    const g = this.g;
    for (const z of s.zs) {
      if (z.t < 0 && z.still) continue;
      const big = z.n > 1,
        a = z.free || z.still ? min(1, z.t * 4) : z.t > 9.5 ? (floor(z.t * 10) % 2 ? 0.35 : 1) : 1,
        r = sin(z.t * 1.7 + z.ph) * 0.22,
        y = z.y;
      g.glow(z.x, y, big ? 1.15 : 0.72, [1, 0.74, 0.36], 0.28 * a);
      g.spr(big ? 'z5' : 'z1', z.x, y, { r, s: (z.n > 6 ? 1.15 : big ? 0.82 : 0.78) * (z.t < 0.2 ? 0.4 + z.t * 3 : 1), a, lit: 0.55 });
    }
  }
  shots(s) {
    const g = this.g;
    for (const q of s.shots) {
      if (q.k === 'pillow') g.spr(q.big ? 'psB' : 'ps' + (q.id % 3), q.x, q.y, { r: q.spin + q.t * 9 * sg(q.tx - q.x0), s: q.big ? 0.8 : 0.82 });
      else {
        const m = [(q.x + q.x0) / 2, (q.y + q.y0) / 2 - 0.5];
        let px = q.x0,
          py = q.y0;
        for (let i = 1; i <= 8; i++) {
          const u = i / 8,
            x = (1 - u) ** 2 * q.x0 + 2 * u * (1 - u) * m[0] + u * u * q.x,
            y = (1 - u) ** 2 * q.y0 + 2 * u * (1 - u) * m[1] + u * u * q.y;
          g.line(px, py, x, y, 0.07, [0.68, 0.12, 0.07], 0.9);
          px = x;
          py = y;
        }
        g.spr(q.w.id % 2 ? 'yball' : 'yball2', q.x, q.y, { r: q.t * 14, s: 0.8 });
      }
    }
    for (const b of s.birds) g.spr(sin(b.t * 22) > 0 ? 'bird1' : 'bird0', b.x, b.y, { flip: b.face < 0, r: sin(b.t * 5) * 0.1, s: 1.12 });
    for (const c of s.sheep) {
      const ram = c.big,
        n = c.f ? floor(c.run * 1.7) % 2 : 1,
        by = c.f ? abs(sin(c.run * 2.7)) * 0.22 : 0,
        sq = c.sq ? max(0, 1 - (s.t - c.sq) / 0.2) : 0;
      if (c.wait > 0) continue;
      if (c.f) g.shade(c.x, c.y + 0.03, 0.7, 0.14, 0.4);
      g.spr((ram ? 'rm' : 'sh') + n, c.x, c.y + by, {
        flip: c.d < 0,
        r: c.f ? sin(c.run * 2.7) * 0.07 : c.vy * 0.03 * c.d,
        s: ram ? 1.12 : 0.95,
        sy: 1 - sq * 0.4,
      });
    }
  }
}
const W = [1, 1, 1],
  LITN = 0.4;
