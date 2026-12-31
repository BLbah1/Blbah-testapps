// The rules. No drawing in here: everything that happens is put in game.events for the other files to show.

import { W, H, TOWERS, UPDATE, KINDS, ERAS, TESTS } from './data.js';

export const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
const hyp = Math.hypot, RISE = .22, PAY = [1, 1.05, .95, .78, .58];

export class Rand {
  constructor(seed = 1) { this.s = seed >>> 0 || 1; }
  next() { let t = this.s += 0x6D2B79F5; t = Math.imul(t ^ t >>> 15, t | 1); t ^= t + Math.imul(t ^ t >>> 7, t | 61); return ((t ^ t >>> 14) >>> 0) / 4294967296; }
  range(a, b) { return a + (b - a) * this.next(); }
  pick(list) { return list[Math.floor(this.next() * list.length)]; }
}

// ---- finding the way round the blocks on the page ---------------------------------------------------------

const CELL = 0.5, GW = W / CELL, GH = H / CELL, BODY = 0.42;
const NEAR = [[1, 0, 1], [-1, 0, 1], [0, 1, 1], [0, -1, 1], [1, 1, 1.42], [1, -1, 1.42], [-1, 1, 1.42], [-1, -1, 1.42]];

export class Ground {
  constructor(walls) {
    this.walls = walls.map(([x, y, w, h, kind]) => ({ x, y, w, h, kind }));
    this.solid = new Uint8Array(GW * GH);
    for (let j = 0; j < GH; j++) for (let i = 0; i < GW; i++) this.solid[j * GW + i] = this.hits((i + .5) * CELL, (j + .5) * CELL, BODY - .06) ? 1 : 0;
  }
  hits(x, y, r) { return this.walls.some(w => x > w.x - r && x < w.x + w.w + r && y > w.y - r && y < w.y + w.h + r); }
  // can something walk straight from a to b?
  clear(ax, ay, bx, by, r = BODY) {
    const dx = bx - ax, dy = by - ay;
    for (const w of this.walls) {
      let t0 = 0, t1 = 1, ok = true;
      for (const [p, d, lo, hi] of [[ax, dx, w.x - r, w.x + w.w + r], [ay, dy, w.y - r, w.y + w.h + r]]) {
        if (Math.abs(d) < 1e-6) { if (p <= lo || p >= hi) { ok = false; break; } continue; }
        let a = (lo - p) / d, b = (hi - p) / d; if (a > b) [a, b] = [b, a]; if (a > t0) t0 = a; if (b < t1) t1 = b; if (t0 >= t1) { ok = false; break; }
      }
      if (ok) return false;
    }
    return true;
  }
  // push something out of the blocks and back onto the page
  settle(m, r, edge = .3) {
    for (const w of this.walls) {
      const l = w.x - r, t = w.y - r, R = w.x + w.w + r, B = w.y + w.h + r;
      if (m.x > l && m.x < R && m.y > t && m.y < B) { const a = m.x - l, b = R - m.x, c = m.y - t, d = B - m.y, k = Math.min(a, b, c, d); if (k === a) m.x = l; else if (k === b) m.x = R; else if (k === c) m.y = t; else m.y = B; }
    }
    if (edge !== null) { m.x = clamp(m.x, edge, W - edge); m.y = clamp(m.y, edge, H - edge); }
  }
  // the nearest place that is not inside a block
  open(x, y) { const p = { x: clamp(x, .5, W - .5), y: clamp(y, .5, H - .5) }; for (let i = 0; i < 3; i++) this.settle(p, BODY + .02, .5); return p; }
}

// How far every spot on the page is from one place, going round the blocks.
export class Field {
  constructor(ground) { this.g = ground; this.dist = new Float32Array(GW * GH); this.heap = []; }
  aim(x, y) {
    const { dist, g } = this, q = this.heap; dist.fill(1e9); q.length = 0;
    let i = clamp(Math.floor(x / CELL), 0, GW - 1), j = clamp(Math.floor(y / CELL), 0, GH - 1);
    if (g.solid[j * GW + i]) { let best = 1e9, bi = i, bj = j; for (let b = 0; b < GH; b++) for (let a = 0; a < GW; a++) if (!g.solid[b * GW + a]) { const d = (a - i) ** 2 + (b - j) ** 2; if (d < best) { best = d; bi = a; bj = b; } } i = bi; j = bj; }
    // the page is small, so a plain bucket queue does it
    let now = [j * GW + i]; dist[now[0]] = 0;
    while (now.length) { const next = []; for (const k of now) { const a = k % GW, b = (k / GW) | 0, d0 = dist[k]; for (const [dx, dy, c] of NEAR) { const u = a + dx, v = b + dy; if (u < 0 || v < 0 || u >= GW || v >= GH) continue; const m = v * GW + u; if (g.solid[m]) continue; if (dx && dy && (g.solid[b * GW + u] || g.solid[v * GW + a])) continue; if (d0 + c < dist[m] - 1e-4) { dist[m] = d0 + c; next.push(m); } } } now = next; }
    return this;
  }
  at(x, y) { return this.dist[clamp(Math.floor(y / CELL), 0, GH - 1) * GW + clamp(Math.floor(x / CELL), 0, GW - 1)] * CELL; }
  // which way to walk from here
  way(x, y, gx, gy, out) {
    const g = this.g; let tx = gx, ty = gy;
    if (!g.clear(x, y, gx, gy)) {
      let i = clamp(Math.floor(x / CELL), 0, GW - 1), j = clamp(Math.floor(y / CELL), 0, GH - 1), found = false;
      for (let n = 0; n < 26; n++) {
        let best = this.dist[j * GW + i], bi = -1, bj = -1;
        for (const [dx, dy] of NEAR) { const u = i + dx, v = j + dy; if (u < 0 || v < 0 || u >= GW || v >= GH) continue; const d = this.dist[v * GW + u]; if (d < best - 1e-4) { best = d; bi = u; bj = v; } }
        if (bi < 0) break; i = bi; j = bj; const cx = (i + .5) * CELL, cy = (j + .5) * CELL;
        if (g.clear(x, y, cx, cy, BODY - .1)) { tx = cx; ty = cy; found = true; } else if (found) break; else if (n === 0) { tx = cx; ty = cy; }
      }
    }
    const dx = tx - x, dy = ty - y, d = hyp(dx, dy) || 1; out.x = dx / d; out.y = dy / d; return out;
  }
}

