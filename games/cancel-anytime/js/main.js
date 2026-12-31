// Ties it together: the order of things, the pointer and keys, the first lessons, saving, and the loop.

import { W, H, TOWERS, KINDS, ERAS, TESTS } from './data.js';
import { Game, clamp } from './sim.js';
import { Stage } from './stage.js';
import { LOOKS, TITLE } from './look.js';
import { View } from './view.js';
import { UI, $, small, touch, pickLine } from './ui.js';
import { Sound } from './audio.js';
import { makeIcons } from './icons.js';
import { layout as titleLayout, titleDef, titleBuilder } from './title.js';
import { OPEN, CLOSE, MOM, LESSONS } from './story.js';
import { lastDay } from './last.js';

const MERCY = 5; // a month tried again starts with at least this many chances
const canvas = $('#c'), KEY = 'cancel-anytime', hyp = Math.hypot;
const blank = () => ({ v: 1, era: 0, run: null, awake: null, tests: [], done: false, best: {}, sound: true, hold: true, seen: {}, met: [], mom: null, last: false, total: { kept: 0, lost: 0, waste: 0, play: 0 } });
let save = blank(), mode = 'load', game = null, stage, view, ui; const sound = new Sound();
let speed = 1, paused = false, picked = null, moving = null, chosen = null, slowT = 0, last = 0, acc = 0, coach = null, talk = null, day = null, plan = null, pointer = null, quiet = 0, iconBook = {}, fled = 0;
const keys = new Set(), press = { id: null };

const keep = () => { try { localStorage.setItem(KEY, JSON.stringify(save)); } catch { /* private windows */ } };
const recall = () => { try { const s = JSON.parse(localStorage.getItem(KEY)); return s && s.v === 1 ? { ...blank(), ...s, total: { ...blank().total, ...s.total } } : null; } catch { return null; } };
const wait = ms => new Promise(r => setTimeout(r, ms));
const FONTS = ['400 20px Pixel', '400 20px Comic', '700 20px Comic', '400 20px Times', '700 20px Times', '20px Round', '300 20px Flat', '400 20px Flat', '900 20px Flat', '20px Chub', '500 20px Geo', '800 20px Geo', '900 20px Geo', 'italic 20px Thin', '500 20px Inter', '700 20px Inter'];

// ---- getting ready ----------------------------------------------------------------------------------------------

async function start(data) {
  save = (data && data.save) || recall() || blank(); sound.on = save.sound; sound.tune = save.hold;
  try { stage = new Stage(canvas); } catch { $('#load').innerHTML = '<p>This game needs WebGL, and this browser has it switched off.</p>'; return; }
  await Promise.race([Promise.all(FONTS.map(f => document.fonts.load(f))), wait(5000)]); ui = new UI(act, sound); ui.muted(!save.sound); view = new View(stage); view.onCoin = () => { if (mode === 'play') ui.bump('#money'); };
  toTitle(); addEventListener('resize', layout); requestAnimationFrame(t => { last = t; requestAnimationFrame(frame); }); setTimeout(() => $('#load').classList.add('gone'), 80); setTimeout(() => $('#load').hidden = true, 700);
}

// how much of the screen the page may use
function layout() {
  if (!stage) return; const w = innerWidth, h = innerHeight, was = stage.portrait; let i;
  if (mode === 'play' || mode === 'story') { const s = $('#shop').offsetHeight || 92, low = h <= 520 && w / h > 1.25; i = w <= 620 ? { t: 90, r: 2, l: 2, b: s + 6 } : low ? { t: 40, r: 4, l: 4, b: s + 4 } : { t: 48, r: 6, l: 6, b: s + 14, head: h > 700 ? 1.15 : .5 }; } else if (mode === 'title') i = h <= 520 && w > h ? { t: 6, r: 6, l: 6, b: 62 } : { t: 10, r: 6, l: 6, b: Math.min(250, h * .28) }; else i = { t: 40, r: 6, l: 6, b: 40 };
  const sig = [w, h, mode, i.b].join(); if (sig === layout.sig) return; layout.sig = sig; stage.resize(w, h, i, quality.dpr); if (was !== stage.portrait && game) { if (mode === 'title') toTitle(); else { view.load(game, view.look); view.selected = chosen; } } purse();
}
function purse() { if (mode !== 'play') { view.purse = null; return; } const r = $('#money').getBoundingClientRect(), p = stage.page(r.left + 22, r.top + 20, 2.4); view.purse = stage.at(new (view.v.constructor)(), p.x, p.y, 2.4); }
const icons = era => iconBook[era] ??= makeIcons(stage, LOOKS[era], Object.keys(TOWERS).filter(t => TOWERS[t].since <= era), Object.keys(KINDS));

// ---- the first screen ---------------------------------------------------------------------------------------------------

