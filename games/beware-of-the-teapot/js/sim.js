// The rules of the kitchen table. No drawing in here: main.js feeds it time and the lamp position,
// the renderer reads its state, and the balance bots in /test play it without a screen.

import { COLS, ROWS, THINGS, UPGRADE, CRITTERS, NIGHTS } from './data.js';

export const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
export const smooth = (a, b, v) => { const t = clamp((v - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };

export function dice(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// How dark a shadow is when its light is d cells from the thing casting it.
// Darker shadows scare harder: this one curve is most of the game's strategy.
export const contrast = d => 0.35 + 1.65 * Math.exp(-Math.pow(d / 2.6, 1.5));

// A shadow that swings onto a critter makes it jump. The same shadow has to stay off it this long to do it again.
export const REST = 2.4;

const shapeAt = (shape, v) => {
  for (let i = 1; i < shape.length; i++) {
    if (v <= shape[i][0]) {
      const [a, wa] = shape[i - 1], [b, wb] = shape[i];
      return wa + (wb - wa) * (v - a) / (b - a);
    }
  }
  return shape[shape.length - 1][1];
};

// Sideways bend of a shadow at share v of its length (only the cobra really moves).
export const swayAt = (cast, v, time) =>
  cast.sway ? Math.sin(time * 2.4 + cast.seed) * cast.sway * v * v * (cast.len / 4) : 0;

export class Trail {
  constructor(cells) {
    const p = cells.map(([x, y]) => [x + .5, y + .5]);
    const out = [p[0]], R = .8;
    for (let i = 1; i < p.length - 1; i++) {
      const [ax, ay] = p[i - 1], [bx, by] = p[i], [cx, cy] = p[i + 1];
      const la = Math.hypot(bx - ax, by - ay), lb = Math.hypot(cx - bx, cy - by);
      const r = Math.min(R, la / 2, lb / 2);
      const s = [bx - (bx - ax) / la * r, by - (by - ay) / la * r];
      const e = [bx + (cx - bx) / lb * r, by + (cy - by) / lb * r];
      for (let k = 0; k <= 8; k++) {
        const t = k / 8, u = 1 - t;
        out.push([u * u * s[0] + 2 * u * t * bx + t * t * e[0], u * u * s[1] + 2 * u * t * by + t * t * e[1]]);
      }
    }
    out.push(p[p.length - 1]);
    this.points = out;
    this.cum = [0];
    for (let i = 1; i < out.length; i++)
      this.cum.push(this.cum[i - 1] + Math.hypot(out[i][0] - out[i - 1][0], out[i][1] - out[i - 1][1]));
    this.length = this.cum[this.cum.length - 1];
  }
  at(d, o = {}) {
    const { points: p, cum: c } = this;
    let lo = 0, hi = c.length - 1;
    const q = clamp(d, 0, this.length);
    while (hi - lo > 1) { const m = (lo + hi) >> 1; if (c[m] <= q) lo = m; else hi = m; }
    const seg = c[hi] - c[lo] || 1, t = (d < 0 ? d : q - c[lo]) / seg;
    o.dx = (p[hi][0] - p[lo][0]) / seg; o.dy = (p[hi][1] - p[lo][1]) / seg;
    o.x = p[lo][0] + (p[hi][0] - p[lo][0]) * t; o.y = p[lo][1] + (p[hi][1] - p[lo][1]) * t;
    return o;
  }
  near(x, y) {
    let best = 1e9;
    for (let d = 0; d <= this.length; d += .2) { const o = this.at(d); best = Math.min(best, Math.hypot(o.x - x, o.y - y)); }
    return best;
  }
}

let nextId = 1;

export class Game {
  constructor(night, { magnets = [], seed = 7, insomnia = false, def = null } = {}) {
    this.night = night;
    this.def = def || (insomnia ? { ...NIGHTS[night], sugar: 260, drawer: Object.keys(THINGS), firstHour: 21 } : NIGHTS[night]);
    this.insomnia = insomnia;
    this.magnets = new Set(magnets);
    this.rand = dice(seed);
    this.trails = this.def.trails.map(t => new Trail(t));
    this.plateAt = { x: this.def.plate[0] + .5, y: this.def.plate[1] + .5 };
    this.plateMax = 10 + (this.has('second') ? 2 : 0);
    this.plate = this.plateMax;
    this.lost = 0;
    this.sugar = this.def.sugar + (this.has('jar') ? 90 : 0);
    this.wave = 0;
    this.phase = 'build';
    this.time = 0;
    this.waveTime = 0;
    this.lamp = { x: COLS / 2, y: ROWS / 2, tx: COLS / 2, ty: ROWS / 2, power: 1, dazed: 0 };
    this.things = [];
    this.casts = new Map();
    this.critters = [];
    this.bats = [];
    this.charges = [];
    this.queue = [];
    this.cat = null;
    this.catTimes = [];
    this.events = [];
    this.best = 0;       // biggest stampede tonight
    this.scared = 0;
    this.blocked = this.findBlocked();
  }

  has(m) { return this.magnets.has(m); }
  say(k, data) { this.events.push({ k, ...data }); }
  get waves() { return this.insomnia ? Infinity : this.def.waves.length; }
  waveDef(n) { return this.insomnia ? insomniaWave(n, this.trails.length) : this.def.waves[n]; }

  // ---- the tablecloth grid ------------------------------------------------------------------

  findBlocked() {
    const b = new Set();
    for (let y = 0; y < ROWS; y++) for (let x = 0; x < COLS; x++) {
      const px = x + .5, py = y + .5;
      if (Math.hypot(px - this.plateAt.x, py - this.plateAt.y) < 1.75 || this.trails.some(t => t.near(px, py) < .8)) b.add(x + ',' + y);
    }
    return b;
  }
  thingAt(cx, cy) { return this.things.find(t => t.cx === cx && t.cy === cy); }
  free(cx, cy, except) {
    if (cx < 0 || cy < 0 || cx >= COLS || cy >= ROWS || this.blocked.has(cx + ',' + cy)) return false;
    const t = this.thingAt(cx, cy);
    return !t || t === except;
  }

  // ---- buying, moving, selling ----------------------------------------------------------------

  priceUp(t) { return t.level >= 3 ? 0 : Math.round(THINGS[t.type].cost * UPGRADE[t.level] / 5) * 5; }
  refund(t) { return Math.round(t.spent * (this.phase === 'build' ? 1 : .75)); }

  place(type, cx, cy) {
    const cost = THINGS[type].cost;
    if (this.sugar < cost || !this.free(cx, cy) || this.over) return null;
    this.sugar -= cost;
    const t = this.addThing(type, cx, cy, 1, cost);
    this.say('place', { thing: t });
    return t;
  }
  addThing(type, cx, cy, level, spent) {
    const t = { id: nextId++, type, cx, cy, x: cx + .5, y: cy + .5, level, spent, toppled: 0, born: this.time };
    this.things.push(t);
    return t;
  }
  move(t, cx, cy) {
    if (this.phase !== 'build' || !this.free(cx, cy, t)) return false;
    t.cx = cx; t.cy = cy; t.x = cx + .5; t.y = cy + .5;
    this.say('move', { thing: t });
    return true;
  }
  sell(t) {
    const back = this.refund(t);
    this.sugar += back;
    this.things.splice(this.things.indexOf(t), 1);
    for (const [k, c] of this.casts) if (c.thing === t || c.light === t) this.casts.delete(k);
    this.say('sell', { thing: t, sugar: back });
    return back;
  }
  upgrade(t) {
    const cost = this.priceUp(t);
    if (!cost || this.sugar < cost || this.over) return false;
    this.sugar -= cost; t.spent += cost; t.level++;
    this.say('upgrade', { thing: t });
    return true;
  }
  get over() { return this.phase === 'won' || this.phase === 'lost'; }

  // ---- waves ------------------------------------------------------------------------------------

  startWave() {
    if (this.phase !== 'build') return false;
    const w = this.waveDef(this.wave);
    this.queue = [];
    for (const [type, n, gap, at = 0, trail = 0] of w.groups)
      for (let i = 0; i < n; i++) this.queue.push({ type, t: at + i * gap, trail: Math.min(trail, this.trails.length - 1) });
    this.queue.sort((a, b) => a.t - b.t);
    this.total = this.queue.length;
    this.nerve = w.nerve;
    this.catTimes = [...(w.cat || [])];
    this.waveTime = 0;
    this.phase = 'wave';
    this.say('wave', { n: this.wave, meet: w.meet });
    return true;
  }

  spawn({ type, trail }) {
    const d = CRITTERS[type];
    const nerve = Math.round(d.nerve * (d.boss ? 1 : this.nerve) * (Game.tough || 1));
    const c = {
      id: nextId++, type, d, trail, dist: -.6 - this.rand() * .3, lane: (this.rand() - .5) * (d.size > .5 ? .12 : .46),
      nerve, max: nerve, state: d.type === 'moth' ? 'fly' : 'walk', x: 0, y: 0, dx: 1, dy: 0, r: d.size,
      stun: 0, hold: 0, slow: 0, slowFor: 0, shiver: 0, shiverFor: 0, flash: 0, clock: this.rand() * 3,
      carry: 0, startle: 0, seen: new Map(), touched: null, chain: null, cover: 0, wash: 1, age: 0, speed: 0,
      spin: this.rand() < .5 ? -1 : 1, orbit: 1.05 + this.rand() * .35
    };
    if (type === 'moth') { c.state = 'fly'; c.x = -1; c.y = this.rand() * ROWS; const s = this.trails[trail].at(0); c.x = s.x; c.y = s.y; c.dx = s.dx; c.dy = s.dy; }
    if (type === 'mouse') c.clock = 0;
    this.critters.push(c);
    this.put(c);
    this.say('spawn', { c });
    return c;
  }

  put(c) {
    if (c.state === 'fly' || c.state === 'away') return;
    const o = this.trails[c.trail].at(c.dist, this._o || (this._o = {}));
    c.x = o.x - o.dy * c.lane; c.y = o.y + o.dx * c.lane;
    const back = c.state === 'carry' || c.state === 'flee' ? -1 : 1;
    c.dx = o.dx * back; c.dy = o.dy * back;
  }

  // ---- the clock ----------------------------------------------------------------------------------

  update(dt) {
    this.time += dt;
    const L = this.lamp;
    L.dazed = Math.max(0, L.dazed - dt);
    const ease = 1 - Math.exp(-dt * (L.dazed > 0 ? 2.2 : 15));
    L.x += (L.tx - L.x) * ease; L.y += (L.ty - L.y) * ease;
    if (this.over) { this.updateCasts(dt); this.updateLeftovers(dt); return; }

    if (this.phase === 'wave') {
      this.waveTime += dt;
      while (this.queue.length && this.queue[0].t <= this.waveTime) this.spawn(this.queue.shift());
      this.updateCat(dt);
    }
    this.updateCasts(dt);
    this.updateCritters(dt);
    this.strike(dt);
    this.updateBats(dt);
    this.updateCharges(dt);
    this.critters = this.critters.filter(c => !c.gone);

    if (this.phase === 'wave' && !this.queue.length && !this.critters.some(c => c.state !== 'flee' && c.state !== 'away')) this.endWave();
  }

  endWave() {
    this.phase = 'build';
    this.wave++;
    this.cat = null; this.catTimes = [];
    const bonus = 25 + this.wave * 5;
    if (this.insomnia && this.wave % 3 === 0 && this.plate < this.plateMax) { this.plate++; this.say('baked', {}); }
    if (this.wave >= this.waves) { this.phase = 'won'; this.say('won', { left: this.plate, max: this.plateMax }); return; }
    this.sugar += bonus;
    this.say('waveEnd', { bonus });
  }

  updateLeftovers(dt) {
    this.updateCritters(dt); this.updateBats(dt); this.updateCharges(dt);
    this.critters = this.critters.filter(c => !c.gone);
  }

  // ---- light and shadow ---------------------------------------------------------------------------

  updateCasts(dt) {
    const L = this.lamp;
    const moths = this.critters.reduce((n, c) => n + (c.type === 'moth' && c.circling === 'lamp' ? 1 : 0), 0);
    const want = Math.max(.42, 1 - .14 * moths) * (this.has('bulb') ? 1.25 : 1) * (L.dazed > 0 ? .5 : 1);
    L.power += (want - L.power) * Math.min(1, dt * 6);
    const lights = [{ id: 'lamp', x: L.x, y: L.y, power: L.power, reach: 99 }];
    for (const t of this.things) if (t.type === 'candle' && !t.toppled) {
      const d = THINGS.candle;
      lights.push({ id: t.id, thing: t, x: t.x, y: t.y, power: d.power[t.level - 1] * (t.dim || 1), reach: d.reach[t.level - 1] });
    }
    this.lights = lights;
    const seen = new Set();
    for (const t of this.things) {
      if (t.toppled) { t.toppled = Math.max(0, t.toppled - dt); if (!t.toppled) this.say('stand', { thing: t }); }
      if (t.type === 'candle' || t.toppled) continue;
      const d = THINGS[t.type];
      for (const l of lights) {
        const ox = t.x - l.x, oy = t.y - l.y, dist = Math.hypot(ox, oy);
        if (dist > l.reach) continue;
        const key = t.id + ':' + l.id;
        seen.add(key);
        let c = this.casts.get(key);
        if (!c) {
          c = { key, thing: t, light: l.thing || null, type: t.type, dx: 1, dy: 0, cd: .25, beat: 9, seed: (t.id * 2.399) % 6.28, held: 0, n: 0, inside: [], born: this.time };
          this.casts.set(key, c);
        }
        if (dist > .04) { c.dx = ox / dist; c.dy = oy / dist; }
        c.x = t.x; c.y = t.y; c.level = t.level; c.dist = dist;
        Object.assign(c, this.shadow(t.type, t.level, dist));
        c.power = contrast(dist) * l.power * c.noon;
        c.sway = d.sway || 0;
        c.cd -= dt; c.beat += dt; c.held -= dt;
      }
    }
    for (const k of this.casts.keys()) if (!seen.has(k)) this.casts.delete(k);
  }

  // Size of the shadow a thing throws when its light is dist cells away.
  shadow(type, level, dist) {
    const d = THINGS[type], tall = this.has('tall'), max = d.len[2][level - 1] * (tall ? 1.2 : 1), grow = max / d.len[2][0];
    const noon = smooth(.12, .62, dist);                   // light straight overhead: no shadow to speak of
    const len = Math.max(.05, clamp((.55 + d.len[1] * dist) * grow, d.len[0] * grow, max) * noon);
    return { len, noon, half: d.wide[level - 1] * (.74 + .26 * len / max) * (.4 + .6 * noon) * (tall ? 1.06 : 1) };
  }
  maxLength(type, level) { return THINGS[type].len[2][level - 1] * (this.has('tall') ? 1.2 : 1); }
  // What a thing would cast from a cell it is not standing on yet.
  previewCast({ type, cx, cy, level = 1 }) {
    if (type === 'candle') return null;
    const L = this.lamp, ox = cx + .5 - L.x, oy = cy + .5 - L.y, dist = Math.hypot(ox, oy);
    const p = this._preview || (this._preview = { seed: 1.3, beat: 9, cd: 0, inside: [], n: 0, dx: 1, dy: 0 });
    if (dist > .04) { p.dx = ox / dist; p.dy = oy / dist; }
    return Object.assign(p, this.shadow(type, level, dist), { type, level, x: cx + .5, y: cy + .5, dist, power: contrast(dist) * L.power * smooth(.12, .62, dist), sway: THINGS[type].sway || 0 });
  }

  touches(cast, c, stretch = 1, thin = 1) {
    const rx = c.x - cast.x, ry = c.y - cast.y, len = cast.len * stretch;
    const a = rx * cast.dx + ry * cast.dy;
    if (a < -.15 || a > len + c.r * .5) return -1;
    const v = clamp(a / len, 0, 1);
    const s = ry * cast.dx - rx * cast.dy - swayAt(cast, v, this.time);
    return Math.abs(s) < shapeAt(THINGS[cast.type].shape, v) * cast.half * thin + c.r * .6 ? v : -1;
  }

  // Everything that makes a shadow count for more or less on one critter.
  dread(cast, c) {
    const more = (this.has('deep') ? .7 : .35) * (Math.min(4, c.cover) - 1);
    return cast.power * (1 + Math.max(0, more)) * c.wash;
  }

  strike(dt) {
    const quick = this.has('espresso') ? .82 : 1;
    const awake = this.critters.filter(c => c.state === 'walk' || c.state === 'carry' || c.state === 'fly');
    const glows = awake.filter(c => c.type === 'firefly' && c.lit);
    for (const c of awake) {
      c.cover = 0; c.wash = 1;
      for (const g of glows) if (Math.hypot(g.x - c.x, g.y - c.y) < 1.55) { c.wash = .18; break; }
    }
    for (const cast of this.casts.values()) {
      cast.inside.length = 0;
      if (cast.len < .3) continue;
      for (const c of awake) { const v = this.touches(cast, c); if (v >= 0) { cast.inside.push(c); c.cover++; c.at = v; } }
    }
    for (const cast of this.casts.values()) for (const c of cast.inside) {
      const last = c.seen.get(cast.key);
      c.seen.set(cast.key, this.time);
      if (last !== undefined && this.time - last < REST || c.state === 'flee' || c.state === 'away') continue;
      const d = THINGS[cast.type];
      this.say('boo', { c, cast });
      this.scare(c, d.jump[cast.level - 1] * this.dread(cast, c), cast);
    }
    for (const cast of this.casts.values()) {
      const d = THINGS[cast.type], lv = cast.level - 1, inside = cast.inside.filter(c => c.state !== 'flee' && c.state !== 'away');
      const every = d.every[lv] * quick;
      if (cast.type === 'whisk') for (const c of inside) { c.slow = Math.max(c.slow, d.slow[lv] * (c.d.boss ? .5 : 1) * (c.wash < 1 ? .4 : 1)); c.slowFor = .3; }
      if (cast.type === 'umbrella') this.releaseBats(cast, d, lv, dt, quick, awake);
      if (cast.cd > 0) continue;
      if (cast.type === 'twigs') { this.launch(cast, d, lv, awake, every); continue; }
      if (!inside.length) { cast.cd = 0; continue; }

      if (cast.type === 'scissors') {
        const prey = inside.map(c => [this.touches(cast, c), c]).sort((a, b) => b[0] - a[0]).slice(0, d.targets[lv]);
        let ran = false;
        for (const [, c] of prey) ran = this.scare(c, d.scare[lv] * this.dread(cast, c), cast) || ran;
        cast.cd = ran && cast.level === 3 ? .14 : every;
        cast.beat = 0; cast.n++;
        this.say('snap', { cast, c: prey[0][1] });
      } else if (cast.type === 'teapot') {
        const tip = { x: cast.x + cast.dx * cast.len * .92, y: cast.y + cast.dy * cast.len * .92 };
        for (const c of inside) this.stomp(c, d, lv, cast, 1);
        if (cast.level === 3) for (const c of awake) if (!inside.includes(c) && Math.hypot(c.x - tip.x, c.y - tip.y) < d.quake) this.stomp(c, d, lv, cast, .6);
        cast.cd = every; cast.beat = 0; cast.n++;
        this.say('stomp', { cast, x: tip.x, y: tip.y, big: cast.level === 3 });
      } else if (cast.type === 'spoon') {
        for (const c of inside) {
          this.shiver(c, d.shiver[lv] * cast.power * (c.wash < 1 ? .3 : 1));
          this.scare(c, d.scare[lv] * this.dread(cast, c), cast);
          if (cast.level === 3) {
            const n = awake.find(o => o !== c && !o.shiverFor && Math.hypot(o.x - c.x, o.y - c.y) < 1);
            if (n) this.shiver(n, d.shiver[lv] * cast.power);
          }
        }
        cast.cd = every; if (cast.beat > 1.6) { cast.beat = 0; cast.n++; this.say('hiss', { cast }); }
      } else if (cast.type === 'whisk') {
        for (const c of inside) this.scare(c, d.scare[lv] * this.dread(cast, c), cast);
        if (cast.level === 3 && cast.held <= 0) {
          cast.held = d.holdEvery; cast.beat = 0;
          for (const c of inside.slice(0, 4)) c.hold = Math.max(c.hold, d.hold * (c.d.boss ? .3 : 1));
          this.say('grab', { cast });
        }
        cast.cd = every;
      } else if (cast.type === 'umbrella') {
        for (const c of inside) this.scare(c, d.scare[lv] * this.dread(cast, c), cast);
        cast.cd = every;
      }
    }
  }

  stomp(c, d, lv, cast, share) {
    if (c.state === 'flee' || c.state === 'away') return;
    if (!this.scare(c, d.scare[lv] * this.dread(cast, c) * share, cast) && !c.d.boss) {
      c.stun = Math.max(c.stun, d.stun[lv] * share);
      if (c.state === 'walk') c.dist = Math.max(0, c.dist - d.push * share);
    }
  }
  shiver(c, dps) { c.shiver = Math.max(c.shiverFor > 0 ? c.shiver : 0, dps); c.shiverFor = 3; }

  releaseBats(cast, d, lv, dt, quick, awake) {
    cast.bat = (cast.bat ?? .8) - dt;
    if (cast.bat > 0 || cast.len < .6) return;
    const x = cast.x + cast.dx * cast.len * .7, y = cast.y + cast.dy * cast.len * .7;
    if (!awake.some(c => Math.hypot(c.x - x, c.y - y) < 9)) { cast.bat = .3; return; }
    cast.bat = d.batEvery[lv] * quick;
    cast.beat = 0;
    const b = { id: nextId++, x, y, vx: cast.dx * 3, vy: cast.dy * 3, life: 7, hits: d.batHits[lv], scare: d.bat[lv] * cast.power, target: null, rest: 0, level: cast.level, age: 0 };
    this.bats.push(b);
    this.say('bat', { b });
  }

  updateBats(dt) {
    for (const b of this.bats) {
      b.life -= dt; b.age += dt; b.rest -= dt;
      if (!b.target || b.target.gone || b.target.state === 'flee' || b.target.state === 'away' || b.hits <= 0) {
        b.target = null;
        if (b.hits > 0) {
          let best = 1e9;
          for (const c of this.critters) {
            if (c.state === 'flee' || c.state === 'away' || c.dist < 0 && c.state === 'walk') continue;
            // moths first, then thieves, then whoever is closest
            const q = Math.hypot(c.x - b.x, c.y - b.y) - (c.type === 'moth' ? 5 : 0) - (c.state === 'carry' ? 3 : 0);
            if (q < best) { best = q; b.target = c; }
          }
        }
      }
      const g = b.target;
      if (g) {
        const ox = g.x - b.x, oy = g.y - b.y, m = Math.hypot(ox, oy) || 1, f = Math.min(1, dt * 5.5);
        b.vx += (ox / m * 5.6 - b.vx) * f; b.vy += (oy / m * 5.6 - b.vy) * f;
        if (m < .4 + g.r * .5 && b.rest <= 0) {
          this.scare(g, b.scare * g.wash, { bat: true });
          this.say('nip', { b, c: g });
          b.hits--; b.rest = .35; b.vx *= -.4; b.vy *= -.4;
          if (b.hits <= 0) b.life = Math.min(b.life, .5);
        }
      } else if (this.phase !== 'wave') b.life = Math.min(b.life, .6);
      b.x += b.vx * dt; b.y += b.vy * dt;
    }
    this.bats = this.bats.filter(b => b.life > 0);
  }

  launch(cast, d, lv, awake, every) {
    if (cast.len < .6) return;
    if (!awake.some(c => c.dist > .3 && this.touches(cast, c, d.charge, .8) > .12)) { cast.cd = .05; return; }
    cast.cd = every; cast.beat = 0; cast.n++;
    const ch = {
      id: nextId++, cast, x: cast.x, y: cast.y, dx: cast.dx, dy: cast.dy, gone: 0, max: cast.len * d.charge + .6, half: cast.half * .95,
      len: cast.len, scare: d.scare[lv], power: cast.power, hit: new Set(), drag: cast.level === 3 ? d.drag : 0, level: cast.level
    };
    this.charges.push(ch);
    this.say('charge', { ch });
  }

  updateCharges(dt) {
    for (const ch of this.charges) {
      const from = ch.gone;
      ch.gone += dt * (4 + 11 * Math.min(1, ch.gone / 1.2 + .15));
      for (const c of this.critters) {
        if (ch.hit.has(c.id) || c.state === 'flee' || c.state === 'away') continue;
        const rx = c.x - ch.x, ry = c.y - ch.y, a = rx * ch.dx + ry * ch.dy, s = ry * ch.dx - rx * ch.dy;
        if (a > from - .5 && a < ch.gone + .35 && Math.abs(s) < ch.half * .8 + c.r * .6) {
          ch.hit.add(c.id);
          const ran = this.scare(c, ch.scare * ch.power * (1 + .35 * Math.max(0, Math.min(4, c.cover) - 1)) * c.wash, ch);
          if (!ran && !c.d.boss) {
            c.stun = Math.max(c.stun, .35);
            if (ch.drag && c.state === 'walk') c.dist = Math.max(0, c.dist - ch.drag);
          }
          this.say('gore', { c });
        }
      }
    }
    this.charges = this.charges.filter(ch => ch.gone < ch.max);
  }

  // ---- fear ---------------------------------------------------------------------------------------

  scare(c, amount, from) {
    if (c.state === 'flee' || c.state === 'away' || c.gone) return false;
    const a = Math.max(amount - c.d.thick, amount * .15);
    c.nerve -= a;
    c.flash = .16;
    this.say('hit', { c, a });
    if (c.nerve > 0) return false;
    this.panic(c, from);
    return true;
  }

  panic(c, from) {
    c.nerve = 0;
    c.startle = .26;
    c.stun = c.hold = 0;
    const byCrowd = from && from.crowd;
    c.hand = byCrowd ? (from.crowd.hand || 0) + 1 : 0;
    if (byCrowd) { c.chain = from.crowd.chain; c.chain.n++; } else c.chain = { n: 1, id: nextId++ };
    this.best = Math.max(this.best, c.chain.n);
    this.scared++;
    const extra = byCrowd ? Math.min(4, Math.floor(c.chain.n / 3)) : 0;
    const sugar = Math.round((c.d.sugar + extra) * (this.has('tooth') ? 1.25 : 1));
    this.sugar += sugar;
    if (c.carry) { this.plate += c.carry; this.say('drop', { c, n: c.carry }); c.carry = 0; }
    c.state = c.d.flies || c.type === 'firefly' ? 'away' : 'flee';
    if (c.state === 'away') { const s = this.rand() < .5 ? -1 : 1; c.vx = -c.dx * 2 + c.dy * s * 2; c.vy = -c.dy * 2 - c.dx * s * 2 - 2; c.away = 1.5; }
    c.touched = new Set([c.id]);
    c.circling = null;
    this.say('panic', { c, sugar, chain: c.chain, crowd: !!byCrowd });
    if (c.type === 'rat') this.say('rat', { c });
  }

  // A runaway bolts back down the trail. Everyone it runs past loses nerve too.
  spread(c) {
    // fear fades as it is passed on: second-hand panic counts for less
    // and each runaway only bumps into so many others before it is off the table
    const share = .17 * Math.pow(.78, c.hand || 0) * (this.has('gossip') ? 1.6 : 1);
    if (c.touched.size > c.d.crowd) return;
    for (const o of this.critters) {
      if (o.state !== 'walk' && o.state !== 'carry') continue;
      if (c.touched.has(o.id)) continue;
      if (Math.hypot(o.x - c.x, o.y - c.y) > .5 + c.r * .6 + o.r * .3) continue;
      c.touched.add(o.id);
      this.scare(o, c.max * share, { crowd: c });
      if (c.touched.size > c.d.crowd) return;
    }
  }

  // ---- critters -------------------------------------------------------------------------------------

  updateCritters(dt) {
    const L = this.lamp;
    for (const c of this.critters) {
      c.age += dt; c.clock += dt;
      c.flash = Math.max(0, c.flash - dt);
      c.stun = Math.max(0, c.stun - dt); c.hold = Math.max(0, c.hold - dt);
      c.slowFor -= dt; if (c.slowFor <= 0) c.slow = 0;
      if (c.shiverFor > 0) {
        c.shiverFor = Math.max(0, c.shiverFor - dt);
        if (c.state !== 'flee' && c.state !== 'away') {
          c.nerve -= c.shiver * dt;                       // shivers get under any shell
          if (c.nerve <= 0) { this.panic(c, {}); continue; }
        }
      }
      if (c.type === 'firefly') c.lit = c.state !== 'away' && c.clock % 5.4 < 3.1;

      if (c.state === 'away') {
        c.startle -= dt; c.away -= dt;
        c.vx *= 1 + dt * 1.6; c.vy *= 1 + dt * 1.6;
        c.x += c.vx * dt; c.y += c.vy * dt;
        const m = Math.hypot(c.vx, c.vy) || 1; c.dx = c.vx / m; c.dy = c.vy / m;
        if (c.away <= 0) c.gone = true;
        continue;
      }
      if (c.state === 'flee') {
        if (c.startle > 0) { c.startle -= dt; continue; }
        c.speed = 3.4 + c.d.speed * 1.1;
        c.dist -= c.speed * dt;
        this.put(c);
        this.spread(c);
        if (c.dist < -1.6) c.gone = true;
        continue;
      }
      if (c.state === 'fly') { this.flutter(c, dt, L); continue; }

      let v = c.d.speed * (1 - c.slow);
      if (c.type === 'roach') { c.rush = 1 + 1.35 * smooth(4.6, 1.2, Math.hypot(c.x - L.x, c.y - L.y)) * Math.min(1, L.power); v *= c.rush; }
      if (c.type === 'mouse') { const beat = c.clock % 2.2; c.sniff = beat > 1.35; if (c.sniff) v = 0; }
      if (c.stun > 0 || c.hold > 0) v = 0;
      if (c.state === 'carry') v *= .72 * (this.has('butter') ? .5 : 1);
      c.speed = v;
      const trail = this.trails[c.trail];
      if (c.state === 'walk') {
        c.dist += v * dt;
        if (c.dist >= trail.length) this.arrive(c);
      } else {
        c.dist -= v * dt;
        if (c.dist < -1) {
          c.gone = true;
          if (c.carry) {
            this.lost += c.carry;
            this.say('gone', { n: c.carry, c });
            if (this.plate + this.critters.reduce((n, o) => n + (o.gone ? 0 : o.carry), 0) <= 0) { this.phase = 'lost'; this.say('lost', {}); }
          }
        }
      }
      if (!c.gone) this.put(c);
    }
  }

  arrive(c) {
    if (this.phase === 'title') { c.gone = true; return; }
    const n = Math.min(c.d.bite, this.plate);
    this.plate -= n; c.carry = n; c.state = 'carry';
    c.dist = this.trails[c.trail].length - .01;
    if (n) this.say('steal', { c, n });
  }

  // Moths go for the nearest flame and circle it.
  flutter(c, dt, L) {
    let gx = L.x, gy = L.y, best = Math.hypot(c.x - L.x, c.y - L.y), on = 'lamp';
    for (const t of this.things) if (t.type === 'candle' && !t.toppled) {
      const d = Math.hypot(c.x - t.x, c.y - t.y) + .8;
      if (d < best) { best = d; gx = t.x; gy = t.y; on = t.id; }
    }
    const ox = c.x - gx, oy = c.y - gy, m = Math.hypot(ox, oy) || .01;
    const near = m < c.orbit + .7;
    c.circling = near ? on : null;
    if (near && (c.bored = (c.bored || 0) + dt) > 26) {   // nobody scared it: it gives up and leaves
      c.state = 'away'; c.away = 1.5; c.vx = -c.dy * 2; c.vy = c.dx * 2 - 2; c.circling = null; return;
    }
    const a = Math.atan2(oy, ox) + c.spin * (near ? .85 : .25);
    const wob = Math.sin(c.clock * 7 + c.id) * .25;
    const tx = gx + Math.cos(a) * (c.orbit + wob), ty = gy + Math.sin(a) * (c.orbit + wob);
    const sp = c.d.speed * (1 - c.slow) * (c.stun > 0 || c.hold > 0 ? 0 : 1) * (near ? .85 : 1);
    const dx = tx - c.x, dy = ty - c.y, dm = Math.hypot(dx, dy) || 1;
    c.x += dx / dm * Math.min(dm, sp * dt); c.y += dy / dm * Math.min(dm, sp * dt);
    const f = Math.min(1, dt * 8); c.dx += (dx / dm - c.dx) * f; c.dy += (dy / dm - c.dy) * f;
    c.dist = 99;
  }

  // ---- the cat ---------------------------------------------------------------------------------------

  updateCat(dt) {
    const L = this.lamp;
    if (!this.cat && this.catTimes.length && this.waveTime >= this.catTimes[0]) {
      this.catTimes.shift();
      if (this.queue.length || this.critters.some(c => c.state !== 'flee' && c.state !== 'away')) {
        this.cat = { state: 'stalk', t: 0, x: L.x, y: L.y };
        this.say('catStalk', {});
      }
    }
    const k = this.cat;
    if (!k) return;
    k.t += dt;
    if (k.state === 'stalk') {
      const f = 1 - Math.exp(-dt * 5);
      k.x += (L.x - k.x) * f; k.y += (L.y - k.y) * f;
      if (k.t > 2.3) { k.state = 'lock'; k.t = 0; this.say('catLock', { x: k.x, y: k.y }); }
    } else if (k.state === 'lock') {
      if (k.t > .5) { k.state = 'slam'; k.t = 0; this.slam(k); }
    } else if (k.t > .9) this.cat = null;
  }

  slam(k) {
    const R = 1.45, nip = this.has('catnip');
    let n = 0;
    for (const c of this.critters) {
      if (c.state === 'flee' || c.state === 'away') continue;
      if (Math.hypot(c.x - k.x, c.y - k.y) > R + c.r) continue;
      n++;
      c.wash = 1;
      const a = c.d.boss ? c.max * .13 : 70 + c.max * .55;
      if (!this.scare(c, a * (nip ? 2 : 1) + c.d.thick, { cat: true })) c.stun = Math.max(c.stun, 1);
    }
    const hit = [];
    if (!nip) for (const t of this.things) if (Math.hypot(t.x - k.x, t.y - k.y) < R + .1) { t.toppled = 5; hit.push(t); }
    if (Math.hypot(this.lamp.x - k.x, this.lamp.y - k.y) < R) this.lamp.dazed = 1.1;
    this.say('slam', { x: k.x, y: k.y, n, things: hit });
  }

  // ---- saving --------------------------------------------------------------------------------------------

  save() {
    return {
      night: this.night, insomnia: this.insomnia, wave: this.wave, sugar: Math.floor(this.sugar), plate: this.plate, lost: this.lost, best: this.best, scared: this.scared,
      magnets: [...this.magnets], things: this.things.map(t => [t.type, t.cx, t.cy, t.level, t.spent])
    };
  }
  static load(s, seed) {
    const g = new Game(s.night, { magnets: s.magnets, insomnia: s.insomnia, seed });
    g.wave = s.wave; g.sugar = s.sugar; g.plate = s.plate; g.lost = s.lost || 0; g.best = s.best || 0; g.scared = s.scared || 0;
    for (const [type, cx, cy, level, spent] of s.things) if (THINGS[type] && g.free(cx, cy)) g.addThing(type, cx, cy, level, spent);
    return g;
  }
}

// Endless nights. Each wave spends a growing budget on whoever is awake by then.
export function insomniaWave(n, trails) {
  const r = dice(9001 + n * 77), groups = [];
  const price = { ant: 1, beetle: 4, roach: 2.6, moth: 2.4, firefly: 3.4, mouse: 14 };
  const awake = ['ant', 'beetle', ...(n > 1 ? ['roach'] : []), ...(n > 2 ? ['moth'] : []), ...(n > 4 ? ['firefly'] : []), ...(n > 5 ? ['mouse'] : [])];
  let budget = 14 + n * 6.5 + n * n * .22, at = 0;
  const kinds = 1 + Math.min(4, Math.floor(1 + n / 3));
  for (let i = 0; i < kinds && budget > 1; i++) {
    const type = i === 0 && n % 3 !== 2 ? 'ant' : awake[Math.floor(r() * awake.length)];
    const share = i === kinds - 1 ? budget : budget * (.3 + r() * .35);
    const count = Math.max(1, Math.min(type === 'ant' ? 44 : type === 'mouse' ? 7 : 20, Math.round(share / price[type])));
    budget -= count * price[type];
    const gap = { ant: .34, beetle: 1.1, roach: .7, moth: .8, firefly: 1.3, mouse: 3 }[type] * Math.max(.5, 1 - n * .018);
    groups.push([type, count, gap, at, i % trails]);
    at += 2 + r() * 3;
  }
  const rat = n > 0 && (n + 1) % 10 === 0;
  if (rat) groups.push(['rat', 1 + Math.floor(n / 20), 6, 3, 0]);
  const cat = n > 3 && (n % 2 || rat) ? [8, 18, 28, 38, 48].slice(0, rat ? 5 : 2) : undefined;
  return { nerve: 1.4 * Math.pow(1.15, n), groups, cat, meet: rat ? 'rat' : undefined };
}