// ---- the game ---------------------------------------------------------------------------------------------------

let nextId = 1;
const dir = { x: 0, y: 0 };

export class Game {
  constructor(era, o = {}) {
    const def = o.def || ERAS[era]; this.era = era; this.def = def; this.endless = !!o.endless; this.rand = new Rand(o.seed || 7);
    this.tests = new Set(o.tests || []); this.wave = 0; this.phase = 'build'; this.money = def.money; this.left = def.lives; this.kept = 0; this.lost = 0; this.waste = 0; this.time = 0; this.t = 0;
    this.towers = []; this.cursors = []; this.shots = []; this.events = []; this.queue = []; this.pressed = []; this.best = {};
    this.setWalls(def.walls);
    this.btn = { x: def.start[0], y: def.start[1], vx: 0, vy: 0, tx: def.start[0], ty: def.start[1], going: false, breath: 100, tired: false, hide: 0, hideMax: 1, wait: 0, inv: 0, stuck: 0, grabCd: 0, sure: 0, hover: 0, r: [.72, .66, .58, .52, .46][era] ?? .6 };
    this.seen = { x: this.btn.x, y: this.btn.y }; this.ghost = null; this.blackout = 0; this.trialUsed = false; this.tries = 0;
    if (this.has('slack')) this.left += 3; this.leftMax = this.left;
  }
  has(t) { return this.tests.has(t); }
  setWalls(walls) { this.ground = new Ground(walls); this.field = new Field(this.ground); this.route = new Field(this.ground); this.fieldT = 0; this.aimed = null; }
  say(k, o) { this.events.push(Object.assign({ k }, o)); }
  get waves() { return this.endless ? Infinity : this.def.waves.length; }
  get plan() { return this.waveAt(this.wave); }
  waveAt(n) { return this.endless ? endlessWave(this.era, n) : this.def.waves[n]; }

  // ---- building ----
  // every one you already have makes the next one of its kind dearer
  priceOf(type) { const n = this.towers.reduce((s, t) => s + (t.type === type ? 1 : 0), 0), c = Math.round(TOWERS[type].cost * (1 + n * RISE) / 5) * 5; return this.has('trial') && !this.trialUsed ? Math.round(c / 2) : c; }
  updatePrice(t) { return t.level >= 3 ? 0 : Math.round(TOWERS[t.type].cost * (TOWERS[t.type].prices || UPDATE)[t.level] * (this.has('bulk') ? .8 : 1) / 5) * 5; }
  sellPrice(t) { return Math.round(t.spent * (t.fresh ? 1 : .7)); }
  // towers sit on half units, and need elbow room
  spot(x, y) { return { x: clamp(Math.round(x * 2) / 2, 1, W - 1), y: clamp(Math.round(y * 2) / 2, 1, H - 1) }; }
  free(x, y, except) {
    if (x < .9 || y < .9 || x > W - .9 || y > H - .9 || this.ground.hits(x, y, .62)) return false;
    for (const [gx, gy] of this.gates()) if (hyp(gx - x, gy - y) < 1.9) return false;
    return !this.towers.some(t => t !== except && Math.abs(t.x - x) < 1.45 && Math.abs(t.y - y) < 1.1);
  }
  gates() { return this.def.gates; }
  place(type, x, y) {
    const p = this.spot(x, y), cost = this.priceOf(type); if (this.money < cost || !this.free(p.x, p.y)) return null;
    this.money -= cost; if (this.has('trial')) this.trialUsed = true;
    const t = { id: nextId++, type, x: p.x, y: p.y, level: 1, cool: .5, spent: cost, fresh: true, kills: 0, off: 0, held: [], spin: 0 }; this.towers.push(t); this.say('place', { t }); return t;
  }
  update(t) { const c = this.updatePrice(t); if (!c || this.money < c) return false; this.money -= c; t.spent += c; t.level++; this.say('update', { t }); return true; }
  sell(t) { const back = this.sellPrice(t); this.money += back; this.towers = this.towers.filter(o => o !== t); this.letGo(t); this.say('sell', { t, back }); return back; }
  move(t, x, y) { const p = this.spot(x, y); if (this.phase !== 'build' || !this.free(p.x, p.y, t)) return false; t.x = p.x; t.y = p.y; this.say('moved', { t }); return true; }
  letGo(t) { for (const c of this.cursors) { if (c.held && c.held.t === t) c.held = null; if (c.lure === t) c.lure = null; } t.held = []; }