function toTitle() {
  mode = 'title'; paused = false; day?.stop(); day = null; talk = null; coach = null; clearHands(); ui.leave(); ui.over(null); document.body.removeAttribute('data-year'); sound.year = 1998; sound.scene(save.done ? 'beach' : 1998); sound.music?.work(false); stage.focus = null; $('#hud').hidden = true; layout.sig = 0;
  stage.portrait = innerHeight > innerWidth * 1.02; layout(); plan = titleLayout(stage, save.done); game = new Game(0, { def: titleDef(stage, plan), seed: Date.now() & 0xffff }); game.phase = 'wave'; game.now = { grit: 1e6, groups: [] }; game.t = 0; game.queue = [{ type: 'arrow', at: 1e9, gate: 0 }]; TITLE.build = titleBuilder(plan); view.mood = null; view.lookAt = null; view.noArrow = true; view.heroStyle = null; view.load(game, TITLE); view.gates.forEach(g => g.visible = false); ui.title(save); toTitle.next = .4; quiet = 3; pointer = null;
}
function titleStep(dt) {
  const g = game, b = g.btn; b.breath = 100; b.tired = false; if ((toTitle.next -= dt) < 0 && g.cursors.length < 13) { toTitle.next = 1.1 + Math.random() * 1.1; g.spawn(Math.random() < .2 ? 'lag' : Math.random() < .2 ? 'hand' : 'arrow', Math.floor(Math.random() * 4), { grit: 1e6 }); } if (g.cursors.length > 11) { const c = g.cursors[0]; if (c.age > 34) c.gone = true; }
  const list = g.cursors.filter(c => !c.in); if (pointer) list.push(pointer); const d = g.dodge(list, dt, pointer && hyp(pointer.x - b.x, pointer.y - b.y) < 3.6 ? 3.6 : 2.5); if (d > 3.6 && !b.going && (quiet -= dt) < 0) { quiet = 2.5 + Math.random() * 3; const p = g.ground.open(b.x + (Math.random() - .5) * 7, b.y + (Math.random() - .5) * 5); g.send(p.x, p.y); }
}

// ---- one year after another ------------------------------------------------------------------------------------------------------

const YEARS = [['Everything blinks.', ['#008080', '#ffffff']], ['Everything is shiny.', ['#2f93e0', '#ffffff']], ['Everything is flat.', ['#1abc9c', '#ffffff']], ['Everything is fine.', ['#f9cbc4', '#1d4a3a']], ['Everything agrees with you.', ['#e9e3ff', '#4a2fd0']]];
function openYear(g, fresh) { // the big number, then the page, then Rick
  const n = g.era, d = g.def; mode = 'story'; game = g; ui.leave(); ui.over(null); clearHands(); paused = false; ui.year(d.year); sound.year = d.year; sound.scene(null); view.noArrow = false; view.mood = null; view.heroStyle = null; stage.focus = null; if (fresh && n === 0 && !g.endless) sound.ui('modem'); else sound.ui('start');
  ui.yearCard(d.year, g.endless ? 'It never stops.' : YEARS[n][0], YEARS[n][1], () => { const s = OPEN[n]; if (!fresh || g.endless) { play(); return; } ui.letter(['Re: the button', 'rick_monthly', 'Rick', 'Rick', 'Rick AI'][n], s.rick, ['On it', 'ok', 'Got it', 'Love you too', 'Sure'][n], () => { ui.over(null); chat(s.button, () => play()); }); });
  setTimeout(() => { layout.sig = 0; $('#hud').hidden = true; layout(); view.load(g, LOOKS[n]); view.sync(.01); stage.cam = null; }, 60);
}
// the button says something, up close
function chat(lines, done, mood) { let i = 0; stage.focus = { x: game.btn.x, y: game.btn.y, zoom: stage.portrait ? .42 : .34, dz: -.55 }; view.mood = mood || null; view.lookAt = [0, .55]; view.noArrow = true; const next = () => { if (i >= lines.length) { talk = null; ui.say(null); stage.focus = null; view.noArrow = mode === 'last' && day?.phase === 'end'; view.lookAt = null; view.mood = null; done(); return; } ui.say(lines[i++], () => stage.screen(game.btn.x, game.btn.y, 1.75)); sound.note(i % 2 ? 380 : 430, .07, .1, { to: 560, type: 'triangle' }); sound.note(520, .06, .08, { to: 420, type: 'triangle', at: .09 }); talk.at = performance.now(); }; talk = { next, at: 0 }; next(); }

function play() {
  mode = 'play'; paused = false; const g = game; ui.over(null); ui.year(g.def.year); sound.scene(g.def.year); sound.music?.work(false); view.noArrow = false; ui.enter(g, icons(g.era)); view.look && (iconBook[g.era].done = 1); layout.sig = 0; layout(); purse(); ui.muted(!save.sound); gatesOn(); remember();
  if (!g.endless && g.era === 0 && g.wave === 0 && !save.seen.coach) coach = {}; else if (!g.endless && g.wave === 0) { const fresh = Object.keys(TOWERS).filter(t => TOWERS[t].since === g.era); ui.note(`New this year: ${fresh.map(t => `<b>${TOWERS[t].name}</b>`).join(' and ')}. ${fresh.length > 1 ? '' : TOWERS[fresh[0]].does}`, 9); }
}
const slot = () => game.endless ? 'awake' : 'run';
const remember = () => { if (game && mode === 'play' && game.phase === 'build') { save[slot()] = game.save(); keep(); } };
const newGame = (era, o = {}) => new Game(era, { seed: Date.now() & 0xffff, tests: o.endless ? [] : save.tests, ...o });
const resume = k => { const g = Game.load(save[k], Date.now() & 0xffff); openYear(g, false); };
function gatesOn() { const on = new Set(); const p = game.phase === 'build' ? game.plan : game.now; if (p) for (const q of p.groups) on.add(q[4] % game.gates().length); view.gateOn = on; }

