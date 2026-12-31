// The eyes of the game: draws what the rules say is there.
import * as THREE from 'three';
import { Gfx } from './gfx.js';
import { readPack } from './pack.js';
import { packList, packSize } from './room.js';
import { Actors } from './actors.js';
import { FX } from './fx.js';

const M = new THREE.Matrix4(),
  Q = new THREE.Quaternion(),
  P = new THREE.Vector3(),
  S = new THREE.Vector3(),
  ZERO = new THREE.Matrix4().makeScale(0, 0, 0);
const lerp = (a, b, t) => a + (b - a) * t;
const ease = t => t * t * (3 - 2 * t);

/** many copies of one shape */
class Batch {
  constructor(view, parts, cap = 24, extra = null) {
    this.cap = cap;
    this.list = [];
    this.meshes = parts.map(([geo, mat]) => {
      const g = new THREE.BufferGeometry();
      for (const k in geo.attributes) g.setAttribute(k, geo.attributes[k]);
      g.setIndex(geo.index);
      g.setDrawRange(geo.drawRange.start, geo.drawRange.count);
      this.fx ||= new THREE.InstancedBufferAttribute(new Float32Array(cap * 4), 4).setUsage(THREE.DynamicDrawUsage);
      g.setAttribute('iFx', this.fx);
      if (extra) {
        this.extra ||= new THREE.InstancedBufferAttribute(new Float32Array(cap * 4), 4);
        g.setAttribute('iSize', this.extra);
      }
      const m = new THREE.InstancedMesh(g, mat, cap);
      m.frustumCulled = false;
      m.count = 0;
      if (this.meshes0) m.instanceMatrix = this.meshes0.instanceMatrix;
      else this.meshes0 = m;
      view.gfx.scene.add(m);
      return m;
    });
    this.at = this.meshes0.instanceMatrix;
    this.at.setUsage(THREE.DynamicDrawUsage);
  }
  add(t) {
    if (this.list.length >= this.cap) return false;
    this.list.push(t);
    for (const m of this.meshes) m.count = this.list.length;
    return true;
  }
  remove(t) {
    const i = this.list.indexOf(t);
    if (i < 0) return;
    this.list.splice(i, 1);
    for (const m of this.meshes) m.count = this.list.length;
    this.all = true;
  }
  clear() {
    this.list = [];
    for (const m of this.meshes) m.count = 0;
  }
}

export class View {
  constructor(gfx, ui, sound) {
    this.gfx = gfx;
    this.ui = ui;
    this.snd = sound;
    this.batches = {};
    this.flying = [];
    this.tags = new Map();
    this.shakeT = 0;
    this.parts = {};
    this.t = 0;
    this.hover = null;
    this.bob = 0;
    this.kick = 0;
    this.gazeAt = null;
    this.look2 = { x: 0, y: 0 };
  }
  async load() {
    const { gfx } = this;
    const [props, hands, rects] = await Promise.all([
      readPack(gfx.grab('r/props.png')),
      readPack(gfx.grab('r/hands.png')),
      fetch(`${gfx.base}t/labels.json`).then(r => r.json()),
    ]);
    gfx.signs = await (await fetch(`${gfx.base}t/signs.json`)).json();
    this.props = props;
    this.packs = { ...(await packList(gfx.base)), size: packSize };
    this.rects = rects;
    this.spec = Object.fromEntries(Object.entries(props.shapes).map(([k, g]) => [k, g.userData.x]));
    this.makeLabels();
    this.makeBlobs();
    this.hands = new Hands(this, hands);
    this.fx = new FX(this);
    this.actors = new Actors(this);
    await this.actors.load();
    await gfx.settled();
  }
  static split(g, gfx, extra) {
    return g.userData.groups.map(([mat, start, count]) => {
      const q = new THREE.BufferGeometry();
      for (const k in g.attributes) q.setAttribute(k, g.attributes[k]);
      q.setIndex(g.index);
      q.setDrawRange(start, count);
      q.boundingSphere = g.boundingSphere;
      q.boundingBox = g.boundingBox;
      return [q, gfx.surface(mat, null, extra)];
    });
  }
  attach(game) {
    this.g = game;
    game.lampOn = m => {
      const c = this.gfx.cam,
        u = this.gfx.u,
        l = u.uLampP.value,
        d = u.uLampD.value,
        x = m.p.x - l.x,
        y = m.p.y + 1 - l.y,
        z = m.p.z - l.z,
        n = Math.hypot(x, y, z) || 1;
      return u.uLampA.value.w > 0.05 && n < 18 && (x * d.x + y * d.y + z * d.z) / n > 0.86;
    };
    for (const k in this.batches) this.batches[k].clear();
    this.tags.clear();
    this.flying = [];
    for (const k in this.parts) this.parts[k].removeFromParent();
    this.parts = {};
    this.actors.attach();
    this.roll = undefined;
    this.gazeAt = null;
    this.ui.quiet();
    this.ui.me.hidden = true;
    this.snd.hush();
    this.ui.words(game.words, game.pick);
    this.hands.show(game.word);
    this.film(false);
  }

