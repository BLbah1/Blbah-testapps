// The enamel, wood and paper around the table. Knows how to show things; main.js decides when.

import { THINGS, CRITTERS, MAGNETS, NIGHTS, ENDING } from './data.js';
import { MAGNET_ART } from './icons.js';

const $ = s => document.querySelector(s);
const el = (html) => { const t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstChild; };
const cube = '<i class="cube"></i>';
const WORDS = ['one', 'two', 'three', 'four', 'five'];
export const small = () => innerWidth <= 760 || innerHeight <= 520;

export class UI {
  constructor(act, sound) {
    this.act = act; this.sound = sound; this.icons = {}; this.shoutT = 0; this.last = {};
    $('#speed').onclick = () => act.speed(); $('#mute').onclick = () => act.mute(); $('#pause').onclick = () => act.pause(); $('#go').onclick = () => act.go();
    $('#play').onclick = () => act.play(); $('#fresh').onclick = () => act.fresh(); $('#insomnia').onclick = () => act.insomnia(); $('#note button').onclick = () => { this.note(null); act.noteClosed(); };
    this.muted(false);
  }
  muted(m) { this.isMuted = m; $('#mute').innerHTML = `<svg viewBox="0 0 22 22" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round"><path d="M3 8.500v5h3.500L11 17.500v-13L6.500 8.500z" fill="currentColor"/>${m ? '<path d="M14.500 8.500l5 5M19.500 8.500l-5 5"/>' : '<path d="M14 8a4.500 4.500 0 0 1 0 6M16.500 5.500a8 8 0 0 1 0 11"/>'}</svg>`; $('#mute').setAttribute('aria-pressed', m); }
  speed(n) { $('#speed').textContent = n + '×'; }

  // ---- in play
  enter(game) {
    this.game = game; this.last = {}; $('#hud').hidden = false; $('#title').hidden = true; $('#fridge').hidden = true;
    $('#plateLeft img').src = this.icons[game.def.treat] || '';
    const d = $('#drawer'); d.innerHTML = '';
    game.def.drawer.forEach((t, i) => {
      const b = el(`<button class="slot" data-t="${t}" aria-label="${THINGS[t].name}, casts ${THINGS[t].beast}, ${THINGS[t].cost} sugar"><span class="key">${i + 1}</span><img alt="" draggable="false" src="${this.icons[t] || ''}"><span class="price num">${cube}${THINGS[t].cost}</span></button>`);
      b.addEventListener('pointerdown', e => { e.preventDefault(); this.tip(null); this.act.pick(t, e); });
      b.addEventListener('keydown', e => { if (e.key === 'Enter') this.act.pick(t, null); });
      b.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') this.tip(t, b); }); b.addEventListener('pointerleave', () => this.tip(null)); b.addEventListener('focus', () => b.matches(':focus-visible') && this.tip(t, b)); b.addEventListener('blur', () => this.tip(null)); d.append(b);
    });
    this.dock(true); this.refresh();
  }
  leave() { $('#hud').hidden = true; this.dock(false); this.note(null); this.info(null); this.tip(null); this.sheet(null); $('#shout').style.opacity = 0; this.game = null; }
  dock(on) { $('#dock').classList.toggle('away', !on); }

