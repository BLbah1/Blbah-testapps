// The two who move by themselves: Biscuit, who has fur, and the manager, who has corners.
import * as THREE from 'three';
import { readPack } from './pack.js';

const X = new THREE.Vector3(),
  Q = new THREE.Quaternion(),
  E = new THREE.Euler();
const lerp = (a, b, t) => a + (b - a) * t;
const { sin, cos, max, min, abs, PI } = Math;
const FUR = 0.03; // the longest hair, in metres

// how each bone is turned in each pose: [x, y, z] in radians. x: nose down is +. "at" lowers the whole cat
const POSES = {
  stand: { at: [0, 0, 0] },
  sit: {
    at: [0, -0.115, -0.03],
    hips: [-0.98, 0, 0],
    spine: [0.12, 0, 0],
    chest: [0.18, 0, 0],
    neck: [0.18, 0, 0],
    head: [0.42, 0, 0],
    armL: [0.7, 0, 0],
    armR: [0.7, 0, 0],
    foreL: [-0.05, 0, 0],
    foreR: [-0.05, 0, 0],
    handL: [0.02, 0, 0],
    handR: [0.02, 0, 0],
    thighL: [-0.42, 0.25, 0.1],
    thighR: [-0.42, -0.25, -0.1],
    shinL: [1.32, 0, 0],
    shinR: [1.32, 0, 0],
    footL: [-1.12, 0, 0],
    footR: [-1.12, 0, 0],
    toeL: [1.2, 0, 0],
    toeR: [1.2, 0, 0],
    tail0: [0.62, 0.5, 0],
    tail1: [0.5, 0.75, 0],
    tail2: [0.05, 0.85, 0],
    tail3: [-0.15, 0.8, 0],
    tail4: [-0.25, 0.7, 0],
  },
  loaf: {
    at: [0, -0.112, 0],
    spine: [-0.06, 0, 0],
    neck: [-0.12, 0, 0],
    head: [0.1, 0, 0],
    armL: [-1.1, 0.1, 0.25],
    armR: [-1.1, -0.1, -0.25],
    foreL: [2.45, 0, 0],
    foreR: [2.45, 0, 0],
    handL: [0.5, 0, 0],
    handR: [0.5, 0, 0],
    thighL: [-1.05, 0.1, 0.12],
    thighR: [-1.05, -0.1, -0.12],
    shinL: [2.0, 0, 0],
    shinR: [2.0, 0, 0],
    footL: [-1.6, 0, 0],
    footR: [-1.6, 0, 0],
    toeL: [0.6, 0, 0],
    toeR: [0.6, 0, 0],
    tail0: [0.35, 0.5, 0],
    tail1: [0.1, 0.8, 0],
    tail2: [-0.1, 0.9, 0],
    tail3: [-0.2, 0.9, 0],
    tail4: [-0.2, 0.7, 0],
  },
  sleep: {
    at: [0, -0.118, 0],
    hips: [0, 0.35, 0.18],
    spine: [0, 0.4, 0],
    chest: [0.05, 0.4, 0],
    neck: [0.45, 0.45, 0],
    head: [0.35, 0.5, 0.35],
    armL: [-1.1, 0.1, 0.2],
    armR: [-1.1, 0, -0.1],
    foreL: [2.4, 0, 0],
    foreR: [2.4, 0, 0],
    thighL: [-1.05, 0.1, 0.12],
    thighR: [-1.05, -0.1, -0.1],
    shinL: [2, 0, 0],
    shinR: [2, 0, 0],
    footL: [-1.6, 0, 0],
    footR: [-1.6, 0, 0],
    tail0: [0.35, 0.75, 0],
    tail1: [0.1, 0.8, 0],
    tail2: [-0.1, 0.85, 0],
    tail3: [-0.2, 0.8, 0],
    tail4: [-0.2, 0.7, 0],
  },
  held: {
    at: [0, 0, 0],
    hips: [-0.5, 0, 0],
    spine: [-0.05, 0, 0],
    chest: [0.1, 0, 0],
    neck: [0.1, 0, 0],
    head: [0.25, 0, 0],
    armL: [-0.5, 0, 0.12],
    armR: [-0.5, 0, -0.12],
    foreL: [0.35, 0, 0],
    foreR: [0.35, 0, 0],
    handL: [0.7, 0, 0],
    handR: [0.7, 0, 0],
    thighL: [-0.7, 0.2, 0.1],
    thighR: [-0.7, -0.2, -0.1],
    shinL: [0.9, 0, 0],
    shinR: [0.9, 0, 0],
    footL: [-0.4, 0, 0],
    footR: [-0.4, 0, 0],
    tail0: [0.9, 0.2, 0],
    tail1: [0.3, 0.2, 0],
    tail2: [0.1, 0.1, 0],
  },
  tube: {
    at: [0, 0.02, 0],
    hips: [-1.35, 0, 0],
    neck: [0.2, 0, 0],
    head: [0.75, 0, 0],
    armL: [-0.7, 0, 0.5],
    armR: [-0.7, 0, -0.5],
    foreL: [0.2, 0, 0],
    foreR: [0.2, 0, 0],
    thighL: [1.4, 0, 0.35],
    thighR: [1.4, 0, -0.35],
    shinL: [-0.2, 0, 0],
    shinR: [-0.2, 0, 0],
    tail0: [1.2, 0, 0],
    tail1: [0.3, 0, 0],
    tail2: [-0.4, 0, 0],
    tail3: [-0.5, 0, 0],
    tail4: [-0.5, 0, 0],
  },
  jump: {
    at: [0, 0.03, 0],
    hips: [-0.35, 0, 0],
    neck: [0.1, 0, 0],
    head: [0.25, 0, 0],
    armL: [-1.1, 0, 0.05],
    armR: [-1.1, 0, -0.05],
    foreL: [0.3, 0, 0],
    foreR: [0.3, 0, 0],
    thighL: [0.8, 0, 0],
    thighR: [0.8, 0, 0],
    shinL: [0.1, 0, 0],
    shinR: [0.1, 0, 0],
    footL: [-0.1, 0, 0],
    footR: [-0.1, 0, 0],
    tail0: [0.2, 0, 0],
    tail1: [-0.2, 0, 0],
  },
};
const LEGS = [
    ['armL', 'foreL', 'handL', 0.25],
    ['armR', 'foreR', 'handR', 0.75],
  ],
  HIND = [
    ['thighL', 'shinL', 'footL', 'toeL', 0],
    ['thighR', 'shinR', 'footR', 'toeR', 0.5],
  ];

