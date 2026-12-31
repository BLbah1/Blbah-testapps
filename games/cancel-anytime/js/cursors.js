// The visitors, drawn as mouse cursors. One shared mesh per kind, so a crowd costs almost nothing.

import { THREE } from './stage.js';
import { Kit, slab, polyShape, rectShape, circleShape, ball, can, box, ring, paint, rr, word } from './kit.js';

// ---- outlines ----
const ARROW = [[0, 0], [0, -17.2], [4.05, -13.4], [6.7, -19.6], [9.5, -18.4], [6.9, -12.3], [12.6, -12.3]].map(([x, y]) => [(x - 5) / 19.6, (y + 9.8) / 19.6]);
const grow = (p, d) => { // push an outline outwards by d
  const n = p.length, out = []; for (let i = 0; i < n; i++) { const a = p[(i + n - 1) % n], b = p[i], c = p[(i + 1) % n]; const l1 = Math.hypot(b[0] - a[0], b[1] - a[1]), l2 = Math.hypot(c[0] - b[0], c[1] - b[1]), n1 = [-(b[1] - a[1]) / l1, (b[0] - a[0]) / l1], n2 = [-(c[1] - b[1]) / l2, (c[0] - b[0]) / l2]; let mx = n1[0] + n2[0], my = n1[1] + n2[1]; const l = Math.hypot(mx, my) || 1; mx /= l; my /= l; const k = Math.min(2.2, 1 / Math.max(.2, mx * n1[0] + my * n1[1])); out.push([b[0] - mx * d * k, b[1] - my * d * k]); } return out;
};
const soft = (p, r) => { // round the corners a little
  const s = new THREE.Shape(), n = p.length; for (let i = 0; i < n; i++) { const a = p[(i + n - 1) % n], b = p[i], c = p[(i + 1) % n], la = Math.hypot(a[0] - b[0], a[1] - b[1]), lc = Math.hypot(c[0] - b[0], c[1] - b[1]), q = Math.min(r, la * .45, lc * .45); const s0 = [b[0] + (a[0] - b[0]) * q / la, b[1] + (a[1] - b[1]) * q / la], s1 = [b[0] + (c[0] - b[0]) * q / lc, b[1] + (c[1] - b[1]) * q / lc]; if (i === 0) s.moveTo(...s0); else s.lineTo(...s0); s.quadraticCurveTo(b[0], b[1], ...s1); } s.closePath(); return s;
};
const PIXELS = { // # is the outline, o is the inside
  arrow: ['#', '##', '#o#', '#oo#', '#ooo#', '#oooo#', '#ooooo#', '#oooooo#', '#ooooooo#', '#oooooooo#', '#ooooo#####', '#oo#oo#', '#o# #oo#', '##  #oo#', '#    #oo#', '     #oo#', '      ##'],
  hand: ['     ##', '    #oo#', '    #oo#', '    #oo#', '    #oo###', '    #oo#oo###', ' ## #oo#oo#oo##', '#oo##oo#oo#oo#o#', '#ooo#oooooooooo#', ' #oo#oooooooooo#', '  #ooooooooooo#', '  #ooooooooooo#', '   #ooooooooo#', '    #oooooooo#', '    ##########'],
  glass: ['###########', ' #ooooooo#', ' #ooooooo#', ' #o#o#o#o#', '  #o#o#o#', '   #o#o#', '    #o#', '    #o#', '   #ooo#', '  #oo#oo#', ' #oo#o#oo#', ' #o#o#o#o#', ' ##o#o#o##', '###########']
};
function pixels(rows, fill, line, thick, size) { // little cubes, glued in strips
  const list = [], n = rows.length, w = Math.max(...rows.map(r => r.length)), u = size / n; rows.forEach((row, j) => { let i = 0; while (i < row.length) { const c = row[i]; let k = i; while (k < row.length && row[k] === c) k++; if (c !== ' ') { const g = new THREE.BoxGeometry((k - i) * u, u, c === '#' ? thick : thick * .82); g.translate(((i + k) / 2 - w / 2) * u, ((n - 1) / 2 - j) * u, 0); list.push([g.toNonIndexed(), new THREE.Color(c === '#' ? line : fill), c === '#' ? 0 : 1]); } i = k; } }); return list;
}
const fuse = list => { // like Kit.merge, but remembers which parts are the inside of the cursor
  const g = new Kit().merge(list.map(([a, c]) => [a.clone(), c])); const f = new Float32Array(g.attributes.position.count); let i = 0; for (const [a, , k] of list) { f.fill(k, i, i += a.attributes.position.count); a.dispose(); } g.setAttribute('inside', new THREE.BufferAttribute(f, 1)); return g;
};
const col = c => new THREE.Color(c), flat = (g, c, k = 0) => [(g.index ? g.toNonIndexed() : g), col(c), k];
function layered(shape, big, fill, line, t = .13) { const a = slab(big, t, .025, 1, 5), b = slab(shape, t * .55, .02, 1, 5); b.translate(0, 0, t * .5); return [flat(a, line), flat(b, fill, 1)]; }
const plate = (pts, fill, line, d = .07, t = .13, r = .035) => layered(soft(pts, r), soft(grow(pts, d), r * 1.6), fill, line, t);

