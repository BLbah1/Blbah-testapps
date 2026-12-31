// The manager. He is made of cardboard, and he only moves when nobody is looking.
import { HIT, sub, dot, len, unit, clamp } from './sim.js';
import { isPhysical } from './words.js';

const V = (x = 0, y = 0, z = 0) => ({ x, y, z });
const CELL = 0.5,
  R_ = 0.42;

/** where he can walk: squares of floor with nothing in the way */
export class Floor {
  constructor(still, lo, hi, y = 0) {
    this.lo = lo;
    this.y = y;
    const w = (this.w = Math.ceil((hi.x - lo.x) / CELL)),
      h = (this.h = Math.ceil((hi.z - lo.z) / CELL));
    this.free = new Uint8Array(w * h).fill(1);
    for (const [x, by, z, a, b, c, t] of still) {
      if (by + b < y + 0.3 || by - b > y + 1.7) continue;
      const co = Math.cos(t),
        si = Math.sin(t),
        r = Math.hypot(a, c) + R_;
      const x0 = Math.max(0, Math.floor((x - r - lo.x) / CELL)),
        x1 = Math.min(w - 1, Math.floor((x + r - lo.x) / CELL)),
        z0 = Math.max(0, Math.floor((z - r - lo.z) / CELL)),
        z1 = Math.min(h - 1, Math.floor((z + r - lo.z) / CELL));
      for (let j = z0; j <= z1; j++)
        for (let i = x0; i <= x1; i++) {
          const px = lo.x + (i + 0.5) * CELL - x,
            pz = lo.z + (j + 0.5) * CELL - z;
          const lx = px * co - pz * si,
            lz = px * si + pz * co;
          if (Math.abs(lx) < a + R_ && Math.abs(lz) < c + R_) this.free[j * w + i] = 0;
        }
    }
  }
  cell(p) {
    const i = clamp(Math.floor((p.x - this.lo.x) / CELL), 0, this.w - 1),
      j = clamp(Math.floor((p.z - this.lo.z) / CELL), 0, this.h - 1);
    return j * this.w + i;
  }
  point(c) {
    return V(this.lo.x + ((c % this.w) + 0.5) * CELL, this.y, this.lo.z + (Math.floor(c / this.w) + 0.5) * CELL);
  }
  nearest(c) {
    if (this.free[c]) return c;
    const w = this.w,
      x = c % w,
      z = (c / w) | 0;
    for (let r = 1; r < 14; r++)
      for (let j = -r; j <= r; j++)
        for (let i = -r; i <= r; i++)
          if (Math.max(Math.abs(i), Math.abs(j)) === r) {
            const a = x + i,
              b = z + j;
            if (a >= 0 && b >= 0 && a < w && b < this.h && this.free[b * w + a]) return b * w + a;
          }
    return c;
  }
  /** the way from a to b, as squares; a plain flood from b */
  path(a, b, block) {
    const { w, h, free } = this,
      s = this.nearest(this.cell(a)),
      e = this.nearest(this.cell(b));
    const from = new Int32Array(w * h).fill(-1);
    let q = [e];
    from[e] = e;
    while (q.length) {
      const n = [];
      for (const c of q) {
        if (c === s) {
          const out = [c];
          let k = c;
          while (k !== e) {
            k = from[k];
            out.push(k);
          }
          return out;
        }
        const x = c % w,
          z = (c / w) | 0;
        for (const [i, j] of [
          [1, 0],
          [-1, 0],
          [0, 1],
          [0, -1],
          [1, 1],
          [1, -1],
          [-1, 1],
          [-1, -1],
        ]) {
          const a_ = x + i,
            b_ = z + j;
          if (a_ < 0 || b_ < 0 || a_ >= w || b_ >= h) continue;
          const k = b_ * w + a_;
          if (from[k] >= 0 || !free[k] || (block && block[k]) || (i && j && (!free[z * w + a_] || !free[b_ * w + x]))) continue;
          from[k] = c;
          n.push(k);
        }
      }
      q = n;
    }
    return null;
  }
}

