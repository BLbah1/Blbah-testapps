// Everything drawn with HTML: the bars, the shop, cards, windows and speech.

import { TOWERS, KINDS, TESTS, MUTTERS, GIVEUPS, MADE_IT } from './data.js';

export const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
export const small = () => innerWidth <= 620, touch = () => matchMedia('(hover: none)').matches;
const SOUND = ['<svg viewBox="0 0 20 20" fill="currentColor"><path d="M2 7h4l5-4v14l-5-4H2z"/><path d="M13.5 6.5a5 5 0 010 7M15.8 4a8.5 8.5 0 010 12" fill="none" stroke="currentColor" stroke-width="1.8"/></svg>', '<svg viewBox="0 0 20 20" fill="currentColor"><path d="M2 7h4l5-4v14l-5-4H2z"/><path d="M13 7l5 6M18 7l-5 6" stroke="currentColor" stroke-width="2" fill="none"/></svg>'];

export class UI {
  constructor(act, sound) {
    this.act = act; this.sound = sound; this.icons = {}; this.shown = {}; this.muts = [...Array(9)].map(() => { const e = document.createElement('div'); e.className = 'mut'; $('#muts').append(e); return { e, t: 9 }; }); this.toastT = 0;
    $('#speed').onclick = () => act.speed(); $('#mute').onclick = () => act.mute(); $('#pause').onclick = () => act.pause(); const go = $('#go'); go.addEventListener('pointerdown', e => { go.eat = e.pointerType !== 'mouse'; if (go.eat) act.go(); }); go.onclick = () => { if (go.eat) { go.eat = false; return; } act.go(); }; // a finger hides him at once, without waiting for it to lift
     $('#play').onclick = () => act.play(); $('#fresh').onclick = () => act.fresh(); $('#renew').onclick = () => act.renew(); $('#note button').onclick = () => { this.note(null); act.noteClosed?.(); };
  }
  year(y) { document.body.dataset.year = y; }
  muted(m) { $('#mute').innerHTML = SOUND[m ? 1 : 0]; }

  // ---- while playing ----
  enter(g, icons) {
    this.g = g; this.icons = icons; this.shown = {}; $('#hud').hidden = false; $('#dock').classList.remove('away'); const list = this.list = Object.keys(TOWERS).filter(t => TOWERS[t].since <= g.era); $('#shop').classList.toggle('many', list.length > 6);
    $('#shop').innerHTML = list.map((t, i) => `<button class="slot${TOWERS[t].since === g.era && g.wave === 0 && !g.endless ? ' new' : ''}" data-t="${t}" aria-label="${TOWERS[t].name}, ${TOWERS[t].cost} dollars"><kbd>${i + 1}</kbd><img alt="" src="${icons[t] || ''}"><b>$${TOWERS[t].cost}</b></button>`).join('');
    for (const b of $('#shop').children) { const t = b.dataset.t; b.onpointerdown = e => { e.preventDefault(); b.releasePointerCapture?.(e.pointerId); this.act.pick(t, e); }; b.onclick = e => { if (e.detail === 0) this.act.pick(t, null); }; b.onpointerenter = e => { if (e.pointerType === 'mouse') this.tip(t, b); }; b.onpointerleave = () => this.tip(null); }
    this.coming(); this.refresh();
  }
  leave() { $('#hud').hidden = true; $('#dock').classList.add('away'); this.note(null); this.card(null); this.tip(null); $('#title').hidden = true; this.say(null); this.hush(); }
  dock(on) { $('#dock').classList.toggle('away', !on); }
  coming() {
    const g = this.g, e = $('#coming'); if (g.phase === 'wave') { e.innerHTML = '<i></i>'; this.total = g.queue.length + g.cursors.length + (g.done || 0); return; } const n = {}; const p = g.plan; if (!p) return; for (const [k, c] of p.groups) n[k] = (n[k] || 0) + c; e.innerHTML = Object.entries(n).map(([k, c]) => `<span title="${KINDS[k].name}"><img alt="${KINDS[k].name}" src="${this.icons[k] || ''}">${KINDS[k].takes > 9 || k === 'mom' ? '' : c}</span>`).join('');
  }
  refresh(picked) {
    const g = this.g, s = this.shown, put = (k, v, f) => { if (s[k] !== v) { s[k] = v; f(v); } }; put('money', g.money, v => { $('#money b').textContent = '$' + v; }); const out = g.leftMax - g.left; put('gone', out + '/' + g.leftMax, v => { $('#gone b').textContent = v; $('#gone').classList.toggle('near', g.left <= 3); });
    put('month', g.wave + g.phase, () => { $('#month b').textContent = g.endless ? `Month ${g.wave + 1}` : g.def.months[Math.min(g.wave, g.def.months.length - 1)]; });
    for (const b of $('#shop').children) { const t = b.dataset.t, c = g.priceOf(t); put('p' + t, c + (g.money < c ? '-' : '+'), () => { b.lastChild.textContent = '$' + c; b.classList.toggle('poor', g.money < c); }); b.classList.toggle('on', picked === t); }
    const go = $('#go'), b = g.btn; if (g.phase === 'build') put('go', 'build', () => { go.className = 'b'; go.firstChild.textContent = g.wave ? 'Next month' : 'Start'; go.lastChild.textContent = touch() ? '' : 'Space'; }); else { put('go', 'wave', () => { go.className = 'b hide'; go.firstChild.textContent = 'Hide'; go.lastChild.textContent = touch() ? '' : 'Space'; }); const q = b.hide > 0 ? b.hide / b.hideMax : b.wait > 0 ? 1 - b.wait / g.hideWait : 1; put('q', q.toFixed(2), v => go.style.setProperty('--q', v)); put('ready', q >= 1 && b.hide <= 0, v => { go.disabled = false; go.style.filter = v || b.hide > 0 ? '' : 'saturate(.35)'; }); }
    if (g.phase === 'wave') { const left = g.queue.length + g.cursors.length; this.most = Math.max(this.most || 0, left); put('left', (1 - (g.queue.length + g.cursors.reduce((a, c) => a + c.hp / c.max, 0)) / Math.max(1, this.waveSize)).toFixed(2), v => $('#coming').style.setProperty('--k', Math.max(0, v))); }
  }
  bump(id) { const e = $(id); e.classList.remove('bump'); void e.offsetWidth; e.classList.add('bump'); }
  point(sel) { document.querySelectorAll('.point').forEach(e => e.classList.remove('point')); if (sel) $(sel)?.classList.add('point'); }

