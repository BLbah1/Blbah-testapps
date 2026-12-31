// What each year looks like: colours, type, materials, the way a window is drawn, and the page on the floor.

import { THREE } from './stage.js';
import { rr, word, lines, scribble, paint, tint } from './kit.js';
import { Rand } from './sim.js';

const lin = (x, a, b, c, d, ...stops) => { const g = x.createLinearGradient(a, b, c, d); stops.forEach((s, i) => g.addColorStop(Array.isArray(s) ? s[0] : i / (stops.length - 1), Array.isArray(s) ? s[1] : s)); return g; };
const rad = (x, a, b, r, ...stops) => { const g = x.createRadialGradient(a, b, 0, a, b, r); stops.forEach((s, i) => g.addColorStop(i / (stops.length - 1), s)); return g; };

class Look {
  constructor(o) { Object.assign(this, o); this.mats = {}; }
  // finishes: how a part takes the light
  finish(name) {
    if (this.mats[name]) return this.mats[name]; let m;
    if (name === 'glow') m = new THREE.MeshBasicMaterial({ vertexColors: true, toneMapped: false });
    else if (name === 'soft') m = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .95, metalness: 0, envMapIntensity: .5 });
    else if (name === 'metal') m = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .24, metalness: .9, envMapIntensity: 1.5 });
    else if (name === 'glass') m = new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: .08, metalness: 0, transparent: true, opacity: .5, clearcoat: 1, envMapIntensity: 1.6 });
    else m = this.make ? this.make(name) : new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .7 });
    m.keep = true; return this.mats[name] = m;
  }
}

// ---- 1998: grey bevels, blue links, everything blinks -------------------------------------------------------------