  // ---- the button ----
  send(x, y) { const b = this.btn, p = this.ground.open(x, y); b.tx = p.x; b.ty = p.y; b.going = hyp(p.x - b.x, p.y - b.y) > .15; this.route.aim(p.x, p.y); if (b.going) this.say('run', { x: p.x, y: p.y }); }
  halt() { this.btn.going = false; }
  // running away on his own: on the title screen, and on the last day
  dodge(list, dt, near = 3.4) {
    const b = this.btn; let d = 1e9; for (const p of list) d = Math.min(d, hyp(p.x - b.x, p.y - b.y)); this.dodgeT = (this.dodgeT || 0) - dt; if (d > near || (this.dodgeT > 0 && b.going)) return d; this.dodgeT = .22; let bs = -1e9, bx = b.x, by = b.y;
    for (let i = 0; i < 30; i++) { const a = i / 15 * Math.PI * 2 + this.rand.next() * .3, r = i < 15 ? 3 : 6, x = b.x + Math.cos(a) * r, y = b.y + Math.sin(a) * r; if (x < .8 || y < .8 || x > W - .8 || y > H - .8 || this.ground.hits(x, y, BODY)) continue; let m = 9, way = 9; for (const p of list) { m = Math.min(m, hyp(p.x - x, p.y - y)); way = Math.min(way, hyp(p.x - (b.x * .7 + x * .3), p.y - (b.y * .7 + y * .3))); } const edge = Math.min(x, y, W - x, H - y), s = Math.min(m, 7) + Math.min(way, 3) * 1.6 + Math.min(edge, 2.5) * .7 + (this.ground.clear(b.x, b.y, x, y) ? 1.2 : -1) + this.rand.next() * .5; if (s > bs) { bs = s; bx = x; by = y; } }
    if (bs > -1e8) this.send(bx, by); return d;
  }
  get hideTime() { return 3 + (this.has('grey') ? 1.5 : 0); }
  get hideWait() { return 22 * (this.has('eight') ? .7 : 1); }
  hide() { const b = this.btn; if (this.phase !== 'wave' || b.hide > 0 || b.wait > 0) return false; b.hide = b.hideMax = this.hideTime; b.wait = this.hideWait; b.stuck = 0; b.going = false; this.seen = { x: b.x, y: b.y }; for (const c of this.cursors) { c.hover = 0; if (c.type === 'grab') c.holding = 0; } this.say('hide', { x: b.x, y: b.y }); return true; }

  // ---- waves ----
  start() {
    if (this.phase !== 'build') return; const w = this.plan; this.phase = 'wave'; this.t = 0; this.now = w; this.blackout = 0; this.y2kDone = false; this.btn.breath = 100; this.btn.sure = this.has('sure') ? 1 : 0; this.btn.wait = Math.min(this.btn.wait, 0); this.trialUsed = this.trialUsed && !this.has('trial');
    for (const t of this.towers) { t.fresh = false; t.cool = Math.min(t.cool, .4); t.held = []; t.off = 0; }
    this.queue = []; for (const [type, n, gap, at, gate] of w.groups) for (let i = 0; i < n; i++) this.queue.push({ type, at: at + i * gap, gate }); this.queue.sort((a, b) => a.at - b.at);
    this.say('wave', { n: this.wave, meet: w.meet });
  }
  spawn(type, gate, o = {}) {
    const k = KINDS[type], g = this.gates()[gate % this.gates().length], side = this.rand.range(-1.1, 1.1) * (k.r > .5 ? .4 : 1), grit = o.grit ?? (this.now ? this.now.grit : 1);
    // every time you're fired in the same month, people come back a little more tired
    const hp = Math.max(.55, Math.pow(.92, this.tries)) * k.hp * (type === 'law' || type === 'mom' ? (this.endless ? grit / 24 : 1) : grit);
    const c = { id: nextId++, type, x: g[0] - g[2] * .9 + (g[2] ? 0 : side), y: g[1] - g[3] * .9 + (g[3] ? 0 : side), in: { x: g[2], y: g[3] }, vx: 0, vy: 0, hp, max: hp, r: k.r, base: k.speed * this.rand.range(.93, 1.07), beat: this.rand.range(0, 6), rate: this.rand.range(5.2, 7.4), wander: this.rand.range(0, 6.28), kx: 0, ky: 0, frozen: 0, slow: 1, hover: 0, held: null, lure: null, clicks: 0, wise: {}, free: 0, turn: 0, shield: k.shield ? Math.round(k.shield * (1 + this.era * .15)) : 0, cd: this.rand.range(.4, 1.6), mode: '', modeT: 0, holding: 0, stun: 0, age: 0 };
    c.shieldMax = c.shield; if (type === 'mom' && this.spareMom) c.spared = true; this.cursors.push(c); this.say('spawn', { c }); return c;
  }

