// Slow News Day, the pictures further down the page. They use the game's own drawing, posed.
const Stills = (() => {
  const { INK, PAPER, STAR, disc, poly, stroke, shape, hash } = Draw, TAU = Math.PI * 2;
  const digits = (n, k) => { let o = ''; for (let i = 0; i < n; i++) { o += i ? Math.floor(hash(i * 3.7 + k) * 10) : 1 + Math.floor(hash(k) * 9); if ((n - i - 1) % 3 === 0 && i < n - 1) o += ','; } return o; };
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  const bunch = (n, own, S, f) => { const o = { n, own, S: { cx: 0, cy: 0, state: 'run', ...S }, X: [], Y: [], R: [], A: [], LIT: [], VY: [] }; for (let i = 0; i < n; i++) { const [x, y, r = 16, vy = 60, lit = 0, a = 0] = f(i); o.X.push(x); o.Y.push(y); o.R.push(r); o.VY.push(vy); o.LIT.push(lit); o.A.push(a + hash(i) * 6); } return o; };
  const man = q => ({ face: -1, fear: 0, step: 0, look: 1, walk: 0, say: '', sayT: 1, ...q });
  const fire = x => ({ type: 'fire', x, a: x - 64, b: x + 64, hit: 0 });
  const smoke = (g, k, X, Y, t) => { for (let i = 0; i < 9; i++) { const q = (t * .35 + i / 9) % 1; g.globalAlpha = (1 - q) * .8; disc(X + Math.sin(i * 5 + q * 6) * 26, Y - q * 170, 6 + q * 16, i % 3 ? '#6b5a4a' : INK); } g.globalAlpha = 1; };
  // a tumbleweed too big for the small pictures: drawn line by line
  function tangle(g, x, y, R, a, c1, c2, seed = 1, n = 70) { g.save(); g.translate(x, y); g.rotate(a); g.lineCap = 'round'; for (let i = 0; i < n; i++) { const u = hash(i + seed) * TAU, d = Math.sqrt(hash(i + seed + 50)) * R * .5, r = R * (.26 + hash(i + seed + 90) * .5), b = hash(i + seed + 130) * TAU; g.strokeStyle = i % 3 ? c1 : c2; g.lineWidth = R * (.028 + hash(i + seed + 7) * .03); g.beginPath(); g.arc(Math.cos(u) * d, Math.sin(u) * d, Math.min(r, R * .98 - d * .75), b, b + 1.2 + hash(i + seed + 9) * 2.4); g.stroke(); } for (let i = 0; i < 40; i++) { const u = i / 40 * TAU + hash(i + seed) * .15, r1 = R * (.98 + hash(i + 3) * .16); g.strokeStyle = c1; g.lineWidth = R * .03; g.beginPath(); g.moveTo(Math.cos(u) * R * .8, Math.sin(u) * R * .8); g.quadraticCurveTo(Math.cos(u + .1) * R * .95, Math.sin(u + .1) * R * .95, Math.cos(u + .24) * r1, Math.sin(u + .24) * r1); g.stroke(); } g.restore(); }
  const eyes = (g, x, y, s, lid = .42, look = .24) => { for (const e of [-1, 1]) { const X = x + e * s * .98; disc(X, y, s + s * .2, INK); disc(X, y, s, '#fff'); disc(X + s * look, y + s * .16, s * .46, INK); if (lid) { g.save(); g.beginPath(); g.arc(X, y, s * 1.2, 0, TAU); g.clip(); g.fillStyle = INK; g.fillRect(X - s * 1.3, y - s * 1.3, s * 2.6, s * (.9 + lid)); g.restore(); } } };
  const craters = (list, c) => { for (const [x, y, r] of list) { disc(x, y, r, c); } };
  const oval = (g, x, y, a, b, f) => { g.fillStyle = f; g.beginPath(); g.ellipse(x, y, a, b, 0, 0, TAU); g.fill(); };

  const SCENES = {
    // the trick, in three days
    monday: { view: { mark: 0, shown: 3, small: true }, weeds: t => bunch(5, {}, {}, i => [[-150, 0], [28, 92], [66, 60], [-6, 40], [44, 130]][i].concat([i ? 15 : 17, i ? -400 : 0, i ? 1 : 0, t * 2])),
      paint: (q, t) => { q.backdrop(q.p, null); const a = man({ x: 236, say: 'Ha! Fire.' }); q.sheriff(a); q.screen(); smoke(q.g, 1, q.W * .36 + 34, q.GROUND - 70, t); q.thing(fire(30), q.p); q.weeds(0, q.p); q.speak(a); } },
    tuesday: { view: { mark: 0, shown: 12, small: true }, weeds: () => bunch(1, {}, {}, () => [-206, 0, 17, 0]),
      paint: (q, t) => { q.backdrop(q.p, null); for (const x of [-70, 78, 226]) q.thing({ ...fire(x) }, { ...q.p }); const a = man({ x: 372, say: 'More of that.', look: -1 }); q.sheriff(a); q.weeds(0, q.p); q.speak(a); } },
    wednesday: { view: { mark: 2, shown: 3359232, small: true, heap: .3 }, weeds: t => bunch(74, { match: 1 }, { cx: 60 }, i => { const u = (i / 74 + t * .16) % 1; return [-250 + u * 520 + (hash(i) - .5) * 60, Math.abs(Math.sin(u * TAU * 1.5 + .3)) * 190 * (.5 + hash(i + 9) * .7), 12 + hash(i + 5) * 7, 100, hash(i + 2) < .6 ? 1 : 0, t * 4]; }),
      paint: (q, t) => { q.backdrop(q.p, null); for (const x of [-150, 30, 210]) q.thing({ ...fire(x), hit: .6 }, q.p); q.weeds(2, q.p); const a = man({ x: 376, face: 1, fear: 1, step: t * 9, say: 'That’s not how fire works!', look: -2 }); q.sheriff(a); q.speak(a); } },

    // five places, one button
    creek: { view: { mark: 0, shown: 1 }, weeds: t => bunch(1, {}, {}, () => [-66, 0, 21, 0]), paint: q => { q.backdrop(q.p, null); q.sheriff(man({ x: 150 })); q.weeds(0, q.p); } },
    county: { view: { mark: 3, shown: 1, heap: .9, flat: true }, weeds: t => bunch(46, {}, { cx: -160 }, i => { const u = (i / 46 + t * .1) % 1, X = -210 + u * 420; return [X, hillUp(X + 187, t) + 4 + Math.abs(Math.sin(u * 40 + i)) * 40, 12 + hash(i + 5) * 8, 100, 0, t * 6]; }),
      paint: (q, t) => {
        const { g, p, W, H, GROUND } = q; q.screen(); g.fillStyle = p.sky; g.fillRect(-40, -40, W + 80, H + 80); disc(W * .78, GROUND * .3, 62, p.far); q.heap(3, true); q.number('602,214,076,000,000,000,000,000', p); q.screen();
        hill(g, W, H, x => GROUND - 96 - 34 * Math.sin(x * .011 + 1.1), p.ground); for (const [x, n] of [[W * .1, 4], [W * .69, 5]]) for (let i = 0; i < n; i++) { const X = x + i * 27, h = 24 + hash(i + n) * 16, y = GROUND - 90 - 34 * Math.sin(X * .011 + 1.1); g.fillStyle = p.shade; g.fillRect(X, y - h, 24, h + 14); g.fillRect(X - 2, y - h, 28, 5); g.fillStyle = p.light; g.fillRect(X + 8, y - h + 10, 7, 7); }
        const top = x => GROUND - hillUp(x, t); hill(g, W, H, top, p.town); const pole = x => { const y = top(x); g.fillStyle = p.shade; g.fillRect(x - 3, y - 104, 6, 112); g.fillRect(x - 20, y - 98, 40, 5); return [x, y - 96]; }; const P = [-70, 90, 250, 410, 570].map(pole); g.strokeStyle = p.shade; g.lineWidth = 2.6; for (let i = 1; i < P.length; i++) for (const e of [-16, 16]) { g.beginPath(); g.moveTo(P[i - 1][0] + e, P[i - 1][1]); g.quadraticCurveTo((P[i - 1][0] + P[i][0]) / 2, Math.max(P[i - 1][1], P[i][1]) + 34, P[i][0] + e, P[i][1]); g.stroke(); }
        q.weeds(3, p); q.sheriff(man({ x: 236, up: hillUp(423, t) - 3, face: 1, fear: 1, step: t * 11, look: -2 })); q.screen(); hill(g, W, H, x => GROUND + 74 - 20 * Math.sin(x * .013 + 3), p.shade);
      } },
    ocean: { view: { mark: 4, shown: 1 }, weeds: () => bunch(0, {}, {}, () => []),
      paint: (q, t) => {
        const { g, p, W, H, GROUND } = q, base = GROUND - 66; q.screen(); g.fillStyle = p.sky; g.fillRect(-40, -40, W + 80, H + 80); disc(W * .8, GROUND * .3, 60, p.far); q.number(digits(60, 4), p); q.screen();
        const wave = (r, c) => { const y = base + r * 38, s = 74, o = ((t * (18 + r * 7) * (r % 2 ? 1 : -1) + r * 31) % s + s) % s; g.fillStyle = c; g.beginPath(); g.moveTo(-s + o - s, H + 40); g.lineTo(-s + o - s, y); for (let x = -s + o - s; x < W + s; x += s) g.quadraticCurveTo(x + s / 2, y + 30, x + s, y); g.lineTo(W + s * 2, H + 40); g.fill(); g.strokeStyle = PAPER; g.lineWidth = 3.4; g.globalAlpha = .75; g.beginPath(); g.moveTo(-s + o - s, y); for (let x = -s + o - s; x < W + s; x += s) g.quadraticCurveTo(x + s / 2, y + 30, x + s, y); g.stroke(); g.globalAlpha = 1; };
        wave(0, p.ground); const big = [[20, -10, 96], [150, 20, 82], [66, -118, 88], [-30, -190, 84], [196, -66, 60], [128, -168, 58]]; big.forEach(([x, y, R], i) => { const Y = base + y + Math.sin(t * 1.5 + i) * 7; tangle(g, x, Y, R, t * .5 + i, p.weed, p.weed2, i * 7, 46); }); eyes(g, 74, base - 122 + Math.sin(t * 1.5 + 2) * 7, 23, .35, .4); eyes(g, 196, base - 68 + Math.sin(t * 1.5 + 4) * 7, 13, .2, .4); eyes(g, 26, base - 16 + Math.sin(t * 1.5) * 7, 17, .55, .4);
        wave(1, p.town); const bx = W * .79, by = base + 62 + Math.sin(t * 1.9) * 7, tilt = Math.sin(t * 1.9 + .8) * .07; q.sheriff(man({ x: bx - W * .36, up: GROUND - by - 14, face: 1, fear: .5, step: t * 4, boat: 1, look: -2, tilt })); q.screen(); g.save(); g.translate(bx, by); g.rotate(tilt); shape('M-88 -34Q0 -14 92 -40Q80 22 44 28H-46Q-78 20 -88 -34Z', '#9a5629', 4.5); stroke([[-80, -14], [84, -18]], 4, '#6b3818'); const o = Math.sin(t * 4) * 20; stroke([[16, -46], [-30 + o, 30]], 10, INK); stroke([[16, -46], [-30 + o, 30]], 5, '#e9b46c'); g.restore();
        wave(2, p.shade); wave(3, p.town);
      } },
    planet: { view: { mark: 5, shown: 1 }, weeds: () => bunch(0, {}, {}, () => []),
      paint: (q, t) => {
        const { g, p, W, H, GROUND } = q; q.screen(); g.fillStyle = '#12164f'; g.fillRect(-40, -40, W + 80, H + 80); for (let i = 0; i < 60; i++) { g.globalAlpha = .4 + .6 * Math.abs(Math.sin(t * .8 + i)); disc(hash(i) * W, hash(i + 70) * H, 1.4 + hash(i + 5) * 2.2, PAPER); } g.globalAlpha = 1; q.number(digits(114, 8), { type: '#2f3bd0' }); q.screen();
        const R = Math.min(W * .37, 210), cx = W * .46, cy = H - R - 42; disc(cx, cy, R * .96, '#1f8fc4'); g.save(); g.beginPath(); g.arc(cx, cy, R * .96, 0, TAU); g.clip(); g.fillStyle = '#5fb86a'; for (const [a, b, c, d] of [[-.5, -.35, .42, .3], [.35, .15, .4, .48], [-.25, .6, .36, .2], [.5, -.6, .3, .2]]) { g.beginPath(); g.ellipse(cx + a * R, cy + b * R, c * R, d * R, .5, 0, TAU); g.fill(); } g.restore();
        tangle(g, cx, cy, R, t * .12, p.weed, p.weed2, 3, 96); eyes(g, cx + 6, cy - 14, R * .17, .5, .3);
        const mx = W * .87, my = cy - R * .78; disc(mx, my, 40, '#efe5cd'); craters([[mx - 14, my + 8, 9], [mx + 13, my - 10, 6], [mx + 12, my + 17, 5]], '#cdbd98'); Draw.V.z = .36; q.sheriff(man({ x: (mx - W * .36) / .36, up: (GROUND - my + 38) / .36, face: 1, look: -2 })); Draw.V.z = 1;
      } },
    moon: { view: { mark: 7, shown: 1 }, weeds: () => bunch(0, {}, {}, () => []),
      paint: (q, t) => { const { g, W, H, GROUND } = q; night(q, t); q.number(1, { type: '#33261f' }); q.screen(); const R = W * .95, cy = GROUND + 22 + R; disc(W / 2, cy, R, PAPER); for (const [x, y, a] of [[.2, 66, 34], [.72, 50, 46], [.46, 96, 26], [.93, 92, 22]]) oval(g, W * x, GROUND + y, a, a * .3, '#dccfb0'); tangle(g, W * .8, GROUND * .2, 44, t * .2, '#ff6a35', STAR, 5, 44); eyes(g, W * .8, GROUND * .2, 8.5, .5, .1); Draw.V.z = .8; q.sheriff(man({ x: (W * .47 - W * .36) / .8, up: -28, face: 1, sit: 1, seed: 1, look: 1.4 })); Draw.V.z = 1; } },

    // how it ends: the only wind left is his
    end: { view: { mark: 7, shown: 1, small: true }, weeds: () => bunch(0, {}, {}, () => []),
      paint: (q, t) => {
        const { g, W, H, GROUND } = q, still = calm.matches, T = still ? 2.6 : t % 8.5, puff = T > 2.4 && T < 3.5, go = Math.max(0, T - 2.6), y0 = GROUND + 6; night(q, t, 1); const R = W * 1.5; disc(W * .45, y0 + 20 + R, R, PAPER); for (const [x, y, a] of [[.12, 66, 52], [.36, 78, 30], [.78, 62, 66], [.6, 96, 28], [.95, 96, 40]]) oval(g, W * x, y0 + y, a, a * .26, '#dccfb0');
        tangle(g, W * .16, GROUND * .32, 74, t * .12, '#ff6a35', STAR, 5, 60); eyes(g, W * .16, GROUND * .32, 14, .62, .1);
        const z = 1.42, X = W * .4; Draw.V.z = z; q.sheriff(man({ x: (X - W * .36) / z, up: -16 / z, face: 1, sit: 1, seed: T < 2.6 || still, puff: puff || still, look: 1.6 })); Draw.V.z = 1; q.screen();
        const hx = X + 61 * z, hy = GROUND + 16 - 92 * z; if (puff || still) for (let i = 0; i < 3; i++) { const k = still ? .6 : Math.min(1, (T - 2.4) * 2.4), a = 26 + i * 6; g.globalAlpha = still ? .8 : 1 - Math.max(0, T - 3) * 2; stroke([[hx - 34 + k * 16, hy - 14 + i * 9], [hx - 34 + k * (30 + a), hy - 18 + i * 12]], 3.4, PAPER); } g.globalAlpha = 1;
        if (go && !still) { const x = hx + go * 128, fall = Math.max(0, go - .15), bounce = Math.abs(Math.cos(Math.min(fall, 9) * 2.1)) * Math.max(24, 118 - go * 16), r = 4 + Math.min(20, go * 9), y = go < .75 ? hy - Math.sin(go * 3) * 26 + go * go * 60 : Math.min(y0 + 22 - r, y0 + 22 - r - bounce); if (x < W + 60) { oval(g, x, y0 + 26, r * .8, 3, '#cdbd98'); tangle(g, x, y, r, go * 5, '#ff6a35', '#c4451a', 2, 26); if (r > 11) eyes(g, x, y, r * .26, 0, .3); } }
        q.screen(); g.save(); g.translate(X - 176, y0 + 48); g.rotate(-.12); g.fillStyle = INK; g.fillRect(-73, -35, 150, 70); g.fillStyle = '#fff'; g.fillRect(-69.5, -31.5, 143, 63); g.fillStyle = INK; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = '21px "Alfa Slab One", Impact, serif'; g.fillText('NOTHING', 2, -10); g.fillText('HAPPENED', 2, 13); g.restore();
      } }
  };
  const none = () => bunch(0, {}, {}, () => []), photo = (paint, view = {}, weeds = none) => ({ view: { mark: 8, shown: 1, ...view }, weeds, paint });
  Object.assign(SCENES, {
    d1: photo(q => { plain(q); }),
    d2: photo(q => { plain(q); q.weeds(8, q.p); }, { z: 1.7, flat: true }, () => bunch(1, {}, {}, () => [44, 0, 22, 0])),
    d4: photo((q, t) => { plain(q); q.thing(fire(-20), q.p); q.sheriff(man({ x: 130, look: -1 })); }, { z: 1.55 }),
    d5: photo((q, t) => { plain(q); q.thing(fire(-90), q.p); q.weeds(8, q.p); q.sheriff(man({ x: 186, face: 1, fear: 1, step: 1.4, look: -2 })); }, { z: 1.4 }, () => bunch(34, {}, {}, i => [-150 + hash(i) * 250, hash(i + 40) * 170, 15 + hash(i + 5) * 8, 100, 1])),
    d9: photo(q => { plain(q); q.thing({ type: 'camel', x: 64, a: 0, b: 0, hit: 0, open: 0 }, q.p); }, { z: 1.32 }),
    d13: photo((q, t) => { const { g, W, GROUND, H } = q; plain(q); q.screen(); for (let i = 0; i < 15; i++) { const u = (i % 5) / 4, r = Math.floor(i / 5); tangle(g, W * (.06 + u * .88) + r * 16, GROUND + 34 - r * 118 + Math.abs(u - .5) * 190, 108, i, INK, '#6b604c', i * 5, 44); } g.save(); g.translate(W * .52, GROUND - 270); g.rotate(-.14); g.scale(1.9, 1.9); shape('M-42 6Q-20 -2 0 0Q24 -2 44 4Q30 14 0 12Q-28 14 -42 6Z', '#e9dcc0'); shape('M-19 2Q-24 -42 -10 -40Q0 -32 10 -40Q24 -42 20 2Q0 6 -19 2Z', '#e9dcc0'); stroke([[-19, -4], [19, -4]], 7, INK); g.restore(); eyes(g, W * .25, GROUND - 96, 22, .4, .3); eyes(g, W * .72, GROUND - 150, 18, .4, -.3); }),
    d19: photo((q, t) => { const { g, W, H } = q; q.screen(); g.fillStyle = q.p.sky; g.fillRect(-40, -40, W + 80, H + 80); for (let i = 0; i < 13; i++) tangle(g, W * hash(i + 3), H * hash(i + 23), 150, i, i % 2 ? '#a59a83' : '#7f745f', INK, i * 9, 40); eyes(g, W * .5, H * .5, 58, .42, .3); }),
    d24: photo((q, t) => { const { g, W, H, GROUND } = q; q.screen(); g.fillStyle = q.p.sky; g.fillRect(-40, -40, W + 80, H + 80); tangle(g, W * .5, H * .52, 190, 1, INK, '#6b604c', 4, 90); eyes(g, W * .52, H * .42, 40, .4, .3); for (let r = 0; r < 4; r++) { const y = H * .62 + r * 58; g.beginPath(); g.moveTo(-60, H + 40); g.lineTo(-60 + (r % 2) * 40, y); for (let x = -60 + (r % 2) * 40; x < W + 90; x += 110) g.quadraticCurveTo(x + 55, y + 44, x + 110, y); g.lineTo(W + 150, H + 40); g.closePath(); g.fillStyle = ['#cabfa7', '#a59a83', '#7f745f', '#5c5343'][r]; g.fill(); g.strokeStyle = INK; g.lineWidth = 5; g.stroke(); } }),
    d37: photo((q, t) => { const { g, W, H } = q; night(q, 1); disc(W * .5, H * .66 + W * 1.6, W * 1.6, PAPER); for (const [x, y, a] of [[.2, .84, 60], [.68, .8, 84], [.46, .94, 44]]) oval(g, W * x, H * y, a, a * .28, '#cdbd98'); })
  });
  // the same street, but photographed: no number in the sky
  const plain = q => { const n = Draw.V.shown; Draw.V.shown = ''; q.backdrop(q.p, null); Draw.V.shown = n; };
  const hillUp = (x, t) => 26 + 58 * Math.sin((x + 60) * .0088 + 1.2);
  const hill = (g, W, H, f, c) => { g.fillStyle = c; g.beginPath(); g.moveTo(-40, H + 40); for (let x = -40; x <= W + 40; x += 14) g.lineTo(x, f(x)); g.lineTo(W + 40, H + 40); g.closePath(); g.fill(); };
  const night = (q, t, clear = 0) => { const { g, W, H } = q; q.screen(); g.fillStyle = INK; g.fillRect(-40, -40, W + 80, H + 80); for (let i = 0; i < 70; i++) { if (clear && hash(i + 11) > .53 && hash(i + 81) < .78) continue; g.globalAlpha = .35 + .65 * Math.abs(Math.sin(t * .6 + i * 1.7)); disc(hash(i + 11) * W, hash(i + 81) * H * .8, 1.2 + hash(i + 5) * 2, PAPER); } g.globalAlpha = 1; };

  function mount() {
    const z = document.getElementById('zeros'); if (z) z.textContent = digits(420, 2);
    const live = new Set(), all = [...document.querySelectorAll('canvas[data-still]')], moving = c => !/^d\d/.test(c.dataset.still); let raf = 0, odd = 0;
    const one = (c, t) => { const s = SCENES[c.dataset.still]; if (!c.width) return; Draw.still(c.getContext('2d'), c.width, c.height, { ...s.view, time: t, calm: false, weeds: s.weeds(t) }, q => { q.p = { ...q.p }; s.paint({ ...q, p: Draw.PAL[s.view.mark] }, t); }); };
    const size = c => { const d = Math.min(2, window.devicePixelRatio || 1), w = Math.round(c.clientWidth * d), h = Math.round(c.clientHeight * d); if (w && h && (w !== c.width || h !== c.height)) { c.width = w; c.height = h; } one(c, calm.matches ? 2 : performance.now() / 1000); };
    const loop = now => { raf = 0; if (!live.size || document.hidden) return; if (odd++ % 2) for (const c of live) one(c, now / 1000); raf = requestAnimationFrame(loop); };
    const ro = new ResizeObserver(es => es.forEach(e => size(e.target))); const io = new IntersectionObserver(es => { for (const e of es) e.isIntersecting ? live.add(e.target) : live.delete(e.target); if (live.size && !raf && !calm.matches) raf = requestAnimationFrame(loop); }, { threshold: .05 });
    for (const c of all) { ro.observe(c); if (moving(c)) io.observe(c); } document.addEventListener('visibilitychange', () => { if (!document.hidden && live.size && !raf && !calm.matches) raf = requestAnimationFrame(loop); }); document.fonts?.ready.then(() => all.forEach(size)); setTimeout(() => all.forEach(size), 900);
  }
  return { mount };
})();
