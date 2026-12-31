// Not Spam: the filter learns from whatever it blocks, so teach it the wrong things.
const Spam = (() => {
  const K = '#111', S = 'stroke="#111" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"';
  const legs = (x1, x2, y = 100) => `<g class="legs" ${S} fill="none"><path d="M${x1} ${y}v13h-7"/><path d="M${x2} ${y}v13h7"/></g>`;
  const eye = (x, y, r = 5) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff" ${S} stroke-width="2.4"/><circle cx="${x + 1.6}" cy="${y + .6}" r="${r * .42}" fill="#111"/>`;
  const ART = {
    you: `${legs(38, 62)}<g ${S}><path d="M14 52h72v48H14z" fill="#fff"/><path d="M14 52l36 27 36-27" fill="#eef1f6"/></g><path d="M86 86l-9 3 2 6-8 5h15z" fill="#fff"/><path d="M86 86l-9 3 2 6-8 5" fill="none" ${S} stroke-width="2.4"/>${eye(41, 69)}${eye(59, 69)}<path d="M45 87q5 3 10 0" fill="none" ${S} stroke-width="2.6"/>`,
    prince: `<path d="M20 58Q2 84 10 112h80Q98 84 80 58z" fill="#9933cc" ${S}/>${legs(38, 62)}<g ${S}><path d="M18 50h64v50H18z" fill="#ffe9a8"/><path d="M18 50l32 24 32-24" fill="#ffd95c"/><path d="M28 40L24 14l14 11L50 8l12 17 14-11-4 26z" fill="#ffcc00"/></g><circle cx="50" cy="28" r="4" fill="#ff3355" ${S} stroke-width="2"/>${eye(40, 63)}${eye(60, 63)}<path d="M50 80q-8-7-17 0 8 7 17 0 9 7 17 0-9-7-17 0z" fill="#111"/><circle cx="70" cy="91" r="6" fill="#ff3355" ${S} stroke-width="2.4"/>`,
    pills: `${legs(41, 59, 102)}<g ${S}><path d="M24 60v-8a26 26 0 0152 0v8z" fill="#33ccff"/><path d="M24 60h52v18a26 26 0 01-52 0z" fill="#fff"/><path d="M24 66L8 58l4-14M76 66l16-8-4-14" fill="none" stroke-width="7"/><path d="M24 66L8 58l4-14M76 66l16-8-4-14" fill="none" stroke="#33ccff" stroke-width="3"/></g><path d="M32 45h16v6a7 7 0 01-14 0zM52 45h16l-2 6a7 7 0 01-14 0z" fill="#111"/><path d="M30 45h40" ${S}/><path d="M42 80q8 8 16 0" fill="none" ${S}/><path d="M34 40q4-10 12-12" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round"/>`,
    won: `<path class="star" d="M50 0l7 11 13-5-1 14 14 3-9 10 9 10-14 3 1 14-13-5-7 11-7-11-13 5 1-14-14-3 9-10-9-10 14-3-1-14 13 5z" fill="#ff66cc" ${S} transform="translate(0 4)"/>${legs(41, 59)}<g ${S}><path d="M26 44h48q0 38-24 42-24-4-24-42z" fill="#ffee00"/><path d="M26 50q-15-2-13 10 2 11 18 11M74 50q15-2 13 10-2 11-18 11" fill="none" stroke-width="5"/><path d="M42 85h16l4 15H38z" fill="#ffcc00"/></g>${eye(41, 55, 6)}${eye(59, 55, 6)}<path d="M39 67h22q-2 12-11 12t-11-12z" fill="#111"/><path d="M43 69h14" stroke="#fff" stroke-width="3"/>`,
    terms: `${legs(36, 64, 104)}<g ${S} fill="#fff">${[0, 1, 2, 3, 4, 5, 6].map(i => `<path d="M${18 + (i % 2) * 3} ${96 - i * 10}h62v8H${18 + (i % 2) * 3}z"/>`).join('')}<path d="M20 14h60v24H20z"/></g><path d="M27 20h30M27 44h0" stroke="#999" stroke-width="2.4"/><circle cx="40" cy="29" r="7.5" fill="#dff3ff" ${S} stroke-width="2.4"/><circle cx="60" cy="29" r="7.5" fill="#dff3ff" ${S} stroke-width="2.4"/><path d="M47.500 29h5M35 27h10M55 27h10" ${S} stroke-width="2.4"/><path d="M37 30h6M57 30h6" ${S} stroke-width="2"/>`
  };
  const pic = (id, cls = '') => `<svg viewBox="0 0 100 118" class="${cls}" aria-hidden="true">${ART[id]}</svg>`;
  const CREW = [
    { id: 'prince', name: 'The Prince', line: w => `Dear friend, about your ${w}` },
    { id: 'pills', name: 'Miracle Pill', line: w => `CHEAP pills for your ${w}!!!` },
    { id: 'won', name: 'You Won', line: w => `YOU WON! Reply ${w.toUpperCase()}` },
    { id: 'terms', name: 'Terms', line: w => `New terms for your ${w}, 94 pages` }
  ];
  const REAL = {
    meeting: ['Work', 'Meeting moved to 3 pm', '“What do you mean the meeting moved?”'],
    photos: ['Dana', 'Photos from Saturday', '“Dana swears she sent the photos. Twice.”'],
    bill: ['City Electric', 'Your bill, final notice', '“Why are the lights off?”'],
    recipe: ['Mom', 'The recipe you asked for', '“Now Mom thinks I ignored her recipe.”']
  };
  const WORDS = ['meeting', 'crypto', 'photos', 'casino', 'bill', 'recipe'], FULL = 2, NEED = 3, DAYS = 9;
  let heat, days, turn, angry, open, busy, over;
  const el = {}, wait = ms => new Promise(r => setTimeout(r, calm.matches ? Math.min(ms, 120) : ms));

  const HOW = 'Two blocks teach the filter a word. After that it bins that word <b>even in her real mail</b>. Break three things she cares about and she’ll switch it off herself.';

  function reset() {
    heat = Object.fromEntries(WORDS.map(w => [w, 0])); days = DAYS; turn = 0; angry = 0; open = false; busy = false; over = false;
    el.say.innerHTML = HOW; el.end.hidden = true; el.play.hidden = false; el.root.classList.remove('open', 'over');
    el.inbox.innerHTML = Object.entries(REAL).map(([w, r]) => `<li data-w="${w}"><b>${r[0]}</b><span>${r[1]}</span></li>`).join('');
    el.lena.textContent = '“Finally, a clean inbox.”'; draw();
  }
  function draw() {
    el.days.textContent = days; el.mode.textContent = open ? 'off' : 'strict';
    el.words.innerHTML = [['free', 2], ['winner', 2], ...WORDS.filter(w => heat[w]).map(w => [w, heat[w]])].map(([w, n]) => `<li class="${n >= FULL ? 'bad' : ''}">${w}<i>${'<u></u>'.repeat(n)}${'<s></s>'.repeat(FULL - n)}</i></li>`).join('');
    el.crew.innerHTML = [...CREW.map(c => c.id), 'you'].map((id, i) => `<span class="${id}" title="">${pic(id)}</span>`).join('');
    el.face.innerHTML = face(angry); [...el.chips.children].forEach(b => { b.disabled = busy || over || open || heat[b.dataset.w] >= FULL; b.classList.toggle('done', heat[b.dataset.w] >= FULL); });
    el.self.disabled = busy || over; el.self.textContent = open ? 'Walk in' : 'Send yourself';
    el.root.classList.toggle('open', open);
  }
  const face = m => { const a = m * 3.2; return `<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M8 60Q4 10 32 8q28 2 24 52z" fill="#5a3020"/><circle cx="32" cy="34" r="19" fill="${['#f1c3a0', '#f3b795', '#f4a483', '#f58a6c'][m]}"/><path d="M12 32Q14 12 32 13q18-1 20 19-10-2-14-10-8 9-26 10z" fill="#5a3020"/><path d="M20 ${29 - a * .3}l9 ${a * .5}M44 ${29 - a * .3}l-9 ${a * .5}" stroke="#2b1710" stroke-width="2.6" stroke-linecap="round"/><circle cx="25" cy="36" r="2.4"/><circle cx="39" cy="36" r="2.4"/><path d="M25 ${46 - (m ? 0 : 1)}q7 ${[5, 0, -4, -7][m]} 14 0" fill="none" stroke="#2b1710" stroke-width="2.6" stroke-linecap="round"/></svg>`; };

  async function run(id, subject) {
    const r = el.runner, box = el.cols.getBoundingClientRect(), from = el.crew.querySelector('.' + id).getBoundingClientRect(), gate = el.gate.getBoundingClientRect();
    const x0 = from.left - box.left, y0 = from.top - box.top, tall = getComputedStyle(el.cols).gridTemplateColumns.split(' ').length < 3;
    const x1 = tall ? gate.left - box.left + gate.width * .5 - from.width / 2 : gate.left - box.left - from.width * .72, y1 = tall ? gate.bottom - box.top - 24 : clamp(y0, 30, box.height - 140);
    r.innerHTML = pic(id) + (subject ? `<em>${subject}</em>` : ''); r.style.width = from.width + 'px'; r.hidden = false; el.crew.querySelector('.' + id).style.visibility = 'hidden';
    const go = (f, d, e) => calm.matches ? wait(200) : r.animate(f, { duration: d, easing: e, fill: 'forwards' }).finished;
    r.classList.add('walk'); await go([{ transform: `translate(${x0}px,${y0}px)` }, { transform: `translate(${x1}px,${y1}px)` }], 620, 'cubic-bezier(.4,0,.7,1)'); r.classList.remove('walk');
    return { x0, y0, x1, y1, r, go };
  }
  const flash = async txt => { el.stamp.textContent = txt; el.stamp.classList.remove('hit'); void el.stamp.offsetWidth; el.stamp.classList.add('hit'); };

  async function send(w) {
    if (busy || over || open || heat[w] >= FULL) return;
    busy = true; days--; draw(); const m = CREW[turn++ % 4];
    const { x0, y0, x1, y1, r, go } = await run(m.id, m.line(w)); flash('Blocked');
    await go([{ transform: `translate(${x1}px,${y1}px) rotate(0)` }, { transform: `translate(${x1 - 26}px,${y1 - 18}px) rotate(-14deg)`, offset: .3 }, { transform: `translate(${(x0 + x1) / 2}px,${y0 + 26}px) rotate(-96deg)`, opacity: 0 }], 560, 'ease-in'); r.hidden = true;
    heat[w]++; draw(); await wait(280);
    if (heat[w] >= FULL) await learned(w);
    busy = false; draw(); if (!open && days <= 0) lose(); else if (!open && days < (NEED - angry) * FULL - WORDS.filter(x => REAL[x] && heat[x] === 1).length + 1) el.say.innerHTML = 'Careful, there aren’t many days left before the folder is emptied.';
  }
  async function learned(w) {
    if (!REAL[w]) { el.say.innerHTML = `Now it hates the word <b>${w}</b>. She never gets real mail about ${w}, so nobody minds. Look at what is in her inbox.`; return; }
    const li = el.inbox.querySelector(`[data-w="${w}"]`); li.classList.add('gone'); li.querySelector('span').textContent = 'Blocked by the filter'; angry++;
    el.lena.textContent = REAL[w][2]; draw(); await wait(900);
    if (angry >= NEED) { open = true; el.lena.textContent = '“That’s it. I’m turning this thing off.”'; el.say.innerHTML = 'The gate is open. She did it herself, and she’ll never know why.'; draw(); }
    else el.say.innerHTML = angry === 1 ? 'One down. She’s starting to blame the filter.' : 'Two down. One more should do it.';
  }
  async function self() {
    if (busy || over) return; busy = true;
    if (open) {
      draw(); const { y1, go } = await run('you', ''); const inb = el.inbox.getBoundingClientRect(), b = el.cols.getBoundingClientRect();
      await go([{ transform: `translate(${el.gate.getBoundingClientRect().left - b.left}px,${y1}px)` }, { transform: `translate(${inb.left - b.left + 10}px,${inb.top - b.top + 6}px) scale(.5)` }], 700, 'ease-out'); el.runner.hidden = true;
      el.inbox.insertAdjacentHTML('afterbegin', '<li class="me"><b>Unknown</b><span>(no subject)</span></li>');
      over = true; busy = false; draw(); el.play.hidden = true; el.end.hidden = false; el.say.innerHTML = 'You’re in. Behind you, four friends are looking through the open gate. The Prince says: after you.';
      el.crew.querySelector('.you').style.visibility = 'hidden'; el.hold.hidden = el.shut.hidden = false; el.again.hidden = true; return;
    }
    days--; draw(); const { x0, y0, x1, y1, r, go } = await run('you', '(no subject)'); flash('Unknown sender');
    await go([{ transform: `translate(${x1}px,${y1}px)` }, { transform: `translate(${x0}px,${y0}px) rotate(-8deg)` }], 520, 'ease-in'); r.hidden = true; busy = false; draw();
    el.say.innerHTML = 'It doesn’t know you, so it won’t let you in. You need the others for this. ' + HOW; if (days <= 0) lose();
  }
  function lose() { over = true; draw(); el.play.hidden = true; el.end.hidden = false; el.hold.hidden = el.shut.hidden = true; el.again.hidden = false; el.say.innerHTML = 'Day thirty. The folder is emptied, and nobody knew you were in there.'; }
  function finish(kind) {
    el.hold.hidden = el.shut.hidden = true; el.again.hidden = false;
    if (kind === 'hold') { el.inbox.insertAdjacentHTML('afterbegin', CREW.map(c => `<li class="junk"><b>${c.name}</b><span>${c.line('card')}</span></li>`).join('')); el.crew.innerHTML = ''; el.say.innerHTML = 'They all get in. By morning someone has her card number. The Prince sends his regrets.'; el.lena.textContent = '“Who is ‘Unknown’?”'; }
    else { open = false; el.mode.textContent = 'strict'; el.root.classList.remove('open'); el.say.innerHTML = 'You close it behind you. Through the gap, quietly: “I really am a prince, you know.”'; el.lena.textContent = '“Who is ‘Unknown’?”'; }
  }

  function mount() {
    el.root = $('spam'); ['days', 'mode', 'words', 'crew', 'inbox', 'lena', 'face', 'say', 'chips', 'self', 'play', 'end', 'hold', 'shut', 'again', 'runner', 'cols', 'gate', 'stamp'].forEach(k => el[k] = $('m-' + k));
    el.chips.innerHTML = WORDS.map(w => `<button type="button" data-w="${w}" id="m-w-${w}">${w}</button>`).join('');
    el.chips.addEventListener('click', e => { const b = e.target.closest('button'); if (b) send(b.dataset.w); });
    el.self.addEventListener('click', self); el.again.addEventListener('click', reset); $('m-reset').addEventListener('click', () => { if (!busy) reset(); });
    el.hold.addEventListener('click', () => finish('hold')); el.shut.addEventListener('click', () => finish('shut')); reset();
  }
  return { mount, pic, ART, state: () => ({ days, angry, open, over, busy, heat: { ...heat } }) };
})();