function handShape(grab) { // a pointing hand, or a fist
  const s = new THREE.Shape(); if (!grab) { s.moveTo(-.13, .46); s.absarc(-.055, .43, .085, Math.PI, 0, true); s.lineTo(.03, .1); s.quadraticCurveTo(.03, .16, .1, .16); s.quadraticCurveTo(.17, .16, .17, .08); s.quadraticCurveTo(.18, .13, .24, .12); s.quadraticCurveTo(.31, .11, .31, .03); s.quadraticCurveTo(.33, .07, .38, .05); s.quadraticCurveTo(.44, .02, .43, -.06); s.lineTo(.42, -.22); s.quadraticCurveTo(.4, -.36, .3, -.46); s.lineTo(-.12, -.46); s.quadraticCurveTo(-.26, -.32, -.38, -.13); s.quadraticCurveTo(-.44, -.03, -.36, .02); s.quadraticCurveTo(-.28, .05, -.2, -.05); s.lineTo(-.14, -.12); s.closePath(); }
  else { s.moveTo(-.3, .1); s.quadraticCurveTo(-.3, .24, -.18, .23); s.quadraticCurveTo(-.12, .31, -.02, .28); s.quadraticCurveTo(.05, .34, .14, .27); s.quadraticCurveTo(.25, .29, .28, .19); s.quadraticCurveTo(.4, .19, .39, .06); s.lineTo(.38, -.12); s.quadraticCurveTo(.37, -.28, .27, -.38); s.lineTo(-.14, -.38); s.quadraticCurveTo(-.3, -.26, -.38, -.1); s.quadraticCurveTo(-.42, .02, -.3, .1); s.closePath(); } return s;
}
const scaled = (shape, k, dx = 0, dy = 0) => polyShape(shape.getPoints(8).map(p => [p.x * k + dx, p.y * k + dy]));