/** the shape and skins, shared by every cat */
export class CatKit {
  constructor(gfx, pack) {
    this.gfx = gfx;
    this.pack = pack;
    this.bones = pack.bones;
    this.n = pack.bones.length;
    const g = pack.shapes.fur,
      s = pack.arrays.skin,
      n = s.length / 8;
    const I = new Uint8Array(n * 4),
      W = new Uint8Array(n * 4);
    for (let i = 0; i < n; i++)
      for (let k = 0; k < 4; k++) {
        I[i * 4 + k] = s[i * 8 + k];
        W[i * 4 + k] = s[i * 8 + 4 + k];
      }
    this.at = {
      position: g.attributes.position,
      normal: g.attributes.normal,
      color: g.attributes.color,
      skinI: new THREE.BufferAttribute(I, 4, false),
      skinW: new THREE.BufferAttribute(W, 4, true),
    };
    this.index = g.index;
  }
  /** the cat as it stands now, as one solid shape without bones */
  freeze(c) {
    const { position: p, normal: nn, color: cc, skinI: si, skinW: sw } = this.at,
      n = p.count,
      eye = this.pack.shapes.eye,
      en = eye.attributes.position.count,
      N = n + en * 2;
    const P = new Float32Array(N * 3),
      O = new Float32Array(N * 3),
      U = new Float32Array(N * 2),
      C = new Float32Array(N * 4),
      v = new THREE.Vector3(),
      q = new THREE.Vector3(),
      w = new THREE.Vector3(),
      m = new THREE.Matrix3();
    const R = c.mats.map(b => new THREE.Matrix3().setFromMatrix4(b));
    for (let i = 0; i < n; i++) {
      v.fromBufferAttribute(p, i);
      q.fromBufferAttribute(nn, i);
      v.addScaledVector(q, cc.getW(i) * 0.011);
      const a = new THREE.Vector3(),
        b = new THREE.Vector3();
      for (let k = 0; k < 4; k++) {
        const W = sw.getComponent(i, k);
        if (W < 0.004) continue;
        const j = si.getComponent(i, k);
        a.addScaledVector(w.copy(v).applyMatrix4(c.mats[j]), W);
        b.addScaledVector(w.copy(q).applyMatrix3(R[j]), W);
      }
      b.normalize();
      P.set([a.x, a.y, a.z], i * 3);
      O.set([b.x, b.y, b.z], i * 3);
      U.set([p.getX(i) + p.getZ(i), p.getY(i) + p.getZ(i) * 0.3], i * 2);
      C.set([cc.getX(i), cc.getY(i), cc.getZ(i), 0.55 + 0.45 * max(0, b.y * 0.5 + 0.5)], i * 4);
    }
    c.eyes.forEach((e, s) => {
      for (let i = 0; i < en; i++) {
        const o = n + s * en + i;
        v.fromBufferAttribute(eye.attributes.position, i).applyMatrix4(e.matrix);
        q.fromBufferAttribute(eye.attributes.normal, i).applyMatrix3(m.setFromMatrix4(e.matrix)).normalize();
        P.set([v.x, v.y, v.z], o * 3);
        O.set([q.x, q.y, q.z], o * 3);
        C.set([0.02, 0.025, 0.012, 1], o * 4);
      }
    });
    const id = this.index.array,
      ie = eye.index.array,
      F = new Uint32Array(id.length + ie.length * 2);
    F.set(id);
    for (const s of [0, 1]) for (let i = 0; i < ie.length; i++) F[id.length + s * ie.length + i] = ie[i] + n + s * en;
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(P, 3));
    g.setAttribute('normal', new THREE.BufferAttribute(O, 3));
    g.setAttribute('uv', new THREE.BufferAttribute(U, 2));
    g.setAttribute('color', new THREE.BufferAttribute(C, 4));
    g.setIndex(new THREE.BufferAttribute(F, 1));
    return g;
  }
  geometry(layers) {
    const g = new THREE.InstancedBufferGeometry();
    for (const k in this.at) g.setAttribute(k, this.at[k]);
    g.setIndex(this.index);
    g.instanceCount = layers;
    return g;
  }
  fur(bones, layers, tint) {
    return this.gfx.raw({
      defines: { BONES: this.n },
      side: THREE.FrontSide,
      uniforms: {
        ...this.gfx.u,
        uBone: { value: bones },
        uLayers: layers,
        uCoat: { value: tint || new THREE.Vector4(1, 1, 1, 0) },
        uWind: { value: 0 },
      },
      vertexShader: /* glsl */ `in vec3 position; in vec4 normal; in vec4 color; in vec4 skinI, skinW; uniform mat4 uBone[BONES]; uniform mat4 viewMatrix, projectionMatrix; uniform float uLayers, uTime; out vec3 vP, vN, vR, vRN; out vec4 vC; flat out float vT;
      void main(){ float t = float(gl_InstanceID) / max(uLayers - 1., 1.); mat4 M = uBone[int(skinI.x)] * skinW.x + uBone[int(skinI.y)] * skinW.y + uBone[int(skinI.z)] * skinW.z + uBone[int(skinI.w)] * skinW.w; float L = color.a * ${FUR.toFixed(3)};
        vec3 n = normalize(normal.xyz), comb = vec3(0., -.22, -1.); comb -= n * dot(comb, n); vec3 p = position + n * L * t * .92 + comb * L * t * t * .75; vec4 w = M * vec4(p, 1.); vN = normalize(mat3(M) * n); w.y -= L * t * t * .28; vP = w.xyz; vR = position; vRN = n; vC = vec4(color.rgb * 2., color.a); vT = t; gl_Position = projectionMatrix * viewMatrix * w; }`,
      fragmentShader: /* glsl */ `in vec3 vP, vN, vR, vRN; in vec4 vC; flat in float vT; out vec4 o; uniform vec3 cameraPosition; uniform vec4 uCoat; uniform float uClip;
      #include <probe>
      #include <lamp>
      #include <points>
      #include <fog>
      float h2(vec2 p){ vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
      void main(){ if (uClip > .5 && vP.y < .002) discard; vec3 a = abs(vRN); vec2 u = a.x > a.y && a.x > a.z ? vR.zy : a.y > a.z ? vR.xz : vR.xy; float s = 560.; u *= s; vec2 c = floor(u), f = fract(u) - .5; float r = h2(c), tall = .42 + .58 * h2(c + 7.3); f -= (vec2(h2(c + 3.1), h2(c + 5.7)) - .5) * .5;
        if (vT > .001) { float th = vT / tall; if (th > 1. || length(f) > .64 * (1. - th * th * .82)) discard; }
        vec3 n = normalize(vN), V = normalize(cameraPosition - vP); vec3 b = vC.rgb; float g = dot(b, vec3(.3, .6, .1)); b = mix(b, uCoat.rgb * (.35 + g * 1.3), uCoat.a); b *= mix(.34, 1.12, smoothstep(0., .85, vT + (1. - vC.a) * .35)) * (.86 + .28 * r);
        vec3 up = normalize(n + vec3(0., .35, 0.)); vec3 e = airLight(vP, up) * 1.05, sp = vec3(0.), e2 = vec3(0.); lamp(vP, normalize(n + V * .35), V, .7, e2, sp); points(vP, n, V, .7, e2, sp); e += e2; float rim = pow(1. - max(dot(n, V), 0.), 2.5); vec3 back = airLight(vP, -V); vec3 col = b * e + b * back * rim * vT * 1.6; o = vec4(mist(col, vP, cameraPosition), 1.); }`,
    });
  }
}

