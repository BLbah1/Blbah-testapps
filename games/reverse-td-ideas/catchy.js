// Catchy: the attack you plan is the beat you hear.
// Worms leave the ear on the steps you light and walk one tile per step.
// The gum bites on its own steps. Whatever stands between the teeth then is gone.
const Catchy = (() => {
  const HEAD = '#2f50e4', SHADE = '#2440c6', NAVY = '#121c56', CAVE = '#17246f',
    TRACK = '#4a69fb', CORAL = '#ff5a36', GUM = '#ff9ac7', GUM2 = '#f474ae', WHITE = '#fff';
  const W = 720, H = 440, STEPS = 16, BPM = 106, STEP = 60 / BPM / 2, NEED = 6;

  /* ---------- the road through the head ---------- */
  const road = [];
  {
    const put = (x, y) => road.push([x, y]);
    const bez = (t, a, b, c, d) => (1 - t) ** 3 * a + 3 * (1 - t) ** 2 * t * b + 3 * (1 - t) * t * t * c + t ** 3 * d;
    for (let i = 0; i <= 60; i++) { const t = i / 60; put(bez(t, 66, 116, 104, 168), bez(t, 286, 286, 206, 206)); }
    for (let i = 1; i <= 100; i++) put(lerp(168, 532, i / 100), 206);
    for (let i = 1; i <= 60; i++) { const a = Math.PI / 2 - Math.PI * i / 60; put(532 + 56 * Math.cos(a), 150 + 56 * Math.sin(a)); }
    for (let i = 1; i <= 60; i++) put(lerp(532, 322, i / 60), 94);
  }
  const far = [0];
  for (let i = 1; i < road.length; i++) far.push(far[i - 1] + Math.hypot(road[i][0] - road[i - 1][0], road[i][1] - road[i - 1][1]));
  const LONG = far[far.length - 1], TILE = LONG / STEPS, BEND = [far[160], far[220]];
  const spot = d => {
    d = clamp(d, 0, LONG);
    let a = 0, b = far.length - 1;
    while (b - a > 1) { const m = (a + b) >> 1; far[m] <= d ? a = m : b = m; }
    const t = (d - far[a]) / (far[b] - far[a] || 1);
    return [lerp(road[a][0], road[b][0], t), lerp(road[a][1], road[b][1], t)];
  };
  // Which way is "up" for a worm. It swaps sides smoothly inside the bend.
  const up = d => {
    if (d <= BEND[0] || d >= BEND[1]) return [0, -1];
    const s = (d - BEND[0]) / (BEND[1] - BEND[0]), a = Math.PI / 2 - Math.PI * s, k = 2 * ease(s) - 1;
    return [Math.cos(a) * k, Math.sin(a) * k];
  };

  /* ---------- sound ---------- */
  let ac = null, out, wet, noise, quiet = false;
  const LOUD = .9;
  const hz = m => 440 * 2 ** ((m - 69) / 12);
  // C, Am, F, G: four beats each. Any selection of these steps makes a tune.
  const TUNE = [76, 79, 84, 79, 81, 76, 72, 76, 81, 84, 77, 81, 79, 83, 79, 74];
  const BASS = [36, 33, 29, 31], CHORD = [[60, 64, 67], [57, 60, 64], [57, 60, 65], [59, 62, 67]];
  function openSound() {
    if (ac) return ac.resume();
    ac = new (window.AudioContext || window.webkitAudioContext)();
    // glue, then a safety limiter, then a soft ceiling so it never crackles
    const glue = ac.createDynamicsCompressor(), stopper = ac.createDynamicsCompressor(), trim = ac.createGain(), soft = ac.createWaveShaper();
    glue.threshold.value = -20; glue.ratio.value = 2.6; glue.attack.value = .012; glue.release.value = .16;
    stopper.threshold.value = -5; stopper.ratio.value = 20; stopper.attack.value = .001; stopper.release.value = .07;
    trim.gain.value = .66;
    const curve = new Float32Array(1025); for (let i = 0; i < 1025; i++) { const v = i / 512 - 1; curve[i] = Math.tanh(1.25 * v) / Math.tanh(1.25) * .93; } soft.curve = curve;
    out = ac.createGain(); out.gain.value = quiet ? 0 : LOUD;
    out.connect(glue); glue.connect(stopper); stopper.connect(trim); trim.connect(soft); soft.connect(ac.destination);
    noise = ac.createBuffer(1, ac.sampleRate, ac.sampleRate);
    const n = noise.getChannelData(0);
    for (let i = 0; i < n.length; i++) n[i] = Math.random() * 2 - 1;
    const len = ac.sampleRate * 1.3 | 0, room = ac.createBuffer(2, len, ac.sampleRate);
    for (let ch = 0; ch < 2; ch++) { const d = room.getChannelData(ch); for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len) ** 3.2; }
    const verb = ac.createConvolver(); verb.buffer = room;
    wet = ac.createGain(); wet.gain.value = .2; wet.connect(verb); verb.connect(out);
    return ac.resume();
  }
  const env = (t, peak, a, d, send) => {
    const g = ac.createGain();
    g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(peak, t + a); g.gain.exponentialRampToValueAtTime(.0001, t + a + d);
    g.connect(out); if (send) { const s = ac.createGain(); s.gain.value = send; g.connect(s); s.connect(wet); }
    return g;
  };
  const tone = (t, type, f, dur, dest) => { const o = ac.createOscillator(); o.type = type; o.frequency.setValueAtTime(f, t); o.connect(dest); o.start(t); o.stop(t + dur); return o; };
  const hiss = (t, dur, type, f, q, dest) => {
    const s = ac.createBufferSource(), k = ac.createBiquadFilter();
    s.buffer = noise; k.type = type; k.frequency.value = f; k.Q.value = q;
    s.connect(k); k.connect(dest); s.start(t, Math.random() * .5); s.stop(t + dur);
  };
  const play = {
    // a rubbery little marimba: one tone bends another for a moment, which gives it the bright knock
    tune(t, m) {
      const f = hz(m), g = env(t, .42, .004, .5, .5), side = ac.createStereoPanner(); side.pan.value = ((m * 7) % 9 - 4) / 11; side.connect(g);
      const a = tone(t, 'sine', f * .94, .6, side); a.frequency.exponentialRampToValueAtTime(f, t + .03);
      const push = ac.createGain(); push.gain.setValueAtTime(f * 2.6, t); push.gain.exponentialRampToValueAtTime(f * .02, t + .16); push.connect(a.frequency);
      tone(t, 'sine', f * 3.98, .2, push);
      tone(t, 'triangle', f * 2, .22, env(t, .07, .003, .16, .4));
    },
    hum(t, m, loud) {
      const g = env(t, .42 * loud, .05, .5, .7), low = ac.createBiquadFilter();
      low.type = 'lowpass'; low.frequency.value = 640; low.Q.value = 2; low.connect(g);
      const f = hz(m - 24), o = tone(t, 'sawtooth', f, .6, low), o2 = tone(t, 'triangle', f * 2, .6, low);
      const v = tone(t, 'sine', 5.4, .6, ac.createGain()); const vg = ac.createGain(); vg.gain.value = 9; v.connect(vg); vg.connect(o.detune); vg.connect(o2.detune);
    },
    drum(t) {
      const o = tone(t, 'sine', 150, .3, env(t, .7, .003, .22)); o.frequency.exponentialRampToValueAtTime(44, t + .11);
      hiss(t, .02, 'lowpass', 1800, .5, env(t, .2, .001, .018));
    },
    clap(t) { [0, .011, .024].forEach((d, i) => hiss(t + d, .16, 'bandpass', 1500, .9, env(t + d, .34, .001, i < 2 ? .012 : .13, .5))); },
    bite(t, ate) {
      const o = tone(t, 'sine', ate ? 620 : 1050, .08, env(t, ate ? .4 : .24, .002, .055, .2)); o.frequency.exponentialRampToValueAtTime(ate ? 160 : 760, t + .06);
      hiss(t, .03, 'highpass', 2600, .5, env(t, ate ? .26 : .14, .001, .022));
    },
    bonk(t) { const o = tone(t, 'triangle', 210, .2, env(t, .3, .002, .15, .3)); o.frequency.exponentialRampToValueAtTime(330, t + .08); },
    pop(t) { const o = tone(t, 'sine', 300, .1, env(t, .3, .002, .08, .5)); o.frequency.exponentialRampToValueAtTime(1300, t + .06); },
    bass(t, m) {
      const low = ac.createBiquadFilter(); low.type = 'lowpass'; low.frequency.setValueAtTime(700, t); low.frequency.exponentialRampToValueAtTime(180, t + .3); low.connect(env(t, .34, .008, .34));
      tone(t, 'sawtooth', hz(m), .4, low); tone(t, 'sine', hz(m), .4, env(t, .2, .008, .34));
    },
    pad(t, notes, dur, loud) {
      const low = ac.createBiquadFilter(), g = ac.createGain(); low.type = 'lowpass'; low.frequency.value = 1100;
      g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(loud, t + .12); g.gain.setValueAtTime(loud, t + dur * .7); g.gain.linearRampToValueAtTime(.0001, t + dur + .15);
      low.connect(g); g.connect(out); g.connect(wet);
      notes.forEach((m, i) => { tone(t, 'triangle', hz(m), dur + .2, low); tone(t, 'sawtooth', hz(m), dur + .2, low).detune.value = i % 2 ? 7 : -7; });
    },
    hat(t, loud) { hiss(t, .05, 'highpass', 6800, .7, env(t, loud * 2.1, .001, .04)); }
  };

  /* ---------- the game ---------- */
  const DIST = [4, 7, 13];                       // tiles from the ear to each piece of gum
  const grid = { tune: Array(STEPS).fill(0), drum: Array(STEPS).fill(0), clap: Array(STEPS).fill(0) };
  const MAX = { tune: 8, drum: 4, clap: 2 }, OPENS = { tune: 1, drum: 2, clap: 3 };
  [0, 4, 8, 12].forEach(i => grid.tune[i] = 1);
  let round = 1, on = false, t0 = 0, next = 0, timer = 0, worms = [], bits = [], frozen = 0, count = 0, loops = 0,
    party = 0, startAt = 0, mood = 0, jolt = 0, done = false, hint = false, learned = [], think = 1;
  let gums = [];
  // blocked: the launch steps each piece of gum will catch
  const setGums = lists => { gums = lists.map((bl, i) => ({ d: DIST[i], bites: bl.map(b => (b + DIST[i]) % STEPS), born: clock(), lost: 0 })); };
  const clock = () => on && ac ? ac.currentTime : performance.now() / 1000;
  const stepNow = () => (clock() - t0) / STEP;
  const used = () => grid.tune.map((v, i) => v ? i : -1).filter(i => i >= 0);

  const SAY = {
    ready: 'Every square you light sends a worm in on that beat. The gum bites on its own beat. Get <b>6 notes</b> past it in one loop.',
    eaten: 'All chewed. The gum bites on those exact beats, so move your notes into the gaps.',
    won1: 'He’s humming it. Enjoy this loop, because now he knows that one.',
    r2: 'The gum has moved onto the beats you just used. Change the tune, or put a <b>drum</b> under a note to take the bite for it.',
    won2: 'Still humming, and now he’s annoyed about it.',
    r3: 'Three pieces of gum, and they know both your tunes. A <b>clap</b> freezes every jaw for two beats.',
    won3: 'Stuck. The woman in the next seat just caught it from him, and she is your next level. The gum is gone, so play with the beat for as long as you like.',
    hint: 'The dots mark the beats that are safe right now.'
  };
  const el = {};
  const say = k => { el.say.innerHTML = SAY[k]; };

  function begin() {
    openSound();
    on = true; worms = []; bits = []; count = 0; loops = 0; frozen = 0; party = 0; startAt = 0;
    t0 = ac.currentTime + .08; next = 0; mood = 0;
    clearInterval(timer); timer = setInterval(plan, 25); plan();
    el.play.textContent = 'Stop'; el.play.setAttribute('aria-pressed', 'true');
  }
  function stop() {
    on = false; clearInterval(timer); worms = []; count = 0; party = 0;
    t0 = performance.now() / 1000; next = 0;
    if (ac) { out.gain.setTargetAtTime(0, ac.currentTime, .03); setTimeout(() => { if (!on) ac.suspend(); out.gain.value = quiet ? 0 : LOUD; }, 160); }
    el.play.textContent = 'Play'; el.play.setAttribute('aria-pressed', 'false');
    draw16(-1);
  }

  // Runs a little ahead of the sound, one step at a time.
  function plan() { while (on && t0 + next * STEP < ac.currentTime + .12) step(next++); }

  function step(g) {
    const i = g % STEPS, t = t0 + g * STEP, bar = i >> 2;
    if (i === 0) {
      count = 0; loops++;
      if (startAt && g >= startAt) nextRound();
      else if (!party && !done && loops === 5) { hint = true; say('hint'); marks(); }
    }
    // the band behind the tune grows every round
    const level = done ? 4 : round + (party ? 1 : 0);
    if (i % 4 === 0) { play.pad(t, CHORD[bar], STEP * 4, [0, .012, .02, .026, .032][level]); }
    if (level > 1 && (i % 4 === 0 || i % 4 === 3)) play.bass(t, BASS[bar] + (i % 4 === 3 ? 12 : 0));
    if (level > 2) play.hat(t, i % 2 ? .05 : .09); else play.hat(t, i % 4 ? .012 : .03);
    if (level > 3 && i % 8 === 4) play.clap(t);
    // send the worms
    const drum = grid.drum[i];
    if (grid.tune[i]) { worms.push({ kind: 'tune', g0: g, i, r: round }); play.tune(t, TUNE[i]); }
    if (drum) { worms.push({ kind: 'drum', g0: g, i }); play.drum(t); }
    if (grid.clap[i]) { worms.push({ kind: 'clap', g0: g, i }); play.clap(t); frozen = g + 2; }
    // the gum
    for (const m of gums) if (!m.lost && m.bites.includes(i)) {
      if (g < frozen) { m.skip = g; continue; }
      const here = worms.filter(w => w.g0 + m.d === g && !w.eaten), soft = here.filter(w => w.kind !== 'drum');
      if (here.some(w => w.kind === 'drum')) { m.stop = g; play.bonk(t); }
      else { play.bite(t, soft.length > 0); soft.forEach(w => { w.eaten = g; w.by = m; later(t, () => chewed(w)); }); }
    }
    // whoever gets through is hummed back
    for (const w of worms) if (w.g0 + STEPS === g && !w.eaten) {
      w.home = g;
      if (w.kind !== 'tune') continue;
      if (w.r !== round) { play.hum(t, TUNE[w.i], .5); continue; }
      count++;
      const n = count; play.hum(t, TUNE[w.i], party || done ? 1 : .55 + n * .07);
      later(t, () => { mood = Math.min(1, n / NEED); jolt = 1; cell('tune', w.i).classList.remove('bit'); });
      if (count >= NEED && !party && !done) win(g, t);
    }
    worms = worms.filter(w => g - w.g0 < STEPS + 3 && !(w.eaten && g - w.eaten > 2));
    later(t, () => draw16(i));
    if (g === 23 && round === 1 && !party && !count && el.say.dataset.k !== 'x') { el.say.dataset.k = 'x'; say('eaten'); }
  }
  const later = (t, f) => setTimeout(() => { if (on) f(); }, Math.max(0, (t - ac.currentTime) * 1000));

  function win(g, t) {
    party = g; learned.push(used());
    gums.forEach((m, i) => { m.lost = g + .5 + i * .5; play.pop(t + STEP * (.5 + i * .5)); });
    startAt = (Math.floor(g / STEPS) + 2) * STEPS;
    later(t, () => { say('won' + round); mood = 1; });
    if (round === 3) { done = true; party = 0; later(t, finish); }
  }
  function nextRound() {
    startAt = 0; if (done) return;
    party = 0; round++; loops = 1; hint = false;
    const now = learned[learned.length - 1];
    if (round === 2) setGums([now.filter((_, i) => i % 2 === 0), now.filter((_, i) => i % 2)]);
    else {
      const rest = [...Array(STEPS).keys()].filter(b => !now.includes(b)), open = [];
      const gap = b => Math.min(16, ...open.map(o => Math.min((b - o + 16) % 16, (o - b + 16) % 16)));
      while (open.length < 5 && open.length < rest.length) open.push(rest.filter(b => !open.includes(b)).sort((a, b) => gap(b) - gap(a))[0]);
      const all = [...Array(STEPS).keys()].filter(b => !open.includes(b));
      setGums([0, 1, 2].map(k => all.filter((_, i) => i % 3 === k)));
    }
    say('r' + round); unlock(); marks();
  }
  function finish() { gums = gums.filter(m => m.lost); unlock(); marks(); el.root.classList.add('free'); }
  function restart() {
    const was = on; if (on) stop();
    round = 1; done = hint = false; learned = []; think = 1; el.say.dataset.k = '';
    for (const r in grid) grid[r].forEach((_, i) => { grid[r][i] = r === 'tune' && i % 4 === 0 ? 1 : 0; cell(r, i).setAttribute('aria-pressed', grid[r][i] ? 'true' : 'false'); });
    setGums([[0, 4, 8, 12]]); say('ready'); unlock(); marks(); if (was) begin();
  }
  const chewed = w => {
    const [x, y] = spot(w.by.d * TILE);
    for (let i = 0; i < 9; i++) bits.push({ x, y, vx: (Math.random() - .5) * 230, vy: -60 - Math.random() * 190, r: 2 + Math.random() * 4, f: w.kind === 'tune' ? CORAL : WHITE, life: 1 });
    cell(w.kind, w.i).classList.add('bit');
  };

  /* ---------- the drum machine ---------- */
  const cells = {}, cell = (r, i) => cells[r][i];
  let lit = -1;
  const draw16 = i => {
    for (const r in cells) { if (lit >= 0) cells[r][lit].classList.remove('now'); if (i >= 0) cells[r][i].classList.add('now'); }
    lit = i;
  };
  const safe = i => !gums.some(m => !m.lost && m.bites.includes((i + m.d) % STEPS));
  function marks() {
    for (let i = 0; i < STEPS; i++) { cell('tune', i).classList.toggle('safe', hint && safe(i)); for (const r in cells) cell(r, i).classList.remove('bit'); }
  }
  function tally() {
    el.over.hidden = round < 2 && !done;
    for (const r in cells) el[r].textContent = round < OPENS[r] && !done ? 'round ' + OPENS[r] : done ? '' : grid[r].reduce((a, b) => a + b, 0) + ' of ' + MAX[r];
  }
  function unlock() {
    for (const r in cells) { const shut = round < OPENS[r] && !done; cells[r].forEach(b => b.disabled = shut); cells[r][0].closest('.row').classList.toggle('shut', shut); }
    tally();
  }
  function toggle(r, i) {
    const b = cell(r, i);
    if (!grid[r][i] && !done && grid[r].reduce((a, c) => a + c, 0) >= MAX[r]) {
      el[r].classList.remove('full'); void el[r].offsetWidth; el[r].classList.add('full'); return;
    }
    grid[r][i] ^= 1; b.setAttribute('aria-pressed', grid[r][i] ? 'true' : 'false'); b.classList.remove('bit');
    if (!on && ac && ac.state === 'running' && grid[r][i]) r === 'tune' ? play.tune(ac.currentTime, TUNE[i]) : play[r](ac.currentTime);
    tally();
  }

  /* ---------- pictures ---------- */
  const HEADSHAPE = new Path2D('M176 470C176 420 104 366 88 262C68 116 176 8 360 8C544 8 652 116 632 262C616 366 544 420 544 470Z');
  const CAVESHAPE = new Path2D('M116 232C98 112 196 26 360 26C524 26 622 112 604 232C600 258 580 270 552 270L168 270C140 270 120 258 116 232Z');

  function worm(c, tile, p, kind, scale = 1) {
    const L = TILE * .8, S = TILE * .36, a = tile * TILE;
    const tail = p < .5 ? lerp(a - L, a - S, ease(p * 2)) : lerp(a - S, a + TILE - L, ease(p * 2 - 1));
    const head = p < .5 ? a : lerp(a, a + TILE, ease(p * 2 - 1));
    if (head < 4) return;
    const hump = Math.sqrt(Math.max(0, L * L - (head - tail) ** 2)) * .92;
    creature(c, spot(tail), spot(head), spot((tail + head) / 2), up((tail + head) / 2), up(head), hump, kind, p, head > BEND[0] + 88 ? -1 : 1, scale);
  }
  function creature(c, T, Hd, M, u, uh, hump, kind, p, way = 1, scale = 1) {
    const fat = kind === 'drum' ? 25 : 15, col = kind === 'tune' ? CORAL : kind === 'drum' ? WHITE : '#ffd84d';
    const lift = kind === 'drum' ? 7 : 3;
    const pt = (q, n) => [q[0] + uh[0] * n, q[1] + uh[1] * n];
    const a1 = pt(T, lift), b1 = pt(Hd, lift), m1 = [M[0] + u[0] * (hump + lift), M[1] + u[1] * (hump + lift)];
    c.lineCap = c.lineJoin = 'round';
    c.strokeStyle = 'rgba(10,16,60,.28)'; c.lineWidth = fat * .8;
    c.beginPath(); c.moveTo(T[0], T[1] + 9); c.lineTo(Hd[0], Hd[1] + 9); c.stroke();
    const body = () => { c.beginPath(); c.moveTo(...a1); c.quadraticCurveTo(m1[0], m1[1], ...b1); };
    c.strokeStyle = col; c.lineWidth = fat * scale; body(); c.stroke();
    if (kind === 'drum') { c.strokeStyle = CORAL; c.lineWidth = fat * scale; c.lineCap = 'butt'; c.setLineDash([5, 13]); body(); c.stroke(); c.setLineDash([]); }
    // head
    const [hx, hy] = pt(Hd, lift + 3), r = kind === 'drum' ? 14.5 : 11;
    if (kind === 'tune') {
      const s = pt(Hd, 40);
      line(c, [[hx + 8, hy - 2], [s[0] + 8, s[1]]], 3.6, CORAL);
      c.beginPath(); c.moveTo(s[0] + 8, s[1]); c.quadraticCurveTo(s[0] + 24, s[1] + 5, s[0] + 19, s[1] + 18); c.lineWidth = 4; c.stroke();
    }
    if (kind === 'clap') { const o = 5 + 5 * Math.abs(Math.sin(p * Math.PI)); [-1, 1].forEach(s => disc(c, hx + s * o, hy - 21, 5.5, WHITE)); }
    disc(c, hx, hy, r, col);
    [-4.2, 4.2].forEach(e => { disc(c, hx + e + way * 3, hy - 2, 4.1, kind === 'drum' ? NAVY : WHITE); disc(c, hx + e + way * 4.2, hy - 2, 2, kind === 'drum' ? WHITE : NAVY); });
  }

  function jaws(c, m, sNow) {
    const [x, y] = spot(m.d * TILE), phase = ((sNow % STEPS) + STEPS) % STEPS;
    let open = 1, froze = false;
    if (m.lost && sNow > m.lost) return;
    for (const b of m.bites) {
      let e = phase - b; if (e > 8) e -= 16; if (e < -8) e += 16;
      const gb = Math.round(sNow - e);
      if (m.skip === gb) { froze = froze || Math.abs(e) < 1; continue; }
      open = Math.min(open, e < 0 ? clamp(-e / .42, 0, 1) : clamp((e - .06) / .5, 0, 1));
    }
    open = ease(open);
    const drop = clamp((clock() - m.born) / .45, 0, 1), fall = (1 - ease(drop)) * -46, a = lerp(9, 40, open) + (1 - drop) * 8;
    c.save(); c.translate(x, y + fall); c.globalAlpha = drop;
    // strings of gum between the jaws
    [-1, 1].forEach(s => { c.strokeStyle = GUM2; c.lineWidth = lerp(11, 4, open); c.beginPath(); c.moveTo(s * 33, -a); c.quadraticCurveTo(s * lerp(33, 23, open), 0, s * 33, a); c.stroke(); });
    for (const s of [1, -1]) {                   // bottom jaw, then top jaw
      c.save(); c.scale(1, s); c.translate(0, a);
      for (let i = 0; i < 4; i++) box(c, -31 + i * 16, -15, 13.5, 20, 4, WHITE);
      c.fillStyle = GUM2; c.beginPath(); c.moveTo(-42, 2); c.bezierCurveTo(-46, 32, -26, 38, 0, 36); c.bezierCurveTo(26, 38, 46, 32, 42, 2); c.bezierCurveTo(36, -8, -36, -8, -42, 2); c.fill();
      c.fillStyle = GUM; c.beginPath(); c.moveTo(-42, 2); c.bezierCurveTo(-45, 24, -26, 30, 0, 28); c.bezierCurveTo(26, 30, 45, 24, 42, 2); c.bezierCurveTo(36, -8, -36, -8, -42, 2); c.fill();
      c.restore();
    }
    const wide = froze ? 1.35 : 1;
    [-12, 12].forEach(e => { disc(c, e, -a - 13, 7.5 * wide, WHITE); disc(c, e, -a - 11 + (froze ? -2 : 0), froze ? 2.6 : 3.6, NAVY); });
    if (!froze) { line(c, [[-22, -a - 25], [-7, -a - 20]], 3.5, NAVY); line(c, [[22, -a - 25], [7, -a - 20]], 3.5, NAVY); }
    c.restore();
  }

  function face(c, now, nod) {
    const happy = done || party, look = clamp(mood, 0, 1);
    // brows
    const by = 306 - look * 5 - jolt * 5;
    c.lineCap = 'round';
    if (happy) { c.strokeStyle = NAVY; c.lineWidth = 11; [[-1, 292], [1, 292]].forEach(([s, y]) => { c.beginPath(); c.arc(360 + s * 62, y + 26, 34, Math.PI * 1.22, Math.PI * 1.78); c.stroke(); }); }
    else { line(c, [[272, by], [326, by + 9 + look * 3]], 12, NAVY); line(c, [[448, by - jolt * 4], [394, by + 9 + look * 3]], 12, NAVY); }
    // eyes
    for (const s of [-1, 1]) {
      const x = 360 + s * 60, y = 336;
      if (happy) { c.strokeStyle = NAVY; c.lineWidth = 7; c.beginPath(); c.arc(x, y + 6, 19, Math.PI * 1.12, Math.PI * 1.88); c.stroke(); continue; }
      oval(c, x, y, 25, 17, WHITE);
      disc(c, x + Math.sin(now * .7) * 6 * (1 - look), y - 3 - look * 5, 8.5, NAVY);
      c.save(); c.beginPath(); c.ellipse(x, y, 27, 19, 0, 0, TAU); c.clip();
      c.fillStyle = SHADE; c.fillRect(x - 30, y - 24, 60, 14 - look * 3 + (Math.sin(now * 1.3) > .985 ? 30 : 0)); c.restore();
    }
    // nose
    c.fillStyle = SHADE; c.beginPath(); c.moveTo(350, 338); c.bezierCurveTo(346, 362, 326, 372, 336, 386); c.bezierCurveTo(346, 396, 374, 396, 384, 386); c.bezierCurveTo(394, 372, 374, 362, 370, 338); c.fill();
    // moustache: it does the humming
    const w = jolt * 9 + (happy ? 3 : 0);
    c.fillStyle = NAVY;
    for (const s of [-1, 1]) {
      c.beginPath(); c.moveTo(360, 396); c.bezierCurveTo(360 + s * 34, 378 - w * .4, 360 + s * 84, 390 - w, 360 + s * 108, 408 - w * 1.8);
      c.bezierCurveTo(360 + s * 92, 432 - w, 360 + s * 34, 436, 360, 416); c.fill();
    }
    if (happy) { c.strokeStyle = NAVY; c.lineWidth = 6; c.beginPath(); c.arc(360, 414, 26, Math.PI * .2, Math.PI * .8); c.stroke(); }
  }

  const THINK = [['lunch?', 148, 172], ['did I lock the door', 366, 151], ['bins go out', 508, 247]];

  function scene(c, dt, now) {
    const s = stepNow(), beat = Math.floor(s), p = s - beat, nod = (done || party) && on ? Math.abs(Math.sin(s * Math.PI / 2)) : 0;
    jolt = Math.max(0, jolt - dt * 4.5);
    c.save(); c.translate(360, 440); c.rotate(nod * .012 * (beat % 4 < 2 ? 1 : -1)); c.translate(-360, -440 + nod * 7);
    // ears, with the earbud you came in through
    for (const x of [1, -1]) {
      c.save(); c.translate(360, 0); c.scale(x, 1); c.translate(-360, 0);
      oval(c, 640, 296, 38, 52, HEAD, .15); oval(c, 640, 298, 20, 32, SHADE, .15); c.restore();
    }
    c.fillStyle = HEAD; c.fill(HEADSHAPE);
    c.save(); c.clip(HEADSHAPE); c.fillStyle = SHADE; c.beginPath(); c.moveTo(660, 180); c.bezierCurveTo(620, 380, 540, 430, 470, 470); c.lineTo(720, 470); c.fill(); c.restore();
    // the inside
    c.fillStyle = CAVE; c.fill(CAVESHAPE);
    c.lineCap = c.lineJoin = 'round'; c.strokeStyle = TRACK; c.lineWidth = 42; c.beginPath(); road.forEach((q, i) => i ? c.lineTo(...q) : c.moveTo(...q)); c.stroke();
    c.strokeStyle = 'rgba(255,255,255,.2)'; c.lineWidth = 2.5; c.setLineDash([.1, TILE]); c.lineDashOffset = 0;
    c.lineWidth = 7; c.stroke(); c.setLineDash([]);
    think = lerp(think, round === 1 && !party ? 1 - mood * .85 : 0, clamp(dt * 5, 0, 1));
    const tiny = c.canvas.clientWidth < 520;
    THINK.forEach(([t, x, y], i) => { c.globalAlpha = think; words(c, t, x + (tiny && i === 1 ? 50 : 0), y, `600 ${tiny ? 21 : 14}px "Schibsted Grotesk", sans-serif`, '#8fa2ff'); c.globalAlpha = 1; });
    // earbud
    oval(c, 66, 288, 17, 21, WHITE, -.2); line(c, [[60, 304], [52, 372], [70, 470]], 7, WHITE); oval(c, 70, 285, 7, 10, '#c9d2ff', -.2);
    // the record where songs get stuck
    c.save(); c.translate(286, 94); disc(c, 0, 0, 38, '#0b1140');
    c.rotate(on ? s * .55 : 0);
    c.strokeStyle = 'rgba(255,255,255,.16)'; c.lineWidth = 1.5; [32, 26, 20].forEach(r => { c.beginPath(); c.arc(0, 0, r, .3, 2.6); c.stroke(); c.beginPath(); c.arc(0, 0, r, 3.5, 5.6); c.stroke(); });
    disc(c, 0, 0, 13, CORAL); disc(c, 0, 0, 3, CAVE); disc(c, 7, 0, 2, WHITE);
    c.restore();
    words(c, String(done ? '♪' : Math.min(count, NEED)), 196, 84, '900 46px "Schibsted Grotesk", sans-serif', WHITE);
    if (!done) words(c, 'of ' + NEED, 196, 114, (tiny ? '700 21px' : '600 15px') + ' "Schibsted Grotesk", sans-serif', '#b9c5ff');
    // worms
    const list = on ? worms : idle(s);
    for (const w of list) {
      const age = s - w.g0;
      if (age < 0) continue;
      if (w.eaten !== undefined && s >= w.eaten) continue;
      if (w.home !== undefined && s >= w.home) {
        const q = (s - w.home) / 1.2; if (q > 1) continue;     // hop onto the record
        const x = lerp(322, 286, q), y = lerp(94, 94, q) - Math.sin(q * Math.PI) * 26; disc(c, x, y, 10 * (1 - q * .6), w.kind === 'drum' ? WHITE : CORAL); continue;
      }
      worm(c, Math.floor(age), age - Math.floor(age), w.kind);
    }
    gums.forEach(m => jaws(c, m, s));
    bits = bits.filter(b => (b.life -= dt * 1.7) > 0);
    for (const b of bits) { b.vy += 620 * dt; b.x += b.vx * dt; b.y += b.vy * dt; c.globalAlpha = Math.min(1, b.life * 2); disc(c, b.x, b.y, b.r, b.f); } c.globalAlpha = 1;
    // pops
    gums.forEach(m => { const q = (s - m.lost) / .7; if (m.lost && q > 0 && q < 1) { const [x, y] = spot(m.d * TILE); c.strokeStyle = GUM; c.lineWidth = 7 * (1 - q); for (let i = 0; i < 9; i++) { const a = i / 9 * TAU; c.beginPath(); c.moveTo(x + Math.cos(a) * (28 + q * 30), y + Math.sin(a) * (28 + q * 30)); c.lineTo(x + Math.cos(a) * (38 + q * 44), y + Math.sin(a) * (38 + q * 44)); c.stroke(); } } });
    face(c, now, nod);
    // hummed notes float off
    if (jolt > 0 && !calm.matches) words(c, '♪', 500 + (1 - jolt) * 46, 400 - (1 - jolt) * 60, '34px sans-serif', `rgba(18,28,86,${jolt})`);
    c.restore();
  }
  // Before the first press the worms walk silently, so the picture is alive.
  function idle(s) {
    if (calm.matches) return [{ kind: 'tune', g0: s - 2.2 }, { kind: 'tune', g0: s - 6 }, { kind: 'tune', g0: s - 10.6 }];
    const b = Math.floor(s), list = [];
    for (let g = b - 16; g <= b; g++) if (((g % 16) + 16) % 16 % 4 === 2) list.push({ kind: 'tune', g0: g, home: g + 16 });
    return list;
  }

  function mount() {
    el.root = $('catchy'); el.say = $('c-say'); el.play = $('c-play'); el.over = $('c-over');
    const names = { tune: 'Tune', drum: 'Drum', clap: 'Clap' };
    $('c-seq').innerHTML = Object.keys(names).map(r => `<div class="row" role="group" aria-label="${names[r]}"><span class="lab">${names[r]} <i id="c-${r}"></i></span><div class="cells">${grid[r].map((v, i) => `<button type="button" class="cell ${r}" id="c-${r}-${i}" aria-pressed="${v ? 'true' : 'false'}" aria-label="${names[r]}, beat ${i + 1}"></button>`).join('')}</div></div>`).join('');
    for (const r in names) { cells[r] = grid[r].map((_, i) => $(`c-${r}-${i}`)); el[r] = $('c-' + r); }
    $('c-seq').addEventListener('click', e => { const b = e.target.closest('.cell'); if (b) { const [, r, i] = b.id.split('-'); toggle(r, +i); } });
    el.play.addEventListener('click', () => on ? stop() : begin());
    $('c-clear').addEventListener('click', () => { for (const r in grid) grid[r].forEach((v, i) => { if (v) toggle(r, i); }); });
    $('c-mute').addEventListener('click', e => { quiet = !quiet; if (ac) out.gain.value = quiet ? 0 : LOUD; e.target.textContent = quiet ? 'Sound off' : 'Sound on'; });
    el.over.addEventListener('click', restart);
    document.addEventListener('visibilitychange', () => { if (document.hidden && on) stop(); });
    new IntersectionObserver(es => { if (on && !es[es.length - 1].isIntersecting) stop(); }).observe(el.root);
    t0 = performance.now() / 1000;
    setGums([[0, 4, 8, 12]]);
    say('ready'); unlock();
    stage($('c-cv'), W, H, scene);
  }
  return { mount, W, H, creature, state: () => ({ round, count, done, on, party, loops, blocked: gums.filter(m => !m.lost).flatMap(m => m.bites.map(b => (b - m.d + 32) % 16)).sort((a, b) => a - b), used: used() }), toggle, begin, stop, grid };
})();