  // ---- small cards ----
  note(html, secs) { const n = $('#note'); clearTimeout(this.noteT); if (!html) { n.hidden = true; return; } n.firstChild.innerHTML = html; n.hidden = false; n.style.animation = 'none'; void n.offsetWidth; n.style.animation = 'pop .3s cubic-bezier(.2, 1.5, .4, 1)'; if (secs) this.noteT = setTimeout(() => { n.hidden = true; }, secs * 1000); }
  toast(s) { const t = $('#toast'); t.textContent = s; t.classList.add('on'); clearTimeout(this.toastT); this.toastT = setTimeout(() => t.classList.remove('on'), 1700); }
  tip(type, by) { const e = $('#tip'); if (!type || touch()) { e.hidden = true; return; } const T = TOWERS[type]; e.innerHTML = `<h3>${T.name}<span>$${this.g.priceOf(type)}</span></h3><p>${T.does}</p>`; e.hidden = false; const r = by.getBoundingClientRect(), w = e.offsetWidth, h = e.offsetHeight; e.style.left = Math.max(8, Math.min(innerWidth - w - 8, r.left + r.width / 2 - w / 2)) + 'px'; e.style.top = r.top - h - 16 + 'px'; }
  card(t, at) {
    const e = $('#card'), g = this.g; if (!t) { e.hidden = true; this.cardFor = null; return; } this.cardFor = t; const T = TOWERS[t.type], c = g.updatePrice(t), dots = `<span class="dots">${[1, 2, 3].map(i => `<i class="${i <= t.level ? 'on' : ''}"></i>`).join('')}</span>`, more = t.level === 3 ? `<p><b>Version 3.</b> ${T.trait}</p>` : t.level === 2 ? `<p><b>Version 3:</b> ${T.trait}</p>` : '';
    e.innerHTML = `<h3>${T.name}${dots}</h3><p>${T.does}</p>${more}<p>${t.kills ? `Kept <b>${t.kills}</b> ${t.kills === 1 ? 'person' : 'people'} subscribed.` : 'Hasn’t kept anyone yet.'}</p><div class="row">${c ? `<button class="b" id="up"${g.money < c ? ' disabled' : ''}>Update $${c}</button>` : ''}<button class="b two" id="sell">Remove +$${g.sellPrice(t)}</button></div>`; e.hidden = false;
    $('#up')?.addEventListener('click', () => this.act.update(t)); $('#sell').onclick = () => this.act.sell(t); if (at) this.cardAt = at; const w = e.offsetWidth, h = e.offsetHeight, p = this.cardAt || { x: innerWidth / 2, y: innerHeight / 2 }; if (small()) { e.style.left = (innerWidth - w) / 2 + 'px'; e.style.top = innerHeight - h - 148 + 'px'; } else { let x = p.x + 62; if (x + w > innerWidth - 10) x = p.x - w - 62; e.style.left = Math.max(10, x) + 'px'; e.style.top = Math.max(62, Math.min(innerHeight - h - 116, p.y - h / 2)) + 'px'; }
  }