/** many cats that only sit there. one shape for each pose, drawn in one go */
export class Herd {
  constructor(kit, gfx, most = 26) {
    this.root = new THREE.Group();
    this.sets = {};
    const M = new THREE.Matrix4();
    for (const pose of ['sit', 'loaf', 'sleep']) {
      const c = new CatMesh(kit, 'CAT', { layers: 1 });
      for (let i = 0; i < 40; i++) c.frame(0.2, { p: { x: 0, y: 0, z: 0 }, yaw: 0, pose });
      const g = kit.freeze(c);
      const fx = new THREE.InstancedBufferAttribute(new Float32Array(most * 4), 4);
      g.setAttribute('iFx', fx);
      const m = new THREE.InstancedMesh(g, gfx.surface('plush', null, { instance: 1, key: 'herd' }), most);
      m.frustumCulled = false;
      m.count = 0;
      m.userData.noShadow = false;
      this.root.add(m);
      this.sets[pose] = { m, fx };
    }
    this.M = M;
  }
  /** list: {on: a thing it sits in, or p; yaw, pose, coat, t: seconds since it appeared, k} */
  frame(list, t) {
    const n = {};
    for (const k in this.sets) n[k] = 0;
    const A = this.M,
      B = new THREE.Matrix4(),
      V = new THREE.Vector3(),
      S = new THREE.Vector3();
    for (const h of list) {
      const s = this.sets[h.pose] || this.sets.sit,
        i = n[h.pose]++;
      const pop = h.t < 0.4 ? h.t / 0.4 : 1,
        up = Math.sin(pop * Math.PI * 0.5),
        hop = Math.sin(pop * Math.PI) * 0.16;
      if (h.on && !h.on.gone) {
        if (h.on.M) A.copy(h.on.M);
        else {
          const p = h.on.pos,
            q = h.on.rot;
          A.compose(V.set(p.x, p.y, p.z), Q.set(q.x, q.y, q.z, q.w), S.set(1, 1, 1));
        }
        B.compose(
          V.set(0, -h.on.spec.half[1] + { sit: 0.13, loaf: 0.27, sleep: 0.27 }[h.pose] * up + hop, 0),
          Q.setFromEuler(E.set(0, h.yaw + sin(t * 0.5 + i) * 0.12, sin(t * 0.9 + i * 2) * 0.015)),
          S.setScalar(h.k * (0.4 + 0.6 * up)),
        );
        A.multiply(B);
      } else A.compose(V.set(h.p.x, h.p.y + hop, h.p.z), Q.setFromEuler(E.set(0, h.yaw, 0)), S.setScalar(h.k * up));
      if (i < s.m.instanceMatrix.count) {
        s.m.setMatrixAt(i, A);
        s.fx.setXYZW(i, 0, 0, 0, h.coat);
      }
    }
    for (const k in this.sets) {
      const s = this.sets[k];
      s.m.count = Math.min(n[k], s.m.instanceMatrix.count);
      s.m.instanceMatrix.needsUpdate = s.fx.needsUpdate = true;
    }
  }
}

