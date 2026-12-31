// Everything solid on the table, built from code: kitchen things, critters, dessert, the lamp, the paw.

import * as THREE from '../vendor/three.module.min.js';

const V3 = THREE.Vector3, V2 = THREE.Vector2;
const col = h => new THREE.Color(h);

// ---- geometry helpers ---------------------------------------------------------------------------------

export const lathe = (pts, seg = 40) => new THREE.LatheGeometry(pts.map(p => new V2(p[0], p[1])), seg);
const ball = (r, w = 20, h = 14) => new THREE.SphereGeometry(r, w, h);

// tube along points with a changing radius
export function limb(points, radii, seg = 24, around = 10, closedEnds = true) {
  const curve = new THREE.CatmullRomCurve3(points.map(p => new V3(...p)));
  const fr = curve.computeFrenetFrames(seg, false), pos = [], nor = [], uv = [], idx = [];
  const rad = t => { const f = t * (radii.length - 1), i = Math.min(radii.length - 2, Math.floor(f)); return radii[i] + (radii[i + 1] - radii[i]) * (f - i); };
  for (let i = 0; i <= seg; i++) {
    const t = i / seg, c = curve.getPointAt(t), r = rad(t);
    for (let j = 0; j <= around; j++) {
      const a = j / around * Math.PI * 2, n = fr.normals[i].clone().multiplyScalar(Math.cos(a)).addScaledVector(fr.binormals[i], Math.sin(a));
      pos.push(c.x + n.x * r, c.y + n.y * r, c.z + n.z * r); nor.push(n.x, n.y, n.z); uv.push(j / around, t);
    }
  }
  for (let i = 0; i < seg; i++) for (let j = 0; j < around; j++) { const a = i * (around + 1) + j, b = a + around + 1; idx.push(a, b, a + 1, b, b + 1, a + 1); }
  if (closedEnds) for (const [e, s] of [[0, 1], [seg, -1]]) {
    const c = curve.getPointAt(e / seg), t = fr.tangents[e], k = pos.length / 3;
    pos.push(c.x, c.y, c.z); nor.push(-t.x * s, -t.y * s, -t.z * s); uv.push(.5, e / seg);
    for (let j = 0; j < around; j++) { const a = e * (around + 1) + j; s > 0 ? idx.push(k, a, a + 1) : idx.push(k, a + 1, a); }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx);
  return g;
}

function extrude(shape, depth, bevel = .02, seg = 2) {
  const g = new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: bevel > 0, bevelSize: bevel, bevelThickness: bevel, bevelSegments: seg, curveSegments: 20 });
  g.translate(0, 0, -depth / 2); return g;
}

// Join parts into one mesh. Each part carries a colour and how it moves:
// kind 0 still, 1 leg, 2 wing, 3 feeler or tail; pale = how far fear can bleach it; glow = lights up by itself
export function join(parts) {
  const P = [], N = [], C = [], A = [], B = [], I = [];
  const m = new THREE.Matrix4(), nm = new THREE.Matrix3(), q = new THREE.Quaternion(), e = new THREE.Euler(), v = new V3();
  for (const p of parts) {
    const g = p.geo, pos = g.attributes.position, nor = g.attributes.normal, base = P.length / 3;
    const [sx, sy, sz] = Array.isArray(p.scale) ? p.scale : [p.scale ?? 1, p.scale ?? 1, p.scale ?? 1];
    m.compose(new V3(...(p.at || [0, 0, 0])), q.setFromEuler(e.set(...(p.rot || [0, 0, 0]))), new V3(sx, sy, sz)); nm.getNormalMatrix(m);
    const c = col(p.color ?? '#ffffff');
    for (let i = 0; i < pos.count; i++) {
      v.fromBufferAttribute(pos, i).applyMatrix4(m); P.push(v.x, v.y, v.z);
      const w = p.kind === 1 ? Math.min(1, Math.hypot(v.x, 0) / (p.span || .3)) : p.kind === 2 ? Math.abs(v.x) : p.kind === 3 ? Math.min(1, Math.max(0, p.along ? p.along(v) : Math.abs(v.z))) : 0;
      v.fromBufferAttribute(nor, i).applyMatrix3(nm).normalize(); N.push(v.x, v.y, v.z);
      const t = p.tint ? p.tint(P[P.length - 3], P[P.length - 2], P[P.length - 1], c) : c;
      C.push(t.r, t.g, t.b);
      A.push(p.kind || 0, p.phase || 0, w, p.pale ?? 1); B.push(p.glow || 0);
    }
    const ix = g.index; const flip = sx * sy * sz < 0;
    const n = ix ? ix.count : pos.count, at = k => base + (ix ? ix.getX(k) : k);
    for (let i = 0; i < n; i += 3) flip ? I.push(at(i), at(i + 2), at(i + 1)) : I.push(at(i), at(i + 1), at(i + 2));
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(C, 3));
  g.setAttribute('aMove', new THREE.Float32BufferAttribute(A, 4)); g.setAttribute('aGlow', new THREE.Float32BufferAttribute(B, 1)); g.setIndex(I);
  return g;
}

// ---- materials and painted textures ---------------------------------------------------------------------

function paint(w, h, f, wrap = false) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; if (wrap) t.wrapS = t.wrapT = THREE.RepeatWrapping; return t;
}
const std = o => new THREE.MeshStandardMaterial(o);
const gloss = o => new THREE.MeshPhysicalMaterial({ clearcoat: 1, clearcoatRoughness: .16, roughness: .45, ...o });

