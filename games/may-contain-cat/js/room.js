// Puts a room on the stage: the still things, the packets, the light.
import * as THREE from 'three';
import { readPack } from './pack.js';
import { Gfx } from './gfx.js';

const UNLIT = /^(glow|neon|night|inside|rainglass|glass|strip)/;
const CELL = 4.5; // packets are kept in squares of floor this wide, so squares out of sight cost nothing

let PACKS = null;
export async function packList(base = '') {
  if (!PACKS) {
    const list = await (await fetch(`${base}t/packs.json`)).json();
    const ids = Object.keys(list);
    const rects = [];
    for (const id of ids) {
      const p = list[id];
      for (const k of ['front', 'side', 'top']) rects.push(new THREE.Vector4(...(p[k] || (k === 'front' ? p.wrap : p.wrap))));
    }
    while (rects.length < 192) rects.push(new THREE.Vector4());
    PACKS = { list, ids, rects };
  }
  return PACKS;
}
const KIND = { box: 0, can: 1, bot: 2, tin: 3 };
export function packSize(p) {
  if (p.kind === 'box') {
    const h = p.big ? 0.36 : p.sm ? 0.175 : 0.27;
    return [h * 0.714, h, h * 0.286];
  }
  if (p.kind === 'tin') return [0.6, 0.38, 0.6];
  if (p.kind === 'can') return p.sm ? [0.088, 0.105, 0.088] : [0.104, 0.14, 0.104];
  return [0.1, 0.3, 0.1];
}