  // ------------------------------------------------------------------ things
  batchFor(t) {
    const pack = t.spec.pack,
      key = pack ? 'pack:' + this.packs.list[pack].kind : t.name;
    if (this.batches[key]) return this.batches[key];
    const { gfx } = this;
    if (pack) {
      const kind = { box: 0, can: 1, bot: 2, tin: 3 }[this.packs.list[pack].kind];
      return (this.batches[key] = new Batch(
        this,
        [[Gfx.packShape(kind), gfx.loosePackets(kind === 0 ? 'packA' : 'packB', this.packs.rects, [0.38, 0.24, 0.2, 0.26][kind])]],
        48,
        true,
      ));
    }
    return (this.batches[key] = new Batch(this, View.split(this.props.shapes[t.name], gfx, { instance: 1, key: 'i' }), 40));
  }
  add(t) {
    const b = this.batchFor(t);
    if (!b.add(t)) return;
    t.batch = b;
    const p = t.pos,
      q = t.rot;
    t.a = { p: { ...p }, q: { ...q }, k: t.k };
    t.b = { p: { ...p }, q: { ...q }, k: t.k };
    t.fx = [0, 0, 0, 0];
    if (b.extra) {
      b.all = true;
    }
  }
  smash(t) {
    t.batch?.remove(t);
    this.untag(t);
    this.fx?.shards(t);
    this.snd.play(t.spec.snd === 'plastic' || t.spec.snd === 'tin' ? 'smashhard' : 'smash', { at: t.pos });
  }
  lost(t) {
    if (!t.home) {
      t.batch?.remove(t);
      this.untag(t);
    }
  }
  unshelve(p) {
    const r = this.gfx.rooms.find(q => q.name === p.room),
      s = r?.shelf[p.i];
    if (!s) return;
    const a = s.m.userData.near.attributes.iSize;
    a.setXYZ(s.j, 0, 0, 0);
    a.needsUpdate = true;
    this.snd.play('take', { at: p });
  }
  /** remember where everything was before a step, so the picture can be smooth between steps */
  before() {
    for (const t of this.g.sim.things)
      if (t.a && (!t.body.isSleeping() || t.k !== t.kTo || t.dirty !== 0)) {
        t.a.p = t.b.p;
        t.a.q = t.b.q;
        t.a.k = t.b.k;
      }
    const y = this.g.you;
    y.e0 = y.e1 || y.eye;
    y.r0 = y.r1 || 0;
  }
  after() {
    for (const t of this.g.sim.things)
      if (t.b) {
        const s = t.body.isSleeping() && t.k === t.b.k;
        if (!s) {
          t.b = { p: t.pos, q: t.rot, k: t.k };
          t.dirty = 2;
        } else if (t.dirty) {
          t.dirty--;
          t.a.p = t.b.p;
          t.a.q = t.b.q;
          t.a.k = t.b.k;
        }
      }
    this.g.you.e1 = this.g.you.eye;
  }
  things(al, dt) {
    const g = this.g;
    let n = 0;
    const u = this.gfx.u;
    for (const b of Object.values(this.batches)) {
      let any = false,
        anyFx = false;
      b.list.forEach((t, i) => {
        const w = t.word,
          f = t.fx,
          hot = this.hover === t && !g.busy ? 1 : 0;
        const a0 = f[0],
          a1 = f[1],
          a2 = f[2];
        f[0] += ((w === 'FROZEN' ? 1 : 0) - f[0]) * Math.min(1, dt * 8);
        f[1] += ((w === 'LIGHT' ? 2.4 : 0) - f[1]) * Math.min(1, dt * 8);
        f[2] += (hot - f[2]) * Math.min(1, dt * 14);
        if (b.all || Math.abs(a0 - f[0]) + Math.abs(a1 - f[1]) + Math.abs(a2 - f[2]) > 1e-4) {
          b.fx.setXYZW(i, f[0], f[1], f[2], 0);
          anyFx = true;
        }
        if (w === 'LIGHT' && n < 6) {
          const p = t.pos;
          u.uPt.value[n].set(p.x, p.y + 0.05, p.z, 9);
          u.uPtC.value[n].setRGB(2.6, 2.1, 1.25).multiplyScalar(f[1] / 2.4);
          n++;
        }
        if (b.all || t.dirty || t.held || !t.M) {
          const { a, b: c } = t;
          P.set(lerp(a.p.x, c.p.x, al), lerp(a.p.y, c.p.y, al), lerp(a.p.z, c.p.z, al));
          Q.set(a.q.x, a.q.y, a.q.z, a.q.w).slerp(new THREE.Quaternion(c.q.x, c.q.y, c.q.z, c.q.w), al);
          const k = lerp(a.k, c.k, al);
          M.compose(P, Q, S.setScalar(k));
          b.at.setXYZW ? 0 : 0;
          M.toArray(b.at.array, i * 16);
          any = true;
          t.M ||= new THREE.Matrix4();
          t.M.copy(M);
          if (b.extra && b.all) {
            const s = t.spec.half;
            b.extra.setXYZW(i, s[0] * 2, s[1] * 2, s[2] * 2, this.packs.ids.indexOf(t.spec.pack));
          }
        }
      });
      if (b.all && b.extra) b.extra.needsUpdate = true;
      if (any) b.at.needsUpdate = true;
      if (anyFx) b.fx.needsUpdate = true;
      b.all = false;
    }
    const y = g.you;
    if (y.word === 'LIGHT' && n < 6) {
      u.uPt.value[n].set(y.p.x, y.p.y + y.up * 2.3 * y.k, y.p.z, 11);
      u.uPtC.value[n].setRGB(2.6, 2.1, 1.25);
      n++;
    }
    const m = g.man;
    if (m?.word === 'LIGHT' && n < 6) {
      u.uPt.value[n].set(m.p.x, 1.3, m.p.z, 8);
      u.uPtC.value[n].setRGB(2.4, 1.9, 1.1);
      n++;
    }
    for (const l of this.stage?.lamps || []) {
      const k = l.k();
      if (k > 0.01 && n < 6) {
        u.uPt.value[n].set(...l.p, l.r);
        u.uPtC.value[n].setRGB(...l.c).multiplyScalar(k);
        n++;
      }
    }
    u.uPtN.value = n;
  }