  refresh(picked) {
    const g = this.game, L = this.last; if (!g) return;
    const sugar = Math.floor(g.sugar); if (L.sugar !== sugar) { L.sugar = sugar; $('#sugar span').textContent = sugar; document.querySelectorAll('.slot').forEach(b => b.classList.toggle('poor', THINGS[b.dataset.t].cost > sugar)); if (this.infoFor) this.info(this.infoFor); }
    if (L.plate !== g.plate) { const down = L.plate !== undefined && g.plate < L.plate; L.plate = g.plate; $('#plateLeft span').textContent = g.plate; $('#plateLeft').classList.toggle('low', g.plate <= 3); if (down) this.bump('#plateLeft'); }
    const run = g.critters.reduce((n, c) => n + (c.gone ? 0 : c.carry), 0); if (L.run !== run) { L.run = run; const e = $('#plateLeft em'); e.hidden = !run; e.textContent = run ? `+${run} on the run` : ''; }
    if (L.picked !== picked) { L.picked = picked; document.querySelectorAll('.slot').forEach(b => b.classList.toggle('on', b.dataset.t === picked)); }
    const key = g.wave + g.phase; if (L.key !== key) {
      L.key = key; const n = g.wave + 1, build = g.phase === 'build'; $('#hours b').textContent = g.insomnia ? 'Insomnia' : g.def.title; $('#hours span').innerHTML = g.insomnia ? `<i>Wave </i>${n}` : `<i>Wave </i>${Math.min(n, g.waves)} of ${g.waves}`;
      $('#go').hidden = !build; if (build) { $('#go > span').textContent = `Start wave ${n}`; const m = {}; for (const [t, c] of g.waveDef(g.wave).groups) m[t] = (m[t] || 0) + c; $('#next').innerHTML = Object.entries(m).map(([t, c]) => `<span title="${CRITTERS[t].name}"><img alt="${CRITTERS[t].name}" src="${this.icons[t] || ''}">${c}</span>`).join(''); }
    }
    const h = g.def.firstHour + (g.wave + (g.phase === 'wave' ? Math.min(.92, 1 - (g.queue.length + g.critters.length * .6) / Math.max(1, g.total)) : 0)) * (g.insomnia ? .5 : 1), q = Math.round(h * 12); if (L.h !== q) { L.h = q; const a = h % 12 / 12 * 360, m = h % 1 * 360; $('#dial').innerHTML = `<circle r="14" fill="#fff" stroke="currentColor" stroke-width="2.500"/>${[0, 3, 6, 9].map(i => `<path d="M0-11.500v2.500" stroke="currentColor" stroke-width="1.800" transform="rotate(${i * 30})"/>`).join('')}<path d="M0 1.500V-6.500" stroke="currentColor" stroke-width="3" stroke-linecap="round" transform="rotate(${a})"/><path d="M0 1.500V-9.500" stroke="currentColor" stroke-width="1.900" stroke-linecap="round" transform="rotate(${m})"/>`; }
  }
  bump(s) { const e = $(s); e.classList.remove('bump'); void e.offsetWidth; e.classList.add('bump'); }
  sugarPoint() { const r = $('#sugar .cube').getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; }

  tip(type, at) {
    const t = $('#tip'); if (!type || small()) { t.hidden = true; return; } const d = THINGS[type];
    t.innerHTML = `<h3>${d.beast}</h3><p>${d.does}</p><p><b>${d.name}</b>, ${d.cost} sugar</p>`; t.hidden = false; const r = at.getBoundingClientRect(); t.style.left = Math.max(10, Math.min(innerWidth - 282, r.left + r.width / 2 - 136)) + 'px'; t.style.bottom = innerHeight - r.top + 20 + 'px'; t.style.top = 'auto';
  }

  // the card of one placed thing
  info(t, at) {
    const c = $('#info'); this.infoFor = t; if (!t) { c.hidden = true; return; } if (at) this.infoAt = at;
    const d = THINGS[t.type], g = this.game, up = g.priceUp(t), wave = g.phase !== 'build', back = g.refund(t), can = up && g.sugar >= up;
    const next = t.level === 2 ? d.trait : t.level === 1 ? (t.type === 'candle' ? 'Next level: reaches farther and burns brighter.' : 'Next level: a bigger, scarier beast.') : d.trait;
    c.innerHTML = `<span class="pips">${[1, 2, 3].map(i => `<i class="${i <= t.level ? 'on' : ''}"></i>`).join('')}</span><h3>${d.beast}</h3><p>${d.does}</p><p>${t.level === 2 ? '<b>Level 3:</b> ' : ''}${t.level === 3 ? '<b>Level 3.</b> ' : ''}${next}</p><div class="row">${up ? `<button class="press" id="iUp" ${can ? '' : 'disabled'}>Upgrade ${cube} ${up}</button>` : ''}${wave ? '' : '<button class="press quiet" id="iMove">Move</button>'}<button class="press quiet" id="iSell">Put away +${back}</button></div>`;
    c.hidden = false; const on = (i, f) => { const b = $(i); if (b) b.onclick = f; }; on('#iUp', () => this.act.upgrade(t)); on('#iMove', () => this.act.lift(t)); on('#iSell', () => this.act.sell(t));
    const p = this.infoAt || { x: innerWidth / 2, y: innerHeight / 2 }, h = c.offsetHeight;
    if (innerHeight <= 520 && innerWidth > innerHeight) { c.style.left = (p.x > innerWidth * .45 ? 8 : innerWidth - 272 - 96) + 'px'; c.style.top = Math.max(48, innerHeight - h - 8) + 'px'; }
    else if (small()) { c.style.left = Math.max(8, (innerWidth - 272) / 2) + 'px'; c.style.top = Math.max(56, (p.y > innerHeight * .45 ? 62 : innerHeight - h - 150)) + 'px'; } else { const right = p.x + 60 + 272 < innerWidth; c.style.left = (right ? p.x + 60 : p.x - 60 - 272) + 'px'; c.style.top = Math.max($('#note').hidden ? 66 : $('#note').getBoundingClientRect().bottom + 8, Math.min(innerHeight - h - 130, p.y - h / 2 - 20)) + 'px'; } c.style.bottom = 'auto';
  }