export class Room {
  constructor(gfx, name) {
    this.gfx = gfx;
    this.name = name;
    this.group = new THREE.Group();
    this.group.name = name;
    this.meshes = [];
  }
  async load() {
    const { gfx, name } = this,
      P = await packList(gfx.base);
    const d = (this.data = await readPack(gfx.grab(`r/${name}.png`)));
    this.light = gfx.picture(`r/${name}_l.webp`, { srgb: false, repeat: false, mips: false, flip: true });
    if (d.fr) this.lightF = gfx.picture(`r/${name}_f.webp`, { srgb: false, repeat: false, mips: false, flip: true });
    if (d.probe) this.makeAir(d.probe, d.arrays.probe);
    this.frost = { value: name === 'frozen' ? 1 : 0 };
    const extra = { key: name, air: this.air, frost: this.frost, least: { value: name === 'toys' ? 0.5 : 0 } };
    const g = d.shapes.static;
    const G = g.userData.groups;
    for (const [mat, start, count] of G) {
      const q = new THREE.BufferGeometry();
      for (const k in g.attributes) q.setAttribute(k, g.attributes[k]);
      q.setIndex(g.index);
      q.setDrawRange(start, count);
      q.boundingSphere = g.boundingSphere;
      q.boundingBox = g.boundingBox;
      const m = new THREE.Mesh(q, gfx.surface(mat, UNLIT.test(mat) ? null : this.light, extra));
      m.name = mat;
      m.userData.floor = !!m.material.userData?.mirror;
      m.userData.noShadow = UNLIT.test(mat);
      if (/^(glass|strip)/.test(mat)) m.renderOrder = 5;
      m.matrixAutoUpdate = false;
      this.group.add(m);
      this.meshes.push(m);
    }
    if (d.arrays.items) this.makePackets(d.arrays.items, P);
    if (name === 'park' || name === 'dawn') {
      const s = new THREE.Mesh(new THREE.SphereGeometry(90, 24, 16), gfx.surface(name === 'dawn' ? 'skydawn' : 'sky'));
      s.geometry.setAttribute('color', new THREE.Float32BufferAttribute(new Float32Array(s.geometry.attributes.position.count * 4).fill(1), 4));
      s.position.set(0, 0, 30);
      s.renderOrder = -10;
      s.userData.noShadow = true;
      this.group.add(s);
    }
    await gfx.settled();
    return this;
  }
  makePackets(it, P) {
    // [which, x, y, z, turn, scale, light, along, up, lying] for each packet
    const W = it.size[1];
    const cells = new Map();
    for (let i = 0; i < it.size[0]; i++) {
      const o = i * W;
      const kind = KIND[P.list[P.ids[it[o]]].kind];
      const key = `${kind},${Math.floor(it[o + 1] / CELL)},${Math.floor(it[o + 3] / CELL)}`;
      if (!cells.has(key)) cells.set(key, []);
      cells.get(key).push(i);
    }
    this.packets = [];
    this.shelf = []; // shelf: where each packet lives, so the game can take it
    for (const [key, ids] of cells) {
      const kind = +key[0],
        n = ids.length;
      const A = new Float32Array(n * 4),
        B = new Float32Array(n * 4),
        C = new Float32Array(n * 4),
        D = new Float32Array(n * 4);
      const box = new THREE.Box3();
      ids.forEach((i, j) => {
        const o = i * W,
          id = it[o],
          s = packSize(P.list[P.ids[id]]),
          k = it[o + 5],
          f = this.data.fr[it[o + 6]];
        A.set([it[o + 1], it[o + 2], it[o + 3], it[o + 4]], j * 4);
        B.set([s[0] * k, s[1] * k, s[2] * k, id], j * 4);
        C.set([f[0], f[1], f[2], f[3]], j * 4);
        D.set([f[4], f[5], it[o + 7], it[o + 8]], j * 4);
        box.expandByPoint(new THREE.Vector3(it[o + 1], it[o + 2], it[o + 3]));
        box.expandByPoint(new THREE.Vector3(it[o + 1], it[o + 2] + s[1] * k, it[o + 3]));
      });
      box.expandByScalar(0.3);
      const at = {
        iPos: new THREE.InstancedBufferAttribute(A, 4),
        iSize: new THREE.InstancedBufferAttribute(B, 4),
        iLa: new THREE.InstancedBufferAttribute(C, 4),
        iLb: new THREE.InstancedBufferAttribute(D, 4),
      };
      const make = far => {
        const g = Gfx.packShape(kind, far);
        for (const a in at) g.setAttribute(a, at[a]);
        g.instanceCount = n;
        g.boundingSphere = box.getBoundingSphere(new THREE.Sphere());
        return g;
      };
      const near = make(false),
        far = make(true);
      const m = new THREE.Mesh(far, this.gfx.packets(kind === 0 ? 'packA' : 'packB', this.lightF, P.rects, [0.38, 0.24, 0.2, 0.26][kind], this.air));
      Object.assign(m.userData, { noShadow: true, near, far, packets: true, c: near.boundingSphere.center, r: near.boundingSphere.radius });
      m.matrixAutoUpdate = false;
      this.group.add(m);
      this.packets.push(m);
      ids.forEach((i, j) => {
        this.shelf[i] = { m, j, id: it[i * W] };
      });
    }
  }
  /** things that only stand there: many copies of the shapes you know, in squares of floor so that whole squares can be skipped. split: cuts a shape into its materials */
  makeDecor(props, split) {
    if (!this.data.decor?.length || this.decorMade) return;
    this.decorMade = true;
    const cells = new Map(),
      M = new THREE.Matrix4(),
      Q = new THREE.Quaternion(),
      E = new THREE.Euler(),
      V = new THREE.Vector3(),
      S = new THREE.Vector3();
    for (const d of this.data.decor) {
      const key = `${d[0]},${Math.floor(d[1] / 6)},${Math.floor(d[3] / 6)}`;
      if (!cells.has(key)) cells.set(key, []);
      cells.get(key).push(d);
    }
    for (const [key, list] of cells) {
      const kind = key.split(',')[0],
        shape = props.shapes[kind];
      if (!shape) {
        console.warn('no shape', kind);
        continue;
      }
      const half = shape.userData.x.half[1],
        fx = new THREE.InstancedBufferAttribute(new Float32Array(list.length * 4), 4);
      let at = null;
      for (const [g, m] of split(shape)) {
        g.setAttribute('iFx', fx);
        const k = new THREE.InstancedMesh(g, m, list.length);
        if (at) k.instanceMatrix = at;
        else {
          list.forEach(([, x, y, z, ry, s, rx, rz], i) => {
            Q.setFromEuler(E.set(rx, ry, rz, 'YXZ'));
            V.set(0, half * s, 0);
            k.setMatrixAt(i, M.compose(new THREE.Vector3(x, y, z).add(V), Q, S.setScalar(s)));
          });
          at = k.instanceMatrix;
        }
        k.computeBoundingSphere();
        k.userData.noShadow = !/^(teddy|block|game|castle)/.test(kind);
        this.group.add(k);
        this.meshes.push(k);
      }
    }
  }
  /** fewer sides on the packets that are far away. eye: where you look from */
  tidy(eye) {
    for (const m of this.packets || []) {
      const u = m.userData,
        d = eye.distanceTo(u.c) - u.r;
      m.geometry = d < 5 ? u.near : u.far;
    }
  }
  makeAir({ lo, hi, n }, a) {
    // nx ny nz 6 3 bytes → one 3D picture, six blocks deep
    const [nx, ny, nz] = n,
      out = new Uint8Array(nx * ny * nz * 6 * 4);
    for (let x = 0; x < nx; x++)
      for (let y = 0; y < ny; y++)
        for (let z = 0; z < nz; z++)
          for (let s = 0; s < 6; s++) {
            const i = (((x * ny + y) * nz + z) * 6 + s) * 3,
              o = (((s * nz + z) * ny + y) * nx + x) * 4;
            out[o] = a[i];
            out[o + 1] = a[i + 1];
            out[o + 2] = a[i + 2];
            out[o + 3] = 255;
          }
    const t = new THREE.Data3DTexture(out, nx, ny, nz * 6);
    t.format = THREE.RGBAFormat;
    t.type = THREE.UnsignedByteType;
    t.minFilter = t.magFilter = THREE.LinearFilter;
    t.wrapS = t.wrapT = t.wrapR = THREE.ClampToEdgeWrapping;
    t.unpackAlignment = 4;
    t.needsUpdate = true;
    const U = value => ({ value });
    this.air = {
      uProbe: U(t),
      uProbeLo: U(new THREE.Vector3(...lo)),
      uProbeHi: U(new THREE.Vector3(...hi)),
      uProbeN: U(new THREE.Vector3(...n)),
      uAir: U(1),
    };
  }
  /** show it. main: things that move take their light from this room */
  enter(main = true) {
    const { gfx } = this;
    if (!this.group.parent) gfx.scene.add(this.group);
    if (main && this.air) for (const k in this.air) gfx.u[k].value = this.air[k].value;
    gfx.floorY = 0;
    if (!gfx.rooms.includes(this)) gfx.rooms.push(this);
    return this;
  }
  leave() {
    this.group.removeFromParent();
    this.gfx.rooms = this.gfx.rooms.filter(r => r !== this);
  }
}