export class Manager {
  constructor(game, floor, p, yaw = 0, o = {}) {
    this.g = game;
    this.floor = floor;
    this.p = V(p.x, p.y, p.z);
    this.yaw = yaw;
    this.start = { p: V(p.x, p.y, p.z), yaw };
    this.speed = o.speed || 3.1;
    this.reach = o.reach || 1.05;
    this.on = false;
    this.seen = true;
    this.pose = 0;
    this.wordT = 0;
    this.word = null;
    this.h = 1.86;
    this.k = 1;
    this.wait = 0;
    this.lit = o.lit || (() => true);
    this.lift = 0;
    this.near = 99;
    this.moved = 0;
    this.calm = 0;
    this.grace = o.grace ?? 0.35;
    const { sim } = game,
      R = sim.R;
    this.id = 'manager';
    this.name = 'manager';
    this.body = sim.world.createRigidBody(R.RigidBodyDesc.kinematicPositionBased().setTranslation(p.x, p.y + 0.93, p.z));
    this.col = sim.world.createCollider(R.ColliderDesc.cuboid(0.34, 0.93, 0.05).setCollisionGroups(HIT.man), this.body);
    sim.colOf.set(this.col.handle, this);
    sim.of.set(this.body.handle, this);
    this.label = null;
  }
  get pos() {
    return this.body.translation();
  }
  get rot() {
    return this.body.rotation();
  }
  refuses(w) {
    if (this.takes) {
      const no = this.takes(w);
      if (no !== undefined) return no;
    }
    return isPhysical(w) || ['CLOSED', 'OUT OF ORDER', 'STAFF', 'NOT', 'MAY', 'RETIRED', 'FREE', 'FAMILY'].includes(w)
      ? this.closed
        ? this.closed(w)
        : null
      : 'He already has a badge.';
  }
  put(w, at) {
    this.word = w;
    this.label = at;
    this.wordT =
      {
        FROZEN: 16,
        HEAVY: 14,
        'SELF-RAISING': 11,
        'TRAVEL SIZE': 14,
        'FAMILY SIZE': 11,
        SPRING: 12,
        LIGHT: 14,
        FRAGILE: 13,
        'FREE-RANGE': 9,
        'THIS WAY UP': 11,
        CLOSED: 12,
        'OUT OF ORDER': 14,
        STAFF: 10,
      }[w] || 9;
    this.g.sim.emit('word', this, w);
    this.g.tell('man', w);
    if (w === 'FRAGILE') this.fall = true;
  }
  take() {
    const w = this.word;
    this.word = null;
    this.fall = false;
    this.g.sim.emit('peeled', this, w);
    return w;
  }
  home() {
    this.p = V(this.start.p.x, this.start.p.y, this.start.p.z);
    this.lift = 0;
    this.wait = 2.5;
    this.calm = 3;
    if (this.word) {
      const w = this.take();
      this.g.back(w);
    }
    this.set();
  }
  set() {
    const h = this.h * this.k;
    this.body.setNextKinematicTranslation(V(this.p.x, this.p.y + this.lift + h / 2, this.p.z));
    const a = this.yaw / 2;
    this.body.setNextKinematicRotation({ x: 0, y: Math.sin(a), z: 0, w: Math.cos(a) });
  }
  /** can you see any part of him? */
  watched() {
    const { you, sim, cone } = this.g;
    if (this.g.blind || you.word === 'CLOSED') return false;
    const o = you.eye,
      d = you.look;
    const h = this.h * this.k;
    let any = false;
    for (const [y, x] of [
      [0.92, 0],
      [0.55, 0.3],
      [0.55, -0.3],
      [0.12, 0],
    ]) {
      const c = Math.cos(this.yaw),
        s = Math.sin(this.yaw),
        p = V(this.p.x + x * c * this.k, this.p.y + this.lift + y * h, this.p.z - x * s * this.k),
        v = sub(p, o),
        l = len(v);
      const cs = dot(v, d) / (l || 1);
      if (cs < (cone || 0.62)) continue;
      const hit = sim.ray(o, unit(v), l - 0.15, [you, you.held, this], HIT.solid);
      if (!hit) {
        any = true;
        break;
      }
    }
    return any && this.lit(this);
  }
  tick(dt) {
    const g = this.g,
      { you, sim } = g;
    this.moved = 0;
    const w = this.word,
      to = sub(you.p, this.p),
      flat = Math.hypot(to.x, to.z);
    this.near = flat;
    this.calm = Math.max(0, this.calm - dt);
    if (w) {
      this.wordT -= dt;
      if (this.wordT <= 0) {
        this.take();
        this.g.tell('manpeel', w);
        g.back(w);
      }
    }
    const kTo = w === 'FAMILY SIZE' ? 1.9 : w === 'TRAVEL SIZE' ? 0.36 : 1;
    this.k += (kTo - this.k) * Math.min(1, dt * 5);
    const up = w === 'SELF-RAISING' || w === 'THIS WAY UP' ? 2.6 : 0;
    this.lift += clamp(up - this.lift, -4 * dt, (w === 'SELF-RAISING' ? 1.2 : 5) * dt);
    if (w === 'SPRING') this.lift = Math.abs(Math.sin(this.wordT * 5)) * 0.55;
    else if (!up && this.lift < 0.01) this.lift = 0;
    this.seen = this.watched();
    const stop =
      !this.on ||
      g.busy ||
      this.wait > 0 ||
      w === 'FROZEN' ||
      w === 'FRAGILE' ||
      w === 'CLOSED' ||
      w === 'OUT OF ORDER' ||
      w === 'STAFF' ||
      this.lift > 0.8;
    if (this.wait > 0) this.wait -= dt;
    if (this.seen && w !== 'FREE-RANGE') {
      this.unseen = 0;
      this.set();
      return;
    }
    this.unseen = (this.unseen || 0) + dt;
    if (stop || this.unseen < 0.12) {
      this.set();
      return;
    }
    // turn to face you, then slide
    this.yaw = Math.atan2(to.x, to.z);
    let sp =
      this.speed *
      (w === 'HEAVY' ? 0.18 : w === 'TRAVEL SIZE' ? 0.4 : w === 'LIGHT' ? 0.8 : w === 'SPRING' ? 0.7 : w === 'FAMILY SIZE' ? 1.15 : 1) *
      (this.calm > 0 ? 0.3 : 1) *
      (this.g.gentle ? 0.55 : 1);
    if (flat > 14) sp *= 1.5;
    this.plan = (this.plan || 0) - dt;
    if (this.plan <= 0 || !this.way) {
      this.plan = 0.4;
      this.way = this.floor.path(this.p, you.p, this.block?.());
    }
    if (w === 'FREE-RANGE') {
      const a = this.wordT * 1.7;
      this.step(V(Math.sin(a), 0, Math.cos(a)), sp * 0.6 * dt);
      this.set();
      return;
    }
    const reach = this.reach * (this.k > 1 ? 1.5 : this.k < 1 ? 0.55 : 1);
    const dy = you.p.y - this.p.y - this.lift;
    const over = dy < 1.95 * this.k && dy > -2.4;
    if (
      flat < reach &&
      over &&
      !sim.ray(V(this.p.x, this.p.y + 1, this.p.z), unit(V(to.x, 0, to.z)), Math.max(0.05, flat - 0.35), [you, this, you.held], HIT.wall)
    ) {
      this.touch = (this.touch || 0) + dt;
      if (this.touch > this.grace && !g.busy && you.word !== 'FROZEN' && you.word !== 'STAFF' && you.word !== 'MANAGER') {
        this.touch = 0;
        this.pose = 3;
        g.out('shelved');
      }
      this.set();
      return;
    }
    this.touch = 0;
    if (this.way && this.way.length > 1) {
      let k = 1;
      while (k < this.way.length - 1 && k < 7 && this.clear(this.floor.point(this.way[k + 1]))) k++;
      const t = this.floor.point(this.way[k]),
        v = sub(t, this.p);
      const l = Math.hypot(v.x, v.z);
      this.step(V(v.x / (l || 1), 0, v.z / (l || 1)), Math.min(l, sp * dt));
    } else if (flat > reach * 0.9 && this.way) this.step(unit(V(to.x, 0, to.z)), Math.min(flat - reach * 0.8, sp * dt));
    this.set();
  }
  step(d, l) {
    const n = V(this.p.x + d.x * l, this.p.y, this.p.z + d.z * l);
    if (this.floor.free[this.floor.cell(n)] || !this.floor.free[this.floor.cell(this.p)]) {
      this.p = n;
      this.moved = l;
      this.slid = (this.slid || 0) + l;
      if (this.slid > 1.6) {
        this.slid = 0;
        this.pose = [0, 1, 2, 4, 5][(sim_rand() * 5) | 0];
      }
    }
  }
  /** a straight line over free floor */
  clear(b) {
    const a = this.p,
      l = Math.hypot(b.x - a.x, b.z - a.z),
      n = Math.ceil(l / 0.22);
    for (let i = 1; i <= n; i++) {
      const t = i / n;
      if (!this.floor.free[this.floor.cell(V(a.x + (b.x - a.x) * t, 0, a.z + (b.z - a.z) * t))]) return false;
    }
    return true;
  }
}
let seed_ = 11;
const sim_rand = () => (seed_ = (seed_ * 16807) % 2147483647) / 2147483647;
