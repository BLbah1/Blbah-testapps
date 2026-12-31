// You: walking, jumping, carrying, and what happens when you put a label on yourself.
import { Labelled, HIT, G, add, sub, dot, len, unit, rot, unrot, clamp, qy } from './sim.js';

const V = (x = 0, y = 0, z = 0) => ({ x, y, z });
export const TALL = 1.75,
  WIDE = 0.29,
  EYE = 1.6,
  REACH = 2.7;

export class You extends Labelled {
  constructor(sim, p, yaw = 0) {
    super(sim, 'you');
    this.p = V(p.x, p.y, p.z);
    this.v = V();
    this.yaw = yaw;
    this.pitch = 0;
    this.k = 1;
    this.kTo = 1;
    this.up = 1;
    this.on = null;
    this.ground = false;
    this.coyote = 0;
    this.want = 0;
    this.held = null;
    this.pull = null;
    this.roll = 0;
    this.carry = V();
    this.wish = V();
    this.stepped = 0;
    this.air = 0;
    this.stuck = false;
    this.push = V();
    const R = sim.R;
    this.body = sim.world.createRigidBody(R.RigidBodyDesc.kinematicPositionBased().setTranslation(p.x, p.y + TALL / 2, p.z));
    this.col = sim.world.createCollider(
      R.ColliderDesc.capsule(TALL / 2 - WIDE, WIDE)
        .setCollisionGroups(HIT.you)
        .setSolverGroups(HIT.ghost)
        .setFriction(0),
      this.body,
    );
    sim.colOf.set(this.col.handle, this);
    sim.you = this;
    this.control();
  }
  control() {
    const c = (this.c = this.sim.world.createCharacterController(0.015));
    c.setApplyImpulsesToDynamicBodies(false);
    c.setMaxSlopeClimbAngle(0.9);
    c.setMinSlopeSlideAngle(0.95);
    this.tune();
  }
  tune() {
    const c = this.c,
      k = this.k;
    c.enableAutostep(0.36 * k, 0.1 * k, true);
    c.setUp(V(0, this.up, 0));
  }
  get tall() {
    return TALL * this.k;
  }
  get eye() {
    return V(this.p.x, this.p.y + this.up * (EYE * this.k + (this.dip || 0)), this.p.z);
  }
  get look() {
    const c = Math.cos(this.pitch);
    const d = V(-Math.sin(this.yaw) * c, Math.sin(this.pitch), -Math.cos(this.yaw) * c);
    return this.up < 0 ? V(-(-d.x), d.y, d.z) : d;
  }
  middle() {
    return V(this.p.x, this.p.y + (this.up * this.tall) / 2, this.p.z);
  }
  /** is there room to be k times life size, standing here? */
  room(k) {
    const o = V(this.p.x, this.p.y + this.up * 0.12, this.p.z),
      h = TALL * k;
    const r = WIDE * k * 0.72;
    for (const [x, z] of [
      [0, 0],
      [r, 0],
      [-r, 0],
      [0, r],
      [0, -r],
    ]) {
      const q = this.sim.ray(V(o.x + x * 0.4, o.y, o.z + z * 0.4), V(0, this.up, 0), h, this.held, HIT.solid);
      if (q) return false;
    }
    for (const [x, z] of [
      [1, 0],
      [-1, 0],
      [0, 1],
      [0, -1],
    ]) {
      const a = this.sim.ray(V(o.x, o.y + this.up * h * 0.6, o.z), V(x, 0, z), r, this.held, HIT.wall),
        b = this.sim.ray(V(o.x, o.y + this.up * h * 0.6, o.z), V(-x, 0, -z), r, this.held, HIT.wall);
      if (a && b) return false;
    }
    return true;
  }
  refuses(w) {
    if (w === 'FAMILY SIZE' && !this.room(2)) return 'There’s no room to be that big.';
    return null;
  }
  onWord(w) {
    this.kTo = w === 'FAMILY SIZE' ? 2 : w === 'TRAVEL SIZE' ? 0.35 : 1;
    this.flip(w === 'THIS WAY UP' ? -1 : 1);
    if (w === 'FROZEN') this.v = V();
    if (this.held && (w === 'FAMILY SIZE' || w === 'TRAVEL SIZE')) this.letGo();
  }
  offWord() {
    this.kTo = 1;
    this.flip(1);
  }
  /** peeling a word off yourself may not be possible here */
  stuckWith() {
    return this.word === 'TRAVEL SIZE' && !this.room(1) ? 'Not in here. You’d never fit.' : null;
  }
  flip(u) {
    if (u === this.up) return;
    this.p = V(this.p.x, this.p.y + this.up * this.tall, this.p.z);
    this.up = u;
    this.v.y *= 0.3;
    this.on = null;
    this.ground = false;
    this.tune();
  }