const bevel = (x, a, b, w, h, t, up = true, face = '#c6c6c6') => { x.fillStyle = face; x.fillRect(a, b, w, h); x.fillStyle = up ? '#ffffff' : '#6f6f6f'; x.fillRect(a, b, w, t); x.fillRect(a, b, t, h); x.fillStyle = up ? '#5a5a5a' : '#ffffff'; x.fillRect(a, b + h - t, w, t); x.fillRect(a + w - t, b, t, h); };
const y98 = new Look({
  year: 1998, tag: 'w98', back: '#0b7f7f', sun: ['#fff1da', 3.2], sunAt: [-8, 10, 5], sky: ['#eaf3ff', '#a8c8c4', .55], shade: 1, env: [['#ffffff', '#c5d6d4', '#4e8a86'], .3], exposure: .98,
  ink: '#111122', paper: '#ffffff', accent: '#0000ee', hot: '#ff2a1f', shine: '#ffe600', radius: 0, gapless: true,
  ui: 'Pixel, Tahoma, Verdana, sans-serif', title: 'Comic, "Comic Sans MS", cursive', text: 'Times, "Times New Roman", serif',
  make: n => new THREE.MeshStandardMaterial({ vertexColors: true, roughness: n === 'gloss' ? .35 : .72, metalness: 0, envMapIntensity: .6 }),
  frame(x, w, h, title, o = {}) {
    const u = h / 100, t = Math.max(2, 1.7 * u); bevel(x, 0, 0, w, h, t, true); const bar = 15 * u; x.fillStyle = lin(x, 0, 0, w, 0, o.hot ? '#a00000' : '#000a80', o.hot ? '#ff5040' : '#1f8fe0'); x.fillRect(t * 2, t * 2, w - t * 4, bar);
    word(x, title, t * 2 + 4 * u, t * 2 + bar * .74, `${bar * .74}px ${y98.ui}`, '#fff', { max: w - bar * 2.4 }); const s = bar * .76, bx = w - t * 3 - s, by = t * 2 + bar * .12; bevel(x, bx, by, s, s, t * .7); x.strokeStyle = '#000'; x.lineWidth = t; x.beginPath(); x.moveTo(bx + s * .28, by + s * .28); x.lineTo(bx + s * .72, by + s * .72); x.moveTo(bx + s * .72, by + s * .28); x.lineTo(bx + s * .28, by + s * .72); x.stroke();
    const top = t * 3 + bar; return { x: t * 3, y: top, w: w - t * 6, h: h - top - t * 3, u };
  },
  cta(x, s, a, b, w, h) { bevel(x, a, b, w, h, h * .08); word(x, s, a + w / 2, b + h * .66, `${h * .5}px ${y98.ui}`, '#000', { align: 'center', max: w * .86 }); },
  cursor: { fill: '#ffffff', line: '#101018', pixel: true }, tagColors: ['#0000ee', '#b3007d', '#007a1f', '#c23b00', '#5b21b6', '#00687a'],
  button: { w: 2.05, h: .98, d: .42, r: 0, face: '#c9c9c9', ink: '#0b0b0f', font: '700 ', family: 'Times, "Times New Roman", serif', size: .5, base: .66, xh: .47, eye: .82, stem: .12, leg: .56, legs: '#23232b', shoe: '#e02a1c' },
  page(x, w, h, tall) {
    const r = new Rand(9), u = Math.min(w, h) / 120; x.fillStyle = '#ece9d2'; x.fillRect(0, 0, w, h);
    // a tiled background, because it is 1998
    const s = 9 * u; for (let j = 0; j * s < h; j++) for (let i = 0; i * s < w; i++) { x.fillStyle = (i + j) % 2 ? '#e6e3c9' : '#efedd9'; x.fillRect(i * s, j * s, s + 1, s + 1); x.fillStyle = '#d9d5b6'; x.fillRect(i * s + s * .45, j * s + s * .45, s * .1, s * .1); }
    const hue = ['#e8302a', '#f08a1d', '#e3c21a', '#35a83a', '#2a6fe0', '#8a35c9']; const rule = (y, a = .06) => { hue.forEach((c, i) => { x.fillStyle = tint(c, '#f4f3e6', .3); x.fillRect(w * a + w * (1 - 2 * a) * i / 6, y, w * (1 - 2 * a) / 6 + 1, 1.1 * u); }); };
    x.save(); x.globalAlpha = .95; const T = tall ? 11 * u : 13 * u, title = 'Welcome to Monthly!!!'; x.font = `700 ${T}px ${y98.title}`; const tw = Math.min(x.measureText(title).width, w * (tall ? .9 : .62)); x.textAlign = 'left'; x.textBaseline = 'alphabetic'; const k = tw / x.measureText(title).width; x.translate(tall ? (w - tw) / 2 : w * .05, h * (tall ? .075 : .145)); x.scale(k, 1); let q = 0; [...title].forEach((c, i) => { x.fillStyle = tint(hue[i % 6], '#f4f3e6', .28); x.fillText(c, q, Math.sin(i * .9) * u * .9); q += x.measureText(c).width; }); x.restore();
    rule(h * (tall ? .09 : .175)); rule(h * .925);
    // links down one side
    const lx = w * .045, ly = h * (tall ? .13 : .27); ['Home', 'What is Monthly?', 'Guest book', 'Web ring', 'My cat', 'E-mail us'].forEach((s, i) => { const yy = ly + i * 7.2 * u, f = `${5 * u}px ${y98.text}`; word(x, s, lx, yy, f, '#7f86dc'); const m = x.measureText(s).width; x.fillStyle = '#7f86dc'; x.fillRect(lx, yy + .9 * u, m, .4 * u); });
    // paragraphs nobody has read since
    const para = (a, b, ww, rows) => scribble(x, a, b, ww, 4.1 * u, rows, '#cfcbad', 1.35 * u, r);
    if (tall) { para(w * .5, h * .14, w * .42, 9); para(w * .08, h * .72, w * .4, 9); para(w * .55, h * .78, w * .36, 11); para(w * .08, h * .5, w * .16, 14); para(w * .76, h * .48, w * .17, 12); } else { para(w * .3, h * .235, w * .36, 5); para(w * .3, h * .7, w * .24, 9); para(w * .66, h * .33, w * .28, 8); para(w * .66, h * .74, w * .26, 7); para(w * .3, h * .4, w * .06, 9); }
    word(x, 'Best viewed with your eyes open', w / 2, h * .968, `${4.4 * u}px ${y98.text}`, '#9d9b88', { align: 'center' });
    // a couple of NEW! bursts
    for (const [a, b, z, c] of tall ? [[.42, .335, 6, '#ff8f86'], [.86, .665, 5, '#8fd4a0']] : [[.245, .385, 6, '#ff8f86'], [.915, .56, 5.4, '#8fd4a0']]) { x.save(); x.translate(w * a, h * b); x.rotate(-.2); x.fillStyle = c; x.beginPath(); for (let i = 0; i < 24; i++) { const q = i * Math.PI / 12, d = (i % 2 ? .72 : 1) * z * u; x.lineTo(Math.cos(q) * d * 1.25, Math.sin(q) * d); } x.fill(); word(x, 'NEW!', 0, z * u * .28, `700 ${z * u * .8}px ${y98.title}`, '#fff', { align: 'center' }); x.restore(); }
  }
});



// ---- 2007: everything is shiny, rounded, and in beta ------------------------------------------------------------------