function startMonth() {
  const g = game; if (!g.towers.length) { ui.toast('Build something first'); sound.ui('no'); return; } clearHands(); if (!coach) ui.note(null); remember(); fled = 0; ui.waveSize = g.plan.groups.reduce((a, q) => a + q[1], 0); g.start(); ui.coming(); gatesOn(); sound.ui('start'); sound.music?.work(true); quiet = 4; pump();
}
function goMonth() {
  const g = game; if (!g.endless && g.era === 2 && g.wave === 6 && save.momAsked !== 1) { // Mother's Day
    paused = true; clearHands(); ui.note(null); ui.letter('Rick', MOM.before.rick, 'She’s a customer', () => decide(false), '<button class="b two" id="spare" hidden>Let her through</button>'); const b = $('#spare'); const t = setInterval(() => { if (!$('#ok')) { clearInterval(t); return; } if (!$('#ok').hidden) { b.hidden = false; clearInterval(t); } }, 120); b.onclick = () => decide(true); const decide = s => { save.momAsked = 1; g.spareMom = s; keep(); ui.over(null); paused = false; mode = 'story'; chat([MOM.before.button[0], s ? 'You mean it? Okay. I’ll wait for her.' : MOM.before.button[1]], () => { mode = 'play'; startMonth(); }, s ? { happy: true } : { sad: true }); }; return;
  }
  startMonth();
}

function monthDone(e) {
  const g = game; ui.toast(`+$${e.bonus} for the month`); sound.ui('done'); sound.music?.work(false); ui.enter(g, ui.icons); gatesOn(); clearHands(); if (g.endless) { save.best[g.era] = Math.max(save.best[g.era] || 0, g.wave); } if (g.era === 4 && !g.endless || g.endless && g.era === 4) shuffle(g);
  const due = g.endless ? g.wave % 3 === 0 : [2, 4, 6].includes(g.wave) && g.wave < g.waves; if (due) { g.due = true; setTimeout(() => { if (mode === 'play' && game === g && g.phase === 'build') abTest(); }, 900); } remember();
}
function abTest() { const g = game; if (!g.due) return; g.due = false; const pool = Object.keys(TESTS).filter(t => !g.tests.has(t)); if (pool.length < 2) return; let a = save.ab, r = i => pool.splice(Math.floor(Math.random() * pool.length), 1)[0]; if (!a || a.some(t => g.tests.has(t))) { a = [r(), r()]; save.ab = a; keep(); } paused = true; clearHands(); sound.ui('message'); ui.ab(a[0], a[1], t => { g.tests.add(t); if (t === 'slack') { g.left += 3; g.leftMax += 3; } if (!g.endless) save.tests = [...g.tests]; save.ab = null; ui.over(null); paused = false; sound.ui('update'); ui.toast(`${TESTS[t].name} is live`); ui.shown = {}; for (const [q, m] of view.towers) if (q.type === 'terms') { view.sheets.lift(q); view.sheets.lay(q, view); } remember(); }); }
// 2026: the page is written fresh for every visitor, so the blocks move
function shuffle(g) {
  const base = g.def.walls, out = []; for (const w of base) { let best = w; for (let i = 0; i < 26; i++) { const x = Math.round((1.6 + Math.random() * (W - 3.2 - w[2])) * 2) / 2, y = Math.round((1.5 + Math.random() * (H - 3 - w[3])) * 2) / 2, hit = (a, b, c, d, p = 0) => x < a + c + p && x + w[2] > a - p && y < b + d + p && y + w[3] > b - p; if (g.towers.some(t => hit(t.x - .75, t.y - .6, 1.5, 1.2, .5)) || out.some(o => hit(o[0], o[1], o[2], o[3], 1.4)) || hit(g.btn.x - .6, g.btn.y - .6, 1.2, 1.2, .3) || g.gates().some(([a, b]) => hit(a - 1.6, b - 1.6, 3.2, 3.2))) continue; best = [x, y, w[2], w[3], w[4]]; break; } if (best === w && (g.towers.some(t => Math.abs(t.x - w[0] - w[2] / 2) < w[2] / 2 + .8 && Math.abs(t.y - w[1] - w[3] / 2) < w[3] / 2 + .7) || out.some(o => w[0] < o[0] + o[2] + .8 && w[0] + w[2] > o[0] - .8 && w[1] < o[1] + o[3] + .8 && w[1] + w[3] > o[1] - .8))) continue; out.push(best); }
  g.setWalls(out); view.rewall(); if (!save.seen.shuffle) { save.seen.shuffle = 1; ui.note('The page is generated fresh every month now, so <b>the blocks move</b>.', 9); }
}