  // ---- words over people's heads ----
  mutter(s, get, kind = '') { const m = this.muts.reduce((a, b) => b.t > a.t ? b : a); m.t = 0; m.get = get; m.life = kind === 'free' ? 1.7 : kind === 'up' ? 1.05 : 1.7; m.up = kind !== ''; m.e.textContent = s; m.e.className = 'mut ' + kind; m.w = m.e.offsetWidth; }
  hush() { for (const m of this.muts) { m.t = 9; m.e.style.opacity = 0; } }
  shout(s, t = 1.1, tone = '') { const e = $('#shout'); e.className = tone; e.textContent = s; e.animate([{ opacity: 0, transform: 'translate(-50%,-50%) scale(1.6)' }, { opacity: 1, transform: 'translate(-50%,-50%) scale(1)', offset: .14 }, { opacity: 1, transform: 'translate(-50%,-50%) scale(1.02)', offset: .8 }, { opacity: 0, transform: 'translate(-50%,-50%) scale(1.05)' }], { duration: t * 1000, easing: 'ease-out' }); }
  // the button talks. at() gives the place above his head
  say(s, at) { const e = $('#say'); this.sayAt = at; if (!s) { e.hidden = true; return; } e.textContent = s; e.hidden = false; e.style.animation = 'none'; void e.offsetWidth; e.style.animation = 'fade .18s'; this.saySize = [e.offsetWidth, e.offsetHeight]; this.placeSay(); }
  placeSay() { const e = $('#say'); if (e.hidden || !this.sayAt) return; const p = this.sayAt(), [w, h] = this.saySize, x = Math.max(10, Math.min(innerWidth - w - 10, p.x - w / 2)); e.style.transform = `translate(${x}px, ${Math.max(10, p.y - h - 16)}px)`; e.style.setProperty('--tx', Math.max(22, Math.min(w - 22, p.x - x)) + 'px'); }
  tick(dt) { this.placeSay(); for (const m of this.muts) { if (m.t > 5) continue; m.t += dt; if (m.t > m.life) { m.t = 9; m.e.style.opacity = 0; continue; } const p = m.get(); if (!p) { m.t = 9; m.e.style.opacity = 0; continue; } const x = Math.max(4, Math.min(innerWidth - m.w - 4, p.x - m.w / 2)), k = Math.min(1, m.t * 9) * Math.min(1, (m.life - m.t) * 5); m.e.style.transform = `translate(${x}px, ${p.y - 34 - (m.up ? m.t * 34 : 0)}px)`; m.e.style.opacity = k; } }