  // someone loses patience
  hurt(c, d, by, soft) {
    if (c.gone || c.spared) return; const T = by && by.type;
    if (c.shield > 0 && (T === 'popup' || T === 'cookie' || T === 'ai')) { c.shield--; this.say('shield', { c, left: c.shield }); return; }
    if (T === 'popup' || T === 'cookie') { if (this.has('blink')) d *= 1.25; }
    if ((c.frozen > 0 || c.held) && this.has('music')) d *= 1.4; if (c.frozen > 0 && c.icy) d *= 2;
    d = Math.min(d, c.hp); c.hp -= d; if (by && by.id) by.done = (by.done || 0) + d; if (!soft) this.say('hit', { c, d, by });
    if (this.has('double') && !soft && !KINDS[c.type].heavy && this.rand.next() < .1) c.turn = .9;
    if (c.hp <= .001) this.quit(c, by);
  }
  quit(c, by) {
    c.gone = true; const pay = Math.round(KINDS[c.type].pay * PAY[this.era] * (this.has('price') ? 1.25 : 1)); this.money += pay; this.kept++; if (by && by.kills !== undefined) by.kills++; if (by && by.type) this.best[by.type] = (this.best[by.type] || 0) + 1;
    this.say('quit', { c, pay, by });
    if (this.has('friend')) for (const o of this.cursors) if (!o.gone && o !== c && !o.in && hyp(o.x - c.x, o.y - c.y) < 1.7) { o.hp -= Math.min(o.hp - .5, c.max * .16); o.nudge = .2; }
  }
  press(c) {
    const b = this.btn; if (this.open) { c.gone = true; this.lost++; this.say('press', { c, n: 0 }); return; } // the last day: everybody may leave
    if (b.sure > 0) { b.sure--; b.inv = .9; c.stun = 1.6; c.hover = 0; this.shove(b.x, b.y, 2.6, 2.4); this.say('sure', { c }); return; }
    const law = c.type === 'law', n = Math.min(this.left, KINDS[c.type].takes); this.left -= n; if (!law) { this.lost++; c.gone = true; } b.inv = law ? 2.4 : 1.3; b.stuck = 0; b.breath = Math.max(b.breath, 55); b.tired = false; this.shove(b.x, b.y, 3, 2.7); if (law) { c.stun = 3; c.hover = 0; c.cd = Math.max(c.cd, 4); } this.say('press', { c, n });
    if (this.left <= 0) { this.phase = 'lost'; this.say('lost', {}); }
  }
  shove(x, y, r, push) { for (const c of this.cursors) { if (c.gone || c.in) continue; const dx = c.x - x, dy = c.y - y, d = hyp(dx, dy); if (d < r) this.knock(c, dx / (d || 1), dy / (d || 1), push); } }
  knock(c, dx, dy, push) { const k = push * (KINDS[c.type].heavy || 1) * 5.2; c.kx = dx * k; c.ky = dy * k; c.hover = 0; if (c.mode) { c.mode = ''; c.cd = 1.4; } if (c.holding) { c.holding = 0; this.btn.stuck = 0; } }

  // ---- one step of time ----
  step(dt) {
    this.time += dt; const b = this.btn;
    if (this.phase === 'wave') {
      this.t += dt; while (this.queue.length && this.queue[0].at <= this.t) { const q = this.queue.shift(); this.spawn(q.type, q.gate); }
      if (this.now.y2k && !this.y2kDone && this.t >= this.now.y2k) { this.y2kDone = true; this.blackout = 4; this.say('y2k', {}); }
      if (this.blackout > 0) { this.blackout -= dt; if (this.blackout <= 0) this.say('reboot', {}); }
    }
    this.moveButton(dt);
    if ((this.fieldT -= dt) <= 0) { const g = b.hide > 0 ? this.seen : b; if (!this.aimed || hyp(this.aimed.x - g.x, this.aimed.y - g.y) > .4) { this.field.aim(g.x, g.y); this.aimed = { x: g.x, y: g.y }; } this.fieldT = .1; }
    this.moveCursors(dt); if (this.phase !== 'lost') this.runTowers(dt); this.moveShots(dt);
    if (this.cursors.some(c => c.gone)) this.cursors = this.cursors.filter(c => !c.gone);
    if (this.phase === 'wave' && !this.queue.length && !this.cursors.length) {
      const bonus = Math.round((35 + this.wave * 9) * (1 + this.era * .4) * (this.has('annual') ? 1.34 : 1) / 5) * 5; this.money += bonus; this.wave++; this.tries = 0; this.shots = []; this.ghost = null; for (const t of this.towers) { t.off = 0; t.held = []; } b.hide = 0; b.wait = 0; b.stuck = 0; b.breath = 100; b.tired = false;
      if (this.wave >= this.waves) { this.phase = 'won'; this.say('won', { bonus }); } else { this.phase = 'build'; this.say('waveEnd', { bonus }); }
    }
  }

  moveButton(dt) {
    const b = this.btn; b.inv = Math.max(0, b.inv - dt); b.grabCd = Math.max(0, b.grabCd - dt); b.hover = 0;
    if (b.wait > 0 && b.hide <= 0) { b.wait = Math.max(0, b.wait - dt); if (!b.wait) this.say('canHide', {}); }
    if (b.hide > 0) { b.hide -= dt; if (b.hide <= 0) { b.hide = 0; b.inv = Math.max(b.inv, .75); this.say('unhide', { x: b.x, y: b.y }); } }
    if (b.stuck > 0) { b.stuck -= dt; }
    let vx = 0, vy = 0; const work = this.phase === 'wave';
    if (b.going && b.stuck <= 0) {
      const d = hyp(b.tx - b.x, b.ty - b.y); if (d < .12) b.going = false;
      else {
        const sneaking = b.hide > 0, speed = (sneaking ? 1.7 : b.tired ? 2 : 5.4) * (this.has('shoes') ? 1.18 : 1) * (work ? 1 : 1.15);
        this.route.way(b.x, b.y, b.tx, b.ty, dir); const s = Math.min(speed, d * 9); vx = dir.x * s; vy = dir.y * s;
        if (work && !sneaking && !b.tired) { b.breath -= 28 * dt; if (b.breath <= 0) { b.breath = 0; b.tired = true; this.say('tired', {}); } }
      }
    }
    const k = 1 - Math.exp(-16 * dt); b.vx += (vx - b.vx) * k; b.vy += (vy - b.vy) * k; if (b.stuck > 0) b.vx = b.vy = 0;
    b.x += b.vx * dt; b.y += b.vy * dt; this.ground.settle(b, BODY - .04, .55);
    if (!work) b.breath = Math.min(100, b.breath + 60 * dt); else if (!b.going || b.tired || b.hide > 0) b.breath = Math.min(100, b.breath + (b.going ? 10 : 14) * (this.has('nap') ? 1.85 : 1) * dt);
    if (b.tired && b.breath >= 38) { b.tired = false; this.say('rested', {}); }
  }