function yearDone() {
  const g = game, n = g.era; mode = 'story'; clearHands(); ui.dock(false); ui.note(null); sound.scene(null); sound.ui('won'); const t = save.total; t.kept += g.kept; t.lost += g.lost; t.waste += g.waste; save.run = null; save.era = n + 1; if (n === ERAS.length - 1) save.last = true; save.lastTowers = n === ERAS.length - 1 ? g.save() : null; keep();
  const heads = ['Rick is delighted.', 'Growth!', 'So clean.', 'What a family.', 'Zero percent.'], c = CLOSE[n], mom = save.mom || 'kept'; let lines = null, after = null; if (n === 2) { lines = [['Mom', MOM[mom].mom], ['Rick', MOM[mom].rick]]; after = [MOM[mom].button]; } else if (c.rick) { lines = [['Rick', c.rick]]; after = [c.button]; }
  setTimeout(() => ui.report(g, g.def.year, { head: heads[n], lines, ok: n === 4 ? 'Is anyone left?' : 'Next' }, () => { ui.over(null); const go = () => n === ERAS.length - 1 ? beginLast() : (openYear(newGame(n + 1), true)); after ? chat(after, go, n === 2 && mom === 'freed' ? { happy: true } : { sad: true }) : go(); }), 1300);
}
function beginLast() { mode = 'last'; sound.scene(null); ui.leave(); clearHands(); if (!game || game.era !== 4) game = Game.load(save.lastTowers || newGame(4).save()); game.phase = 'build'; ui.year(2026); sound.year = 2026; layout.sig = 0; layout(); if (view.game !== game || view.look !== LOOKS[4]) { view.heroStyle = null; view.load(game, LOOKS[4]); } day = lastDay({ game, view, stage, ui, sound, save, canvas, keep, chat, done: finished, home: toTitle, icons: icons(4), pointer: () => pointer, setGame: g => { game = g; } }); }
function finished() { save.done = true; save.last = false; save.era = 0; save.run = null; save.tests = []; save.momAsked = 0; save.ab = null; keep(); }

// ---- what the buttons do --------------------------------------------------------------------------------------------------------------

const act = {
  play() { sound.wake(); sound.ui('click'); if (save.last) { game = null; beginLast(); return; } if (save.run) { resume('run'); return; } if (save.done && !save.era) { save.tests = []; save.total = blank().total; save.mom = null; save.momAsked = 0; } openYear(newGame(save.era), true); },
  fresh() { sound.wake(); sound.ui('click'); ui.ask('Start over', 'This takes you back to 1998. Your Auto-renew records stay.', 'Start over', 'Never mind', () => { save = { ...blank(), sound: save.sound, hold: save.hold, best: save.best, awake: save.awake, done: save.done, met: save.met, seen: save.seen }; keep(); ui.over(null); openYear(newGame(0), true); }, () => ui.over(null)); },
  renew() { sound.wake(); sound.ui('click'); const top = save.done ? 4 : Math.max(0, save.era); const rows = ERAS.map((e, i) => `<button class="b two" id="e${i}"${i > top ? ' disabled' : ''}>${e.year}<small>${i > top ? 'not yet' : save.best[i] ? `best: ${save.best[i]} months` : 'no record yet'}</small></button>`).join(''); const on = { shut: () => ui.over(null) }; ERAS.forEach((e, i) => on['e' + i] = () => { ui.over(null); openYear(newGame(i, { endless: true }), true); }); if (save.awake) on.go2 = () => { ui.over(null); resume('awake'); }; ui.over(ui.win('Auto-renew', `<h2>It never ends.</h2><p>Pick a year. The months keep coming until you’re fired.</p>${save.awake ? `<button class="b" id="go2">Continue ${ERAS[save.awake.era].year}, month ${save.awake.wave + 1}</button>` : ''}<div class="years">${rows}</div><button class="b two" id="shut">Back</button>`), on); },
  speed() { speed = speed === 1 ? 2 : 1; $('#speed').textContent = speed + '×'; sound.ui('click'); },
  mute() { sound.wake(); save.sound = !save.sound; sound.set(save.sound); ui.muted(!save.sound); keep(); sound.ui('click'); },
  pause() { if (mode !== 'play' || game.phase === 'lost') return; if (paused) { if ($('#back')) unpause(); return; } paused = true; clearHands(); sound.ui('click'); const show = () => ui.paused(save.met, { sound: save.sound, hold: save.hold, tune: () => { save.hold = !save.hold; sound.hold(save.hold); keep(); sound.ui('click'); show(); }, over: game.endless ? 'Start again' : `Start ${game.def.year} over`, back: unpause, restart: () => { paused = false; restart(); }, home: () => { paused = false; toTitle(); }, snd: () => { act.mute(); show(); } }); show(); },
  go() { if (mode !== 'play' || paused || game.phase === 'build' && performance.now() - (monthDone.at || 0) < 900) return; if (game.phase === 'build') { if (game.due) { abTest(); return; } goMonth(); } else if (!game.hide()) { sound.ui('no'); } else { save.seen.hid = 1; } pump(); },
  pick(type, e) {
    sound.wake(); if (mode !== 'play' || paused || game.phase === 'lost') return; if (picked === type && (!e || e.pointerType === 'mouse')) { clearHands(); return; } if (game.money < game.priceOf(type)) { ui.toast(`That costs $${game.priceOf(type)}`); sound.ui('no'); return; }
    clearHands(); picked = type; sound.ui('lift'); ui.tip(null); document.querySelector(`.slot[data-t="${type}"]`)?.classList.remove('new'); if (touch() && !coach) ui.note(`<b>${TOWERS[type].name}.</b> ${TOWERS[type].does}`); act.noted = touch(); if (e) { press.id = e.pointerId; press.from = 'shop'; press.x = e.clientX; press.y = e.clientY; press.far = false; } ghost(e ? e.clientX : innerWidth / 2, e ? e.clientY : innerHeight / 2); cursor();
  },
  update(t) { if (game.update(t)) { sound.ui('update'); pump(); remember(); ui.card(t); view.selected = t; if (coach) coach.updated = true; save.seen.updated = 1; } else sound.ui('no'); },
  sell(t) { game.sell(t); sound.ui('sell'); clearHands(); pump(); remember(); },
  home() { toTitle(); },
  noteClosed() { if (coach) { coach = null; save.seen.coach = 1; ui.point(null); keep(); } }
};
function unpause() { paused = false; ui.over(null); }
function restart() { const e = game.era, n = game.endless; save[slot()] = null; if (!n && e === 2) save.momAsked = 0; keep(); openYear(newGame(e, { endless: n }), false); }