  note(html, icon, secs) {
    const n = $('#note'); clearTimeout(this.noteT); if (!html) { n.hidden = true; this.noteOn = null; return; }
    this.noteOn = html; n.querySelector('span').innerHTML = html; const i = n.querySelector('img'); i.hidden = !icon; if (icon) i.src = this.icons[icon] || ''; n.hidden = false; if (secs) this.noteT = setTimeout(() => { if (this.noteOn === html) this.note(null); }, secs * 1000);
  }
  point(sel) { document.querySelectorAll('.point').forEach(e => e.classList.remove('point')); if (sel) $(sel)?.classList.add('point'); }
  toast(text) { const t = $('#toast'); t.textContent = text; t.classList.add('on'); clearTimeout(this.toastT); this.toastT = setTimeout(() => t.classList.remove('on'), 1700); }

  shout(text, x, y, big = 1) { const s = $('#shout'); s.textContent = text; if (this.shoutT <= 0) { this.sx = Math.max(130, Math.min(innerWidth - 130, x)); this.sy = Math.max(110, y - 46); } this.shoutT = 1.25; this.shoutPop = 1; this.shoutBig = big; }
  tick(dt) { if (this.shoutT > 0) { this.shoutT -= dt; this.shoutPop = Math.max(0, this.shoutPop - dt * 6); const s = $('#shout'), k = this.shoutBig * (1 + this.shoutPop * .35); s.style.opacity = Math.min(1, this.shoutT * 3); s.style.transform = `translate(${this.sx}px, ${this.sy - (1.25 - this.shoutT) * 14}px) translate(-50%, -50%) rotate(-4deg) scale(${k.toFixed(3)})`; if (this.shoutT <= 0) s.style.opacity = 0; } }

  // ---- screens
  title(save) {
    $('#title').hidden = false; $('#fridge').hidden = true; const n = save.night, going = n > 0 || save.run && (save.run.wave > 0 || save.run.things.length);
    $('#play').textContent = save.done && !going ? 'Play the week again' : going ? `Continue ${NIGHTS[n].title.toLowerCase()}` : 'Start'; $('#fresh').hidden = !going; $('#insomnia').textContent = save.best ? `Insomnia, best wave ${save.best}` : 'Insomnia (endless)';
  }

  fridge({ note, magnets, owned = [], cta, onGo, menu, heading = 'Take one magnet for the rest of the week' }) {
    const f = $('#fridge'); $('#title').hidden = true; this.sheet(null); let chosen = null;
    const letter = note ? `<div class="letter">${note.map(p => `<p>${p}</p>`).join('')}</div>` : '';
    // the week's menu, crossed off as it survives
    const list = menu === undefined ? '' : `<div class="menu ${magnets ? 'slim' : ''}"><p>This week</p><ol>${['Cookies', 'Cherry pie', 'Donuts', 'Cupcakes', 'Cake'].map((d, i) => `<li class="${i < menu ? 'done' : i === menu ? 'now' : ''}">${i > menu && i === 4 ? 'Never mind' : d}</li>`).join('')}</ol></div>`;
    f.innerHTML = `<div class="door ${(letter && magnets) || list ? '' : 'one'}"><div class="left">${letter}${magnets ? list : ''}</div>${magnets ? '' : list}${magnets ? `<div class="pick"><h2>${heading}</h2><div class="magnets">${magnets.map(m => `<button class="magnet plate" data-m="${m}" aria-pressed="false">${MAGNET_ART[m]}<span><b>${MAGNETS[m].name}</b><span>${MAGNETS[m].text}</span></span></button>`).join('')}</div>${owned.length ? `<div class="stuck" title="Yours already">${owned.map(m => MAGNET_ART[m]).join('')}</div>` : ''}</div>` : ''}<div class="end"><button class="press red" id="fgo" ${magnets ? 'disabled' : ''}>${cta}</button></div></div>`;
    f.hidden = false; f.scrollTop = 0; f.querySelectorAll('.magnet').forEach(b => b.onclick = () => { chosen = b.dataset.m; this.sound.ui('magnet'); f.querySelectorAll('.magnet').forEach(o => o.setAttribute('aria-pressed', o === b)); $('#fgo').disabled = false; });
    $('#fgo').onclick = () => { this.sound.ui('click'); onGo(chosen); }; ($('#fgo').disabled ? f.querySelector('.magnet') : $('#fgo')).focus({ preventScroll: true });
  }