const gel = (x, a, b, w, h, r, c1, c2) => { rr(x, a, b, w, h, r); x.fillStyle = lin(x, 0, b, 0, b + h, c1, c2); x.fill(); x.save(); rr(x, a, b, w, h, r); x.clip(); x.fillStyle = lin(x, 0, b, 0, b + h * .52, 'rgba(255,255,255,.75)', 'rgba(255,255,255,.18)'); rr(x, a + h * .05, b + h * .04, w - h * .1, h * .46, r * .8).fill(); x.restore(); };
const y07 = new Look({
  year: 2007, tag: 'w07', back: '#1b7fd0', sun: ['#ffffff', 2.9], sunAt: [-7, 11, 5], sky: ['#ffffff', '#8cc6f2', .5], shade: .9, env: [['#ffffff', '#9fd3ff', '#3a86c8'], .42], exposure: .92, sheetLine: '#86aeca',
  ink: '#24425e', paper: '#ffffff', accent: '#0a84e0', hot: '#ff5c1a', shine: '#8edb1f', radius: .15, side: '#dfe8f0', plate: '#e4edf4', pip: '#ff8a00', pipOff: '#b9c8d4', tagRound: 21, loud: 'Round, "Trebuchet MS", sans-serif', device: ['#f4f8fb', '#cfe0ec', '#5b7284'],
  ui: 'Round, "Trebuchet MS", sans-serif', title: 'Round, "Trebuchet MS", sans-serif', text: 'Round, "Trebuchet MS", sans-serif', mirror: .3,
  make: n => new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: n === 'gloss' ? .12 : .32, clearcoat: n === 'gloss' ? .9 : .4, clearcoatRoughness: .1, envMapIntensity: 1 }),
  frame(x, w, h, title, o = {}) {
    const u = h / 100, bar = 17 * u, r = 11 * u; rr(x, 0, 0, w, h, r).save(); x.fillStyle = '#cfe2f1'; x.fill(); x.clip(); x.fillStyle = lin(x, 0, 0, 0, bar + 4 * u, [0, '#bfe4ff'], [.48, '#6bb8f2'], [.5, '#3f97e0'], [1, '#7cc7f8']); x.fillRect(0, 0, w, bar + 3 * u); x.restore();
    word(x, title, 6 * u, bar * .8, `${bar * .62}px ${y07.ui}`, '#fff', { max: w - bar * 2.6, stroke: 'rgba(20,80,140,.55)', line: 3 * u }); gel(x, w - bar * 1.5, 2.6 * u, bar * 1.2, bar * .82, bar * .3, '#ff7a5c', '#c8220c'); x.strokeStyle = '#fff'; x.lineWidth = 1.9 * u; x.lineCap = 'round'; const cx = w - bar * .9, cy = 2.6 * u + bar * .41, q = bar * .17; x.beginPath(); x.moveTo(cx - q, cy - q); x.lineTo(cx + q, cy + q); x.moveTo(cx + q, cy - q); x.lineTo(cx - q, cy + q); x.stroke(); return { x: 3 * u, y: bar + 3 * u, w: w - 6 * u, h: h - bar - 6 * u, u };
  },
  cta(x, s, a, b, w, h) { gel(x, a, b, w, h, h * .5, '#b7ee52', '#4fa80a'); word(x, s, a + w / 2, b + h * .69, `700 ${h * .56}px ${y07.ui}`, '#fff', { align: 'center', max: w * .84, stroke: 'rgba(30,80,0,.4)', line: h * .09 }); },
  cursor: { fill: '#24262c', line: '#ffffff', rough: .15 }, tagColors: ['#0a84e0', '#ff5c1a', '#5fae0c', '#e5398d', '#7a52d1', '#0b9c92'],
  button: { w: 1.84, h: .84, d: .4, r: .22, face: '#e9eef3', ink: '#3b4552', finish: 'gloss', family: 'Round, "Trebuchet MS", sans-serif', size: .53, base: .67, xh: .5, eye: .74, stem: .1, gap: .05, leg: .52, legs: '#3a4654', shoe: '#0a84e0', paint(x, w, h) { x.save(); rr(x, w * .012, h * .03, w * .976, h * .94, h * .25); x.clip(); x.fillStyle = lin(x, 0, 0, 0, h, '#ffffff', '#cbd6e0'); x.fillRect(0, 0, w, h); x.fillStyle = lin(x, 0, 0, 0, h * .5, 'rgba(255,255,255,.95)', 'rgba(255,255,255,.35)'); rr(x, w * .03, h * .06, w * .94, h * .42, h * .2).fill(); x.restore(); } },
  ground() { const t = paint(512, 512, (x, w) => { x.fillStyle = rad(x, w / 2, w / 2, w * .5, '#8fd6ff', '#4db0f2', '#1b7fd0', '#0f62ad'); x.fillRect(0, 0, w, w); }); return new THREE.MeshBasicMaterial({ map: t, toneMapped: false }); },
  page(x, w, h, tall) {
    const u = Math.min(w, h) / 120, r = new Rand(4); x.fillStyle = lin(x, 0, 0, 0, h, '#c9e6fb', '#eaf5fd', '#eef6fb'); x.fillRect(0, 0, w, h); // diagonal pinstripes down both sides
    x.save(); x.strokeStyle = 'rgba(10,132,224,.09)'; x.lineWidth = 1.1 * u; for (const [a, b] of [[0, w * .045], [w * .955, w]]) { x.save(); x.beginPath(); x.rect(a, 0, b - a, h); x.clip(); for (let i = -h; i < w; i += 3 * u) { x.beginPath(); x.moveTo(i, h); x.lineTo(i + h, 0); x.stroke(); } x.restore(); } x.restore();
    const logo = (a, b, z) => { x.save(); x.font = `${z}px ${y07.title}`; x.textAlign = 'left'; x.fillStyle = lin(x, 0, b - z * .8, 0, b, '#8fd0f7', '#5db4ee'); x.fillText('monthly', a, b); const m = x.measureText('monthly').width; x.save(); x.translate(0, b * 2 + z * .06); x.scale(1, -1); x.globalAlpha = .2; x.fillText('monthly', a, b); x.restore(); word(x, 'beta', a + m + z * .14, b - z * .5, `${z * .27}px ${y07.title}`, '#ff9c1b'); x.restore(); };
    if (tall) logo(w * .09, h * .085, 14 * u); else logo(w * .07, h * .17, 15 * u);
    // a tag cloud
    const tags = ['share', 'friends', 'widgets', 'podcast', 'mashup', 'tag', 'poke', 'cats', 'my page', 'blogroll', 'remix', 'ringtones', 'social', 'ajax', 'folksonomy', 'top 8']; const cloud = (a, b, ww, rows) => { let q = a, y = b, n = 0; for (let i = 0; i < 40 && n < rows; i++) { const s = tags[(i * 5) % tags.length], z = (3.2 + ((i * 7) % 5) * 1.25) * u; x.font = `${z}px ${y07.ui}`; const m = x.measureText(s).width; if (q + m > a + ww) { q = a; y += 8 * u; n++; if (n >= rows) break; } x.textAlign = 'left'; x.fillStyle = ['#b5d9f2', '#c9e9a4', '#ffd6a8', '#cfe3f2'][i % 4]; x.fillText(s, q, y); q += m + 3.4 * u; } };
    const box = (a, b, ww, hh, c) => { rr(x, a, b, ww, hh, 3.4 * u); x.fillStyle = '#ffffff'; x.fill(); x.strokeStyle = '#d5e6f2'; x.lineWidth = .7 * u; x.stroke(); x.save(); rr(x, a, b, ww, hh, 3.4 * u); x.clip(); x.fillStyle = lin(x, 0, b, 0, b + 7 * u, c, '#ffffff'); x.fillRect(a, b, ww, 7 * u); x.restore(); };
    if (tall) { box(w * .08, h * .12, w * .84, h * .1, '#e3f3fd'); cloud(w * .12, h * .15, w * .76, 3); box(w * .08, h * .47, w * .84, h * .1, '#eef9df'); scribble(x, w * .13, h * .5, w * .7, 5 * u, 4, '#dfe9f0', 1.5 * u, r); box(w * .08, h * .83, w * .84, h * .11, '#fff0df'); cloud(w * .12, h * .865, w * .76, 3); } else { box(w * .06, h * .27, w * .15, h * .5, '#e3f3fd'); cloud(w * .075, h * .35, w * .125, 6); box(w * .405, h * .3, w * .19, h * .34, '#eef9df'); scribble(x, w * .425, h * .36, w * .14, 5.4 * u, 6, '#dfe9f0', 1.5 * u, r); box(w * .79, h * .27, w * .15, h * .5, '#fff0df'); cloud(w * .805, h * .35, w * .125, 6); }
    for (let i = 0; i < 5; i++) { x.save(); x.translate(w * (tall ? .3 : .42) + i * 7 * u, h * (tall ? .965 : .93)); x.fillStyle = i < 4 ? '#ffd98a' : '#e5ecf1'; x.beginPath(); for (let k = 0; k < 10; k++) { const a = -Math.PI / 2 + k * Math.PI / 5, d = (k % 2 ? 1.25 : 2.9) * u; x.lineTo(Math.cos(a) * d, Math.sin(a) * d); } x.fill(); x.restore(); } word(x, '(3 votes)', w * (tall ? .3 : .42) + 36 * u, h * (tall ? .97 : .943), `${4 * u}px ${y07.ui}`, '#b7c9d6');
  }
});