let M;
export function materials() {
  if (M) return M;
  const speckle = (base, dots, n, big = 2.4) => paint(512, 256, (x, w, h) => { x.fillStyle = base; x.fillRect(0, 0, w, h); let s = 11; const r = () => (s = (s * 16807) % 2147483647) / 2147483647; for (let i = 0; i < n; i++) { x.globalAlpha = .55 + r() * .45; x.fillStyle = dots; x.beginPath(); x.arc(r() * w, r() * h, .6 + r() * r() * big, 0, 7); x.fill(); } }, true);
  M = {
    enamel: gloss({ map: speckle('#1f5f8b', '#f3efe2', 420), roughness: .32 }),
    enamelWhite: gloss({ color: '#efe8d8', roughness: .35 }),
    rim: gloss({ color: '#1a1f2b', roughness: .4 }),
    steel: std({ color: '#dfe2e8', metalness: .86, roughness: .27 }),
    steelDark: std({ color: '#7d828c', metalness: 1, roughness: .38 }),
    brass: std({ color: '#d2a24a', metalness: 1, roughness: .3 }),
    handle: gloss({ color: '#e8a21f', roughness: .4 }),
    wood: std({ map: paint(64, 256, (x, w, h) => { x.fillStyle = '#b87a45'; x.fillRect(0, 0, w, h); for (let i = 0; i < 46; i++) { x.fillStyle = `rgba(${90 + i % 5 * 8},50,25,${.06 + (i % 7) * .025})`; x.fillRect((i * 37) % w, 0, 1 + i % 4, h); } }), roughness: .6 }),
    wax: std({ color: '#f6ecd6', roughness: .55, emissive: '#e08a3a', emissiveIntensity: .12 }),
    glass: new THREE.MeshPhysicalMaterial({ color: '#cfe6de', roughness: .06, metalness: 0, transparent: true, opacity: .3, clearcoat: 1, side: THREE.DoubleSide, depthWrite: false }),
    water: std({ color: '#5d8f86', roughness: .1, transparent: true, opacity: .55 }),
    twig: std({ color: '#7a4a33', roughness: .85 }),
    bud: std({ color: '#f4e8dc', roughness: .95 }),
    lemon: gloss({ color: '#f0c52e', roughness: .5, clearcoat: .4 }),
    paper: std({ map: paint(512, 512, (x, w) => {
      const c = w / 2, k = 16; for (let i = 0; i < k; i++) { x.fillStyle = ['#e4496b', '#fbe9c6', '#f08a3c', '#fbe9c6'][i % 4]; x.beginPath(); x.moveTo(c, c); x.arc(c, c, c * 1.5, i / k * 6.2832, (i + 1) / k * 6.2832); x.fill(); }
      x.lineWidth = 9; x.strokeStyle = '#2f7f77'; for (const r of [.34, .72]) { x.beginPath(); x.arc(c, c, c * r, 0, 7); x.stroke(); }
      for (let i = 0; i < k; i++) { const a = (i + .5) / k * 6.2832; x.fillStyle = '#2f7f77'; x.beginPath(); x.arc(c + Math.cos(a) * c * .53, c + Math.sin(a) * c * .53, 11, 0, 7); x.fill(); x.strokeStyle = 'rgba(60,20,30,.35)'; x.lineWidth = 3; x.beginPath(); x.moveTo(c, c); x.lineTo(c + Math.cos(i / k * 6.2832) * c * 1.4, c + Math.sin(i / k * 6.2832) * c * 1.4); x.stroke(); }
    }), roughness: .8, side: THREE.DoubleSide }),
    china: gloss({ color: '#f3ede0', roughness: .3 }),
    chinaBlue: gloss({ color: '#2c55a0', roughness: .35 })
  };
  return M;
}

const mesh = (g, m, x = 0, y = 0, z = 0, r) => { const o = new THREE.Mesh(g, m); o.position.set(x, y, z); if (r) o.rotation.set(...r); return o; };

// ---- kitchen things -------------------------------------------------------------------------------------------

