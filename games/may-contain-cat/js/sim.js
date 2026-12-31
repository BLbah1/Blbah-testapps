// The world as numbers: what is solid, what moves, and what each label does to it. No drawing in here, so a robot can play it too.
import { isPhysical } from './words.js';

export const G = 14; // things fall a little faster than at home; it feels better
export const STEP = 1 / 60;
const V = (x = 0, y = 0, z = 0) => ({ x, y, z });
export const add = (a, b, k = 1) => V(a.x + b.x * k, a.y + b.y * k, a.z + b.z * k);
export const sub = (a, b) => V(a.x - b.x, a.y - b.y, a.z - b.z);
export const dot = (a, b) => a.x * b.x + a.y * b.y + a.z * b.z;
export const len = a => Math.hypot(a.x, a.y, a.z);
export const unit = a => {
  const l = len(a) || 1;
  return V(a.x / l, a.y / l, a.z / l);
};
export const cross = (a, b) => V(a.y * b.z - a.z * b.y, a.z * b.x - a.x * b.z, a.x * b.y - a.y * b.x);
export const qy = a => ({ x: 0, y: Math.sin(a / 2), z: 0, w: Math.cos(a / 2) });
export const rot = (q, v) => {
  const u = V(q.x, q.y, q.z),
    t = cross(u, v),
    s = V(2 * t.x, 2 * t.y, 2 * t.z);
  return add(add(v, s, q.w), cross(u, s));
};
export const unrot = (q, v) => rot({ x: -q.x, y: -q.y, z: -q.z, w: q.w }, v);
export const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

// who bumps into whom: static 1, things 2, you 4, the manager 8, only-for-looking 16
const GROUP = (me, them) => ((me << 16) | them) >>> 0;
export const HIT = {
  ghost: GROUP(4, 0),
  lid: GROUP(2, 4),
  still: GROUP(1, 0xffff),
  thing: GROUP(2, 0xffff),
  you: GROUP(4, 1 | 2 | 8),
  man: GROUP(8, 2 | 4 | 16),
  ray: GROUP(0xffff, 1 | 2 | 8 | 16),
  solid: GROUP(0xffff, 1 | 2),
  wall: GROUP(0xffff, 1),
  look: GROUP(16, 16),
};

let nextId = 1;

/** anything a label can go on */
export class Labelled {
  constructor(sim, name) {
    this.sim = sim;
    this.id = nextId++;
    this.name = name;
    this.word = null;
    this.label = null;
    this.printed = null;
  }
  /** can this word go here? a sentence means no, with the reason */
  refuses() {
    return null;
  }
  onWord() {}
  offWord() {}
  put(word, at) {
    this.word = word;
    this.label = at || this.label;
    this.onWord(word);
    this.sim.emit('word', this, word);
  }
  take() {
    const w = this.word;
    this.word = null;
    this.offWord(w);
    this.sim.emit('peeled', this, w);
    return w;
  }
}

