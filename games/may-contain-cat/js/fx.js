// Weather and small mess: rain, splashes, dust in the light, broken bits, puffs, beams.
import * as THREE from 'three';

const R = (a, b) => a + Math.random() * (b - a);
const quad = (n, extra) => {
  const g = new THREE.InstancedBufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute([-0.5, -0.5, 0, 0.5, -0.5, 0, 0.5, 0.5, 0, -0.5, 0.5, 0], 3));
  g.setIndex([0, 1, 2, 0, 2, 3]);
  for (const [k, s] of Object.entries(extra))
    g.setAttribute(k, new THREE.InstancedBufferAttribute(new Float32Array(n * s), s).setUsage(THREE.DynamicDrawUsage));
  g.instanceCount = 0;
  return g;
};
const RND = 'float h1(float n){ return fract(sin(n * 127.1) * 43758.5453); }\n';

export class FX {
  constructor(view) {
    this.v = view;
    const { gfx } = view;
    this.gfx = gfx;
    const add = { transparent: true, depthWrite: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor },
      over = {
        transparent: true,
        depthWrite: false,
        blending: THREE.CustomBlending,
        blendSrc: THREE.OneFactor,
        blendDst: THREE.OneMinusSrcAlphaFactor,
      };
    const put = (g, m, o = {}) => {
      const k = new THREE.Mesh(g, m);
      k.frustumCulled = false;
      k.userData.noShadow = true;
      k.userData.floor = !!o.notInMirror;
      k.renderOrder = o.order || 0;
      k.visible = o.on !== false;
      gfx.scene.add(k);
      return k;
    };
    // ---- rain: every drop works out its own place, round wherever you are
    const n = 1500,
      g = new THREE.InstancedBufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute([-0.5, 0, 0, 0.5, 0, 0, 0.5, 1, 0, -0.5, 1, 0], 3));
    g.setIndex([0, 1, 2, 0, 2, 3]);
    g.instanceCount = n;
    this.shelter = { value: [new THREE.Vector4(-6.9, 6.9, 0, 24.7), new THREE.Vector4(-40, 40, 0, 21.6)] };
    this.rain = put(
      g,
      gfx.raw({
        ...add,
        side: THREE.DoubleSide,
        uniforms: { ...gfx.u, uRoof: this.shelter },
        vertexShader:
          RND +
          /* glsl */ `in vec3 position; uniform mat4 viewMatrix, projectionMatrix; uniform vec3 cameraPosition; uniform float uTime; uniform vec4 uRoof[2]; out vec3 vP; out float vA;
      void main(){ float i = float(gl_InstanceID); vec3 box = vec3(22., 11., 22.); vec3 s = vec3(h1(i), h1(i + .37), h1(i + .71)); float v = 9.5 + 3. * h1(i + .13); vec3 p = vec3(s.x * box.x, -uTime * v + s.y * 97., s.z * box.z); vec3 c = cameraPosition - box * vec3(.5, .4, .5); p.x += uTime * .8; p = c + mod(p - c, box); vec3 d = normalize(vec3(.085, -1., 0.)); vec3 t = normalize(cross(d, cameraPosition - p)); float dist = length(cameraPosition - p); vA = smoothstep(.5, 1.6, dist) * smoothstep(11., 5., dist); for (int k = 0; k < 2; k++) { vec4 r = uRoof[k]; if (p.x > r.x && p.x < r.y && p.z > r.z && p.z < r.w) vA = 0.; } if (p.y < 0.) vA = 0.; vec3 w = p - d * position.y * .34 + t * position.x * (.0035 + dist * .0006); vP = w; gl_Position = vA > 0. ? projectionMatrix * viewMatrix * vec4(w, 1.) : vec4(2., 2., 2., 1.); }`,
        fragmentShader: /* glsl */ `in vec3 vP; in float vA; out vec4 o; uniform float uClip; uniform vec3 cameraPosition;
      #include <probe>
      #include <lamp>
      void main(){ if (uClip > .5) discard; vec3 e = airLight(vP, vec3(0., 1., 0.)) + airLight(vP, vec3(0., 0., 1.)); o = vec4((e * .16 + .012) * vA, 1.); }`,
      }),
      { on: false, order: 8, notInMirror: true },
    );
    const sg = new THREE.InstancedBufferGeometry(),
      sp = new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2);
    sg.setAttribute('position', sp.attributes.position);
    sg.setIndex(sp.index);
    sg.instanceCount = 420;
    this.splash = put(
      sg,
      gfx.raw({
        ...add,
        uniforms: { ...gfx.u, uRoof: this.shelter },
        vertexShader:
          RND +
          /* glsl */ `in vec3 position; uniform mat4 viewMatrix, projectionMatrix; uniform vec3 cameraPosition; uniform float uTime; uniform vec4 uRoof[2]; out vec2 vQ; out float vT; out vec3 vP;
      void main(){ float i = float(gl_InstanceID), life = .38 + .2 * h1(i + .5), q = uTime / life + h1(i) * 9., n = floor(q); vT = fract(q); vec2 box = vec2(17.); vec2 s = vec2(h1(i + n * 1.7), h1(i * 1.3 + n * 2.9 + .4)) * box; vec2 c = cameraPosition.xz - box * .5; vec2 p = c + mod(s - c, box); float ok = 1.; for (int k = 0; k < 2; k++) { vec4 r = uRoof[k]; if (p.x > r.x && p.x < r.y && p.y > r.z && p.y < r.w) ok = 0.; } float y = p.y < 25.2 && p.y > 21.6 && abs(p.x) < 15. ? .145 : .006; vQ = position.xz * 2.; vec3 w = vec3(p.x + position.x * .17 * (.3 + vT), y, p.y + position.z * .17 * (.3 + vT)); vP = w; gl_Position = ok > 0. ? projectionMatrix * viewMatrix * vec4(w, 1.) : vec4(2., 2., 2., 1.); }`,
        fragmentShader: /* glsl */ `in vec2 vQ; in float vT; in vec3 vP; out vec4 o;
      #include <probe>
      void main(){ float r = length(vQ), a = smoothstep(.16, .0, abs(r - .78)) * (1. - vT) + smoothstep(.3, .0, r) * max(0., 1. - vT * 3.); o = vec4((airLight(vP, vec3(0., 1., 0.)) * .7 + .015) * a * .55, 1.); }`,
      }),
      { on: false, order: 7, notInMirror: true },
    );
    // ---- dust hanging in the light
    const dg = new THREE.InstancedBufferGeometry();
    dg.setAttribute('position', g.attributes.position);
    dg.setIndex(g.index);
    dg.instanceCount = 260;
    this.dustK = { value: 1 };
    this.motes = put(
      dg,
      gfx.raw({
        ...add,
        uniforms: { ...gfx.u, uK: this.dustK },
        vertexShader:
          RND +
          /* glsl */ `in vec3 position; uniform mat4 viewMatrix, projectionMatrix; uniform vec3 cameraPosition; uniform float uTime; out vec2 vQ; out vec3 vP; out float vA;
      void main(){ float i = float(gl_InstanceID); vec3 box = vec3(9., 5., 9.), s = vec3(h1(i), h1(i + .37), h1(i + .71)) * box; s += vec3(sin(uTime * .13 + i) * .5, uTime * -.03 + sin(uTime * .21 + i * 2.) * .2, cos(uTime * .11 + i * 3.) * .5); vec3 c = cameraPosition - box * .5, p = c + mod(s - c, box); vec4 w = viewMatrix * vec4(p, 1.); float d = -w.z; vA = smoothstep(.25, .9, d) * smoothstep(4.6, 2.6, d) * (.4 + .6 * h1(i + .9)); vQ = vec2(position.x, position.y - .5) * 2.; vP = p; w.xy += vec2(position.x, position.y - .5) * (.004 + .005 * h1(i + .2)); gl_Position = projectionMatrix * w; }`,
        fragmentShader: /* glsl */ `in vec2 vQ; in vec3 vP; in float vA; out vec4 o; uniform float uK, uClip; uniform vec3 cameraPosition;
      #include <probe>
      #include <lamp>
      void main(){ if (uClip > .5) discard; vec3 e = airLight(vP, vec3(0., 1., 0.)), s = vec3(0.); vec3 V = normalize(cameraPosition - vP); lamp(vP, normalize(uLampP - vP), V, 1., e, s); o = vec4(e * .5 * smoothstep(1., .2, length(vQ)) * vA * uK, 1.); }`,
      }),
      { order: 8, notInMirror: true },
    );
    // ---- broken bits and puffs
    const N = (this.N = 260),
      bg = quad(N, { iA: 4, iB: 4, iC: 4 });
    this.bitsG = bg;
    this.bitsM = put(
      bg,
      gfx.raw({
        side: THREE.DoubleSide,
        uniforms: gfx.u,
        vertexShader: /* glsl */ `in vec3 position; in vec4 iA, iB, iC; uniform mat4 viewMatrix, projectionMatrix; out vec3 vP, vN, vC; vec3 turn(vec3 v, vec3 a){ float c = cos(a.x), s = sin(a.x); v.yz = mat2(c, s, -s, c) * v.yz; c = cos(a.y); s = sin(a.y); v.xz = mat2(c, s, -s, c) * v.xz; c = cos(a.z); s = sin(a.z); v.xy = mat2(c, s, -s, c) * v.xy; return v; } void main(){ vec3 q = position; q.x += q.y * .4 * sin(iB.w * 3.); q.y *= .6 + .4 * sin(iB.w * 7.); vec3 w = turn(q * iA.w, iB.xyz) + iA.xyz; vP = w; vN = turn(vec3(0., 0., 1.), iB.xyz); vC = iC.rgb; gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.); }`,
        fragmentShader: /* glsl */ `in vec3 vP, vN, vC; out vec4 o; uniform vec3 cameraPosition; uniform float uClip;
      #include <probe>
      #include <lamp>
      #include <points>
      #include <fog>
      void main(){ if (uClip > .5 && vP.y < .002) discard; vec3 V = normalize(cameraPosition - vP), n = normalize(vN); if (dot(n, V) < 0.) n = -n; vec3 e = airLight(vP, n), s = vec3(0.); lamp(vP, n, V, .4, e, s); points(vP, n, V, .4, e, s); o = vec4(mist(vC * e + s, vP, cameraPosition), 1.); }`,
      }),
    );
    const pg = quad(120, { iA: 4, iC: 4 });
    this.puffG = pg;
    this.puffM = put(
      pg,
      gfx.raw({
        ...over,
        uniforms: gfx.u,
        vertexShader: /* glsl */ `in vec3 position; in vec4 iA, iC; uniform mat4 viewMatrix, projectionMatrix; out vec2 vQ; out vec3 vP; out vec4 vC; void main(){ vec4 w = viewMatrix * vec4(iA.xyz, 1.); w.xy += position.xy * iA.w; vQ = position.xy * 2.; vP = iA.xyz; vC = iC; gl_Position = projectionMatrix * w; }`,
        fragmentShader: /* glsl */ `in vec2 vQ; in vec3 vP; in vec4 vC; out vec4 o; uniform float uClip;
      #include <probe>
      void main(){ if (uClip > .5) discard; float a = smoothstep(1., .0, length(vQ)); a *= a * vC.a; o = vec4((airLight(vP, vec3(0., 1., 0.)) * .8 + airLight(vP, vec3(0., 0., 1.)) * .4 + .01) * vC.rgb * a, a); }`,
      }),
      { order: 9 },
    );
    this.bitsL = [];
    this.puffs = [];
  }
  weather(on) {
    this.rain.visible = this.splash.visible = on;
  }
  /** low mist: a few thin sheets with holes that drift. box: [x0, x1, z0, z1], y: heights */
  mist(box, ys, colour, k = 1) {
    const G = new THREE.Group();
    ys.forEach((y, i) => {
      const g = new THREE.PlaneGeometry(box[1] - box[0], box[3] - box[2]).rotateX(-Math.PI / 2);
      const m = new THREE.Mesh(
        g,
        this.gfx.raw({
          transparent: true,
          depthWrite: false,
          side: THREE.DoubleSide,
          blending: THREE.CustomBlending,
          blendSrc: THREE.OneFactor,
          blendDst: THREE.OneMinusSrcAlphaFactor,
          uniforms: { ...this.gfx.u, uK: { value: k * (1 - (i * 0.6) / ys.length) }, uI: { value: i }, uC: { value: new THREE.Color(colour) } },
          vertexShader:
            'in vec3 position; uniform mat4 modelMatrix, viewMatrix, projectionMatrix; out vec3 vP; void main(){ vec4 w = modelMatrix * vec4(position, 1.); vP = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }',
          fragmentShader: /* glsl */ `in vec3 vP; out vec4 o; uniform float uK, uI, uTime, uClip; uniform vec3 uC, cameraPosition;
      #include <probe>
      float h(vec2 p){ vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
      float n2(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(h(i), h(i + vec2(1, 0)), f.x), mix(h(i + vec2(0, 1)), h(i + 1.), f.x), f.y); }
      void main(){ if (uClip > .5) discard; vec2 p = vP.xz * .55 + vec2(uI * 7.3, uTime * (.10 + uI * .02)); p += vec2(n2(p * 1.7 + uTime * .05), n2(p * 1.7 + 9.)) * .9; float f = n2(p) * .55 + n2(p * 2.3) * .3 + n2(p * 5.1) * .15; float d = length(cameraPosition - vP); float a = smoothstep(.38, .78, f) * uK * smoothstep(.3, 1.8, d); a *= smoothstep(0., .14, abs(normalize(cameraPosition - vP).y)); o = vec4((airLight(vP, vec3(0., 1., 0.)) * .55 + .01) * uC * a, a * .85); }`,
        }),
      );
      m.position.set((box[0] + box[1]) / 2, y, (box[2] + box[3]) / 2);
      m.renderOrder = 4 + i * 0.1;
      m.userData.noShadow = true;
      m.userData.floor = true;
      m.frustumCulled = true;
      G.add(m);
    });
    this.gfx.scene.add(G);
    return G;
  }
  /** snow blown through a passage. w: a wind from the rules */
  gust(w, n = 420) {
    const g = new THREE.InstancedBufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute([-0.5, 0, 0, 0.5, 0, 0, 0.5, 1, 0, -0.5, 1, 0], 3));
    g.setIndex([0, 1, 2, 0, 2, 3]);
    g.instanceCount = n;
    const lo = new THREE.Vector3(w.lo.x, Math.max(0, w.lo.y), w.lo.z),
      hi = new THREE.Vector3(w.hi.x, w.hi.y, w.hi.z),
      sp = { value: 1 },
      run = { value: 0 };
    const m = new THREE.Mesh(
      g,
      this.gfx.raw({
        transparent: true,
        depthWrite: false,
        side: THREE.DoubleSide,
        blending: THREE.CustomBlending,
        blendSrc: THREE.OneFactor,
        blendDst: THREE.OneFactor,
        uniforms: {
          ...this.gfx.u,
          uLo: { value: lo },
          uSz: { value: hi.clone().sub(lo) },
          uD: { value: new THREE.Vector3(w.dir.x, w.dir.y, w.dir.z) },
          uRun: run,
          uSp: sp,
        },
        vertexShader:
          RND +
          /* glsl */ `in vec3 position; uniform mat4 viewMatrix, projectionMatrix; uniform vec3 cameraPosition, uLo, uSz, uD; uniform float uRun, uSp; out vec3 vP; out float vA;
      void main(){ float i = float(gl_InstanceID); vec3 s = vec3(h1(i), h1(i + .37), h1(i + .71)) * uSz; s += uD * uRun * (1. + .5 * h1(i + .2)); s.y += sin(uRun * .6 + i) * .15; s = mod(s, uSz); vec3 p = uLo + s; vec3 t = normalize(cross(uD, cameraPosition - p)); float d = length(cameraPosition - p); vA = uSp * smoothstep(.3, 1.2, d) * smoothstep(0., .8, min(s.z, uSz.z - s.z)); vec3 w = p + uD * position.y * (.05 + .36 * uSp) + t * position.x * (.006 + d * .0007); vP = w; gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.); }`,
        fragmentShader:
          'in vec3 vP; in float vA; out vec4 o; uniform float uClip;\n#include <probe>\nvoid main(){ if (uClip > .5) discard; o = vec4((airLight(vP, vec3(0., 1., 0.)) * .5 + .02) * vA, 1.); }',
      }),
    );
    m.frustumCulled = false;
    m.renderOrder = 8;
    m.userData.noShadow = true;
    this.gfx.scene.add(m);
    return { mesh: m, run, sp };
  }
  bit(p, o = {}) {
    if (this.bitsL.length >= this.N) this.bitsL.shift();
    this.bitsL.push({
      p: { x: p.x + R(-1, 1) * (o.spread || 0.05), y: p.y + R(-1, 1) * (o.spread || 0.05), z: p.z + R(-1, 1) * (o.spread || 0.05) },
      v: { x: R(-1, 1) * (o.v || 1), y: R(0.2, 1.2) * (o.v || 1) + (o.up || 0), z: R(-1, 1) * (o.v || 1) },
      a: [R(0, 6), R(0, 6), R(0, 6)],
      w: [R(-9, 9), R(-9, 9), R(-9, 9)],
      s: R(0.5, 1) * (o.size || 0.03),
      k: R(0, 6),
      c: o.colour || [0.8, 0.8, 0.75],
      t: 0,
      life: o.life || 2.2,
      g: o.g ?? 9,
      floor: o.floor ?? this.floorUnder(p),
    });
  }
  puff(p, o = {}) {
    if (this.puffs.length >= 120) this.puffs.shift();
    this.puffs.push({
      p: { x: p.x + R(-1, 1) * (o.spread || 0.1), y: p.y + R(-1, 1) * (o.spread || 0.1) * 0.5, z: p.z + R(-1, 1) * (o.spread || 0.1) },
      v: { x: R(-1, 1) * (o.v || 0.4), y: R(0, 1) * (o.v || 0.4) + (o.up || 0), z: R(-1, 1) * (o.v || 0.4) },
      s: o.size || 0.3,
      a: o.a || 0.4,
      c: o.colour || [1, 1, 1],
      t: 0,
      life: o.life || 1.1,
    });
  }
  floorUnder(p) {
    const h = this.v.g?.sim?.ray({ x: p.x, y: p.y + 0.05, z: p.z }, { x: 0, y: -1, z: 0 }, 9, this.v.g.sim.you);
    return h ? h.p.y : 0;
  }
  static COL = {
    card: [0.45, 0.27, 0.13],
    tin: [0.75, 0.5, 0.35],
    plastic: [0.7, 0.12, 0.06],
    glass: [0.75, 0.9, 0.9],
    flour: [0.95, 0.93, 0.85],
    metal: [0.6, 0.62, 0.63],
    trolley: [0.6, 0.62, 0.63],
    ball: [0.8, 0.3, 0.2],
    china: [0.95, 0.93, 0.9],
  };
  shards(t) {
    const p = t.pos,
      h = t.half,
      c = FX.COL[t.spec.snd] || FX.COL.card,
      n = Math.min(46, 14 + Math.round((h.x + h.y + h.z) * 40));
    for (let i = 0; i < n; i++)
      this.bit(
        { x: p.x + R(-h.x, h.x), y: p.y + R(-h.y, h.y), z: p.z + R(-h.z, h.z) },
        { v: 2.4, size: 0.05 + Math.max(h.x, h.y) * 0.22, colour: c.map(v => v * R(0.7, 1.2)), life: 3.2 },
      );
    for (let i = 0; i < 8; i++) this.puff(p, { spread: Math.max(h.x, h.y), size: 0.35 + h.y, colour: c, a: 0.28 });
  }
  glass(p, w, h, n = 90, dir = { x: 0, z: 1 }) {
    for (let i = 0; i < n; i++)
      this.bit(
        { x: p.x + R(-w, w) * Math.abs(dir.z), y: p.y + R(-h, h), z: p.z + R(-w, w) * Math.abs(dir.x) },
        { v: 2.6, size: R(0.05, 0.16), colour: [0.5, 0.7, 0.7], life: 4, spread: 0.02 },
      );
  }
  bits(p) {
    for (let i = 0; i < 7; i++) this.bit(p, { v: 0.8, size: 0.012, colour: [0.95, 0.93, 0.86], life: 1.1, g: 4 });
  }
  dust(p, v) {
    for (let i = 0; i < Math.min(9, v); i++)
      this.puff({ x: p.x + R(-0.25, 0.25), y: p.y + 0.05, z: p.z + R(-0.25, 0.25) }, { v: 0.7, size: 0.22, a: 0.16, life: 0.8 });
  }
  /** a cone of light in the air. a: from, b: to */
  beam(a, b, r0, r1, colour, k = 1, scene = this.gfx.scene) {
    const A = new THREE.Vector3(...a),
      B = new THREE.Vector3(...b),
      L = A.distanceTo(B),
      g = new THREE.CylinderGeometry(r0, r1, L, 28, 1, true);
    const m = new THREE.Mesh(
      g,
      this.gfx.raw({
        transparent: true,
        depthWrite: false,
        side: THREE.DoubleSide,
        blending: THREE.CustomBlending,
        blendSrc: THREE.OneFactor,
        blendDst: THREE.OneFactor,
        uniforms: { uC: { value: new THREE.Color(colour).multiplyScalar(k) }, uTime: this.gfx.u.uTime, uClip: this.gfx.u.uClip },
        vertexShader:
          'in vec3 position, normal; in vec2 uv; uniform mat4 modelMatrix, viewMatrix, projectionMatrix; out vec3 vP, vN; out float vY; void main(){ vec4 w = modelMatrix * vec4(position, 1.); vP = w.xyz; vN = mat3(modelMatrix) * normal; vY = uv.y; gl_Position = projectionMatrix * viewMatrix * w; }',
        fragmentShader:
          'in vec3 vP, vN; in float vY; out vec4 o; uniform vec3 uC, cameraPosition; uniform float uTime, uClip; void main(){ if (uClip > .5) discard; vec3 V = normalize(cameraPosition - vP); float d = abs(dot(normalize(vN), V)); float a = pow(d, 2.2) * smoothstep(0., .35, vY) * mix(.35, 1., vY * vY); a *= smoothstep(.3, 3., length(cameraPosition - vP)); o = vec4(uC * a * .5, 1.); }',
      }),
    );
    m.position.copy(A).add(B).multiplyScalar(0.5);
    m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), A.clone().sub(B).normalize());
    m.renderOrder = 7;
    m.userData.noShadow = true;
    m.userData.floor = true;
    m.frustumCulled = true;
    scene.add(m);
    return m;
  }
  frame(dt) {
    const L = this.bitsL,
      a = this.bitsG.attributes;
    let n = 0;
    for (let i = L.length - 1; i >= 0; i--) {
      const b = L[i];
      b.t += dt;
      if (b.t > b.life) {
        L.splice(i, 1);
        continue;
      }
      if (!b.rest) {
        b.v.y -= b.g * dt;
        b.p.x += b.v.x * dt;
        b.p.y += b.v.y * dt;
        b.p.z += b.v.z * dt;
        for (let k = 0; k < 3; k++) b.a[k] += b.w[k] * dt;
        if (b.p.y < b.floor + 0.004) {
          b.p.y = b.floor + 0.004;
          if (Math.abs(b.v.y) < 1) {
            b.rest = true;
            b.a[0] = Math.PI / 2;
            b.a[1] = 0;
          }
          b.v.y *= -0.3;
          b.v.x *= 0.6;
          b.v.z *= 0.6;
          for (let k = 0; k < 3; k++) b.w[k] *= 0.5;
        }
      }
      const s = b.s * Math.min(1, (b.life - b.t) * 3);
      a.iA.setXYZW(n, b.p.x, b.p.y, b.p.z, s);
      a.iB.setXYZW(n, b.a[0], b.a[1], b.a[2], b.k);
      a.iC.setXYZW(n, b.c[0], b.c[1], b.c[2], 1);
      n++;
    }
    this.bitsG.instanceCount = n;
    this.bitsM.visible = n > 0;
    if (n) a.iA.needsUpdate = a.iB.needsUpdate = a.iC.needsUpdate = true;
    const P = this.puffs,
      q = this.puffG.attributes;
    n = 0;
    for (let i = P.length - 1; i >= 0; i--) {
      const b = P[i];
      b.t += dt;
      if (b.t > b.life) {
        P.splice(i, 1);
        continue;
      }
      const f = Math.exp(-dt * 2.4);
      b.v.x *= f;
      b.v.y *= f;
      b.v.z *= f;
      b.p.x += b.v.x * dt;
      b.p.y += b.v.y * dt;
      b.p.z += b.v.z * dt;
      const k = b.t / b.life;
      q.iA.setXYZW(n, b.p.x, b.p.y, b.p.z, b.s * (0.6 + k * 1.1));
      q.iC.setXYZW(n, b.c[0], b.c[1], b.c[2], b.a * (1 - k) * Math.min(1, k * 8));
      n++;
    }
    this.puffG.instanceCount = n;
    this.puffM.visible = n > 0;
    if (n) q.iA.needsUpdate = q.iC.needsUpdate = true;
  }
}