const cache = {};
export function thing(type) {
  const m = materials(), g = new THREE.Group();
  const once = (k, f) => cache[k] || (cache[k] = f());
  if (type === 'teapot') {
    g.add(mesh(once('tpBody', () => lathe([[0, .02], [.24, .02], [.26, .05], [.33, .14], [.405, .3], [.42, .43], [.385, .56], [.31, .66], [.26, .7], [.25, .72]], 44)), m.enamel));
    g.add(mesh(once('tpRim', () => { const t = new THREE.TorusGeometry(.262, .02, 8, 40); t.rotateX(Math.PI / 2); return t; }), m.rim, 0, .715));
    g.add(mesh(once('tpFoot', () => { const t = new THREE.TorusGeometry(.25, .018, 8, 40); t.rotateX(Math.PI / 2); return t; }), m.rim, 0, .025));
    g.add(mesh(once('tpLid', () => lathe([[.245, .72], [.235, .76], [.17, .82], [.07, .86], [.05, .875], [.035, .9]], 40)), m.enamel));
    g.add(mesh(once('tpKnob', () => { const s = ball(.062); s.scale(1, .9, 1); return s; }), m.rim, 0, .935));
    g.add(mesh(once('tpSpout', () => limb([[.34, .26, 0], [.5, .33, 0], [.565, .5, 0], [.62, .68, 0], [.7, .76, 0]], [.125, .1, .07, .055, .062], 26, 14, false)), m.enamel));
    g.add(mesh(once('tpLip', () => { const t = new THREE.TorusGeometry(.06, .014, 8, 20); t.rotateY(Math.PI / 2); t.rotateZ(.8); return t; }), m.rim, .7, .76));
    g.add(mesh(once('tpHand', () => limb([[-.33, .62, 0], [-.52, .68, 0], [-.63, .54, 0], [-.6, .34, 0], [-.46, .22, 0], [-.37, .24, 0]], [.032, .036, .038, .036, .03, .026], 34, 10)), m.rim));
    g.rotation.y = -.42; g.scale.setScalar(1.02);
  } else if (type === 'scissors') {
    const blade = once('scBlade', () => { const s = new THREE.Shape(); s.moveTo(-.035, 0); s.lineTo(.05, 0); s.lineTo(.062, .28); s.quadraticCurveTo(.05, .72, -.02, 1.02); s.lineTo(-.036, 1.0); s.closePath(); return extrude(s, .022, .008, 1); });
    const shank = once('scShank', () => limb([[.0, .03, 0], [.03, -.16, 0], [.1, -.3, 0]], [.045, .038, .045], 12, 10));
    const loop = once('scLoop', () => { const t = new THREE.TorusGeometry(.15, .046, 12, 32); t.scale(.82, 1.12, 1); return t; });
    for (const s of [-1, 1]) {
      const h = new THREE.Group();
      h.add(mesh(blade, m.steel)); h.add(mesh(shank, m.handle)); h.add(mesh(loop, m.handle, .17, -.44));
      h.scale.x = -s; h.position.set(0, .62, s * .02); h.rotation.z = s * .2; g.add(h);
    }
    g.add(mesh(once('scPin', () => { const c = new THREE.CylinderGeometry(.04, .04, .11, 18); c.rotateX(Math.PI / 2); return c; }), m.brass, 0, .66));
    g.rotation.y = .35; g.scale.setScalar(1.02);
  } else if (type === 'spoon') {
    g.add(mesh(once('spCup', () => lathe([[0, .03], [.17, .03], [.18, .0], [.19, .02], [.1, .1], [.08, .16], [.13, .22], [.2, .31], [.225, .42], [.215, .44], [.19, .42], [.17, .33], [0, .3]], 36)), m.china));
    g.add(mesh(once('spBand', () => { const t = new THREE.TorusGeometry(.212, .014, 8, 40); t.rotateX(Math.PI / 2); return t; }), m.chinaBlue, 0, .375));
    const st = new THREE.Group();
    st.add(mesh(once('spStem', () => { const l = limb([[0, .26, 0], [0, .6, .01], [0, .95, -.01], [0, 1.12, .0]], [.04, .026, .022, .04], 20, 10); l.scale(1, 1, .55); return l; }), m.steel));
    st.add(mesh(once('spBowl', () => {
      const P = [], I = [], R = 10, A = 34; for (const side of [0, 1]) for (let i = 0; i <= R; i++) for (let j = 0; j <= A; j++) { const r = i / R, a = j / A * 6.2832, y = Math.sin(a) * r, x = Math.cos(a) * r * (1 - .16 * y); P.push(x * .19, y * .28, -.1 * (1 - r * r) + (side ? -.014 : 0)); }
      for (let s = 0; s < 2; s++) for (let i = 0; i < R; i++) for (let j = 0; j < A; j++) { const o = s * (R + 1) * (A + 1), a = o + i * (A + 1) + j, b = a + A + 1; s ? I.push(a, a + 1, b, b, a + 1, b + 1) : I.push(a, b, a + 1, b, b + 1, a + 1); }
      const q = new THREE.BufferGeometry(); q.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); q.setIndex(I); q.computeVertexNormals(); return q;
    }), m.steel, 0, 1.36, .02));
    st.rotation.set(-.34, .22, .1); st.position.z = .1; g.add(st);
  } else if (type === 'whisk') {
    g.add(mesh(once('whFoot', () => lathe([[0, 0], [.17, 0], [.18, .03], [.12, .06], [.075, .1], [.07, .3], [.082, .45], [.07, .58], [.055, .62], [.05, .66]], 28)), m.wood));
    g.add(mesh(once('whCollar', () => lathe([[.058, .6], [.066, .62], [.066, .7], [.05, .74], [0, .75]], 24)), m.steel));
    const wire = once('whWire', () => limb([[0, .7, 0], [.09, .9, 0], [.235, 1.16, 0], [.25, 1.4, 0], [.13, 1.62, 0], [0, 1.67, 0], [-.13, 1.62, 0], [-.25, 1.4, 0], [-.235, 1.16, 0], [-.09, .9, 0], [0, .7, 0]], [.013, .013], 60, 6, false));
    for (let i = 0; i < 5; i++) { const w = mesh(wire, m.steel, 0, 0, 0, [0, i / 5 * Math.PI, 0]); const k = 1 - i * .035; w.scale.set(k, 1 - i * .012, k); g.add(w); }
  } else if (type === 'umbrella') {
    g.add(mesh(once('umLemon', () => lathe([[0, 0], [.3, 0], [.31, .03], [.29, .13], [.21, .23], [.1, .285], [.05, .3], [0, .31]], 36)), m.lemon));
    const u = new THREE.Group();
    u.add(mesh(once('umStick', () => new THREE.CylinderGeometry(.017, .017, 1.2, 8)), m.wood, 0, .8));
    u.add(mesh(once('umTop', () => {
      const n = 16, R = 6, P = [], U = [], I = []; for (let i = 0; i <= R; i++) for (let j = 0; j <= n * 2; j++) { const a = j / (n * 2) * 6.2832, r = i / R, rib = j % 2 ? .0 : .028; P.push(Math.cos(a) * r * .57, -.33 * Math.pow(r, 1.12) + rib * r, Math.sin(a) * r * .57); U.push(.5 + Math.cos(a) * r * .5, .5 + Math.sin(a) * r * .5); }
      for (let i = 0; i < R; i++) for (let j = 0; j < n * 2; j++) { const a = i * (n * 2 + 1) + j, b = a + n * 2 + 1; I.push(a, a + 1, b, b, a + 1, b + 1); }
      const q = new THREE.BufferGeometry(); q.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); q.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2)); q.setIndex(I); q.computeVertexNormals(); return q;
    }), m.paper, 0, 1.38));
    u.rotation.set(.1, 0, -.12); g.add(u);
  } else if (type === 'twigs') {
    g.add(mesh(once('twGlass', () => lathe([[0, .02], [.2, .02], [.23, .05], [.235, .34], [.2, .46], [.115, .58], [.1, .72], [.12, .745], [.12, .77], [.1, .775]], 36)), m.glass));
    g.add(mesh(once('twWater', () => lathe([[0, .03], [.2, .03], [.215, .06], [.215, .3], [0, .3]], 28)), m.water));
    const tw = [
      [[[.0, .06, 0], [.02, .5, .0], [.08, .85, .02], [.24, 1.2, .04], [.42, 1.62, .02]], [.022, .008]], [[[.13, .98, .03], [.27, 1.08, .06], [.44, 1.14, .1]], [.013, .005]], [[[.24, 1.2, .04], [.25, 1.38, .0], [.2, 1.6, -.03]], [.012, .005]],
      [[[.02, .08, .02], [-.02, .5, .02], [-.09, .84, .0], [-.22, 1.14, -.03], [-.44, 1.5, -.02]], [.022, .008]], [[[-.14, .95, -.02], [-.15, 1.2, .03], [-.1, 1.5, .05]], [.013, .005]], [[[-.22, 1.14, -.03], [-.38, 1.18, -.06], [-.5, 1.26, -.05]], [.011, .005]],
      [[[0, .06, -.03], [.0, .6, -.02], [.0, 1.1, -.06], [.03, 1.72, -.08]], [.02, .007]]
    ];
    g.add(mesh(once('twWood', () => join(tw.map(([p, r]) => ({ geo: limb(p, r, 16, 6) })))), m.twig));
    g.add(mesh(once('twBuds', () => { const b = []; for (const [p] of tw) for (const [k, s] of [[p.length - 1, .038], [p.length - 2, .026]]) b.push({ geo: ball(s, 10, 8), at: [p[k][0] + .02, p[k][1] + (k === p.length - 1 ? .01 : .04), p[k][2] + .02], scale: [1, 1.35, 1] }); return join(b); }), m.bud));
    g.scale.setScalar(1.04);
  } else if (type === 'candle') {
    g.add(mesh(once('caDish', () => lathe([[0, .03], [.2, .03], [.3, .05], [.36, .11], [.375, .115], [.37, .1], [.3, .02], [.2, 0], [0, 0]], 40)), m.enamelWhite));
    g.add(mesh(once('caRim', () => { const t = new THREE.TorusGeometry(.368, .014, 8, 44); t.rotateX(Math.PI / 2); return t; }), m.chinaBlue, 0, .11));
    g.add(mesh(once('caRing', () => { const t = new THREE.TorusGeometry(.1, .022, 8, 26); return t; }), m.chinaBlue, .45, .13));
    g.add(mesh(once('caSock', () => lathe([[.14, .03], [.13, .1], [.12, .17], [.135, .19], [.115, .19]], 28)), m.enamelWhite));
    g.add(mesh(once('caWax', () => { const w = lathe([[0, .05], [.095, .05], [.097, .62], [.09, .68], [.075, .705], [.05, .69], [0, .685]], 26); return w; }), m.wax));
    g.add(mesh(once('caDrip', () => join([[.4, .3, .5], [2.3, .42, .62], [4.2, .24, .4], [5.3, .36, .55]].map(([a, l, y]) => ({ geo: ball(.026, 10, 8), at: [Math.cos(a) * .092, y - l / 2 + .12, Math.sin(a) * .092], scale: [1, l * 5.6, 1] })))), m.wax));
    g.add(mesh(once('caWick', () => limb([[0, .68, 0], [.005, .74, 0], [.014, .775, .004]], [.008, .006], 6, 5)), m.rim));
    g.userData.flame = new V3(.012, .86, 0);
  }
  g.traverse(o => { o.matrixAutoUpdate = true; });
  return g;
}