/** something you can pick up, push or throw */
export class Thing extends Labelled {
  constructor(sim, kind, spec, p, q = qy(0), opt = {}) {
    super(sim, kind);
    this.spec = spec;
    this.opt = opt;
    this.k = 1;
    this.kTo = 1;
    this.age = 0;
    this.held = false;
    this.gone = false;
    this.wind = null;
    this.mass = spec.mass;
    this.src = opt.src || null;
    const R = sim.R;
    this.body = sim.world.createRigidBody(
      R.RigidBodyDesc.dynamic()
        .setTranslation(p.x, p.y, p.z)
        .setRotation(q)
        .setLinearDamping(0.08)
        .setAngularDamping(spec.wheels ? 1.2 : 0.35)
        .setCcdEnabled(true),
    );
    this.cols = [];
    this.shape();
    sim.things.push(this);
    sim.of.set(this.body.handle, this);
    this.last = V();
    if (opt.word) {
      this.put(opt.word, opt.at);
    }
    if (opt.still) this.body.sleep();
  }
  get pos() {
    return this.body.translation();
  }
  get rot() {
    return this.body.rotation();
  }
  get half() {
    const h = this.spec.half;
    return V(h[0] * this.k, h[1] * this.k, h[2] * this.k);
  }
  shape() {
    const { R, world } = this.sim,
      k = this.k,
      s = this.spec;
    for (const c of this.cols) world.removeCollider(c, false);
    this.cols = [];
    const vol = s.col.map(c => (c[0] === 'b' ? 8 * c[4] * c[5] * c[6] : c[0] === 'c' ? Math.PI * 2 * c[4] * c[5] ** 2 : 4.19 * c[4] ** 3)),
      all = vol.reduce((a, b) => a + b, 0);
    const m = (this.mass = this.weigh());
    s.col.forEach((c, i) => {
      const d =
        c[0] === 'b'
          ? R.ColliderDesc.cuboid(c[4] * k, c[5] * k, c[6] * k)
          : c[0] === 'c'
            ? R.ColliderDesc.cylinder(c[4] * k, c[5] * k)
            : R.ColliderDesc.ball(c[4] * k);
      const w = this.word;
      d.setTranslation(c[1] * k, c[2] * k, c[3] * k)
        .setMass((m * vol[i]) / all)
        .setFriction(s.wheels && w !== 'HEAVY' ? 0.06 : s.snd === 'card' || s.snd === 'foam' ? 0.5 : 0.75)
        .setRestitution(w === 'SPRING' ? 0.92 : s.bounce || 0.08)
        .setCollisionGroups(HIT.thing);
      if (w === 'SPRING' || s.bounce) d.setRestitutionCombineRule(R.CoefficientCombineRule.Max);
      if (s.wheels) d.setFrictionCombineRule(R.CoefficientCombineRule.Min);
      const col = world.createCollider(d, this.body);
      this.cols.push(col);
      this.sim.colOf.set(col.handle, this);
    });
    if (s.lid) {
      const c = s.lid,
        d = R.ColliderDesc.cuboid(c[3] * k, c[4] * k, c[5] * k)
          .setTranslation(c[0] * k, c[1] * k, c[2] * k)
          .setMass(0)
          .setCollisionGroups(HIT.lid),
        col = world.createCollider(d, this.body);
      col.lid = true;
      this.lidH = col.handle;
      this.cols.push(col);
      this.sim.colOf.set(col.handle, this);
    }
  }
  weigh() {
    const m = this.spec.mass * Math.min(this.k ** 3, 9);
    return this.word === 'HEAVY' ? Math.max(1200, m * 60) : this.word === 'LIGHT' ? Math.max(0.15, m * 0.04) : m;
  }
  onWord(w) {
    const b = this.body,
      R = this.sim.R;
    b.wakeUp();
    this.kTo = w === 'FAMILY SIZE' ? 2.2 : w === 'TRAVEL SIZE' ? 0.4 : 1;
    b.setGravityScale(w === 'SELF-RAISING' ? 0 : w === 'LIGHT' ? 0.12 : w === 'THIS WAY UP' ? -1 : w === 'HEAVY' ? 1.5 : 1, true);
    b.setLinearDamping(w === 'LIGHT' ? 1.1 : 0.08);
    if (w === 'FROZEN') {
      b.setLinvel(V(), true);
      b.setAngvel(V(), true);
      b.setBodyType(R.RigidBodyType.Fixed, true);
    }
    if (w === 'FREE-RANGE') this.head = Math.atan2(rot(this.rot, V(0, 0, -1)).x, rot(this.rot, V(0, 0, -1)).z);
    if (isPhysical(w) && this.kTo === this.k) this.shape();
    this.fresh = 0.25;
  }
  offWord(w) {
    const b = this.body,
      R = this.sim.R;
    if (w === 'FROZEN') b.setBodyType(R.RigidBodyType.Dynamic, true);
    b.setGravityScale(1, true);
    b.setLinearDamping(0.08);
    this.kTo = 1;
    if (w === 'SPRING' || w === 'HEAVY' || w === 'LIGHT') this.shape();
    b.wakeUp();
    this.fresh = 0.25;
  }
  tick(dt) {
    const b = this.body,
      w = this.word,
      v = b.linvel();
    this.age += dt;
    if (this.fresh > 0) this.fresh -= dt;
    if (this.kTo !== this.k) {
      // growing or shrinking, feet stay where they are
      const h0 = this.spec.half[1] * this.k;
      const s = (this.kTo > 1 ? 2.4 : 1.8) * dt * 2;
      this.k = this.kTo > this.k ? Math.min(this.kTo, this.k + s * 1.6) : Math.max(this.kTo, this.k - s * 1.6);
      const up = Math.abs(rot(this.rot, V(0, 1, 0)).y),
        h1 = this.spec.half[1] * this.k;
      const p = b.translation();
      b.setTranslation(add(p, V(0, (h1 - h0) * Math.max(0.35, up), 0)), true);
      this.shape();
      b.wakeUp();
    }
    if (this.held) return;
    if (w === 'SELF-RAISING') {
      this.level(dt, 7);
      const m = this.mass;
      const want = 1.15;
      b.applyImpulse(V(-v.x * m * 3 * dt, clamp((want - v.y) * m * 9 * dt, -m, m * 0.6), -v.z * m * 3 * dt), true);
    } else if (w === 'FREE-RANGE') this.wander(dt, v);
    else if (w === 'FRAGILE' && this.age > 0.1 && !(this.fresh > 0)) {
      const d = len(sub(v, this.last));
      if (d > 2.6) return this.smash();
    }
    if (this.wind) {
      const f = this.wind,
        m = this.mass,
        a = (w === 'HEAVY' ? 0 : w === 'LIGHT' || w === 'SELF-RAISING' ? 5 : clamp(9 / m, 0, 2.4)) * dt;
      b.applyImpulse(V((f.x - v.x) * m * a, (f.y - v.y * 0) * m * a * 0.4, (f.z - v.z) * m * a), true);
    }
    this.last = V(v.x, v.y, v.z);
  }
  /** turn the right way up */
  level(dt, k) {
    const b = this.body,
      up = rot(this.rot, V(0, 1, 0)),
      t = cross(up, V(0, this.word === 'THIS WAY UP' ? -1 : 1, 0)),
      a = b.angvel();
    b.setAngvel(V(a.x + (t.x * k - a.x) * Math.min(1, dt * 9), a.y * (1 - dt * 2), a.z + (t.z * k - a.z) * Math.min(1, dt * 9)), true);
  }
  wander(dt, v) {
    const b = this.body,
      sim = this.sim,
      wheels = this.spec.wheels,
      sp = wheels ? 2.6 : 1.3;
    this.level(dt, 6);
    this.think = (this.think || 0) - dt;
    const h = this.half,
      r = Math.max(h.x, h.z);
    let d = V(Math.sin(this.head), 0, Math.cos(this.head));
    if (this.think <= 0) {
      this.think = 0.18;
      const p = this.pos,
        eye = V(p.x, p.y, p.z),
        far = r + 0.7;
      const free = a => {
        const q = V(Math.sin(a), 0, Math.cos(a));
        const hit = sim.ray(eye, q, far, this);
        if (hit) return hit.t;
        const o = add(eye, q, r + 0.35);
        return sim.ray(o, V(0, -1, 0), h.y + 1.6, this) ? far + 1 : 0.05;
      };
      if (free(this.head) < far) {
        let best = -1,
          bh = this.head;
        for (let i = 1; i < 12; i++) {
          const a = this.head + (i % 2 ? 1 : -1) * Math.ceil(i / 2) * 0.55,
            f = free(a) - i * 0.02;
          if (f > best) {
            best = f;
            bh = a;
          }
        }
        this.head = bh;
      } else this.head += (sim.rand() - 0.5) * (wheels ? 0.12 : 0.7);
      d = V(Math.sin(this.head), 0, Math.cos(this.head));
    }
    const m = this.mass;
    b.applyImpulse(V((d.x * sp - v.x) * m * dt * 7, 0, (d.z * sp - v.z) * m * dt * 7), true);
    const f = rot(this.rot, V(0, 0, -1)),
      turn = f.z * d.x - f.x * d.z,
      av = b.angvel();
    b.setAngvel(V(av.x, av.y + (clamp(turn * 5, -4, 4) - av.y) * Math.min(1, dt * 8), av.z), true);
    if (!wheels) {
      this.hop = (this.hop || 0) - dt;
      if (this.hop <= 0 && Math.abs(v.y) < 0.3) {
        this.hop = 0.34;
        b.applyImpulse(V(0, m * 1.25, 0), true);
      }
    }
  }
  smash() {
    if (this.gone) return;
    this.gone = true;
    const w = this.word;
    this.word = null;
    this.sim.emit('smash', this, w);
    this.sim.drop(this);
  }
}

