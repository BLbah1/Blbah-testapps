// Small pictures for the drawer and the notes, taken from the real models.

import * as THREE from '../vendor/three.module.min.js';
import { thing, CRITTER_GEO, dessert, materials } from './models.js';

export function makeIcons(things, critters, treats, px = 168) {
  const out = {}, c = document.createElement('canvas');
  const r = new THREE.WebGLRenderer({ canvas: c, alpha: true, antialias: true, preserveDrawingBuffer: true }); r.setSize(px, px, false); r.toneMapping = THREE.ACESFilmicToneMapping; r.toneMappingExposure = 1.35;
  const s = new THREE.Scene(), cam = new THREE.PerspectiveCamera(22, 1, .1, 60);
  const room = new THREE.Scene(), box = (w, h, d, x, y, z, k, i) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), new THREE.MeshBasicMaterial({ color: new THREE.Color(k).multiplyScalar(i), side: THREE.DoubleSide })); m.position.set(x, y, z); room.add(m); };
  box(20, 14, 20, 0, 3, 0, '#c9b9a8', .8); box(8, 7, .4, -5, 5, 8, '#ffffff', 5); box(.4, 6, 8, 9, 4, 0, '#ffe2b8', 3); const g = new THREE.PMREMGenerator(r); s.environment = g.fromScene(room, .04).texture; s.environmentIntensity = .75;
  const metal = Object.values(materials()).filter(m => m.envMap), was = metal.map(m => m.envMap); for (const m of metal) m.envMap = s.environment; // reflections belong to one renderer at a time
  const key = new THREE.DirectionalLight('#fff1da', 3); key.position.set(-3, 6, 5); s.add(key, new THREE.HemisphereLight('#fff', '#c79a6a', .8));
  const box3 = new THREE.Box3(), mid = new THREE.Vector3(), size = new THREE.Vector3();
  const shoot = (o, pitch, turn = 0, fill = 1) => { o.rotation.y += turn; s.add(o); o.updateMatrixWorld(true); box3.setFromObject(o); box3.getCenter(mid); box3.getSize(size); const R = Math.max(size.x, size.y * Math.cos(pitch) + size.z * Math.sin(pitch)) / 2 / fill, D = R / Math.tan(11 * Math.PI / 180); cam.position.set(mid.x, mid.y + Math.sin(pitch) * D, mid.z + Math.cos(pitch) * D); cam.lookAt(mid); r.render(s, cam); s.remove(o); return c.toDataURL('image/png'); };
  for (const t of things) out[t] = shoot(thing(t), .5, 0, t === 'umbrella' ? .95 : .92);
  const mat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .5 });
  for (const k of critters) { const m = new THREE.Mesh(CRITTER_GEO[k](), mat); out[k] = shoot(m, .62, k === 'moth' || k === 'firefly' ? .35 : .75, .95); }
  for (const k of treats) { const d = dessert(k, 10), o = d.slices ? (() => { const q = new THREE.Group(); d.pieces.slice(0, 1).forEach(p => q.add(p)); q.rotation.y = 2.2; return q; })() : d.pieces[0]; o.position.set(0, 0, 0); if (!d.slices) o.rotation.set(0, .4, 0); out[k] = shoot(o, .7, 0, .95); }
  metal.forEach((m, i) => m.envMap = was[i]); g.dispose(); r.dispose(); r.forceContextLoss(); return out;
}