  moveCursors(dt) {
    const b = this.btn, list = this.cursors, hidden = b.hide > 0; const busy = this.phase === 'lost';
    if (this.ghost) { const g = this.ghost; g.t -= dt; g.a += dt * .9; const nx = g.x + Math.cos(g.a) * 2.3 * dt, ny = g.y + Math.sin(g.a) * 2.3 * dt; g.x = nx; g.y = ny; this.ground.settle(g, BODY, .7); if (g.t <= 0) { this.ghost = null; this.say('ghostEnd', { x: g.x, y: g.y }); } }
    for (const c of list) {
      if (c.gone) continue; const k = KINDS[c.type]; c.age += dt; if (this.phase === 'wave') this.waste += dt; c.nudge = Math.max(0, (c.nudge || 0) - dt); c.lost = false; c.hurry = c.type === 'law' || c.type === 'mom' ? Math.max(0, c.age - 90) / 70 : clamp((c.age - 15) / 22, 0, 1) * 1.1 + Math.max(0, c.age - 60) / 40; // the longer they look, the faster they go
      // knocked back: slide, and nothing else
      if (Math.abs(c.kx) + Math.abs(c.ky) > .4) { c.x += c.kx * dt; c.y += c.ky * dt; const f = Math.exp(-5.2 * dt); c.kx *= f; c.ky *= f; c.vx = c.kx; c.vy = c.ky; if (!c.in) this.ground.settle(c, Math.min(c.r, BODY)); continue; }
      c.kx = c.ky = 0;
      if (c.in) { c.x += c.in.x * c.base * 1.5 * dt; c.y += c.in.y * c.base * 1.5 * dt; c.vx = c.in.x * c.base; c.vy = c.in.y * c.base; if (c.x > .5 && c.x < W - .5 && c.y > .5 && c.y < H - .5) c.in = null; continue; }
      if (c.stun > 0) { c.stun -= dt; c.vx = c.vy = 0; continue; }
      if (c.frozen > 0) { c.frozen -= dt; c.vx = c.vy = 0; if (c.frozen <= 0) { c.icy = false; } continue; }
      if (c.held) { c.vx = c.vy = 0; continue; }
      // where to?
      let gx, gy, speed = c.base * c.slow * (1 + c.hurry) * (this.open ? Math.max(1.7, 2.3 / c.base) : 1), chasing = false;
      if (c.lure) { gx = c.lure.x; gy = c.lure.y + .62; const d = hyp(gx - c.x, gy - c.y); if (d < .75 + c.r * .5) { c.vx = c.vy = 0; c.modeT -= dt; if (c.modeT <= 0) { c.modeT = .72; c.clicks--; const t = c.lure, L = t.level - 1; this.say('click', { c, t }); this.hurt(c, TOWERS.fake.hit[L], t); if (c.gone) continue; if (c.clicks <= 0) { c.wise[t.id] = this.time + 11; c.lure = null; this.say('wise', { c }); } } continue; } }
      else if (this.ghost && c.fan === this.ghost.id) { gx = this.ghost.x; gy = this.ghost.y; }
      else if (hidden) { c.lost = true; const a = c.wander + this.time * 1.3, rr = 1 + (c.id % 5) * .42; gx = this.seen.x + Math.cos(a) * rr; gy = this.seen.y + Math.sin(a) * rr; speed *= .72; }
      else { gx = b.x; gy = b.y; chasing = true; }
      const db = hyp(b.x - c.x, b.y - c.y);
      if (c.turn > 0) { c.turn -= dt; gx = c.x * 2 - gx; gy = c.y * 2 - gy; c.lost = true; chasing = false; }
      // people move a mouse in little darts, not at one steady speed
      c.beat += c.rate * dt; let pulse = .62 + .76 * Math.max(0, Math.sin(c.beat)); if (k.heavy) pulse = .84 + .32 * Math.max(0, Math.sin(c.beat * .55));
      // the kinds that do something of their own
      if (c.type === 'hand' && !this.open) {
        c.cd -= dt;
        if (c.mode === 'point') { c.modeT -= dt; c.vx = c.vy = 0; if (c.modeT > .16 && chasing) { const d = db || 1; c.dx = (b.x - c.x) / d; c.dy = (b.y - c.y) / d; } if (c.modeT <= 0) { c.mode = 'dash'; c.modeT = .4; this.say('dash', { c }); } continue; }
        if (c.mode === 'dash') { c.modeT -= dt; const s = 9.4 * c.slow; c.x += c.dx * s * dt; c.y += c.dy * s * dt; c.vx = c.dx * s; c.vy = c.dy * s; this.ground.settle(c, .36); if (c.modeT <= 0) { c.mode = ''; c.cd = 2.6; c.stun = .55; } if (chasing || !hidden) this.touch(c, dt * 3, db); continue; }
        if (chasing && c.cd <= 0 && db < 4.6 && db > 1 && this.ground.clear(c.x, c.y, b.x, b.y, .3)) { c.mode = 'point'; c.modeT = .62; const d = db || 1; c.dx = (b.x - c.x) / d; c.dy = (b.y - c.y) / d; this.say('point', { c }); continue; }
      }
      if (c.type === 'lag') { c.cd -= dt; if (c.cd <= 0 && c.slow > .3) { c.cd = k.blink * this.rand.range(.85, 1.2); this.field.way(c.x, c.y, gx, gy, dir); const j = Math.min(k.jump * Math.max(.6, c.slow), Math.max(.1, hyp(gx - c.x, gy - c.y) - .5)), ox = c.x, oy = c.y; c.x += dir.x * j; c.y += dir.y * j; this.ground.settle(c, c.r); this.say('blink', { c, ox, oy }); } }
      if (c.holding > 0) { c.holding -= dt; c.vx = c.vy = 0; if (c.holding <= 0) { c.stun = 1.5; c.cd = 6; } continue; }
      if (c.type === 'law') { c.cd -= dt; if (c.cd <= 0) this.stamp(c); }
      if (c.type === 'grab') c.cd -= dt;
      // walk
      if (this.ground.clear(c.x, c.y, gx, gy, Math.min(c.r, BODY))) { const d = hyp(gx - c.x, gy - c.y) || 1; dir.x = (gx - c.x) / d; dir.y = (gy - c.y) / d; } else this.field.way(c.x, c.y, gx, gy, dir);
      const s = speed * pulse, kk = 1 - Math.exp(-9 * dt); c.vx += (dir.x * s - c.vx) * kk; c.vy += (dir.y * s - c.vy) * kk;
      if (chasing && db < c.r + b.r * .62) { c.vx *= .3; c.vy *= .3; }
      c.x += c.vx * dt; c.y += c.vy * dt; this.ground.settle(c, Math.min(c.r, BODY));
      if (!busy && !hidden && !(c.turn > 0)) this.touch(c, dt, db);
    }
    // elbow room
    for (let i = 0; i < list.length; i++) { const a = list[i]; if (a.gone || a.in) continue; for (let j = i + 1; j < list.length; j++) { const c = list[j]; if (c.gone || c.in) continue; const dx = c.x - a.x, dy = c.y - a.y, r = (a.r + c.r) * .96; if (Math.abs(dx) > r || Math.abs(dy) > r) continue; const d = hyp(dx, dy); if (d >= r) continue; const p = Math.min(.12, (r - d) * .5 * Math.min(1, 9 * dt)), ux = d > .001 ? dx / d : .7, uy = d > .001 ? dy / d : .7, ma = KINDS[a.type].heavy ? .15 : 1, mc = KINDS[c.type].heavy ? .15 : 1; const fa = a.held || a.frozen > 0 ? 0 : ma, fc = c.held || c.frozen > 0 ? 0 : mc; a.x -= ux * p * fa; a.y -= uy * p * fa; c.x += ux * p * fc; c.y += uy * p * fc; }
      for (const t of this.towers) { const dx = a.x - t.x, dy = a.y - t.y, r = .55 + a.r * .6; if (Math.abs(dx) > r || Math.abs(dy) > r) continue; const d = hyp(dx, dy); if (d < r && !a.held) { const p = (r - d) * Math.min(1, 7 * dt); a.x += dx / (d || 1) * p; a.y += dy / (d || 1) * p; } } }
  }
  // a cursor over the button: first it hovers, then it clicks
  touch(c, dt, db) {
    const b = this.btn; if (b.hide > 0 || b.inv > 0) { c.hover = 0; return; }
    if (db < c.r + b.r + (this.open ? .25 : 0)) {
      if (this.open) { this.press(c); return; }
      if (c.type === 'grab') { if (c.cd <= 0 && b.grabCd <= 0) { c.holding = 1.9; b.stuck = 1.9; b.going = false; b.grabCd = 6.5; b.vx = b.vy = 0; this.say('grab', { c }); } return; }
      c.hover += dt; b.hover = Math.max(b.hover, c.hover / .36); if (c.hover >= .36) this.press(c);
    } else c.hover = Math.max(0, c.hover - dt * 2.5);
  }
  stamp(c) { // the regulator closes the nearest tower that is still open
    let best = 1e9, t = null; for (const o of this.towers) { if (o.off > 0) continue; const d = hyp(o.x - c.x, o.y - c.y); if (d < best) { best = d; t = o; } } c.cd = c.hp < c.max * .4 ? 4.2 : 6; if (!t || best > 7) return; t.off = 11; this.letGo(t); c.stun = .7; this.say('stamp', { c, t });
  }