// ---- hands --------------------------------------------------------------------------------------------------------------------------------

function clearHands() { if (picked && act.noted && !coach) ui.note(null); act.noted = false; picked = moving = null; choose(null); if (view) { view.setGhost(null); for (const m of view.towers.values()) m.group.visible = true; } press.from = null; cursor(); }
function choose(t) { chosen = t; if (view) view.selected = t; if (!ui) return; if (t) { const s = stage.screen(t.x, t.y, .6); ui.card(t, s); sound.ui('lift'); } else ui.card(null); }
function cursor() { canvas.className = mode === 'last' && day?.live ? 'none' : picked || moving ? 'grab' : mode === 'play' && cursor.over ? 'hand' : mode === 'title' || mode === 'play' ? '' : 'arrow'; }
const overUi = (x, y) => { const e = document.elementFromPoint(x, y); return !!e && e !== canvas; };
function towerAt(x, y) { let best = 1e9, out = null; const u = stage.unit; for (const t of game.towers) { const s = stage.screen(t.x, t.y, .5), dx = (x - s.x) / u, dy = (y - s.y) / u; if (Math.abs(dx) < .78 && dy > -1.0 && dy < .62) { const d = hyp(dx, dy); if (d < best) { best = d; out = t; } } } return out; }
function ghost(x, y) { const type = moving ? moving.type : picked; if (!type) return; const lift = press.touch ? stage.unit * 1.1 : 0, p = stage.page(x, y - lift, .3), s = game.spot(p.x, p.y), on = p.x > -.6 && p.y > -.6 && p.x < W + .6 && p.y < H + .6 && !overUi(x, y); view.setGhost({ type, x: s.x, y: s.y, level: moving ? moving.level : 1, on, ok: game.free(s.x, s.y, moving), moving }); }
function drop(x, y, again) {
  const g = view.hand; if (!g || !g.on) { clearHands(); return false; }
  if (moving) { if (!game.move(moving, g.x, g.y)) { ui.toast('No room there'); sound.ui('no'); return false; } sound.ui('place'); clearHands(); } else { const t = game.place(picked, g.x, g.y); if (!t) { ui.toast(game.money < game.priceOf(picked) ? 'Not enough money' : 'No room there'); sound.ui('no'); return false; } sound.ui('place'); if (!(again && game.money >= game.priceOf(picked))) clearHands(); } pump(); remember(); return true;
}
function send(x, y) { const p = stage.page(x, y); if (p.x < -2 || p.y < -2 || p.x > W + 2 || p.y > H + 2) return; game.send(p.x, p.y); if (coach) coach.sent = (coach.sent || 0) + 1; fled++; }