// ---- critters -----------------------------------------------------------------------------------------------------

// Two joints per leg, three legs a side, stepping in the alternating tripod real insects use.
const legs = (color, z, reach, h, thick) => z.flatMap((zz, i) => [-1, 1].map(s => ({
  geo: limb([[s * .05, h * .8, zz], [s * reach * .62, h * 1.35, zz + (i - 1) * .07], [s * reach, 0, zz + (i - 1) * .16]], [thick, thick * .8, thick * .5], 8, 5), color, kind: 1, phase: (i + (s > 0 ? 1 : 0)) % 2 * Math.PI, span: reach, pale: .8 })));
const eyes = (x, y, z, r, look = [0, .25, 1]) => [-1, 1].flatMap(s => {
  const l = Math.hypot(...look), d = look.map(v => v / l * r * .62);
  return [{ geo: ball(r, 14, 10), color: '#fffaf0', at: [s * x, y, z], pale: 0, glow: .5 }, { geo: ball(r * .52, 10, 8), color: '#120a16', at: [s * x + d[0] - s * r * .12, y + d[1], z + d[2]], pale: 0 }];
});

export const CRITTER_GEO = {
  ant: () => join([
    { geo: ball(1), color: '#4b2433', at: [0, .15, -.23], scale: [.125, .115, .17] },
    { geo: ball(1), color: '#5a2c3c', at: [0, .14, -.02], scale: [.07, .07, .105] },
    { geo: ball(1), color: '#5a2c3c', at: [0, .165, .16], scale: [.112, .098, .108] },
    ...eyes(.062, .225, .2, .052),
    ...[-1, 1].map(s => ({ geo: limb([[s * .04, .23, .24], [s * .09, .33, .33], [s * .13, .3, .46]], [.011, .009, .012], 8, 5), color: '#4b2433', kind: 3, phase: s, along: v => (v.z - .24) * 3 })),
    ...legs('#3c1c29', [.05, -.02, -.09], .25, .13, .017)
  ]),
  beetle: () => join([
    { geo: new THREE.SphereGeometry(1, 28, 14, 0, 6.2832, 0, Math.PI * .56), color: '#1f7a62', at: [0, .08, -.05], scale: [.31, .29, .37], pale: .75, tint: (x, y, z, c) => Math.abs(x) < .014 ? col('#0c2c26') : (Math.hypot(Math.abs(x) - .15, z - .02) < .055 || Math.hypot(Math.abs(x) - .13, z + .19) < .045) ? col('#e9c04a') : c },
    { geo: ball(1), color: '#17342f', at: [0, .15, .28], scale: [.2, .13, .12] },
    { geo: ball(1), color: '#17342f', at: [0, .14, .38], scale: [.12, .09, .08] },
    ...eyes(.085, .235, .38, .058),
    ...[-1, 1].map(s => ({ geo: limb([[s * .05, .19, .44], [s * .13, .27, .52], [s * .2, .26, .56]], [.014, .011, .018], 8, 5), color: '#17342f', kind: 3, phase: s, along: v => (v.z - .44) * 5 })),
    ...legs('#12292a', [.18, .0, -.17], .4, .12, .026)
  ]),
  roach: () => join([
    { geo: ball(1), color: '#9a4f1e', at: [0, .11, -.1], scale: [.185, .085, .37], tint: (x, y, z, c) => Math.abs(x) < .01 || Math.abs(((z + .5) * 9) % 1) < .1 ? col('#6d3212') : c },
    { geo: ball(1), color: '#c8772f', at: [0, .13, .2], scale: [.175, .085, .13] },
    { geo: ball(1), color: '#8a4318', at: [0, .115, .32], scale: [.1, .07, .08] },
    ...eyes(.068, .18, .34, .05),
    ...[-1, 1].map(s => ({ geo: limb([[s * .04, .16, .38], [s * .16, .3, .55], [s * .34, .3, .66], [s * .5, .22, .62]], [.011, .008, .005], 14, 5), color: '#7a3b14', kind: 3, phase: s, along: v => (v.z - .38) * 3 })),
    ...legs('#7a3b14', [.14, -.02, -.18], .33, .12, .018)
  ]),
  moth: () => join([
    { geo: ball(1), color: '#a57a5a', at: [0, 0, -.1], scale: [.075, .075, .2] },
    { geo: ball(1), color: '#f1e2c6', at: [0, .01, .08], scale: [.1, .095, .11] },
    { geo: ball(1), color: '#c39a72', at: [0, .02, .2], scale: [.07, .065, .065] },
    ...eyes(.05, .055, .23, .045),
    ...[-1, 1].map(s => ({ geo: limb([[s * .02, .06, .25], [s * .08, .12, .34], [s * .16, .12, .38]], [.012, .009, .005], 8, 5), color: '#b99a6d', kind: 3, phase: s, along: v => (v.z - .25) * 4 })),
    ...[-1, 1].flatMap(s => {
      const w1 = new THREE.Shape(); w1.moveTo(.04, .12); w1.bezierCurveTo(.2, .34, .46, .36, .6, .26); w1.bezierCurveTo(.56, .1, .42, -.06, .06, -.02); w1.closePath();
      const w2 = new THREE.Shape(); w2.moveTo(.05, .0); w2.bezierCurveTo(.3, .0, .42, -.12, .4, -.26); w2.bezierCurveTo(.26, -.36, .12, -.28, .05, -.1); w2.closePath();
      const tint = (x, y, z, c) => { const a = Math.hypot(Math.abs(x) - .34, z - .16), b = Math.hypot(Math.abs(x) - .26, z + .17); return a < .05 || b < .04 ? col('#3c1c29') : a < .1 || b < .08 ? col('#f0a24a') : Math.abs(x) > .47 || Math.abs(x) < .11 ? col('#8d6248') : c; };
      const flat = q => { const e = new THREE.ShapeGeometry(q, 18); const t = tess(e, 2); t.rotateX(Math.PI / 2); t.scale(1, 1, -1); return t; };
      return [w1, w2].map((q, k) => ({ geo: twoSided(flat(q)), color: k ? '#d9b48c' : '#c99b72', scale: [s, 1, 1], at: [0, .02 - k * .012, 0], kind: 2, phase: 0, tint, pale: .8 }));
    })
  ]),
  firefly: () => join([
    { geo: ball(1), color: '#fff27a', at: [0, 0, -.18], scale: [.085, .08, .12], glow: 1, pale: .3 },
    { geo: ball(1), color: '#33202e', at: [0, .02, .0], scale: [.085, .075, .15] },
    { geo: ball(1), color: '#d9502f', at: [0, .03, .13], scale: [.09, .07, .07] },
    { geo: ball(1), color: '#33202e', at: [0, .03, .2], scale: [.065, .06, .055] },
    ...eyes(.045, .075, .22, .043),
    ...[-1, 1].map(s => ({ geo: limb([[s * .03, .07, .24], [s * .07, .14, .32], [s * .12, .13, .38]], [.009, .007, .009], 8, 5), color: '#33202e', kind: 3, phase: s, along: v => (v.z - .24) * 4 })),
    ...[-1, 1].map(s => { const w = new THREE.Shape(); w.moveTo(.03, .05); w.bezierCurveTo(.2, .14, .36, .06, .36, -.06); w.bezierCurveTo(.3, -.16, .12, -.12, .03, .0); w.closePath(); const g = tess(new THREE.ShapeGeometry(w, 12), 1); g.rotateX(Math.PI / 2); g.scale(1, 1, -1); return { geo: twoSided(g), color: '#cdd8d2', scale: [s, 1, 1], at: [0, .07, .02], kind: 2, pale: .2 }; })
  ]),
  mouse: () => rodent('#8d7f86', '#b9aeb2', 1, false),
  rat: () => rodent('#54424f', '#7d6875', 1, true)
};

