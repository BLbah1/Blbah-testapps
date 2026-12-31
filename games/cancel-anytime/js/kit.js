// Small tools for making things: rounded boxes, shapes with thickness, painted canvases, and gluing parts into one mesh.

import * as THREE from '../vendor/three.module.min.js';

export const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
export const mix = (a, b, k) => a + (b - a) * k;
export const ease = k => k < 0 ? 0 : k > 1 ? 1 : k * k * (3 - 2 * k);
export const spring = (t, f = 9, d = 5) => 1 - Math.exp(-d * t) * Math.cos(f * t); // 0 to 1 with a wobble
export const tint = (a, b, k) => '#' + new THREE.Color(a).lerp(new THREE.Color(b), k).getHexString();

// ---- shapes ----
export function rectShape(w, h, r = 0, s = new THREE.Shape()) {
  const x = -w / 2, y = -h / 2; r = Math.min(r, w / 2, h / 2); if (r < .001) { s.moveTo(x, y); s.lineTo(x + w, y); s.lineTo(x + w, y + h); s.lineTo(x, y + h); s.closePath(); return s; }
  // plain points, never two in the same place: doubled points tear the softened edge
  const n = Math.max(3, Math.min(14, Math.round(4 + r * 26))), p = []; for (const [cx, cy, a] of [[x + w - r, y + r, -.5], [x + w - r, y + h - r, 0], [x + r, y + h - r, .5], [x + r, y + r, 1]]) for (let i = 0; i <= n; i++) { const q = (a + i / n * .5) * Math.PI, u = cx + Math.cos(q) * r, v = cy + Math.sin(q) * r, l = p[p.length - 1]; if (!l || Math.hypot(l[0] - u, l[1] - v) > 1e-3) p.push([u, v]); }
  if (Math.hypot(p[0][0] - p[p.length - 1][0], p[0][1] - p[p.length - 1][1]) < 1e-3) p.pop(); p.forEach(([u, v], i) => i ? s.lineTo(u, v) : s.moveTo(u, v)); return s;
}
export function polyShape(p) { const s = new THREE.Shape(); p.forEach(([x, y], i) => i ? s.lineTo(x, y) : s.moveTo(x, y)); s.closePath(); return s; }
export function circleShape(r, x = 0, y = 0) { const s = new THREE.Shape(); s.absarc(x, y, r, 0, Math.PI * 2); return s; }
export function starShape(n, a, b, turn = 0) { const p = []; for (let i = 0; i < n * 2; i++) { const q = turn + i * Math.PI / n, r = i % 2 ? b : a; p.push([Math.cos(q) * r, Math.sin(q) * r]); } return polyShape(p); }
// a closed soft shape through some points
export function blobShape(p, k = 1) { const s = new THREE.Shape(), n = p.length; s.moveTo(...p[0]); for (let i = 0; i < n; i++) { const a = p[(i + n - 1) % n], b = p[i], c = p[(i + 1) % n], d = p[(i + 2) % n]; s.bezierCurveTo(b[0] + (c[0] - a[0]) * k / 6, b[1] + (c[1] - a[1]) * k / 6, c[0] - (d[0] - b[0]) * k / 6, c[1] - (d[1] - b[1]) * k / 6, c[0], c[1]); } return s; }

// a flat shape given thickness, centred on z = 0, with softened edges
export function slab(shape, depth, bevel = .03, seg = 2, curve = 10) { const b = Math.min(bevel, depth / 2 - .001), g = new THREE.ExtrudeGeometry(shape, { depth: Math.max(.001, depth - b * 2), bevelEnabled: b > .001, bevelThickness: b, bevelSize: b, bevelOffset: -b, bevelSegments: seg, curveSegments: curve }); g.translate(0, 0, -depth / 2 + b); return g; }
export const box = (w, h, d, r = .04, bevel = Math.min(r, .05), seg = 2) => r <= .001 ? new THREE.BoxGeometry(w, h, d) : slab(rectShape(w, h, r), d, bevel, seg, 5);
export const ball = (r, a = 20, b = 14) => new THREE.SphereGeometry(r, a, b);
export const can = (a, b, h, n = 24) => new THREE.CylinderGeometry(a, b, h, n);
export const pill = (r, l, a = 6, b = 14) => new THREE.CapsuleGeometry(r, l, a, b);
export const ring = (r, t, a = 10, b = 36, arc = Math.PI * 2) => new THREE.TorusGeometry(r, t, a, b, arc);
export const lathe = (p, n = 28) => new THREE.LatheGeometry(p.map(([x, y]) => new THREE.Vector2(x, y)), n);

