// The room: camera, light, tablecloth. Board cells map to the world here, including the upright layout for tall screens.

import * as THREE from '../vendor/three.module.min.js';
import { COLS, ROWS } from './data.js';
import { materials } from './models.js';

const lin = h => new THREE.Color(h);
export const CLOTHS = {
  red:    { light: '#f4e3ca', mid: '#df8f7c', dark: '#c24638', glow: '#ffb469' },
  blue:   { light: '#eee7d6', mid: '#93acc9', dark: '#44699f', glow: '#ffc27a' },
  green:  { light: '#f1e9d0', mid: '#a9c194', dark: '#5f9164', glow: '#ffc27a' },
  yellow: { light: '#f8edd6', mid: '#ecc678', dark: '#d59a37', glow: '#ffbb66' },
  party:  { light: '#f9efe6', mid: '#efbfc4', dark: '#d98196', glow: '#ffc58a' }
};

const GROUND_VERT = `varying vec3 vP; void main(){ vec4 w = modelMatrix * vec4(position,1.); vP = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`;
const GROUND_FRAG = `
precision highp float;
varying vec3 vP;
uniform vec3 uLamp, uLampCol, uLight, uMid, uDark, uCam;
uniform float uLampI, uPortrait, uTime, uDawn, uNight, uBuild, uParty, uBoost;
uniform vec4 uCandle[4], uHover, uRing, uPaw;
uniform sampler2D uTrail, uNoise, uCells;
#define PI 3.14159265
float hash(vec2 p){ p = fract(p*vec2(123.34, 456.21)); p += dot(p, p+45.32); return fract(p.x*p.y); }
vec2 hash2(vec2 p){ float n = hash(p); return vec2(n, hash(p+n+7.1)); }
float stripes(float x){ float t = abs(fract(x*.5)-.5)*4.-1., w = fwidth(t)*.75+.004; return smoothstep(-w,w,t); }
vec3 bulb(vec3 P, vec3 L, vec3 N, vec3 N0, vec3 near, vec3 far, float I){
  vec3 d = L-P; float r = length(d); vec3 l = d/r;
  float base = I * pow(r, -1.22) / PI * (.42 + .58*max(l.y,0.));
  base = base/(1.+base*.34); // the pool of light glows without burning out the cloth under the bulb
  float relief = clamp(1. + (dot(N,l)-dot(N0,l))*2.1, .25, 1.9);
  return mix(far, near, exp(-max(r-1.2,0.)*.3)) * base * relief;
}
void main(){
  vec2 b = uPortrait > .5 ? vec2(vP.z+${(COLS / 2).toFixed(1)}, vP.x+${(ROWS / 2).toFixed(1)}) : vec2(vP.x+${(COLS / 2).toFixed(1)}, vP.z+${(ROWS / 2).toFixed(1)});
  vec2 g = vP.xz;
  float px = max(fwidth(b.x), fwidth(b.y));

  // gingham, one square per cell, with twill where one stripe crosses
  float sx = stripes(b.x+.5+.5), sy = stripes(b.y+.5+.5);
  float fine = clamp(1.4 - px*46., 0., 1.);
  float twill = smoothstep(.35,.65, abs(fract((b.x+b.y)*15.)-.5)*2.);
  vec3 one = mix(uMid, mix(uLight*.96, uDark*1.05, twill), fine*.38);
  vec3 cloth = mix(mix(uLight, one, sx+sy-2.*sx*sy), uDark, sx*sy);
  vec4 n1 = texture2D(uNoise, g*.37), n2 = texture2D(uNoise, g*.061+.3), n3 = texture2D(uNoise, g*1.9);
  float thread = (sin(b.x*PI*60.)*sin(b.y*PI*60.))*fine;
  // in the dark the pattern settles down, so shadows and critters stay easy to read
  cloth = mix(cloth, mix(uMid, uLight, .12), mix(.16, .52, smoothstep(1.5, 8.5, distance(vP.xz, uLamp.xz))*(1.-uDawn)));
  cloth *= .9 + .13*n1.b + .06*thread + .08*(n3.b-.5);
  if (uParty > .5) { // the good party cloth has confetti woven in
    vec2 q = b*1.5, id = floor(q); vec2 h = hash2(id+3.); float a = h.x*6.28; vec2 r = fract(q)-.5-(h-.5)*.6; r = vec2(r.x*cos(a)-r.y*sin(a), r.x*sin(a)+r.y*cos(a));
    float d = max(abs(r.x)-.1, abs(r.y)-.028), m = smoothstep(.02,-.01,d)*step(.45, h.y);
    cloth = mix(cloth, h.x<.33 ? vec3(.12,.36,.5) : h.x<.66 ? vec3(.86,.5,.06) : vec3(.95,.9,.8), m*.85);
  }
  vec3 N0 = vec3(0.,1.,0.);
  vec3 N = normalize(vec3((n2.r-.5)*.5 + (n1.r-.5)*.34 + cos(b.x*PI*60.)*fine*.05, 1., (n2.g-.5)*.5 + (n1.g-.5)*.34 + cos(b.y*PI*60.)*fine*.05));

  // spilled sugar
  vec2 tuv = (b+4.)/vec2(${(COLS + 8).toFixed(1)}, ${(ROWS + 8).toFixed(1)});
  float dn = texture2D(uTrail, tuv).r, e = .0035;
  vec2 gr = vec2(texture2D(uTrail, tuv+vec2(e,0.)).r - texture2D(uTrail, tuv-vec2(e,0.)).r, texture2D(uTrail, tuv+vec2(0.,e*1.4)).r - texture2D(uTrail, tuv-vec2(0.,e*1.4)).r);
  if (uPortrait > .5) gr = gr.yx;
  vec2 q1 = b*23., i1 = floor(q1), h1 = hash2(i1), o1 = fract(q1)-.5-(h1-.5)*.7;
  vec2 q2 = b*41., i2 = floor(q2), h2 = hash2(i2+9.), o2 = fract(q2)-.5-(h2-.5)*.5;
  float wob = n1.a*.26 + n3.a*.12;
  float heap = smoothstep(.5,.7, dn + wob - .16);
  float loose = max(step(1.-dn*1.05, h1.y)*smoothstep(.4,.2,length(o1)), step(1.-dn*.75, h2.y)*smoothstep(.45,.25,length(o2)));
  loose *= clamp(1.6-px*26.,0.,1.); loose = max(loose, smoothstep(.12,.5,dn)*.35*(1.-clamp(1.6-px*26.,0.,1.)));
  float sugar = max(heap, loose*step(.03,dn));
  float bump = (h2.x-.5)*smoothstep(.5,.1,length(o2))*clamp(1.7-px*30.,0.,1.);
  float nearby = clamp(1.6-px*26.,0.,1.), round2 = smoothstep(.62,.16,length(o2));
  vec3 grain = vec3(.93,.89,.83)*(.88+nearby*(.2*(h2.y-.35)*round2-.09*(1.-round2))+.05*n3.b);
  vec3 alb = mix(cloth, grain, sugar);
  vec3 Ns = normalize(vec3(-gr.x*2.4 + bump*.7 + (n1.r-.5)*.5, 1., -gr.y*2.4 + bump*.7*(h2.y-.5)*2. + (n1.g-.5)*.5));
  N = normalize(mix(N, Ns, sugar));
  alb *= 1. - .34*smoothstep(.12,.42,dn)*(1.-smoothstep(.42,.62,dn+wob-.16))*(1.-sugar); // soft edge where the heap meets the cloth

  // light
  vec3 warm = uLampCol, deep = uLampCol*vec3(1.,.62,.36);
  vec3 light = mix(vec3(.066,.056,.13), vec3(.5,.42,.4), uDawn);
  light += bulb(vP, uLamp, N, N0, warm, deep, uLampI);
  for (int i=0;i<4;i++) if (uCandle[i].w > .001) light += bulb(vP, uCandle[i].xyz, N, N0, vec3(1.,.7,.38), vec3(1.,.42,.16), uCandle[i].w);

  // the kitchen window: moonlight that slides over the table all night and turns into morning
  vec2 wc = g - mix(vec2(-7.5,-2.5), vec2(5.5,1.), uNight); wc = mat2(.93,.36,-.5,.87)*wc;
  vec2 ws = wc/vec2(6.4+uDawn*3., 8.4+uDawn*3.)+.5, pn = fract(ws*vec2(2.,3.)), soft = vec2(.045,.04)+uDawn*.01;
  vec2 pm = smoothstep(vec2(.05)-soft*.4, vec2(.05)+soft, pn)*smoothstep(vec2(.05)-soft*.4, vec2(.05)+soft, 1.-pn);
  float win = pm.x*pm.y*step(0.,ws.x)*step(ws.x,1.)*step(0.,ws.y)*step(ws.y,1.);
  light += win*mix(vec3(.036,.058,.135), vec3(1.35,.74,.32), uDawn)*(.75+.5*dot(N-N0, vec3(-1.4,0.,-1.)));

  vec3 col = alb*light*uBoost;
  // sugar glitters as the light moves over it
  float ang = dot(uLamp.xz, vec2(2.3,3.1)*(.6+h2.x)) + h2.y*40.;
  float tw = pow(max(0.,sin(ang)),46.)*step(.8,h2.x)*sugar*clamp(1.7-px*30.,0.,1.)*smoothstep(.36,.1,length(o2));
  float lr = length(uLamp-vP); col += uLampCol*tw*uLampI*.5/(1.+lr*lr*.16);

  // where things can stand
  if (uBuild > .001 && b.x>0. && b.y>0. && b.x<${COLS}. && b.y<${ROWS}.) {
    vec2 c = floor(b), q = fract(b); vec4 cell = texture2D(uCells, (c+.5)/vec2(${COLS}.,${ROWS}.));
    vec2 ed = min(q,1.-q); float m = min(ed.x,ed.y), al = ed.x<ed.y ? q.y : q.x;
    float st = smoothstep(.1-px,.1,m)*smoothstep(.145+px,.145,m)*smoothstep(.3,.36,abs(fract(al*4.)-.5)+.12);
    if (cell.r < .5) col += (vec3(1.,.93,.8)-col)*st*.3*uBuild; else col *= 1.-.28*uBuild*(1.-smoothstep(.2,.6,dn));
    if (uHover.z > .5 && abs(c.x-uHover.x)<.1 && abs(c.y-uHover.y)<.1) { vec3 hc = uHover.z<1.5 ? vec3(1.,.95,.8) : vec3(.95,.16,.1); col = mix(col, hc, (.34+.5*smoothstep(.09,.06,m))*uBuild); }
  }
  if (uRing.w > .001) { float d = abs(length(b-uRing.xy)-uRing.z), a = atan(b.y-uRing.y,b.x-uRing.x); col = mix(col, vec3(1.,.92,.74), smoothstep(.045+px,.045,d)*step(.4,fract(a*uRing.z*1.35+uTime*.12))*uRing.w*.8); }
  // where the paw will land
  if (uPaw.z > .001) {
    vec2 q = b-uPaw.xy; if (uPortrait>.5) q = q.yx; float s = 1.5; q /= s;
    float d = length((q-vec2(0.,.16))*vec2(1.,1.25))-.44; vec2 a = vec2(abs(q.x),q.y);
    d = min(d, length((a-vec2(.2,-.52))*vec2(1.25,1.))-.2); d = min(d, length((a-vec2(.54,-.2))*vec2(1.25,1.))-.19);
    float lock = step(1.5,uPaw.w); col = mix(col, lock>.5 ? vec3(.5,.02,.015) : vec3(.05,.012,.05), smoothstep(.05,-.05,d)*clamp(uPaw.z*1.35,0.,.93));
    float ring = abs(length(q)-mix(1.6,.98,uPaw.z)); col = mix(col, lock>.5 ? vec3(1.,.16,.08) : vec3(.95,.3,.12), smoothstep(.055,.012,ring)*clamp(uPaw.z*1.4,0.,.95));
  }
  float far = smoothstep(9., 21., length(g*vec2(uPortrait>.5?1.5:.9, uPortrait>.5?.9:1.5))); col *= 1.-.82*far*(1.-uDawn*.7);
  gl_FragColor = vec4(col, 1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;

export class Stage {
  constructor(canvas) {
    const r = this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
    r.toneMapping = THREE.ACESFilmicToneMapping; r.toneMappingExposure = 1.12;
    this.scene = new THREE.Scene(); this.scene.background = new THREE.Color('#0d0712');
    this.camera = new THREE.PerspectiveCamera(27, 1, 1, 90);
    this.portrait = false; this.dawn = 0; this.shake = 0; this.pitch = 60;
    this.look = new THREE.Vector3(); this.span = { w: COLS, h: ROWS }; this.center = { x: 0, z: 0 };

    this.sky = new THREE.HemisphereLight('#7d86d8', '#3a1d2c', .5); this.scene.add(this.sky);
    this.lamp = new THREE.PointLight('#ffd49a', 8, 0, 1.35); this.lamp.position.set(0, 1.55, 0); this.scene.add(this.lamp);
    this.candles = [0, 1, 2, 3].map(() => { const l = new THREE.PointLight('#ff9d4a', 0, 0, 1.5); l.position.set(0, -50, 0); this.scene.add(l); return l; });
    this.sun = new THREE.DirectionalLight('#ffb067', 0); this.sun.position.set(-9, 6, -7); this.scene.add(this.sun);
    this.scene.environment = this.room(); this.scene.environmentIntensity = .62;
    for (const k of ['steel', 'steelDark', 'brass']) { const m = materials()[k]; m.envMap = this.scene.environment; m.envMapIntensity = 1.7; }

    this.trailTex = new THREE.DataTexture(new Uint8Array(4), 1, 1); this.cellTex = new THREE.DataTexture(new Uint8Array(COLS * ROWS * 4), COLS, ROWS);
    this.cellTex.magFilter = this.cellTex.minFilter = THREE.NearestFilter;
    const v4 = () => new THREE.Vector4(0, 0, 0, 0);
    this.u = {
      uLamp: { value: this.lamp.position }, uLampCol: { value: lin('#ffd9a6') }, uLampI: { value: 7 }, uCandle: { value: [v4(), v4(), v4(), v4()] }, uCam: { value: this.camera.position },
      uLight: { value: lin('#fff') }, uMid: { value: lin('#fff') }, uDark: { value: lin('#fff') }, uPortrait: { value: 0 }, uTime: { value: 0 }, uDawn: { value: 0 }, uNight: { value: 0 }, uBuild: { value: 0 }, uParty: { value: 0 }, uBoost: { value: 1 },
      uHover: { value: v4() }, uRing: { value: v4() }, uPaw: { value: v4() }, uTrail: { value: this.trailTex }, uNoise: { value: noiseTile() }, uCells: { value: this.cellTex }
    };
    const mat = new THREE.ShaderMaterial({ vertexShader: GROUND_VERT, fragmentShader: GROUND_FRAG, uniforms: this.u });
    const geo = new THREE.PlaneGeometry(90, 90); geo.rotateX(-Math.PI / 2);
    this.ground = new THREE.Mesh(geo, mat); this.scene.add(this.ground);
    this.cloth('red');
  }

  room() { // something for steel and enamel to reflect: a dark kitchen with one window
    const s = new THREE.Scene(), box = (w, h, d, x, y, z, c, i = 1) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(i), side: THREE.DoubleSide })); m.position.set(x, y, z); s.add(m); };
    box(30, 16, 30, 0, 6, 0, '#4a4358', .7); box(30, .2, 30, 0, -1.6, 0, '#9a8580', .55);
    box(5, 6, .3, -9, 7, -13, '#9fb4ff', 4); box(.4, 6, .5, -9, 7, -12.8, '#1a1424'); box(5, .4, .5, -9, 7, -12.8, '#1a1424');
    box(9, .3, 3, 4, 13, 2, '#ffd49a', 5); box(.3, 8, 6, 13, 5, 4, '#ff9a55', .8); box(12, 2.2, .3, 6, 2.6, -13, '#53384a', 1.2);
    const g = new THREE.PMREMGenerator(this.renderer), t = g.fromScene(s, .03).texture; g.dispose(); return t;
  }

  cloth(name) {
    const c = CLOTHS[name]; this.u.uLight.value.set(c.light); this.u.uMid.value.set(c.mid); this.u.uDark.value.set(c.dark); this.u.uParty.value = name === 'party' ? 1 : 0;
    this.lampCol = c.glow;
  }

  // paint the sugar trails into a small distance map
  trails(trails, plate) {
    const k = 20, w = (COLS + 8) * k, h = (ROWS + 8) * k, d = new Uint8Array(w * h * 4), pts = [];
    for (const t of trails) for (let s = -3; s <= t.length + .3; s += .12) { const o = t.at(s); pts.push([o.x, o.y]); }
    const grid = new Map(); for (const p of pts) { const key = Math.floor(p[0]) + ',' + Math.floor(p[1]); (grid.get(key) || grid.set(key, []).get(key)).push(p); }
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const bx = x / k - 4, by = y / k - 4, cx = Math.floor(bx), cy = Math.floor(by); let m = 9;
      for (let j = -1; j <= 1; j++) for (let i = -1; i <= 1; i++) for (const p of grid.get((cx + i) + ',' + (cy + j)) || []) m = Math.min(m, Math.hypot(p[0] - bx, p[1] - by));
      const v = Math.max(0, 1 - m / .86); d[(y * w + x) * 4] = 255 * Math.min(1, v * v * (3 - 2 * v) * 1.12); d[(y * w + x) * 4 + 3] = 255;
    }
    this.trailTex.dispose(); const t = this.trailTex = new THREE.DataTexture(d, w, h); t.magFilter = t.minFilter = THREE.LinearFilter; t.needsUpdate = true; this.u.uTrail.value = t;
  }
  cells(blocked, things) {
    const d = this.cellTex.image.data; d.fill(0);
    for (const k of blocked) { const [x, y] = k.split(',').map(Number); d[(y * COLS + x) * 4] = 255; }
    for (const t of things) d[(t.cy * COLS + t.cx) * 4] = 255;
    this.cellTex.needsUpdate = true;
  }

  // ---- board <-> world <-> screen
  world(bx, by, y = 0, out = new THREE.Vector3()) { return this.portrait ? out.set(by - ROWS / 2, y, bx - COLS / 2) : out.set(bx - COLS / 2, y, by - ROWS / 2); }
  dir(dx, dy) { return this.portrait ? [dy, dx] : [dx, dy]; }
  board(px, py) {
    const n = new THREE.Vector3(px / this.w * 2 - 1, 1 - py / this.h * 2, .5).unproject(this.camera), c = this.camera.position, d = n.sub(c), t = -c.y / d.y, x = c.x + d.x * t, z = c.z + d.z * t;
    return this.portrait ? { x: z + COLS / 2, y: x + ROWS / 2 } : { x: x + COLS / 2, y: z + ROWS / 2 };
  }
  screen(bx, by, y = 0) { const v = this.world(bx, by, y).project(this.camera); return { x: (v.x + 1) / 2 * this.w, y: (1 - v.y) / 2 * this.h }; }

  // Fit the whole board into the part of the window the interface leaves free.
  resize(w, h, inset = { t: 0, r: 0, b: 0, l: 0 }, ratio = Math.min(2, window.devicePixelRatio || 1)) {
    this.w = w; this.h = h; this.inset = inset;
    const max = 2.6e6; this.ratio = Math.min(ratio, Math.sqrt(max / (w * h)));
    this.renderer.setPixelRatio(this.ratio); this.renderer.setSize(w, h, false);
    const fw = Math.max(60, w - inset.l - inset.r), fh = Math.max(60, h - inset.t - inset.b);
    const { w: SW, h: SH } = this.span, wide = Math.min(fw / (SW + .6), fh / (SH * .9 + 1)), tall = Math.min(fw / (SH + .5), fh / (SW * .9 + 1));
    this.portrait = tall > wide * 1.02; this.u.uPortrait.value = this.portrait ? 1 : 0;
    this.cell = Math.max(wide, tall);
    const cam = this.camera; cam.aspect = w / h; cam.updateProjectionMatrix();
    const W = (this.portrait ? SH : SW) / 2 + .15, H = (this.portrait ? SW : SH) / 2 + .15, p = this.pitch * Math.PI / 180;
    const box = { x0: inset.l / w * 2 - 1, x1: 1 - inset.r / w * 2, y0: inset.b / h * 2 - 1, y1: 1 - inset.t / h * 2 };
    const { x: CX, z: CZ } = this.center; let D = 30; const T = this.look.set(CX, 0, CZ), v = new THREE.Vector3();
    for (let i = 0; i < 24; i++) {
      cam.position.set(T.x, Math.sin(p) * D, T.z + Math.cos(p) * D); cam.lookAt(T.x, 0, T.z); cam.updateMatrixWorld();
      let x0 = 9, x1 = -9, y0 = 9, y1 = -9;
      for (const [x, y, z] of [[-W, 0, -H], [W, 0, -H], [-W, 0, H], [W, 0, H], [-W, 1.0, -H], [W, 1.0, -H]]) { v.set(x + CX, y, z + CZ).project(cam); x0 = Math.min(x0, v.x); x1 = Math.max(x1, v.x); y0 = Math.min(y0, v.y); y1 = Math.max(y1, v.y); }
      const s = Math.max((x1 - x0) / (box.x1 - box.x0), (y1 - y0) / (box.y1 - box.y0));
      const half = Math.tan(cam.fov * Math.PI / 360) * D;
      T.x += ((x0 + x1) / 2 - (box.x0 + box.x1) / 2) * half * cam.aspect * .9; T.z -= ((y0 + y1) / 2 - (box.y0 + box.y1) / 2) * half / Math.sin(p) * .9;
      D *= 1 + (s - 1) * .8;
    }
    this.dist = D; this.home = cam.position.clone();
  }

  render(time) {
    this.u.uTime.value = time; this.u.uDawn.value = this.dawn;
    this.sky.intensity = .5 + this.dawn * 1.5; this.sky.color.set('#7d86d8').lerp(new THREE.Color('#ffe2c2'), this.dawn); this.sun.intensity = this.dawn * 2.4;
    const c = this.camera; c.position.copy(this.home);
    if (this.shake > .001) { const s = this.shake; c.position.x += Math.sin(time * 71) * s * .16; c.position.y += Math.sin(time * 83 + 1) * s * .12; c.position.z += Math.cos(time * 67) * s * .1; }
    this.renderer.render(this.scene, c);
  }
}

function noiseTile() { // rg: slope of a soft crumple, b: tone, a: blotches. Tiles.
  const n = 256, H = new Float32Array(n * n), A = new Float32Array(n * n); let s = 77; const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
  const oct = (out, f, a) => { const g = Array.from({ length: f * f }, r); for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const u = x / n * f, v = y / n * f, i = Math.floor(u), j = Math.floor(v), q = t => t * t * (3 - 2 * t), a1 = q(u - i), b1 = q(v - j), at = (p, w) => g[(w % f) * f + p % f]; out[y * n + x] += a * ((at(i, j) * (1 - a1) + at(i + 1, j) * a1) * (1 - b1) + (at(i, j + 1) * (1 - a1) + at(i + 1, j + 1) * a1) * b1); } };
  oct(H, 4, .5); oct(H, 9, .28); oct(H, 19, .14); oct(H, 41, .08); oct(A, 7, .45); oct(A, 17, .33); oct(A, 39, .22);
  const d = new Uint8Array(n * n * 4), at = (x, y) => H[((y + n) % n) * n + (x + n) % n];
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const i = (y * n + x) * 4; d[i] = 128 + Math.max(-127, Math.min(127, (at(x + 1, y) - at(x - 1, y)) * 2300)); d[i + 1] = 128 + Math.max(-127, Math.min(127, (at(x, y + 1) - at(x, y - 1)) * 2300)); d[i + 2] = Math.min(255, H[y * n + x] * 255); d[i + 3] = Math.min(255, A[y * n + x] * 255); }
  const t = new THREE.DataTexture(d, n, n); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.needsUpdate = true; return t;
}