// every kind returns a list of [geometry, colour, inside?]
const MAKE = {
  arrow(l) { const c = l.cursor; return c.pixel ? pixels(PIXELS.arrow, c.fill, c.line, .15, 1) : plate(ARROW, c.fill, c.line); },
  lag(l) { const c = l.cursor; const a = c.pixel ? pixels(PIXELS.glass, c.fill, c.line, .16, .95) : (() => { const s = [[-.3, .46], [.3, .46], [.3, .36], [.06, 0], [.3, -.36], [.3, -.46], [-.3, -.46], [-.3, -.36], [-.06, 0], [-.3, .36]]; return plate(s, c.fill, c.line, .07, .14, .04); })(); return a; },
  hand(l) { const c = l.cursor; if (c.pixel) return pixels(PIXELS.hand, c.fill, c.line, .16, .98); const s = handShape(false), out = layered(s, scaled(s, 1.17, .003, .004), c.fill, c.line); for (const [x, y] of [[.1, -.02], [.24, -.05]]) { const k = box(.03, .17, .03, .01); k.translate(x, y, .115); out.push(flat(k, c.line)); } return out; },
  grab(l) { const c = l.cursor, s = handShape(true), out = layered(s, scaled(s, 1.19), c.fill, c.line, .2); for (const x of [-.1, .05, .19]) { const k = box(.032, .2, .03, .01); k.translate(x, .12, .165); out.push(flat(k, c.line)); } const cuff = box(.5, .16, .24, .05); cuff.translate(.07, -.47, 0); out.push(flat(cuff, '#e5352b')); return out; },
  big(l) { // an extra large cursor with reading glasses on a chain
    const c = l.cursor, out = plate(ARROW, c.fill, c.line, .045, .12, .03); for (const x of [-.155, .115]) { const r = ring(.1, .017, 8, 22); r.translate(x + .02, -.07, .16); out.push(flat(r, '#c4457b')); const g = new THREE.CircleGeometry(.09, 18); g.translate(x + .02, -.07, .155); out.push(flat(g, '#dff1ff')); } const b = box(.07, .02, .02, .005); b.translate(.0, -.06, .17); out.push(flat(b, '#c4457b')); for (let i = 0; i < 7; i++) { const q = ball(.017, 8, 6); q.translate(-.23 - Math.sin(i / 6 * Math.PI) * .05, -.1 - i * .055, .13); out.push(flat(q, '#f3c14b')); } return out;
  },
  block(l) { const c = l.cursor, out = plate(ARROW, c.fill, c.line); return out; },
  bot(l) { const out = plate(ARROW, '#aeb8c4', '#39424e', .06, .16, .03); const eye = box(.3, .1, .05, .04); eye.translate(-.05, -.02, .14); out.push(flat(eye, '#131820')); for (const x of [-.12, .02]) { const e = ball(.034, 8, 6); e.translate(x, -.02, .17); out.push(flat(e, '#4dffb8')); } const a = can(.016, .016, .22, 6); a.translate(-.25, .58, 0); out.push(flat(a, '#39424e')); const k = ball(.05, 10, 8); k.translate(-.25, .7, 0); out.push(flat(k, '#ff4b3e')); return out; },
  mom(l) { // a flowery phone case, but it is a cursor
    const out = plate(ARROW, '#ff9dbd', '#ffffff', .05, .13, .04); const spots = [[-.17, .2], [-.13, -.02], [.05, -.03], [-.18, -.22], [.03, -.2], [.1, -.36], [.2, -.11]]; spots.forEach(([x, y], i) => { const petal = ['#ffffff', '#ffe25e', '#8fd18a'][i % 3]; for (let k = 0; k < 5; k++) { const a = k * Math.PI * 2 / 5, p = new THREE.CircleGeometry(.026, 8); p.translate(x + Math.cos(a) * .03, y + Math.sin(a) * .03, .112); out.push(flat(p, petal)); } const m = new THREE.CircleGeometry(.018, 8); m.translate(x, y, .115); out.push(flat(m, '#f0843c')); }); const heart = new THREE.Shape(); heart.moveTo(0, -.1); heart.bezierCurveTo(-.2, .04, -.1, .17, 0, .07); heart.bezierCurveTo(.1, .17, .2, .04, 0, -.1); const h = slab(heart, .06, .015); h.translate(.32, .3, .03); out.push(flat(h, '#e5243f')); return out;
  },
  law(l) { // a cursor in a suit
    const out = plate(ARROW, '#28324d', '#f2ede0', .035, .14, .025); const tie = slab(polyShape([[-.03, .02], [.05, .02], [.03, -.06], [.075, -.3], [.01, -.38], [-.055, -.3], [-.01, -.06]]), .05, .01); tie.translate(-.08, .02, .12); out.push(flat(tie, '#c9281f')); for (const [a, b, c, d, e, f] of [[-.25, .16, -.07, .06, -.16, -.04], [.09, .1, -.07, .06, .02, -.04]]) { const w = slab(polyShape([[a, b], [c, d], [e, f]]), .04, .008); w.translate(0, 0, .11); out.push(flat(w, '#ffffff')); } return out;
  }
};