  // ---- windows ----
  over(html, on = {}, clear) { const o = $('#over'); if (!html) { o.hidden = true; o.innerHTML = ''; return; } o.className = clear ? 'clear' : ''; o.innerHTML = html; o.hidden = false; o.style.animation = 'none'; void o.offsetWidth; o.style.animation = ''; for (const [id, f] of Object.entries(on)) { const e = o.querySelector('#' + id); if (e) e.onclick = f; } o.scrollTop = 0; (o.querySelector('.b:not(.two)') || o.querySelector('button'))?.focus({ preventScroll: true }); }
  win(title, body) { return `<div class="win box" role="dialog" aria-label="${esc(title)}"><div class="bar"><span>${esc(title)}</span></div><div class="in">${body}</div></div>`; }
  yearCard(y, line, cols, then) { const e = $('#year'); e.hidden = false; e.className = ''; e.style.background = cols[0]; e.style.color = cols[1]; e.firstChild.textContent = y; e.lastChild.textContent = line; setTimeout(() => { then(); e.classList.add('go'); setTimeout(() => { e.hidden = true; }, 650); }, 1500); }
  // one message after another, then a button to answer
  letter(from, list, answer, done, extra = '') { this.over(this.win(from, `<div class="msgs"></div>${extra}<button class="b" id="ok" hidden>${esc(answer)}</button>`), { ok: () => { clearTimeout(this.lt); done(); } }); const box = $('#over .msgs'); let i = 0; const next = () => { if (i >= list.length) { const b = $('#ok'); if (b) { b.hidden = false; b.focus({ preventScroll: true }); } return; } const p = document.createElement('p'); p.textContent = list[i++]; box.append(p); this.sound.ui('message'); this.lt = setTimeout(next, i >= list.length ? 350 : Math.min(1500, 480 + list[i - 1].length * 17)); }; $('#over').onclick = e => { if (i < list.length && e.target.id !== 'ok') { clearTimeout(this.lt); next(); } }; next(); }
  ab(a, b, pick) { const c = (t, l) => `<button id="v${l}"><i>${l}</i><b>${TESTS[t].name}</b><span>${TESTS[t].text}</span></button>`; this.over(this.win('A/B test', `<h2>Which one wins?</h2><p>Half the visitors saw A. Half saw B. The winner stays on the site for good.</p><div class="ab">${c(a, 'A')}${c(b, 'B')}</div>`), { vA: () => pick(a), vB: () => pick(b) }); $('#over .ab button').blur(); }
  report(g, year, o, done) {
    const best = Object.entries(g.best).sort((a, b) => b[1] - a[1])[0], hours = Math.round(g.waste / 60 * 10) / 10; this.over(this.win(`${year}, the year in numbers`, `<h2>${o.head}</h2><div class="facts"><div><b>${g.kept}</b>people stayed</div><div><b>${g.lost}</b>got away</div><div><b>${hours}</b>hours of their time wasted</div>${best ? `<div><b><img alt="" src="${this.icons[best[0]] || ''}">${best[1]}</b>kept by ${TOWERS[best[0]].name.toLowerCase()}</div>` : ''}</div>${o.lines ? `<div class="quote">${o.lines.map(([w, s]) => `<p><b>${w}:</b> ${esc(s)}</p>`).join('')}</div>` : ''}<button class="b" id="ok">${o.ok}</button>${o.two ? `<button class="b two" id="two">${o.two}</button>` : ''}`), { ok: done, two: o.onTwo });
  }
  fired(o) { const give = [o.kind && 'looks away for the first five', o.petty && `finds $${o.petty} in the snack budget`].filter(Boolean).join(' and '); this.over(this.win('Your position at Monthly', `<h2>You’re fired.</h2><p>${o.n > 1 ? `${o.n} people` : o.n ? 'Somebody' : 'The regulator'} found the button. Rick has asked for your badge, and your chair.</p>${give ? `<p>Try the month again and he ${give}.</p>` : ''}<button class="b" id="again">Try this month again</button><button class="b two" id="over1">${o.over}</button><button class="b two" id="home">Back to the title</button>`), { again: o.again, over1: o.restart, home: o.home }); }
  paused(met, o) { const m = met.filter(k => KINDS[k]); this.over(this.win('Paused', `<button class="b" id="back">Back to work</button><button class="b two" id="over1">${o.over}</button><div class="pair"><button class="b two" id="snd">Sound: ${o.sound ? 'on' : 'off'}</button><button class="b two" id="hold"${o.sound ? '' : ' disabled'}>Hold music: ${o.hold && o.sound ? 'on' : 'off'}</button></div><button class="b two" id="home">Quit to the title</button>${m.length ? `<div id="who">${m.map(k => `<div><img alt="" src="${this.icons[k] || ''}"><span><b>${KINDS[k].name}.</b> ${KINDS[k].tip}</span></div>`).join('')}</div>` : ''}`), { back: o.back, over1: o.restart, home: o.home, snd: o.snd, hold: o.tune }); }
  ask(title, text, yes, no, onYes, onNo) { this.over(this.win(title, `<p>${text}</p><button class="b" id="y">${yes}</button><button class="b two" id="n">${no}</button>`), { y: onYes, n: onNo }); }
  title(save) { $('#title').hidden = false; $('#play').textContent = save.run ? 'Continue' : save.done ? 'Play again' : 'Start free trial'; $('#fresh').hidden = !save.run && !save.era; $('#fine').innerHTML = save.done ? 'No terms. Really.' : '* Terms apply.'; }
}
export const pickLine = (kind, i) => { const l = kind === 'quit' ? GIVEUPS : kind === 'free' ? MADE_IT : MUTTERS; return l[i % l.length]; };
