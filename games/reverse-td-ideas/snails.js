// The Slowest War: your dead are your walls, and the floor is edible.
// The archer always shoots whatever stands closest to him. A shell can take it, a snail can't.
const Snails = (() => {
  const W = 720, H = 440, GROUND = 366;
  const INK = '#3a2214', PAGE = '#efe1bb', RED = '#c23b22', BLUE = '#2b4ba0', GREEN = '#4c7f55', GOLD = '#d6a02f', SKIN = '#d9b48a';
  const SHELLS = [RED, BLUE, GOLD, GREEN];
  const R = { count: 8, speed: 40, reach: 292, reload: 1.5, aim: .55, bites: 5, chew: .85, extra: 3, every: 2.1, hp: 1 };

  let snails = [], towers = [], arrows = [], crumbs = [], left = 0, sent = 0, spawn = 0, state = 'wait', over = 0, t = 0, seen = {};
  const el = {};

  /* ---------- the monk ---------- */
  const LINES = {
    wait: 'They are at the edge of the page again.',
    start: 'They are at the edge of the page again. I have drawn an archer.',
    shell: 'One is down, and the rest are hiding behind it. Who teaches them this?',
    tink: 'The arrows do nothing when they sit still.',
    chew: 'They have reached the wall. They are eating the page.',
    fall: 'They ate the floor from under him. I am drawing another one. Taller.',
    win: 'Page lost. I turn to a clean one. This morning I looked for them before I looked at the sky.',
    lose: 'The page holds. It is very quiet in here now.'
  };
  let text = LINES.wait, typed = text.length;
  const write = k => { if (seen[k]) return; seen[k] = 1; text = LINES[k]; typed = 0; el.log.textContent = 'The monk writes: ' + text; };

  /* ---------- ground: holes dip, shells are climbed ---------- */
  const holes = () => towers.filter(w => w.gone > 0);
  const floor = x => { let y = GROUND; for (const h of holes()) { const d = (x - h.x) / 62; if (Math.abs(d) < 1) y += 46 * Math.cos(d * Math.PI / 2) * clamp(h.gone * 3, 0, 1); } return y; };
  const lump = (x, me) => { let b = 0; for (const s of snails) if (s !== me && (s.dead || s.tuck > .5) && Math.abs(s.x - x) < 37) b = Math.max(b, 37 * Math.sqrt(1 - ((s.x - x) / 37) ** 2)); return b; };
  const rideY = (x, me) => floor(x) - lump(x, me);

  function begin() {
    snails = []; arrows = []; crumbs = []; sent = 0; left = R.count; spawn = 0; over = 0; t = 0; seen = {}; state = 'play';
    towers = [tower(424, 104, BLUE)];
    write('start'); el.go.textContent = 'Start again'; tell();
  }
  const tower = (x, h, col, quick = 1) => ({ x, h, col, reload: R.reload * quick, drawn: 0, cool: 1.6, aim: 0, bites: 0, gone: 0, shake: 0 });
  const tell = () => { el.left.textContent = state === 'wait' ? R.count + ' snails' : left + snails.filter(s => !s.dead && !s.out).length + ' snails left'; };

  function tick(dt) {
    t += dt;
    if (state !== 'play') { if (state === 'done') over += dt; }
    if (state === 'play' && left > 0 && (spawn -= dt) <= 0) {
      if (!snails.some(s => !s.dead && s.x < 26)) { snails.push({ x: -36, col: SHELLS[(sent) % 4], hp: R.hp, tuck: 0, want: 0, walk: Math.random() * 6, hit: 0, darts: [], flag: sent % 3 === 0 }); sent++; left--; spawn = R.every; }
    }
    const foe = towers.find(w => !w.gone);
    for (const s of snails) {
      s.hit = Math.max(0, s.hit - dt * 3);
      if (s.dead) { s.tuck = 1; continue; }
      s.tuck = clamp(s.tuck + (s.want ? 1 : -1) * dt * 6, 0, 1);
      if (s.tuck > .05) continue;
      const stopAt = foe && foe.drawn >= 1 ? foe.x - 62 : foe ? foe.x - 100 : 1e9;
      if (s.x < stopAt) { s.x += R.speed * dt; s.walk += dt; s.chew = 0; }
      else if (foe && foe.drawn >= 1) {
        write('chew'); s.chew = (s.chew || 0) + dt;
        if (s.chew > R.chew) { s.chew = 0; foe.bites++; foe.shake = 1; crumble(foe.x - 34, GROUND + 4, 7); if (foe.bites >= R.bites) topple(foe); }
      }
      if (s.x > W + 40 && !s.out) { s.out = 1; }
    }
    snails = snails.filter(s => !s.out);
    for (const w of towers) {
      w.shake = Math.max(0, w.shake - dt * 3);
      if (w.gone) { w.gone += dt; continue; }
      if (w.drawn < 1) { w.drawn = Math.min(1, w.drawn + dt / 1.5); continue; }
      if (state !== 'play') continue;
      const mark = snails.filter(s => s.x < w.x - 20 && s.x > w.x - R.reach && s.x > 4).sort((a, b) => b.x - a.x)[0];
      w.aim = mark ? clamp(w.aim + dt / R.aim, 0, 1) : Math.max(0, w.aim - dt * 2);
      w.cool -= dt;
      if (mark && w.cool <= 0 && w.aim >= 1) {
        const y = rideY(mark.x, mark) - 24, from = [w.x - 34, GROUND - w.h - 30];
        arrows.push({ a: from, b: [mark.x + 4, y], s: mark, q: 0, long: Math.hypot(from[0] - mark.x, from[1] - y) / 620 }); w.cool = w.reload; w.aim = 0;
      }
    }
    for (const a of arrows) if ((a.q += dt / a.long) >= 1 && !a.done) {
      a.done = 1; const s = a.s, dir = Math.atan2(a.b[1] - a.a[1], a.b[0] - a.a[0]);
      if (s.dead || s.tuck > .4) { if (s.darts.length < 7) s.darts.push([(Math.random() - .5) * 20, -26 + (Math.random() - .5) * 18, dir]); if (!s.dead) write('tink'); }
      else if (--s.hp <= 0) { s.dead = 1; s.hit = 1; s.darts.push([2, -28, dir]); crumble(s.x, rideY(s.x, s) - 10, 5); write('shell'); }
      else { s.hit = 1; s.darts.push([-6, -30, dir]); }
      tell();
    }
    arrows = arrows.filter(a => a.q < 1);
    crumbs = crumbs.filter(b => (b.life -= dt * 1.2) > 0); for (const b of crumbs) { b.vy += 700 * dt; b.x += b.vx * dt; b.y += b.vy * dt; }
    if (state === 'play' && !left && !snails.some(s => !s.dead) && towers.some(w => !w.gone)) { state = 'done'; write('lose'); el.say.innerHTML = 'Out of snails. Try tucking the front one just before the arrow lands, and let the others climb over it.'; }
  }
  const crumble = (x, y, n) => { for (let i = 0; i < n; i++) crumbs.push({ x, y, vx: (Math.random() - .5) * 170, vy: -90 - Math.random() * 170, r: 2 + Math.random() * 4, life: 1 }); };
  function topple(w) {
    w.gone = .01; crumble(w.x, GROUND, 16);
    snails.forEach(s => s.chew = 0);
    if (towers.length === 1) { write('fall'); towers.push(tower(642, 128, RED, .8)); left += R.extra; el.say.innerHTML = 'He draws a new one every time you eat the old one. Three more snails crawl in to help.'; }
    else { state = 'done'; snails.forEach(s => s.want = 0); write('win'); el.say.innerHTML = 'You ate your way off the page. In the full game the next page is a new place, and he has had all night to draw.'; }
    tell();
  }
  function poke(x, y) {
    if (state !== 'play') return;
    const s = snails.filter(s => !s.dead && Math.hypot(s.x - x, rideY(s.x, s) - 24 - y) < 48).sort((a, b) => Math.abs(a.x - x) - Math.abs(b.x - x))[0];
    if (s) s.want = s.want ? 0 : 1;
  }

  /* ---------- pictures ---------- */
  function shell(c, col, r = 23) {
    c.fillStyle = col; c.strokeStyle = INK; c.lineWidth = 2.6; c.lineCap = c.lineJoin = 'round';
    c.beginPath(); c.arc(0, 0, r, 0, TAU); c.fill(); c.stroke();
    c.save(); c.beginPath(); c.arc(0, 0, r - 1, 0, TAU); c.clip();
    c.fillStyle = 'rgba(40,16,8,.2)'; c.beginPath(); c.arc(5, 9, r, 0, Math.PI); c.fill(); c.restore();
    c.strokeStyle = PAGE; c.lineWidth = 4.4; const path = () => { c.beginPath(); for (let i = 0; i <= 46; i++) { const a = -.5 + i / 46 * TAU * 2.1, q = (r - 3) * (1 - i / 50); c.lineTo(Math.cos(a) * q - (r - q) * .12, Math.sin(a) * q); } c.stroke(); };
    path(); c.strokeStyle = INK; c.lineWidth = 1.7; path();
  }
  function snail(c, x, y, rot, s, now) {
    const k = 1 - ease(s.tuck), wave = Math.sin((s.walk || 0) * 7), chew = s.chew ? Math.sin(s.chew * 22) * 3 : 0;
    c.save(); c.translate(x, y); c.rotate(rot * k);
    if (s.hit) c.translate(Math.sin(s.hit * 26) * 3 * s.hit, 0);
    c.lineCap = c.lineJoin = 'round';
    if (k > .02) {
      c.save(); c.scale(.25 + k * .75, .4 + k * .6);
      c.fillStyle = SKIN; c.strokeStyle = INK; c.lineWidth = 2.4;
      const hx = 40 + wave * 1.5 + chew, hy = -23 + chew * .6;
      for (const [dx, lean] of [[-4, -5], [5, 4]]) { const ex = hx + dx + lean, ey = hy - 25 + Math.sin(now * 2 + dx + x) * 2; c.beginPath(); c.moveTo(hx + dx, hy - 6); c.quadraticCurveTo(hx + dx, hy - 16, ex, ey); c.stroke(); disc(c, ex, ey, 3.9, INK); disc(c, ex + 1, ey - 1, 1.2, PAGE); }
      c.fillStyle = SKIN; c.beginPath(); c.moveTo(-42, 0); c.quadraticCurveTo(-30, -10 - wave * 2, -8, -11); c.lineTo(18, -13); c.quadraticCurveTo(26, -30, hx, hy - 11); c.quadraticCurveTo(hx + 13, hy - 6, hx + 9, hy + 6); c.quadraticCurveTo(hx + 1, hy + 13, 38 + wave * 2, -4); c.quadraticCurveTo(38, 0, 32, 0); c.closePath(); c.fill(); c.stroke();
      line(c, [[hx + 2, hy + 4], [hx + 8, hy + 2]], 1.8, INK); c.restore();
    }
    const sy = lerp(-23, -31, k);
    if (s.flag && !s.dead) { c.save(); c.translate(-8, sy - 18); c.rotate(-.12); line(c, [[0, 4], [0, -34]], 2.6, INK); c.fillStyle = s.col === GOLD ? RED : GOLD; c.strokeStyle = INK; c.lineWidth = 1.8; c.beginPath(); c.moveTo(0, -34); c.lineTo(-25, -29 + Math.sin(now * 4 + x) * 2); c.lineTo(-17, -24); c.lineTo(-25, -18 + Math.sin(now * 4 + x) * 2); c.lineTo(0, -16); c.closePath(); c.fill(); c.stroke(); c.restore(); }
    c.save(); c.translate(-4, sy); c.rotate(s.dead ? .5 : wave * .03 * k); if (s.dead) c.globalAlpha = .92; shell(c, s.col); c.restore();
    for (const [dx, dy, a] of s.darts || []) { c.save(); c.translate(dx - 4, dy + (sy + 27)); c.rotate(a); dart(c, -26); c.restore(); }
    c.restore();
  }
  const dart = (c, x) => { line(c, [[x, 0], [x + 25, 0]], 2.2, INK); line(c, [[x - 1, -4], [x + 5, 0], [x - 1, 4]], 2, RED); };

  function keep(c, w, now) {
    const { x, h } = w, fall = w.gone ? ease(clamp(w.gone / 1.1, 0, 1)) : 0;
    if (fall >= 1) return;
    c.save();
    c.beginPath(); c.rect(x - 130, 0, 260, GROUND + 3 + (w.gone ? 44 * clamp(w.gone * 3, 0, 1) : 0)); c.clip();
    c.translate(x + Math.sin(w.shake * 30) * 3 * w.shake, GROUND + fall * (h + 90)); c.rotate(fall * .5 + w.bites * -.018);
    if (w.drawn < 1) { c.beginPath(); c.rect(-90, -(h + 90) * w.drawn, 200, h + 90); c.clip(); }
    c.lineCap = c.lineJoin = 'round'; c.strokeStyle = INK; c.lineWidth = 2.6;
    // the archer
    const scared = clamp(w.bites / 3 + (w.gone ? 1 : 0), 0, 1), pull = ease(w.aim || 0), shiver = scared ? Math.sin(now * 40) * scared * 1.4 : 0;
    c.save(); c.translate(shiver, -h - 8);
    c.fillStyle = w.col; c.beginPath(); c.moveTo(-15, 8); c.quadraticCurveTo(-17, -24, 0, -25); c.quadraticCurveTo(17, -24, 15, 8); c.closePath(); c.fill(); c.stroke();
    disc(c, -2, -37, 14.5, '#b8b4ab'); c.beginPath(); c.arc(-2, -37, 14.5, 0, TAU); c.stroke();
    oval(c, -5, -36, 8.6, 10, '#f0cfa8'); c.lineWidth = 1.6; c.beginPath(); c.ellipse(-5, -36, 8.6, 10, 0, 0, TAU); c.stroke();
    disc(c, -9, -37, 1.6, INK); disc(c, -2.5, -37, 1.6, INK); c.lineWidth = 1.7; c.beginPath(); scared > .5 ? c.arc(-6, -29, 2.6, 0, TAU) : c.arc(-6, -33, 4, .5, 2.4); c.stroke();
    // bow
    c.save(); c.translate(-8, -14); c.rotate(-.42);
    c.strokeStyle = INK; c.lineWidth = 3.6; c.beginPath(); c.arc(6, 0, 31, Math.PI * .68, Math.PI * 1.32); c.stroke();
    const q = lerp(-13, 7, pull); line(c, [[-11, -26], [q, 0], [-11, 26]], 1.4, INK); if (pull > .05) { line(c, [[q, 0], [q - 32, 0]], 2.2, INK); }
    c.restore();
    line(c, [[2, -16], [-10, -10], [-30, -2]], 5.5, INK); line(c, [[2, -16], [-10, -10], [-30, -2]], 2.6, w.col);
    c.restore();
    // the wall
    c.fillStyle = '#cfc4a8'; c.strokeStyle = INK; c.lineWidth = 2.8;
    c.beginPath(); c.moveTo(-33, 0); c.lineTo(-30, -h + 12); c.lineTo(-39, -h + 8); c.lineTo(-39, -h - 13); c.lineTo(-23, -h - 13); c.lineTo(-23, -h - 3); c.lineTo(-8, -h - 3); c.lineTo(-8, -h - 13); c.lineTo(8, -h - 13); c.lineTo(8, -h - 3); c.lineTo(23, -h - 3); c.lineTo(23, -h - 13); c.lineTo(39, -h - 13); c.lineTo(39, -h + 8); c.lineTo(30, -h + 12); c.lineTo(33, 0); c.closePath(); c.fill(); c.stroke();
    c.fillStyle = 'rgba(58,34,20,.13)'; c.beginPath(); c.moveTo(12, 0); c.lineTo(11, -h + 8); c.lineTo(39, -h + 8); c.lineTo(30, -h + 12); c.lineTo(33, 0); c.fill();
    c.lineWidth = 1.3; for (let r = 0, y = -12; y > -h + 14; y -= 14, r++) { for (let i = -2; i <= 2; i++) { const bx = i * 14 + (r % 2 ? 7 : 0); if (Math.abs(bx) < 25 && (r * 7 + i * 3) % 4) { c.beginPath(); c.moveTo(bx - 5, y); c.lineTo(bx + 5, y); c.lineTo(bx + 5, y + 6); c.stroke(); } } }
    c.fillStyle = INK; c.beginPath(); c.roundRect(-4.5, -h * .62, 9, 28, 5); c.fill();
    c.restore();
    if (w.drawn < 1 && !w.gone) quill(c, x + Math.sin(now * 17) * 30, GROUND - (h + 60) * w.drawn);
  }
  function quill(c, x, y) {
    c.save(); c.translate(x, y); c.rotate(.5); c.lineCap = c.lineJoin = 'round';
    c.fillStyle = '#fbf6e6'; c.strokeStyle = INK; c.lineWidth = 1.8;
    c.beginPath(); c.moveTo(0, 0); c.lineTo(4, -20); c.bezierCurveTo(-12, -50, -6, -86, 16, -108); c.bezierCurveTo(26, -78, 24, -44, 8, -20); c.closePath(); c.fill(); c.stroke();
    line(c, [[0, 0], [6, -24], [14, -98]], 1.4, INK); c.restore();
  }

  // The painted bar the whole war is fought on, with ivy growing from it.
  function bar(c) {
    c.save();
    c.beginPath(); c.rect(0, 0, W, H); for (const h of holes()) bite(c, h); c.clip('evenodd');
    const seg = [[BLUE, 128], [RED, 110], [BLUE, 146], [RED, 120], [BLUE, 126], [RED, 90]]; let x = 28;
    c.fillStyle = GOLD; c.strokeStyle = INK; c.lineWidth = 2; c.beginPath(); c.roundRect(20, 150, 15, GROUND - 134, 7); c.fill(); c.stroke();
    c.fillStyle = BLUE; c.fillRect(24, 190, 7, 60); c.fillStyle = RED; c.fillRect(24, 262, 7, 60);
    c.fillStyle = GOLD; c.beginPath(); c.roundRect(20, GROUND, 720, 15, 7); c.fill(); c.stroke();
    for (const [col, w] of seg) { c.fillStyle = col; c.fillRect(x + 8, GROUND + 3.5, w - 12, 8); c.strokeStyle = PAGE; c.lineWidth = 1.2; c.beginPath(); for (let i = 0; i <= w - 20; i += 3) c.lineTo(x + 12 + i, GROUND + 7.5 + Math.sin(i * .28) * 2); c.stroke(); x += w; }
    for (let i = 0; i < 11; i++) {
      const sx = 56 + i * 60, s = 1, bend = 16 + (i * 7) % 9;
      c.strokeStyle = INK; c.lineWidth = 1.8; c.beginPath(); c.moveTo(sx, GROUND + 15); c.bezierCurveTo(sx + s * 4, GROUND + 30, sx + s * bend, GROUND + 28, sx + s * (bend + 7), GROUND + 44); c.stroke();
      leaf(c, sx + s * (bend + 8), GROUND + 47, s * .4, [RED, GOLD, BLUE, GREEN][i % 4]); disc(c, sx + s * 3, GROUND + 33, 4, GOLD); c.lineWidth = 1.3; c.beginPath(); c.arc(sx + s * 3, GROUND + 33, 4, 0, TAU); c.stroke();
    }
    c.restore();
  }
  const leaf = (c, x, y, a, f) => { c.save(); c.translate(x, y); c.rotate(a); c.fillStyle = f; c.strokeStyle = INK; c.lineWidth = 1.6; c.beginPath(); c.moveTo(0, -9); c.quadraticCurveTo(5, -8, 9, -10); c.quadraticCurveTo(8, 0, 11, 5); c.quadraticCurveTo(4, 5, 0, 13); c.quadraticCurveTo(-4, 5, -11, 5); c.quadraticCurveTo(-8, 0, -9, -10); c.quadraticCurveTo(-5, -8, 0, -9); c.fill(); c.stroke(); c.restore(); };
  function bite(c, h) {
    const k = clamp(h.gone * 3, 0, 1), n = 9; c.moveTo(h.x - 64 * k, GROUND - 5);
    for (let i = 0; i < n; i++) { const a = Math.PI - (i + 1) / n * Math.PI, b = Math.PI - (i + .5) / n * Math.PI; c.quadraticCurveTo(h.x + Math.cos(b) * 78 * k, GROUND - 5 + Math.sin(b) * 72 * k, h.x + Math.cos(a) * 64 * k, GROUND - 5 + Math.sin(a) * 58 * k); }
    c.closePath();
  }

  function pageText(c, dt) {
    const F = '600 27px "Grenze Gotisch", serif', x0 = 152, wide = 536; c.font = F; c.textAlign = 'left'; c.textBaseline = 'alphabetic';
    typed = Math.min(text.length, typed + dt * 34);
    const rows = []; let row = '';
    for (const w of text.split(' ')) { if (c.measureText(row + w).width > wide) { rows.push(row); row = ''; } row += w + ' '; } rows.push(row);
    let n = Math.floor(typed), px = x0, py = 62;
    c.strokeStyle = 'rgba(194,59,34,.28)'; c.lineWidth = 1; for (let i = 0; i < 4; i++) { c.beginPath(); c.moveTo(x0 - 4, 70 + i * 35); c.lineTo(692, 70 + i * 35); c.stroke(); }
    rows.forEach((r, i) => { const part = r.slice(0, Math.max(0, n)); n -= r.length; if (!part) return; c.fillStyle = INK; c.fillText(part, x0, 62 + i * 35); px = x0 + c.measureText(part).width; py = 62 + i * 35; });
    if (typed < text.length) quill(c, px + 2, py - 2);
  }
  function initial(c, now) {
    c.save(); c.translate(24, 28); c.lineWidth = 2.6; c.strokeStyle = INK;
    c.fillStyle = GOLD; c.fillRect(0, 0, 112, 112); c.strokeRect(0, 0, 112, 112); c.fillStyle = BLUE; c.fillRect(8, 8, 96, 96); c.lineWidth = 1.6; c.strokeRect(8, 8, 96, 96);
    c.strokeStyle = '#7d9be0'; c.lineWidth = 1.5; for (const [x, y, r, a] of [[24, 24, 9, 0], [88, 24, 9, 2], [24, 88, 9, 4], [88, 88, 9, 1]]) { c.beginPath(); for (let i = 0; i < 26; i++) { const q = i / 26; c.lineTo(x + Math.cos(a + q * 9) * r * (1 - q), y + Math.sin(a + q * 9) * r * (1 - q)); } c.stroke(); }
    words(c, 'T', 57, 60, '700 104px UnifrakturCook, "Grenze Gotisch", serif', INK); words(c, 'T', 54, 57, '700 104px UnifrakturCook, "Grenze Gotisch", serif', PAGE); c.restore();
  }

  function scene(c, dt, now) {
    tick(dt);
    // under the page: the next page
    c.fillStyle = '#16275c'; c.fillRect(0, 0, W, H);
    c.save(); c.beginPath(); c.rect(0, 0, W, H); for (const h of holes()) bite(c, h); c.clip('evenodd');
    c.fillStyle = PAGE; c.fillRect(0, 0, W, H);
    for (const [x, y, r] of [[0, 440, 260], [720, 0, 300], [720, 440, 200], [0, 0, 170]]) { const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, 'rgba(158,108,44,.34)'); g.addColorStop(1, 'rgba(158,108,44,0)'); c.fillStyle = g; c.fillRect(0, 0, W, H); }
    c.restore();
    for (const h of holes()) { c.strokeStyle = '#b99a5e'; c.lineWidth = 3; c.beginPath(); bite(c, h); c.save(); c.clip(); c.stroke(); c.restore(); }
    initial(c, now); pageText(c, dt);
    bar(c);
    towers.forEach(w => keep(c, w, now));
    const show = state === 'wait' ? [{ x: 74, col: BLUE, tuck: 0, walk: now * .5, darts: [] }, { x: 176, col: RED, tuck: 0, walk: now * .5 + 2, darts: [], flag: 1 }, { x: 282, col: GOLD, tuck: 0, walk: now * .5 + 4, darts: [] }] : snails;
    // shells first, so whoever climbs is drawn on top
    [...show].sort((a, b) => (b.dead || b.tuck > .5 ? 1 : 0) - (a.dead || a.tuck > .5 ? 1 : 0)).forEach(s => {
      const y = rideY(s.x, s), rot = Math.atan2(rideY(s.x + 13, s) - rideY(s.x - 13, s), 26); snail(c, s.x, y, clamp(rot, -.9, .9), s, now);
    });
    for (const a of arrows) { const q = a.q, x = lerp(a.a[0], a.b[0], q), y = lerp(a.a[1], a.b[1], q) - Math.sin(q * Math.PI) * 20; c.save(); c.translate(x, y); c.rotate(Math.atan2(a.b[1] - a.a[1] - Math.cos(q * Math.PI) * 60, a.b[0] - a.a[0])); dart(c, -13); c.restore(); }
    for (const b of crumbs) disc(c, b.x, b.y, b.r, '#e2cf9f');
  }

  function mount() {
    el.say = $('s-say'); el.go = $('s-go'); el.left = $('s-left'); el.log = $('s-log');
    towers = [Object.assign(tower(560, 116, BLUE), { drawn: 1 })];
    const cv = $('s-cv'), st = stage(cv, W, H, scene);
    el.go.addEventListener('click', begin);
    cv.addEventListener('pointerdown', e => { if (state === 'wait') return begin(); poke(...st.at(e)); });
    cv.addEventListener('keydown', e => { if (e.key !== ' ' && e.key !== 'Enter') return; e.preventDefault(); if (state !== 'play') return begin(); const f = snails.filter(s => !s.dead).sort((a, b) => b.x - a.x)[0]; if (f) f.want = f.want ? 0 : 1; });
    tell();
  }
  return { mount, R, snail, keep, GROUND, tick, begin, poke, state: () => ({ state, left, bites: towers.map(w => w.bites), gone: towers.map(w => w.gone > 0), snails: snails.map(s => ({ x: Math.round(s.x), hp: s.hp, dead: !!s.dead, want: s.want })), arrows: arrows.length }), peek: () => ({ snails, towers, arrows }) };
})();