/** something that belongs to the building but can be labelled: a door, a fan, a machine */
export class Fixture extends Labelled {
  constructor(sim, name, { boxes = [], p = V(), q = qy(0), takes = {}, no = 'It doesn’t want to be that.', tag = 1, tick, ...more }) {
    super(sim, name);
    this.takes = takes;
    this.no = no;
    this.step = tick;
    Object.assign(this, more);
    const R = sim.R;
    this.body = sim.world.createRigidBody(R.RigidBodyDesc.kinematicPositionBased().setTranslation(p.x, p.y, p.z).setRotation(q));
    this.cols = boxes.map(b => {
      const c = sim.world.createCollider(
        R.ColliderDesc.cuboid(b[3], b[4], b[5]).setTranslation(b[0], b[1], b[2]).setCollisionGroups(HIT.still).setFriction(0.8),
        this.body,
      );
      sim.colOf.set(c.handle, this);
      return c;
    });
    this.tag = tag;
    sim.fixtures.push(this);
    sim.of.set(this.body.handle, this);
  }
  get pos() {
    return this.body.translation();
  }
  get rot() {
    return this.body.rotation();
  }
  refuses(w) {
    return this.takes[w] ? null : this.no;
  }
  onWord(w) {
    this.takes[w]?.(this, true);
  }
  offWord(w) {
    this.takes[w]?.(this, false);
  }
  move(p) {
    this.body.setNextKinematicTranslation(p);
  }
  solid(on) {
    for (const c of this.cols) c.setEnabled(on);
  }
  tick(dt) {
    this.step?.(this, dt);
  }
}