  // ---- towers at work ----
  runTowers(dt) {
    const list = this.cursors, b = this.btn;
    for (const c of list) c.slow = 1;
    for (const t of this.towers) {
      const T = TOWERS[t.type], L = t.level - 1, R = T.range[L] * (t.type === 'terms' && this.has('print') ? 1.13 : 1);
      if (t.off > 0) { t.off -= dt; if (t.off <= 0) this.say('open', { t }); continue; }
      if (this.blackout > 0) continue;
      const near = c => !c.gone && !c.in && !c.spared && hyp(c.x - t.x, c.y - t.y) < R + c.r * .5; t.cool -= dt;
      if (t.type === 'terms') {
        t.spin += dt; const s = T.slow[L] * (this.has('print') ? .85 : 1), again = L === 2 && t.spin > 3.4; if (again) t.spin = 0;
        for (const c of list) if (near(c)) { c.slow = Math.min(c.slow, KINDS[c.type].cold ? 1 - (1 - s) * .5 : s); this.hurt(c, T.drain[L] * dt, t, true); if (again && !c.gone && !c.held && !KINDS[c.type].heavy) { c.stun = Math.max(c.stun, .6); this.say('reread', { c }); } }
        if (again && list.some(near)) this.say('reprint', { t });
      } else if (t.type === 'popup') {
        if (t.cool <= 0) { const got = list.filter(near); if (got.length) { got.sort((p, q) => hyp(p.x - b.x, p.y - b.y) - hyp(q.x - b.x, q.y - b.y)); const n = L === 2 ? 3 : 1; for (let i = 0; i < Math.min(n, got.length); i++) this.shoot(t, got[i], T.hit[L] * (i ? .5 : 1), 11); t.cool = T.every[L]; } }
      } else if (t.type === 'captcha') {
        const time = T.hold[L] * (this.has('smallx') ? 1.3 : 1);
        t.held = t.held.filter(h => { const c = h.c; if (c.gone) return false; if (c.held !== h) return false; h.left -= dt; this.hurt(c, T.drain[L] * dt, t, true); if (c.gone) return false; if (h.left <= 0) { c.held = null; c.free = this.time + 4.5; this.say('letgo', { c, t }); return false; } return true; });
        if (t.cool <= 0 && t.held.length < T.slots[L]) { let best = null; for (const c of list) if (near(c) && !c.held && c.free < this.time && c.type !== 'law' && (!best || c.hp > best.hp || (KINDS[c.type].cold && !KINDS[best.type].cold))) best = c; if (best) { const c = best; if (KINDS[c.type].cold) { this.say('bot', { c, t }); this.quit(c, t); t.cool = .3; } else { const h = { c, t, left: time, total: time }; c.held = h; c.lure = null; c.mode = ''; if (c.holding) { c.holding = 0; b.stuck = 0; } t.held.push(h); t.cool = .35; this.say('hold', { c, t, time }); } } }
      } else if (t.type === 'fake') {
        const n = list.reduce((s, c) => s + (c.lure === t ? 1 : 0), 0); if (n < T.slots[L]) { let k = n; for (const c of list) { if (k >= T.slots[L]) break; if (near(c) && !c.lure && !c.held && c.type !== 'law' && !(c.wise[t.id] > this.time) && c.mode !== 'dash') { c.lure = t; c.clicks = Math.round(T.clicks[L] * (this.has('smallx') ? 1.3 : 1) + .01); c.modeT = .3; c.mode = ''; k++; this.say('lure', { c, t }); } } }
        t.busy = n;
      } else if (t.type === 'spinner') {
        if (t.cool <= 0) { const got = list.filter(near); if (got.length > 1 || (got.length && got.some(c => hyp(c.x - b.x, c.y - b.y) < 3 || KINDS[c.type].heavy))) { const f = T.freeze[L] * (this.has('ticked') ? 1.35 : 1); for (const c of got) { if (c.type !== 'law') { c.frozen = Math.max(c.frozen, f * (KINDS[c.type].heavy ? .6 : 1)); c.icy = L === 2; c.mode = ''; c.hover = 0; if (c.holding) { c.holding = 0; b.stuck = 0; } } this.hurt(c, T.hit[L], t); } t.cool = T.every[L]; this.say('freeze', { t, r: R, f }); } }
      } else if (t.type === 'puppy') {
        if (t.cool <= 0) { let best = null; for (const c of list) if (near(c) && !KINDS[c.type].cold && (!best || c.hp > best.hp)) best = c; if (best) { this.shoot(t, best, T.hit[L], 14); t.cool = T.every[L] * (this.has('urgent') ? .75 : 1); } }
      } else if (t.type === 'cookie') {
        if (t.cool <= 0) { const got = list.filter(near); if (got.length) { let best = 0, a = 0; for (const c of got) { const q = Math.atan2(c.y - t.y, c.x - t.x), ux = Math.cos(q), uy = Math.sin(q); let n = 0; for (const o of got) { const dx = o.x - t.x, dy = o.y - t.y; if (dx * ux + dy * uy > 0 && Math.abs(dx * uy - dy * ux) < .75 + o.r * .5) n++; } if (n > best) { best = n; a = q; } } this.shots.push({ kind: 'cookie', t, x: t.x, y: t.y, dx: Math.cos(a), dy: Math.sin(a), gone: 0, reach: R + 1, hit: T.hit[L], met: new Set(), back: L === 2, id: nextId++ }); t.cool = T.every[L]; this.say('cookie', { t, a, s: this.shots[this.shots.length - 1] }); } }
      } else if (t.type === 'offer') {
        if (t.cool <= 0) { const got = list.filter(near); if (got.length > 1 || (got.length && got.some(c => hyp(c.x - b.x, c.y - b.y) < 3.4))) { for (const c of got) { this.hurt(c, T.hit[L], t); if (c.gone) continue; let dx = c.x - b.x, dy = c.y - b.y, d = hyp(dx, dy); if (d < .5) { dx = c.x - t.x; dy = c.y - t.y; d = hyp(dx, dy); } c.held = null; c.lure = null; this.knock(c, dx / (d || 1), dy / (d || 1), T.push[L]); if (L === 2 && !KINDS[c.type].heavy) c.turn = 1.6; } t.cool = T.every[L] * (this.has('urgent') ? .75 : 1); this.say('offer', { t, r: R }); } }
      } else if (t.type === 'ai') {
        if (t.cool <= 0) { const got = list.filter(near); if (got.length) { got.sort((p, q) => hyp(p.x - b.x, p.y - b.y) - hyp(q.x - b.x, q.y - b.y)); const path = [got[0]], used = new Set(path); let last = got[0]; while (path.length < T.chain[L]) { let bd = 2.7, n = null; for (const c of list) if (!c.gone && !c.in && !used.has(c)) { const d = hyp(c.x - last.x, c.y - last.y); if (d < bd) { bd = d; n = c; } } if (!n) break; path.push(n); used.add(n); last = n; } this.say('chain', { t, path: path.map(c => ({ x: c.x, y: c.y, id: c.id })) }); path.forEach((c, i) => this.hurt(c, T.hit[L] * Math.pow(.92, i), t)); t.cool = T.every[L]; } }
        if (L === 2) { t.dream = (t.dream ?? 3) - dt; if (t.dream <= 0 && !this.ghost && list.length > 5) { t.dream = 11; const p = this.ground.open(t.x + this.rand.range(-2, 2), t.y + this.rand.range(-2, 2)); this.ghost = { id: nextId++, x: p.x, y: p.y, t: 5, a: this.rand.range(0, 6.28) }; let n = 0; for (const c of list) if (!c.gone && !c.in && c.type !== 'law' && c.type !== 'mom' && hyp(c.x - p.x, c.y - p.y) < 6.5 && n < 16) { c.fan = this.ghost.id; n++; } this.say('ghost', { g: this.ghost, t }); } }
      }
    }
  }
  shoot(t, c, hit, speed) { const d = hyp(c.x - t.x, c.y - t.y), s = { kind: t.type, t, c, x: t.x, y: t.y, hit, left: .12 + d / speed, total: .12 + d / speed, id: nextId++ }; this.shots.push(s); this.say('shot', { s }); }
  moveShots(dt) {
    let done = false;
    for (const s of this.shots) {
      if (s.kind === 'cookie') {
        const v = 7.6 * dt; s.x += s.dx * v; s.y += s.dy * v; s.gone += v;
        for (const c of this.cursors) if (!c.gone && !c.in && !s.met.has(c.id) && hyp(c.x - s.x, c.y - s.y) < .72 + c.r * .6) { s.met.add(c.id); this.hurt(c, s.hit, s.t); }
        if (s.gone >= s.reach || s.x < -.6 || s.y < -.6 || s.x > W + .6 || s.y > H + .6) { if (s.back) { s.back = false; s.dx *= -1; s.dy *= -1; s.reach = s.gone; s.gone = 0; s.met.clear(); } else { s.done = done = true; this.say('crumbs', { x: s.x, y: s.y, s }); } }
      } else { s.left -= dt; if (s.left <= 0) { s.done = done = true; const c = s.c; if (!c.gone) { this.hurt(c, s.hit, s.t); if (s.kind === 'puppy' && s.t.level === 3) for (const o of this.cursors) if (o !== c && !o.gone && !o.in && !KINDS[o.type].cold && hyp(o.x - c.x, o.y - c.y) < 1.7) this.hurt(o, s.hit * .5, s.t); } } }
    }
    if (done) this.shots = this.shots.filter(s => !s.done);
  }

