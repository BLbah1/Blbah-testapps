// The first screen: the name of the game as a place to run around in. Your own pointer scares him too.

import { THREE } from './stage.js';
import { W, H } from './data.js';
import { GLYPHS, KERN } from './letters.js';
import { Kit, slab, plane, paint } from './kit.js';

const TOP = .8;
function outline(d) { const p = new THREE.ShapePath(); for (const m of d.matchAll(/([MLQCZ])([^MLQCZ]*)/g)) { const v = m[2].trim().split(/\s+/).map(Number); if (m[1] === 'M') p.moveTo(v[0], v[1]); else if (m[1] === 'L') p.lineTo(v[0], v[1]); else if (m[1] === 'Q') p.quadraticCurveTo(...v); else if (m[1] === 'C') p.bezierCurveTo(...v); } return p.toShapes(false); }
const measure = s => { let x = 0; for (let i = 0; i < s.length; i++) { x += GLYPHS[s[i]][0] + (KERN[s[i] + s[i + 1]] || 0); } return x; };

// where each letter goes, and the block it makes on the page
export function layout(stage, free) {
  const tall = stage.portrait, star = free ? '' : '*', rows = tall ? ['Cancel', 'Any', 'time' + star] : ['Cancel', 'Anytime' + star], full = tall ? H - 1.1 : W - 2.6, size = Math.min(full / Math.max(...rows.map(measure)), tall ? 3.3 : 4.05), lead = size * (tall ? .93 : .95), out = [], x0 = -(tall ? H : W) / 2 + (tall ? .55 : 1.35), z0 = tall ? -W / 2 + (W - 1.2 - lead * 2 - size) / 2 + size * .3 : -H / 2 + 1.55 + size * .72;
  rows.forEach((row, j) => { let x = x0; for (let i = 0; i < row.length; i++) { const c = row[i], [w, d] = GLYPHS[c], pts = [...d.matchAll(/(-?[\d.]+) (-?[\d.]+)/g)].map(m => [+m[1], +m[2]]), a = Math.min(...pts.map(p => p[0])), b = Math.max(...pts.map(p => p[0])), lo = Math.min(...pts.map(p => p[1])), hi = Math.max(...pts.map(p => p[1])); out.push({ c, x, z: z0 + j * lead, size, box: { x: x + a * size, z: z0 + j * lead - hi * size, w: (b - a) * size, d: (hi - lo) * size } }); x += (w + (KERN[c + row[i + 1]] || 0)) * size; } });
  const walls = out.map((q, i) => { const b = q.box; return tall ? [b.z + W / 2, b.x + H / 2, b.d, b.w, String(i)] : [b.x + W / 2, b.z + H / 2, b.w, b.d, String(i)]; }); const last = out[out.length - 1], bottom = z0 + (rows.length - 1) * lead + size * .3; return { letters: out, walls, size, open: { x: x0 + measure(rows[0]) * size, z: z0, bottom } };
}

export function titleDef(stage, plan) {
  const tall = stage.portrait, spot = (X, Z) => tall ? [Z + W / 2, X + H / 2] : [X + W / 2, Z + H / 2], g = tall ? [[0, 3, 1, 0], [0, 9, 1, 0], [20, 6, -1, 0]] : [[0, 11, 1, 0], [20, 3, -1, 0], [20, 10.8, -1, 0], [10, 0, 0, 1]]; return { money: 0, lives: 1e9, start: tall ? spot(1.8, plan.open.z + plan.size * .55) : spot(plan.open.x + 2.2, plan.open.z - plan.size * .2), gates: g, walls: plan.walls, waves: [{ grit: 1e6, groups: [] }], months: [''] };
}

export function titleBuilder(plan) {
  return (stage, look) => {
    const g = new THREE.Group(), out = { group: g, ticks: [], walls: [] }, kit = new Kit(); let star = null;
    for (const q of plan.letters) { const shapes = outline(GLYPHS[q.c][1]); if (q.c === '*') { star = new THREE.Group(); const k = new Kit(), b = q.box; for (const s of shapes) { const geo = new THREE.ExtrudeGeometry(s, { depth: .22, bevelEnabled: true, bevelThickness: .012, bevelSize: .012, bevelOffset: -.012, bevelSegments: 2, curveSegments: 8 }); geo.scale(q.size, q.size, q.size); geo.translate(q.x - (b.x + b.w / 2), -(q.z - (b.z + b.d / 2)), 0); k.add(geo, '#ff3b26', { rx: -Math.PI / 2 }); } star.add(k.build(look)); star.position.set(b.x + b.w / 2, 0, b.z + b.d / 2); g.add(star); continue; } for (const s of shapes) { const geo = new THREE.ExtrudeGeometry(s, { depth: TOP / q.size, bevelEnabled: true, bevelThickness: .012, bevelSize: .012, bevelOffset: -.012, bevelSegments: 2, curveSegments: 9 }); geo.scale(q.size, q.size, q.size); kit.add(geo, '#ffffff', { rx: -Math.PI / 2, x: q.x, z: q.z }); } }
    g.add(kit.build(look)); const floor = new THREE.Mesh(new THREE.PlaneGeometry(150, 150), new THREE.MeshLambertMaterial({ color: '#0000d6' })); floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; g.add(floor); out.floor = stage.floorMesh = floor;
    out.star = star; out.tick = (dt, t) => { if (star) { star.rotation.y = Math.sin(t * .9) * .35; star.position.y = .02 + Math.abs(Math.sin(t * 1.7)) * .16; } }; out.dispose = () => {}; return out;
  };
}
