// You Just Got Here: nobody gets hurt, they just won't let go.
// Each relative can hold one person at a time. Your family has four tricks and until ten o'clock.
const Family = (() => {
  const W = 720, H = 440, FLOOR = 388;
  const WALL = '#f6c487', WALL2 = '#efb673', TEAL = '#17605f', TEAL2 = '#0f4a4c', WOOD = '#5a2620', RUG = '#b22a3c', GOLD = '#efb343', CREAM = '#fff1d9', INK = '#2a1520', NIGHT = '#141d42';
  const SKIN = '#e2ab84', SKIN2 = '#cf9470';
  const R = { walk: 38, follow: 52, limit: 34, dash: .75, dashFast: 5, kid: 4.5, cry: [2, 1.3, .8], mom: 9, dad: 7.5, rush: 3, teen: 95, tug: 1.2, grace: 1 };

  const LINES = {
    aunt: ['One more cup!', 'You haven’t touched the dates!', 'Sit, sit!'],
    uncle: ['So, in 1994…', 'Did I tell you about the goat?', 'No no, wait, it gets better.'],
    gran: ['Take this. And this.', 'You’re so thin!', 'Leaving? At this hour?']
  };
  const CRY = {
    aunt: ['Oh, poor thing! Go, go.', 'Again? Give her to me.', 'She’s fine. Sit down.'],
    uncle: ['Quick, take her home!', 'Mine cried louder.', 'As I was saying…'],
    gran: ['My little one!', 'She’s hungry. I have soup.', 'Babies cry. Sit.']
  };
  let people, hosts, state = 'wait', t = 0, cries = 0, rush = 0, cool, honk = 0;
  const el = {};
  const get = id => people.find(p => p.id === id);

  function reset() {
    people = [{ id: 'kid', x: 168 }, { id: 'dad', x: 124 }, { id: 'mom', x: 74 }, { id: 'teen', x: 28 }].map(p => ({ ...p, by: null, dash: 0, grace: 0, step: Math.random() * 6, home: 0, job: null, cry: 0 }));
    hosts = [{ id: 'aunt', x: 262 }, { id: 'uncle', x: 402 }, { id: 'gran', x: 536 }].map(h => ({ ...h, has: null, stun: 0, say: '', n: 0, talk: 0, lost: 0, step: 0 }));
    t = 0; cries = 0; rush = 0; honk = 0; cool = { kid: 0, mom: 0, dad: 0, teen: 0 };
  }
  function begin() { reset(); state = 'play'; el.go.textContent = 'Start again'; el.say.innerHTML = SAY.play; buttons(); }
  const SAY = {
    wait: 'Get everyone to the car before ten, when dinner is served. Once a relative has you, <b>they don’t let go by themselves</b>. Tap a trick to use it.',
    play: 'Each relative can only hold one person. So who do you let them have?',
    win: () => `Everyone’s in the car. You said goodbye at nine, and it is ${clockText()}. In the full game that was one house, and the next one has already seen your headlights.`,
    lose: 'Ten o’clock. Dinner is on the table and there is a plate with your name on it. You’re staying.'
  };
  const clockText = () => '9:' + String(Math.min(59, Math.round(t / R.limit * 60))).padStart(2, '0');

  function trick(id) {
    if (state === 'wait' || state === 'done') return begin();
    const p = get(id); if (cool[id] > 0) return;
    if (id === 'kid') { if (p.by || p.home) return; p.dash = R.dash; cool.kid = R.kid; }
    if (id === 'mom') {
      const n = Math.min(cries, 2); cries++; p.cry = 1.8; cool.mom = R.mom;
      hosts.forEach(h => { const had = h.has; free(h, ''); h.stun = R.cry[n]; if (had || Math.abs(h.x - p.x) < 170) { h.say = CRY[h.id][n]; h.talk = 2.2; } });
    }
    if (id === 'dad') { rush = R.rush; cool.dad = R.dad; p.shout = 2; }
    if (id === 'teen') {
      const held = people.filter(q => q.by); if (!held.length || p.job) return;
      p.job = held.sort((a, b) => Math.abs(a.x - p.x) - Math.abs(b.x - p.x))[0]; p.home = 0; p.tug = 0;
    }
    buttons();
  }
  function free(h, line) { const p = h.has; if (!p) return; p.by = null; p.grace = R.grace; h.has = null; h.lost = 1; if (line) { h.say = line; h.talk = 1.6; } }

  function tick(dt) {
    if (state === 'done') { honk += dt; hosts.forEach(h => h.talk = Math.max(0, h.talk - dt)); people.forEach(p => { if (p.by) p.step += 0; }); return; }
    if (state !== 'play') return;
    t += dt; rush = Math.max(0, rush - dt);
    for (const k in cool) cool[k] = Math.max(0, cool[k] - dt);
    for (const h of hosts) { h.stun = Math.max(0, h.stun - dt); if (!h.has) h.talk = Math.max(0, h.talk - dt); }
    // whoever loses a guest follows them down the hall
    for (const h of hosts) if (h.lost && !h.has && h.stun <= 0) {
      const q = people.filter(p => !p.home && !p.by && p.id !== 'teen' && p.x > h.x - 60).sort((a, b) => a.x - b.x)[0];
      if (q && q.x + 34 > h.x && h.x < 588 && !hosts.some(o => o !== h && o.x > h.x && o.x - h.x < 52)) { h.x += R.follow * dt; h.step += dt * 6; }
    }
    for (const p of people) {
      p.grace = Math.max(0, p.grace - dt); p.cry = Math.max(0, p.cry - dt); p.shout = Math.max(0, (p.shout || 0) - dt);
      if (p.home) continue;
      if (p.job) {                                     // the teen goes back for someone
        const q = p.job; if (!q.by) { p.job = null; continue; }
        const goal = q.x - 26, d = goal - p.x;
        if (Math.abs(d) > 4) { p.x += Math.sign(d) * Math.min(Math.abs(d), R.teen * dt); p.step += dt * 12; p.back = d < 0; }
        else if ((p.tug += dt) > R.tug) { free(q.by, 'Already?!'); q.grace = R.grace * 1.25; p.job = null; }
        continue;
      }
      p.back = false;
      if (p.by) continue;
      const v = R.walk * (p.id === 'teen' ? 1.1 : 1) * (p.dash > 0 ? R.dashFast : 1) * (rush > 0 ? 1.85 : 1);
      p.dash = Math.max(0, p.dash - dt); p.x += v * dt; p.step += dt * (v / 9);
      if (p.x > 630) { p.x = 630; p.home = 1; continue; }
      if (p.id === 'teen' || p.dash > 0 || p.grace > 0) continue;
      const h = hosts.find(h => !h.has && h.stun <= 0 && Math.abs(h.x - 40 - p.x) < 13);
      if (h) { h.has = p; p.by = h; p.x = h.x - 40; h.say = LINES[h.id][h.n++ % 3]; h.talk = 9; }
    }
    if (people.every(p => p.home)) { state = 'done'; end('win'); }
    else if (t >= R.limit) { state = 'done'; end('lose'); }
    buttons();
  }
  function end(k) { el.won = k === 'win'; el.say.innerHTML = k === 'win' ? SAY.win() : SAY.lose; hosts.forEach(h => { if (k === 'win') { h.say = ['Call when you arrive!', 'I didn’t finish!', 'You forgot the rice!'][hosts.indexOf(h)]; h.talk = 4; } }); }
  function buttons() {
    if (!el.kid) return;
    for (const id of ['kid', 'mom', 'teen', 'dad']) {
      const p = get(id), b = el[id], full = { kid: R.kid, mom: R.mom, dad: R.dad, teen: 1 }[id];
      const idle = state === 'play' && (cool[id] > 0 || (id === 'kid' && (p.by || p.home)) || (id === 'teen' && (p.job || !people.some(q => q.by))));
      if (b.classList.contains('off') !== !!idle) b.classList.toggle('off', !!idle);
      b.style.setProperty('--c', (state === 'play' ? cool[id] / full : 0).toFixed(3));
    }
  }

  /* ---------- pictures ---------- */
  const gown = (c, w, h, f, waist = .3) => { c.fillStyle = f; c.beginPath(); c.moveTo(-w / 2, 0); c.bezierCurveTo(-w * .46, -h * .4, -w * waist, -h * .55, -w * waist, -h + 9); c.quadraticCurveTo(-w * waist, -h - 1, 0, -h - 1); c.quadraticCurveTo(w * waist, -h - 1, w * waist, -h + 9); c.bezierCurveTo(w * waist, -h * .55, w * .46, -h * .4, w / 2, 0); c.closePath(); c.fill(); };
  const feet = (c, step, w, f = INK) => { const a = Math.sin(step) * 4; oval(c, -w * .2 + a, 1 - Math.max(0, Math.cos(step)) * 3, 8.5, 4.6, f); oval(c, w * .2 - a, 1 - Math.max(0, -Math.cos(step)) * 3, 8.5, 4.6, f); };
  const arm = (c, pts, w, f, hand = SKIN) => { line(c, pts, w, f); const e = pts[pts.length - 1]; disc(c, e[0], e[1], w * .56, hand); };
  const eyes = (c, x, y, gap, dir, sleepy, r = 2.5) => { for (const s of [-1, 1]) { disc(c, x + s * gap + dir * 2, y, r, INK); if (sleepy) { c.fillStyle = sleepy; c.fillRect(x + s * gap + dir * 2 - 4, y - 5, 8, 4.4); line(c, [[x + s * gap + dir * 2 - 4, y - .6], [x + s * gap + dir * 2 + 4, y - .6]], 1.6, INK); } } };
  const blush = (c, x, y, gap) => { for (const s of [-1, 1]) oval(c, x + s * gap, y, 4.2, 2.8, 'rgba(222,92,70,.38)'); };

  const DRAW = {
    kid(c, p, now) {
      const run = p.dash > 0, mad = p.by; c.save(); if (run) c.rotate(.16);
      feet(c, p.step * 1.6, 34, '#7a2f22');
      gown(c, 36, 40, '#f07f37', .33); c.fillStyle = CREAM; c.fillRect(-14, -24, 28, 5);
      const fl = run ? Math.sin(now * 30) * 2 : 0;
      if (mad) { arm(c, [[-11, -32], [-19, -24], [-20, -15]], 7, '#f07f37'); arm(c, [[11, -32], [22, -36], [30, -40]], 7, '#f07f37'); }
      else { arm(c, [[-11, -32], [-22, -36 + fl], [-31, -40 + fl]], 7, '#f07f37'); arm(c, [[11, -32], [22, -36 - fl], [31, -40 - fl]], 7, '#f07f37'); }
      disc(c, 0, -57, 18, SKIN); c.fillStyle = '#3b2018'; c.beginPath(); c.arc(0, -60, 18.5, Math.PI * .98, Math.PI * 2.02); c.quadraticCurveTo(8, -66, 3, -72); c.quadraticCurveTo(-6, -64, -18.5, -60); c.fill(); line(c, [[2, -77], [6, -86]], 4, '#3b2018');
      eyes(c, 0, -55, 6.5, 1); blush(c, 1, -49, 11);
      c.strokeStyle = INK; c.lineWidth = 2.2; c.beginPath(); mad ? c.arc(2, -43, 4.5, Math.PI * 1.15, Math.PI * 1.85) : c.arc(2, -50, 5.5, .2, Math.PI - .2); c.stroke(); c.restore();
    },
    dad(c, p, now) {
      feet(c, p.step, 44); gown(c, 48, 84, '#274a7c', .34);
      c.fillStyle = CREAM; c.beginPath(); c.moveTo(-7, -84); c.lineTo(9, -84); c.lineTo(3, -50); c.closePath(); c.fill(); c.fillStyle = '#c33a45'; c.beginPath(); c.moveTo(-1, -82); c.lineTo(5, -82); c.lineTo(4, -58); c.lineTo(1, -54); c.closePath(); c.fill();
      arm(c, [[-14, -74], [-21, -56], [-17, -40]], 10, '#1f3d69');
      const j = p.shout > 0 ? Math.sin(now * 34) * 7 : Math.sin(now * 3 + p.step) * 1.5, up = p.shout > 0 ? -22 : 0;
      arm(c, [[14, -74], [27, -66 + up * .4], [31, -80 + up]], 10, '#274a7c');
      c.save(); c.translate(32, -85 + up); c.rotate(j * .05); c.strokeStyle = '#d9d9e2'; c.lineWidth = 2.4; c.beginPath(); c.arc(0, -4, 5, 0, TAU); c.stroke(); line(c, [[2, 0], [5, 12]], 3, '#d9d9e2'); line(c, [[-2, 0], [-5, 11]], 3, GOLD); c.restore();
      disc(c, 1, -100, 18, SKIN); c.fillStyle = '#23181c'; c.beginPath(); c.moveTo(-18, -98); c.bezierCurveTo(-22, -124, 14, -128, 20, -106); c.bezierCurveTo(10, -112, -4, -112, -10, -108); c.lineTo(-13, -96); c.closePath(); c.fill();
      eyes(c, 3, -101, 6.5, 1, p.by ? SKIN : ''); c.fillStyle = '#23181c'; c.beginPath(); c.ellipse(5, -92, 10, 4, 0, Math.PI, TAU); c.fill();
      if (p.shout > 0) oval(c, 6, -88, 4, 4.5, '#7a1f24');
    },
    mom(c, p, now) {
      feet(c, p.step, 44); gown(c, 52, 82, '#3f7f60', .31); c.fillStyle = GOLD; for (let i = -2; i <= 2; i++) { c.beginPath(); c.moveTo(i * 9, -14); c.lineTo(i * 9 + 4.5, -8); c.lineTo(i * 9, -2); c.lineTo(i * 9 - 4.5, -8); c.fill(); }
      // scarf and face
      c.fillStyle = '#f3d9d2'; c.beginPath(); c.arc(1, -98, 21, 0, TAU); c.fill(); c.beginPath(); c.moveTo(-19, -96); c.quadraticCurveTo(-22, -72, -12, -70); c.lineTo(16, -70); c.quadraticCurveTo(22, -78, 21, -96); c.fill();
      oval(c, 4, -97, 13.5, 15.5, SKIN); eyes(c, 5, -98, 5.6, 1, p.by ? SKIN : ''); blush(c, 5, -91, 9); c.strokeStyle = INK; c.lineWidth = 2; c.beginPath(); p.by ? line(c, [[2, -87], [9, -87]], 2, INK) : c.arc(6, -90, 4, .3, 2.6); c.stroke();
      // the baby
      const k = p.cry > 0 ? 1 : 0, w = k ? Math.sin(now * 30) * 2 : Math.sin(now * 2) * .6;
      c.save(); c.translate(12 + w, -56); c.rotate(-.2); oval(c, 0, 4, 21, 13.5, '#ffd84d'); disc(c, 13, -4, 11, SKIN); c.strokeStyle = '#ffd84d'; c.lineWidth = 5; c.beginPath(); c.arc(13, -4, 11.5, Math.PI * .7, Math.PI * 1.75); c.stroke();
      if (k) { oval(c, 15, 0, 5.4, 5.8, '#7a1f24'); line(c, [[8, -7], [12, -6]], 1.8, INK); line(c, [[17, -7], [21, -9]], 1.8, INK); for (const s of [-1, 1]) for (let i = 0; i < 2; i++) { const q = (now * 2 + i * .5) % 1; disc(c, 14 + s * (8 + q * 20), -7 - Math.sin(q * 3) * 12, 2.6 * (1 - q * .5), '#6fc3e8'); } }
      else { line(c, [[9, -4], [12, -4]], 1.8, INK); line(c, [[17, -4], [20, -4]], 1.8, INK); }
      c.restore(); arm(c, [[-13, -70], [-15, -50], [2, -45]], 9.5, '#377357'); arm(c, [[14, -68], [27, -54], [22, -44]], 9.5, '#3f7f60');
      if (k) { c.strokeStyle = CREAM; c.lineWidth = 3.4; for (let i = 0; i < 5; i++) { const a = -2.5 + i * .5, r = 38 + (now * 60 + i * 9) % 16; c.beginPath(); c.moveTo(24 + Math.cos(a) * r, -62 + Math.sin(a) * r); c.lineTo(24 + Math.cos(a) * (r + 9), -62 + Math.sin(a) * (r + 9)); c.stroke(); } }
    },
    teen(c, p, now) {
      c.save(); if (p.back) c.scale(-1, 1);
      feet(c, p.step, 38, '#efe9f5'); gown(c, 42, 74, '#6d4aa0', .35);
      disc(c, 0, -88, 20, '#5a3b89'); oval(c, 4, -87, 13, 15, SKIN); c.fillStyle = '#1f1626'; c.beginPath(); c.moveTo(-9, -92); c.quadraticCurveTo(2, -108, 17, -94); c.quadraticCurveTo(12, -88, 2, -90); c.quadraticCurveTo(-4, -84, -9, -80); c.fill();
      const pull = p.job && p.tug > 0;
      if (!pull) { c.globalAlpha = .35; c.fillStyle = '#9fe7ff'; c.beginPath(); c.moveTo(23, -62); c.lineTo(-4, -80); c.lineTo(14, -74); c.fill(); c.globalAlpha = 1; }
      eyes(c, 7, -85, 5, 1, SKIN, 2.2); line(c, [[6, -77], [12, -77]], 2, INK);
      arm(c, [[-13, -64], [-17, -48], [-11, -36]], 9, '#5a3b89');
      if (pull) arm(c, [[13, -64], [26, -58], [38, -52]], 9, '#6d4aa0'); else { arm(c, [[13, -64], [19, -50], [24, -58]], 9, '#6d4aa0'); c.save(); c.translate(26, -64); c.rotate(-.3); box(c, -4, -9, 7, 16, 2, '#11131d'); box(c, -4.6, -8, 2, 14, 1, '#9fe7ff'); c.restore(); }
      c.restore();
    },
    aunt(c, h, now) {
      const hold = h.has, lean = h.stun > 0 ? .1 : hold ? -.05 : 0; c.save(); c.rotate(lean); feet(c, h.step, 48); gown(c, 62, 88, '#d99a22', .3);
      c.fillStyle = '#b8751b'; for (let r = 0; r < 4; r++) for (let i = -2; i <= 2; i++) if (Math.abs(i) * 9 < 25 - r * 4) disc(c, i * 11 + (r % 2 ? 5 : 0), -9 - r * 14, 2.6, '#b8751b');
      disc(c, 6, -122, 11, '#3a2030'); disc(c, 0, -106, 20, '#3a2030'); oval(c, -4, -104, 14.5, 16.5, SKIN2); eyes(c, -5, -105, 6, -1); blush(c, -5, -97, 10); c.strokeStyle = '#a52a3a'; c.lineWidth = 2.6; c.beginPath(); c.arc(-6, -99, 5.5, .15, Math.PI - .15); c.stroke(); disc(c, 11, -96, 3, GOLD);
      arm(c, [[14, -76], [27, -62], [20, -50]], 10, '#c98c1c', SKIN2);
      // coffee pot, long spout
      c.save(); c.translate(22, -46); c.rotate(-.08 + Math.sin(now * 2) * .03); c.fillStyle = GOLD; c.beginPath(); c.moveTo(-9, 12); c.quadraticCurveTo(-13, -4, -5, -10); c.lineTo(-6, -17); c.quadraticCurveTo(-22, -20, -25, -8); c.quadraticCurveTo(-18, -12, -11, -4); c.lineTo(-5, -10); c.lineTo(5, -10); c.quadraticCurveTo(13, -4, 9, 12); c.closePath(); c.fill(); c.beginPath(); c.moveTo(-6, -17); c.lineTo(0, -30); c.lineTo(6, -17); c.closePath(); c.fill(); disc(c, 0, -31, 2.6, GOLD); c.strokeStyle = '#8a5a14'; c.lineWidth = 3; c.beginPath(); c.arc(11, -3, 8, -1.3, 1.5); c.stroke(); c.restore();
      const rx = hold ? -34 : -26, ry = hold ? -62 : -52; arm(c, [[-14, -76], [-24, -62], [rx, ry]], 10, '#d99a22', SKIN2); box(c, rx - 7, ry - 9, 11, 9, 3, CREAM);
      c.strokeStyle = 'rgba(255,255,255,.75)'; c.lineWidth = 2.2; for (let i = 0; i < 2; i++) { c.beginPath(); for (let q = 0; q <= 8; q++) c.lineTo(rx - 4 + i * 5 + Math.sin(q * .9 + now * 3 + i) * 2, ry - 12 - q * 2.2); c.stroke(); } c.restore();
    },
    uncle(c, h, now) {
      const talk = h.has ? 1 : .25, g = Math.sin(now * 7) * 9 * talk; c.save(); c.rotate(h.stun > 0 ? .1 : 0); feet(c, h.step, 52);
      c.fillStyle = '#6a4a35'; c.beginPath(); c.moveTo(-26, 0); c.bezierCurveTo(-46, -34, -38, -78, -20, -88); c.quadraticCurveTo(0, -96, 20, -88); c.bezierCurveTo(34, -76, 32, -30, 26, 0); c.closePath(); c.fill();
      c.fillStyle = CREAM; c.beginPath(); c.moveTo(-12, -90); c.bezierCurveTo(-30, -60, -30, -30, -14, -8); c.lineTo(2, -8); c.bezierCurveTo(-4, -40, 0, -70, 8, -90); c.closePath(); c.fill(); for (let i = 0; i < 4; i++) disc(c, -17 + i, -26 - i * 15, 2, '#6a4a35');
      oval(c, 0, -110, 18, 19, SKIN2); c.fillStyle = '#d8d4d0'; c.beginPath(); c.arc(9, -112, 14, -.9, 1.5); c.quadraticCurveTo(14, -106, 10, -118); c.fill(); eyes(c, -5, -112, 6.5, -1); line(c, [[-17, -121 - talk * Math.abs(g) * .2], [-9, -120]], 4, '#d8d4d0'); line(c, [[-3, -120], [5, -121 - talk * Math.abs(g) * .2]], 4, '#d8d4d0');
      if (h.has) oval(c, -7, -95, 5, 2.5 + Math.abs(Math.sin(now * 11)) * 4, '#7a1f24');
      c.fillStyle = '#eceae6'; for (const s of [-1, 1]) { c.beginPath(); c.moveTo(-7, -106); c.bezierCurveTo(-7 + s * 10, -110, -7 + s * 19, -104, -7 + s * 24, -96); c.bezierCurveTo(-7 + s * 14, -97, -7 + s * 6, -97, -7, -101); c.fill(); }
      arm(c, [[18, -78], [36, -72 - g * .5], [44, -92 - g]], 11, '#5b3e2c', SKIN2);
      h.has ? arm(c, [[-20, -78], [-34, -68], [-38, -58]], 11, '#6a4a35', SKIN2) : arm(c, [[-20, -78], [-36, -72 + g * .5], [-42, -88 + g]], 11, '#6a4a35', SKIN2); c.restore();
    },
    gran(c, h, now) {
      const w = Math.sin(now * 3) * .03; c.save(); c.rotate(h.stun > 0 ? .1 : -.03); feet(c, h.step, 44); gown(c, 58, 64, '#a8476c', .34);
      for (const [x, y] of [[-14, -10], [6, -14], [18, -6], [-6, -28], [10, -34], [-10, -46]]) { for (let i = 0; i < 5; i++) disc(c, x + Math.cos(i * 1.257) * 3.2, y + Math.sin(i * 1.257) * 3.2, 2.1, '#f3b6c4'); disc(c, x, y, 1.8, GOLD); }
      c.fillStyle = CREAM; c.beginPath(); c.arc(1, -82, 20, 0, TAU); c.fill(); c.beginPath(); c.moveTo(-17, -78); c.quadraticCurveTo(-14, -56, 0, -54); c.quadraticCurveTo(18, -56, 20, -80); c.fill(); oval(c, -4, -80, 13.5, 14.5, SKIN2);
      c.strokeStyle = INK; c.lineWidth = 2; for (const s of [-1, 1]) { c.beginPath(); c.arc(-6 + s * 6.4, -82, 5.4, 0, TAU); c.stroke(); disc(c, -7 + s * 6.4, -82, 2, INK); } blush(c, -5, -74, 10); c.beginPath(); c.arc(-6, -75, 4.5, .2, Math.PI - .2); c.stroke();
      c.save(); c.translate(-26, -40); c.rotate(w); for (let i = 0; i < 4; i++) { const o = Math.sin(now * 3 + i * .7) * i * .8; box(c, -17 + o, -15 - i * 14, 34, 11, 3, ['#8fd0c4', '#f4e2b8', '#8fd0c4', '#f7b48a'][i]); box(c, -19 + o, -17 - i * 14, 38, 5, 2.5, ['#2f7f86', '#d9822b', '#2f7f86', '#b8323f'][i]); } c.restore();
      arm(c, [[-14, -52], [-22, -36], [-36, -40]], 9.5, '#96406a', SKIN2); arm(c, [[14, -52], [8, -36], [-10, -39]], 9.5, '#a8476c', SKIN2); c.restore();
    }
  };

  let said = [];                                        // bubbles already placed in this picture
  function bubble(c, s, x, y) {
    const k = c.canvas.clientWidth < 520 ? 1.55 : 1;      // readable on a phone too
    c.font = `600 ${15.5 * k}px "Schibsted Grotesk", sans-serif`; const w = c.measureText(s).width + 24 * k, bx = clamp(x - w / 2, 8, W - w - 8), y0 = y;
    while (said.some(b => bx < b[0] + b[1] + 4 && bx + w + 4 > b[0] && Math.abs(y - b[2]) < 37 * k)) y -= 4;
    said.push([bx, w, y]);
    if (y < y0 - 12) line(c, [[x, y], [x, y0 + 6]], 3, '#fff');
    c.fillStyle = '#fff'; c.beginPath(); c.roundRect(bx, y - 32 * k, w, 32 * k, 11 * k); c.fill(); c.beginPath(); c.moveTo(x - 8, y - 2); c.lineTo(x + 2, y + 11); c.lineTo(x + 9, y - 2); c.fill();
    words(c, s, bx + w / 2, y - 15 * k, c.font, INK);
  }

  function room(c, now) {
    c.fillStyle = WALL; c.fillRect(0, 0, W, H);
    c.fillStyle = WALL2; for (let x = 20; x < 600; x += 40) for (let y = 34, r = 0; y < 250; y += 36, r++) { const X = x + (r % 2 ? 20 : 0); c.beginPath(); c.moveTo(X, y - 7); c.quadraticCurveTo(X + 1.5, y - 1.5, X + 7, y); c.quadraticCurveTo(X + 1.5, y + 1.5, X, y + 7); c.quadraticCurveTo(X - 1.5, y + 1.5, X - 7, y); c.quadraticCurveTo(X - 1.5, y - 1.5, X, y - 7); c.fill(); }
    // lamps
    for (const x of [192, 470]) { const g = c.createRadialGradient(x, 92, 6, x, 92, 120); g.addColorStop(0, 'rgba(255,243,196,.85)'); g.addColorStop(1, 'rgba(255,243,196,0)'); c.fillStyle = g; c.fillRect(x - 120, 0, 240, 220); c.fillStyle = '#8a4a1f'; c.fillRect(x - 3, 98, 6, 22); c.fillStyle = CREAM; c.beginPath(); c.moveTo(x - 17, 100); c.lineTo(x - 10, 74); c.lineTo(x + 10, 74); c.lineTo(x + 17, 100); c.fill(); }
    // family pictures
    for (const [x, y, w, h, f] of [[54, 66, 64, 78, '#7fb3a8'], [222, 62, 50, 44, '#e98b5b'], [372, 64, 50, 66, '#8c9fd0'], [520, 74, 58, 48, '#d6b14a']]) { box(c, x - 5, y - 5, w + 10, h + 10, 3, '#7b3d22'); c.fillStyle = f; c.fillRect(x, y, w, h); c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip(); c.fillStyle = INK; const n = w > 60 ? 1 : 2; for (let i = 0; i < n; i++) { const px = x + w * (i + 1) / (n + 1); c.globalAlpha = .75; disc(c, px, y + h * .46, h * .15, INK); c.beginPath(); c.ellipse(px, y + h * 1.02, h * .27, h * .4, 0, 0, TAU); c.fill(); } c.restore(); }
    // panelling and floor
    c.fillStyle = TEAL; c.fillRect(0, 262, 604, 90); c.fillStyle = '#0d3f41'; c.fillRect(0, 256, 604, 8); c.strokeStyle = TEAL2; c.lineWidth = 3; for (let x = 14; x < 590; x += 74) c.strokeRect(x, 278, 58, 58);
    c.fillStyle = WOOD; c.fillRect(0, 348, W, 92); c.fillStyle = '#7a3a2c'; c.fillRect(0, 348, W, 5);
    // the runner
    c.fillStyle = RUG; c.fillRect(0, 366, 612, 52); c.fillStyle = CREAM; c.fillRect(0, 370, 612, 3); c.fillRect(0, 411, 612, 3);
    for (let x = 18; x < 612; x += 36) { c.fillStyle = GOLD; c.beginPath(); c.moveTo(x, 377); c.lineTo(x + 15, 392); c.lineTo(x, 407); c.lineTo(x - 15, 392); c.fill(); c.fillStyle = TEAL2; c.beginPath(); c.moveTo(x, 383); c.lineTo(x + 9, 392); c.lineTo(x, 401); c.lineTo(x - 9, 392); c.fill(); c.fillStyle = CREAM; c.fillRect(x - 2, 390, 4, 4); }
    for (let y = 367; y < 418; y += 5) line(c, [[612, y], [619, y]], 1.6, CREAM);
    // outside
    c.fillStyle = NIGHT; c.fillRect(612, 88, 108, 264); for (const [x, y] of [[640, 112], [668, 140], [700, 108], [650, 176], [690, 190], [710, 160]]) disc(c, x, y, 1.5, '#fff'); disc(c, 690, 132, 11, '#ffe9ad'); disc(c, 685, 129, 10, NIGHT);
    c.fillStyle = '#27325f'; c.fillRect(612, 330, 108, 24);
    car(c, now);
    c.fillStyle = '#7b3d22'; c.fillRect(602, 78, 12, 276); c.fillRect(602, 78, 118, 12); c.fillStyle = '#5a2620'; c.fillRect(612, 90, 4, 262);
    c.fillStyle = WALL; c.fillRect(614, 0, 106, 78);
    // shoes by the door
    for (const [x, f, s] of [[574, '#2a1520', 1], [592, '#2a1520', 1], [566, '#c33a45', .7], [584, '#efe9f5', .9]]) { c.save(); c.translate(x, 362); c.scale(s, s); c.fillStyle = f; c.beginPath(); c.moveTo(-8, 0); c.lineTo(-8, -7); c.quadraticCurveTo(-2, -6, 2, -3); c.quadraticCurveTo(9, -2, 9, 0); c.fill(); c.restore(); }
    // the clock
    const a = clamp(t / R.limit, 0, 1), late = a > .75 && state === 'play'; c.save(); c.translate(322, 82); if (late) c.rotate(Math.sin(now * 26) * .05);
    disc(c, 0, 0, 33, '#7b3d22'); disc(c, 0, 0, 27, CREAM); c.fillStyle = 'rgba(195,58,69,.28)'; c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, 27, -Math.PI / 2 + a * TAU, Math.PI * 1.5); c.fill();
    for (let i = 0; i < 12; i++) { const q = i / 12 * TAU; line(c, [[Math.cos(q) * 21, Math.sin(q) * 21], [Math.cos(q) * 24, Math.sin(q) * 24]], 2, INK); }
    const hr = Math.PI + a * TAU / 12, mn = -Math.PI / 2 + a * TAU; line(c, [[0, 0], [Math.cos(hr) * 13, Math.sin(hr) * 13]], 4, INK); line(c, [[0, 0], [Math.cos(mn) * 20, Math.sin(mn) * 20]], 2.8, '#c33a45'); disc(c, 0, 0, 3, INK); c.restore();
  }
  function car(c, now) {
    const go = state === 'done' && el.won ? Math.max(0, honk - 1.4) ** 2 * 90 : 0, on = people.filter(p => p.home).length, y = 318 + (on && state === 'play' ? Math.sin(now * 40) * .6 : 0);
    c.save(); c.beginPath(); c.rect(612, 88, 108, 264); c.clip(); c.translate(664 + go, y);
    if (on || state === 'done') { c.fillStyle = 'rgba(255,233,160,.35)'; c.beginPath(); c.moveTo(42, -8); c.lineTo(120, -30); c.lineTo(120, 26); c.closePath(); c.fill(); }
    c.fillStyle = CREAM; c.beginPath(); c.moveTo(-50, 18); c.lineTo(-50, -6); c.quadraticCurveTo(-48, -40, -30, -42); c.lineTo(14, -42); c.quadraticCurveTo(26, -40, 34, -14); c.quadraticCurveTo(50, -12, 50, 0); c.lineTo(50, 18); c.closePath(); c.fill();
    c.fillStyle = '#2c3a72'; c.beginPath(); c.moveTo(-43, -10); c.quadraticCurveTo(-42, -34, -29, -35); c.lineTo(11, -35); c.quadraticCurveTo(20, -33, 27, -10); c.closePath(); c.fill();
    c.save(); c.clip(); ['mom', 'kid', 'teen', 'dad'].forEach((id, i) => { const p = get(id); if (!p.home) return; const x = [-34, -16, -1, 14][i], f = { mom: '#f3d9d2', kid: '#3b2018', teen: '#5a3b89', dad: '#23181c' }[id]; disc(c, x, -20, 9, f); disc(c, x + 2, -18, 6.6, SKIN); disc(c, x + 4, -19, 1.2, INK); }); c.restore();
    c.fillStyle = CREAM; c.fillRect(-8, -36, 3, 28); c.fillStyle = '#c33a45'; c.fillRect(-50, 4, 100, 4); disc(c, 45, 0, 4, '#ffe9a0');
    for (const x of [-28, 28]) { disc(c, x, 18, 11, INK); disc(c, x, 18, 4.5, '#8b90a5'); } c.restore();
  }

  function scene(c, dt, now) {
    tick(dt); room(c, now); said = [];
    const put = (who, x, y) => { c.save(); c.translate(x, y); oval(c, 0, 3, 25, 5, 'rgba(30,8,16,.28)'); DRAW[who.id](c, who, now); c.restore(); };
    hosts.forEach(h => put(h, h.x, FLOOR - 9));
    [...people].filter(p => !p.home).sort((a, b) => (b.id === 'teen') - (a.id === 'teen')).forEach(p => {
      const bob = !p.by && state === 'play' ? Math.abs(Math.sin(p.step)) * 2.5 : 0; put(p, p.x, FLOOR + 14 - bob);
      if (p.id === 'dad' && p.shout > 0) bubble(c, 'I’m starting the car!', p.x, 268);
    });
    hosts.forEach((h, i) => { if (h.talk > 0 && h.say) bubble(c, h.say, h.x - 6, [232, 206, 258][i]); });
    if (rush > 0 && !calm.matches) people.forEach(p => { if (!p.home && !p.by) for (let i = 0; i < 3; i++) line(c, [[p.x - 34 - i * 5, FLOOR - 20 - i * 18], [p.x - 50 - i * 5 - Math.sin(now * 20 + i) * 5, FLOOR - 20 - i * 18]], 3, 'rgba(255,255,255,.7)'); });
  }

  function mount() {
    ['say', 'go', 'kid', 'mom', 'teen', 'dad'].forEach(k => el[k] = $('f-' + k));
    reset(); el.say.innerHTML = SAY.wait;
    const cv = $('f-cv'), st = stage(cv, W, H, scene);
    el.go.addEventListener('click', begin);
    ['kid', 'mom', 'teen', 'dad'].forEach(k => el[k].addEventListener('click', () => trick(k)));
    cv.addEventListener('pointerdown', e => { if (state !== 'play') return state === 'wait' ? begin() : 0; const [x, y] = st.at(e), p = people.filter(p => !p.home && Math.abs(p.x - x) < 30 && y > 250).sort((a, b) => Math.abs(a.x - x) - Math.abs(b.x - x))[0]; if (p) trick(p.id); });
    buttons();
  }
  return { mount, R, DRAW, tick, begin, trick, state: () => ({ state, t: +t.toFixed(1), won: el.won, home: people.filter(p => p.home).length, held: people.filter(p => p.by).map(p => p.id + '@' + p.by.id), cool: { ...cool } }), peek: () => ({ people, hosts, cool, state, t }) };
})();