function rodent(fur, belly, k, boss) {
  const pink = '#e39a9b', shade = (x, y, z, c) => y < .13 ? col(belly) : c;
  return join([
    { geo: ball(1, 26, 18), color: fur, at: [0, .27, -.12], scale: [.27, .25, .4], tint: shade },
    { geo: ball(1, 22, 16), color: fur, at: [0, .28, .28], scale: [.19, .18, .22], tint: shade },
    { geo: ball(1), color: belly, at: [0, .23, .46], scale: [.1, .085, .13] },
    { geo: ball(.036), color: pink, at: [0, .26, .585] },
    ...[-1, 1].flatMap(s => [
      { geo: ball(1), color: fur, at: [s * .17, .47, .2], scale: [boss && s > 0 ? .1 : .125, .125, .035], rot: [-.25, s * .35, 0] },
      { geo: ball(1), color: pink, at: [s * .175, .47, .222], scale: [boss && s > 0 ? .07 : .09, .09, .025], rot: [-.25, s * .35, 0] },
      ...[-.02, .04].map((o, i) => ({ geo: limb([[s * .06, .23, .5], [s * .2, .25 + o * 2, .55], [s * .32, .24 + o * 3.4, .52]], [.005, .003], 6, 4), color: '#f4ece4', kind: 3, phase: i, along: v => (Math.abs(v.x) - .06) * 2.2 }))
    ]),
    ...eyes(.092, .37, .4, .058, [0, .2, 1]),
    { geo: limb([[0, .16, -.46], [.05, .08, -.66], [-.06, .05, -.88], [.1, .05, -1.12]], [.034, .026, .018, .008], 26, 7), color: pink, kind: 3, phase: 0, along: v => (-v.z - .46) * 1.6 },
    ...[[-.17, .2], [.17, .2], [-.19, -.26], [.19, -.26]].map(([x, z], i) => ({ geo: ball(1), color: pink, at: [x, .035, z + .05], scale: [.055, .035, .085], kind: 1, phase: (i === 0 || i === 3) ? 0 : Math.PI, span: .17 })),
    ...(boss ? [ // a bottle cap for a crown, and front teeth
      { geo: lathe([[.135, 0], [.15, 0], [.158, .075], [.143, .075], [.135, 0]], 26), color: '#f2b92c', at: [0, .425, .19], rot: [-.16, 0, .1], pale: 0, glow: .12 },
      ...Array.from({ length: 7 }, (_, i) => { const a = i / 7 * 6.283 + .22, c = Math.cos(a), d = Math.sin(a); return [{ geo: limb([[c * .148, .06, d * .148], [c * .185, .13, d * .185], [c * .215, .2, d * .215]], [.05, .032, .006], 6, 6), color: '#f2b92c', at: [0, .425, .19], rot: [-.16, 0, .1], pale: 0, glow: .12 }, { geo: ball(.026, 8, 6), color: i % 2 ? '#d63a2c' : '#fff3d0', at: [c * .215, .425 + .2 + c * -.02 + d * .034, .19 + d * .215], pale: 0, glow: .2 }]; }).flat(),
      ...[-1, 1].map(s => ({ geo: new THREE.BoxGeometry(.028, .06, .014), color: '#fbf0c9', at: [s * .017, .165, .56], pale: 0 }))
    ] : [])
  ]);
}