export class CatMesh {
  constructor(kit, tag = 'BISCUIT', o = {}) {
    this.kit = kit;
    const { gfx } = kit;
    this.root = new THREE.Group();
    this.bones = kit.bones.map(([name, parent, x, y, z]) => ({
      name,
      parent,
      p: new THREE.Vector3(x, y, z),
      g: new THREE.Matrix4(),
      q: new THREE.Quaternion(),
      e: [0, 0, 0],
    }));
    this.byName = Object.fromEntries(this.bones.map(b => [b.name, b]));
    this.mats = this.bones.map(() => new THREE.Matrix4());
    this.now = {};
    this.at = new THREE.Vector3();
    this.layers = { value: o.layers || 14 };
    this.max = o.layers || 14;
    this.mesh = new THREE.Mesh(kit.geometry(this.max), kit.fur(this.mats, this.layers, o.coat));
    this.mesh.frustumCulled = false;
    this.mesh.userData.noShadow = true;
    this.mesh.userData.ownShadow = true;
    this.root.add(this.mesh);
    this.t = Math.random() * 20;
    this.blink = 2;
    this.pose = 'sit';
    this.lid = 0;
    this.look = new THREE.Vector2();
    this.k = 1;
    this.w = 0;
    // eyes
    this.eyes = [1, -1].map(s => {
      const m = new THREE.Mesh(
        kit.pack.shapes.eye,
        (this.eyeMat ||= gfx.raw({
          uniforms: {
            ...gfx.u,
            uLid: (this.uLid = { value: 0 }),
            uSlit: (this.uSlit = { value: 0.3 }),
            uSkin: { value: new THREE.Color(o.coat ? '#8a8078' : '#d8873a') },
            uIris: { value: new THREE.Color(o.iris || '#9fb23a') },
          },
          vertexShader: /* glsl */ `in vec3 position; in vec4 normal; uniform mat4 modelMatrix, viewMatrix, projectionMatrix; out vec3 vP, vN, vL; void main(){ vec4 w = modelMatrix * vec4(position, 1.); vP = w.xyz; vN = mat3(modelMatrix) * normal.xyz; vL = normalize(position); gl_Position = projectionMatrix * viewMatrix * w; }`,
          fragmentShader: /* glsl */ `in vec3 vP, vN, vL; out vec4 o; uniform vec3 cameraPosition, uSkin, uIris; uniform float uLid, uSlit, uClip;
      #include <probe>
      #include <room>
      #include <lamp>
      void main(){ if (uClip > .5 && vP.y < .002) discard; vec3 n = normalize(vN), V = normalize(cameraPosition - vP), l = normalize(vL); vec3 e = airLight(vP, n), s = vec3(0.); lamp(vP, n, V, .1, e, s); float r = length(l.xy), lid = mix(1.05, -.55, uLid);
        if (l.y > lid - l.x * l.x * .35 || l.y < mix(-1.05, -.5, uLid) + l.x * l.x * .3) { o = vec4(uSkin * e * .8, 1.); return; }
        vec3 c = mix(uIris * 1.25, uIris * .35, smoothstep(.25, .86, r)) * (.8 + .3 * sin(atan(l.y, l.x) * 34.) * smoothstep(.2, .7, r)); c = mix(c, vec3(.02, .015, .01), smoothstep(.80, .9, r)); vec2 q = vec2(l.x / uSlit, l.y / .74); c = mix(c, vec3(.004), smoothstep(1.06, .94, length(q))); float f = .04 + .96 * pow(1. - max(dot(n, V), 0.), 5.); vec3 h = normalize(vec3(-.35, .55, .75)); float dotl = smoothstep(.965, .99, dot(l, h));
        o = vec4(c * (e * 1.3 + .02) + roomSeen(vP, reflect(-V, n), .08) * f * 1.6 + s + dotl * (.25 + e * 1.6), 1.); }`,
        })),
      );
      m.userData.noShadow = true;
      m.userData.s = s;
      this.root.add(m);
      return m;
    });
    this.nose = new THREE.Mesh(kit.pack.shapes.nose, gfx.surface('eye'));
    this.nose.userData.noShadow = true;
    this.root.add(this.nose);
    // whiskers
    const P = [];
    for (const s of [1, -1])
      for (let i = 0; i < 6; i++) {
        const y = 0.288 - (i % 3) * 0.0055,
          a = ((i % 3) - 1) * 0.16,
          L = 0.07 + (i % 2) * 0.012;
        P.push(s * 0.017, y, 0.235, s * (0.017 + L), y + a * L - 0.006, 0.235 - 0.012 - (i > 2 ? 0.02 : 0));
      }
    const wg = new THREE.BufferGeometry();
    wg.setAttribute('position', new THREE.Float32BufferAttribute(P, 3));
    this.wh = new THREE.LineSegments(
      wg,
      gfx.raw({
        uniforms: gfx.u,
        vertexShader:
          'in vec3 position; uniform mat4 modelMatrix, viewMatrix, projectionMatrix; out vec3 vP; void main(){ vec4 w = modelMatrix * vec4(position, 1.); vP = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }',
        fragmentShader:
          'in vec3 vP; out vec4 o; uniform float uClip;\n#include <probe>\nvoid main(){ if (uClip > .5 && vP.y < .002) discard; o = vec4(airLight(vP, vec3(0., 1., 0.)) * .85 + .01, 1.); }',
      }),
    );
    this.wh.userData.noShadow = true;
    this.root.add(this.wh);
    // collar and tag
    const band = new THREE.TorusGeometry(0.069, 0.0062, 8, 30);
    this.paint(band, o.band || [0.62, 0.03, 0.02]);
    this.collar = new THREE.Mesh(band, gfx.surface('eye', null, { key: 'band', rough: 0.45 }));
    this.collar.userData.noShadow = true;
    this.root.add(this.collar);
    const rim = new THREE.CylinderGeometry(0.0248, 0.0248, 0.003, 28);
    this.paint(rim, [0.55, 0.36, 0.1]);
    this.tag = new THREE.Group();
    const disc = new THREE.Mesh(rim, gfx.surface('steel', null, { key: 'tag', map: null, nrm: 0, metal: 1, rough: 0.3 }));
    disc.rotation.x = PI / 2;
    disc.userData.noShadow = true;
    this.tag.add(disc);
    this.face = new THREE.Mesh(new THREE.PlaneGeometry(0.098, 0.049), gfx.lit(gfx.picture('t/labels.webp', { repeat: false }), 0.1, 'tag'));
    this.face.position.z = 0.0019;
    this.face.userData.noShadow = true;
    this.tag.add(this.face);
    this.root.add(this.tag);
    this.says(tag);
  }
  paint(g, c) {
    const n = g.attributes.position.count,
      a = new Float32Array(n * 4);
    for (let i = 0; i < n; i++) {
      a[i * 4] = c[0] / 2;
      a[i * 4 + 1] = c[1] / 2;
      a[i * 4 + 2] = c[2] / 2;
      a[i * 4 + 3] = 1;
    }
    g.setAttribute('color', new THREE.BufferAttribute(a, 4));
  }
  says(w) {
    this.word = w;
    const r = this.kit.rects?.['T:' + w];
    if (!r) return;
    const u = this.face.geometry.attributes.uv;
    u.setXY(0, r[0], r[3]);
    u.setXY(1, r[2], r[3]);
    u.setXY(2, r[0], r[1]);
    u.setXY(3, r[2], r[1]);
    u.needsUpdate = true;
  }
  /** where the bones should be, for this pose and this moment */
  aim(dt, o) {
    const T = {},
      P = POSES[o.pose === 'walk' ? 'stand' : o.pose] || POSES.sit;
    for (const b of this.bones) T[b.name] = P[b.name] ? [...P[b.name]] : [0, 0, 0];
    const at = [...P.at];
    const t = (this.t += dt),
      v = o.v || 0;
    const add = (n, x, y = 0, z = 0) => {
      T[n][0] += x;
      T[n][1] += y;
      T[n][2] += z;
    };
    if (o.pose === 'walk') {
      const run = min(1, max(0, (v - 1.6) / 1.4)),
        f = ((o.gait || 0) / lerp(0.27, 0.42, run)) * PI * 2,
        A = lerp(0.42, 0.72, run) * min(1, v / 0.7);
      for (const [a, b, c, k] of LEGS) {
        const q = f + (run > 0.5 ? (k > 0.5 ? 0 : 0.5) : k) * PI * 2,
          s = sin(q),
          l = max(0, cos(q));
        add(a, -s * A + 0.05);
        add(b, l * A * 1.5);
        add(c, l * A * 0.9 - max(0, -s) * 0.2);
      }
      for (const [a, b, c, d, k] of HIND) {
        const q = f + k * PI * 2,
          s = sin(q),
          l = max(0, cos(q));
        add(a, -s * A * 0.95 - l * 0.15);
        add(b, l * A * 1.3);
        add(c, -l * A * 0.8 + s * A * 0.25);
        add(d, l * 0.5);
      }
      at[1] += abs(sin(f)) * 0.006 * (1 + run) - 0.004;
      add('hips', 0, sin(f) * 0.05, sin(f) * 0.05);
      add('chest', 0, -sin(f) * 0.06, -sin(f) * 0.04);
      add('head', 0.05 + sin(f * 2) * 0.02, sin(f) * 0.03);
      add('tail0', -0.55, sin(f * 0.5) * 0.16);
      add('tail1', -0.35, sin(f * 0.5 - 0.6) * 0.2);
      add('tail2', -0.18, sin(f * 0.5 - 1.2) * 0.22);
      add('tail3', 0.15, sin(f * 0.5 - 1.8) * 0.24);
      add('tail4', 0.35, sin(f * 0.5 - 2.4) * 0.26);
    } else {
      const br = sin(t * (o.pose === 'sleep' ? 1.3 : 2.1));
      add('chest', br * 0.012);
      add('spine', br * 0.008);
      const tw = o.pose === 'sit' || o.pose === 'loaf' ? 1 : 0.4;
      add('tail3', sin(t * 0.9) * 0.1 * tw, sin(t * 1.3) * 0.16 * tw);
      add('tail4', sin(t * 1.1 + 1) * 0.16 * tw, sin(t * 1.3 - 0.8) * 0.34 * tw);
      if (o.pose === 'tube') for (const a of ['armL', 'armR', 'thighL', 'thighR']) add(a, sin(t * 17 + a.length) * 0.3);
    }
    this.ear = (this.ear || 0) - dt;
    if (this.ear < 0) {
      this.ear = 1.5 + Math.random() * 5;
      this.earK = Math.random() < 0.5 ? 'earL' : 'earR';
      this.earT = 0.22;
    }
    if (this.earT > 0) {
      this.earT -= dt;
      add(this.earK, 0.25 * sin(this.earT * 60), 0, 0.3 * sin(this.earT * 40));
    }
    // looking at somebody
    const L = this.look;
    add('neck', L.y * 0.35, L.x * 0.4);
    add('head', L.y * 0.65, L.x * 0.6, -L.x * 0.12);
    return [T, at];
  }
  /** o: {p, yaw, pose, v, gait, to (where it looks), k, eye (camera)} */
  frame(dt, o) {
    if (o.to) {
      const h = this.byName.head.g,
        hx = h.elements[12] || o.p.x,
        hy = h.elements[13] || o.p.y + 0.3,
        hz = h.elements[14] || o.p.z;
      const dx = o.to.x - hx,
        dy = o.to.y - hy,
        dz = o.to.z - hz;
      let y = Math.atan2(dx, dz) - o.yaw;
      y = Math.atan2(sin(y), cos(y));
      const p = -Math.atan2(dy, Math.hypot(dx, dz));
      const lim = abs(y) > 2.2 ? 0 : 1;
      const k = min(1, dt * 5);
      this.look.x += (max(-1.15, min(1.15, y)) * lim - this.look.x) * k;
      this.look.y += (max(-0.75, min(0.6, p)) * lim - this.look.y) * k;
    } else {
      const k = min(1, dt * 2);
      this.look.x += (sin(this.t * 0.31) * 0.35 - this.look.x) * k;
      this.look.y += (sin(this.t * 0.23) * 0.1 - this.look.y) * k;
    }
    const [T, at] = this.aim(dt, o);
    const s = this.first === undefined ? 1 : min(1, dt * (o.pose === 'walk' || this.was === 'walk' ? 13 : 6));
    this.first = 0;
    this.was = o.pose;
    this.at.lerp(X.set(...at), s);
    const base = new THREE.Matrix4().compose(
      X.set(o.p.x, o.p.y, o.p.z),
      o.q || Q.setFromEuler(E.set(o.pitch || 0, o.yaw, 0, 'YXZ')),
      new THREE.Vector3().setScalar(o.k || 1),
    );
    const M = new THREE.Matrix4();
    this.bones.forEach((b, i) => {
      const n = this.now[b.name] || (this.now[b.name] = [...T[b.name]]);
      for (let k = 0; k < 3; k++) n[k] += (T[b.name][k] - n[k]) * s;
      Q.setFromEuler(E.set(n[0], n[1], n[2], 'YXZ'));
      if (b.parent < 0) b.g.copy(base).multiply(M.compose(this.at, Q, new THREE.Vector3(1, 1, 1)));
      else {
        const pa = this.bones[b.parent];
        b.g.copy(pa.g).multiply(M.compose(X.copy(b.p).sub(pa.p), Q, new THREE.Vector3(1, 1, 1)));
      }
      this.mats[i].copy(b.g).multiply(M.makeTranslation(-b.p.x, -b.p.y, -b.p.z));
    });
    const hm = this.mats[this.bones.indexOf(this.byName.head)];
    this.nose.matrixAutoUpdate = this.wh.matrixAutoUpdate = false;
    this.nose.matrix.copy(hm);
    this.wh.matrix.copy(hm);
    const E0 = this.kit.pack.eyes;
    this.blink -= dt;
    if (this.blink < 0) this.blink = 1.6 + Math.random() * 4.5;
    const shut = o.pose === 'sleep' || o.happy ? 1 : this.blink < 0.16 ? 1 - abs(this.blink - 0.08) / 0.08 : 0;
    this.lid += (shut - this.lid) * min(1, dt * 26);
    this.uLid.value = this.lid;
    this.uSlit.value = lerp(this.uSlit.value, o.wide ? 0.7 : 0.4, min(1, dt * 4));
    for (const m of this.eyes) {
      m.matrixAutoUpdate = false;
      const sd = m.userData.s;
      m.matrix
        .copy(hm)
        .multiply(
          M.compose(
            X.set(E0[0] * sd, E0[1], E0[2]),
            Q.setFromEuler(E.set(-0.04 + this.look.y * 0.25, sd * 0.24 + this.look.x * 0.22, 0)),
            new THREE.Vector3(1, 1, 1),
          ),
        );
    }
    const nm = this.mats[this.bones.indexOf(this.byName.neck)];
    this.collar.matrixAutoUpdate = this.tag.matrixAutoUpdate = false;
    this.collar.matrix.copy(nm).multiply(M.compose(X.set(0, 0.2495, 0.121), Q.setFromEuler(E.set(0.98, 0, 0)), new THREE.Vector3(1, 1.02, 1)));
    this.tag.matrix
      .copy(nm)
      .multiply(
        M.compose(
          X.set(0, 0.194, 0.187),
          Q.setFromEuler(E.set(0.2 - (this.now.hips?.[0] || 0) * 0.35, 0, sin(this.t * 2) * 0.05)),
          new THREE.Vector3(1, 1, 1),
        ),
      );
    if (o.eye) {
      const d = Math.hypot(o.eye.x - o.p.x, o.eye.y - o.p.y, o.eye.z - o.p.z) / (o.k || 1);
      const n = d < 2.4 ? this.max : d < 5 ? Math.ceil(this.max * 0.6) : d < 10 ? 5 : 3;
      this.layers.value = n;
      this.mesh.geometry.instanceCount = n;
      this.collar.visible = this.tag.visible = this.wh.visible = d < 14;
    }
  }
}

