// Slow News Day, the pictures. Flat poster colours, and the number is the sky.
const Draw = (() => {
  let D = Sim;                                    // what is being drawn: the running game, or a posed picture further down the page
  let H = 540, GROUND = 432;                      // on a tall phone the sky gets higher, never the street shorter
  const TAU = Math.PI * 2, INK = '#1d0f0a', PAPER = '#fff6e2', STAR = '#ffc62b';
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), lerp = (a, b, t) => a + (b - a) * t;
  const hash = i => { const s = Math.sin(i * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
  // One set of colours for every thousandfold: ones, thousand, million, billion, trillion, quadrillion...
  const PAL = [
    { sky: '#d3e6d6', type: '#93c5b0', far: '#bcdac8', town: '#ecca90', shade: '#cb9c5c', light: '#f8e3b4', ground: '#dfb878', dirt: '#c79a58', weed: '#43200f', weed2: '#8a4a20' },
    { sky: '#ffc61a', type: '#f18f00', far: '#ffb40c', town: '#e4572a', shade: '#b93616', light: '#f98652', ground: '#f0900f', dirt: '#cf6f05', weed: '#3d1207', weed2: '#8c3410' },
    { sky: '#ff7a1a', type: '#cf3d00', far: '#f5670c', town: '#a81e12', shade: '#7d0f0a', light: '#d43f24', ground: '#dd4a08', dirt: '#b43503', weed: '#ffeec2', weed2: '#6d1408' },
    { sky: '#e5251c', type: '#9d0a10', far: '#cf1a18', town: '#5b0a17', shade: '#3b040e', light: '#861526', ground: '#ab1014', dirt: '#870910', weed: '#ffc02e', weed2: '#8a1408' },
    { sky: '#12b09c', type: '#07766a', far: '#0f9b89', town: '#07504f', shade: '#043836', light: '#0d6f6b', ground: '#0a8073', dirt: '#06645a', weed: '#fff3cc', weed2: '#c4551c' },
    { sky: '#2f3bd0', type: '#151c80', far: '#2730b0', town: '#121766', shade: '#0a0d45', light: '#232b93', ground: '#1c2496', dirt: '#141b74', weed: '#ffd438', weed2: '#ef6a1a' },
    { sky: '#ffe21c', type: '#f0ab00', far: '#ffd200', town: '#e8443c', shade: '#b3221f', light: '#ff7a68', ground: '#f6c000', dirt: '#d79d00', weed: '#17130f', weed2: '#5c4a10' },
    { sky: '#17130f', type: '#6e3322', far: '#251a13', town: '#5a2318', shade: '#38130c', light: '#86382a', ground: '#2f1912', dirt: '#1f0f0a', weed: '#ff6a35', weed2: '#ffc62b' },
    { sky: '#fbf5e6', type: '#c9b88f', far: '#efe5cd', town: '#a59a83', shade: '#7f745f', light: '#cabfa7', ground: '#e8dcc0', dirt: '#cdbd98', weed: '#17130f', weed2: '#6b604c' }
  ];
  // thousand, million ... decillion, and on up to centillion, which is a 1 with 303 zeros
  const SMALL = ['', 'thousand', 'million', 'billion', 'trillion', 'quadrillion', 'quintillion', 'sextillion', 'septillion', 'octillion', 'nonillion', 'decillion'];
  const ONES = ['', 'un', 'duo', 'tre', 'quattuor', 'quin', 'sex', 'septen', 'octo', 'novem'], TENS = ['', 'dec', 'vigint', 'trigint', 'quadragint', 'quinquagint', 'sexagint', 'septuagint', 'octogint', 'nonagint', 'cent'];
  const name = m => m < SMALL.length ? SMALL[m] : ONES[(m - 1) % 10] + TENS[Math.min(10, Math.floor((m - 1) / 10))] + 'illion';
  const tone = m => m < PAL.length ? m : 1 + (m - 1) % (PAL.length - 1);
  const pal = m => PAL[tone(m)];

  /* ---------- weeds are drawn once per colour set and then only turned ---------- */
  const cache = {};
  function sprites(m) {
    m = tone(m); if (cache[m]) return cache[m];
    const p = PAL[m], list = [];
    for (let v = 0; v < 5; v++) {
      const c = document.createElement('canvas'); c.width = c.height = 132; const g = c.getContext('2d'); let s = v * 97 + 3; const q = () => hash(s++);
      g.translate(66, 66); g.lineCap = 'round';
      g.globalAlpha = .3; g.fillStyle = p.weed2; g.beginPath(); g.arc(0, 0, 46, 0, TAU); g.fill(); g.globalAlpha = 1;
      for (let i = 0; i < 34; i++) { const a = q() * TAU, d = q() * 20, r = 16 + q() * 30, b = q() * TAU; g.strokeStyle = i % 3 ? p.weed : p.weed2; g.lineWidth = 2.6 + q() * 2.6; g.beginPath(); g.arc(Math.cos(a) * d, Math.sin(a) * d, r, b, b + 1 + q() * 2.4); g.stroke(); }
      g.strokeStyle = p.weed; for (let i = 0; i < 22; i++) { const a = i / 22 * TAU + q() * .2, r0 = 38, r1 = 52 + q() * 10; g.lineWidth = 2.4 + q(); g.beginPath(); g.moveTo(Math.cos(a) * r0, Math.sin(a) * r0); g.quadraticCurveTo(Math.cos(a + .1) * 48, Math.sin(a + .1) * 48, Math.cos(a + .22 - q() * .4) * r1, Math.sin(a + .22 - q() * .4) * r1); g.stroke(); }
      list.push(c);
    }
    return cache[m] = list;
  }

  /* ---------- the view ---------- */
  const V = { W: 960, k: 1, z: 1, x: 0, shake: 0, punch: 0, shown: 1, time: 0, flash: 0, wipe: null, mark: 0, clock: 0, word: null, wind: 0, calm: false, small: false, low: false, heap: 0 };
  let g;
  let mini = null;                                // set while something is being drawn small, on the road strip
  const world = (x, y = 0) => { if (mini) { const q = V.k * mini.s; g.setTransform(q, 0, 0, q, V.k * (mini.x + (x - mini.at) * mini.s), V.k * (mini.y - y * mini.s)); return; } const s = V.k * V.z; g.setTransform(s, 0, 0, s, V.k * (sx(x) + V.jx), V.k * (GROUND - y * V.z + V.jy)); };
  const screen = () => g.setTransform(V.k, 0, 0, V.k, V.k * V.jx, V.k * V.jy);
  const sx = x => (x - V.x) * V.z + V.W * .36;
  const disc = (x, y, r, f) => { g.fillStyle = f; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); };
  const poly = (pts, f) => { g.fillStyle = f; g.beginPath(); pts.forEach((p, i) => i ? g.lineTo(...p) : g.moveTo(...p)); g.closePath(); g.fill(); };
  const stroke = (pts, w, s) => { g.strokeStyle = s; g.lineWidth = w; g.lineCap = g.lineJoin = 'round'; g.beginPath(); pts.forEach((p, i) => i ? g.lineTo(...p) : g.moveTo(...p)); g.stroke(); };
  // characters carry a dark outline so they read on every colour
  const shape = (path, f, w = 4) => { g.lineJoin = g.lineCap = 'round'; g.strokeStyle = INK; g.lineWidth = w; const p = new Path2D(path); g.fillStyle = f; g.fill(p); g.stroke(p); };
  const limb = (pts, w, f) => { stroke(pts, w + 6, INK); stroke(pts, w, f); };

  /* ---------- the number ---------- */
  const commas = v => v < 1e21 ? Math.round(v).toLocaleString('en-US') : BigInt(Math.floor(v)).toLocaleString('en-US');
  const face = n => n <= 5 ? '"Alfa Slab One"' : n <= 15 ? '"League Gothic"' : '"Six Caps"';
  const rows = t => { const q = t.length <= 27 ? 1 : t.length <= 54 ? 2 : t.length <= 88 ? 3 : t.length <= 128 ? 4 : t.length <= 180 ? 5 : 7; if (q === 1) return [t]; const a = t.split(','), n = Math.ceil(a.length / q), o = []; for (let i = 0; i < a.length; i += n) o.push(a.slice(i, i + n).join(',') + (i + n < a.length ? ',' : '')); return o; };
  function number(v, p) {
    if (v === '') return;
    const room = GROUND - 140, cy = 12 + room / 2;
    const lines = rows(typeof v === 'string' ? v : commas(Math.max(0, v)));
    screen(); g.save(); g.translate(V.W / 2, cy); const pu = 1 + V.punch * .05; g.scale(pu, pu);
    g.fillStyle = p.type; g.textAlign = 'center'; g.textBaseline = 'alphabetic';
    const h = room / lines.length, f = face(Math.max(...lines.map(r => r.length)));
    lines.forEach((r, i) => {
      g.save(); g.font = `100px ${f}, Impact, sans-serif`; const m = g.measureText(r), cap = m.actualBoundingBoxAscent || 72, w = m.width || 60;
      let sy = h * .92 / cap, sc = V.W * .95 / w; if (sc > sy * 1.12) sc = sy * 1.12; if (sy > sc * 1.9) sy = sc * 1.9;
      g.translate(0, (i - (lines.length - 1) / 2) * h + sy * cap / 2); g.scale(sc, sy); g.fillText(r, 0, 0); g.restore();
    });
    g.restore();
  }

  /* ---------- the town ---------- */
  const SIGNS = ['POST OFFICE', 'HATS', 'BARBER', 'OTHER HATS', 'FEED & SEED', 'THE DAILY NOTHING', 'HOTEL', 'DENTIST', 'SCHOOL', 'BOOTS', 'LAUNDRY', 'TELEGRAPH', 'SHERIFF', 'MORE HATS'];
  function building(i, p) {
    const h1 = hash(i + 5), h2 = hash(i + 41), x = i * 236 + h1 * 26, w = 176 + h2 * 44, h = 112 + hash(i + 77) * 62; if (sx(x + w + 40) < -20 || sx(x - 40) > V.W + 20) return;
    world(x); g.fillStyle = p.shade; g.fillRect(w - 4, -h * .74, 26, h * .74); g.fillStyle = p.town; g.fillRect(0, -h, w, h);
    const top = i % 4; g.fillStyle = p.town;
    if (top === 0) poly([[-6, -h], [w * .28, -h - 20], [w * .72, -h - 20], [w + 6, -h]], p.town); if (top === 1) { g.beginPath(); g.arc(w / 2, -h, w * .2, Math.PI, 0); g.fill(); } if (top === 2) poly([[0, -h], [w / 2, -h - 28], [w, -h]], p.town);
    g.fillStyle = p.shade; g.fillRect(-8, -h - 5, w + 16, 10);
    g.fillStyle = p.light; g.fillRect(12, -h + 11, w - 24, 29); g.fillStyle = p.shade; g.textAlign = 'center'; g.textBaseline = 'middle';
    const s = SIGNS[((i % SIGNS.length) + SIGNS.length) % SIGNS.length]; g.save(); g.font = '25px "League Gothic", Impact, sans-serif'; const tw = g.measureText(s).width; g.translate(w / 2, -h + 27); g.scale(Math.min(1.5, (w - 44) / tw), 1); g.fillText(s, 0, 0); g.restore();
    g.fillStyle = p.shade; const wn = w > 200 ? 3 : 2; for (let q = 0; q < wn; q++) { const wx = 20 + q * (w - 40) / wn + (w - 40) / wn / 2 - 14; if (h > 136) { g.fillRect(wx, -h + 50, 24, 22); g.fillStyle = p.light; g.fillRect(wx + 10.5, -h + 50, 3, 22); g.fillRect(wx, -h + 60, 24, 3); g.fillStyle = p.shade; } }
    g.fillStyle = p.shade; g.fillRect(-14, -68, w + 28, 8); for (const q of [-8, w * .33, w * .66, w + 2]) g.fillRect(q, -62, 6, 62); g.fillRect(w / 2 - 15, -54, 30, 54); g.fillStyle = p.light; g.fillRect(w / 2 + 7, -28, 4, 4);
  }
  function backdrop(p, S) {
    screen(); g.fillStyle = p.sky; g.fillRect(-40, -40, V.W + 80, H + 80);
    const low = S ? clamp(S.t / S.limit, 0, 1) : 0; disc(V.W * .79, lerp(GROUND * .22, GROUND + 20, low), 62, p.far);
    heap(PAL.indexOf(p), true); number(V.shown, p); screen();
    g.fillStyle = p.far; const off = (V.x * .16) % 1300;
    for (let i = -1; i < 3; i++) { const b = i * 1300 - off; for (const [x, w, h, t] of [[60, 250, 86, 150], [420, 150, 130, 84], [690, 330, 58, 240], [1080, 170, 104, 100]]) poly([[b + x, GROUND], [b + x + (w - t) / 2, GROUND - h], [b + x + (w + t) / 2, GROUND - h], [b + x + w, GROUND]], p.far); }
    const a = Math.floor((V.x - V.W * .5 / V.z) / 236) - 1, b = Math.ceil((V.x + V.W * .8 / V.z) / 236) + 1; for (let i = a; i <= b; i++) building(i, p);
    screen(); g.fillStyle = p.ground; g.fillRect(-40, GROUND, V.W + 80, H - GROUND + 60); g.fillStyle = p.dirt; g.fillRect(-40, GROUND, V.W + 80, 5);
    for (let i = 0; i < 34; i++) { const x = ((hash(i) * 1700 - V.x * V.z * 1.0) % 1700 + 1700) % 1700 - 60, y = GROUND + 18 + hash(i + 90) * 78; g.fillStyle = p.dirt; g.fillRect(x, y, 14 + hash(i + 9) * 44, 4); }
  }

  /* ---------- what the town throws at you ---------- */
  const times = k => Sim.ITEMS[k].by * (D.own[k] || 0);
  const tag = (t, x, y) => { if (mini) return; const b = 1 + Math.sin(V.time * 7 + x) * .06; world(x, y); g.scale(b, b); g.font = '46px "Alfa Slab One", Impact, serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.lineWidth = 12; g.strokeStyle = INK; g.strokeText(t, 0, 0); g.fillStyle = STAR; g.fillText(t, 0, 0); };
  function flames(w, h, good, hit) {
    const t = V.time; const layers = good ? [[1, '#ffffff'], [.72, STAR], [.42, '#ff8a1c']] : [[1, '#ff3d12'], [.72, '#ff8a1c'], [.42, '#ffe066']];
    g.lineJoin = 'round'; const draw = (k, f, line) => { g.beginPath(); g.moveTo(-w / 2 * k, 0); const n = 5; for (let i = 0; i < n; i++) { const a = -w / 2 * k + w * k * i / n, b = a + w * k / n, u = (1 - Math.abs((i + .5) / n - .5) * 1.25) * h * k * (1 + .16 * Math.sin(t * 13 + i * 2.1) + hit * .5); g.quadraticCurveTo(a + (b - a) * .1, -u * .55, a + (b - a) * (.5 + .2 * Math.sin(t * 9 + i)), -u); g.quadraticCurveTo(b - (b - a) * .1, -u * .55, b, -h * .1 * k); } g.lineTo(w / 2 * k, 0); g.closePath(); if (line) { g.strokeStyle = INK; g.lineWidth = 7; g.stroke(); } g.fillStyle = f; g.fill(); };
    draw(...layers[0], 1); draw(...layers[1]); draw(...layers[2]);
    limb([[-w * .42, 4], [w * .3, -8]], 11, '#8a4a22'); limb([[w * .42, 4], [-w * .3, -8]], 11, '#a55c2c');
  }
  function man(o) {                                 // hat, coat, gun arm
    limb([[-7, 0], [-6, -26]], 9, '#3a2a52'); limb([[8, 0], [6, -26]], 9, '#3a2a52'); shape('M-15 -24L-13 -58Q0 -66 13 -58L15 -24Z', o.coat); shape('M-12 -62Q-13 -84 0 -84Q13 -84 12 -62Q0 -54 -12 -62Z', '#e8b088', 3.4);
    g.fillStyle = INK; g.fillRect(-11, -79, 22, 9); disc(-5, -73.5, 2.2, '#fff'); disc(4, -73.5, 2.2, '#fff'); shape('M-24 -80Q0 -88 24 -80Q12 -76 -24 -80Z', o.hat); shape('M-12 -83L-10 -102Q0 -97 10 -102L12 -83Z', o.hat);
  }
  function thing(h, p) {
    const x = sx(h.x); if (!mini && (x < -260 || x > V.W + 260)) return; const own = D.own;
    if (h.type === 'fire') { world(h.x); flames(118, 92, own.match, h.hit); if (own.match) tag('×' + times('match'), h.x, 142); }
    if (h.type === 'water') {
      world(h.x); g.save(); g.beginPath(); g.ellipse(0, 7, 78, 17, 0, 0, TAU); g.fillStyle = INK; g.fill(); g.beginPath(); g.ellipse(0, 7, 72, 12.5, 0, 0, TAU); g.fillStyle = own.boot ? '#fff' : '#2bb7d9'; g.fill(); g.clip(); g.strokeStyle = own.boot ? '#2bb7d9' : '#c9f3ff'; g.lineWidth = 3; for (let i = 0; i < 2; i++) { const q = (V.time * .55 + i * .5) % 1; g.globalAlpha = 1 - q; g.beginPath(); g.ellipse(6 - i * 22, 7, q * 58, q * 10, 0, 0, TAU); g.stroke(); } g.restore(); if (own.boot) tag('×' + times('boot'), h.x, 66);
    }
    if (h.type === 'fence') { world(h.x + Math.sin(V.time * 50) * h.hit * 2.5); const c = '#a86432'; for (const q of [0, 34]) limb([[q, 4], [q, -76]], 10, c); limb([[-14, -28], [48, -30]], 7, c); limb([[-14, -58], [48, -60]], 7, c); if (own.wire) tag('×' + times('wire'), h.x + 16, 116); }
    if (h.type === 'gun') {
      world(h.x); const top = 176; g.fillStyle = p.shade; g.fillRect(-62, -top, 130, top); g.fillStyle = p.town; g.fillRect(-68, -top, 122, top); g.fillStyle = p.shade; g.fillRect(-78, -top - 9, 146, 13); g.fillStyle = p.light; g.fillRect(-56, -top + 18, 98, 30); g.fillStyle = p.shade; g.font = '26px "League Gothic", Impact'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('DEPUTIES', -7, -top + 34); g.fillRect(-28, -64, 40, 64);
      world(h.x - 6, top + 8); g.save(); const a = h.aim || 0; man({ coat: '#2f6f8f', hat: '#5d3a1f' }); g.translate(-9, -48); g.rotate(a); limb([[0, 0], [-24, 0]], 8, '#2f6f8f'); stroke([[-20, -2], [-50, -2]], 7, INK); if (h.hit > .6) { const f = own.badge ? '#fff' : STAR; poly([[-50, -2], [-66, -14], [-64, -4], [-80, -2], [-64, 1], [-66, 11]], f); } g.restore(); if (own.badge) tag('×' + times('badge'), h.x - 6, 330);
    }
    if (h.type === 'camel') camel(h, p);
  }
  function camel(h) {
    const c = '#e9b46c', d = '#c98d45', t = V.time, op = h.open, chew = Math.sin(t * (op ? 26 : 5)) * (op ? 3.5 : 1.6), hx = -96 - op * 10, hy = -204 + op * 34 + Math.sin(t * 1.6) * 2; world(h.x + 20);
    for (const [a, b] of [[-46, -52], [-30, -24], [46, 40], [62, 68]]) limb([[a, -96], [b, -46], [b, 0]], 15, a === -30 || a === 62 ? d : c);
    limb([[84, -120], [98, -92], [94, -66]], 5, d); disc(94, -62, 7, INK);
    shape('M-72 -104Q-80 -140 -44 -146Q-22 -148 -14 -176Q8 -212 34 -176Q42 -152 72 -146Q98 -136 88 -100Q84 -76 40 -78L-34 -78Q-66 -78 -72 -104Z', c);
    if (!D.own.saddle) { shape('M-14 -150Q8 -182 40 -150L48 -100Q12 -90 -22 -100Z', '#c4322b'); for (let i = 0; i < 4; i++) poly([[-10 + i * 15, -116], [-3 + i * 15, -126], [4 + i * 15, -116], [-3 + i * 15, -106]], STAR); stroke([[-18, -136], [44, -136]], 4, STAR); }
    g.strokeStyle = INK; g.lineCap = 'round'; const neck = w => { g.lineWidth = w; g.beginPath(); g.moveTo(-56, -122); g.bezierCurveTo(-112, -112, -84, -166, hx + 16, hy + 12); g.stroke(); }; neck(38); g.strokeStyle = c; neck(30);
    g.save(); g.translate(hx, hy); g.rotate(-.12 - op * .5);
    limb([[14, -16], [22, -28]], 6, d); if (op) shape('M-6 12Q-30 26 -46 18Q-40 8 -10 4Z', d, 3.6);
    shape(`M20 -6Q18 -22 0 -20Q-28 -16 -48 -4Q-60 ${4 + chew} -48 ${12 + chew}Q-22 ${14 + chew * .5} 2 16Q20 14 20 -6Z`, c); disc(-47, 0, 2.6, INK); stroke([[-52, 7 + chew], [-30, 8 + chew * .6]], 3, INK);
    disc(-6, -7, 6.4, '#fff'); disc(-8, -6, 3.2, INK); g.fillStyle = d; g.fillRect(-14, -15, 16, 7.5); stroke([[-14, -7.5], [2, -7.5]], 3.2, INK); for (const q of [-13, -8, -3]) stroke([[q, -7], [q - 4, -2]], 2, INK); g.restore();
    // Hadji Ali, who has done this before. Extra camels come alone.
    const first = D.S && D.S.things ? D.S.things.find(q => q.type === 'camel') : null; if (!first || first.id === h.id) {
        world(h.x + 150); limb([[-8, 0], [-7, -30]], 13, '#e9e2cf'); limb([[10, 0], [8, -30]], 13, '#e9e2cf'); shape('M-22 -22L-17 -76Q0 -86 17 -76L22 -22Q0 -14 -22 -22Z', '#23685e'); stroke([[0, -78], [0, -24]], 3, INK); shape('M-20 -46Q0 -40 20 -46L20 -36Q0 -30 -20 -36Z', '#c4322b', 3); limb([[-14, -68], [-2, -52], [12, -56]], 9, '#2d8072'); limb([[14, -68], [2, -50], [-12, -55]], 9, '#23685e');
    shape('M-14 -84Q-15 -108 0 -108Q15 -108 14 -84Q0 -72 -14 -84Z', '#c98a5c', 3.6); disc(-7, -95, 2.3, INK); disc(3, -95, 2.3, INK); shape('M-13 -88Q0 -94 12 -88Q12 -72 0 -70Q-12 -72 -13 -88Z', '#2a1a14', 2.4); stroke([[-6, -83], [4, -83]], 2.4, '#c98a5c'); shape('M-18 -100Q-20 -124 2 -124Q20 -122 17 -102Q0 -108 -18 -100Z', PAPER, 3.6); stroke([[-15, -108], [14, -114]], 3, '#d8c9a6'); }
    if (D.own.saddle) tag('×' + times('saddle'), h.x + 6, 262);
  }
  function gate(S, p) {
    const x = S.gate; if (sx(x) > V.W + 300 || sx(x) < -500) return; const full = clamp(S.pile / S.need, 0, 1);
    if (S.broke) { world(x); for (const q of [0, 236]) limb([[q, 8], [q, -150 - q * .1]], 30, '#8a4a22'); return; }
    world(x + Math.sin(V.time * 60) * 2.5 * (full > .02 ? 1 : 0)); for (let i = 0; i < 6; i++) { g.fillStyle = INK; g.fillRect(18 + i * 34, -262, 36, 266); g.fillStyle = i % 2 ? '#9a5629' : '#b0652f'; g.fillRect(21 + i * 34, -258, 30, 260); } limb([[14, -60], [226, -60]], 16, '#7d421c'); limb([[14, -206], [226, -206]], 16, '#7d421c');
    for (const q of [6, 234]) limb([[q, 8], [q, -330]], 30, '#8a4a22'); limb([[-30, -330], [270, -330]], 26, '#8a4a22');
    shape('M-6 -310H246V-228H-6Z', PAPER, 5); g.save(); g.beginPath(); g.rect(-3, -307, 246, 76); g.clip(); g.fillStyle = STAR; g.fillRect(-3, -307, 246 * full, 76); g.restore();
    g.fillStyle = INK; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = '24px "League Gothic", Impact'; g.fillText('THIS GATE HOLDS', 120, -290); const t = short(S.need); g.save(); g.font = '40px "Alfa Slab One", Impact'; const w = g.measureText(t).width; g.translate(120, -254); g.scale(Math.min(1, 228 / w), 1); g.fillText(t, 0, 0); g.restore();
  }
  const short = v => { const m = Math.floor(Math.log10(v) / 3 + 1e-9); return m < 2 ? Math.round(v).toLocaleString('en-US') : (v / 1e3 ** m).toLocaleString('en-US', { maximumFractionDigits: 0 }) + ' ' + name(m); };

  /* ---------- the whole street, small, along the bottom ---------- */
  const TINY = { fire: .25, water: .23, fence: .27, gun: .13, camel: .155 };
  function road(S, p) {
    const x0 = 30, x1 = V.W - 34, y = H - 28, at = x => lerp(x0, x1, clamp((x - 150) / (S.gate - 150), 0, 1)); screen(); stroke([[x0, y], [x1, y]], 4, p.dirt);
    const me = at(S.cx); stroke([[x0, y], [me, y]], 4, p.weed);
    for (const h of S.things) { mini = { x: at(h.x), y: y - 1, s: TINY[h.type], at: h.x }; g.globalAlpha = h.x < S.cx - 60 ? .28 : 1; thing({ ...h, hit: 0, open: 0 }, p); } mini = null; g.globalAlpha = 1;
    screen(); g.fillStyle = S.broke ? p.dirt : INK; g.fillRect(x1 - 3, y - 27, 26, 29); if (!S.broke) { g.fillStyle = '#b0652f'; g.fillRect(x1, y - 21, 20, 21); g.fillStyle = STAR; const q = clamp(S.pile / S.need, 0, 1); g.fillRect(x1, y - 21 * q, 20, 21 * q); }
    const R = 15; g.save(); g.translate(me, y - 11); g.rotate(S.cx / 60); g.scale(R / 50, R / 50); g.drawImage(sprites(PAL.indexOf(p))[0], -66, -66); g.restore(); for (const e of [-4, 4]) { disc(me + e + 1, y - 12, 4.4, INK); disc(me + e + 1, y - 12, 3.4, '#fff'); disc(me + e + 2.2, y - 12, 1.7, INK); }
  }

  /* ---------- the sheriff, who says it's nothing ---------- */
  function sheriff(s) {
    if (sx(s.x) < -120 || sx(s.x) > V.W + 160) return; const run = s.fear, a = s.step, sw = Math.sin(a), panic = run > .75; world(s.x, (s.up || 0) + Math.abs(Math.sin(a)) * run * 12); if (s.tilt) g.rotate(s.tilt);
    g.save(); g.rotate(run * .1 * s.face); g.scale(s.face, 1); const L = 20 * Math.min(1, run + (s.walk ? .35 : 0));
    if (s.sit) {                                     // a chair, bent knees, and one seed on his palm
      limb([[-22, 0], [-20, -46], [-26, -112]], 7, '#7d421c'); limb([[22, 0], [20, -42]], 7, '#7d421c'); limb([[-24, -42], [24, -42]], 9, '#9a5629'); limb([[-25, -78], [-22, -78]], 6, '#7d421c');
      limb([[4, -48], [34, -47], [35, -2]], 12, '#4a3560'); limb([[-2, -46], [38, -44], [44, -2]], 12, '#5b4376'); for (const q of [35, 44]) shape(`M${q - 7} 1h22q0 -8 -10 -9l-12 -1z`, '#6b3818', 3);
    } else if (s.boat) { /* the boat hides them */ } else {
    limb([[-7, -44], [-9 - sw * L * .6, -22], [-10 - sw * L, 0]], 11, '#4a3560'); limb([[7, -44], [9 + sw * L * .6, -22], [10 + sw * L, 0]], 11, '#5b4376'); for (const q of [-10 - sw * L, 10 + sw * L]) shape(`M${q - 7} 1h20q0 -8 -9 -9l-11 -1z`, '#6b3818', 3); }
    shape('M-19 -42L-17 -98Q0 -108 17 -98L19 -42Q0 -36 -19 -42Z', '#8c5a2b'); shape('M-7 -101L7 -101L5 -44H-5Z', PAPER, 3); stroke([[-18, -46], [18, -46]], 7, INK); g.save(); g.translate(-11, -84); g.fillStyle = STAR; g.strokeStyle = INK; g.lineWidth = 2.4; g.beginPath(); for (let i = 0; i < 10; i++) { const r = i % 2 ? 4 : 9, q = i * Math.PI / 5 - Math.PI / 2; g.lineTo(Math.cos(q) * r, Math.sin(q) * r); } g.closePath(); g.fill(); g.stroke(); g.restore();
    if (s.sit) { limb([[-14, -92], [-22, -68], [6, -58]], 9, '#8c5a2b'); limb([[15, -92], [30, -72], [52, -84]], 9, '#8c5a2b'); shape('M50 -88Q60 -90 70 -86Q66 -78 54 -80Z', '#e8b088', 3); if (s.seed) { disc(61, -92, 4.6, INK); disc(61, -92, 3, '#ffb12e'); } }
    else if (s.boat) { limb([[-15, -92], [0, -72], [22, -74]], 9, '#8c5a2b'); limb([[15, -92], [24, -76], [26, -68]], 9, '#8c5a2b'); }
    else if (panic) { limb([[-15, -92], [-32, -112 + sw * 8], [-28, -140 - sw * 10]], 9, '#8c5a2b'); limb([[15, -92], [32, -112 - sw * 8], [28, -140 + sw * 10]], 9, '#8c5a2b'); disc(-28, -144 - sw * 10, 7, '#e8b088'); disc(28, -144 + sw * 10, 7, '#e8b088'); }
    else if (run > .15) { limb([[-15, -92], [-28, -74], [-14 - sw * 12, -62]], 9, '#8c5a2b'); limb([[15, -92], [28, -74], [16 + sw * 12, -62]], 9, '#8c5a2b'); }
    else { limb([[-15, -92], [-27, -72], [-8, -66]], 9, '#8c5a2b'); limb([[15, -92], [27, -72], [8, -70]], 9, '#8c5a2b'); }
    // long face in the shade of a very large hat
    shape('M-15 -104Q-17 -146 0 -146Q17 -146 16 -104Q15 -86 1 -84Q-14 -86 -15 -104Z', '#e8b088'); g.fillStyle = '#a5684a'; g.beginPath(); g.moveTo(-14, -142); g.lineTo(15, -142); g.lineTo(15.5, -120); g.lineTo(-14.5, -120); g.fill();
    const e = 3.2 + run * 2.4; disc(1, -126, e + 2, '#fff'); disc(12, -126, e + 1.4, '#fff'); disc(2 + s.look, -126, 2.3, INK); disc(12.6 + s.look, -126, 2.1, INK); shape('M4 -122Q16 -116 10 -110Q4 -108 2 -112', '#e8b088', 2.8);
    if (s.puff) { shape('M10 -103Q19 -104 19 -99Q19 -94 10 -95Z', '#c98262', 2.8); disc(4, -101, 5, '#eec09c'); } else if (panic) { g.fillStyle = INK; g.beginPath(); g.ellipse(6, -98, 6, 8 + sw * 2, 0, 0, TAU); g.fill(); } else stroke(run > .3 ? [[0, -99], [6, -102], [12, -99]] : [[1, -100], [12, -100]], 3, INK);
    g.translate(0, -(panic ? 14 + Math.abs(sw) * 10 : 0)); shape('M-42 -138Q-20 -146 0 -144Q24 -146 44 -140Q30 -130 0 -132Q-28 -130 -42 -138Z', '#d9a45b'); shape('M-19 -142Q-24 -186 -10 -184Q0 -176 10 -184Q24 -186 20 -142Q0 -138 -19 -142Z', '#d9a45b'); stroke([[-19, -148], [19, -148]], 7, '#7a3b1b'); g.restore();
  }
  const speak = s => { if (s.say && s.sayT > 0) bubble(s.say, s.x, 214); };
  function bubble(t, x, y) {
    screen(); const k = V.small ? 1.35 : 1; g.font = `700 ${25 * k}px "Old Standard TT", Georgia, serif`; const w = g.measureText(t).width + 34 * k, h = 44 * k, bx = clamp(sx(x) - w / 2, 10, V.W - w - 10), by = GROUND - y * V.z - h;
    g.lineJoin = 'round'; g.fillStyle = PAPER; g.strokeStyle = INK; g.lineWidth = 4; const tip = clamp(sx(x), bx + 24, bx + w - 24); g.beginPath(); g.roundRect(bx, by, w, h, 12); g.stroke(); g.fill(); g.beginPath(); g.moveTo(tip - 10, by + h - 2); g.lineTo(tip, by + h + 15); g.lineTo(tip + 11, by + h - 2); g.stroke(); g.beginPath(); g.moveTo(tip - 10, by + h - 4); g.lineTo(tip, by + h + 15); g.lineTo(tip + 11, by + h - 4); g.fill();
    g.fillStyle = INK; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(t, bx + w / 2, by + h / 2 + 1);
  }

  /* ---------- what is stuck in your branches ---------- */
  const STUCK = {
    shoe: () => { g.strokeStyle = INK; g.lineWidth = 13; g.beginPath(); g.arc(-20, 8, 13, .6, 2.55, true); g.stroke(); g.strokeStyle = '#b9c4cf'; g.lineWidth = 7.5; g.beginPath(); g.arc(-20, 8, 13, .6, 2.55, true); g.stroke(); },
    spring: () => { const q = []; for (let i = 0; i <= 28; i++) q.push([18 + i * 1.1 + Math.cos(i * .95) * 5, -14 - i * 1.1 + Math.sin(i * .95) * 5]); stroke(q, 7.5, INK); stroke(q, 3.6, '#dfe7ee'); },
    chicken: () => { g.save(); g.translate(-4, -36); shape('M-16 4Q-22 -12 -8 -14Q2 -30 14 -22Q18 -10 14 0Q8 12 -4 10Q-12 10 -16 4Z', '#fff', 3.4); poly([[13, -19], [24, -15], [13, -12]], '#ff9a1c'); poly([[4, -25], [7, -33], [10, -26], [14, -31], [14, -22]], '#e5251c'); disc(8, -17, 2.2, INK); const f = Math.sin(V.time * (V.wind > .3 ? 30 : 5)) * 6; shape(`M-10 -4Q-22 ${-14 + f} -18 ${2 + f}Q-10 6 -4 2Z`, '#f0e6d2', 3); g.restore(); },
    sack: () => { shape('M-38 14Q-46 34 -24 36Q-6 36 -12 16Q-18 8 -22 12Q-30 6 -38 14Z', '#cda66a', 3.4); disc(-26, 24, 3, INK); },
    match: () => { limb([[14, 20], [36, 34]], 4, '#f0dca8'); const f = 1 + Math.sin(V.time * 17) * .2; disc(38, 34, 8 * f, '#ff8a1c'); disc(38, 33, 4.5, '#ffe066'); },
    boot: () => { shape('M20 -2V16L16 24H42Q44 14 32 13V-2Z', '#6b3818', 3.4); },
    wire: () => { const q = []; for (let i = 0; i <= 40; i++) { const a = i / 40 * TAU; q.push([Math.cos(a) * 42, Math.sin(a) * 15 + 4]); } stroke(q, 6, INK); stroke(q, 2.6, '#c7d0d8'); for (let i = 0; i < 9; i++) { const a = i / 9 * TAU, x = Math.cos(a) * 42, y = Math.sin(a) * 15 + 4; stroke([[x - 4, y - 5], [x + 4, y + 5]], 2.6, INK); } },
    badge: () => { g.save(); g.translate(-24, -14); g.fillStyle = STAR; g.strokeStyle = INK; g.lineWidth = 3.4; g.beginPath(); for (let i = 0; i < 10; i++) { const r = i % 2 ? 6 : 14, q = i * Math.PI / 5 - Math.PI / 2; g.lineTo(Math.cos(q) * r, Math.sin(q) * r); } g.closePath(); g.stroke(); g.fill(); g.restore(); },
    saddle: () => { shape('M-26 -34Q-4 -22 26 -36Q30 -18 18 -12Q0 -6 -18 -12Q-32 -18 -26 -34Z', '#a04a22', 3.6); }
  };

  // Once there are more of you than fit on the screen, the rest are a mountain behind the town, and a wave that rolls over it
  function heap(m, back) {
    const S = D.S; if (!S || V.heap < .01) return; const set = sprites(m), tall = V.heap, ox = V.k * V.jx, oy = V.k * V.jy;
    const one = (x, y, R, a, i) => { if (x < -R || x > V.W + R) return; const s = R / 50 * V.k; g.setTransform(Math.cos(a) * s, Math.sin(a) * s, -Math.sin(a) * s, Math.cos(a) * s, V.k * x + ox, V.k * (GROUND - y) + oy); g.drawImage(set[i % 5], -66, -66); };
    if (back) {
      const top = lerp(-60, GROUND - 32, tall), foot = lerp(.25, .95, tall) * V.W, rows = V.low ? 4 : 6; for (let r = 0; r < rows; r++) { const u = 1 - r / rows, count = V.low ? 7 : 10; for (let i = 0; i < count; i++) { const q = i / (count - 1), R = lerp(70, 104, hash(i * 3 + r * 17)) * lerp(.7, 1.1, tall) * (V.low ? 1.3 : 1), x = q * foot * (1.05 - u * .4) - 40 + Math.sin(V.time * 2.2 + i * 2 + r) * 6, y = top * u * (1 - q * q * .82) - 30 + Math.sin(V.time * 3 + i * 1.3 + r * 2) * 9; one(x, y, R, V.time * (1.5 + hash(i + r) * .8) + i + r * 2, i + r); } }
      return;
    }
    const edge = sx(S.cx) - lerp(420, 175, tall), rows = 1 + Math.round(tall * 2); for (let r = rows - 1; r >= 0; r--) for (let i = 0; i < 9; i++) { const R = lerp(40, 58, hash(i + r * 13)) * (.8 + tall * .35); one(edge - i * 66 - r * 58 + Math.sin(V.time * 6 + i + r) * 7, r * 46 + R * .72 + Math.abs(Math.sin(V.time * 5 + i * 1.7 + r)) * 13, R, V.time * 5.4 + i * 1.3 + r, i + r); }
  }

  function weeds(m, p) {
    const S = D, n = S.n, set = sprites(m), k = V.k * V.z, ox = V.k * V.jx, oy = V.k * V.jy, base = V.k * GROUND; heap(m, false);
    if (n < 320 && !V.flat) { g.fillStyle = 'rgba(20,6,2,.2)'; for (let i = 0; i < n; i++) { const X = sx(S.X[i]); if (X < -40 || X > V.W + 40) continue; const s = clamp(1 - S.Y[i] / 520, .25, 1); world(S.X[i], -7); g.beginPath(); g.ellipse(0, 0, S.R[i] * s, 4.5 * s, 0, 0, TAU); g.fill(); } }
    for (let i = n - 1; i >= 0; i--) {
      const X = sx(S.X[i]); if (X < -60 || X > V.W + 60) continue; const r = S.R[i] * (i === 0 ? 1.5 : 1), a = S.A[i], s = k * r / 50, py = base - k * (S.Y[i] + r * .82) + oy;
      g.setTransform(Math.cos(a) * s, Math.sin(a) * s, -Math.sin(a) * s, Math.cos(a) * s, V.k * X + ox, py); g.drawImage(set[i % 5], -66, -66);
      if (S.LIT[i] > 0) { g.setTransform(k, 0, 0, k, V.k * X + ox, py); const f = r * (.9 + .25 * Math.sin(V.time * 30 + i)); poly([[-f * .7, 2], [-f * 1.6, -f * .7], [-f * .5, -f * .9], [-f * .5, -f * 1.7], [f * .4, -f * .9], [f * .8, 0]], i % 2 ? '#ff8a1c' : '#ffe066'); }
    }
    // eyes, for the ones in front
    for (let i = Math.min(n, 46) - 1; i >= 0; i--) {
      const X = sx(S.X[i]); if (X < -60 || X > V.W + 60) continue; const r = S.R[i] * (i === 0 ? 1.5 : 1), py = base - k * (S.Y[i] + r * .82) + oy, fall = clamp(-S.VY[i] / 700, 0, 1), up = clamp(S.VY[i] / 400, 0, 1);
      g.setTransform(k * r / 18, 0, 0, k * r / 18, V.k * X + ox, py); if (i === 0) for (const it in STUCK) if (S.own[it]) { g.save(); g.scale(.44, .44); STUCK[it](); g.restore(); }
      for (const e of [-4.6, 4.6]) { disc(e + 2, -1, 4.9 + fall * 1.2, INK); disc(e + 2, -1, 3.9 + fall * 1.2, '#fff'); disc(e + 3.1, -1 + fall * 1.6 - up * 1.4, 1.9, INK); if (S.VY[i] === 0) { g.fillStyle = '#fff'; g.fillStyle = INK; g.fillRect(e - 3, -6, 10, 3.6); } }
    }
  }

  /* ---------- dust, seeds, splinters ---------- */
  let bits = []; const MAXB = 420;
  const puff = (x, y, c, n, pow, r = 5, grav = 900) => { for (let i = 0; i < n && bits.length < MAXB; i++) { const a = -Math.PI * Math.random(), v = pow * (.4 + Math.random()); bits.push({ x, y, vx: Math.cos(a) * v, vy: -Math.sin(a) * v, r: r * (.5 + Math.random()), c, l: 1, g: grav, d: 1.2 + Math.random() }); } };
  const ring = (x, c, r = 90) => { if (bits.length < MAXB) bits.push({ ring: 1, x, y: 0, c, l: 1, r, d: 3.4, vx: 0, vy: 0, g: 0 }); };
  const shot = (h, x, y) => bits.push({ shot: 1, x: h.x - 60, y: 236, x2: x, y2: y, l: 1, d: 8, vx: 0, vy: 0, g: 0 });
  const text = (t, x, y, c = STAR, s = 1) => bits.push({ t, x, y, vx: 0, vy: 190, l: 1, d: 1.5, g: 120, c, r: s });
  function sparks(dt) {
    bits = bits.filter(b => (b.l -= dt * b.d) > 0);
    for (const b of bits) {
      b.x += b.vx * dt; b.vy -= b.g * dt; b.y += b.vy * dt; const f = V.p[b.c] || b.c;
      if (b.ring) { world(b.x, 0); g.strokeStyle = f; g.lineWidth = 9 * b.l; g.beginPath(); g.ellipse(0, 2, b.r * (1.25 - b.l) + 12, (b.r * (1.25 - b.l) + 12) * .2, 0, 0, TAU); g.stroke(); continue; }
      if (b.shot) { world(0, 0); stroke([[b.x, -b.y], [b.x2, -b.y2]], 5 * b.l, STAR); continue; }
      world(b.x, b.y); if (b.t) { g.globalAlpha = Math.min(1, b.l * 2); g.font = `${38 * b.r}px "Alfa Slab One", Impact`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.lineWidth = 9; g.strokeStyle = INK; g.strokeText(b.t, 0, 0); g.fillStyle = f; g.fillText(b.t, 0, 0); g.globalAlpha = 1; continue; }
      disc(0, 0, b.r * Math.min(1, b.l * 1.8), f);
    }
  }
  function streaks() {
    if (V.wind < .05) return; screen(); g.lineCap = 'round'; for (let i = 0; i < 15; i++) { const s = 900 + hash(i) * 900, x = ((V.time * s + hash(i + 3) * 1600) % (V.W + 500)) - 250, y = 40 + hash(i + 7) * (GROUND - 60) + Math.sin(V.time * 3 + i) * 10, l = 60 + hash(i + 1) * 130; g.strokeStyle = `rgba(255,255,255,${V.wind * (.35 + hash(i + 2) * .4)})`; g.lineWidth = 2 + hash(i + 5) * 3; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + l * .5, y - 7, x + l, y - 15); g.stroke(); }
  }
  function word() {
    const w = V.word; if (!w) return; const q = V.clock - w.t; if (q > 1.15) { V.word = null; return; }
    const inn = clamp(q / .13, 0, 1), out = clamp((q - .85) / .3, 0, 1), s = V.calm ? 1 : lerp(2.6, 1, 1 - (1 - inn) ** 3); if (V.calm && out > 0) { V.word = null; return; } screen(); g.save(); g.translate(V.W / 2 + out * out * V.W, GROUND * .47); g.rotate(-.07); g.scale(s, s); g.globalAlpha = inn;
    g.font = '100px "Alfa Slab One", Impact, serif'; const m = g.measureText(w.s).width, k = Math.min(1.9, V.W * .9 / m); g.scale(k, k); g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.strokeStyle = INK; g.lineWidth = 16; g.fillStyle = INK; g.strokeText(w.s, 3, 7); g.strokeText(w.s, 0, 0); g.fillStyle = PAPER; g.fillText(w.s, 0, 0); g.restore();
  }

  function world1(m, S, man1) { const p = V.p = pal(m); backdrop(p, S); if (S) { for (const h of S.things) if (h.type === 'gun') thing(h, p); gate(S, p); if (man1) sheriff(man1); for (const h of S.things) if (h.type !== 'gun') thing(h, p); } weeds(m, p); if (man1) speak(man1); if (S) road(S, p); }
  // a posed picture: its own weeds, its own colours, its own size. The game's view is put back afterwards.
  function still(ctx, w, h, view, paint) {
    const keep = { ...V }, kh = H, kg = GROUND, kd = D; g = ctx; Object.assign(V, { x: 0, z: 1, shake: 0, punch: 0, jx: 0, jy: 0, word: null, wipe: null, heap: 0, wind: 0, small: false, low: false }, view); D = view.weeds || kd; V.k = Math.min(h / 540, w / 520); V.W = w / V.k; H = h / V.k; GROUND = H - 108; V.p = pal(V.mark);
    paint({ p: V.p, W: V.W, H, GROUND, g: ctx, world1, number, heap, sheriff, speak, weeds, bubble, screen, sprites, thing, building, backdrop, man }); Object.assign(V, keep); H = kh; GROUND = kg; D = kd;
  }
  function frame(ctx, dt, S, man1, real = dt) {
    g = ctx; V.time += dt; V.clock += real;           // the world can freeze while the big word lands const sh = V.calm ? 0 : V.shake; V.jx = (Math.random() - .5) * sh; V.jy = (Math.random() - .5) * sh; V.shake *= Math.exp(-dt * 9); V.punch *= Math.exp(-dt * 10);
    world1(V.wipe ? V.wipe.from : V.mark, S, man1);
    if (V.wipe) {                                   // the new colours open like an iris from where you are
      const q = (V.clock - V.wipe.t) / .42; if (q >= 1) { V.wipe = null; world1(V.mark, S, man1); } else { screen(); g.save(); g.beginPath(); g.arc(V.wipe.x, V.wipe.y, q * q * V.W * 1.15 + 20, 0, TAU); g.clip(); world1(V.mark, S, man1); g.restore(); screen(); g.strokeStyle = PAPER; g.lineWidth = 16 * (1 - q) + 2; g.beginPath(); g.arc(V.wipe.x, V.wipe.y, q * q * V.W * 1.15 + 20, 0, TAU); g.stroke(); }
    }
    sparks(dt); streaks(); word();
  }
  const milestone = (m, S) => { V.wipe = V.calm ? null : { from: V.mark, t: V.clock, x: sx(S.cx), y: GROUND - S.cy * V.z }; V.mark = m; V.word = { s: name(m).toUpperCase(), t: V.clock }; };
  const shout = t => { V.word = { s: t, t: V.clock }; };
  return { V, get H() { return H; }, get GROUND() { return GROUND; }, fit(w, h) { V.k = Math.min(h / 540, w / 520); V.W = w / V.k; H = h / V.k; GROUND = H - 108; }, PAL, name, rows, STUCK, frame, milestone, shout, puff, ring, shot, text, sx, commas, short, pal, clear: () => { bits = []; V.word = V.wipe = null; }, use: c => { g = c; }, shape, limb, stroke, disc, poly, INK, PAPER, STAR, sprites, still, hash };
})();
