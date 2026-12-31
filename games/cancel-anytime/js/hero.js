// The Cancel button. He has legs, and his eyes live in the a and the e of his own name.

import { THREE } from './stage.js';
import { Kit, box, pill, paint, rr, ease, slab, rectShape, bake } from './kit.js';

// Draw the word Cancel with two of its letters looking at you.
//   s: { lx, ly: where he looks, -1 to 1; lid: 0 open, 1 shut; wide: 0 calm, 1 scared; tilt: worried brows; ink, face }
export function drawName(x, cx, base, px, st, s) {
  const f = `${st.font || ''}${px}px ${st.family}`; x.font = f; x.textBaseline = 'alphabetic'; x.textAlign = 'left'; const xh = px * (st.xh || .48), R = xh * (st.eye || .74), stem = px * (st.stem || .13), gap = px * (st.gap ?? .035), track = st.track || 0;
  const wide = c => x.measureText(c).width + track * px, eyeW = R * 2 + stem * .8, eW = R * 2; const w = [wide('C'), eyeW + gap * 2, wide('n'), wide('c'), eW + gap * 2, wide('l')], total = w.reduce((a, b) => a + b, 0) - track * px; let q = cx - total / 2; const at = w.map(v => { const p = q; q += v; return p; });
  x.fillStyle = s.ink; x.fillText('C', at[0], base); x.fillText('n', at[2], base); x.fillText('c', at[3], base); x.fillText('l', at[5], base);
  const eyes = [[at[1] + gap + R, base - R * .98], [at[4] + gap + R, base - R * .98]]; const pop = 1 + (s.wide || 0) * .16;
  if (!(s.lid > .9)) { x.fillStyle = s.ink; x.fillRect(eyes[0][0] + R - stem * .5, base - R * 2, stem * 1.3, R * 2); } // the stem of the a
  eyes.forEach(([ex, ey], i) => {
    if (s.lid > .9) { x.fillStyle = s.ink; x.textAlign = 'center'; x.fillText(i ? 'e' : 'a', ex, base); x.textAlign = 'left'; return; } // when he blinks, he is only a word
    if (s.happy) { // shut tight and smiling: the ring opens into one fat arch
      x.save(); x.strokeStyle = s.ink; x.lineWidth = stem * 1.5; x.lineCap = 'round'; x.beginPath(); x.arc(ex, ey + R * .36, R * .92, Math.PI * 1.08, Math.PI * 1.92); x.stroke(); x.restore(); return;
    }
    x.fillStyle = s.ink; x.beginPath(); x.arc(ex, ey, R * pop, 0, 7); x.fill(); const r = R * pop - stem * .62; x.fillStyle = s.white || '#fff'; x.beginPath(); x.arc(ex, ey, r, 0, 7); x.fill(); x.save(); x.beginPath(); x.arc(ex, ey, r, 0, 7); x.clip();
    const pr = r * (.56 - (s.wide || 0) * .16), dx = (s.lx || 0) * (r - pr) * .9, dy = (s.ly || 0) * (r - pr) * .9; { x.fillStyle = s.pupil || '#000'; x.beginPath(); x.arc(ex + dx, ey + dy, pr, 0, 7); x.fill(); x.fillStyle = '#fff'; x.beginPath(); x.arc(ex + dx + pr * .34, ey + dy - pr * .36, pr * .32, 0, 7); x.fill(); }
    if (s.lid > .01) { x.fillStyle = s.ink; x.fillRect(ex - r * 1.2, ey - r * 1.1, r * 2.4, r * 2.2 * s.lid); } if (s.sad) { x.fillStyle = s.ink; x.beginPath(); const k = i ? -1 : 1; x.moveTo(ex - r * 1.3 * k, ey - r * .25); x.lineTo(ex + r * 1.3 * k, ey - r * 1.15); x.lineTo(ex + r * 1.3 * k, ey - r * 2); x.lineTo(ex - r * 1.3 * k, ey - r * 2); x.fill(); }
    x.restore();
    if (i === 1) { x.fillStyle = s.face; x.save(); x.translate(ex, ey); x.rotate(.5); x.fillRect(R * .2, R * .1, R * 1.1 * pop, stem * .95); x.restore(); } // the gap that makes it an e
  });
}