  tick(dt, input) {
    const { sim, up } = this,
      w = this.word;
    this.stepped = 0;
    if (this.kTo !== this.k) {
      const k0 = this.k;
      this.k = this.kTo > this.k ? Math.min(this.kTo, this.k + dt * 3) : Math.max(this.kTo, this.k - dt * 2.4);
      if (this.k > k0 && !this.room(this.k)) this.k = k0;
      this.col.setShape(new sim.R.Capsule((TALL / 2 - WIDE) * this.k, WIDE * this.k));
      this.tune();
    }
    const k = this.k,
      size = k < 1 ? 0.45 + 0.55 * k : 1 + (k - 1) * 0.45;
    // what you want
    let ix = input.x || 0,
      iz = input.z || 0;
    const il = Math.hypot(ix, iz);
    if (il > 1) {
      ix /= il;
      iz /= il;
    }
    if (w === 'FREE-RANGE') {
      ix *= 0.3;
      iz = -1;
    }
    if (up < 0) ix = -ix;
    let sp = (input.run ? 6 : 3.7) * size;
    if (w === 'HEAVY') sp *= 0.5;
    if (w === 'SELF-RAISING') sp = 2.3;
    if (w === 'FREE-RANGE') sp = 5;
    if (this.held?.mass > 8) sp *= 0.75;
    if (this.pull) sp = Math.min(sp, clamp(3.9 - this.pull.t.mass / (this.k > 1 ? 160 : 60), 1.9, 3.5));
    const s = Math.sin(this.yaw),
      c = Math.cos(this.yaw);
    const wx = (ix * c + iz * s) * sp,
      wz = (-ix * s + iz * c) * sp;
    if (input.jump) this.want = 0.13;
    else this.want -= dt;
    this.coyote = this.ground ? 0.11 : this.coyote - dt;
    this.wish = V(wx, 0, wz);
    const v = this.v;
    if (w === 'FROZEN' || this.stuck) {
      this.v = V();
      this.on = null;
      this.still();
      return;
    }
    const grip = this.ground ? (this.icy ? 1.6 : 13) : w === 'SELF-RAISING' ? 2.2 : w === 'LIGHT' ? 2.4 : 3.4;
    const moving = il > 0.05 || w === 'FREE-RANGE';
    const a = Math.min(1, dt * (this.ground || moving ? grip : 0.35));
    v.x += (wx - v.x) * a;
    v.z += (wz - v.z) * a;
    // up and down
    const g = G * (w === 'LIGHT' ? 0.3 : w === 'HEAVY' ? 1.5 : 1) * (k < 1 ? 0.75 : 1);
    let vy = v.y * up; // measured away from your own floor
    if (w === 'SELF-RAISING') {
      vy += (1.35 - vy) * Math.min(1, dt * 3.5);
      this.ground = false;
    } else {
      if (this.ground && vy <= 0) vy = this.on ? (this.carry.y * up > 0.02 ? 0 : -0.3) : -0.8;
      else vy -= g * dt;
      vy = Math.max(vy, -24);
    }
    if (this.want > 0 && this.coyote > 0 && w !== 'SELF-RAISING') {
      const h = (w === 'HEAVY' ? 0.12 : 1.12) * (k < 1 ? 0.62 : k > 1 ? 1.75 : 1);
      vy = Math.sqrt(2 * (w === 'LIGHT' ? G : g) * h);
      this.want = 0;
      this.coyote = 0;
      this.ground = false;
      this.rising = true;
      this.drop();
      if (this.on) {
        v.x += this.carry.x;
        v.z += this.carry.z;
        vy += Math.max(0, this.carry.y * up);
      }
      this.on = null;
      sim.emit('jump');
    }
    if (this.rising && !input.jumpHeld && vy > 1.8 && w !== 'LIGHT') {
      vy -= g * 0.9 * dt;
    }
    if (vy <= 0) this.rising = false;
    v.y = vy * up;
    // wind
    let fx = 0,
      fz = 0,
      fy = 0;
    if (w !== 'HEAVY')
      for (const q of sim.winds)
        if (q.on !== false) {
          let f = sim.blow(q, this.middle(), [this, this.held]);
          if (f && this.held && q.shade !== false && dot(this.look, q.dir) < -0.6) {
            const h = this.held.half,
              a = 4 * Math.max(h.x, h.z) * h.y;
            f = V(f.x * (a > 1 ? 0.12 : 1 - a * 0.3), f.y, f.z * (a > 1 ? 0.12 : 1 - a * 0.3));
          }
          if (f) {
            const m = w === 'LIGHT' || w === 'SELF-RAISING' ? 1.25 : k > 1 ? 0.55 : k < 1 ? 1.35 : 1;
            fx += f.x * m;
            fz += f.z * m;
            fy += f.y * m;
          }
        }
    if (this.ground && !moving && Math.hypot(fx, fz) < 3.6) fx = fz = 0;
    this.push.x += (fx - this.push.x) * Math.min(1, dt * 6);
    this.push.z += (fz - this.push.z) * Math.min(1, dt * 6);
    if (fy) v.y += fy * dt * 2.2;
    this.windy = Math.hypot(fx, fz);
    // what you stand on takes you with it
    let cx = 0,
      cy = 0,
      cz = 0;
    if (this.on) {
      const o = this.on.what;
      if (o.gone || !sim.of.has(o.body.handle)) this.on = null;
      else {
        const q = add(o.pos, rot(o.rot, V(this.on.at.x * (o.k || 1), this.on.at.y * (o.k || 1), this.on.at.z * (o.k || 1))));
        cx = q.x - this.on.was.x;
        cy = q.y - this.on.was.y;
        cz = q.z - this.on.was.z;
        if (Math.hypot(cx, cy, cz) > 0.6) cx = cy = cz = 0;
      }
    }
    this.carry = V(cx / dt, cy / dt, cz / dt);
    const d = V((v.x + this.push.x) * dt + cx, v.y * dt + cy, (v.z + this.push.z) * dt + cz);
    if (this.ground && vy <= 0) this.c.enableSnapToGround(0.28 * k);
    else this.c.disableSnapToGround();
    this.c.computeColliderMovement(this.col, d, undefined, HIT.you, q => {
      const t = sim.colOf.get(q.handle);
      return t !== this && t !== this.held;
    });
    this.lean(d, dt);
    const m = this.c.computedMovement(),
      was = this.ground,
      fall = -vy;
    this.p = add(this.p, m);
    this.ground = this.c.computedGrounded() && vy <= 0.01;
    if (vy > 0 && m.y * up < d.y * up * 0.3 - 0.0005 && d.y * up > 0) {
      v.y = Math.min(0, this.carry.y);
      this.bonk = true;
    } else this.bonk = false;
    const speed = Math.hypot(m.x - cx, m.z - cz) / dt;
    if (this.ground) {
      this.walked = (this.walked || 0) + speed * dt;
      const gap = (input.run ? 2.1 : 1.5) * Math.sqrt(k);
      if (this.walked > gap) {
        this.walked = 0;
        this.stepped = speed;
      }
    }
    if (Math.abs(m.x - d.x) > 0.6 * Math.abs(d.x) && Math.abs(d.x) > 1e-4) v.x *= 0.6;
    if (Math.abs(m.z - d.z) > 0.6 * Math.abs(d.z) && Math.abs(d.z) > 1e-4) v.z *= 0.6;
    this.unstick(moving, speed, dt);
    this.feet(was, fall, input);
    if (this.ground) this.air = 0;
    else this.air += dt;
    this.still();
    this.shove(dt);
    this.carryOn(dt);
    this.pullOn(dt);
  }
  /** things that have got too close are nudged away (the thing you stand on is not) */
  shove(dt) {
    const { world, colOf } = this.sim;
    world.contactPairsWith(this.col, o => {
      const t = colOf.get(o.handle);
      if (
        !t ||
        !t.spec ||
        t === this.held ||
        t === this.pull?.t ||
        t === this.on?.what ||
        o.lid ||
        t.lidH === o.handle ||
        t.word === 'FROZEN' ||
        t.word === 'HEAVY'
      )
        return;
      world.contactPair(this.col, o, (m, flipped) => {
        let deep = 0;
        for (let i = 0; i < m.numContacts(); i++) deep = Math.min(deep, m.contactDist(i));
        if (deep > -0.004) return;
        const n = m.normal(),
          s = flipped ? -1 : 1,
          k = Math.min(t.mass, 60) * clamp(-deep * 26, 0, 2.2) * dt * 22;
        t.body.applyImpulse(V(n.x * s * k, Math.max(0, n.y * s) * k * 0.5, n.z * s * k), true);
      });
    });
  }
  /** walking into things pushes them, if they are not too heavy */
  lean(d, dt) {
    const c = this.c,
      done = new Set();
    for (let i = 0; i < c.numComputedCollisions(); i++) {
      const h = c.computedCollision(i),
        t = h?.collider && this.sim.colOf.get(h.collider.handle);
      if (!t?.spec || done.has(t) || t.word === 'FROZEN' || t === this.on?.what || t === this.pull?.t) continue;
      const n = h.normal1;
      if (Math.abs(n.y) > 0.6) continue;
      done.add(t);
      const l = Math.hypot(n.x, n.z) || 1,
        dl = Math.hypot(d.x, d.z) || 1;
      let x = (-n.x / l) * 0.35 + (d.x / dl) * 0.65,
        z = (-n.z / l) * 0.35 + (d.z / dl) * 0.65;
      if (x * -n.x + z * -n.z < 0) continue;
      const xl = Math.hypot(x, z) || 1;
      x /= xl;
      z /= xl;
      const go = Math.max(Math.abs((d.x * x + d.z * z) / dt), Math.abs(this.wish.x * x + this.wish.z * z)) * Math.sign(d.x * x + d.z * z || 1);
      const s = Math.abs(go) < 0.05 ? 0 : go > 0 ? 1 : -1;
      if (!s) continue;
      const v = t.body.linvel(),
        now = (v.x * x + v.z * z) * s,
        dv = Math.min(Math.abs(go), 4.2) - now;
      if (dv <= 0) continue;
      const f = Math.min(dv * t.mass, 1500 * (this.k > 1 ? 4 : this.k < 1 ? 0.12 : 1) * dt) * s;
      t.body.applyImpulseAtPoint(V(x * f, 0, z * f), add(t.pos, V(0, -t.half.y * 0.25, 0)), true);
    }
  }
  still() {
    this.body.setNextKinematicTranslation(this.middle());
  }
  /** squeezed a finger's width into a wall, you could not move at all: ease out again */
  unstick(moving, speed, dt) {
    this.jam = moving && speed < 0.12 ? (this.jam || 0) + dt : 0;
    if (this.jam < 0.25) return;
    const need = WIDE * this.k + 0.02;
    let px = 0,
      pz = 0,
      deep = 0;
    for (const h of [0.3, 0.55, 0.8])
      for (let i = 0; i < 8; i++) {
        const a = (i * Math.PI) / 4,
          x = Math.sin(a),
          z = Math.cos(a),
          q = this.sim.ray(V(this.p.x, this.p.y + this.up * this.tall * h, this.p.z), V(x, 0, z), need, [this, this.held], HIT.solid);
        if (!q || q.t > need - 0.004) continue;
        if (q.t < 0.001) {
          deep++;
          continue;
        }
        const e = need - q.t;
        if (Math.abs(x * e) > Math.abs(px)) px = -x * e;
        if (Math.abs(z * e) > Math.abs(pz)) pz = -z * e;
      }
    if (deep > 7) this.p = V(this.p.x, this.p.y + this.up * 0.12, this.p.z);
    else if (px || pz) {
      this.p = V(this.p.x + px, this.p.y, this.p.z + pz);
      this.jam = 0;
    }
  }
  /** how much air there is over your head */
  headroom() {
    const h = this.tall / 2,
      m = this.middle(),
      r = WIDE * this.k * 0.6;
    let g = 1;
    for (const [x, z] of [
      [0, 0],
      [r, 0],
      [-r, 0],
      [0, r],
      [0, -r],
    ]) {
      const q = this.sim.ray(V(m.x + x, m.y, m.z + z), V(0, this.up, 0), h + 0.3, [this, this.held], HIT.solid);
      if (q) g = Math.min(g, q.t - h);
    }
    return g;
  }
  /** what is under your feet, and what it does to you */
  feet(was, fall, input) {
    const { sim, up, k } = this;
    let best = null;
    if (this.ground || (this.v.y * up < 0 && this.air > 0.05)) {
      const o = V(this.p.x, this.p.y + up * 0.25 * k, this.p.z),
        r = WIDE * k * 0.8;
      for (const [x, z] of [
        [0, 0],
        [r, 0],
        [-r, 0],
        [0, r],
        [0, -r],
      ]) {
        const h = sim.ray(V(o.x + x, o.y, o.z + z), V(0, -up, 0), (0.25 + 0.16) * k, [this, this.held], HIT.solid);
        if (h && (!best || h.t < best.t - 0.02)) best = h;
      }
    }
    const what = best?.what,
      body = what && !what.still && what.body ? what : null;
    this.under = what || null;
    if (this.ground && best) {
      const h = best.t - 0.25 * k;
      if (h < 0.0162 && h > -0.2) this.p = V(this.p.x, this.p.y + up * (0.0185 - h), this.p.z);
    } // a hair above the floor, or the walker sticks to it
    if (this.ground && !was) {
      sim.emit('land', fall, what);
      if (this.word === 'FRAGILE' && fall > 5.6) return sim.emit('broken');
      if (this.word === 'HEAVY' && fall > 3) sim.emit('stomp', what);
    }
    // springs
    const spring = (what?.word === 'SPRING' && this.word !== 'HEAVY') || this.word === 'SPRING' || what?.spring;
    if (this.ground && spring) {
      const hi = input.jumpHeld ? 11.2 : 8.8;
      this.v.y = up * clamp(Math.max(hi, Math.min(fall * 0.98, 13)), 0, 13) * (k < 1 ? 0.6 : 1);
      this.ground = false;
      this.coyote = 0;
      this.on = null;
      this.want = 0;
      this.rising = false;
      sim.emit('boing', what);
      return;
    }
    if (this.ground && body) {
      const p = best.p;
      const l = unrot(body.rot, sub(p, body.pos)),
        bk = body.k || 1;
      this.on = { what: body, at: V(l.x / bk, l.y / bk, l.z / bk), was: p };
      const v = body.spec && body.body.linvel();
      if (v && v.y * up > 0) {
        const gap = this.headroom();
        if (gap < 0.12) body.body.setLinvel(V(v.x, up * (gap < 0.06 ? -0.3 : 0), v.z), true);
      }
    } else this.on = null;
  }

