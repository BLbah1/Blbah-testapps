// Biscuit. Where he is and what he is doing. How he looks doing it is somebody else's job.
const V = (x = 0, y = 0, z = 0) => ({ x, y, z });
export class Cat {
  constructor(p, yaw = 0, pose = 'sit') {
    this.p = V(p.x, p.y, p.z);
    this.yaw = yaw;
    this.pose = pose;
    this.way = [];
    this.speed = 1.4;
    this.look = null;
    this.shown = true;
    this.gait = 0;
    this.k = 1;
    this.v = 0;
    this.air = null;
    this.word = null;
    this.then = null;
    this.friend = null;
  }
  /** walk along some points, then do something */
  go(points, speed = 1.4, then = null) {
    this.way = points.map(p => V(...p));
    this.speed = speed;
    this.pose = 'walk';
    this.then = then;
  }
  jump(to, h = 0.7, t = 0.6, then = null) {
    this.air = { a: { ...this.p }, b: V(...to), h, t, s: 0, then };
    this.pose = 'jump';
    this.yaw = Math.atan2(to[0] - this.p.x, to[2] - this.p.z);
  }
  /** sucked along a pipe */
  suck(path, then) {
    this.pipe = { path: path.map(p => V(...p)), i: 0, v: 0.6, then };
    this.pose = 'tube';
    this.way = [];
    this.air = null;
  }
  /** keep near somebody, the way cats do: not too near, and as if by accident */
  follow(friend) {
    this.friend = friend;
    this.think = 0;
  }
  trail(dt) {
    const f = this.friend.p,
      dx = f.x - this.p.x,
      dz = f.z - this.p.z,
      d = Math.hypot(dx, dz);
    this.think -= dt;
    if (d > 14) {
      this.p = V(f.x - (dx / d) * 3, f.y, f.z - (dz / d) * 3);
      return;
    }
    if (this.think > 0) return;
    this.think = 0.35;
    if (Math.abs(f.y - this.p.y) > 1.5 && this.friend.ground) this.p.y = f.y;
    if (d > 2.1) {
      const k = (d - 1.25) / d,
        s = Math.sin(this.p.x * 3 + this.p.z) * 0.25;
      this.way = [V(this.p.x + dx * k - (dz / d) * s, this.friend.ground ? f.y : this.p.y, this.p.z + dz * k + (dx / d) * s)];
      this.speed = d > 4.5 ? 4.6 : 1.8;
      this.pose = 'walk';
      this.then = null;
    }
  }
  sit(pose = 'sit') {
    this.way = [];
    this.pose = pose;
    this.v = 0;
  }
  tick(dt) {
    if (this.pipe) {
      const p = this.pipe;
      p.v = Math.min(9, p.v + dt * (p.v < 2 ? 3 : 16));
      let left = p.v * dt;
      while (left > 0 && p.i < p.path.length) {
        const t = p.path[p.i],
          b = V(t.x, t.y - (p.i > 2 ? 0.16 : 0.2), t.z),
          dx = b.x - this.p.x,
          dy = b.y - this.p.y,
          dz = b.z - this.p.z,
          d = Math.hypot(dx, dy, dz) || 1e-6,
          s = Math.min(d, left);
        this.p = V(this.p.x + (dx / d) * s, this.p.y + (dy / d) * s, this.p.z + (dz / d) * s);
        left -= s;
        if (d - s < 0.01) p.i++;
      }
      if (p.i >= p.path.length) {
        this.pipe = null;
        this.shown = false;
        p.then?.();
      }
      return;
    }
    if (this.air) {
      const a = this.air;
      a.s += dt / a.t;
      const s = Math.min(1, a.s);
      this.p = V(a.a.x + (a.b.x - a.a.x) * s, a.a.y + (a.b.y - a.a.y) * s + Math.sin(s * Math.PI) * a.h, a.a.z + (a.b.z - a.a.z) * s);
      if (s >= 1) {
        this.air = null;
        this.pose = 'sit';
        a.then?.();
      }
      return;
    }
    if (this.friend && !this.air) this.trail(dt);
    if (!this.way.length) {
      this.v += (0 - this.v) * Math.min(1, dt * 10);
      return;
    }
    const t = this.way[0],
      dx = t.x - this.p.x,
      dz = t.z - this.p.z,
      d = Math.hypot(dx, dz),
      want = Math.atan2(dx, dz);
    let dy = want - this.yaw;
    dy = Math.atan2(Math.sin(dy), Math.cos(dy));
    this.yaw += dy * Math.min(1, dt * 7);
    this.v += (this.speed * Math.max(0.25, Math.cos(dy)) - this.v) * Math.min(1, dt * 6);
    const s = Math.min(d, this.v * dt);
    if (d > 1e-4) {
      this.p.x += (dx / d) * s;
      this.p.z += (dz / d) * s;
    }
    this.p.y += (t.y - this.p.y) * Math.min(1, dt * 9);
    this.gait += s;
    if (d < 0.08) {
      this.way.shift();
      if (!this.way.length) {
        this.pose = 'sit';
        const f = this.then;
        this.then = null;
        f?.();
      }
    }
  }
}