canvas.addEventListener('pointerdown', e => {
  sound.wake(); const t = e.pointerType !== 'mouse'; Object.assign(press, { id: e.pointerId, x: e.clientX, y: e.clientY, far: false, touch: t, from: null }); canvas.focus({ preventScroll: true });
  if (talk) { if (performance.now() - talk.at > 220) talk.next(); return; } if (mode === 'title') { pointer = stage.page(e.clientX, e.clientY); return; } if (mode === 'last') { pointer = stage.page(e.clientX, e.clientY); day?.down(e, pointer); return; } if (mode !== 'play' || paused || game.phase === 'lost') return; e.preventDefault();
  if (e.button === 2) { if (picked || moving) clearHands(); else { press.from = 'floor'; send(e.clientX, e.clientY); } return; }
  if (picked || moving) { ghost(e.clientX, e.clientY); if (!t) drop(e.clientX, e.clientY, e.shiftKey); else press.from = 'ghost'; return; }
  const w = towerAt(e.clientX, e.clientY); if (w) { press.from = 'tower'; press.tower = w; return; } if (chosen) { choose(null); if (game.phase === 'build') return; } press.from = 'floor'; send(e.clientX, e.clientY); pump();
});
addEventListener('pointermove', e => {
  if (!stage || !game) return; const x = e.clientX, y = e.clientY, mine = e.pointerId === press.id && press.from; if (mine && hyp(x - press.x, y - press.y) > (e.pointerType === 'mouse' ? 7 : 13)) press.far = true;
  if (mode === 'title' || mode === 'last') { pointer = stage.page(x, y); day?.move?.(pointer); return; } if (mode !== 'play' || paused) return; if (picked || moving) { press.touch = e.pointerType !== 'mouse'; ghost(x, y); return; }
  if (mine && press.from === 'tower' && press.far) { if (game.phase === 'build') { const t = press.tower; clearHands(); moving = t; press.from = 'ghost'; press.id = e.pointerId; press.drag = true; ghost(x, y); cursor(); return; } press.from = 'floor'; }
  if (mine && press.from === 'floor' && press.far) { const now = performance.now(); if (now - (press.sent || 0) > 90) { press.sent = now; send(x, y); } } // hold and drag to lead him
  if (e.pointerType === 'mouse') { const o = e.target === canvas && !!towerAt(x, y); if (o !== cursor.over) { cursor.over = o; cursor(); } }
});
const up = e => {
  if (e.pointerId !== press.id) return; const f = press.from, x = e.clientX, y = e.clientY; press.id = null; press.from = null; if (mode !== 'play' || paused) return; if (e.type === 'pointercancel') { if (f === 'ghost' || f === 'shop') clearHands(); return; }
  if (f === 'shop') { if (press.far) { if (overUi(x, y)) clearHands(); else drop(x, y) || (e.pointerType !== 'mouse' && clearHands()); } } else if (f === 'ghost') { if (press.drag || press.touch) { press.drag = false; if (!drop(x, y)) clearHands(); } } else if (f === 'tower' && !press.far) choose(chosen === press.tower ? null : press.tower);
};
addEventListener('pointerup', up); addEventListener('pointercancel', up);
// After a quick drag, phones like to swallow the next tap. A finger that goes down and up on one button always counts, once.
{ let q = null; addEventListener('pointerdown', e => { const b = e.pointerType !== 'mouse' && e.target.closest?.('button'); q = b ? { b, x: e.clientX, y: e.clientY } : null; }, true);
  addEventListener('pointerup', e => { const p = q; q = null; if (!p || hyp(e.clientX - p.x, e.clientY - p.y) > 14) return; const { b } = p; let came = false; const mark = () => { came = true; }, late = v => { if (v.isTrusted) { v.stopImmediatePropagation(); v.preventDefault(); } }; b.addEventListener('click', mark, true); setTimeout(() => { b.removeEventListener('click', mark, true); if (came || !b.isConnected || b.disabled) return; b.click(); b.addEventListener('click', late, true); setTimeout(() => b.removeEventListener('click', late, true), 500); }, 70); }, true); }
 canvas.addEventListener('contextmenu', e => e.preventDefault()); addEventListener('blur', () => keys.clear());
$('#over').addEventListener('pointerdown', () => sound.wake()); addEventListener('pointerup', () => { if (sound.c || mode === 'title') sound.wake(); }, true); // on phones only a lifted finger may start sound
addEventListener('keydown', e => {
  const k = e.key.toLowerCase(); if (e.metaKey || e.ctrlKey || e.altKey) return; sound.wake(); if (talk && (k === ' ' || k === 'enter')) { e.preventDefault(); if (!e.repeat && performance.now() - talk.at > 220) talk.next(); return; }
  if (mode !== 'play') return; if (['arrowup', 'arrowdown', 'arrowleft', 'arrowright', 'w', 'a', 's', 'd'].includes(k) && !paused) { keys.add(k); if (k.startsWith('arrow')) e.preventDefault(); } if (k === 'escape') { if (picked || moving || chosen) clearHands(); else act.pause(); return; } if (k === 'p') return act.pause(); if (paused || e.repeat) return;
  if (k === ' ') { if (e.target.tagName === 'BUTTON' && e.target !== $('#go') && e.target.matches(':focus-visible')) return; e.preventDefault(); act.go(); } if (k === 'f') act.speed(); if (k === 'm') act.mute(); const t = ui.list?.[+k - 1]; if (t) { act.pick(t, null); if (picked && view.lastMouse) { press.touch = false; ghost(view.lastMouse.x, view.lastMouse.y); } } if (k === 'u' && chosen) act.update(chosen); if ((k === 'x' || k === 'delete' || k === 'backspace') && chosen) act.sell(chosen);
});
addEventListener('keyup', e => keys.delete(e.key.toLowerCase())); canvas.addEventListener('pointermove', e => { if (view) view.lastMouse = { x: e.clientX, y: e.clientY }; }); document.documentElement.addEventListener('pointerleave', () => { if (mode === 'title') pointer = null; });
document.addEventListener('visibilitychange', () => { sound.rest(document.hidden); if (document.hidden && mode === 'play' && !paused && game.phase === 'wave') act.pause(); });
function steer() { if (!keys.size || mode !== 'play' || paused) return; const h = (keys.has('arrowright') || keys.has('d') ? 1 : 0) - (keys.has('arrowleft') || keys.has('a') ? 1 : 0), v = (keys.has('arrowdown') || keys.has('s') ? 1 : 0) - (keys.has('arrowup') || keys.has('w') ? 1 : 0); if (!h && !v) return; const n = h && v ? 1.6 : 2.2, dx = stage.portrait ? v : h, dy = stage.portrait ? h : v; game.send(game.btn.x + dx * n, game.btn.y + dy * n); view.targetT = 9; if (coach) coach.sent = (coach.sent || 0) + .1; }

// ---- the first lessons ----------------------------------------------------------------------------------------------------------------------