  // ---- hands
  canLift(t) {
    return t.body && !t.fixed && t.mass <= 14 * (this.k > 1 ? 6 : this.k < 1 ? 0.25 : 1) && t.word !== 'FROZEN' && t.word !== 'HEAVY' && !t.takes;
  }
  /** too heavy to lift, but you can take hold of it and walk */
  canPull(t) {
    return t.body && !t.fixed && t.mass <= 210 * (this.k > 1 ? 5 : this.k < 1 ? 0.05 : 1) && t.word !== 'FROZEN' && t.word !== 'HEAVY' && !t.takes;
  }
  takeHold(t) {
    this.letGo();
    this.drop();
    const p = t.pos,
      s = Math.sin(this.yaw),
      c = Math.cos(this.yaw),
      dx = p.x - this.p.x,
      dz = p.z - this.p.z,
      r = Math.hypot(dx, dz) || 1,
      gap = 0.12;
    this.pull = { t, x: dx * c - dz * s + 0, z: dx * s + dz * c, y: p.y - this.p.y, turn: this.yawOf(t) - this.yaw, far: 0, r, gap, word: t.word };
    t.body.wakeUp();
    this.sim.emit('grab', t);
  }
  drop() {
    const q = this.pull;
    if (!q) return;
    this.pull = null;
    if (!q.t.gone) this.sim.emit('drop', q.t);
  }
  yawOf(t) {
    const f = rot(t.rot, V(0, 0, -1));
    return Math.atan2(-f.x, -f.z);
  }
  pullOn(dt) {
    const q = this.pull;
    if (!q) return;
    const t = q.t,
      b = t.body;
    if (t.gone || t.word === 'FROZEN' || t.word === 'HEAVY' || !this.canPull(t) || this.on?.what === t || (!this.ground && this.air > 0.25))
      return this.drop();
    const s = Math.sin(this.yaw),
      c = Math.cos(this.yaw);
    const to = V(this.p.x + q.x * c + q.z * s, this.p.y + q.y, this.p.z - q.x * s + q.z * c),
      p = t.pos,
      e = sub(to, p),
      l = Math.hypot(e.x, e.z);
    q.far = l > 0.9 ? q.far + dt : 0;
    if (q.far > 0.4 || l > 2.4) return this.drop();
    const v = b.linvel(),
      m = t.mass,
      F = 1500 * (this.k > 1 ? 4 : 1) * dt,
      wx = e.x * 7 + this.v.x,
      wz = e.z * 7 + this.v.z,
      wl = Math.hypot(wx, wz),
      k = wl > 4.2 ? 4.2 / wl : 1;
    let ix = (wx * k - v.x) * m,
      iz = (wz * k - v.z) * m;
    const il = Math.hypot(ix, iz);
    if (il > F) {
      ix *= F / il;
      iz *= F / il;
    }
    let iy = 0;
    if (p.y < to.y + 0.03) iy = clamp(((to.y + 0.03 - p.y) * 9 - v.y) * m + m * G * dt, 0, m * G * 2 * dt);
    b.applyImpulse(V(ix, iy, iz), true);
    let dy = this.yaw + q.turn - this.yawOf(t);
    dy = Math.atan2(Math.sin(dy), Math.cos(dy));
    const up = rot(t.rot, V(0, 1, 0)),
      a = b.angvel(),
      n = Math.abs(up.y) > 0.8 ? { x: up.z * -Math.sign(up.y), z: up.x * Math.sign(up.y) } : { x: 0, z: 0 };
    b.setAngvel(V(a.x * 0.6 + n.x * 7, a.y + (clamp(dy * 6, -3, 3) - a.y) * Math.min(1, dt * 14), a.z * 0.6 + n.z * 7), true);
  }
  grab(t) {
    this.drop();
    if (this.held) this.letGo();
    this.held = t;
    t.held = true;
    t.body.setGravityScale(0, true);
    t.body.wakeUp();
    this.far = 0;
    const q = t.rot;
    this.turn = Math.atan2(2 * (q.w * q.y + q.x * q.z), 1 - 2 * (q.y * q.y + q.x * q.x)) - this.yaw;
    if (t.half.x > 1 || t.half.z > 1) this.turn = Math.round(this.turn / (Math.PI / 4)) * (Math.PI / 4);
    this.sim.emit('grab', t);
  }
  letGo(throwIt = false) {
    const t = this.held;
    if (!t) return;
    this.held = null;
    t.held = false;
    if (t.gone) return;
    const w = t.word;
    t.body.setGravityScale(w === 'SELF-RAISING' ? 0 : w === 'LIGHT' ? 0.12 : w === 'THIS WAY UP' ? -1 : 1, true);
    const s = throwIt ? clamp(46 / (t.mass + 3.6), 3.5, 12) : 0,
      d = this.look;
    t.body.setLinvel(V(d.x * s + this.v.x * 0.6, d.y * s + this.v.y * 0.5 + (throwIt ? 1.2 : 0), d.z * s + this.v.z * 0.6), true);
    if (throwIt) t.body.setAngvel(V(d.z * 2, 0, -d.x * 2), true);
    this.sim.emit(throwIt ? 'throw' : 'drop', t);
  }
  carryOn(dt) {
    const t = this.held;
    if (!t) return;
    if (t.gone) {
      this.held = null;
      return;
    }
    const h = t.half,
      big = Math.max(h.x, h.z),
      d = this.look;
    const flat = unit(V(d.x, 0, d.z)),
      pitch = clamp(this.pitch, -0.95, 1.1),
      c = Math.cos(pitch),
      far = 0.62 * this.k + big + 0.28;
    const e = this.eye;
    const to = V(e.x + flat.x * c * far, e.y + Math.sin(pitch) * far * this.up - 0.24 * this.k * this.up, e.z + flat.z * c * far);
    const p = t.pos,
      q = sub(to, p),
      l = len(q);
    this.far = l > 1.1 ? this.far + dt : 0;
    if (this.far > 0.35 || l > 3) return this.letGo();
    const v = Math.min(l * 16, 11);
    const n = unit(q);
    t.body.setLinvel(V(n.x * v + this.v.x * 0.3, n.y * v, n.z * v + this.v.z * 0.3), true);
    const upv = rot(t.rot, V(0, 1, 0)),
      a = { x: upv.z * -this.up, z: upv.x * this.up };
    const f = rot(t.rot, V(0, 0, -1)),
      wantYaw = this.yaw + this.turn,
      fy = Math.atan2(-f.x, -f.z);
    let dy = wantYaw - fy;
    dy = Math.atan2(Math.sin(dy), Math.cos(dy));
    t.body.setAngvel(V(a.x * 10, dy * 9, a.z * 10), true);
  }
  place(p, yaw = this.yaw) {
    this.pull = null;
    this.p = V(p.x, p.y, p.z);
    this.v = V();
    this.yaw = yaw;
    this.on = null;
    this.ground = false;
    this.push = V();
    this.body.setTranslation(this.middle(), true);
    this.still();
  }
}
export { qy };