  // ------------------------------------------------------------------ stickers
  makeLabels() {
    const g = new THREE.PlaneGeometry(1, 1, 16, 6),
      n = 40;
    this.lab = {
      g: new THREE.InstancedBufferGeometry(),
      at: new THREE.InstancedBufferAttribute(new Float32Array(n * 16), 16),
      r: new THREE.InstancedBufferAttribute(new Float32Array(n * 4), 4),
      d: new THREE.InstancedBufferAttribute(new Float32Array(n * 4), 4),
      n: 0,
      max: n,
    };
    const L = this.lab;
    L.g.setAttribute('position', g.attributes.position);
    L.g.setAttribute('uv', g.attributes.uv);
    L.g.setIndex(g.index);
    L.g.setAttribute('iM', L.at);
    L.g.setAttribute('iR', L.r);
    L.g.setAttribute('iD', L.d);
    L.g.instanceCount = 0;
    const m = new THREE.Mesh(L.g, this.gfx.stickers());
    m.frustumCulled = false;
    m.userData.noShadow = true;
    m.renderOrder = 2;
    this.gfx.scene.add(m);
    this.labMesh = m;
  }
  /** how big the sticker is on this thing, and how round its place is */
  tagShape(t, at) {
    const s = t.spec;
    if (!s) return t.tag2 || { h: t.name === 'manager' ? 0.16 : t.name?.startsWith('door') ? 0.2 : 0.17, bend: 0 };
    const h = s.half,
      round = s.col[0][0] !== 'b' && Math.abs(at.n.y) < 0.8,
      w = Math.abs(at.n.z) > 0.6 ? h[0] : Math.abs(at.n.x) > 0.6 ? h[2] : Math.min(h[0], h[2]),
      v = Math.abs(at.n.y) > 0.6 ? Math.min(h[0], h[2]) : h[1];
    const size = Math.max(0.038, Math.min(0.15, v * 0.95, w * 0.92));
    return { h: size, bend: round ? 1 / (s.col[0][0] === 'c' ? s.col[0][5] : s.col[0][4]) : 0 };
  }
  word(t, w) {
    const at = t.label;
    if (!at || t === this.g?.you) return;
    const s = this.tagShape(t, at);
    this.tags.set(t, { t, w, at, ...s, pop: 0, up: at.up });
    if (t.fx) t.dirty = 2;
  }
  peeled(t) {
    this.untag(t);
    if (t.fx) t.dirty = 2;
  }
  untag(t) {
    this.tags.delete(t);
  }
  /** the frame a sticker sits in: place, across, up, out */
  static frame(p, n, up, out = new THREE.Matrix4()) {
    const N = new THREE.Vector3(n.x, n.y, n.z).normalize(),
      U = up ? new THREE.Vector3(up.x, up.y, up.z) : Math.abs(N.y) > 0.85 ? new THREE.Vector3(0, 0, -1) : new THREE.Vector3(0, 1, 0);
    const X = U.clone().cross(N).normalize();
    U.copy(N).cross(X);
    out.makeBasis(X, U, N);
    out.setPosition(p.x, p.y, p.z);
    return out;
  }
  labels(dt) {
    const L = this.lab;
    let i = 0;
    const put = (m, w, h, bend, peel, lift = 0) => {
      if (i >= L.max) return;
      m.toArray(L.at.array, i * 16);
      const r = this.rects[w] || this.rects.blank;
      L.r.setXYZW(i, r[0], r[1], r[2], r[3]);
      L.d.setXYZW(i, h, bend, peel, lift);
      i++;
    };
    const F = new THREE.Matrix4(),
      T = new THREE.Matrix4();
    for (const g of this.tags.values()) {
      if (g.wait > 0) {
        g.wait -= dt;
        continue;
      }
      g.pop = Math.min(1, g.pop + dt * 7);
      const t = g.t;
      if (t.M) T.copy(t.M);
      else {
        const p = t.pos,
          q = t.rot,
          k = t.k && t.name === 'manager' ? t.k : 1;
        T.compose(P.set(p.x, p.y, p.z), Q.set(q.x, q.y, q.z, q.w), S.setScalar(k));
      }
      if (!g.f) g.f = View.frame(g.at.p, g.at.n, g.at.up);
      F.multiplyMatrices(T, g.f);
      const pop = g.pop < 1 ? 1 + Math.sin(g.pop * Math.PI) * 0.22 : 1;
      put(F, g.w, g.h * pop, g.bend / pop, 0);
    }
    for (const f of [...this.flying]) {
      f.s += dt / f.t;
      if (f.s >= 1) {
        this.flying.splice(this.flying.indexOf(f), 1);
        f.end?.();
        continue;
      }
      const a = ease(f.s),
        to = f.to();
      P.lerpVectors(f.a, to, f.out ? f.s : a);
      P.y += Math.sin(a * Math.PI) * f.arc;
      Q.setFromEuler(new THREE.Euler(Math.sin(f.s * 9 + f.r) * 0.9 * f.spin, f.r + f.s * 7 * f.spin, Math.cos(f.s * 7) * 0.7 * f.spin));
      const c = this.gfx.cam.quaternion;
      Q.premultiply(c);
      F.compose(P, Q, S.setScalar(1));
      put(F, f.w, lerp(f.h0, f.h1, a), 0, f.out ? 0 : Math.max(0, 0.75 - f.s * 1.6));
    }
    L.g.instanceCount = i;
    L.at.needsUpdate = L.r.needsUpdate = L.d.needsUpdate = true;
  }
  shot(p, n, w) {
    const g = this.tags;
    this.hands.fire();
    this.snd.play('stick');
    const a = this.hands.muzzle(),
      d = a.distanceTo(P.set(p.x, p.y, p.z));
    const t = Math.min(0.16, 0.035 + d * 0.012),
      to = new THREE.Vector3(p.x, p.y, p.z);
    this.flying.push({
      w,
      a,
      to: () => to,
      s: 0,
      t,
      arc: 0,
      h0: 0.03,
      h1: 0.08,
      r: 0,
      spin: 0,
      out: true,
      end: () => this.snd.play('slap', { at: p }),
    });
    setTimeout(() => {}, 0);
    this.lateTag = t;
    queueMicrotask(() => {
      const last = [...g.values()].at(-1);
      if (last && last.w === w) last.wait = t;
    });
  }
  tear(t, w, far) {
    const p = t.pos,
      a = new THREE.Vector3(p.x, p.y, p.z),
      l = t.label;
    if (l) {
      const q = t.rot,
        k = t.k || 1;
      a.set(l.p.x * k, l.p.y * k, l.p.z * k)
        .applyQuaternion(Q.set(q.x, q.y, q.z, q.w))
        .add(P.set(p.x, p.y, p.z));
    }
    this.snd.play('peel', { at: p });
    this.hands.pull();
    const d = a.distanceTo(this.gfx.cam.position);
    this.flying.push({
      w,
      a,
      to: () => this.hands.muzzle(),
      s: 0,
      t: 0.24 + Math.min(0.3, d * 0.02),
      arc: 0.15 + d * 0.02,
      h0: 0.1,
      h1: 0.035,
      r: 0.3,
      spin: 1,
      end: () => {
        this.snd.play('load');
        this.hands.fresh();
      },
    });
    this.fx?.bits(a);
  }
  returned(w) {
    this.ui.note(`${w} is back in the gun.`);
    this.snd.play('load');
  }