  // ---- keeping your place ----
  save() { return { v: 1, era: this.era, endless: this.endless, wave: this.wave, money: this.money, left: this.left, leftMax: this.leftMax, kept: this.kept, lost: this.lost, waste: this.waste, tries: this.tries, best: this.best, tests: [...this.tests], btn: [this.btn.x, this.btn.y], towers: this.towers.map(t => [t.type, t.level, t.x, t.y, t.spent, t.kills, t.fresh ? 1 : 0]) }; }
  static load(s, seed) {
    const g = new Game(s.era, { endless: s.endless, tests: s.tests, seed }); Object.assign(g, { wave: s.wave, money: s.money, left: s.left, leftMax: s.leftMax ?? g.leftMax, kept: s.kept, lost: s.lost, waste: s.waste, tries: s.tries || 0, best: s.best || {} });
    for (const [type, level, x, y, spent, kills, fresh] of s.towers) g.towers.push({ id: nextId++, type, x, y, level, cool: .5, spent, fresh: !!fresh, kills, off: 0, held: [], spin: 0 });
    if (s.btn) { g.btn.x = g.btn.tx = s.btn[0]; g.btn.y = g.btn.ty = s.btn[1]; g.seen = { x: s.btn[0], y: s.btn[1] }; } return g;
  }
}