const close = (g, d) => g.cursors.some(c => !c.in && hyp(c.x - g.btn.x, c.y - g.btn.y) < d);
const STEPS = [ // each one waits for its moment, and goes away when the thing it asks for has happened
  { say: 'run', when: () => true, done: (g, c) => c.sent >= 1 && c.t > 1.2 },
  { say: 'place', at: '.slot[data-t=popup]', when: (g, c) => c.said.has('run') && g.phase === 'build' && g.wave === 0, done: g => g.towers.length > 0 },
  { say: 'more', at: '.slot[data-t=popup]', when: (g, c) => c.said.has('place') && g.phase === 'build' && g.wave === 0 && g.money >= g.priceOf('popup'), done: g => g.towers.length > 2 || g.money < g.priceOf('popup') },
  { say: 'go', at: '#go', when: (g, c) => c.said.has('place') && g.phase === 'build' && g.wave === 0, done: g => g.phase === 'wave' },
  { say: 'flee', when: g => g.phase === 'wave' && close(g, 6), done: (g, c) => (c.s0 ??= c.sent, c.sent > c.s0 && c.t > 2) || g.phase === 'build' },
  { say: 'paid', when: g => g.phase === 'wave' && g.kept > 0 && !close(g, 7), done: (g, c) => c.t > 5.5 || g.phase === 'build' && c.t > 3.5 },
  { say: 'update', when: g => g.phase === 'build' && g.wave > 0, done: (g, c) => c.updated || g.phase === 'wave' },
  { say: 'hide', at: '#go', when: (g, c) => g.phase === 'wave' && c.said.has('flee') && close(g, 3.6) && g.btn.wait <= 0, done: (g, c) => g.btn.hide > 0 || g.phase === 'build' && c.t > 4 }
];
function teach(dt) {
  if (!coach) return; const c = coach; c.said ??= new Set(); c.sent ??= 0; if (c.on) { c.t += dt; if (c.on.done(game, c)) { c.on = null; c.gap = .5; ui.note(null); ui.point(null); } return; } if ((c.gap = (c.gap || 0) - dt) > 0) return;
  const s = STEPS.find(q => !c.said.has(q.say) && q.when(game, c)); if (s) { c.on = s; c.t = 0; c.said.add(s.say); ui.note(LESSONS[s.say](touch())); ui.point(s.at); } else if (c.said.size === STEPS.length || game.wave > 3 || game.era > 0) { coach = null; save.seen.coach = 1; keep(); }
}
function once(k, html, secs) { if (save.seen[k] || coach && coach.on) return; save.seen[k] = 1; keep(); ui.note(html, secs || 8); }

// ---- the loop ----------------------------------------------------------------------------------------------------------------------------------

const over = c => () => c.gone && c.t0 ? c.t0 : (c.t0 = stage.screen(c.x, c.y, .9));
function pump() { // everything the rules said happened since last time
  const list = game.events; if (!list.length) return; game.events = [];
  for (const e of list) {
    if (e.k === 'hit' && e.d > 40 && e.by?.type === 'puppy') slowT = Math.max(slowT, .03); view.handle(e); if (mode === 'title') { if (e.k === 'press') { game.phase = 'wave'; sound.play({ k: 'sure' }); } continue; } if (mode === 'last') { if (e.k === 'press') day?.freed(e.c); continue; } sound.play(e, game); if (mode !== 'play') continue;
    switch (e.k) {
      case 'quit': if (Math.random() < .42 || KINDS[e.c.type].heavy) { const s = stage.screen(e.c.x, e.c.y, .9); ui.mutter(e.c.type === 'mom' ? 'Never mind, sweetie.' : e.c.type === 'law' ? 'I’ll do it tomorrow.' : pickLine('quit', e.c.id), () => s, 'up'); } if (e.c.type === 'mom') { save.mom = 'kept'; keep(); } if (e.c.type === 'law') { slowT = .9; ui.shout('He’ll do it tomorrow', 2.2); } break;
      case 'press': { const s = stage.screen(game.btn.x, game.btn.y, 1.4); if (e.c.type === 'mom') { save.mom = 'freed'; keep(); ui.mutter('Thank you, sweetie!', () => s, 'free'); view.mood = { happy: true }; setTimeout(() => { view.mood = null; }, 2600); break; } slowT = .22; ui.bump('#gone'); if (e.c.type === 'law') { ui.mutter('Exhibit A.', () => s, 'free'); break; } ui.mutter(pickLine('free', e.c.id), () => s, 'free'); if (!save.seen.pressed) { save.seen.pressed = 1; keep(); if (!coach?.on) ui.note(LESSONS.pressed(game.left), 8); } break; }
      case 'sure': ui.mutter('Are you sure?', () => stage.screen(game.btn.x, game.btn.y, 1.4), 'free'); break;
      case 'tired': once('tired', LESSONS.tired(), 8); break;
      case 'wave': if (e.meet) meet(e.meet); if (!coach && game.wave === 0 && game.era === 0) meet('arrow', true); break;
      case 'waveEnd': monthDone.at = performance.now(); monthDone(e); break;
      case 'won': monthDone.at = performance.now(); yearDone(); break;
      case 'lost': { const g = game; ui.dock(false); ui.note(null); clearHands(); sound.scene(null, { cut: true }); sound.ui('lost'); if (g.endless) { save.best[g.era] = Math.max(save.best[g.era] || 0, g.wave); save.awake = null; keep(); } setTimeout(() => { if (game !== g) return; g.endless ? ui.report(g, g.def.year, { head: `Fired after ${g.wave} ${g.wave === 1 ? 'month' : 'months'}.`, ok: 'Go again', two: 'Back to the title', onTwo: () => { ui.over(null); toTitle(); } }, () => { ui.over(null); openYear(newGame(g.era, { endless: true }), false); }) : ui.fired({ n: g.lost, petty: save.run ? petty() : 0, kind: save.run && save.run.left < MERCY, over: `Start ${g.def.year} over`, again: () => { ui.over(null); save.run ? retry() : restart(); }, restart: () => { ui.over(null); restart(); }, home: () => { ui.over(null); toTitle(); } }); }, 1300); break; }
      case 'y2k': ui.shout('00:00', 2.6); once('y2k', 'The year is <b>1900</b>. Every pop-up is restarting. Run!', 5); document.body.classList.add('off'); sound.scene(null, { cut: true }); break;
      case 'reboot': document.body.classList.remove('off'); sound.scene(game.def.year, { wait: .5 }); sound.music?.work(true); break;
      case 'stamp': if (!save.seen.stamp) once('stamp', 'He stamps your towers shut for a while. <b>Lead him away</b> from the good ones.', 9); break;
      case 'ghost': once('ghost', 'Your assistant made up a button that doesn’t exist. Some people believe it.', 8); break;
    }
  }
}
const petty = () => 60 + (save.run?.era || 0) * 45; // what Rick finds in the snack budget
function retry() { const r = save.run; r.left = Math.max(r.left, MERCY); r.money += petty(); r.tries = (r.tries || 0) + 1; keep(); const g = Game.load(save.run, Date.now() & 0xffff); game = g; mode = 'play'; view.load(g, LOOKS[g.era]); play(); }
function meet(k, silent) { if (save.met.includes(k)) return; save.met.push(k); keep(); if (!silent) ui.note(`<b>${KINDS[k].name}.</b> ${KINDS[k].tip}`, 9); }
function chatter(dt) { if (game.phase !== 'wave' || (quiet -= dt) > 0) return; quiet = 1.3 + Math.random() * 2; const l = game.cursors.filter(c => !c.gone && !c.in && c.type !== 'bot'); if (l.length) { const c = l[Math.floor(Math.random() * l.length)]; ui.mutter(c.type === 'mom' ? 'How do I turn this off?' : c.type === 'law' ? 'Section 4, paragraph 2' : game.btn.hide > 0 ? 'where did it go' : pickLine('', Math.floor(Math.random() * 99)), over(c)); } }