const LIFE = `
attribute float inside; attribute vec4 state; varying float vIn; varying vec4 vState; varying float vUp;`;
export class Crowd {
  constructor(look, max = 170) {
    this.look = look; this.group = new THREE.Group(); this.mesh = {}; this.max = max; const mat = this.material(look);
    for (const k of Object.keys(MAKE)) { const g = fuse(MAKE[k](look)), n = k === 'law' || k === 'mom' ? 2 : k === 'big' ? 40 : max, m = new THREE.InstancedMesh(g, mat, n), s = new THREE.InstancedBufferAttribute(new Float32Array(n * 4), 4); s.setUsage(THREE.DynamicDrawUsage); g.setAttribute('state', s); m.instanceMatrix.setUsage(THREE.DynamicDrawUsage); m.castShadow = true; m.frustumCulled = false; m.count = 0; m.state = s; this.mesh[k] = m; this.group.add(m); }
    // the ad blocker's shield is separate, so it can break
    const kit = new Kit(), sh = new THREE.Shape(); sh.moveTo(0, .3); sh.quadraticCurveTo(.13, .25, .25, .23); sh.lineTo(.24, .02); sh.quadraticCurveTo(.2, -.19, 0, -.3); sh.quadraticCurveTo(-.2, -.19, -.24, .02); sh.lineTo(-.25, .23); sh.quadraticCurveTo(-.13, .25, 0, .3); kit.add(slab(sh, .1, .03, 2, 6), '#e5352b'); kit.add(slab(scaled(sh, .8), .05, .015, 1, 6), '#ffffff', { z: .045 }); const hand = slab(rectShape(.34, .075, .03), .05, .012); kit.add(hand, '#e5352b', { z: .075, rz: -.7 }); const g = kit.geometry(); const n = 80; this.shield = new THREE.InstancedMesh(g, look.finish('gloss'), n); this.shield.castShadow = true; this.shield.frustumCulled = false; this.shield.count = 0; this.group.add(this.shield);
    this.tags = new Tags(look); this.group.add(this.tags.mesh); this.o = new THREE.Object3D(); this.m = new THREE.Matrix4();
  }
  material(look) {
    const m = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: look.cursor.rough ?? .45, metalness: 0, envMapIntensity: .7 }), hot = new THREE.Color(look.cursor.heat || '#ff2413'), top = new THREE.Color(look.cursor.heat2 || '#ff8a1c');
    m.onBeforeCompile = s => { // patience runs out from the bottom up: the red is how fed up they are
      s.uniforms.hotA = { value: hot }; s.uniforms.hotB = { value: top }; s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>' + LIFE).replace('#include <begin_vertex>', '#include <begin_vertex>\nvIn = inside; vState = state; vUp = position.y;');
      s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform vec3 hotA, hotB; varying float vIn; varying vec4 vState; varying float vUp;').replace('#include <color_fragment>', `#include <color_fragment>
        float line = -.56 + vState.x * 1.12; float fill = (1. - smoothstep(line - .012, line + .012, vUp)) * step(.001, vState.x);
        diffuseColor.rgb = mix(diffuseColor.rgb, mix(hotA, hotB, smoothstep(line - .22, line, vUp)), fill * vIn);
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.55, .85, 1.), vState.y * mix(.55, .85, vIn));
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(1.), vState.z);`).replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance += mix(vec3(0.), hotA * .35, fill * vIn) + vec3(.9) * vState.z;');
    }; return m;
  }
  begin() { for (const m of Object.values(this.mesh)) m.count = 0; this.shield.count = 0; this.tags.begin(); }
  // put one cursor down for this frame
  add(kind, x, y, z, s, lean, roll, turn, heat, ice, flash) { const m = this.mesh[kind]; if (!m || m.count >= m.instanceMatrix.count) return; const o = this.o, i = m.count++; o.position.set(x, y, z); o.rotation.set(lean, turn, roll, 'YXZ'); o.scale.setScalar(s); o.updateMatrix(); m.setMatrixAt(i, o.matrix); m.state.setXYZW(i, heat, ice, flash, 0); return o; }
  addShield(x, y, z, s, lean, spin) { const m = this.shield; if (m.count >= m.instanceMatrix.count) return; const o = this.o; o.position.set(x, y, z); o.rotation.set(lean, spin, 0, 'YXZ'); o.scale.setScalar(s); o.updateMatrix(); m.setMatrixAt(m.count++, o.matrix); }
  end() { for (const m of Object.values(this.mesh)) { m.visible = m.count > 0; m.instanceMatrix.needsUpdate = m.state.needsUpdate = true; } this.shield.visible = this.shield.count > 0; this.shield.instanceMatrix.needsUpdate = true; this.tags.end(); }
}

// ---- name tags ----
const ROWS = 32, COLS = 2, TW = 256, TH = 48;
class Tags {
  constructor(look) {
    this.look = look; this.n = ROWS * COLS; this.slots = new Map(); this.freeList = [...Array(this.n).keys()]; this.tex = paint(TW * COLS, TH * ROWS, () => {}, { aniso: 4 }); this.width = new Float32Array(this.n);
    const g = new THREE.PlaneGeometry(1, 1); g.translate(.5, -.5, 0); const uv = new THREE.InstancedBufferAttribute(new Float32Array(this.n * 4), 4); uv.setUsage(THREE.DynamicDrawUsage); g.setAttribute('cell', uv); this.cell = uv;
    const m = new THREE.MeshBasicMaterial({ map: this.tex, transparent: true, depthWrite: false, toneMapped: false }); m.onBeforeCompile = s => { s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec4 cell;').replace('#include <uv_vertex>', '#include <uv_vertex>\nvMapUv = cell.xy + uv * cell.zw;'); };
    this.mesh = new THREE.InstancedMesh(g, m, this.n); this.mesh.frustumCulled = false; this.mesh.renderOrder = 5; this.mesh.count = 0; this.o = new THREE.Object3D();
  }
  claim(id, name, i) { const slot = this.freeList.pop(); if (slot === undefined) return -1; this.slots.set(id, slot); const x = this.tex.ctx, a = (slot % COLS) * TW, b = Math.floor(slot / COLS) * TH, l = this.look; x.clearRect(a, b, TW, TH); x.save(); x.beginPath(); x.rect(a, b, TW, TH); x.clip(); const px = 30; x.font = `${l.year === 1998 ? '' : '700 '}${px}px ${l.ui}`; const w = Math.min(TW - 28, x.measureText(name).width), full = w + 26; if (l.year === 1998) { x.fillStyle = '#000'; x.fillRect(a, b + 2, full, TH - 6); x.fillStyle = '#ffffcf'; x.fillRect(a + 3, b + 5, full - 6, TH - 12); word(x, name, a + 13, b + 34, x.font, '#000', { max: w }); } else { x.fillStyle = l.tagColors[i % l.tagColors.length]; rr(x, a, b + 2, full, TH - 6, l.tagRound ?? 10).fill(); word(x, name, a + 13, b + 34, x.font, l.tagInk || '#fff', { max: w }); } x.restore(); this.width[slot] = full; this.tex.needsUpdate = true; return slot; }
  drop(id) { const s = this.slots.get(id); if (s !== undefined) { this.slots.delete(id); this.freeList.push(s); } }
  begin() { this.k = 0; }
  add(slot, x, y, z, s, lean) { const o = this.o, w = this.width[slot], i = this.k++; o.position.set(x, y, z); o.rotation.set(lean, 0, 0); o.scale.set(s * w / TH, s, 1); o.updateMatrix(); this.mesh.setMatrixAt(i, o.matrix); this.cell.setXYZW(i, (slot % COLS) / COLS, 1 - (Math.floor(slot / COLS) + 1) / ROWS, w / TW / COLS, 1 / ROWS); }
  end() { this.mesh.count = this.k; this.mesh.visible = this.k > 0; this.mesh.instanceMatrix.needsUpdate = this.cell.needsUpdate = true; }
}