// Auto-renew: months that never stop coming.
export function endlessWave(era, n) {
  const r = new Rand(era * 1000 + n * 77 + 5), gates = ERAS[era].gates.length, grit = [.9, 1.25, 1.7, 2.7, 3.8][era] * Math.pow(1.165, n) * (1 + n * .075), kinds = ['arrow', 'lag', 'hand', 'big', 'block', 'grab', 'bot'].slice(0, clamp(2 + era + Math.floor(n / 3), 2, 7));
  const size = { arrow: 12, lag: 6, hand: 5, big: 2, block: 6, grab: 3, bot: 18 }, gap = { arrow: .6, lag: 1.1, hand: 1.2, big: 2.6, block: .9, grab: 1.7, bot: .26 }, groups = [], parts = n % 10 === 9 ? 3 : 2 + Math.min(4, Math.floor(n / 2.5));
  let at = 0; for (let i = 0; i < parts; i++) { const k = i === 0 ? r.pick(['arrow', 'arrow', kinds[kinds.length - 1]]) : r.pick(kinds), m = Math.round(size[k] * (1 + n * .11) * r.range(.8, 1.2)); groups.push([k, Math.min(m, 60), gap[k] / (1 + n * .06), at, Math.floor(r.next() * gates)]); at += r.range(2, 5.5); }
  if (n % 10 === 9) groups.push(['law', 1, 1, 2, 0]); return { grit, groups };
}