  // ------------------------------------------------------------------ soft shadows under things
  makeBlobs() {
    const n = 90,
      g = new THREE.InstancedBufferGeometry(),
      p = new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2);
    g.setAttribute('position', p.attributes.position);
    g.setAttribute('uv', p.attributes.uv);
    g.setIndex(p.index);
    const A = new THREE.InstancedBufferAttribute(new Float32Array(n * 4), 4),
      B = new THREE.InstancedBufferAttribute(new Float32Array(n * 4), 4);
    g.setAttribute('iA', A);
    g.setAttribute('iB', B);
    g.instanceCount = 0;
    const m = new THREE.Mesh(g, this.gfx.blobs());
    m.frustumCulled = false;
    m.renderOrder = 1;
    m.userData.noShadow = true;
    m.userData.floor = true;
    this.gfx.scene.add(m);
    this.blob = { g, A, B, n };
  }
  shadows() {
    const { g, A, B, n } = this.blob,
      sim = this.g.sim,
      c = this.gfx.cam.position;
    let i = 0;
    const put = (x, y, z, turn, w, d, dark, soft) => {
      if (i < n) {
        A.setXYZW(i, x, y + 0.004, z, turn);
        B.setXYZW(i, w, d, dark, soft);
        i++;
      }
    };
    for (const t of sim.things) {
      const p = t.pos;
      if (Math.hypot(p.x - c.x, p.z - c.z) > 16) continue;
      if (t.dirty || !t.sh || t.held) {
        const h = t.half,
          r = sim.ray({ x: p.x, y: p.y, z: p.z }, { x: 0, y: -1, z: 0 }, 3.2, [t, sim.you]);
        if (!r) t.sh = { y: -99 };
        else {
          const q = t.rot,
            up = 1 - 2 * (q.x * q.x + q.z * q.z),
            lying = Math.abs(up) < 0.6;
          const f = Math.atan2(2 * (q.w * q.y + q.x * q.z), 1 - 2 * (q.y * q.y + q.x * q.x));
          const gap = Math.max(0, r.t - (lying ? Math.min(h.x, h.z) : h.y));
          t.sh = {
            y: r.p.y,
            turn: lying ? 0 : f,
            w: (lying ? Math.max(h.x, h.y, h.z) : h.x) * 2,
            d: (lying ? Math.max(h.x, h.y, h.z) : h.z) * 2,
            dark: 0.62 * Math.max(0, 1 - gap / 1.6),
            soft: 0.1 + gap * 0.5,
          };
        }
      }
      const s = t.sh;
      if (s.y > -50) put(p.x, s.y, p.z, s.turn, s.w, s.d, s.dark, s.soft);
    }
    const m = this.g.man;
    if (m && m.shown !== false) put(m.p.x, m.p.y, m.p.z, m.yaw, 0.7 * m.k, 0.34 * m.k, 0.6 / (1 + m.lift * 2), 0.12 + m.lift * 0.4);
    const k = this.g.cat;
    if (k?.shown && k.pose !== 'tube' && k.pose !== 'held') {
      const r = sim.ray({ x: k.p.x, y: k.p.y + 0.2, z: k.p.z }, { x: 0, y: -1, z: 0 }, 2.5, [sim.you]);
      if (r) {
        const low = k.pose === 'sit' || k.pose === 'loaf' || k.pose === 'sleep',
          z = low ? 0.035 * k.k : 0;
        put(
          k.p.x + Math.sin(k.yaw) * z,
          r.p.y,
          k.p.z + Math.cos(k.yaw) * z,
          k.yaw,
          (low ? 0.23 : 0.2) * k.k,
          (low ? 0.3 : 0.42) * k.k,
          low ? 0.82 : 0.6,
          low ? 0.07 : 0.1,
        );
      }
    }
    g.instanceCount = i;
    A.needsUpdate = B.needsUpdate = true;
  }

  // ------------------------------------------------------------------ parts of the building that move
  part(fixture, name, room) {
    const g = room?.data.shapes[name];
    if (!g) return null;
    const G = new THREE.Group();
    for (const [q, m] of View.split(g, this.gfx, { key: 'part' })) {
      const k = new THREE.Mesh(q, m);
      if (/^(glow|neon)/.test(m.name || '')) k.userData.noShadow = true;
      if (q === undefined) continue;
      G.add(k);
    }
    this.gfx.scene.add(G);
    if (fixture) {
      fixture.mesh = G;
    }
    this.parts[name + (fixture?.id || '')] = G;
    return G;
  }
  fixtures() {
    for (const f of this.g.sim.fixtures)
      if (f.mesh) {
        const p = f.pos,
          q = f.rot;
        f.mesh.position.set(p.x, p.y, p.z);
        f.mesh.quaternion.set(q.x, q.y, q.z, q.w);
      }
  }

  // ------------------------------------------------------------------ one picture
  frame(dt, al) {
    const { g, gfx } = this,
      y = g.you,
      cam = gfx.cam;
    this.t += dt;
    const e0 = y.e0 || y.eye,
      e1 = y.e1 || y.eye;
    const s = this.ui.set;
    // your head
    this.rollTo = y.up < 0 ? Math.PI : 0;
    this.roll = this.roll === undefined ? this.rollTo : this.roll + (this.rollTo - this.roll) * Math.min(1, dt * 7);
    this.step = lerp(this.step || 0, y.ground ? Math.hypot(y.v.x, y.v.z) : 0, Math.min(1, dt * 8));
    const bobK = (s.bob ? 1 : 0) * Math.min(1, this.step / 4);
    this.bob += (this.step * dt * 1.75) / Math.sqrt(y.k);
    const bx = Math.sin(this.bob * 1.0) * 0.014 * bobK,
      by = -Math.abs(Math.cos(this.bob)) * 0.022 * bobK;
    this.landDip = (this.landDip || 0) * Math.exp(-dt * 9);
    if (this.gazeAt) {
      const G = this.gazeAt;
      G.t -= dt;
      const o = cam.position,
        d = G.p;
      const wy = Math.atan2(-(d.x - o.x), -(d.z - o.z)),
        wp = Math.atan2(d.y - o.y, Math.hypot(d.x - o.x, d.z - o.z));
      let dy = wy - y.yaw;
      dy = Math.atan2(Math.sin(dy), Math.cos(dy));
      const k = Math.min(1, dt * 3.4);
      y.yaw += dy * k;
      y.pitch += (wp - y.pitch) * k;
      if (G.t <= 0) this.gazeAt = null;
    }
    cam.position.set(lerp(e0.x, e1.x, al), lerp(e0.y, e1.y, al) - (this.sink || 0) + (by - this.landDip) * y.up * y.k, lerp(e0.z, e1.z, al));
    cam.up.set(0, 1, 0);
    this.shakeT = Math.max(0, this.shakeT - dt);
    const sh = this.shakeT * (s.bob ? 0.03 : 0.008);
    const E = new THREE.Euler(
      y.pitch + Math.sin(this.t * 61) * sh,
      y.yaw + bx * 0.4 + Math.sin(this.t * 53) * sh,
      this.roll + bx * 0.25 + (this.ko || 0),
      'YXZ',
    );
    cam.quaternion.setFromEuler(E);
    if (y.word === 'OUT OF ORDER') cam.rotateZ(Math.sin(this.t * 1.3) * 0.12 + 0.1);
    const fov = this.closeUp ? 52 : s.fov + (y.k < 1 ? 6 : 0) + Math.min(7, Math.max(0, this.step - 4) * 1.6);
    if (Math.abs(cam.fov - fov) > 0.05) {
      cam.fov += (fov - cam.fov) * Math.min(1, dt * (this.closeUp ? 0.55 : 7));
      cam.near = 0.05 * Math.min(1, y.k);
      cam.updateProjectionMatrix();
    }
    cam.updateMatrixWorld();
    // what you are pointing at
    if (g.busy || g.frozenYou) {
      this.hover = null;
      this.ui.aim(null, g);
    } else {
      const a = g.look();
      this.aim = a;
      this.hover = a && !a.still && !a.packet && a.t < 15 ? a.what : null;
      this.ui.aim(a, g);
    }
    this.things(al, dt);
    this.fixtures();
    this.labels(dt);
    this.shadows();
    this.hands.frame(dt);
    this.actors?.frame(dt);
    this.fx?.frame(dt);
    this.stage?.frame?.(dt);
  }
  // ------------------------------------------------------------------ small things the rules ask for
  words() {
    this.ui.words(this.g.words, this.g.pick);
    this.hands.show(this.g.word);
    this.snd.play('tick');
  }
  gun() {
    this.hands.take();
  }
  click(t) {
    this.snd.play('nope');
    if (t) this.ui.note(t);
    this.hands.dud();
  }
  warning() {
    this.hands.warn();
    this.snd.play('nope');
    this.ui.note('It says NOT for use on people. Is that NOT a sticker? Right click.', 4.6);
  }
  notOff() {
    this.snd.play('peel');
    this.hands.warnT = 1.6;
  }
  selfWord(w) {
    this.ui.selfWord(w);
    this.snd.play(w ? 'slap' : 'peel');
    this.hands.self(w);
  }
  goal(t) {
    this.ui.goal(t);
    this.snd.play('goal');
  }
  tip(id, t) {
    this.ui.tip(id, t);
  }
  tipDone(id) {
    this.ui.tipDone(id);
  }
  speak(l) {
    this.ui.speak(l);
    this.snd.voice(l);
  }
  quiet(l) {
    this.ui.quiet(l);
  }
  hush() {
    this.snd.hush();
  }
  sound(n, o) {
    this.snd.play(n, o);
  }
  shake(k) {
    this.shakeT = Math.max(this.shakeT, k);
  }
  gaze(p, t) {
    this.gazeAt = { p, t };
  }
  jump() {
    this.snd.play('jump');
  }
  land(v, what) {
    this.landDip = Math.min(0.16, v * 0.012);
    this.snd.play('land', { k: Math.min(1, v / 9) });
    if (v > 3) this.fx?.dust?.(this.g.you.p, v);
  }
  boing(t) {
    this.snd.play('boing');
    this.hands.lift();
  }
  grab(t) {
    this.snd.play('grab', { kind: t.spec.snd });
  }
  throw(t) {
    this.snd.play('throw');
    this.hands.fire(0.5);
  }
  drop() {
    this.snd.play('drop');
  }
  stomp() {
    this.shake(0.4);
    this.snd.play('stomp');
  }
  pling(t) {
    this.snd.play('boing2', { at: t.pos });
  }
  out(why) {
    this.ui.fade(1, 0.9);
    this.snd.play(why === 'shelved' ? 'shelved' : 'out');
    this.shake(0.5);
  }
  wake() {
    this.ui.fade(0, 0.8);
    this.snd.play('beep');
  }
  film(on) {
    this.ui.film(on);
    this.hands.gone = this.closeUp = on;
  }
  finish(d) {
    this.ui.root.dispatchEvent(new CustomEvent('finish', { detail: d }));
  }
  unbadge() {
    this.tags.delete('badge');
  }
  man(m) {
    this.actors?.man(m);
    if (!m.bare)
      this.tags.set('badge', { t: m, w: 'MANAGER', at: { p: { x: 0.13, y: 0.34, z: 0.054 }, n: { x: 0, y: 0, z: 1 } }, h: 0.115, bend: 0, pop: 1 });
  }
  fish(on) {
    this.hands.bagP.visible = on;
    this.hands.bk = 0;
  }
  save(n) {
    this.ui.save(n);
  }
  next(n) {
    this.ui.next(n);
  }
}