/** the cardboard man: layers of printed card */
export class ManMesh {
  constructor(gfx, rects) {
    this.root = new THREE.Group();
    const H = 1.92,
      W = 0.96,
      g = new THREE.PlaneGeometry(W, H);
    this.u = { uPose: { value: 0 } };
    const mat = (map, k, side) =>
      gfx.raw({
        side,
        uniforms: { ...gfx.u, uMap: { value: gfx.picture(`t/${map}.webp`, { repeat: false }) }, uPose: this.u.uPose, uK: { value: k } },
        vertexShader: /* glsl */ `in vec3 position, normal; in vec2 uv; uniform mat4 modelMatrix, viewMatrix, projectionMatrix; uniform float uPose; out vec3 vP, vN; out vec2 vU; void main(){ vec4 w = modelMatrix * vec4(position, 1.); vP = w.xyz; vN = mat3(modelMatrix) * normal; vec2 c = vec2(mod(uPose, 4.), floor(uPose / 4.)); vU = vec2((c.x + uv.x) / 4., 1. - (c.y + 1. - uv.y) / 2.); gl_Position = projectionMatrix * viewMatrix * w; }`,
        fragmentShader: /* glsl */ `in vec3 vP, vN; in vec2 vU; out vec4 o; uniform sampler2D uMap; uniform float uK, uClip; uniform vec3 cameraPosition;
      #include <probe>
      #include <lamp>
      #include <points>
      #include <room>
      #include <fog>
      void main(){ if (uClip > .5 && vP.y < .002) discard; vec4 t = texture(uMap, vU); if (t.a < .5) discard; vec3 n = normalize(vN), V = normalize(cameraPosition - vP); if (!gl_FrontFacing) n = -n; vec3 e = airLight(vP, n), s = vec3(0.); lamp(vP, n, V, .45, e, s); points(vP, n, V, .45, e, s); vec3 F = fresnel(vec3(.035), .42, max(dot(n, V), .02)); vec3 q = roomSeen(vP, reflect(-V, n), .42); q *= clamp(lum(e) / (lum(q) * .5 + .02), 0., 1.); o = vec4(mist(t.rgb * uK * e + (q * F + s) * .8, vP, cameraPosition), 1.); }`,
      });
    const front = new THREE.Mesh(g, mat('man', 1, THREE.FrontSide));
    front.position.set(0, 0, 0.005);
    front.userData.noShadow = front.userData.ownShadow = true;
    this.root.add(front);
    const gb = g.clone();
    {
      const u = gb.attributes.uv;
      for (let i = 0; i < u.count; i++) u.setX(i, 1 - u.getX(i));
    }
    const back = new THREE.Mesh(g, mat('manback', 0.95, THREE.FrontSide));
    back.position.z = -0.005;
    back.rotation.y = PI;
    back.userData.noShadow = back.userData.ownShadow = true;
    this.root.add(back);
    const mid = mat('man', 0, THREE.DoubleSide);
    const edge = mat('man', 1, THREE.DoubleSide);
    edge.fragmentShader = edge.fragmentShader.replace('t.rgb * uK * e', 'vec3(.42, .27, .14) * e');
    for (let i = 0; i < 5; i++) {
      const m = new THREE.Mesh(g, edge);
      m.position.z = -0.0035 + i * 0.00175;
      m.userData.noShadow = true;
      this.root.add(m);
    }
    // the leg that holds him up
    const leg = new THREE.BoxGeometry(0.16, 1.1, 0.008);
    const n = leg.attributes.position.count;
    leg.setAttribute(
      'color',
      new THREE.BufferAttribute(
        new Float32Array(n * 4).fill(0.5).map((v, i) => (i % 4 === 3 ? 0.8 : v)),
        4,
      ),
    );
    const L = new THREE.Mesh(leg, gfx.surface('card'));
    L.position.set(0, -0.4, -0.17);
    L.rotation.x = -0.3;
    this.root.add(L);
    this.leg = L;
    this.pose = 0;
    this.tilt = 0;
  }
  frame(dt, m, al) {
    const r = this.root;
    r.visible = m.shown !== false;
    this.u.uPose.value = m.pose;
    const fall = m.fall ? 1 : 0;
    this.fallK = lerp(this.fallK || 0, fall, min(1, dt * 9));
    r.scale.setScalar(m.k);
    r.position.set(m.p.x, m.p.y + m.lift + 0.945 * m.k * (1 - this.fallK * 0.985), m.p.z);
    r.rotation.set(-this.fallK * 1.55, m.yaw, 0, 'YXZ');
    if (m.lift > 0.05) r.rotation.z = sin(performance.now() / 700) * 0.05;
  }
}