// ---- gluing: add parts, each with a colour and a finish, and get back as few meshes as possible ----
const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), E = new THREE.Euler(), P = V(), S = V();
export function bake(g, o = {}) { E.set(o.rx || 0, o.ry || 0, o.rz || 0, o.order || 'XYZ'); const s = o.s ?? 1; M.compose(P.set(o.x || 0, o.y || 0, o.z || 0), Q.setFromEuler(E), Array.isArray(s) ? S.set(...s) : S.setScalar(s)); g.applyMatrix4(M); return g; }
export class Kit {
  constructor() { this.parts = {}; }
  add(geo, color, o = {}) { (this.parts[o.finish || 'body'] ??= []).push([bake(geo.index ? geo.toNonIndexed() : geo.clone(), o), new THREE.Color(color)]); return this; }
  merge(list) {
    let n = 0; for (const [g] of list) n += g.attributes.position.count; const p = new Float32Array(n * 3), q = new Float32Array(n * 3), c = new Float32Array(n * 3); let i = 0;
    for (const [g, col] of list) { const a = g.attributes.position.array, b = g.attributes.normal.array, m = g.attributes.position.count; p.set(a, i * 3); q.set(b, i * 3); for (let k = 0; k < m; k++) { c[(i + k) * 3] = col.r; c[(i + k) * 3 + 1] = col.g; c[(i + k) * 3 + 2] = col.b; } i += m; g.dispose(); }
    const out = new THREE.BufferGeometry(); out.setAttribute('position', new THREE.BufferAttribute(p, 3)); out.setAttribute('normal', new THREE.BufferAttribute(q, 3)); out.setAttribute('color', new THREE.BufferAttribute(c, 3)); return out;
  }
  geometry() { return this.merge(Object.values(this.parts).flat()); }
  build(look, o = {}) { const g = new THREE.Group(); for (const [f, list] of Object.entries(this.parts)) { const m = new THREE.Mesh(this.merge(list), look.finish(f)); m.castShadow = o.cast !== false && f !== 'glow'; m.receiveShadow = o.receive !== false && f !== 'glow'; g.add(m); } this.parts = {}; return g; }
}

// ---- painting ----
export function paint(w, h, draw, o = {}) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d'); draw(x, w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = o.aniso ?? 8; if (o.pixel) { t.magFilter = THREE.NearestFilter; t.minFilter = THREE.LinearMipmapLinearFilter; } if (o.repeat) t.wrapS = t.wrapT = THREE.RepeatWrapping; t.canvas = c; t.ctx = x; return t;
}
export function rr(x, a, b, w, h, r) { r = Math.max(0, Math.min(r, w / 2, h / 2)); x.beginPath(); x.moveTo(a + r, b); x.arcTo(a + w, b, a + w, b + h, r); x.arcTo(a + w, b + h, a, b + h, r); x.arcTo(a, b + h, a, b, r); x.arcTo(a, b, a + w, b, r); x.closePath(); return x; }
export function word(x, s, a, b, font, fill, o = {}) { x.font = font; x.textAlign = o.align || 'left'; x.textBaseline = o.base || 'alphabetic'; if (o.max) { const w = x.measureText(s).width; if (w > o.max) { const m = /(\d+(?:\.\d+)?)px/.exec(font); x.font = font.replace(m[0], (m[1] * o.max / w) + 'px'); } } if (o.stroke) { x.lineJoin = 'round'; x.lineWidth = o.line || 4; x.strokeStyle = o.stroke; x.strokeText(s, a, b); } x.fillStyle = fill; x.fillText(s, a, b); return x.measureText(s).width; }
export function lines(x, s, a, b, w, lh, font, fill, o = {}) { x.font = font; x.fillStyle = fill; x.textAlign = o.align || 'left'; x.textBaseline = 'alphabetic'; let row = '', y = b, n = 0; for (const t of s.split(' ')) { const q = row ? row + ' ' + t : t; if (row && x.measureText(q).width > w) { x.fillText(row, a, y); y += lh; row = t; if (++n >= (o.rows || 99)) return y; } else row = q; } x.fillText(row, a, y); return y + lh; }
// a wavy hint of text, for things that should look written on but not be read
export function scribble(x, a, b, w, lh, rows, color, thick, r) { x.fillStyle = color; for (let i = 0; i < rows; i++) { let q = a; const end = a + w * (i === rows - 1 ? .55 : .9 + r.next() * .1); while (q < end) { const k = Math.min(end - q, thick * (2 + r.next() * 6)); rr(x, q, b + i * lh, k, thick, thick * .3).fill(); q += k + thick * .9; } } }
export function plane(w, h, tex, o = {}) { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), o.lit ? new THREE.MeshLambertMaterial({ map: tex, transparent: !!o.clear, alphaTest: o.cut || 0 }) : new THREE.MeshBasicMaterial({ map: tex, transparent: !!o.clear, alphaTest: o.cut || 0, toneMapped: false, depthWrite: !o.clear })); m.position.set(o.x || 0, o.y || 0, o.z || 0); m.rotation.set(o.rx || 0, o.ry || 0, o.rz || 0); return m; }