/** what is left when a thing is gone: it remembers where it was, and anything else you ask of it does nothing. (asking the physics about a body that is gone would stop the whole world) */
function remains(b) {
  const p = b.translation(),
    q = b.rotation(),
    none = () => undefined,
    is = {
      ghost: true,
      translation: () => p,
      rotation: () => q,
      linvel: () => V(),
      angvel: () => V(),
      isSleeping: () => true,
      mass: () => 0,
      handle: -1,
    };
  return new Proxy(is, { get: (o, k) => (k in o ? o[k] : none) });
}

export class Sim {
  constructor(R, props) {
    this.R = R;
    this.props = props;
    this.world = new R.World(V(0, -G, 0));
    this.world.timestep = STEP;
    this.things = [];
    this.fixtures = [];
    this.of = new Map();
    this.colOf = new Map();
    this.heard = {};
    this.winds = [];
    this.time = 0;
    this.seed = 7;
    this.still = [];
  }
  rand() {
    this.seed = (this.seed * 16807) % 2147483647;
    return this.seed / 2147483647;
  }
  on(what, fn) {
    (this.heard[what] ||= []).push(fn);
  }
  emit(what, ...a) {
    for (const f of this.heard[what] || []) f(...a);
  }
  /** the parts that never move: [x, y, z, hx, hy, hz, turn, tag] */
  build(solid) {
    const { R, world } = this;
    this.ground = world.createRigidBody(R.RigidBodyDesc.fixed());
    for (const [x, y, z, a, b, c, t, tag] of solid) {
      const k = world.createCollider(
        R.ColliderDesc.cuboid(a, b, c).setTranslation(x, y, z).setRotation(qy(t)).setCollisionGroups(HIT.still).setFriction(0.8),
        this.ground,
      );
      k.tag = tag;
      this.still.push([x, y, z, a, b, c, t, tag]);
      this.colOf.set(k.handle, { tag, still: true });
    }
  }
  thing(kind, p, turn = 0, opt = {}) {
    const spec = opt.spec || this.props[kind];
    if (!spec) throw new Error('no such thing: ' + kind);
    return new Thing(this, kind, spec, p, typeof turn === 'number' ? qy(turn) : turn, opt);
  }
  drop(t) {
    t.gone = true;
    this.things = this.things.filter(q => q !== t);
    if (t.body.ghost) return;
    this.of.delete(t.body.handle);
    const ghost = remains(t.body);
    this.world.removeRigidBody(t.body);
    t.body = ghost;
  }
  /** the first thing along a line. skip: a thing or a list of things to look through */
  ray(o, d, far, skip = null, group = HIT.ray) {
    const { R, world } = this,
      ray = new R.Ray(o, d);
    const list = Array.isArray(skip) ? skip : skip ? [skip] : [];
    const h = world.castRayAndGetNormal(ray, far, true, undefined, group, undefined, undefined, c => {
      const t = this.colOf.get(c.handle);
      return (
        !c.isSensor() && !t?.seeThrough && !(group === HIT.ray && t && t.lidH === c.handle) && !list.includes(t) && !(this.you && c === this.you.col)
      );
    });
    if (!h) return null;
    const t = h.timeOfImpact;
    return { t, p: add(o, d, t), n: h.normal, what: this.colOf.get(h.collider.handle) || null, col: h.collider };
  }
  step() {
    this.time += STEP;
    for (const t of [...this.things]) {
      t.wind = null;
      if (this.winds.length) {
        const p = t.pos;
        for (const w of this.winds)
          if (w.on !== false) {
            const f = this.blow(w, p, t);
            if (f) t.wind = t.wind ? add(t.wind, f) : f;
          }
      }
      t.tick(STEP);
    }
    for (const f of [...this.fixtures]) f.tick(STEP);
    this.world.step();
    for (const t of [...this.things]) if (t.pos.y < -30 || t.pos.y > 45) this.emit('lost', t);
  }
  /** wind at a point: {lo, hi, dir, speed, from}. nothing blows where something stands in the way */
  blow(w, p, me) {
    if (p.x < w.lo.x || p.y < w.lo.y || p.z < w.lo.z || p.x > w.hi.x || p.y > w.hi.y || p.z > w.hi.z) return null;
    const back = unit(V(-w.dir.x, -w.dir.y, -w.dir.z));
    const far = Math.max(0, dot(sub(p, w.from), w.dir) - 0.1);
    if (w.shade !== false && far > 0.2) {
      const thin = this.things.filter(t => t.spec.airy),
        h = this.ray(p, back, far, [...(Array.isArray(me) ? me : [me]), ...thin], HIT.solid);
      if (h && !(w.self && h.what === w.self)) return null;
    }
    const k = w.speed * (w.fade ? clamp(1 - far / w.fade, 0, 1) : 1);
    return V(w.dir.x * k, w.dir.y * k, w.dir.z * k);
  }
}