export class Actors {
  constructor(view) {
    this.v = view;
  }
  async load() {
    const { gfx } = this.v;
    const p = await readPack(gfx.grab('r/cat.png'));
    this.kit = new CatKit(gfx, p);
    this.kit.rects = this.v.rects;
    this.cat = new CatMesh(this.kit, 'BISCUIT');
    this.manMesh = new ManMesh(gfx, this.v.rects);
  }
  attach() {
    this.cat.root.removeFromParent();
    this.v.gfx.scene.add(this.cat.root);
    this.manMesh.root.removeFromParent();
    this.m = null;
    this.extra?.forEach(e => e.mesh.root.removeFromParent());
    this.extra = [];
  }
  man(m) {
    this.m = m;
    this.v.gfx.scene.add(this.manMesh.root);
  }
  frame(dt) {
    const g = this.v.g,
      c = g.cat,
      cam = this.v.gfx.cam.position;
    if (c) {
      const show = c.shown && c.p;
      this.cat.root.visible = !!show;
      if (show) {
        const to =
          c.look === 'you' || (c.look !== 'away' && Math.hypot(cam.x - c.p.x, cam.z - c.p.z) < 9 && c.pose !== 'walk')
            ? cam
            : c.look && typeof c.look === 'object'
              ? c.look
              : null;
        this.cat.frame(dt, {
          p: c.p,
          yaw: c.yaw,
          pose: c.pose,
          v: c.v,
          gait: c.gait,
          to,
          k: c.k,
          eye: cam,
          wide: c.look === 'you' || c.pose === 'tube',
          happy: c.happy,
          q: c.q,
        });
      }
    }
    for (const e of this.extra || []) {
      e.mesh.root.visible = e.shown !== false;
      if (e.shown !== false)
        e.mesh.frame(dt, { p: e.p, yaw: e.yaw, pose: e.pose, v: e.v, gait: e.gait, k: e.k, to: e.look === 'you' ? cam : null, eye: cam });
    }
    if (this.m) this.manMesh.frame(dt, this.m);
  }
}