export class Hero {
  constructor(look, o = {}) {
    this.look = look; const b = this.b = { ...look.button, ...o }; this.group = new THREE.Group(); this.body = new THREE.Group(); this.group.add(this.body); this.legLen = b.leg || .42;
    const k = new Kit(); this.shape(k, b); this.solid = k.build(look); this.body.add(this.solid); const px = 200; this.tex = paint(Math.round(b.w * px), Math.round(b.h * px), () => {}, { aniso: 4 }); this.tex.keep = false;
    this.face = new THREE.Mesh(new THREE.PlaneGeometry(b.w, b.h), new THREE.MeshBasicMaterial({ map: this.tex, transparent: true, toneMapped: false })); this.face.position.z = b.d / 2 + .012; this.body.add(this.face);
    // he shows through whatever stands in front of him, so you never lose him in a crowd
    for (const [geo, mat, z, order] of [[new THREE.ShapeGeometry(rectShape(b.w, b.h, Math.max(.03, b.r || 0)), 8), { color: b.face, opacity: .74 }, .03, 6], [new THREE.PlaneGeometry(b.w, b.h), { map: this.tex, opacity: .95 }, .034, 7]]) { const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ ...mat, transparent: true, depthFunc: THREE.GreaterDepth, depthWrite: false, toneMapped: false })); m.position.z = b.d / 2 + z; m.renderOrder = order; this.body.add(m); }
    this.legs = [-1, 1].map(s => { const g = new THREE.Group(), kit = new Kit(); kit.add(pill(.052, this.legLen - .1, 4, 8), b.legs, { y: -this.legLen / 2, finish: 'soft' }); g.add(kit.build(look)); const f = new THREE.Group(); f.add(new Kit().add(box(.17, .1, .27, .04, .035), b.shoe, { z: .045, y: .05, finish: 'gloss' }).add(box(.175, .03, .28, .01, .008), '#ffffff', { z: .045, y: .012 }).build(look)); this.group.add(g, f); return { g, f, s }; });
    this.state = { lx: 0, ly: 0, lid: 0, wide: 0 }; this.phase = 0; this.hop = 0; this.blink = 2; this.squash = 0; this.key = ''; this.yaw = 0; this.lean = 0; this.t = 0; this.alpha = 1; this.redraw();
  }
  shape(k, b) {
    if (b.bevel !== false && b.r === 0) { // 1998: a real bevel, light on two sides, dark on the other two
      const { w, h, d } = b, t = .06, f = d / 2; const side = (pts, c) => { const g = new THREE.BufferGeometry(); const p = []; for (const i of [0, 1, 2, 0, 2, 3]) p.push(...pts[i]); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.computeVertexNormals(); k.add(g, c); }; const W = w / 2, H = h / 2; k.add(new THREE.BoxGeometry(w, h, d - t), b.face, { z: -t / 2 }); const z0 = f - t, z1 = f, i = t; side([[-W, H, z0], [-W + i, H - i, z1], [W - i, H - i, z1], [W, H, z0]], '#ffffff'); side([[-W, -H, z0], [-W + i, -H + i, z1], [-W + i, H - i, z1], [-W, H, z0]], '#ffffff'); side([[-W, -H, z0], [W, -H, z0], [W - i, -H + i, z1], [-W + i, -H + i, z1]], '#6d6d6d'); side([[W, -H, z0], [W, H, z0], [W - i, H - i, z1], [W - i, -H + i, z1]], '#6d6d6d'); side([[-W + i, -H + i, z1], [W - i, -H + i, z1], [W - i, H - i, z1], [-W + i, H - i, z1]], b.face);
    } else if (b.w) { k.add(slab(rectShape(b.w, b.h, b.r), b.d, Math.min(b.d * .4, b.bevel || .06), 4, 10), b.face, { finish: b.finish || 'body' }); }
  }
  redraw() {
    const { tex, b } = this, x = tex.ctx, w = tex.canvas.width, h = tex.canvas.height, s = this.state; x.clearRect(0, 0, w, h); if (b.paint) b.paint(x, w, h, this); const f = b.faceInk || b.face; if (this.hover > 0) { x.save(); x.globalAlpha = Math.min(1, this.hover) * .75; x.fillStyle = '#ff3b26'; rr(x, w * .03, h * .06, w * .94, h * .88, (b.r || 0) * 190).fill(); x.restore(); }
    if (b.dots) { x.strokeStyle = '#444'; x.lineWidth = 3; x.setLineDash([5, 5]); x.strokeRect(w * .055, h * .12, w * .89, h * .76); x.setLineDash([]); }
    drawName(x, w / 2, h * (b.base || .7), h * b.size, b, { ...s, ink: this.hover > .3 ? '#fff' : b.ink, face: this.hover > .3 ? '#ff5a45' : f, pupil: b.pupil, white: b.white }); tex.needsUpdate = true;
  }
  // v: how he is doing right now, in room directions
  update(dt, v) {
    this.t += dt; const speed = Math.hypot(v.vx, v.vz), run = Math.min(1, speed / 2.4), L = this.legLen, small = v.small || 0; this.phase += dt * (3 + Math.min(speed, 6.5) * 3.1) * (run > .04 ? 1 : 0);
    const yaw = Math.max(-.75, Math.min(.75, v.vx * .16)); this.yaw += (yaw - this.yaw) * Math.min(1, dt * 11); this.lean += (Math.max(-.3, Math.min(.3, -v.vx * .045)) - this.lean) * Math.min(1, dt * 9); this.squash = Math.max(0, this.squash - dt * 3.4);
    const tired = v.tired ? 1 : 0, breathe = Math.sin(this.t * (tired ? 13 : 2.6)) * (tired ? .05 : .014), bob = Math.abs(Math.sin(this.phase)) * .12 * run, press = Math.sin(Math.min(1, this.squash) * Math.PI) * .45, shiver = v.scared ? Math.sin(this.t * 48) * .014 : 0;
    this.body.position.set(shiver, L + this.b.h / 2 + bob - tired * .07 - press * .3, 0); this.body.scale.set(1 + press * .2 - breathe * .4, 1 + breathe - press * .5, 1); this.body.rotation.set((v.tilt ?? -.52) + tired * .16, this.yaw, this.lean + Math.sin(this.phase) * .05 * run, 'YXZ');
    const n = speed > .05 ? speed : 1, ux = v.vx / n, uz = v.vz / n; for (const g of this.legs) { const p = this.phase + (g.s > 0 ? Math.PI : 0), hx = g.s * this.b.w * .24, st = Math.sin(p) * .3 * run, up = Math.max(0, Math.cos(p)) * .17 * run, fx = hx + ux * st, fz = uz * st, hipY = L + bob - tired * .07 - press * .24 + .03; g.f.position.set(fx, up, fz); g.f.rotation.set(up * 1.6, Math.atan2(ux * run, .001 + Math.max(.35, uz * run + (1 - run))) , 0); const hip = [hx * .94, hipY, 0], dx = fx - hip[0], dy = up + .07 - hip[1], dz = fz - hip[2], l = Math.hypot(dx, dy, dz); g.g.position.set(...hip); g.g.quaternion.setFromUnitVectors(DOWN, TMP.set(dx / l, dy / l, dz / l)); g.g.scale.set(1, l / L, 1); }
    // face
    this.blink -= dt; if (this.blink < -.13) this.blink = 1.6 + Math.random() * 3.4; const s = this.state, lid = this.blink < 0 ? 1 : v.tired ? .42 : v.sleepy || 0; const k = Math.min(1, dt * 12); s.lx += ((v.lx || 0) - s.lx) * k; s.ly += ((v.ly || 0) - s.ly) * k; s.wide += ((v.scared ? 1 : 0) - s.wide) * k; s.lid = lid; s.happy = !!v.happy; if (s.happy) s.lid = 0; s.sad = !!v.sad; this.hover = v.hover || 0; const key = [s.lx.toFixed(1), s.ly.toFixed(1), lid.toFixed(1), s.wide.toFixed(1), s.happy, s.sad, this.hover.toFixed(1)].join(); if (key !== this.key) { this.key = key; this.redraw(); }
  }
  dispose() { this.tex.dispose(); }
}
const DOWN = new THREE.Vector3(0, -1, 0), TMP = new THREE.Vector3();
