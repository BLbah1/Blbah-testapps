// Slow News Day, the game itself: input, the sheriff, five streets and the morning paper.
const Game = (() => {
  const $ = id => document.getElementById(id), V = Draw.V, lerp = (a, b, t) => a + (b - a) * t, clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const calm = matchMedia('(prefers-reduced-motion: reduce)'), pick = a => a[Math.random() * a.length | 0];
  let cv, ctx, stage, round = 0, count = 1, extra = [], state = 'ready', hold = false, freeze = 0, slow = 1, acc = 0, last = 0, seen = false, raf = 0, after = 0, saw = {}, slowMs = 0, record = 0, taught = 0, textT = 0, soft = 0, tip = 0, next = 0, flipped = -9, printed = 0;
  const man = {};
  const digits = v => Math.log10(Math.max(1, v)) + 1;
  const ZOOM = [1.04, .94, .86, .8, .74], zoom = r => ZOOM[Math.min(r, 4)];
  const OPEN = ['Nothing ever happens here.', 'Fire. That’ll do it.', 'Deputies! Look alive.', 'Evening, Ali. Is he hungry?', 'Everything. Use everything.'];
  const MOVED = ['It’s quiet here. I checked.', 'Nobody knows me here.', 'They can’t have followed me.', 'New town. No plants.', 'This town has never seen wind.'];
  const TOWNS = ['Dry Creek', 'Dust Fork', 'Yawn', 'Little Nothing', 'Flatwater', 'Upper Nowhere', 'Lower Nowhere', 'Boredom Springs', 'Still Quiet', 'Nap', 'Hush', 'Far Enough', 'Further', 'Last Place', 'Not Here', 'Please'], town = r => r < 5 ? TOWNS[0] : TOWNS[1 + (r - 5) % (TOWNS.length - 1)];
  const GROW = [[2, 'Huh. Two.'], [14, 'It’s nothing, folks.'], [90, 'Somebody count those.'], [1e3, 'Stop counting.'], [1e5, 'Is there a bigger gate?'], [1e7, 'I’d like to go home.'], [1e10, 'That’s not a real number.'], [1e13, 'MOTHER!'], [1e17, 'Who’s going to rake this?'], [1e21, 'Is it always this windy?'], [1e27, 'I used to like plants.'], [1e36, 'Are those real numbers?'], [1e48, 'I’ll just lie down.'], [1e63, 'Tell my horse I’m sorry.'], [1e80, 'That’s more than there are atoms!'], [1e100, 'I can’t feel my hat.'], [1e130, 'Okay. Okay. Okay.'], [1e170, 'Nothing. It’s nothing. It’s nothing.']];
  const FLIP = { fire: 'That’s not how fire works!', water: 'Who watered it?!', gun: 'Stop shooting it!', camel: 'Ali. What is he doing.', fence: 'That was a good fence.' };
  const say = (t, s = 2) => { man.say = t; man.sayT = s; };

  function street() {
    const S = Sim.start(round, count, extra); state = 'ready'; hold = false; freeze = 0; slow = 1; after = 0; saw = {}; acc = 0; textT = 0;
    Object.assign(man, { x: 470, face: -1, fear: 0, step: 0, look: -1.4, walk: 0, say: '', sayT: 0, grown: count >= 2 ? GROW.findLastIndex(q => count >= q[0]) : -1 });
    Draw.clear(); V.mark = next = S.mark; dress(S.mark); flipped = -9; V.shown = count; V.heap = clamp((Math.log10(Math.max(1, count)) - 4.6) / 13, 0, 1); V.x = S.cx; V.z = zoomFor(S); V.wind = 0;
    say(OPEN[round] || pick(MOVED), 99); tag(); $('hint').classList.toggle('first', round === 0 && taught < 2); hint(round === 0 && taught < 2 ? '<b>Hold</b> to blow. <b>Let go</b> to slam.' : `${round < 5 ? `Street ${round + 1} of 5` : town(round)}. Hold to blow.`);
  }
  const zoomFor = S => { const wide = V.W < 700 ? .8 : V.W < 860 ? .9 : 1; return Math.min(zoom(round) * wide * (1 - .15 * clamp((S.n || 1) / 600, 0, 1)), (Draw.GROUND - 60) / Math.max(300, S.cy + 90)); };
  const tag = () => { const S = Sim.S, ok = S.total >= S.need; $('tag').innerHTML = `<span>Break the gate:</span><b>${Draw.short(S.need)}</b>`; $('tag').classList.toggle('ok', ok); };
  const hint = t => { const h = $('hint'); if (h.dataset.t === t) return; h.dataset.t = t; if (t) h.innerHTML = t; h.classList.toggle('on', !!t); };

  function press() {
    if (state === 'paper') return; Sound.open(); hold = true;
    if (state === 'ready') { state = 'run'; man.sayT = Math.min(man.sayT, 1.1); if (round) hint(''); }
  }
  const release = () => { hold = false; };

  /* ---------- what just happened ---------- */
  function events(S) {
    for (const e of S.ev) {
      const d = digits(S.total);
      if (e[0] === 'slam') {
        const [, many, k, x] = e; Sound.N.slam(many, Math.min(24, d)); V.shake = Math.min(20, V.shake + 1.6 + many * .16 + Math.min(24, d) * .28); V.punch = Math.min(1.8, V.punch + .35 + many / 50);
        Draw.ring(x, 'dirt', 60 + Math.min(150, many * 3)); Draw.puff(x, 3, 'dirt', Math.min(20, 5 + many * .7), 170 + Math.min(160, many * 3), 6); Draw.puff(x, 8, 'weed', Math.min(10, 2 + many * .3), 260, 3);
        if (textT <= 0) { Draw.text('×' + k, x, 70 + Math.random() * 30, k > 2 ? Draw.STAR : Draw.PAPER, Math.min(2, .85 + k * .1)); textT = .14; } taught++; soft = 0; tip = 0; if (round === 0 && taught === 3) hint('');
      }
      else if (e[0] === 'soft') { soft++; }
      else if (e[0] === 'burn') { Draw.puff(e[1], e[2] + 10, '#ff8a1c', 5, 210, 5, 200); Draw.puff(e[1], e[2] + 10, Draw.INK, 2, 120, 7, -160); Sound.N.burn(); }
      else if (e[0] === 'splash') { Draw.puff(e[1], 6, '#d6f6ff', 5, 230, 5); Sound.N.splash(); }
      else if (e[0] === 'burned' || e[0] === 'drowned') { if (e[1] > 2 && !saw[e[0]]) { saw[e[0]] = 1; say(e[0] === 'burned' ? 'Ha! Fire.' : 'Water. Every time.', 1.5); } }
      else if (e[0] === 'flip') { const h = e[1]; Sound.N.flip(e[2]); V.shake = Math.min(20, V.shake + 1.1); V.punch = Math.min(1.8, V.punch + .12); if (textT <= 0) { Draw.text('×' + e[2], h.x + (Math.random() - .5) * 90, 130, '#fff', 1.15); textT = .11; } if (!saw[h.type]) { saw[h.type] = 1; say(FLIP[h.type], 2); } }
      else if (e[0] === 'shot') { const h = e[1]; h.aim = Math.atan2(-(e[3] - 232), e[2] - h.x) + Math.PI; Draw.shot(h, e[2], e[3]); Draw.puff(e[2], e[3], 'weed', 4, 160, 4); Sound.N.shot(); }
      else if (e[0] === 'eat') { Sound.N.eat(); if (Sim.own.saddle) { Sound.N.spit(); Draw.puff(e[1].x + 100, 90, 'weed', 3, 300, 5); } else { Draw.puff(e[1].x - 90, 190, 'weed', 2, 110, 4); if (!saw.ate) { saw.ate = 1; say('Good camel.', 1.6); } } }
      else if (e[0] === 'pile') { Sound.N.pile(); if (Math.random() < .4) Draw.puff(e[1] + 10, e[2], 'dirt', 2, 140, 5); }
      else if (e[0] === 'mark') next = e[1];
      else if (e[0] === 'googol') { Draw.shout('GOOGOL'); Sound.N.mark(9); V.shake = 30; if (!calm.matches) freeze = .2; }
      else if (e[0] === 'gate') { Sound.N.gate(); V.shake = 30; V.punch = 2; if (!calm.matches) { freeze = .14; slow = .3; } for (let i = 0; i < 6; i++) { Draw.puff(S.gate + 30 + i * 34, 60 + i * 34, i % 2 ? '#9a5629' : '#b0652f', 9, 620, 13); } say(pick(['MY GATE!', 'It’s nothing! NOTHING!', 'Print nothing!']), 2); }
      else if (e[0] === 'fail') { Sound.N.still(); say('See? Nothing.', 9); }
    }
    S.ev.length = 0;
    // a new power of a thousand. At most two colour changes a second, however fast you grow.
    if (next > V.mark && V.clock - flipped > .5) { flipped = V.clock; Draw.milestone(next, S); dress(next); Sound.N.mark(Math.min(12, next)); if (!calm.matches) freeze = .12; V.shake = 24; V.punch = 1.8; }
  }
  const TOP = ['#d3e6d6', '#ffc61a', '#ff7a1a', '#e5251c', '#12b09c', '#2f3bd0', '#ffe21c', '#1d1612', '#fbf5e6'];
  function dress(m) { const i = Draw.PAL.indexOf(Draw.pal(m)), t = $('top'); if (!t) return; if (calm.matches) return; t.style.setProperty('--bg', TOP[i]); t.style.setProperty('--fg', [3, 5, 7].includes(i) ? '#fbf5e6' : '#17130f'); }

  function sheriff(S, dt) {
    man.sayT -= dt; const N = S.total, danger = clamp((Math.log10(Math.max(1, N)) - .7) / 3.4, 0, 1), alive = S.state !== 'fail';
    let want = alive ? Math.min(S.lead + 260 / V.z, S.broke ? 1e9 : S.gate + 120) : man.x; if (alive) for (const h of S.things) if (h.type !== 'gun' && want > h.a - 70 && want < h.b + 80) want = h.b + (h.type === 'camel' ? 130 : 80);
    const dx = want - man.x, speed = clamp(dx * 3.4, 0, S.broke ? 900 : 620);
    man.fear += ((alive ? danger : 0) - man.fear) * Math.min(1, dt * 3); if (dx > 14) { man.x += speed * dt; man.step += dt * (6 + speed / 34); man.walk = 1; man.face = 1; man.look = -2; } else { man.walk = 0; man.step *= .9; man.face = -1; man.look = 1.2; }
    const g = GROW.findLastIndex(q => N >= q[0]); if (alive && g > man.grown && man.sayT < .7 && state === 'run' && !S.broke) { man.grown = g; say(GROW[g][1], 1.9); }
  }

  function loop(now) {
    raf = 0; if (!seen) return; const real = Math.min(.05, (now - last) / 1000 || 0); last = now; const S = Sim.S;
    slowMs = slowMs * .97 + real * 1000 * .03; if (slowMs > 26) { if (Sim.K.cap > 380) { Sim.K.cap -= 40; slowMs = 20; } V.low = true; }
    let dt = real; if (freeze > 0) { freeze -= real; dt = 0; } else { slow = Math.min(1, slow + real * .75); dt = real * slow; }
    if (state === 'run' && dt) { S.blow = hold && S.state === 'run'; acc += dt; while (acc >= 1 / 120) { Sim.tick(1 / 120); acc -= 1 / 120; } events(S); }
    textT -= dt; sheriff(S, dt);
    const goal = Math.max(1, S.total); V.shown = Math.exp(lerp(Math.log(Math.max(1, V.shown)), Math.log(goal), 1 - Math.exp(-dt * 16))); if (Math.abs(V.shown / goal - 1) < .002) V.shown = goal;
    V.heap += ((S.state === 'fail' ? 0 : clamp((Math.log10(goal) - 4.6) / 13, 0, 1)) - V.heap) * Math.min(1, dt * 3); V.wind += ((hold && state === 'run' && S.state === 'run' ? 1 : 0) - V.wind) * Math.min(1, real * 9); V.x += (S.cx + 46 - V.x) * Math.min(1, dt * 5.5); V.z += (zoomFor(S) - V.z) * Math.min(1, dt * 2.6);
    if (Sound.on) Sound.bed(state === 'run' ? V.wind : 0, Math.min(24, digits(S.total)), state === 'run' && S.state !== 'fail' ? 1 : 0, state === 'run' ? S.cy : 0);
    if (state === 'run') {
      tag(); if (S.state === 'run') { tip -= real; if (soft > 1) { soft = 0; tip = 1.7; } if (S.idle > 2.6 && S.cy < 20) hint('<b>Hold</b> to blow.'); else if (hold && S.cy > (S.slams < 6 ? 215 : 330)) hint('<b>Let go!</b>'); else if (tip > 0) hint('Too soft. <b>Hold longer.</b>'); else if (!(round === 0 && taught < 3)) hint(''); }
      else { hint(''); after += real; if (after > (S.state === 'won' ? 2 : 1.5)) paper(S); }
    }
    Draw.frame(ctx, dt, S, man, real); cv.style.touchAction = state === 'run' ? 'none' : 'pan-y'; raf = requestAnimationFrame(loop);
  }

  /* ---------- the morning paper ---------- */
  const ADS = { shoe: 'Horse very upset.', spring: 'Owner now sleeps on the floor.', chicken: 'Answers to Margaret.', sack: 'Had a hole in it.', match: 'Was lit when lost.', boot: 'Left foot. The right one is fine.', wire: 'Do not pick up.', badge: 'Deputy says he was never there.', saddle: 'Camel says good riddance.' };
  const COUNT = { fire: ['fire', 'fires'], water: ['pond', 'ponds'], fence: ['fence', 'fences'], gun: ['deputy', 'deputies'], camel: ['camel', 'camels'] };
  const FLIPS = { fire: 'match', water: 'boot', gun: 'badge', camel: 'saddle', fence: 'wire' };
  const MOREOF = { fire: 'lighting two extra fires', water: 'digging two extra ponds', gun: 'putting deputies on two extra roofs', camel: 'sending for two extra camels' };
  const WORKS = { fire: 'Fire works', water: 'Water works', gun: 'Deputies hit something', camel: 'Camel still hungry' };
  function news(r, w) {
    const more = w ? `The town is ${MOREOF[w]} tonight.` : 'Nothing slowed them down at all.';
    if (r === 0) return ['Tumbleweed seen', 'Sheriff says it’s nothing. He is lighting two fires anyway.'];
    if (r === 1) return [w ? WORKS[w] : 'Fire made it worse', more + ' There will be deputies on the roof, too, and somebody dug a pond.'];
    if (r === 2) return ['Send for the camel', `Hadji Ali rides in tomorrow. Tumbleweed is his camel’s favourite food. ${w ? more : ''}`];
    if (r === 3) return [w ? WORKS[w] : 'Even the camel is full', more + ' Tomorrow the sheriff uses everything he has.'];
    if (r === 4) return ['Where is the town?', `This paper was printed underneath it. The sheriff has moved to ${town(5)}, where he hears it’s quiet.`];
    const t = town(r), n = town(r + 1); return [[`Goodbye, ${t}`, `${t} is mostly tumbleweed`, `Do not visit ${t}`, `Has anyone seen ${t}?`][r % 4], `The sheriff has moved to ${n}. ${w ? `He is ${MOREOF[w]}.` : 'He has no plan.'}`];
  }
  function offers(next) {
    const o = Sim.own, w = Sim.worst(), near = {}; next.forEach(t => near[t] = (near[t] || 0) + 1);
    const flips = Object.keys(near).filter(t => !o[FLIPS[t]]).sort((a, b) => (b === w) - (a === w) || near[b] - near[a]).map(t => FLIPS[t]).slice(0, round === 0 ? 1 : 2);
    const rest = Object.keys(Sim.ITEMS).filter(k => { const it = Sim.ITEMS[k]; return !flips.includes(k) && (o[k] || !it.flips) && (it.most || 9) > (o[k] || 0) && (!it.flips || near[it.flips]); }).sort(() => Math.random() - .5);
    return [[...flips, ...rest].slice(0, 3), near];
  }
  function icon(k) { const c = document.createElement('canvas'), d = 2; c.width = c.height = 74 * d; const g = c.getContext('2d'); Draw.use(g); g.setTransform(d, 0, 0, d, 37 * d, 40 * d); g.save(); g.scale(.66, .66); g.globalAlpha = .28; g.drawImage(Draw.sprites(8)[1], -56, -56, 112, 112); g.globalAlpha = 1; Draw.STUCK[k](); g.restore(); return c; }
  const px = el => parseFloat(getComputedStyle(el).fontSize);
  function fit(el, max) { el.style.fontSize = ''; const room = el.parentElement.clientWidth - 2 * parseFloat(getComputedStyle(el.parentElement).paddingLeft), w = el.scrollWidth; if (w) el.style.fontSize = px(el) * Math.min(max, room / w) + 'px'; }

  function paper(S) {
    state = 'paper'; hold = false; printed = performance.now(); const won = S.state === 'won', over = won && S.total > 1e300, P = $('paper'), N = Math.round(S.total), w = Sim.worst(), num = $('p-num'), head = $('p-head'), deck = $('p-deck'), ads = $('p-ads');
    P.className = 'paper' + (won ? '' : ' quiet'); P.style.removeProperty('--s'); ads.innerHTML = ''; $('p-lost').hidden = !won || over; $('p-go').hidden = won && !over; $('p-day').innerHTML = `${town(round)}, day ${round + 2}<small>. Fair, windy.</small>`;
    if (won) {
      const [a, b] = over ? ['Out of zeros', 'The printer has none left. That is the end of the paper, the town and the game.'] : news(round, w);
      head.textContent = a; deck.textContent = b; P.hidden = false; roll(num, N); if (N > record) keep(N);
      if (over) $('p-go').textContent = 'Start again';
      else {
        extra = w ? [w, w] : []; const [list, near] = offers([...Sim.street(round + 1).has, ...extra]);
        for (const k of list) { const it = Sim.ITEMS[k], n = (Sim.own[k] || 0) + 1, b = document.createElement('button'), c = it.flips && near[it.flips]; b.type = 'button'; b.className = 'ad'; b.id = 'ad-' + k; b.append(icon(k)); b.insertAdjacentHTML('beforeend', `<span><b>${it.name}${n > 1 ? ` <small>×${n}</small>` : ''}</b><i>${ADS[k]}</i><strong>${it.does(n)}</strong>${c ? `<em>${c} ${COUNT[it.flips][c > 1 ? 1 : 0]} tomorrow</em>` : ''}</span>`); b.addEventListener('click', () => take(k)); ads.append(b); }
      }
    } else {
      num.className = 'p-num word'; num.textContent = 'Nothing happened'; head.textContent = 'As usual.'; P.hidden = false;
      const why = S.t > S.limit ? 'The wind dropped before they got anywhere.' : S.pile > 0 ? `The gate holds ${Draw.short(S.need)}. Only ${Draw.short(Math.max(1, Math.round(S.pile)))} of you got there. Longer falls multiply you more.` : { fire: 'Most of you landed in the fire. Be in the air when you reach it.', water: 'Most of you landed in the pond. Be in the air when you reach it.', camel: 'The camel ate you. Hold for longer and go over his head.', gun: 'The deputies shot most of you. Multiply before you reach them.' }[w] || 'Hold to blow, then let go so you drop hard. Every hard landing makes more of you.';
      deck.textContent = `${why} Nobody worried, so ${round < 5 ? 'four' : 'a thousand'} times as many came back.`; $('p-go').textContent = 'Try that street again';
    }
    fit(head, 1.7); if (!won) fit(num, 4); const s = stage.clientHeight * .985 / P.offsetHeight, tight = s < 1 && s > .8; if (tight) P.style.setProperty('--s', s); stage.style.minHeight = s <= .8 ? P.offsetHeight + 16 + 'px' : '';
    void P.offsetWidth; P.classList.add('in'); Sound.N.paper(); $('tag').classList.add('gone'); hint('');
  }
  function roll(el, N) {
    el.className = 'p-num'; const show = v => { const t = Draw.commas(v), r = Draw.rows(t), long = Math.max(...r.map(q => q.length)); el.dataset.f = long <= 7 ? 'slab' : long <= 15 ? 'gothic' : 'six'; el.innerHTML = r.map(q => `<span>${q}</span>`).join(''); return r.length; };
    el.style.fontSize = ''; const n = show(N), room = el.clientWidth, wide = Math.max(...[...el.children].map(c => c.offsetWidth)); el.style.fontSize = px(el) * Math.min(n > 1 ? 1.2 / n + .1 : 1.35, room / wide) + 'px'; el.style.minHeight = el.offsetHeight + 'px';
    if (calm.matches) return; const t0 = performance.now(), from = N / 10 ** Math.min(6, Math.log10(Math.max(1, N))); const step = now => { if (state !== 'paper') return; const q = clamp((now - t0) / 800, 0, 1); show(q === 1 ? N : from * (N / from) ** (1 - (1 - q) ** 2.2)); Sound.N.clack(); if (q < 1) requestAnimationFrame(step); else { Sound.N.paper(); el.classList.add('stamp'); } }; requestAnimationFrame(step);
  }
  function keep(n, quiet) { record = n; const e = $('b-best'); e.hidden = !(n > 1); e.innerHTML = `Your record: <b>${n < 1e6 ? Draw.commas(n) : Draw.short(n)}</b>`; if (!quiet) try { localStorage.setItem('slow-news-record', String(n)); } catch { /* private window */ } }
  function close() { const P = $('paper'); document.activeElement?.blur(); P.classList.remove('in'); P.classList.add('out'); setTimeout(() => { P.hidden = true; P.classList.remove('out'); stage.style.minHeight = ''; $('p-num').style.minHeight = ''; }, calm.matches ? 0 : 230); $('tag').classList.remove('gone'); }
  function take(k) { if (state !== 'paper' || performance.now() - printed < 450) return; Sim.own[k] = (Sim.own[k] || 0) + 1; count = Math.max(4, Math.floor(Sim.S.total / 12)) * 20 ** Sim.has('sack'); round++; Sound.N.pick(); close(); street(); }
  function go() { if (state !== 'paper' || performance.now() - printed < 450) return; if (Sim.S.state === 'won') { restart(); return; } count *= round < 5 ? 4 : 1000; close(); street(); }
  function restart() { round = 0; count = 1; extra = []; Sim.fresh(); if (!$('paper').hidden) close(); street(); }

  function size() { const w = cv.clientWidth, h = cv.clientHeight, d = Math.min(window.devicePixelRatio || 1, w > 1000 ? 1.5 : 2); if (!w || !h) return; cv.width = Math.round(w * d); cv.height = Math.round(h * d); Draw.fit(cv.width, cv.height); V.small = w < 560; Sim.K.cap = w < 560 ? 420 : 900; if (Sim.S) V.z = zoomFor(Sim.S); }
  function mount() {
    cv = $('cv'); ctx = cv.getContext('2d'); stage = $('stage'); try { keep(+localStorage.getItem('slow-news-record') || 0, true); } catch { keep(0, true); } V.calm = calm.matches; Sim.fresh(); street(); size(); new ResizeObserver(size).observe(cv);
    cv.addEventListener('pointerdown', e => { if (e.button) return; e.preventDefault(); try { cv.setPointerCapture(e.pointerId); } catch { /* already gone */ } press(); }); cv.addEventListener('pointerup', () => { if (Sound.on) Sound.wake(); }); for (const t of ['pointerup', 'pointercancel', 'lostpointercapture']) cv.addEventListener(t, release); cv.addEventListener('contextmenu', e => e.preventDefault());
    addEventListener('keydown', e => { if (e.code !== 'Space' || /^(BUTTON|A|INPUT)$/.test(document.activeElement?.tagName || '') || !seen) return; e.preventDefault(); if (!e.repeat) press(); }); addEventListener('keyup', e => { if (e.code === 'Space') release(); }); addEventListener('blur', release);
    $('p-go').addEventListener('click', go); document.querySelector('.bar').addEventListener('click', e => { if (e.detail) e.target.blur?.(); }); $('b-over').addEventListener('click', restart); $('b-mute').addEventListener('click', e => { e.currentTarget.textContent = Sound.toggle() ? 'Sound: off' : 'Sound: on'; });
    const full = $('b-full'); if (!stage.requestFullscreen) full.hidden = true; full.addEventListener('click', () => { document.fullscreenElement ? document.exitFullscreen() : stage.requestFullscreen().catch(() => { full.hidden = true; }); });
    new IntersectionObserver(es => { seen = es[es.length - 1].isIntersecting; if (seen) { Sound.wake(); if (!raf) { last = performance.now(); raf = requestAnimationFrame(loop); } } else { release(); Sound.sleep(); } }, { threshold: .12 }).observe(cv);
    document.addEventListener('visibilitychange', () => { release(); document.hidden ? Sound.sleep() : Sound.wake(); if (!document.hidden) last = performance.now(); });
    document.fonts?.ready.then(() => { for (const f of ['100px "Alfa Slab One"', '100px "League Gothic"', '100px "Six Caps"', '700 25px "Old Standard TT"']) document.fonts.load(f); });
  }
  return { mount, press, release, take, go, restart, jump: (r, c, own = {}, ex = []) => { Sim.fresh(); Object.assign(Sim.own, own); round = r; count = c; extra = ex; $('paper').hidden = true; stage.style.minHeight = ''; $('tag').classList.remove('gone'); street(); }, peek: () => ({ state, round, count, extra: [...extra], own: { ...Sim.own }, S: Sim.S, hold, cap: Sim.K.cap, ms: slowMs }) };
})();
