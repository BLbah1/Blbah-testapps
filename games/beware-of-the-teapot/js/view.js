// Draws a Game. Reads its state every frame and turns its events into movement, never the other way round.

import * as THREE from '../vendor/three.module.min.js';
import { THINGS, CRITTERS, COLS, ROWS } from './data.js';
import { PUPPETS, buildPuppet } from './shapes.js';
import { thing as buildThing, CRITTER_GEO, dessert, bulb, paw } from './models.js';

const clamp = (v, a = 0, b = 1) => v < a ? a : v > b ? b : v;
const mix = (a, b, t) => a + (b - a) * t;
const ease = t => 1 - Math.pow(1 - clamp(t), 3);
const spring = t => t >= 1 ? 1 : 1 - Math.cos(t * 11) * Math.exp(-t * 5.2);
// how wide each drawing's body is, so its shadow matches the area that counts in the rules
const BODY = { scissors: .15, teapot: .375, spoon: .118, whisk: .33, umbrella: .56, twigs: .29, batling: .56 };
const EYES = ['#ffe2a8', '#ffb84a', '#ff5436'];

// ---- shadow beasts --------------------------------------------------------------------------------------

const BEAST_VERT = `
uniform vec2 uBase, uDir; uniform float uLen, uWide, uHalf, uPad, uFlip, uSway, uPhase, uTime, uWob, uLift;
varying vec2 vT, vW; varying float vV;
void main(){
  float v = position.y*(1.+2.*uPad)-uPad, vc = clamp(v,0.,1.), side = (position.x*2.-1.)*uHalf*uWide*uFlip;
  side += sin(uTime*2.4+uPhase)*uSway*vc*vc*(uLen/4.) + sin(uTime*1.9+uPhase-vc*2.6)*.018*vc*uLen*uWob;
  vec2 p = uBase + uDir*v*uLen + vec2(-uDir.y,uDir.x)*side;
  vT = position.xy; vW = p; vV = vc;
  gl_Position = projectionMatrix*viewMatrix*vec4(p.x, uLift, p.y, 1.);
}`;
const BEAST_FRAG = `
precision highp float; precision highp sampler2DArray;
uniform sampler2DArray uMap; uniform float uA, uB, uMix, uInk, uSpread, uEye, uSoft; uniform vec3 uTint, uEyeCol; uniform vec4 uGlow[4];
varying vec2 vT, vW; varying float vV;
void main(){
  vec2 m = mix(texture(uMap, vec3(vT,uA)).rg, texture(uMap, vec3(vT,uB)).rg, uMix);
  float sd = (m.r-.502)*2.*uSpread, aa = fwidth(sd)*.75, soft = .0015 + uSoft*vV*vV;
  float s = smoothstep(-soft-aa, soft*.5+aa, sd);
  float ink = s*uInk*(1.-.2*vV);
  float wash = 1.; for (int i=0;i<4;i++) if (uGlow[i].z > .01) wash *= mix(1., smoothstep(uGlow[i].w*.45, uGlow[i].w, distance(vW,uGlow[i].xy)), uGlow[i].z*.9);
  ink *= wash;
  float eye = m.g*uEye*wash;
  gl_FragColor = vec4(uTint*ink + uEyeCol*eye, clamp(ink + eye*.5, 0., 1.));
}`;

const puppets = {};
function puppet(type, level) {
  const k = type + level;
  if (puppets[k]) return puppets[k];
  const p = buildPuppet(type, level), t = new THREE.DataArrayTexture(p.data, p.w, p.h, p.layers);
  t.format = THREE.RGFormat; t.type = THREE.UnsignedByteType; t.minFilter = t.magFilter = THREE.LinearFilter; t.unpackAlignment = 1; t.needsUpdate = true;
  return puppets[k] = { ...p, tex: t };
}
export function warmPuppets(types, level) { for (const t of types) if (PUPPETS[t]) puppet(t, level); }

const quad = (() => { const g = new THREE.PlaneGeometry(1, 1, 1, 18); g.translate(.5, .5, 0); return g; })();

class Beast {
  constructor(view, type, level) {
    this.view = view; this.type = type; this.level = 0;
    const g = () => new THREE.Vector4();
    this.mat = new THREE.ShaderMaterial({
      vertexShader: BEAST_VERT, fragmentShader: BEAST_FRAG, transparent: true, depthWrite: false, side: THREE.DoubleSide,
      blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor, blendEquation: THREE.AddEquation,
      uniforms: { uBase: { value: new THREE.Vector2() }, uDir: { value: new THREE.Vector2(1, 0) }, uLen: { value: 1 }, uWide: { value: 1 }, uHalf: { value: 1 }, uPad: { value: 0 }, uFlip: { value: 1 }, uSway: { value: 0 }, uPhase: { value: 0 }, uTime: view.time, uWob: { value: 1 }, uLift: { value: .014 },
        uMap: { value: null }, uA: { value: 0 }, uB: { value: 0 }, uMix: { value: 0 }, uInk: { value: 0 }, uSpread: { value: 1 }, uEye: { value: 0 }, uSoft: { value: .01 }, uTint: { value: new THREE.Color(.035, .012, .05) }, uEyeCol: { value: new THREE.Color() }, uGlow: view.glows }
    });
    this.mesh = new THREE.Mesh(quad, this.mat); this.mesh.frustumCulled = false; this.mesh.renderOrder = 2;
    this.setLevel(level); view.root.add(this.mesh);
    this.flip = 1; this.pose = 0;
  }
  setLevel(level) {
    if (level === this.level) return; this.level = level;
    const p = this.p = puppet(this.type, level), u = this.mat.uniforms;
    u.uMap.value = p.tex; u.uHalf.value = p.half; u.uPad.value = p.pad; u.uSpread.value = p.spread; u.uEyeCol.value.set(EYES[level - 1]).convertLinearToSRGB();
  }
  // f: a pose number that may sit between two poses; born: 0..1 grows from the thing's own shadow into the beast
  frame(f, born = 1) {
    const u = this.mat.uniforms, n = PUPPETS[this.type].frames;
    if (born < 1) { u.uA.value = 0; u.uB.value = 1 + (this.p.loop ? Math.floor(f) % n : clamp(Math.round(f), 1, n) - 1); u.uMix.value = born; return; }
    if (this.p.loop) { const q = ((f % n) + n) % n, i = Math.floor(q); u.uA.value = 1 + i; u.uB.value = 1 + (i + 1) % n; u.uMix.value = q - i; }
    else { const q = clamp(f, 1, n), i = Math.min(n - 1, Math.floor(q)); u.uA.value = i; u.uB.value = i + 1; u.uMix.value = q - i; }
  }
  drop() { this.view.root.remove(this.mesh); this.mat.dispose(); }
}

// ---- critters: one instanced mesh per kind ------------------------------------------------------------------

const SCALE = { ant: .8, beetle: .98, roach: .92, moth: .84, firefly: 1.05, mouse: .95, rat: 1.75 };
const HEIGHT = { moth: .95, firefly: .5 };