function twoSided(g) { // flat wings need a back
  const n = g.toNonIndexed ? (g.index ? g.toNonIndexed() : g) : g, p = n.attributes.position.array, c = p.length, P = new Float32Array(c * 2), N = new Float32Array(c * 2);
  for (let i = 0; i < c; i += 9) for (let k = 0; k < 3; k++) for (let a = 0; a < 3; a++) { P[i + k * 3 + a] = p[i + k * 3 + a]; P[c + i + k * 3 + a] = p[i + (2 - k) * 3 + a]; }
  const f = (o) => { for (let i = 0; i < c; i += 9) { const a = new V3(P[o + i], P[o + i + 1], P[o + i + 2]), b = new V3(P[o + i + 3], P[o + i + 4], P[o + i + 5]), d = new V3(P[o + i + 6], P[o + i + 7], P[o + i + 8]); const q = b.sub(a).cross(d.sub(a)).normalize(); for (let k = 0; k < 3; k++) { N[o + i + k * 3] = q.x; N[o + i + k * 3 + 1] = q.y; N[o + i + k * 3 + 2] = q.z; } } };
  f(0); f(c);
  const o = new THREE.BufferGeometry(); o.setAttribute('position', new THREE.BufferAttribute(P, 3)); o.setAttribute('normal', new THREE.BufferAttribute(N, 3)); return o;
}
function tess(g, times) { // split triangles so painted spots have vertices to land on
  let p = (g.index ? g.toNonIndexed() : g).attributes.position.array;
  for (let t = 0; t < times; t++) { const o = []; for (let i = 0; i < p.length; i += 9) { const a = [p[i], p[i + 1], p[i + 2]], b = [p[i + 3], p[i + 4], p[i + 5]], c = [p[i + 6], p[i + 7], p[i + 8]], m = (u, v) => [(u[0] + v[0]) / 2, (u[1] + v[1]) / 2, (u[2] + v[2]) / 2], ab = m(a, b), bc = m(b, c), ca = m(c, a); for (const q of [a, ab, ca, ab, b, bc, ca, bc, c, ab, bc, ca]) o.push(...q); } p = o; }
  const n = new THREE.BufferGeometry(); n.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); return n;
}

// ---- dessert: always a plate and a set of loose pieces --------------------------------------------------------------