// ---- 2014: flat colour, long shadows, very little to say --------------------------------------------------------------------

const y14 = new Look({
  year: 2014, tag: 'w14', back: '#2c3e50', slab: ['#149a80', 0], sun: ['#ffffff', 2.1], sunAt: [-9, 7.6, -9], sky: ['#ffffff', '#c9dbe0', 2.5], shade: .58, env: [['#ffffff', '#ffffff', '#ffffff'], 0], exposure: 1,
  ink: '#2c3e50', paper: '#ffffff', accent: '#ffffff', hot: '#e74c3c', shine: '#f1c40f', radius: .06, side: '#d5dde0', plate: '#149a80', pip: '#f1c40f', pipOff: '#0f7c67', tagRound: 5, loud: 'Flat, Lato, sans-serif', gate: '#ffffff', breath: '#ffffff', device: ['#ecf0f1', '#bdc3c7', '#7f8c8d'], fake: ['#e74c3c', '#b83224', '#ffffff'], gift: ['#e74c3c', '#f1c40f'], spin: '#2c3e50', spinPale: '#ffffff', captcha: '#3498db', grey: '#17a68a',
  ui: 'Flat, Lato, sans-serif', title: 'Flat, Lato, sans-serif', text: 'Flat, Lato, sans-serif',
  make: () => new THREE.MeshLambertMaterial({ vertexColors: true }),
  frame(x, w, h, title, o = {}) { const u = h / 100, bar = 15 * u; x.fillStyle = '#ffffff'; x.fillRect(0, 0, w, h); x.fillStyle = '#34495e'; x.fillRect(0, 0, w, bar); word(x, title, 5 * u, bar * .72, `700 ${bar * .58}px ${y14.ui}`, '#ecf0f1', { max: w - bar * 2 }); x.strokeStyle = '#ecf0f1'; x.lineWidth = 1.7 * u; const cx = w - bar * .6, q = bar * .19; x.beginPath(); x.moveTo(cx - q, bar / 2 - q); x.lineTo(cx + q, bar / 2 + q); x.moveTo(cx + q, bar / 2 - q); x.lineTo(cx - q, bar / 2 + q); x.stroke(); return { x: 0, y: bar, w, h: h - bar, u }; },
  cta(x, s, a, b, w, h) { x.fillStyle = '#2ecc71'; rr(x, a, b, w, h, h * .12).fill(); word(x, s, a + w / 2, b + h * .68, `700 ${h * .5}px ${y14.ui}`, '#fff', { align: 'center', max: w * .86 }); },
  cursor: { fill: '#ffffff', line: '#2c3e50', heat: '#e74c3c', heat2: '#f39c12' }, tagColors: ['#e74c3c', '#2980b9', '#8e44ad', '#d35400', '#2c3e50', '#c0392b'],
  button: { w: 1.72, h: .76, d: .13, r: .06, bevel: .012, face: '#1fc3a5', faceInk: '#1fc3a5', ink: '#ffffff', family: 'Flat, Lato, sans-serif', size: .52, base: .67, xh: .51, eye: .74, stem: .085, gap: .05, leg: .5, legs: '#ffffff', shoe: '#ffffff', white: '#1fc3a5', pupil: '#ffffff', paint(x, w, h) { x.fillStyle = '#1fc3a5'; x.fillRect(0, 0, w, h); x.strokeStyle = '#fff'; x.lineWidth = 9; x.strokeRect(5, 5, w - 10, h - 10); } },
  page(x, w, h, tall) {
    const u = Math.min(w, h) / 120; x.fillStyle = '#1abc9c'; x.fillRect(0, 0, w, h); x.fillStyle = '#19b495'; const n = tall ? 5 : 8, s = w / n; for (let j = 0; j * s < h; j++) for (let i = 0; i < n; i++) if ((i + j) % 2) { x.beginPath(); x.moveTo(i * s, j * s); x.lineTo((i + 1) * s, j * s); x.lineTo(i * s, (j + 1) * s); x.fill(); }
    // the long, long shadow of one short word
    const T = (tall ? 27 : 30) * u, tx = tall ? w * .1 : w * .055, ty = tall ? h * .115 : h * .24; x.font = `300 ${T}px ${y14.title}`; x.textAlign = 'left'; x.textBaseline = 'alphabetic'; x.fillStyle = '#17ab8e'; for (let i = 1; i < 60 * u; i += 1.4 * u) x.fillText('Simple.', tx + i, ty + i); x.fillStyle = '#9fe5d8'; x.fillText('Simple.', tx, ty); word(x, 'So simple we removed the menu.', tx + u, ty + 9 * u, `400 ${5 * u}px ${y14.text}`, '#8edfcf');
    const ghost = (s, a, b, ww) => { x.strokeStyle = '#6dd6c2'; x.lineWidth = .9 * u; x.strokeRect(a, b, ww, 11 * u); word(x, s, a + ww / 2, b + 7.2 * u, `700 ${4.6 * u}px ${y14.ui}`, '#7edbc9', { align: 'center' }); }; if (tall) { ghost('GET STARTED', w * .1, h * .79, 40 * u); ghost('LEARN LESS', w * .54, h * .79, 40 * u); } else { ghost('GET STARTED', w * .055, h * .86, 40 * u); ghost('LEARN LESS', w * .27, h * .86, 40 * u); }
    x.strokeStyle = '#6dd6c2'; x.lineWidth = 1.5 * u; const cx = tall ? w * .5 : w * .93, cy = tall ? h * .955 : h * .9; x.beginPath(); x.moveTo(cx - 7 * u, cy - 4 * u); x.lineTo(cx, cy + 3 * u); x.lineTo(cx + 7 * u, cy - 4 * u); x.stroke();
  }
});