class Swarm {
  constructor(view, type, max) {
    const geo = CRITTER_GEO[type]();
    this.a = new THREE.InstancedBufferAttribute(new Float32Array(max * 4), 4); this.b = new THREE.InstancedBufferAttribute(new Float32Array(max * 4), 4);
    geo.setAttribute('iA', this.a); geo.setAttribute('iB', this.b);
    const mat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: type === 'beetle' || type === 'roach' ? .28 : type === 'ant' ? .36 : .8, metalness: type === 'beetle' ? .35 : 0 });
    mat.onBeforeCompile = s => {
      s.uniforms.uTime = view.time;
      s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>
        attribute vec4 aMove, iA, iB; attribute float aGlow; uniform float uTime; varying vec4 vFx; varying vec2 vGl;`)
        .replace('#include <begin_vertex>', `vec3 transformed = position; float kind = aMove.x;
        if (kind > .5 && kind < 1.5) { float a = iA.z + aMove.y; transformed.z += sin(a)*aMove.z*.12*iB.z; transformed.y += max(0.,cos(a))*aMove.z*.1*iB.z; }
        else if (kind > 1.5 && kind < 2.5) { float f = sin(uTime*24.+iA.z)*.95*iB.w+.2, x = abs(position.x); transformed.x = sign(position.x)*x*cos(f); transformed.y += x*sin(f); }
        else if (kind > 2.5) { float w = uTime*6.+aMove.y*2.2+iA.z*.3; transformed.x += sin(w)*aMove.z*.055; transformed.y += cos(w*1.3)*aMove.z*.03; }
        vFx = vec4(iA.x*aMove.w, iA.y, aGlow, iB.x);`);
      s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
        varying vec4 vFx;`)
        .replace('#include <color_fragment>', `#include <color_fragment>
        float fear = vFx.x; diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.86,.84,.8), fear*.93);`)
        .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
        float rim = pow(1.-abs(dot(normalize(vViewPosition), normalize(vNormal))), 2.2);
        totalEmissiveRadiance += vec3(1.,.82,.68)*rim*(.085+.1*fear) + diffuseColor.rgb*fear*.13 + vec3(1.,.72,.5)*vFx.y*.55;
        totalEmissiveRadiance += vFx.z > .9 ? vColor.rgb*(.1+2.4*vFx.w) : vColor.rgb*vFx.z*.75;`);
    };
    this.mesh = new THREE.InstancedMesh(geo, mat, max); this.mesh.frustumCulled = false; this.mesh.count = 0; this.max = max; this.n = 0;
    view.root.add(this.mesh);
  }
  begin() { this.n = 0; }
  push(m, a, b) { if (this.n >= this.max) return; this.mesh.setMatrixAt(this.n, m); this.a.setXYZW(this.n, ...a); this.b.setXYZW(this.n, ...b); this.n++; }
  end() { this.mesh.count = this.n; this.mesh.instanceMatrix.needsUpdate = this.a.needsUpdate = this.b.needsUpdate = true; }
}

// ---- soft little shadows for everything that is not a kitchen thing ------------------------------------------

class Smears {
  constructor(view, max = 260) {
    const g = new THREE.PlaneGeometry(1, 1); g.rotateX(-Math.PI / 2);
    this.k = new THREE.InstancedBufferAttribute(new Float32Array(max), 1); g.setAttribute('iK', this.k);
    this.mesh = new THREE.InstancedMesh(g, new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, vertexShader: `attribute float iK; varying vec2 vU; varying float vK; void main(){ vU = uv*2.-1.; vK = iK; gl_Position = projectionMatrix*viewMatrix*instanceMatrix*vec4(position,1.); }`,
      fragmentShader: `varying vec2 vU; varying float vK; void main(){ float d = length(vU); float a = smoothstep(1.,.15,d); gl_FragColor = vec4(.05,.02,.07,a*vK); }`
    }), max);
    this.mesh.frustumCulled = false; this.mesh.renderOrder = 1; this.max = max; this.n = 0; view.root.add(this.mesh); this.m = new THREE.Matrix4(); this.q = new THREE.Quaternion(); this.v = new THREE.Vector3(); this.s = new THREE.Vector3(); this.up = new THREE.Vector3(0, 1, 0);
  }
  begin() { this.n = 0; }
  // a blob at x,z of radius r and height h, pushed away from the light at lx,lz
  add(x, z, r, h, lx, lz, k) {
    if (this.n >= this.max) return; const dx = x - lx, dz = z - lz, d = Math.hypot(dx, dz) || 1, L = Math.min(1.5, h * d * .42) + r;
    this.v.set(x + dx / d * L * .42, .009, z + dz / d * L * .42); this.q.setFromAxisAngle(this.up, Math.atan2(dx, dz)); this.s.set(r * 2, 1, r + L);
    this.mesh.setMatrixAt(this.n, this.m.compose(this.v, this.q, this.s)); this.k.setX(this.n, k); this.n++;
  }
  end() { this.mesh.count = this.n; this.mesh.instanceMatrix.needsUpdate = this.k.needsUpdate = true; }
}

// ---- puffs, sparks and exclamation marks ------------------------------------------------------------------------

class Sparks {
  constructor(view, max = 520) {
    this.max = max; this.list = [];
    const g = new THREE.BufferGeometry(); this.pos = new THREE.BufferAttribute(new Float32Array(max * 3), 3); this.col = new THREE.BufferAttribute(new Float32Array(max * 4), 4); this.dat = new THREE.BufferAttribute(new Float32Array(max * 3), 3);
    g.setAttribute('position', this.pos); g.setAttribute('aCol', this.col); g.setAttribute('aDat', this.dat);
    const c = document.createElement('canvas'); c.width = 512; c.height = 128; const x = c.getContext('2d'); x.fillStyle = '#fff';
    const gr = x.createRadialGradient(64, 64, 4, 64, 64, 60); gr.addColorStop(0, '#fff'); gr.addColorStop(.45, 'rgba(255,255,255,.75)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = gr; x.fillRect(0, 0, 128, 128); // puff
    x.fillStyle = '#fff'; x.save(); x.translate(192, 64); for (let i = 0; i < 4; i++) { x.rotate(Math.PI / 2); x.beginPath(); x.moveTo(0, -58); x.quadraticCurveTo(5, -8, 14, 0); x.lineTo(-14, 0); x.quadraticCurveTo(-5, -8, 0, -58); x.fill(); } x.restore(); // spark
    x.save(); x.translate(320, 64); x.rotate(.1); x.beginPath(); x.moveTo(-15, -56); x.quadraticCurveTo(0, -62, 15, -56); x.lineTo(7, 20); x.quadraticCurveTo(0, 25, -7, 20); x.closePath(); x.fill(); x.beginPath(); x.arc(0, 43, 13, 0, 7); x.fill(); x.restore(); // !
    x.beginPath(); x.moveTo(448, 14); x.bezierCurveTo(470, 50, 484, 66, 484, 84); x.arc(448, 84, 36, 0, Math.PI); x.bezierCurveTo(412, 66, 426, 50, 448, 14); x.fill(); // drop
    const t = new THREE.CanvasTexture(c); t.generateMipmaps = true;
    this.mat = new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, depthTest: false, uniforms: { uT: { value: t }, uS: { value: 1 } },
      vertexShader: `attribute vec4 aCol; attribute vec3 aDat; varying vec4 vC; varying vec2 vD; uniform float uS; void main(){ vC = aCol; vD = aDat.yz; vec4 p = viewMatrix*vec4(position,1.); gl_Position = projectionMatrix*p; gl_PointSize = aDat.x*uS/-p.z; }`,
      fragmentShader: `varying vec4 vC; varying vec2 vD; uniform sampler2D uT; void main(){ vec2 p = gl_PointCoord-.5; float c = cos(vD.y), s = sin(vD.y); p = vec2(p.x*c-p.y*s, p.x*s+p.y*c)+.5; if (p.x<0.||p.y<0.||p.x>1.||p.y>1.) discard; float a = texture2D(uT, vec2((p.x+vD.x)*.25, 1.-p.y)).a; gl_FragColor = vec4(vC.rgb, vC.a*a); }`
    });
    this.mesh = new THREE.Points(g, this.mat); this.mesh.frustumCulled = false; this.mesh.renderOrder = 20; view.root.add(this.mesh);
  }
  add(o) { if (this.list.length >= this.max) this.list.shift(); this.list.push({ vx: 0, vy: 0, vz: 0, g: 0, drag: 0, spin: 0, rot: 0, grow: 0, age: 0, a: 1, ...o }); }
  update(dt, pxPerUnit) {
    this.mat.uniforms.uS.value = pxPerUnit; let n = 0; const L = this.list;
    for (let i = 0; i < L.length; i++) {
      const p = L[i]; p.age += dt; if (p.age >= p.life) continue;
      p.vy -= p.g * dt; const k = Math.exp(-p.drag * dt); p.vx *= k; p.vy *= k; p.vz *= k; p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt; p.rot += p.spin * dt; if (p.y < .02 && p.g) { p.y = .02; p.vy *= -.3; }
      const t = p.age / p.life, a = p.a * (p.pop ? Math.min(1, t * 9) * (t > .65 ? (1 - t) / .35 : 1) : 1 - t);
      this.pos.setXYZ(n, p.x, p.y, p.z); this.col.setXYZW(n, p.r, p.gr, p.b, a); this.dat.setXYZ(n, p.size * (1 + p.grow * t) * (p.pop ? spring(Math.min(1, t * 3)) : 1), p.kind, p.rot); L[n++] = p;
    }
    L.length = n; this.mesh.geometry.setDrawRange(0, n); this.pos.needsUpdate = this.col.needsUpdate = this.dat.needsUpdate = true;
  }
}

// ---- the view -------------------------------------------------------------------------------------------------------

export class View {
  constructor(stage) {
    this.stage = stage; this.time = { value: 0 }; this.glows = { value: [0, 1, 2, 3].map(() => new THREE.Vector4()) };
    this.root = new THREE.Group(); stage.scene.add(this.root);
    this.smears = new Smears(this); this.sparks = new Sparks(this);
    this.swarms = {}; this.things = new Map(); this.beasts = new Map(); this.batBeasts = new Map(); this.chargeBeasts = new Map();
    this.buildLamp(); this.buildCubes(); this.buildFlames();
    this.paw = paw(); this.paw.visible = false; this.root.add(this.paw);
    this.catEyes = this.makeCatEyes(); this.pieces = []; this.night = 0; this.reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    this.hud = { x: 60, y: 40 }; this.ghost = null; this.selected = null; this.build = 0; this.lampY = 1.55; this.vel = { x: 0, z: 0 };
  }

  buildLamp() {
    const b = this.bulb = bulb(); this.root.add(b);
    const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d'), g = x.createRadialGradient(64, 64, 0, 64, 64, 64);
    g.addColorStop(0, 'rgba(255,232,190,1)'); g.addColorStop(.12, 'rgba(255,206,140,.62)'); g.addColorStop(.4, 'rgba(255,160,80,.16)'); g.addColorStop(1, 'rgba(255,130,60,0)'); x.fillStyle = g; x.fillRect(0, 0, 128, 128);
    const t = this.glowTex = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
    const halo = s => { const m = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, blending: THREE.AdditiveBlending, transparent: true, depthWrite: false, depthTest: false })); m.scale.setScalar(s); m.renderOrder = 12; return m; };
    this.halo = halo(3.4); this.root.add(this.halo); this.newHalo = halo;
    const cord = new THREE.CylinderGeometry(.022, .022, 1, 7, 22, true); cord.translate(0, .5, 0);
    this.cordU = { uA: { value: new THREE.Vector3() }, uB: { value: new THREE.Vector3() }, uBow: { value: new THREE.Vector2() } };
    this.cord = new THREE.Mesh(cord, new THREE.ShaderMaterial({ uniforms: this.cordU, vertexShader: `uniform vec3 uA,uB; uniform vec2 uBow; varying float vY; varying vec3 vN; void main(){ float t = position.y; vec3 p = mix(uA,uB,t); float b = sin(t*3.14159)*(1.-t*.5); p.x += uBow.x*b; p.z += uBow.y*b; vY = t*distance(uA,uB); vN = normal; gl_Position = projectionMatrix*viewMatrix*vec4(p+vec3(position.x,0.,position.z),1.); }`,
      fragmentShader: `varying float vY; varying vec3 vN; void main(){ float tw = step(.5, fract(vY*5.+atan(vN.z,vN.x)*.5)); vec3 c = mix(vec3(.62,.36,.07), vec3(.88,.62,.2), tw)*(.45+.55*max(0.,vN.z)); c *= mix(1.15,.22,smoothstep(0.,6.,vY)); gl_FragColor = vec4(c,1.); }` }));
    this.cord.frustumCulled = false; this.root.add(this.cord);
  }

  buildFlames() {
    this.flameMat = new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { uTime: this.time }, side: THREE.DoubleSide,
      vertexShader: `varying vec2 vU; varying float vS; void main(){ vU = uv; vec4 c = modelMatrix*vec4(0.,0.,0.,1.); vS = c.x*3.1+c.z*1.7; vec4 p = viewMatrix*c; p.xy += (position.xy)*vec2(length(modelMatrix[0].xyz), length(modelMatrix[1].xyz)); gl_Position = projectionMatrix*p; }`,
      fragmentShader: `varying vec2 vU; varying float vS; uniform float uTime; void main(){ vec2 p = vU*2.-1.; float t = uTime*7.+vS; p.x += (sin(t)*.09+sin(t*2.3)*.05)*(p.y+1.)*.8; float y = (p.y+1.)*.5; float w = .42*sqrt(max(0.,1.-y))*smoothstep(0.,.22,y)*(1.+.06*sin(t*1.7)); float d = abs(p.x)/max(w,.001); float a = smoothstep(1.,.35,d); vec3 c = mix(vec3(1.,.42,.08), vec3(1.,.93,.62), smoothstep(.9,.1,d)*smoothstep(1.,.25,y)); c = mix(c, vec3(.25,.4,1.), smoothstep(.2,.0,y)*.7); gl_FragColor = vec4(c*a*1.25, a); }`
    });
  }
  flame() { const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), this.flameMat); m.scale.set(.2, .34, .2); m.renderOrder = 11; return m; }

  buildCubes() {
    const g = new THREE.BoxGeometry(.17, .17, .17); this.cubes = new THREE.InstancedMesh(g, new THREE.MeshStandardMaterial({ color: '#fff7ea', roughness: .55, emissive: '#ffdba8', emissiveIntensity: .35 }), 90); this.cubes.frustumCulled = false; this.cubes.count = 0; this.cubes.renderOrder = 15; this.root.add(this.cubes); this.cubeList = [];
  }
  makeCatEyes() {
    const g = new THREE.Group(), m = this.eyeMat = new THREE.MeshBasicMaterial({ color: '#c8ff6a', transparent: true, opacity: 0, depthTest: false });
    for (const s of [-1, 1]) { const e = new THREE.Mesh(new THREE.CircleGeometry(.24, 28), m); e.scale.set(1.15, .82, 1); e.position.x = s * .46; const p = new THREE.Mesh(new THREE.CircleGeometry(.2, 20), new THREE.MeshBasicMaterial({ color: '#0a0510', transparent: true, depthTest: false })); p.scale.set(.32, .98, 1); p.position.set(s * .46, 0, .01); g.add(e, p); m.pupils = [...(m.pupils || []), p]; }
    g.visible = false; g.renderOrder = 14; g.children.forEach((c, i) => c.renderOrder = 14 + i % 2); this.root.add(g); return g;
  }

  // ---- start of a night
  load(game) {
    this.clear(); this.game = game;
    const st = this.stage; st.cloth(game.def.cloth); st.trails(game.trails, game.plateAt); st.dawn = 0; this.night = 0;
    const d = this.dessert = dessert(game.def.treat, game.plateMax); this.plateGroup = new THREE.Group(); this.plateGroup.add(d.plate); this.root.add(this.plateGroup);
    this.pieces = d.pieces.map((mesh, i) => { this.plateGroup.add(mesh); return { mesh, home: mesh.position.clone(), rot: mesh.rotation.clone(), state: 'home', t: 0, i }; });
    const order = [...this.pieces].sort((a, b) => d.slices ? a.i - b.i : b.home.y - a.home.y || a.i - b.i); this.order = order;
    for (let i = 0; i < game.plateMax - game.plate; i++) { order[i].state = 'gone'; order[i].mesh.visible = false; }
    this.place(); this.refreshCells();
    warmPuppets(game.def.drawer, 1); if (game.def.drawer.includes('umbrella')) puppet('batling', 1);
    this.prepare(game);
  }
  // Build everything the night will need while the screen is changing, so nothing stutters the first time it appears.
  prepare(game) {
    const st = this.stage, shelf = new THREE.Group(); for (const t of game.def.drawer) shelf.add(buildThing(t)); shelf.add(this.flame(), this.newHalo(1)); st.renderer.compile(shelf, st.camera, st.scene);
    const kinds = game.insomnia ? Object.keys(CRITTERS) : new Set((game.def.waves || []).flatMap(w => w.groups.map(g => g[0]))); for (const k of kinds) this.swarm(k);
    this.later = game.def.drawer.filter(t => PUPPETS[t]).flatMap(t => [[t, 2], [t, 3]]);
  }
  swarm(type) { return this.swarms[type] || (this.swarms[type] = new Swarm(this, type, type === 'ant' ? 170 : type === 'rat' ? 4 : 70)); }
  idle(dt) { if (!this.later || !this.later.length) return; this.idleT = (this.idleT || 0) + dt; if (this.idleT > .4) { this.idleT = 0; puppet(...this.later.shift()); } }
  place() { // everything whose spot depends on the layout
    if (this.plateGroup && this.game) { this.stage.world(this.game.plateAt.x, this.game.plateAt.y, 0, this.plateGroup.position); }
  }
  refreshCells() { if (this.game) this.stage.cells(this.game.blocked, this.game.things); }
  clear() {
    for (const m of [this.beasts, this.batBeasts, this.chargeBeasts]) { for (const b of m.values()) (b.drop ? b : b.beast).drop(); m.clear(); }
    for (const t of this.things.values()) this.root.remove(t.group); this.things.clear();
    for (const s of Object.values(this.swarms)) { s.begin(); s.end(); }
    if (this.plateGroup) this.root.remove(this.plateGroup); this.plateGroup = null; this.pieces = []; this.cubeList.length = 0; this.sparks.list.length = 0; this.setGhost(null); this.game = null;
    for (const l of this.stage.candles) l.intensity = 0; for (const v of this.stage.u.uCandle.value) v.w = 0;
  }

  // ---- building preview
  setGhost(g) { // {type, cx, cy, ok, level}
    if (this.ghost && (!g || g.type !== this.ghost.type || g.level !== this.ghost.level)) { this.root.remove(this.ghost.group); this.ghost.beast && this.ghost.beast.drop(); this.ghost = null; }
    if (!g) return;
    if (!this.ghost) { const group = buildThing(g.type); this.root.add(group); this.ghost = { ...g, group, beast: g.type === 'candle' ? null : new Beast(this, g.type, g.level || 1), t: 0 }; if (g.type === 'candle') { const f = this.flame(); f.position.copy(group.userData.flame); f.position.y += .1; group.add(f); } }
    Object.assign(this.ghost, g);
  }

  // ---- every frame
  sync(dt) {
    const g = this.game, st = this.stage, T = this.time; T.value += dt;
    const time = T.value, lampB = g ? g.lamp : this.freeLamp, L = this.L || (this.L = new THREE.Vector3());
    st.world(lampB.x, lampB.y, 0, L);
    this.lampAt(L, g ? g.lamp.power : 1, dt, g && g.lamp.dazed > 0);
    this.smears.begin();
    if (g) {
      this.syncThings(g, dt, time); this.syncBeasts(g, dt, time); this.syncCritters(g, dt, time); this.syncPieces(dt); this.syncPaw(g, dt, time);
      const p = this.plateGroup.position; this.smears.add(p.x, p.z, 1.45, .12, L.x, L.z, .55);
    }
    this.syncCubes(dt); this.smears.end();
    this.sparks.update(dt, st.h * st.ratio / (2 * Math.tan(st.camera.fov * Math.PI / 360)));
    st.shake = Math.max(0, st.shake - dt * 2.6) * (this.reduced ? 0 : 1);
    st.u.uNight.value += (this.night - st.u.uNight.value) * Math.min(1, dt * .6);
    const wantBuild = this.ghost ? 1 : 0; this.build += (wantBuild - this.build) * Math.min(1, dt * 10); st.u.uBuild.value = this.build;
  }

  lampAt(L, power, dt, dazed) {
    const st = this.stage, b = this.bulb, flick = dazed ? .55 + .45 * Math.sin(this.time.value * 47) * Math.sin(this.time.value * 31) : 1;
    const px = this.px ?? L.x, pz = this.pz ?? L.z; this.px = L.x; this.pz = L.z; const s = Math.min(1, dt * 9);
    this.vel.x += ((L.x - px) / Math.max(dt, .001) - this.vel.x) * s; this.vel.z += ((L.z - pz) / Math.max(dt, .001) - this.vel.z) * s;
    b.scale.setScalar(1.25); const y = this.lampY, tx = clamp(this.vel.z * .035, -.5, .5), tz = clamp(-this.vel.x * .035, -.5, .5);
    b.position.set(L.x, y, L.z); b.rotation.set(tx + Math.sin(this.time.value * 1.3) * .02, 0, tz + Math.sin(this.time.value * 1.1 + 1) * .02);
    b.userData.glass.material.color.setRGB(1 * flick, .9 * flick, .68 * flick);
    const top = this.top || (this.top = new THREE.Vector3()); top.set(0, .72, 0).applyEuler(b.rotation).add(b.position); this.cordU.uA.value.copy(top); this.cordU.uB.value.set(L.x * .55, 17, L.z * .4 - 5); this.cordU.uBow.value.set(-this.vel.x * .07, -this.vel.z * .07);
    this.halo.position.copy(b.position); this.halo.scale.setScalar(3.6 * (.75 + .25 * power) * flick); this.halo.material.opacity = (.74 - st.dawn * .6) * clamp(power, .3, 1);
    st.lamp.position.set(L.x, y + .1, L.z); const I = clamp(power, .25, 1.3) * flick * (1 - st.dawn * .8); st.u.uLampI.value = 6.6 * I; st.u.uLampCol.value.set(st.lampCol).lerp(new THREE.Color('#fff'), .28); st.lamp.color.copy(st.u.uLampCol.value); st.lamp.intensity = 8.5 * I;
  }

  syncThings(g, dt, time) {
    const st = this.stage, seen = new Set(); let c = 0;
    for (const t of g.things) {
      seen.add(t.id); let v = this.things.get(t.id);
      if (!v) { const group = buildThing(t.type); this.root.add(group); v = { group, t: 0, tip: 0, level: t.level, pop: 1 }; if (t.type === 'candle') { v.flame = this.flame(); v.flame.position.copy(group.userData.flame); v.flame.position.y += .1; group.add(v.flame); v.halo = this.newHalo(1.9); v.halo.position.copy(group.userData.flame); v.halo.position.y += .06; group.add(v.halo); } this.things.set(t.id, v); }
      v.t += dt; if (v.level !== t.level) { v.level = t.level; v.t = 0; }
      const lifted = this.ghost && this.ghost.moving === t.id; v.group.visible = !lifted;
      v.tip += ((t.toppled ? 1 : 0) - v.tip) * Math.min(1, dt * (t.toppled ? 16 : 7));
      const k = spring(Math.min(1, v.t * 1.5)), big = 1 + (t.level - 1) * .09; const w = st.world(t.x, t.y, 0, v.group.position);
      v.group.scale.set(big * mix(1.25, 1, k), big * mix(.3, 1, k), big * mix(1.25, 1, k)); v.group.rotation.set(v.tip * .2, 0, v.tip * -1.42); v.group.position.y = v.tip * .2;
      if (this.selected === t.id) v.group.position.y += .05 + Math.sin(time * 5) * .03;
      this.smears.add(w.x, w.z, .46, .1, this.L.x, this.L.z, .5);
      if (t.type === 'candle') {
        const on = t.toppled ? 0 : 1, p = THINGS.candle.power[t.level - 1], fl = .9 + .1 * Math.sin(time * 11 + t.id) * Math.sin(time * 7.3 + t.id * 2); v.flame.visible = !!on; v.halo.visible = !!on; v.halo.material.opacity = .62 * fl * (1 - st.dawn * .8);
        if (c < 4) { const l = st.candles[c], q = st.u.uCandle.value[c]; l.position.set(w.x, .95 * big, w.z); l.intensity = on * p * 2.4 * fl * (1 - st.dawn * .8); q.set(w.x, .95 * big, w.z, on * p * 1.9 * fl * (1 - st.dawn * .8)); c++; }
      }
    }
    for (; c < 4; c++) { st.candles[c].intensity = 0; st.u.uCandle.value[c].w = 0; }
    for (const [id, v] of this.things) if (!seen.has(id)) { this.root.remove(v.group); this.things.delete(id); }
    // the thing being placed
    const G = this.ghost;
    if (G) {
      G.t += dt; const w = st.world(G.cx + .5, G.cy + .5, .0, G.group.position); G.group.position.y = .16 + Math.sin(time * 6) * .04; G.group.visible = G.on !== false;
      G.group.scale.setScalar(G.ok ? 1 : .92); if (G.beast) { const f = g.previewCast(G); G.beast.mesh.visible = G.on !== false && !!f && G.ok; if (f) { this.pose(G.beast, f, g, dt, time, .82, Math.min(1, G.t * 2.4)); } }
      const r = G.type === 'candle' ? THINGS.candle.reach[(G.level || 1) - 1] : g.maxLength(G.type, G.level || 1); st.u.uRing.value.set(G.cx + .5, G.cy + .5, r, G.on !== false ? 1 : 0); st.u.uHover.value.set(G.cx, G.cy, G.on === false ? 0 : G.ok ? 1 : 2, 0);
    } else { const s = this.selected && g.things.find(t => t.id === this.selected); if (s) st.u.uRing.value.set(s.x, s.y, s.type === 'candle' ? THINGS.candle.reach[s.level - 1] : g.maxLength(s.type, s.level), 1); else if (this.pinned) st.u.uRing.value.set(g.lamp.x, g.lamp.y, .62, .85); else st.u.uRing.value.w *= .8; st.u.uHover.value.z = 0; }
  }

  // turn one cast into uniforms and pick its pose
  pose(b, c, g, dt, time, fade = 1, born = 1) {
    const st = this.stage, u = b.mat.uniforms, w = st.world(c.x, c.y), [dx, dz] = st.dir(c.dx, c.dy); u.uBase.value.set(w.x, w.z); u.uDir.value.set(dx, dz);
    b.setLevel(c.level); const d = THINGS[c.type], q = d.every[c.level - 1];
    let len = c.len, wide = c.half / BODY[c.type], f = 1, ink = clamp(.5 + .36 * c.power, .45, .97), eye = clamp(.45 + c.power * .4, .4, 1.1), fresh = Math.max(0, 1 - c.beat / .35);
    if (c.type === 'scissors') { const ready = clamp((c.beat - .12) / Math.max(.2, q * .55)), want = c.inside.length ? 1 : .45 + .12 * Math.sin(time * 1.7 + c.seed); f = c.beat < .12 ? 1 : 1 + 5 * ready * want; }
    else if (c.type === 'teapot') { if (c.beat < .22) { f = 4; len *= 1 + .1 * (1 - c.beat / .22); } else { const wind = c.inside.length && c.cd < .42 ? clamp(1 - c.cd / .42) : 0; f = wind > .02 ? 2 + wind : c.beat < .5 ? 4 - 3 * ease((c.beat - .22) / .28) : 1.5 + .5 * Math.sin(time * 2.1 + c.seed); } }
    else if (c.type === 'spoon') { const flick = Math.max(0, Math.sin(time * 3.1 + c.seed) - .72) * 3.5; f = c.inside.length ? 2.5 + .5 * Math.sin(time * 13) : 1 + clamp(flick); }
    else if (c.type === 'whisk') f = time * (c.inside.length ? 11 : 5) + c.seed;
    else if (c.type === 'umbrella') f = time * (c.beat < .5 ? 15 : 7) + c.seed;
    else if (c.type === 'twigs') { f = c.inside.length ? 2.6 + .4 * Math.sin(time * 9) : 1.5 + .5 * Math.sin(time * 1.6 + c.seed); const away = clamp((c.beat - .55) / .7); ink *= away; eye *= away; if (away < 1) len *= .72 + .28 * ease(away); }
    b.frameNow = b.frameNow === undefined || b.p.loop ? f : b.frameNow + (f - b.frameNow) * Math.min(1, dt * (c.beat < .13 ? 60 : 16)); b.frame(b.frameNow, born);
    const flip = c.type === 'scissors' ? (dx < -.12 ? -1 : dx > .12 ? 1 : b.want || 1) : 1; b.want = flip; b.flip += (flip - b.flip) * Math.min(1, dt * 14);
    u.uLift.value = this.lift ?? .014; u.uFlip.value = (Math.abs(b.flip) < .12 ? .12 * Math.sign(b.flip || 1) : b.flip); u.uLen.value = len; u.uWide.value = wide * (1 + fresh * .06); u.uSway.value = c.sway * (st.portrait ? -1 : 1); u.uPhase.value = c.seed; u.uWob.value = this.reduced ? 0 : 1;
    const show = fade * (1 - st.dawn); u.uInk.value = ink * show; u.uEye.value = (eye + fresh * .8) * show; u.uSoft.value = .0025 + .006 * clamp(c.dist / 6);
  }

  syncBeasts(g, dt, time) {
    for (const [k, c] of g.casts) {
      let b = this.beasts.get(k); if (!b) { b = new Beast(this, c.type, c.level); b.age = 0; b.key = c.thing.id; this.beasts.set(k, b); }
      b.age += dt; b.mesh.visible = c.len > .2 && !(this.ghost && this.ghost.moving === c.thing.id); const isLamp = !c.light;
      this.pose(b, c, g, dt, time, Math.min(1, b.age * 4) * (isLamp ? 1 : .96), clamp((b.age - .12) / .55));
    }
    for (const [k, b] of this.beasts) if (!g.casts.has(k)) { b.drop(); this.beasts.delete(k); }
    // loose bats
    for (const o of g.bats) {
      let b = this.batBeasts.get(o.id); if (!b) { b = new Beast(this, 'batling', 1); b.mesh.renderOrder = 3; this.batBeasts.set(o.id, b); }
      const u = b.mat.uniforms, w = this.stage.world(o.x, o.y), [dx, dz] = this.stage.dir(o.vx, o.vy), m = Math.hypot(dx, dz) || 1, L = 1.0 + o.level * .12, f = Math.min(1, dt * 10); b.dx = mix(b.dx ?? dx / m, dx / m, f); b.dz = mix(b.dz ?? dz / m, dz / m, f); const q = Math.hypot(b.dx, b.dz) || 1;
      u.uDir.value.set(b.dx / q, b.dz / q); u.uBase.value.set(w.x - b.dx / q * L * .5, w.z - b.dz / q * L * .5); u.uLen.value = L; u.uWide.value = L; u.uWob.value = 0; u.uLift.value = .03; b.frame(time * 16 + o.id); const a = Math.min(1, o.age * 5) * clamp(o.life * 2.5) * (1 - this.stage.dawn); u.uInk.value = .9 * a; u.uEye.value = a; u.uSoft.value = .002; u.uEyeCol.value.set(EYES[o.level - 1]).convertLinearToSRGB();
    }
    for (const [k, b] of this.batBeasts) if (!g.bats.some(o => o.id === k)) { b.drop(); this.batBeasts.delete(k); }
    // charging stags
    for (const o of g.charges) {
      let b = this.chargeBeasts.get(o.id); if (!b) { b = new Beast(this, 'twigs', o.level); b.mesh.renderOrder = 4; this.chargeBeasts.set(o.id, b); }
      const u = b.mat.uniforms, w = this.stage.world(o.x, o.y), [dx, dz] = this.stage.dir(o.dx, o.dy), L = o.len * .92, at = o.gone - L, a = clamp((o.max - o.gone) / 1.4) * clamp(o.gone / .5 + .5);
      u.uDir.value.set(dx, dz); u.uBase.value.set(w.x + dx * at, w.z + dz * at); u.uLen.value = L * (1 + .1 * Math.sin(o.gone * 5)); u.uWide.value = o.half / BODY.twigs * 1.06; u.uWob.value = 0; u.uLift.value = .02; b.frame(3); u.uInk.value = .95 * a; u.uEye.value = 1.6 * a; u.uSoft.value = .004;
      if (Math.random() < dt * 40) this.puff(w.x + dx * (o.gone - .2), w.z + dz * (o.gone - .2), .5, 1);
    }
    for (const [k, b] of this.chargeBeasts) if (!g.charges.some(o => o.id === k)) { b.drop(); this.chargeBeasts.delete(k); }
  }

  syncCritters(g, dt, time) {
    const st = this.stage, m = this.m || (this.m = new THREE.Matrix4()), q = this.q || (this.q = new THREE.Quaternion()), p = this.p || (this.p = new THREE.Vector3()), s = this.s || (this.s = new THREE.Vector3()), e = this.e || (this.e = new THREE.Euler());
    for (const w of Object.values(this.swarms)) w.begin();
    let lit = 0; for (const v of this.glows.value) v.z = 0;
    for (const c of g.critters) {
      const sw = this.swarm(c.type);
      const [dx, dz] = st.dir(c.dx, c.dy), want = Math.atan2(dx, dz); if (c._a === undefined) { c._a = want; c._f = 0; c._w = 0; c._g = 0; }
      let da = want - c._a; da = Math.atan2(Math.sin(da), Math.cos(da)); c._a += da * Math.min(1, dt * (c.state === 'flee' ? 20 : 11));
      const run = c.state === 'flee' ? 1 : 0, up = c.startle > 0 ? Math.sin((1 - c.startle / .26) * Math.PI) : 0, fear = run || c.state === 'away' ? 1 : Math.pow(1 - clamp(c.nerve / c.max), 1.25); c._f += (fear - c._f) * Math.min(1, dt * 9);
      c._w += dt * (4 + c.speed * 13) * (c.stun > 0 || c.hold > 0 ? 0 : 1) / Math.sqrt(CRITTERS[c.type].size * 3); const shiver = (c.shiverFor > 0 ? .022 : 0) + (c._f > .72 && !run ? .014 : 0) + (c.stun > 0 ? .02 : 0);
      st.world(c.x, c.y, 0, p); const fly = HEIGHT[c.type] || 0, bob = fly ? Math.sin(time * 5 + c.id) * .09 + (c.state === 'away' ? (1.5 - c.away) * 2.2 : 0) : run ? Math.abs(Math.sin(c._w * .7)) * .1 : 0;
      const gx = p.x, gz = p.z; p.y = fly + bob + up * .55 * (c.d.boss ? .4 : 1); p.x += Math.sin(time * 71 + c.id) * shiver; p.z += Math.cos(time * 63 + c.id) * shiver;
      const k = SCALE[c.type] * Math.min(1, .4 + c.age * 3), sq = c.startle > 0 ? 1 + up * .25 : 1 - Math.min(.22, c.stun * .5); s.set(k / Math.sqrt(sq), k * sq, k / Math.sqrt(sq)); if (c.type === 'rat' && c.stun > 0) s.y *= .85;
      e.set(c.sniff ? -.12 + Math.sin(time * 14) * .04 : run ? .1 : 0, c._a, c.state === 'fly' ? Math.sin(time * 3 + c.id) * .25 : 0, 'YXZ'); m.compose(p, q.setFromEuler(e), s);
      const glow = c.type === 'firefly' ? (c._g += ((c.lit ? 1 : 0) - c._g) * Math.min(1, dt * 9)) : 0;
      sw.push(m, [c._f, c.flash > 0 ? c.flash / .16 : 0, c._w, 0], [glow, 0, run ? 1.5 : 1, c.stun > 0 ? .1 : 1]);
      this.smears.add(gx, gz, c.d.size * .95, .34 + fly * .5, this.L.x, this.L.z, fly ? .34 : .62);
      if (glow > .05 && lit < 4) { this.glows.value[lit++].set(gx, gz, glow, 1.55); if (!c._h) c._h = 1; if (Math.random() < dt * 5) this.sparks.add({ x: p.x, y: p.y, z: p.z, vx: (Math.random() - .5) * .6, vy: .5, vz: (Math.random() - .5) * .6, life: .7, size: .16, kind: 0, r: .9, gr: 1, b: .35, a: .7 }); }
      if (c._f > .8 && !run && Math.random() < dt * 3.2) this.sparks.add({ x: p.x + (Math.random() - .5) * .3, y: p.y + .5, z: p.z, vx: (Math.random() - .5) * 1.2, vy: 1.3, vz: 0, g: 4, life: .5, size: .13, kind: 3, r: .75, gr: .9, b: 1, a: .9 });
      if (run && c.startle <= 0 && Math.random() < dt * 9) this.puff(gx, gz, .26, .5);
      c._x = gx; c._y = p.y; c._z = gz; c._k = k;
    }
    for (const w of Object.values(this.swarms)) w.end();
    this.fireflyLights(g, time);
  }
  fireflyLights(g) { // a pool of green light under each lit firefly
    const P = this.pools || (this.pools = [0, 1, 2, 3].map(() => { const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: this.glowTex, color: '#c9ff5a', transparent: true, blending: THREE.AdditiveBlending, depthWrite: false })); m.rotation.x = -Math.PI / 2; m.scale.setScalar(4.3); m.renderOrder = 5; this.root.add(m); return m; }));
    this.glows.value.forEach((v, i) => { P[i].visible = v.z > .02; P[i].position.set(v.x, .05, v.y); P[i].material.opacity = v.z * .75; });
  }

  // ---- dessert on the move
  syncPieces(dt) {
    const P = this.plateGroup.position;
    for (const p of this.pieces) {
      p.t += dt; const o = p.mesh;
      if (p.state === 'carried') {
        const c = p.by; if (!c || c.gone || c.carry <= 0) continue; const k = .62, j = p.slot || 0; const tx = (c._x ?? 0) - P.x, tz = (c._z ?? 0) - P.z, s = Math.min(1, p.t * 5);
        const slice = this.dessert.slices; const a = (c._a || 0) + (slice ? 0 : p.i); const back = slice ? -.42 : 0; // slices ride with their middle on the critter
        const wantX = tx + Math.sin(a) * back + j * .1, wantZ = tz + Math.cos(a) * back, wantY = .3 * c._k + .1 + j * .2 + Math.abs(Math.sin(c._w * .5)) * .04;
        o.position.set(mix(o.position.x, wantX, s), mix(o.position.y, wantY, s), mix(o.position.z, wantZ, s)); o.rotation.set(0, a, 0); o.scale.setScalar(mix(1, k, s));
      } else if (p.state === 'back') {
        const s = ease(p.t / .55); o.position.lerpVectors(p.from, p.home, s); o.position.y += Math.sin(s * Math.PI) * 1.8; o.rotation.set(p.rot.x + (1 - s) * 5, p.rot.y, p.rot.z); o.scale.setScalar(mix(.62, 1, s)); if (s >= 1) { p.state = 'home'; o.rotation.copy(p.rot); o.scale.setScalar(1); this.puff(P.x + p.home.x, P.z + p.home.z, .4, 3); }
      }
    }
  }
  takePieces(c, n) { let j = 0; for (const p of this.order) { if (j >= n) break; if (p.state === 'home' || p.state === 'back') { p.state = 'carried'; p.by = c; p.slot = j++; p.t = 0; } } }
  returnPieces(c) { for (const p of this.pieces) if (p.state === 'carried' && p.by === c) { p.state = 'back'; p.t = 0; p.from = p.mesh.position.clone(); p.by = null; } }
  losePieces(c) { for (const p of this.pieces) if (p.state === 'carried' && p.by === c) { p.state = 'gone'; p.mesh.visible = false; p.by = null; } }

  // the very last morning: candles lit, and the cake is yours to eat
  lightCake() { for (const p of this.pieces) if (p.mesh.visible) { const f = this.flame(); f.scale.set(.11, .2, .11); f.position.set(0, .93, .368); p.mesh.add(f); } }
  bite() {
    const p = this.pieces.filter(q => q.mesh.visible).pop(); if (!p) return 0; const o = this.plateGroup.position, a = p.rot.y, x = o.x + Math.sin(a) * .5, z = o.z + Math.cos(a) * .5; p.mesh.visible = false; p.state = 'gone';
    this.puff(x, z, .22, 9, [1, .93, .86]); this.stars(x, .5, z, 7, [.96, .66, .72], 1.5); return 1 + this.pieces.filter(q => q.mesh.visible).length;
  }

  // ---- the paw
  syncPaw(g, dt, time) {
    const k = g.cat, st = this.stage, u = st.u.uPaw.value, P = this.paw; const want = k && k.state === 'stalk' ? .35 + .5 * clamp(k.t / 2.3) : k && k.state === 'lock' ? 1 : 0; u.z += (want - u.z) * Math.min(1, dt * (want ? 8 : 14));
    if (k) { u.x = k.x; u.y = k.y; u.w = k.state === 'lock' ? 2 : 1; }
    const E = this.catEyes; const eyes = k && (k.state === 'stalk' || k.state === 'lock') ? 1 : 0; this.eyeMat.opacity += (eyes - this.eyeMat.opacity) * Math.min(1, dt * 6); E.visible = this.eyeMat.opacity > .02; for (const p of this.eyeMat.pupils) { p.material.opacity = this.eyeMat.opacity; p.scale.x = k && k.state === 'lock' ? .8 : .3 + .08 * Math.sin(time * 3); }
    if (k && E.visible) { const w = st.world(k.x, k.y), edge = -(st.portrait ? COLS : ROWS) / 2 + .5; this.eyeX = k.t < .05 && k.state === 'stalk' || this.eyeX === undefined ? (w.x > 0 ? -1 : 1) * (st.portrait ? 2.6 : 4.9) : this.eyeX; E.position.set(this.eyeX, .5, edge); E.quaternion.copy(st.camera.quaternion); }
    if (!k || k.state === 'stalk' && k.t < .4) { if (P.visible) { this.pawOut = (this.pawOut || 0) + dt; P.position.y += dt * 9; P.position.z -= dt * 12; if (this.pawOut > .5) P.visible = false; } return; }
    this.pawOut = 0; P.visible = true; const w = st.world(k.x, k.y), oz = -(st.portrait ? COLS : ROWS) / 2 - 7, ox = (this.eyeX || 0) * 1.25, ang = Math.atan2(w.x - ox, w.z - oz); P.rotation.set(0, ang, 0);
    const back = (r, y) => P.position.set(w.x - Math.sin(ang) * r, y, w.z - Math.cos(ang) * r);
    if (k.state === 'stalk') { const s = ease((k.t - .4) / .8); back(mix(9, 4.6, s) + Math.sin(time * 9) * .12, mix(3.4, 2.7, s) + Math.sin(time * 17) * .05); P.rotation.z = Math.sin(time * 8) * .06; }
    else if (k.state === 'lock') { const s = ease(k.t / .4); back(mix(4.6, 1.1, s), mix(2.7, 3.9, s)); P.rotation.x = -.3 * s; if (k.t > .42) { const q = (k.t - .42) / .08; back(mix(1.1, 0, q), mix(3.9, .1, q)); P.rotation.x = -.3 * (1 - q); } }
    else { const s = k.t < .3 ? 0 : ease((k.t - .3) / .6); back(s * 11, s * 2.6); P.scale.set(1 + .12 * Math.max(0, 1 - k.t * 8), 1 - .2 * Math.max(0, 1 - k.t * 8), 1); }
  }

  // ---- small effects
  puff(x, z, size, n, c = [.98, .92, .84]) { for (let i = 0; i < n; i++) { const a = Math.random() * 6.28, v = .4 + Math.random() * 1.2; this.sparks.add({ x, y: .1, z, vx: Math.cos(a) * v, vy: .4 + Math.random() * .7, vz: Math.sin(a) * v, drag: 3, life: .35 + Math.random() * .35, size: size * (.7 + Math.random() * .7), grow: 1.1, kind: 0, r: c[0], gr: c[1], b: c[2], a: .4 }); } }
  stars(x, y, z, n, c = [1, .86, .5], v = 2.6) { for (let i = 0; i < n; i++) { const a = Math.random() * 6.28, q = v * (.4 + Math.random() * .8); this.sparks.add({ x, y, z, vx: Math.cos(a) * q, vy: 1 + Math.random() * 2, vz: Math.sin(a) * q, g: 5, drag: 1.2, life: .4 + Math.random() * .35, size: .2 + Math.random() * .16, spin: 6, rot: a, kind: 1, r: c[0], gr: c[1], b: c[2] }); } }
  bang(c, big = 1) { this.sparks.add({ x: c._x ?? 0, y: (c._y || 0) + .75 * (c._k || 1) + .25, z: c._z ?? 0, vy: .5, life: .62, size: .62 * big, kind: 2, r: 1, gr: .95, b: .82, pop: 1, rot: (Math.random() - .5) * .4 }); }
  sugar(x, y, z, n) { if (this.noSugar) return; for (let i = 0; i < Math.min(5, n); i++) this.cubeList.push({ x, y, z, vx: (Math.random() - .5) * 2.4, vy: 3 + Math.random() * 1.5, vz: (Math.random() - .5) * 2.4, t: -i * .05, r: Math.random() * 6 }); if (this.cubeList.length > 88) this.cubeList.splice(0, this.cubeList.length - 88); }
  syncCubes(dt) {
    const st = this.stage, m = this.m2 || (this.m2 = new THREE.Matrix4()), q = new THREE.Quaternion(), e = new THREE.Euler(), p = new THREE.Vector3(), s = new THREE.Vector3(); let n = 0;
    const goal = new THREE.Vector3(this.hud.x / st.w * 2 - 1, 1 - this.hud.y / st.h * 2, .5).unproject(st.camera).sub(st.camera.position).normalize().multiplyScalar(st.dist * .62).add(st.camera.position);
    this.cubeList = this.cubeList.filter(c => {
      c.t += dt; if (c.t < 0) return true; c.r += dt * 7; let k = 1;
      if (c.t < .42) { c.vy -= 11 * dt; c.x += c.vx * dt; c.y = Math.max(.1, c.y + c.vy * dt); c.z += c.vz * dt; p.set(c.x, c.y, c.z); }
      else { const f = clamp((c.t - .42) / .5), g = f * f * (3 - 2 * f); p.set(c.x, c.y, c.z).lerp(goal, g); k = 1 - g * .45; if (f >= 1) { this.onSugar && this.onSugar(); return false; } }
      this.cubes.setMatrixAt(n++, m.compose(p, q.setFromEuler(e.set(c.r, c.r * .7, 0)), s.setScalar(k))); return true;
    });
    this.cubes.count = n; this.cubes.instanceMatrix.needsUpdate = true;
  }

  handle(ev) {
    const st = this.stage, g = this.game;
    switch (ev.k) {
      case 'place': case 'move': this.refreshCells(); { const w = st.world(ev.thing.x, ev.thing.y); this.puff(w.x, w.z, .5, 7); } break;
      case 'sell': this.refreshCells(); { const w = st.world(ev.thing.x, ev.thing.y); this.puff(w.x, w.z, .6, 9); this.sugar(w.x, .5, w.z, 5); } break;
      case 'upgrade': { const w = st.world(ev.thing.x, ev.thing.y); this.stars(w.x, .9, w.z, 14, [1, .8, .4], 3); puppet(ev.thing.type === 'candle' ? 'batling' : ev.thing.type, ev.thing.type === 'candle' ? 1 : ev.thing.level); break; }
      case 'panic': { const c = ev.c; this.bang(c, c.d.boss ? 2.2 : 1); this.sugar(c._x ?? 0, .4, c._z ?? 0, Math.max(1, Math.round(ev.sugar / 3))); this.puff(c._x ?? 0, c._z ?? 0, .34, 3); break; }
      case 'boo': if (!ev.c.d.boss) this.sparks.add({ x: ev.c._x ?? 0, y: .55, z: ev.c._z ?? 0, life: .3, size: .34, kind: 1, r: 1, gr: .93, b: .78, a: .9, spin: 5, pop: 1 }); break;
      case 'stomp': { const w = st.world(ev.x, ev.y); this.puff(w.x, w.z, .7, ev.big ? 16 : 8); st.shake = Math.max(st.shake, ev.big ? .5 : .22); break; }
      case 'nip': this.stars(ev.c._x ?? 0, .4, ev.c._z ?? 0, 3, [.9, .8, 1], 1.6); break;
      case 'gore': this.stars(ev.c._x ?? 0, .4, ev.c._z ?? 0, 4, [1, .9, .7], 2.4); break;
      case 'steal': this.takePieces(ev.c, ev.n); break;
      case 'drop': this.returnPieces(ev.c); this.stars(ev.c._x, .5, ev.c._z, 8, [1, .95, .8], 2.5); break;
      case 'gone': this.losePieces(ev.c); break;
      case 'baked': { const p = this.pieces.find(q => q.state === 'gone'); if (p) { p.state = 'back'; p.t = 0; p.from = new THREE.Vector3(0, 3, 0); p.mesh.visible = true; } break; }
      case 'slam': { const w = st.world(ev.x, ev.y); this.puff(w.x, w.z, 1.1, 22); st.shake = 1.15; break; }
      case 'rat': st.shake = 1.2; this.stars(ev.c._x, .8, ev.c._z, 40, [1, .8, .3], 5); break;
    }
  }
}