export function dessert(kind, count) {
  const m = materials(), plate = new THREE.Group(), pieces = [];
  let s = 5; const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
  const vc = (o = {}) => new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .75, ...o });
  const add = (g, mat, x, y, z, rot) => { const p = new THREE.Mesh(g, mat); p.position.set(x, y, z); if (rot) p.rotation.set(...rot); pieces.push(p); };
  const high = kind === 'cake' || kind === 'cupcakes' ? .2 : 0;
  plate.add(mesh(lathe([[0, .05], [.85, .05], [1.05, .08], [1.26, .15], [1.29, .155], [1.27, .135], [1.05, .055], [.8, .01], [0, .01]], 64), m.china, 0, high));
  for (const [q, w] of [[1.2, .017], [1.0, .009]]) { const t = new THREE.TorusGeometry(q, w, 6, 72); t.rotateX(Math.PI / 2); plate.add(mesh(t, m.chinaBlue, 0, high + (q > 1.1 ? .135 : .074))); }
  if (high) plate.add(mesh(lathe([[0, 0], [.5, 0], [.52, .02], [.2, .08], [.14, .16], [.22, .24], [0, .24]], 40), m.china));
  const y0 = high + .06;

  if (kind === 'cookies') {
    const mat = vc();
    const spots = [[-.38, 0, -.3], [.36, 0, -.34], [-.4, 0, .36], [.4, 0, .34], [0, .17, -.1], [-.32, .19, .1], [.34, .19, .06], [.02, .36, .22], [-.1, .38, -.18], [.04, .55, .02], [.78, .02, -.02], [-.8, .02, .04]];
    for (let i = 0; i < count; i++) {
      const parts = [{ geo: lathe([[0, 0], [.34, 0], [.4, .04], [.38, .1], [.28, .14], [0, .155]], 26), color: ['#c98645', '#d3934f', '#bf7a3b'][i % 3], tint: (x, y, z, c) => c.clone().multiplyScalar(.86 + .2 * Math.sin(x * 21 + z * 17 + i) * Math.sin(z * 26) + (y > .1 ? .08 : -.08)) }];
      for (let k = 0; k < 7; k++) { const a = r() * 6.28, q = .07 + r() * .24; parts.push({ geo: ball(.042, 8, 6), color: '#3d2016', at: [Math.cos(a) * q, .135 - q * .06, Math.sin(a) * q], scale: [1, .7, 1] }); }
      const [x, y, z] = spots[i]; add(join(parts), mat, x, y0 + y, z, [(r() - .5) * .22, r() * 6, (r() - .5) * .22]);
    }
  } else if (kind === 'donuts') {
    const mat = vc({ roughness: .35 });
    const glaze = ['#f08aa5', '#7a4128', '#f6e6c8', '#8ccbb4', '#f3b545'];
    const spots = [[-.42, 0, -.38], [.42, 0, -.38], [-.46, 0, .4], [.46, 0, .4], [0, .03, .02], [-.24, .27, -.02], [.26, .27, -.06], [.0, .27, .34], [.0, .5, .08], [.82, .02, .0], [-.84, .02, .02], [0, .02, -.8]];
    for (let i = 0; i < count; i++) {
      const c = glaze[i % 5], torus = (a, b) => { const t = new THREE.TorusGeometry(a, b, 14, 30); t.rotateX(Math.PI / 2); return t; };
      const parts = [{ geo: torus(.225, .135), color: '#d79a55' }, { geo: torus(.225, .142), color: c, at: [0, .022, 0], tint: (x, y, z, q) => y > -.01 + Math.sin(Math.atan2(z, x) * 7) * .02 ? q : col('#d79a55') }];
      for (let k = 0; k < 16; k++) { const a = r() * 6.28, q = .225 + (r() - .5) * .16; parts.push({ geo: new THREE.CapsuleGeometry(.0105, .032, 2, 5), color: ['#fff6e4', '#e4496b', '#2f7fb0', '#f2c230'][k % 4], at: [Math.cos(a) * q, .152 - Math.abs(q - .225) * .5, Math.sin(a) * q], rot: [Math.PI / 2, 0, r() * 6] }); }
      const [x, y, z] = spots[i]; add(join(parts), mat, x, y0 + .13 + y, z, [(r() - .5) * .16, r() * 6, (r() - .5) * .16]);
    }
  } else if (kind === 'cupcakes') {
    const mat = vc({ roughness: .5 }), ice = ['#f7d9e0', '#f3e6c9', '#c9e3d6', '#f2b8a0'];
    const ring = count - 3, spots = [];
    for (let i = 0; i < ring; i++) { const a = i / ring * 6.2832; spots.push([Math.cos(a) * .82, 0, Math.sin(a) * .82]); }
    spots.push([-.27, 0, -.16], [.27, 0, -.16], [0, 0, .3]);
    for (let i = 0; i < count; i++) {
      const cup = lathe([[0, 0], [.16, 0], [.225, .22], [0, .22]], 32);
      const parts = [{ geo: cup, color: ['#b8433b', '#2c6a86', '#d79a2f', '#4f7f55'][i % 4], tint: (x, y, z, c) => Math.sin(Math.atan2(z, x) * 16) > 0 ? c : col('#fbf1de') }];
      for (let k = 0; k < 4; k++) { const t = new THREE.TorusGeometry(.165 - k * .045, .062 - k * .008, 8, 22); t.rotateX(Math.PI / 2); parts.push({ geo: t, color: ice[i % 4], at: [0, .25 + k * .066, 0], rot: [.09, k * 2, .05] }); }
      parts.push({ geo: ball(.09), color: ice[i % 4], at: [0, .27, 0], scale: [1.8, 1.2, 1.8] }, { geo: ball(.055), color: '#c9283a', at: [.01, .52, 0] }, { geo: limb([[.01, .56, 0], [.03, .63, 0], [.08, .68, 0]], [.006, .006], 6, 4), color: '#5d7a33' });
      const [x, , z] = spots[i]; add(join(parts), mat, x, y0, z, [0, r() * 6, 0]);
    }
  } else { // pie and cake are cut into slices
    const cake = kind === 'cake', A = Math.PI * 2 / count, gap = .012, R = cake ? .92 : .98;
    const mat = vc({ roughness: cake ? .55 : .62 });
    const wedge = (r0, y0, y1, r1 = r0) => { // a slice of a drum: top, bottom, rind, two cut faces
      const n = 10, P = [], I = [], a0 = -A / 2 + gap, a1 = A / 2 - gap, ring = (y, q) => { const s = P.length / 3; for (let i = 0; i <= n; i++) { const a = a0 + (a1 - a0) * i / n; P.push(Math.sin(a) * q, y, Math.cos(a) * q); } return s; }, tri = (...t) => I.push(...t);
      let c = P.length / 3; P.push(0, y1, .02); let t = ring(y1, r1); for (let i = 0; i < n; i++) tri(c, t + i, t + i + 1);
      c = P.length / 3; P.push(0, y0, .02); t = ring(y0, r0); for (let i = 0; i < n; i++) tri(c, t + i + 1, t + i);
      const u = ring(y1, r1), d = ring(y0, r0); for (let i = 0; i < n; i++) tri(d + i, d + i + 1, u + i, u + i, d + i + 1, u + i + 1);
      for (const [a, f] of [[a0, 1], [a1, 0]]) { const s = P.length / 3; P.push(0, y0, .02, 0, y1, .02, Math.sin(a) * r1, y1, Math.cos(a) * r1, Math.sin(a) * r0, y0, Math.cos(a) * r0); f ? tri(s, s + 2, s + 1, s, s + 3, s + 2) : tri(s, s + 1, s + 2, s, s + 2, s + 3); }
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setIndex(I); const o = g.toNonIndexed(); o.computeVertexNormals(); return o;
    };
    for (let i = 0; i < count; i++) {
      const parts = [], a = A * i;
      if (cake) {
        parts.push({ geo: wedge(R, 0, .2), color: '#f1cf9a' }, { geo: wedge(R + .004, .2, .255), color: '#d5455d' }, { geo: wedge(R, .255, .46), color: '#f1cf9a' }, { geo: wedge(R + .035, .46, .54, R + .02), color: '#fbeee6' });
        const skin = new THREE.CylinderGeometry(R + .035, R + .035, .5, 10, 1, true, -A / 2 + gap, A - gap * 2); parts.push({ geo: skin, color: '#fbeee6', at: [0, .25, 0] });
        for (const q of [-.3, 0, .3]) parts.push({ geo: ball(.062, 12, 9), color: '#f3a9b6', at: [Math.sin(q * A) * (R - .02), .56, Math.cos(q * A) * (R - .02)], scale: [1, .8, 1] }, { geo: ball(.05, 10, 8), color: '#f3a9b6', at: [Math.sin(q * A) * (R + .05), .03, Math.cos(q * A) * (R + .05)] });
        parts.push({ geo: ball(.075), color: '#c9283a', at: [0, .6, R * .68] });
        parts.push({ geo: new THREE.CylinderGeometry(.021, .021, .3, 8), color: ['#5fa7c9', '#f2c230', '#e4496b', '#7fb77e'][i % 4], at: [0, .68, R * .4] }, { geo: ball(.022, 6, 5), color: '#3a2a26', at: [0, .84, R * .4], scale: [.4, 1, .4] });
      } else {
        parts.push({ geo: wedge(R, 0, .2, R + .06), color: '#d39a53' }, { geo: wedge(R - .02, .2, .27), color: '#8e1f33' });
        for (let k = 0; k < 6; k++) { const q = .25 + r() * .6, b = (r() - .5) * A * .7; parts.push({ geo: ball(.055, 10, 8), color: '#a8233a', at: [Math.sin(b) * q * R, .28, Math.cos(b) * q * R] }); }
        const strip = (g, p) => parts.push({ geo: g, color: '#e2ad63', at: p });
        for (const q of [.32, .6, .84]) { const t = new THREE.TorusGeometry(q * R, .034, 6, 8, A - gap * 3); t.rotateX(Math.PI / 2); t.rotateY(A / 2 - gap * 1.5 - Math.PI / 2); strip(t, [0, .305, 0]); }
        parts.push({ geo: limb([[0, .315, .08], [0, .325, .5], [0, .3, .95]], [.034, .036], 8, 6), color: '#e8b771' });
        for (const q of [-.36, -.12, .12, .36]) parts.push({ geo: ball(.085, 10, 8), color: '#dba158', at: [Math.sin(q * A) * (R + .04), .24, Math.cos(q * A) * (R + .04)], scale: [1, .75, 1] });
      }
      add(join(parts), mat, 0, y0, 0, [0, a, 0]);
    }
  }
  return { plate, pieces, slices: kind === 'pie' || kind === 'cake' };
}

// ---- the lamp and the paw ----------------------------------------------------------------------------------------------