  sheet(html, wire = {}, dawn = false) { const s = $('#sheet'); s.classList.toggle('dawn', dawn); if (!html) { s.hidden = true; s.innerHTML = ''; return; } s.innerHTML = `<div class="sheet plate">${html}</div>`; s.hidden = false; for (const [k, f] of Object.entries(wire)) { const b = s.querySelector('#' + k); if (b) b.onclick = () => { this.sound.ui('click'); f(b); }; } s.querySelector('button')?.focus({ preventScroll: true }); }
  morning(g, next) {
    const all = g.plate === g.plateMax, d = g.def; this.sheet(`<h2>${all ? 'Untouched' : 'Good morning'}</h2><p>${all ? `Every ${d.one} is still on the plate.` : `${g.plate} of ${g.plateMax} ${d.many} made it through the night.`}</p><div class="facts"><div><b>${g.plate}</b>${g.plate === 1 ? d.one : d.many} left</div><div><b>${g.scared}</b>critters scared off</div><div><b>${g.best}</b>in the biggest stampede</div></div><button class="press red" id="sNext">Check the fridge</button>`, { sNext: next }, true);
  }
  lost(g, { again, over, home }) {
    const n = g.wave + 1; this.sheet(g.insomnia ? `<h2>They ate everything</h2><p>You kept them off the plate for ${g.wave} ${g.wave === 1 ? 'wave' : 'waves'}.</p><div class="facts"><div><b>${g.wave}</b>waves</div><div><b>${g.scared}</b>critters scared off</div><div><b>${g.best}</b>in the biggest stampede</div></div><button class="press red" id="sOver">Stay up again</button><button class="press quiet" id="sHome">Back to the title</button>`
      : `<h2>They ate everything</h2><p>Not a crumb left. You can pick the night up again from just before wave ${n}, with your things where they were.</p><button class="press red" id="sAgain">Try wave ${n} again</button><button class="press quiet" id="sOver">Restart the night</button><button class="press quiet" id="sHome">Back to the title</button>`, { sAgain: again, sOver: over, sHome: home });
  }
  paused(g, met, { back, over, home }) {
    const list = met.filter(k => CRITTERS[k]); this.sheet(`<h2>Paused</h2>${list.length ? `<div id="who">${list.map(k => `<div><img alt="" src="${this.icons[k] || ''}"><span><b>${CRITTERS[k].name}.</b> ${CRITTERS[k].tip}</span></div>`).join('')}</div>` : '<p>The critters can wait.</p>'}<button class="press red" id="sBack">Back to the table</button><button class="press quiet" id="sMute">${this.isMuted ? 'Turn the sound on' : 'Turn the sound off'}</button><button class="press quiet" id="sOver">${g.insomnia ? 'Start again' : 'Restart the night'}</button><button class="press quiet" id="sHome">Leave to the title</button>`, { sBack: back, sOver: over, sHome: home, sMute: b => { this.act.mute(); b.textContent = this.isMuted ? 'Turn the sound on' : 'Turn the sound off'; } });
  }
  tables(awake, on, go, close) { this.sheet(`<h2>Can't sleep?</h2><p>Endless waves with everything in the drawer. A new magnet every five waves. Which table?</p>${awake ? `<button class="press red" id="tOn">Carry on from wave ${awake.wave + 1}</button>` : ''}${NIGHTS.map((n, i) => `<button class="press quiet" id="t${i}">Table ${WORDS[i]}, ${['one long bend', 'around and in', 'the loop', 'two trails', 'the knot'][i]}</button>`).join('')}<button class="press" id="tx">Not tonight</button>`, { ...Object.fromEntries(NIGHTS.map((_, i) => ['t' + i, () => go(i)])), tx: close, tOn: on }); }
  birthday({ endless, home }) { this.sheet('<h2>Happy birthday</h2><p>The week is over and the table is a mess. If you still cannot sleep, the critters never really leave.</p><button class="press red" id="sEnd">Insomnia</button><button class="press quiet" id="sHome">Back to the title</button>', { sEnd: endless, sHome: home }, true); }
  ending(g, done) { this.fridge({ note: ENDING, magnets: null, cta: 'Eat the cake', onGo: done }); }
}