// ---- 2020: a company that is not a company, it is a friend -------------------------------------------------------------------------

const y20 = new Look({
  year: 2020, tag: 'w20', back: '#1d5a46', corner: 1.1, slab: ['#fff4e4', .34], sun: ['#fff0dc', 3.0], sunAt: [-7, 10, 6], sky: ['#fff6ee', '#e79a94', .85], shade: .8, env: [['#fffaf2', '#ffd9d2', '#c77f78'], .3], exposure: .98,
  ink: '#1d4a3a', paper: '#fff4e4', accent: '#1d5a46', hot: '#e8552d', shine: '#f4b22f', radius: .17, side: '#f0dcc4', plate: '#fff1df', pip: '#e8552d', pipOff: '#ecd0b4', tagRound: 22, loud: 'Chub, Georgia, serif', gate: '#e8552d', device: ['#ffe7cf', '#f4b9a8', '#1d5a46'], fake: ['#e8552d', '#a83414', '#fff4e4'], gift: ['#e8552d', '#f4b22f'], spin: '#1d5a46', spinPale: '#fff4e4', captcha: '#1d5a46', card: '#d7a670', grey: '#eeb0a9', sheet: '#fffaf0', halo: true,
  ui: 'Geo, Outfit, sans-serif', title: 'Chub, Georgia, serif', text: 'Geo, Outfit, sans-serif',
  make: n => new THREE.MeshStandardMaterial({ vertexColors: true, roughness: n === 'gloss' ? .42 : .88, envMapIntensity: .7 }),
  frame(x, w, h, title, o = {}) { const u = h / 100, bar = 16 * u; rr(x, 0, 0, w, h, 14 * u).save(); x.clip(); x.fillStyle = '#fff4e4'; x.fillRect(0, 0, w, h); x.fillStyle = '#f7d9c8'; x.fillRect(0, 0, w, bar); x.restore(); word(x, title.toLowerCase(), 8 * u, bar * .74, `${bar * .62}px ${y20.title}`, '#1d4a3a', { max: w - bar * 2.4 }); x.strokeStyle = '#1d4a3a'; x.lineWidth = 1.8 * u; x.lineCap = 'round'; const cx = w - bar * .8, q = bar * .16; x.beginPath(); x.moveTo(cx - q, bar * .52 - q); x.lineTo(cx + q, bar * .52 + q); x.moveTo(cx + q, bar * .52 - q); x.lineTo(cx - q, bar * .52 + q); x.stroke(); return { x: 0, y: bar, w, h: h - bar, u }; },
  cta(x, s, a, b, w, h) { x.fillStyle = '#1d4a3a'; rr(x, a, b, w, h, h).fill(); word(x, s.toLowerCase(), a + w / 2, b + h * .67, `700 ${h * .52}px ${y20.ui}`, '#fff4e4', { align: 'center', max: w * .84 }); },
  cursor: { fill: '#1c1a1f', line: '#ffffff', heat: '#ff2f14', heat2: '#ff9a3c' }, tagColors: ['#e8552d', '#1d5a46', '#5a4fcf', '#c2347c', '#2a6fbb', '#9a5b13'],
  button: { w: 1.5, h: .64, d: .3, r: .32, bevel: .08, face: '#f6bdb6', ink: '#cf817a', family: 'Geo, Outfit, sans-serif', font: '500 ', size: .5, base: .67, xh: .49, eye: .78, stem: .085, gap: .05, leg: .46, legs: '#cf817a', shoe: '#e8552d', white: '#fff6ee', pupil: '#1c1a1f' },
  page(x, w, h, tall) {
    const u = Math.min(w, h) / 120; x.fillStyle = '#f9cbc4'; x.fillRect(0, 0, w, h); const blob = (a, b, r, c, k, q) => { x.fillStyle = c; x.beginPath(); for (let i = 0; i <= 60; i++) { const t = i / 60 * Math.PI * 2, d = r * (1 + Math.sin(t * k + q) * .16 + Math.sin(t * 2 + q * 2) * .1); x.lineTo(a + Math.cos(t) * d * 1.15, b + Math.sin(t) * d); } x.fill(); };
    blob(w * .02, h * .06, 34 * u, '#f5b8a4', 3, 1); blob(w * 1.0, h * .92, 44 * u, '#f3ada4', 3, 2.4); blob(w * (tall ? .95 : .9), h * .08, 20 * u, '#f7d08c', 4, .5); blob(w * (tall ? .06 : .13), h * .95, 24 * u, '#c9d3b4', 3, 4); blob(w * .5, h * .5, 26 * u, '#fbd7d0', 5, 2);
    const T = (tall ? 14 : 15) * u; word(x, 'hi. it’s us.', w * (tall ? .08 : .045), h * (tall ? .062 : .13), `${T}px ${y20.title}`, '#dd8f86', { max: w * .5 }); word(x, 'again.', w * (tall ? .08 : .045), h * (tall ? .062 : .13) + T * .95, `${T}px ${y20.title}`, '#dd8f86'); lines(x, 'we’re not a company. we’re more of a feeling that renews.', w * (tall ? .56 : .7), h * (tall ? .83 : .9), w * (tall ? .4 : .28), 6 * u, `500 ${4.7 * u}px ${y20.text}`, '#d98a82');
    x.strokeStyle = '#f0a79c'; x.lineWidth = 2.6 * u; x.lineCap = 'round'; for (const [a, b, n] of tall ? [[.1, .42, 5], [.62, .16, 4], [.12, .74, 4]] : [[.06, .52, 5], [.8, .56, 5], [.42, .93, 6]]) { x.beginPath(); for (let i = 0; i <= n * 10; i++) { const q = w * a + i * 1.05 * u, y = h * b + Math.sin(i / 10 * Math.PI * 2) * 2.4 * u; i ? x.lineTo(q, y) : x.moveTo(q, y); } x.stroke(); }
    x.fillStyle = '#f0a79c'; for (const [a, b] of tall ? [[.85, .36], [.5, .955], [.42, .2]] : [[.3, .1], [.56, .13], [.03, .74], [.95, .45]]) for (let i = 0; i < 9; i++) { x.beginPath(); x.arc(w * a + (i % 3) * 3.4 * u, h * b + Math.floor(i / 3) * 3.4 * u, .8 * u, 0, 7); x.fill(); }
  }
});