export function bulb() {
  const m = materials(), g = new THREE.Group();
  const glass = new THREE.Mesh(lathe([[0, -.2], [.08, -.195], [.15, -.15], [.185, -.07], [.18, .01], [.14, .1], [.085, .18], [.07, .24]], 32), new THREE.MeshBasicMaterial({ color: '#ffe9b8', transparent: true, opacity: .92 }));
  g.add(glass);
  g.add(mesh(lathe([[.072, .2], [.09, .22], [.09, .27], [.082, .28], [.09, .3], [.082, .32], [.09, .34], [.082, .36], [.1, .38], [.1, .5], [.06, .56], [.03, .6], [0, .6]], 26), m.brass));
  g.userData.glass = glass;
  return g;
}

export function paw() {
  const g = new THREE.Group();
  const furry = new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: .95, sheen: 1, sheenRoughness: .5, sheenColor: col('#ffdcb0'), emissive: '#6b4a3a', emissiveIntensity: .32 });
  const ginger = '#d9812f', dark = '#a85518', white = '#f7efe2';
  const stripes = (x, y, z, c) => { const s = Math.sin(z * 5.2 + Math.sin(x * 3.1) * .9 + .6) + .25 * Math.sin(z * 13 + x * 7); return z > -.55 ? col(white) : s > .62 ? col(dark) : s > .45 ? col('#c06a22') : c; };
  g.add(new THREE.Mesh(join([
    { geo: limb([[0, 1.25, -9], [0, 1.1, -5], [0, .85, -2.4], [0, .66, -1], [0, .58, 0]], [.95, .9, .78, .66, .66], 70, 26), color: ginger, tint: stripes },
    { geo: ball(1, 30, 20), color: white, at: [0, .5, .15], scale: [.86, .5, .72] },
    ...[[-.57, .42, .6, .3], [-.2, .46, .82, .33], [.2, .46, .82, .33], [.57, .42, .6, .3]].map(([x, y, z, q]) => ({ geo: ball(1, 18, 14), color: white, at: [x, y, z], scale: [q, q * .95, q * 1.15] })),
    ...[[-.19, .1], [.19, .1]].map(([x]) => ({ geo: ball(1, 10, 8), color: '#e8dccb', at: [x * 2, .42, .98], scale: [.012, .16, .1] }))
  ]), furry));
  return g;
}

// The enamel sign on the title screen. The lamp really does slide its shine across it.
export function sign(tall, drawTeapot) {
  const W = tall ? 6.9 : 10.2, H = tall ? 6.2 : 4.7, k = 170, c = document.createElement('canvas'); c.width = W * k; c.height = H * k; const x = c.getContext('2d'), w = c.width, h = c.height;
  const rr = (m, r) => { x.beginPath(); x.roundRect(m, m, w - m * 2, h - m * 2, r); };
  x.fillStyle = '#21439a'; x.fillRect(0, 0, w, h); x.fillStyle = '#f7f0e1'; rr(k * .17, k * .36); x.fill(); x.strokeStyle = '#21439a'; x.lineWidth = k * .045; rr(k * .3, k * .27); x.stroke();
  x.fillStyle = '#21439a'; x.textAlign = 'center'; x.textBaseline = 'alphabetic'; const f = q => { x.font = `400 ${q * k}px Sign, "Playfair Display", Georgia, serif`; };
  const line = (t, cx, y, q, max) => { f(q); const m = x.measureText(t).width; if (m > max * k) f(q * max * k / m); x.fillText(t, cx * k, y * k); };
  if (tall) { drawTeapot(x, W / 2 * k, 2.42 * k, 1.9 * k); line('Beware', W / 2, 3.62, 1.22, 5.7); line('of the', W / 2, 4.34, .62, 3); line('Teapot', W / 2, 5.52, 1.26, 5.7); }
  else { drawTeapot(x, 2.45 * k, 3.7 * k, 2.95 * k); line('Beware', 6.75, 1.72, 1.32, 5.7); line('of the', 6.75, 2.52, .7, 3); line('Teapot', 6.75, 3.86, 1.42, 5.7); }
  // years of knocks: screws, chips and rust
  let s = 3; const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
  const chip = (cx, cy, q) => { for (const [m, col] of [[1.3, '#8a4a25'], [1, '#3b2320'], [.55, '#5d3a2c']]) { x.fillStyle = col; x.beginPath(); for (let i = 0; i < 9; i++) { const a = i / 9 * 6.283, d = q * m * k * (.7 + r() * .5); x.lineTo(cx * k + Math.cos(a) * d, cy * k + Math.sin(a) * d); } x.fill(); } };
  chip(.1, .16, .17); chip(W - .3, H - .05, .16); chip(W * .7, .02, .1); chip(.04, H * .62, .1); chip(W - .02, H * .3, .08); chip(W * .3, H - .03, .07);
  for (const [cx, cy] of [[.48, H / 2], [W - .48, H / 2]]) { x.fillStyle = '#7a4a2a66'; x.beginPath(); x.ellipse(cx * k, (cy + .16) * k, .11 * k, .3 * k, 0, 0, 7); x.fill(); x.fillStyle = '#6d737c'; x.beginPath(); x.arc(cx * k, cy * k, .115 * k, 0, 7); x.fill(); x.fillStyle = '#b9bfc6'; x.beginPath(); x.arc((cx - .015) * k, (cy - .015) * k, .092 * k, 0, 7); x.fill(); x.strokeStyle = '#3c4048'; x.lineWidth = .03 * k; x.beginPath(); x.moveTo((cx - .07) * k, (cy + .04) * k); x.lineTo((cx + .07) * k, (cy - .04) * k); x.stroke(); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  const q = new THREE.Shape(), a = W / 2, b = H / 2, R = .42; q.moveTo(-a + R, -b); q.lineTo(a - R, -b); q.quadraticCurveTo(a, -b, a, -b + R); q.lineTo(a, b - R); q.quadraticCurveTo(a, b, a - R, b); q.lineTo(-a + R, b); q.quadraticCurveTo(-a, b, -a, b - R); q.lineTo(-a, -b + R); q.quadraticCurveTo(-a, -b, -a + R, -b);
  const g = new THREE.ExtrudeGeometry(q, { depth: .05, bevelEnabled: true, bevelSize: .05, bevelThickness: .05, bevelSegments: 4, curveSegments: 12 }); const uv = g.attributes.uv, p = g.attributes.position; for (let i = 0; i < p.count; i++) uv.setXY(i, p.getX(i) / W + .5, p.getY(i) / H + .5); g.rotateX(-Math.PI / 2);
  const m = new THREE.Mesh(g, new THREE.MeshPhysicalMaterial({ map: t, emissiveMap: t, emissive: '#ffe6c8', emissiveIntensity: .13, roughness: .42, clearcoat: 1, clearcoatRoughness: .1 })); m.userData = { W, H }; return m;
}