const quality = { dpr: undefined, n: 0, s: 0 };
function watch(dt) { // if the machine is struggling, draw fewer pixels, not fewer frames
  const q = quality; q.n++; q.s += dt; if (q.n < 100) return; const fps = q.n / q.s; q.n = q.s = 0; if (document.hidden) return; if (fps < 45) { if (!stage.plain && stage.mirrorOn) stage.plain = true; else if (stage.dpr > .85) { q.dpr = Math.max(.8, stage.dpr * .8); layout.sig = 0; layout(); } }
}
function frame(t) {
  requestAnimationFrame(frame); const dt = Math.min(.05, (t - last) / 1000 || .016); last = t; tickAll(dt); stage.render(); watch(dt);
}
function tickAll(dt) {
  if (mode === 'load' || !game) return; sound.music?.door(paused || mode === 'play' && game.btn.hide > 0); sound.music?.tick(); if (paused) { view.sync(0); ui.tick(dt); return; } steer(); slowT = Math.max(0, slowT - dt); const busy = mode === 'play' && game.phase === 'wave' && (picked || chosen), rate = (mode === 'play' && game.phase === 'wave' ? speed : 1) * (busy ? .28 : 1) * (slowT > 0 ? .18 : 1);
  if (mode === 'play' || mode === 'title' || mode === 'last' || mode === 'story') { acc = Math.min(acc + dt * rate, .14); while (acc >= 1 / 60) { if (mode === 'title') titleStep(1 / 60); else if (mode === 'last') day?.step(1 / 60); if (mode === 'play' || mode === 'title' || mode === 'story' && game.phase === 'build') game.step(1 / 60); acc -= 1 / 60; } pump(); }
  if (mode === 'play') { save.total.play += dt; teach(dt); ui.refresh(picked || moving?.type); chatter(dt); if (chosen) { if (!game.towers.includes(chosen)) choose(null); } } if (mode === 'last') { save.total.play += dt; day?.tick(dt); }
  view.sync(dt * (slowT > 0 ? .3 : busy ? .5 : speed === 2 && mode === 'play' && game.phase === 'wave' ? 1.5 : 1)); ui.tick(dt); const p = view.hero.phase; if (mode !== 'title' && Math.floor(p / Math.PI) !== frame.foot) { frame.foot = Math.floor(p / Math.PI); if (hyp(game.btn.vx, game.btn.vy) > 1.2 && game.btn.hide <= 0) sound.step(frame.foot); }
}

const hot = window.claude?.hot; hot?.snapshot?.(() => ({ save })); hot?.ready ? hot.ready(start) : start(hot?.data ?? {});
window.cancel = { get game() { return game; }, get stage() { return stage; }, get view() { return view; }, get save() { return save; }, get mode() { return mode; }, get talk() { return talk; }, get day() { return day; }, get paused() { return paused; }, sound, ui, act, tickAll, startMonth, openYear, newGame, beginLast, keep, quality, set(k, v) { save[k] = v; } }; // for poking at from the console