/** the gun, the gloves, the fish in his bag. they are drawn last, over everything */
class Hands {
  constructor(view, pack) {
    this.v = view;
    const { gfx } = view;
    const scene = (this.scene = new THREE.Scene());
    gfx.hand = scene;
    gfx.handCam = this.cam = new THREE.PerspectiveCamera(52, 1, 0.02, 6);
    this.root = new THREE.Group();
    scene.add(this.root);
    this.root.matrixAutoUpdate = false;
    const mk = names => {
      const G = new THREE.Group();
      for (const n of names)
        for (const [q, m] of View.split(pack.shapes[n], gfx, { key: 'hand' })) {
          const k = new THREE.Mesh(q, m);
          k.frustumCulled = false;
          if (/bag/.test(n) && m.transparent) k.renderOrder = n === 'bag' ? 6 : 5;
          G.add(k);
          (G.userData[n] ||= []).push(k);
        }
      return G;
    };
    this.gunG = mk(['gun', 'gunlens', 'guntrig', 'gunhand']);
    this.trig = new THREE.Group();
    for (const k of this.gunG.userData.guntrig) this.trig.add(k);
    this.trig.position.set(0, -0.018, -0.028);
    this.gunG.add(this.trig);
    this.gunP = new THREE.Group();
    this.gunP.add(this.gunG);
    this.root.add(this.gunP);
    this.gunP.visible = false;
    // the little screen: which word is in the barrel
    const c = (this.canvas = document.createElement('canvas'));
    c.width = 384;
    c.height = 216;
    this.ctx = c.getContext('2d');
    this.ctex = new THREE.CanvasTexture(c);
    this.ctex.colorSpace = THREE.SRGBColorSpace;
    this.ctex.anisotropy = 4;
    const sc = this.gunG.children.filter(k => k.isMesh && k.material.name === 'screen')[0];
    if (sc) sc.material = gfx.lit(this.ctex, 1.15);
    this.lens = this.gunG.userData.gunlens;
    // the warning on its side: a printed plate, and the one word on it that is a sticker
    const plate = new THREE.Mesh(new THREE.PlaneGeometry(0.082, 0.0512), gfx.surface('signs', null, { key: 'plate', cut: 1 }));
    this.uv(plate, view.spec && gfx.signs?.warn);
    plate.position.set(-0.0299, 0.0605, -0.012);
    plate.rotation.y = -Math.PI / 2;
    plate.geometry.setAttribute(
      'color',
      new THREE.Float32BufferAttribute([0.5, 0.5, 0.5, 1, 0.5, 0.5, 0.5, 1, 0.5, 0.5, 0.5, 1, 0.5, 0.5, 0.5, 1], 4),
    );
    this.gunG.add(plate);
    this.plate = plate;
    const no = new THREE.Mesh(new THREE.PlaneGeometry(0.024, 0.012), gfx.lit(gfx.picture('t/labels.webp', { repeat: false }), 0, 'sticker'));
    no.position.set(-0.0304, 0.0588, -0.0385);
    no.rotation.y = -Math.PI / 2;
    no.rotation.x = 0.04;
    this.uv(no, view.rects.NOT);
    this.gunG.add(no);
    this.not = no;
    this.bagP = new THREE.Group();
    this.bagG = mk(['bagwater', 'bag', 'bagtie', 'baghand']);
    this.fishG = mk(['fish', 'fishjaw']);
    this.jaw = new THREE.Group();
    for (const k of this.fishG.userData.fishjaw) this.jaw.add(k);
    this.fishG.add(this.jaw);
    this.fishG.scale.setScalar(0.62);
    this.fishG.position.set(0, -0.172, 0);
    this.bagG.add(this.fishG);
    this.bagP.add(this.bagG);
    this.root.add(this.bagP);
    this.bagP.visible = false;
    this.k = 0;
    this.recoil = 0;
    this.pullT = 0;
    this.warnT = 0;
    this.sway = { x: 0, y: 0 };
    this.swing = { x: 0, vx: 0, z: 0, vz: 0 };
    this.up = 0;
    this.word = undefined;
    this.talk = 0;
    this.show(null);
  }
  copyFish() {
    const G = new THREE.Group(),
      J = new THREE.Group();
    for (const k of this.fishG.userData.fish) G.add(k.clone());
    for (const k of this.fishG.userData.fishjaw) J.add(k.clone());
    G.add(J);
    G.userData.jaw = J;
    return G;
  }
  /** the bag with him in it, to stand on a counter */
  copyBag() {
    const G = new THREE.Group();
    for (const n of ['bagwater', 'bag', 'bagtie'])
      for (const k of this.bagG.userData[n]) {
        const q = k.clone();
        q.renderOrder = k.renderOrder;
        G.add(q);
      }
    const F = this.copyFish();
    F.scale.setScalar(0.62);
    F.position.set(0, -0.172, 0);
    G.add(F);
    G.userData.fish = F;
    return G;
  }
  copyGun() {
    const G = new THREE.Group();
    for (const k of this.gunG.children) if (k.isMesh && !this.gunG.userData.gunhand.includes(k)) G.add(k.clone());
    return G;
  }
  uv(m, r) {
    if (!r) return;
    const u = m.geometry.attributes.uv;
    u.setXY(0, r[0], r[3]);
    u.setXY(1, r[2], r[3]);
    u.setXY(2, r[0], r[1]);
    u.setXY(3, r[2], r[1]);
  }
  show(w) {
    if (this.word === w) return;
    this.word = w;
    const c = this.ctx;
    c.fillStyle = '#12181a';
    c.fillRect(0, 0, 384, 216);
    const im = this.v.gfx.tex['t/labels.webp']?.image;
    if (w && im) {
      const r = this.v.rects[w];
      c.save();
      c.translate(24, 24);
      c.imageBitmap = null;
      c.scale(1, -1);
      c.drawImage(im, r[0] * im.width, r[1] * im.height, (r[2] - r[0]) * im.width, (r[3] - r[1]) * im.height, 0, -168, 336, 168);
      c.restore();
    } else {
      c.fillStyle = '#7fe0a8';
      c.font = '700 52px Dela, sans-serif';
      c.textAlign = 'center';
      c.fillText('EMPTY', 192, 126);
    }
    this.ctex.needsUpdate = true;
  }
  take() {
    this.gunP.visible = true;
    this.k = 0;
  }
  carry() {
    this.bagP.visible = true;
    this.bk = 0;
  }
  fire(k = 1) {
    this.recoil = k;
    this.trigT = 1;
  }
  pull() {
    this.pullT = 1;
  }
  fresh() {
    this.recoil = Math.max(this.recoil, 0.25);
  }
  dud() {
    this.trigT = 1;
    this.recoil = Math.max(this.recoil, 0.12);
  }
  warn() {
    this.warnT = 5;
  }
  self(w) {
    this.selfT = 1;
  }
  lift() {
    this.up = 0.05;
  }
  muzzle() {
    const v = new THREE.Vector3(0, 0.026, -0.15);
    if (!this.gunP.visible) return v.set(0.1, -0.2, -0.4).applyMatrix4(this.v.gfx.cam.matrixWorld);
    this.gunG.updateWorldMatrix(true, false);
    v.applyMatrix4(this.gunG.matrixWorld);
    const c = this.v.gfx.cam,
      h = this.cam;
    v.applyMatrix4(c.matrixWorldInverse);
    const s = Math.tan((c.fov * Math.PI) / 360) / Math.tan((h.fov * Math.PI) / 360);
    v.x *= s;
    v.y *= s;
    return v.applyMatrix4(c.matrixWorld);
  }
  frame(dt) {
    const { gfx, g } = this.v,
      c = gfx.cam,
      h = this.cam,
      y = g.you;
    h.aspect = c.aspect;
    h.position.copy(c.position);
    h.quaternion.copy(c.quaternion);
    h.updateProjectionMatrix();
    h.updateMatrixWorld();
    this.root.matrix.copy(c.matrixWorld);
    this.root.matrixWorldNeedsUpdate = true;
    const t = this.v.t,
      l = this.v.look2;
    const damp = (a, k) => a * Math.exp(-dt * k);
    this.not.visible = !g.canSelf;
    this.sway.x = damp(this.sway.x, 9) + l.x * 0.00055;
    this.sway.y = damp(this.sway.y, 9) + l.y * 0.00055;
    const sx = Math.max(-0.05, Math.min(0.05, this.sway.x)),
      sy = Math.max(-0.05, Math.min(0.05, this.sway.y));
    l.x = l.y = 0;
    this.recoil = damp(this.recoil, 13);
    this.pullT = damp(this.pullT, 7);
    this.trigT = damp(this.trigT || 0, 16);
    this.warnT = Math.max(0, this.warnT - dt);
    this.selfT = damp(this.selfT || 0, 5);
    this.k = Math.min(1, this.k + dt * 2.6);
    this.up = damp(this.up, 5);
    const b = this.v.bob,
      mv = Math.min(1, this.v.step / 4.5),
      busy = y.held ? 1 : 0;
    this.hold = lerp(this.hold || 0, busy, Math.min(1, dt * 9));
    const air = Math.max(-0.03, Math.min(0.03, -y.v.y * y.up * 0.004));
    this.airL = lerp(this.airL || 0, air, Math.min(1, dt * 8));
    const w = (this.wk = lerp(this.wk || 0, this.warnT > 0 || this.inspect ? 1 : 0, Math.min(1, dt * 8)));
    const e = 1 - (1 - this.k) ** 3;
    const G = this.gunP;
    this.awayK = lerp(this.awayK || 0, this.gone ? 2.6 : g.cat?.held ? 1 : 0, Math.min(1, dt * (this.gone ? 2.5 : 5)));
    G.position.set(
      0.185 + Math.sin(b) * 0.007 * mv - sx - w * 0.16 + this.hold * 0.05,
      -0.185 -
        Math.abs(Math.cos(b)) * 0.008 * mv +
        sy -
        (1 - e) * 0.4 +
        this.airL +
        this.up * 0.4 +
        Math.sin(t * 1.4) * 0.0012 +
        w * 0.165 -
        this.hold * 0.05 -
        this.awayK * 0.3,
      -0.4 + this.recoil * 0.045 - this.pullT * 0.035 + w * 0.06,
    );
    G.rotation.set(
      -0.02 + this.recoil * 0.22 + sy * 1.2 + this.pullT * -0.12 - w * 0.02 - this.selfT * 0.6,
      0.1 + sx * 1.6 + w * 1.42 + this.hold * 0.12,
      -0.05 - Math.sin(b) * 0.012 * mv + w * 0.04 + this.selfT * 0.8,
    );
    this.trig.rotation.x = this.trigT * -0.35;
    if (this.bagP.visible) {
      this.bk = Math.min(1, (this.bk || 0) + dt * 2);
      const s = this.swing,
        ax = y.v.x * Math.cos(y.yaw) - y.v.z * Math.sin(y.yaw),
        az = -(y.v.x * Math.sin(y.yaw) + y.v.z * Math.cos(y.yaw));
      const fx = (ax - (s.ax || 0)) / Math.max(dt, 0.004),
        fz = (az - (s.az || 0)) / Math.max(dt, 0.004);
      s.ax = ax;
      s.az = az;
      s.vx += (-s.x * 60 - s.vx * 3.4 - fx * 0.05 + sx * 60) * dt;
      s.vz += (-s.z * 60 - s.vz * 3.4 + fz * 0.05 + Math.sin(b * 2) * mv * 1.2) * dt;
      s.x = Math.max(-0.6, Math.min(0.6, s.x + s.vx * dt));
      s.z = Math.max(-0.6, Math.min(0.6, s.z + s.vz * dt));
      const q = 1 - (1 - this.bk) ** 3,
        B = this.bagP;
      const far = w * 0.12;
      B.position.set(
        -0.305 - sx - far - this.hold * 0.03,
        -0.02 - (1 - q) * 0.5 + Math.abs(Math.cos(b)) * 0.007 * mv + sy + this.airL * 0.6 - far - this.awayK * (this.gone ? 0.36 : 0.16),
        -0.56,
      );
      B.rotation.set(s.z * 0.8, 0.0, s.x * 0.8);
      const F = this.fishG,
        sp = g.speaking?.who === 'F';
      this.high = lerp(this.high ?? 1, sp || g.queue[0]?.who === 'F' ? 1 : 0, Math.min(1, dt * 3.2));
      B.position.x -= (1 - this.high) * 0.022;
      B.position.y -= (1 - this.high) * 0.07;
      this.talk = lerp(this.talk, sp ? 0.5 + 0.5 * Math.sin(t * 23) * Math.sin(t * 9.1 + 1) : 0, Math.min(1, dt * 26));
      this.jaw.rotation.z = this.talk * 0.42;
      this.jaw.position.set(-0.002 * this.talk, -0.006 * this.talk, 0);
      const face = sp ? 1 : 0.0;
      this.face = lerp(this.face ?? 0, face, Math.min(1, dt * 3));
      F.rotation.set(
        Math.sin(t * 1.1) * 0.06 + s.x * 0.6,
        lerp(0.7 + Math.sin(t * 0.43) * 0.9, -0.95 + Math.sin(t * 1.7) * 0.12, this.face),
        Math.sin(t * 1.9) * 0.05 + s.z * 0.4 + (sp ? Math.sin(t * 11) * 0.03 : 0),
      );
      F.position.set(Math.sin(t * 0.7) * 0.008, -0.172 + Math.sin(t * 1.3) * 0.006, Math.cos(t * 0.6) * 0.008);
    }
    // the lamp under the barrel
    const u = gfx.u,
      on = this.gunP.visible && this.v.lamp !== 0 ? (this.v.lamp ?? 0.55) : 0;
    u.uLampA.value.w = on * e;
    const f = new THREE.Vector3(0, 0, -1).applyQuaternion(c.quaternion);
    u.uLampD.value.lerp(f, Math.min(1, dt * 16)).normalize();
    u.uLampP.value.set(0.17, -0.18, -0.12).applyMatrix4(c.matrixWorld);
  }
}
