// Small pictures of the real 3D things, for the shop and the lists.

import { THREE } from './stage.js';
import { makeTower } from './towers.js';
import { Crowd } from './cursors.js';

const PX = 150;
export function makeIcons(stage, look, towers, kinds) {
  const r = stage.renderer, dpr = r.getPixelRatio(), s = PX / dpr, out = {}, scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(15, 1, 1, 50), sun = new THREE.DirectionalLight(look.sun[0], look.sun[1]), sky = new THREE.HemisphereLight(look.sky[0], look.sky[1], look.sky[2]), c = document.createElement('canvas'), x = c.getContext('2d');
  if (stage.w * dpr < PX || stage.h * dpr < PX) return out; c.width = c.height = PX; sun.position.set(-4, 7, 5); scene.add(sun, sky); scene.environment = stage.scene.environment; scene.environmentIntensity = stage.scene.environmentIntensity;
  const auto = r.shadowMap.autoUpdate, tone = r.toneMappingExposure; r.shadowMap.autoUpdate = false; r.toneMappingExposure = look.exposure ?? 1; r.setClearColor(0x000000, 0); r.setScissorTest(true); r.setViewport(0, 0, s, s); r.setScissor(0, 0, s, s);
  const snap = () => { r.clear(); r.render(scene, cam); x.clearRect(0, 0, PX, PX); x.drawImage(r.domElement, 0, r.domElement.height - PX, PX, PX, 0, 0, PX, PX); return c.toDataURL('image/png'); };
  const from = (d, y) => { cam.position.set(0, y + d * .62, d * .78); cam.lookAt(0, y, 0); cam.updateMatrixWorld(); };
  for (const type of towers) { const m = makeTower({ id: 3, type, level: 1 }, look); m.age = 2; m.tick(.05, 1.2, { off: false, busy: false }); m.plate.visible = false; scene.add(m.group); from({ fake: 9.2, captcha: 8.6, popup: 7.8, offer: 8.6 }[type] || 8, { fake: .62, captcha: .86, popup: .64, terms: .6, spinner: .72, puppy: .74, cookie: .74, offer: .92, ai: .8 }[type]); out[type] = snap(); scene.remove(m.group); m.dispose(); }
  const crowd = new Crowd(look, 2); scene.add(crowd.group); for (const k of kinds) { crowd.begin(); crowd.add(k, 0, 0, 0, 1, -.74, 0, 0, 0, 0, 0); if (k === 'block') crowd.addShield(.24, .06, .28, 1.1, -.74, 0); crowd.end(); from(k === 'bot' ? 5.4 : 4.7, .02); out[k] = snap(); }
  scene.remove(crowd.group); r.setScissorTest(false); r.setViewport(0, 0, stage.w, stage.h); r.shadowMap.autoUpdate = auto; r.toneMappingExposure = tone; return out;
}