// The magnets, drawn flat like little enamel pins.
const I = (bg, body) => `<svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="33" cy="35" r="27" fill="#22302b" opacity=".28"/><circle cx="31" cy="31" r="28" fill="${bg}"/><circle cx="31" cy="31" r="25.5" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="1.6"/>${body}<path d="M10 22a23 23 0 0 1 17-13" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".7"/></svg>`;
const P = (d, f, s = '') => `<path d="${d}" fill="${f}" ${s}/>`;
export const MAGNET_ART = {
  bulb: I('#21439a', P('M31 12a13 13 0 0 1 8 23c-2 2-2 4-2 6H25c0-2 0-4-2-6a13 13 0 0 1 8-23z', '#ffd56a') + P('M25 43h12v3H25zM26 48h10v3H26z', '#f7f0e1') + P('M27 41l-2-11 3 3 3-4 3 4 3-3-2 11', 'none', 'stroke="#cf3a2b" stroke-width="2" stroke-linejoin="round"')),
  tall: I('#e2a72a', P('M27 40h8l14 12c-10 4-26 4-36 0z', '#1d1230') + P('M24 40V22a7 7 0 0 1 14 0v18z', '#f7f0e1') + P('M38 24h4a4 4 0 0 1 0 8h-4', 'none', 'stroke="#f7f0e1" stroke-width="3"')),
  gossip: I('#2f7f77', P('M14 17h23a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H26l-7 6v-6h-5a4 4 0 0 1-4-4V21a4 4 0 0 1 4-4z', '#f7f0e1') + P('M30 38h12l6 5v-5a4 4 0 0 0 4-4v-8a4 4 0 0 0-4-4h-4v9a7 7 0 0 1-7 7z', '#ffd56a') + P('M21 21h5l-1 8h-3zM21.500 30.500h4v3h-4z', '#cf3a2b')),
  tooth: I('#cf3a2b', P('M20 20h22v22H20z', '#fff', 'transform="rotate(-9 31 31)"') + P('M20 20l6-5h22l-6 5zM42 20l6-5v21l-6 6z', '#e4d3b4', 'transform="rotate(-9 31 31)"')),
  butter: I('#2c6a86', P('M12 36l8-13h28l4 13v9H12z', '#ffd56a') + P('M12 36h32l4-13M44 36v9', 'none', 'stroke="#c98a1c" stroke-width="2"') + P('M44 23h4l4 13h-8z', '#f0b93a') + P('M9 45h45v3H9z', '#f7f0e1')),
  espresso: I('#7a4128', P('M17 25h24v10a10 10 0 0 1-10 10h-4a10 10 0 0 1-10-10z', '#f7f0e1') + P('M41 28h4a5 5 0 0 1 0 10h-5', 'none', 'stroke="#f7f0e1" stroke-width="3"') + P('M19 25h20v3H19z', '#3a1c10') + P('M24 20c-2-3 2-4 0-8M31 20c-2-3 2-4 0-8', 'none', 'stroke="#f7f0e1" stroke-width="2.400" stroke-linecap="round"') + P('M14 47h30v2.500H14z', '#f7f0e1')),
  second: I('#cf6f87', '<circle cx="31" cy="33" r="17" fill="#f7f0e1"/><circle cx="31" cy="33" r="11.500" fill="none" stroke="#21439a" stroke-width="1.500"/>' + P('M22 36a7 7 0 0 1 14 0zM29 30a6 6 0 0 1 12 1l-1 5h-5', '#c98645') + P('M25 34h2v1.500h-2zM31 33h2v1.500h-2zM35 30h2v1.500h-2z', '#3d2016')),
  deep: I('#1d1230', P('M37 12a19 19 0 1 0 12 27 15 15 0 0 1-12-27z', '#ffd56a') + '<circle cx="44" cy="19" r="1.700" fill="#fff"/><circle cx="50" cy="27" r="1.200" fill="#fff"/><circle cx="41" cy="27" r="1" fill="#fff"/>'),
  jar: I('#4f7f55', P('M20 20h22v4c3 2 4 4 4 7v13a4 4 0 0 1-4 4H20a4 4 0 0 1-4-4V31c0-3 1-5 4-7z', '#dfeee6') + P('M18 33h26v10a3 3 0 0 1-3 3H21a3 3 0 0 1-3-3z', '#fff') + P('M18 13h26v6H18z', '#cf3a2b')),
  catnip: I('#8a5fa8', P('M31 34c8 0 13 5 13 10 0 4-4 6-7 5-4-1-8-1-12 0-3 1-7-1-7-5 0-5 5-10 13-10z', '#f7f0e1') + '<ellipse cx="17" cy="29" rx="4.500" ry="6" fill="#f7f0e1"/><ellipse cx="26" cy="20" rx="4.800" ry="6.500" fill="#f7f0e1"/><ellipse cx="37" cy="20" rx="4.800" ry="6.500" fill="#f7f0e1"/><ellipse cx="46" cy="29" rx="4.500" ry="6" fill="#f7f0e1"/>')
};