// ---- 2026: the website has been replaced by something that agrees with you ----------------------------------------------------------------

const y26 = new Look({
  year: 2026, tag: 'w26', back: '#d9d2ff', corner: 1.2, slab: ['#ffffff', .3], sun: ['#ffffff', 2.8], sunAt: [-7, 11, 5], sky: ['#ffffff', '#c3b6ff', .6], shade: .8, env: [['#ffffff', '#e6dcff', '#b9d8ff'], .5], exposure: .94, sheetLine: '#a99bdc', halo: true,
  ink: '#1c1830', paper: '#ffffff', accent: '#6b4dff', hot: '#ff4f8b', shine: '#ffd166', radius: .2, side: '#efeaff', plate: '#ffffff', pip: '#7a5cff', pipOff: '#dcd5f5', tagRound: 22, loud: 'Inter, sans-serif', device: ['#ffffff', '#e6e0ff', '#6d6690'], fake: ['#7a5cff', '#4a2fd0', '#ffffff'], gift: ['#7a5cff', '#ff8fc0'], spin: '#7a5cff', spinPale: '#ece8ff', captcha: '#1c1830', grey: '#e3dff0',
  ui: 'Inter, sans-serif', title: 'Inter, sans-serif', text: 'Inter, sans-serif', mirror: .14,
  make: n => new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: n === 'gloss' ? .1 : .3, clearcoat: 1, clearcoatRoughness: .1, iridescence: n === 'gloss' ? .7 : .25, iridescenceIOR: 1.6, envMapIntensity: .95 }),
  frame(x, w, h, title, o = {}) { const u = h / 100, bar = 16 * u; rr(x, 0, 0, w, h, 14 * u).save(); x.clip(); x.fillStyle = '#ffffff'; x.fillRect(0, 0, w, h); x.fillStyle = lin(x, 0, 0, w, 0, '#efe9ff', '#ffe9f4', '#e6f6ff'); x.fillRect(0, 0, w, bar); x.restore(); word(x, title, 8 * u, bar * .7, `700 ${bar * .52}px ${y26.ui}`, '#3b3358', { max: w - bar * 2.4 }); x.strokeStyle = '#8d86a8'; x.lineWidth = 1.5 * u; x.lineCap = 'round'; const cx = w - bar * .8, q = bar * .13; x.beginPath(); x.moveTo(cx - q, bar * .5 - q); x.lineTo(cx + q, bar * .5 + q); x.moveTo(cx + q, bar * .5 - q); x.lineTo(cx - q, bar * .5 + q); x.stroke(); return { x: 0, y: bar, w, h: h - bar, u }; },
  cta(x, s, a, b, w, h) { x.fillStyle = lin(x, a, 0, a + w, 0, '#7a5cff', '#ff6fb0'); rr(x, a, b, w, h, h).fill(); word(x, s, a + w / 2, b + h * .67, `700 ${h * .48}px ${y26.ui}`, '#fff', { align: 'center', max: w * .84 }); },
  cursor: { fill: '#17141f', line: '#ffffff', rough: .2, heat: '#ff2456', heat2: '#ff9a4d' }, tagColors: ['#6b4dff', '#ff4f8b', '#0fa3b8', '#e07a10', '#2b8a4a', '#3a62e0'],
  button: { w: 1.26, h: .52, d: .2, r: .26, bevel: .06, face: '#ffffff', ink: '#b9b1d2', family: 'Inter, sans-serif', font: '500 ', size: .47, base: .66, xh: .54, eye: .8, stem: .075, gap: .06, leg: .4, legs: '#b9b1d2', shoe: '#8f84b8', white: '#ffffff', pupil: '#3a3450', finish: 'body' },
  ground() { const t = paint(512, 512, (x, w) => { x.fillStyle = '#d9d2ff'; x.fillRect(0, 0, w, w); for (const [a, b, r, c] of [[.42, .44, .22, '#ffd0e6'], [.6, .52, .2, '#c5e8ff'], [.5, .6, .16, '#fff0c9'], [.36, .58, .16, '#c9c0ff']]) { x.fillStyle = rad(x, w * a, w * b, w * r, c, c + '00'); x.fillRect(0, 0, w, w); } }); return new THREE.MeshBasicMaterial({ map: t, toneMapped: false }); },
  page(x, w, h, tall) {
    const u = Math.min(w, h) / 120; x.fillStyle = '#efecfa'; x.fillRect(0, 0, w, h); for (const [a, b, r, c] of [[0, 0, .5, '#d9cdff'], [1, .1, .45, '#ffd3e8'], [.95, 1, .5, '#c9e8ff'], [0, .95, .4, '#ffeac2']]) { x.fillStyle = rad(x, w * a, h * b, Math.max(w, h) * r, c, c + '00'); x.fillRect(0, 0, w, h); }
    const T = (tall ? 12.5 : 13) * u; word(x, 'What can we keep you from today?', w / 2, h * (tall ? .06 : .135), `italic ${T}px Thin, Georgia, serif`, '#b3a9d8', { align: 'center', max: w * .9 });
    const chip = (s, a, b) => { x.font = `500 ${4.1 * u}px ${y26.ui}`; const m = x.measureText(s).width + 9 * u; rr(x, a, b, m, 9.4 * u, 5 * u); x.fillStyle = '#ffffff'; x.fill(); x.strokeStyle = '#e6e1f5'; x.lineWidth = .6 * u; x.stroke(); word(x, s, a + 4.5 * u, b + 6.2 * u, x.font, '#bdb6d2'); return m + 3 * u; }; const row = (list, a, b) => { let q = a; for (const s of list) q += chip(s, q, b); };
    if (tall) { row(['Summarize my regrets', 'Stay subscribed'], w * .06, h * .895); row(['Write an apology to Monthly'], w * .06, h * .93); } else { row(['Summarize my regrets', 'Stay subscribed', 'Write an apology to Monthly'], w * .06, h * .865); }
    x.fillStyle = '#dfd9f1'; for (const [a, b, ww, n] of tall ? [[.08, .56, .28, 5], [.62, .72, .3, 5], [.6, .3, .3, 4]] : [[.04, .42, .1, 6], [.86, .5, .1, 6], [.42, .66, .16, 5]]) for (let i = 0; i < n; i++) rr(x, w * a, h * b + i * 5.2 * u, w * ww * (i === n - 1 ? .55 : 1), 2 * u, u).fill();
    x.textAlign = 'center'; word(x, 'Monthly can make mistakes. So can you.', w * .5, h * (tall ? .985 : .98), `500 ${3.3 * u}px ${y26.ui}`, '#c9c4d8', { align: 'center' });
  }
});

export const LOOKS = [y98, y07, y14, y20, y26];
// the title screen: the blue every link on the web used to be
export const TITLE = new Look({ ...y98, mats: undefined, back: '#0000e6', sun: ['#ffffff', 3.1], sunAt: [-8, 9, 5.5], sky: ['#dfe4ff', '#3a3aff', .75], shade: .9, env: [['#ffffff', '#c9d2ff', '#2a2ad0'], .3], exposure: 1, accent: '#ffffff', gate: '#ffffff' });
export { lin, rad, bevel, gel, Look };
