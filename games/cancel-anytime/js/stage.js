// The room the game happens in: camera, light, and turning screen points into places on the page and back.

import * as THREE from '../vendor/three.module.min.js';
import { W, H } from './data.js';

const PITCH = 57 * Math.PI / 180;

export class Stage {
  constructor(canvas) {
    this.canvas = canvas; const r = this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
    r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFSoftShadowMap; r.toneMapping = THREE.NeutralToneMapping; r.outputColorSpace = THREE.SRGBColorSpace;
    this.scene = new THREE.Scene(); this.camera = new THREE.PerspectiveCamera(16, 1, 5, 220);
    this.sun = new THREE.DirectionalLight('#fff', 3); this.sun.castShadow = true; this.sky = new THREE.HemisphereLight('#fff', '#888', 1); this.scene.add(this.sun, this.sun.target, this.sky);
    this.world = new THREE.Group(); this.scene.add(this.world); // everything that belongs to one year goes in here
    this.portrait = false; this.shake = 0; this.zoom = 1; this.focus = null; this.v = new THREE.Vector3(); this.ray = new THREE.Raycaster(); this.plane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0); this.w = this.h = 1; this.fitted = { d: 40, x: 0, z: 0 };
    const big = Math.min(screen.width, screen.height) > 700; this.sun.shadow.mapSize.setScalar(big ? 2048 : 1536); this.sun.shadow.bias = -0.0006; this.sun.shadow.normalBias = 0.02; this.sun.shadow.radius = 3;
  }

  // where a spot on the page is in the room. On a tall screen the page is turned, so the long side runs down it.
  X(x, y) { return this.portrait ? y - H / 2 : x - W / 2; }
  Z(x, y) { return this.portrait ? x - W / 2 : y - H / 2; }
  at(o, x, y, up = 0) { o.set(this.X(x, y), up, this.Z(x, y)); return o; }
  // the same for a direction
  dx(x, y) { return this.portrait ? y : x; }
  dz(x, y) { return this.portrait ? x : y; }
  get wide() { return this.portrait ? H : W; } get deep() { return this.portrait ? W : H; }

  screen(x, y, up = 0) { const v = this.at(this.v, x, y, up).project(this.camera); return { x: (v.x * .5 + .5) * this.w, y: (-v.y * .5 + .5) * this.h }; }
  page(px, py, up = 0) { this.ray.setFromCamera({ x: px / this.w * 2 - 1, y: -(py / this.h * 2 - 1) }, this.camera); this.plane.constant = -up; const p = this.ray.ray.intersectPlane(this.plane, this.v); if (!p) return { x: 0, y: 0 }; return this.portrait ? { x: p.z + W / 2, y: p.x + H / 2 } : { x: p.x + W / 2, y: p.z + H / 2 }; }
  get unit() { const a = this.screen(W / 2, H / 2), b = this.portrait ? this.screen(W / 2, H / 2 + 1) : this.screen(W / 2 + 1, H / 2); return Math.abs(b.x - a.x); }

  resize(w, h, inset, dpr) {
    this.w = w; this.h = h; this.inset = inset; const iw = w - inset.l - inset.r, ih = h - inset.t - inset.b;
    // turn the page if that makes it bigger
    const land = Math.min(iw / (W + 1), ih / (H * .84 + 1.6)), port = Math.min(iw / (H + .8), ih / (W * .84 + 1.6)); this.portrait = port > land * 1.02;
    this.dpr = dpr || Math.min(devicePixelRatio || 1, w * h > 1.4e6 ? 1.6 : 2); this.renderer.setPixelRatio(this.dpr); this.renderer.setSize(w, h, false); this.camera.aspect = w / h; this.camera.updateProjectionMatrix(); this.fit();
  }
  // move the camera back until the whole page fits in the part of the screen that is free
  fit() {
    const c = this.camera, i = this.inset, w = this.w, h = this.h, hw = this.wide / 2 + .35, hd = this.deep / 2 + .35; let d = 60, x = 0, z = 0; const v = this.v;
    const up = i.head ?? .5, pts = [[-hw, 0, hd], [hw, 0, hd], [-hw, .7, -hd - up], [hw, .7, -hd - up]];
    for (let n = 0; n < 9; n++) {
      this.look(d, x, z); let l = 1e9, r = -1e9, t = 1e9, b = -1e9; for (const p of pts) { v.set(...p).project(c); const sx = (v.x * .5 + .5) * w, sy = (-v.y * .5 + .5) * h; l = Math.min(l, sx); r = Math.max(r, sx); t = Math.min(t, sy); b = Math.max(b, sy); }
      const iw = w - i.l - i.r, ih = h - i.t - i.b, k = Math.max((r - l) / iw, (b - t) / ih); d *= 1 + (k - 1) * .9; const px = 2 * d * Math.tan(c.fov * Math.PI / 360) / h;
      x += ((l + r) / 2 - (i.l + iw / 2)) * px; z += ((t + b) / 2 - (i.t + ih / 2)) * px / Math.sin(PITCH);
    }
    this.fitted = { d, x, z }; this.look(d, x, z); this.light();
  }
  look(d, x, z) { const c = this.camera; c.position.set(x, Math.sin(PITCH) * d, z + Math.cos(PITCH) * d); c.lookAt(x, 0, z); c.updateMatrixWorld(); }
  // a slow push in on something, used for the story moments
  aim(dt) {
    const f = this.fitted, g = this.focus, k = 1 - Math.exp(-2.6 * dt); this.cam ??= { d: f.d, x: f.x, z: f.z }; const to = g ? { d: f.d * g.zoom, x: this.X(g.x, g.y) * .94, z: this.Z(g.x, g.y) + (g.dz || 0) } : f;
    for (const q of ['d', 'x', 'z']) this.cam[q] += (to[q] - this.cam[q]) * (g || this.easing > 0 ? k : 1); this.easing = g ? 1.6 : Math.max(0, (this.easing || 0) - dt);
    this.shake = Math.max(0, this.shake - dt * 2.4); const s = this.shake * this.shake * .5, t = performance.now(); this.look(this.cam.d, this.cam.x + Math.sin(t * .063) * s, this.cam.z + Math.cos(t * .081) * s);
  }
  light() { const s = this.sun, q = Math.max(this.wide, this.deep) / 2 + 3, c = s.shadow.camera; c.left = -q; c.right = q; c.top = q; c.bottom = -q; c.near = 1; c.far = 70; c.updateProjectionMatrix(); }
  setLook(l) {
    this.sun.color.set(l.sun[0]); this.sun.intensity = l.sun[1]; this.sun.position.set(...l.sunAt).multiplyScalar(26 / Math.hypot(...l.sunAt)); this.sun.shadow.intensity = l.shade ?? 1; this.sky.color.set(l.sky[0]); this.sky.groundColor.set(l.sky[1]); this.sky.intensity = l.sky[2]; this.scene.background = new THREE.Color(l.back); this.scene.environment = this.studio(l); this.scene.environmentIntensity = l.env?.[1] ?? .5; this.renderer.toneMappingExposure = l.exposure ?? 1;
  }
  // a small made-up photo studio, so shiny things have something to reflect
  studio(l) {
    const key = l.year; this.studios ??= {}; if (this.studios[key]) return this.studios[key]; const s = new THREE.Scene(), cols = l.env?.[0] || ['#ffffff', '#cfd8e6', '#7d8794']; s.background = new THREE.Color(cols[1]);
    const add = (c, k, x, y, z, w, h) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(k), side: 2 })); m.position.set(x, y, z); m.lookAt(0, 0, 0); s.add(m); };
    add(cols[0], 5, 0, 9, 2, 9, 6); add(cols[0], 3, -8, 4, 5, 5, 7); add(cols[0], 2, 8, 5, 2, 3, 8); add(cols[2], 1, 0, -7, 0, 30, 30); add(cols[0], 1.6, 0, 3, -9, 16, 2);
    const g = new THREE.PMREMGenerator(this.renderer), t = g.fromScene(s, .03).texture; g.dispose(); return this.studios[key] = t;
  }
  clear() { this.mirrorOn = false; this.world.traverse(o => { if (o.geometry && !o.geometry.keep) o.geometry.dispose(); for (const m of [].concat(o.material || [])) { if (m.map && !m.map.keep) m.map.dispose(); if (!m.keep) m.dispose(); } }); this.scene.remove(this.world); this.world = new THREE.Group(); this.scene.add(this.world); }
  // a shiny floor: the room is drawn once from below, and the floor mixes that picture in
  mirrorFloor(mat, strength) {
    const rt = this.rt ??= new THREE.WebGLRenderTarget(16, 16, { samples: 0 }), u = this.mirrorU ??= { tMirror: { value: rt.texture }, mMirror: { value: new THREE.Matrix4() }, kMirror: { value: strength } }; u.kMirror.value = strength; this.mirrorOn = true;
    mat.onBeforeCompile = s => { Object.assign(s.uniforms, u); s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nuniform mat4 mMirror; varying vec4 vMir;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvMir = mMirror * modelMatrix * vec4(position, 1.);'); s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform sampler2D tMirror; uniform float kMirror; varying vec4 vMir;').replace('#include <opaque_fragment>', '#include <opaque_fragment>\n{ vec4 r = texture2DProj(tMirror, vMir); gl_FragColor.rgb = mix(gl_FragColor.rgb, r.rgb / max(r.a, .001), r.a * kMirror); }'); }; return mat;
  }
  mirrorPass() {
    const r = this.renderer, c = this.camera, m = this.mirrorCam ??= new THREE.PerspectiveCamera(), rt = this.rt, w = Math.round(this.w * this.dpr * .5), h = Math.round(this.h * this.dpr * .5); if (rt.width !== w || rt.height !== h) rt.setSize(w, h);
    const d = this.v.set(0, 0, -1).applyQuaternion(c.quaternion), k = -c.position.y / d.y, tx = c.position.x + d.x * k, tz = c.position.z + d.z * k; m.position.set(c.position.x, -c.position.y, c.position.z); m.up.set(0, -1, 0); m.lookAt(tx, 0, tz); m.updateMatrixWorld(); m.projectionMatrix.copy(c.projectionMatrix); m.projectionMatrixInverse.copy(c.projectionMatrixInverse);
    this.mirrorU.mMirror.value.set(.5, 0, 0, .5, 0, .5, 0, .5, 0, 0, .5, .5, 0, 0, 0, 1).multiply(m.projectionMatrix).multiply(m.matrixWorldInverse);
    const bg = this.scene.background; this.scene.background = null; r.setClearColor(0x000000, 0); this.floorMesh.visible = false; r.setRenderTarget(rt); r.clear(); r.render(this.scene, m); r.setRenderTarget(null); this.floorMesh.visible = true; this.scene.background = bg;
  }
  render() { const s = this.renderer.shadowMap; s.autoUpdate = true; if (this.mirrorOn && !this.plain) { this.mirrorPass(); s.autoUpdate = false; } else if (this.mirrorU) this.mirrorU.kMirror.value = 0; this.renderer.render(this.scene, this.camera); s.autoUpdate = true; }
}
export { THREE };
