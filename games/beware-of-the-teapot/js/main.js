// Ties the rules, the drawing, the sound and the person together.

import { COLS, ROWS, THINGS, CRITTERS, NIGHTS, MAGNETS } from './data.js';
import { Game, clamp } from './sim.js';
import { Stage } from './stage.js';
import { View, warmPuppets } from './view.js';
import { UI, small } from './ui.js';
import { Sound } from './audio.js';
import { makeIcons } from './icons.js';
import { sign } from './models.js';
import { PUPPETS } from './shapes.js';

const $ = s => document.querySelector(s), canvas = $('#table'), KEY = 'beware-of-the-teapot';
const blank = () => ({ v: 1, night: 0, magnets: [], offer: null, run: null, awake: null, done: false, best: 0, sound: true, seen: {}, met: [] });
let save = blank(), mode = 'load', game = null, stage, view, ui, sound = new Sound();
let speed = 1, paused = false, picked = null, moving = null, pinned = false, hoverThing = null, selected = null, hitstop = 0, dawnT = 0, overT = 0, titleT = 0, idle = 0, coach = null, signMesh = null, last = 0, acc = 0;
const keys = new Set(), press = { id: null };

const keep = () => { try { localStorage.setItem(KEY, JSON.stringify(save)); } catch { /* private windows */ } };
const recall = () => { try { const s = JSON.parse(localStorage.getItem(KEY)); return s && s.v === 1 ? { ...blank(), ...s } : null; } catch { return null; } };

// ---- getting ready ---------------------------------------------------------------------------------------

async function start(data) {
  save = (data && data.save) || recall() || blank(); sound.on = save.sound;
  try { stage = new Stage(canvas); } catch (e) { $('#load p').textContent = 'This game needs WebGL, and this browser has it switched off.'; return; }
  view = new View(stage); ui = new UI(actions, sound); ui.muted(!save.sound);
  await Promise.race([Promise.all([document.fonts.load('40px Sign'), document.fonts.load('20px Pen'), document.fonts.load('700 16px Label')]), new Promise(r => setTimeout(r, 2500))]);
  ui.icons = makeIcons(Object.keys(THINGS), Object.keys(CRITTERS), NIGHTS.map(n => n.treat));
  view.onSugar = () => { sound.sugar(); if (mode === 'play') ui.bump('#sugar'); };
  layout(); toTitle(); addEventListener('resize', layout); new ResizeObserver(layout).observe($('#dock'));
  requestAnimationFrame(t => { last = t; requestAnimationFrame(frame); }); setTimeout(() => $('#load').classList.add('gone'), 60); setTimeout(() => $('#load').hidden = true, 700);
}

function layout() {
  if (!stage) return; const w = innerWidth, h = innerHeight, was = stage.portrait, side = h <= 520 && w / h > 1.25; let inset;
  if (mode === 'play') { const hud = $('#hud').getBoundingClientRect(), d = $('#drawer').getBoundingClientRect(); inset = side ? { t: 44, r: d.width + 6, b: 6, l: 6 } : { t: hud.bottom ? hud.bottom - 6 : 56, r: 4, b: d.height + (w <= 760 ? 2 : -6), l: 4 }; }
  else inset = side ? { t: 4, r: 0, b: 62, l: 0 } : { t: 12, r: 0, b: Math.min(230, h * .26), l: 0 };
  const sig = [w, h, mode, ...Object.values(inset).map(Math.round)].join(); if (sig === layout.sig) return; layout.sig = sig;
  stage.resize(w, h, inset); if (was !== stage.portrait) { view.place(); if (mode === 'title') toTitle(); }
  if (mode === 'play') view.hud = ui.sugarPoint();
}

// ---- screens -----------------------------------------------------------------------------------------------

function toTitle() {
  mode = 'title'; ui.leave(); clearHands(); paused = false; stage.span = { w: 14.6, h: 9.6 }; stage.center = { x: 0, z: 0 }; layout.sig = 0; layout();
  const P = stage.portrait, cell = (x, z) => P ? [z + 8.5, x + 5] : [x + 8.5, z + 5], zt = P ? 4.6 : 2.9; // where things sit, measured from the middle of the screen
  game = new Game(-1, { seed: 5, def: { title: '', treat: 'cookies', trails: [[cell(-17, zt), cell(17, zt)]], plate: [80, 80], cloth: 'red', sugar: 0, drawer: ['teapot', 'scissors', 'spoon'], firstHour: 0, waves: [] } });
  game.phase = 'title'; game.nerve = 1; view.load(game); view.noSugar = true; view.lift = .135; view.selected = null;
  for (const [t, x, z] of P ? [['teapot', 0, 1.6], ['scissors', -3.1, 1.6], ['spoon', 3.1, 1.8]] : [['teapot', 0, 1.0], ['scissors', -5.0, .9], ['spoon', 5.0, .9]]) game.addThing(t, ...cell(x, z), 1, 0);
  dropSign(); signMesh = sign(P, (x, cx, base, s) => { x.save(); x.translate(cx, base); x.scale(s, -s); x.strokeStyle = x.fillStyle; const c = x; PUPPETS.teapot.thing({ c, blob: (p, k) => blob(c, p, k), oval: (a, b, r, q = r) => { c.beginPath(); c.ellipse(a, b, r, q, 0, 0, 7); c.fill(); }, limb: (f, w) => { c.lineCap = 'round'; for (let i = 0; i < 24; i++) { const [a, b] = f(i / 24), [d, e] = f((i + 1) / 24); c.lineWidth = w(i / 24); c.beginPath(); c.moveTo(a, b); c.lineTo(d, e); c.stroke(); } } }); x.restore(); });
  signMesh.position.set(0, .02, P ? -3.75 : -2.55); signMesh.scale.setScalar(P ? 1.24 : 1.06); signMesh.rotation.y = .02; stage.scene.add(signMesh);
  stage.dawn = 0; idle = 9; titleT = 0; ui.title(save); game.lamp.x = game.lamp.tx = cell(P ? 2.4 : 3.4, 0)[P ? 1 : 0]; const l = cell(P ? 2 : 3, P ? 4.6 : 3.6); game.lamp.x = game.lamp.tx = l[0] + .5; game.lamp.y = game.lamp.ty = l[1] + .5;
}
function dropSign() { if (!signMesh) return; stage.scene.remove(signMesh); signMesh.geometry.dispose(); signMesh.material.map.dispose(); signMesh.material.dispose(); signMesh = null; }
function blob(c, p, k = .5) { const n = p.length; c.beginPath(); c.moveTo(...p[0]); for (let i = 0; i < n; i++) { const a = p[(i + n - 1) % n], b = p[i], d = p[(i + 1) % n], e = p[(i + 2) % n]; c.bezierCurveTo(b[0] + (d[0] - a[0]) * k / 3, b[1] + (d[1] - a[1]) * k / 3, d[0] - (e[0] - b[0]) * k / 3, d[1] - (e[1] - b[1]) * k / 3, d[0], d[1]); } c.closePath(); c.fill(); }

const deal = (n, owned) => { const pool = Object.keys(MAGNETS).filter(m => !owned.includes(m)), out = []; while (out.length < n && pool.length) out.push(pool.splice(Math.floor(Math.random() * pool.length), 1)[0]); return out; };

function toFridge() {
  mode = 'fridge'; ui.leave(); clearHands(); const n = save.night, def = NIGHTS[n];
  if (n > 0 && save.magnets.length < n && !save.offer) { save.offer = deal(3, save.magnets); keep(); }
  const offer = save.magnets.length < n ? save.offer : null;
  ui.fridge({ note: def.note.map(l => Array.isArray(l) ? l[save.whole ? 0 : 1] : l), magnets: offer, owned: save.magnets, menu: n, cta: `Sit up for ${def.title.toLowerCase()}`, onGo: m => { if (m) save.magnets.push(m); save.offer = null; keep(); play(new Game(n, { magnets: save.magnets, seed: Date.now() & 0xffff })); } });
}

function play(g) {
  mode = 'play'; game = g; paused = false; stage.span = { w: COLS, h: ROWS }; stage.center = { x: 0, z: 0 }; clearHands(); dropSign();
  view.noSugar = false; view.lift = .014; ui.enter(g); layout.sig = 0; layout(); view.load(g); view.night = g.insomnia ? .5 : g.wave / g.waves; stage.u.uNight.value = view.night; stage.dawn = 0; dawnT = overT = 0; sound.day = false; layout();
  g.lamp.x = g.lamp.tx = COLS / 2; g.lamp.y = g.lamp.ty = ROWS / 2; coach = !g.insomnia && g.night === 0 && !save.seen.coach ? { step: 0 } : null; if (!coach && !g.insomnia && g.wave === 0 && g.def.fresh) ui.note(g.def.fresh, g.def.drawer.find(t => !NIGHTS[g.night - 1].drawer.includes(t)), 14);
  remember();
}
// the week and the endless mode each keep their own place, taken at the start of every wave
const slot = () => game.insomnia ? 'awake' : 'run';
const remember = () => { if (game && mode === 'play' && game.phase === 'build') { save[slot()] = game.save(); keep(); } };
const resume = (k = 'run') => play(Game.load(save[k], Date.now() & 0xffff));
const restart = () => { const g = game; save[slot()] = null; keep(); play(new Game(g.night, { magnets: g.insomnia ? [] : save.magnets, insomnia: g.insomnia, seed: Date.now() & 0xffff })); };
const home = () => { keep(); toTitle(); };

function morning() {
  const g = game; ui.morning(g, () => {
    save.run = null; if (g.night === NIGHTS.length - 1) { save.done = true; save.night = 0; save.magnets = []; save.offer = null; keep(); mode = 'fridge'; ui.leave(); ui.ending(g, finale); } else { save.night = g.night + 1; save.whole = g.plate === g.plateMax; save.offer = null; keep(); toFridge(); }
  });
}

function finale() { // the cake at breakfast
  mode = 'finale'; $('#fridge').hidden = true; clearHands(); const p = stage.world(game.plateAt.x, game.plateAt.y); stage.center = { x: p.x, z: p.z }; stage.span = { w: 6.4, h: 4.4 }; layout.sig = 0; layout(); stage.dawn = 1; view.night = 1; view.lightCake();
  game.lamp.tx = game.lamp.x = -9; game.lamp.ty = game.lamp.y = -9; eaten = 0; ui.note(`${touchy() ? 'Tap' : 'Click'} the cake.`); canvas.className = 'hand';
}
function eat() { const left = view.bite(); if (!left) return; eaten++; sound.play({ k: 'steal' }, game); ui.note(null); const s = stage.screen(game.plateAt.x, game.plateAt.y, 1); ui.shout(['Nom', 'Yes', 'One more', 'Nobody saw', 'Mmm', 'Again', 'Worth it'][(eaten - 1) % 7], s.x + (eaten % 2 ? -90 : 90), s.y - 30); if (left === 1) setTimeout(() => { if (mode !== 'finale') return; sound.dawn(); ui.birthday({ endless: () => { ui.sheet(null); toTitle(); actions.insomnia(); }, home: toTitle }); }, 1300); }
let eaten = 0;

const actions = {
  play() { sound.wake(); sound.ui('lamp'); if (save.run && save.run.night === save.night) return resume(); toFridge(); },
  fresh() { sound.wake(); ui.sheet(`<h2>Start the week over?</h2><p>This clears your nights and magnets.</p><button class="press red" id="y">Start over</button><button class="press quiet" id="n">Keep them</button>`, { y: () => { save = { ...blank(), sound: save.sound, best: save.best, met: save.met, awake: save.awake }; keep(); ui.sheet(null); toFridge(); }, n: () => ui.sheet(null) }); },
  insomnia() { sound.wake(); sound.ui('click'); ui.tables(save.awake, () => { ui.sheet(null); resume('awake'); }, i => { ui.sheet(null); play(new Game(i, { insomnia: true, seed: Date.now() & 0xffff })); }, () => ui.sheet(null)); },
  speed() { speed = speed === 1 ? 2 : 1; ui.speed(speed); sound.ui('click'); }, mute() { sound.wake(); save.sound = !save.sound; sound.set(save.sound); ui.muted(!save.sound); keep(); },
  pause() { if (mode !== 'play' || game.over) return; if (paused) return unpause(); paused = true; sound.ui('click'); clearHands(); ui.paused(game, save.met, { back: unpause, over: () => { paused = false; ui.sheet(null); restart(); }, home: () => { paused = false; home(); } }); },
  go() { if (mode !== 'play' || paused || game.phase !== 'build') return; if (!game.things.length) { ui.toast('Stand something on the table first'); sound.ui('no'); return; } clearHands(); remember(); if (!coach) ui.note(null); game.startWave(); pump(); },
  pick(type, e) {
    sound.wake(); if (mode !== 'play' || paused || game.over) return; if (picked === type && !e?.pointerType?.startsWith('t')) { clearHands(); return; }
    if (game.sugar < THINGS[type].cost) { ui.toast(`Needs ${THINGS[type].cost} sugar`); sound.ui('no'); return; }
    if (type === 'candle' && game.things.filter(t => t.type === 'candle').length >= 4) { ui.toast('There are only four candles'); sound.ui('no'); return; }
    clearHands(); picked = type; sound.ui('lift'); if (!coach && (small() || e?.pointerType === 'touch')) { ui.note(`<b>${THINGS[type].beast}.</b> ${THINGS[type].does}`, type); ui.noteFor = type; } if (e) { press.id = e.pointerId; press.from = 'drawer'; press.x = e.clientX; press.y = e.clientY; press.far = false; } ghostAt(e ? e.clientX : innerWidth / 2, e ? e.clientY : innerHeight / 2, !e); cursor();
  },
  upgrade(t) { if (game.upgrade(t)) { pump(); remember(); ui.info(t); } else sound.ui('no'); }, sell(t) { game.sell(t); clearHands(); pump(); remember(); },
  lift(t) { ui.info(null); selected = null; view.selected = null; moving = t; const s = stage.screen(t.x, t.y); ghostAt(s.x, s.y); cursor(); }, noteClosed() { if (coach) { coach = null; save.seen.coach = true; ui.point(null); keep(); } }
};
function unpause() { paused = false; ui.sheet(null); }

// ---- hands ---------------------------------------------------------------------------------------------------

function clearHands() { if (ui && ui.noteFor) { if (!coach) ui.note(null); ui.noteFor = null; } picked = moving = null; selected = null; if (view) { view.setGhost(null); view.selected = null; } if (ui) { ui.info(null); ui.tip(null); } press.from = null; cursor(); }
function cursor() { canvas.className = mode === 'finale' ? 'hand' : mode !== 'play' ? '' : picked || moving ? 'arrow' : pinned ? (hoverThing ? 'hand' : 'arrow') : hoverThing ? 'hand' : ''; }
const cellAt = (x, y) => { const b = stage.board(x, y); return { cx: Math.floor(b.x), cy: Math.floor(b.y) }; };

function thingAt(x, y, slack = 1) {
  let best = 1e9, out = null; const r = stage.cell * .55 * slack; for (const t of game.things) { const a = stage.screen(t.x, t.y, 0), b = stage.screen(t.x, t.y, 1.25), k = clamp(((x - a.x) * (b.x - a.x) + (y - a.y) * (b.y - a.y)) / ((b.x - a.x) ** 2 + (b.y - a.y) ** 2 || 1), 0, 1), d = Math.hypot(x - a.x - (b.x - a.x) * k, y - a.y - (b.y - a.y) * k); if (d < r && d < best) { best = d; out = t; } } return out;
}
function ghostAt(x, y, off) {
  const type = moving ? moving.type : picked; if (!type) return; const { cx, cy } = cellAt(x, y), on = !off && cx >= 0 && cy >= 0 && cx < COLS && cy < ROWS && !overUi(x, y);
  view.setGhost({ type, cx, cy, on, ok: game.free(cx, cy, moving), level: moving ? moving.level : 1, moving: moving ? moving.id : 0 });
}
const overUi = (x, y) => { const e = document.elementFromPoint(x, y); return e && e !== canvas; };
function drop(x, y, again) {
  const { cx, cy } = cellAt(x, y); if (overUi(x, y)) { clearHands(); return false; }
  if (moving) { if (!game.move(moving, cx, cy)) { sound.ui('no'); ui.toast('Nothing can stand there'); return false; } clearHands(); }
  else { const type = picked; if (!game.place(type, cx, cy)) { sound.ui('no'); ui.toast(game.free(cx, cy) ? `Needs ${THINGS[type].cost} sugar` : 'Nothing can stand there'); return false; } if (!(again && game.sugar >= THINGS[type].cost)) clearHands(); }
  pump(); remember(); return true;
}
function aim(x, y) { const b = stage.board(x, y); game.lamp.tx = clamp(b.x, -1.2, COLS + 1.2); game.lamp.ty = clamp(b.y, -1.2, ROWS + 1.2); idle = 0; }
function select(t) { selected = t; view.selected = t ? t.id : null; if (t) { const s = stage.screen(t.x, t.y, .6); ui.info(t, s); sound.ui('lift'); } else ui.info(null); }

canvas.addEventListener('pointerdown', e => {
  sound.wake(); if (mode === 'finale') { eat(); return; } if (mode === 'title') { aim(e.clientX, e.clientY); press.id = e.pointerId; press.from = 'cloth'; return; } if (mode !== 'play' || paused || game.over) return;
  if (e.button === 2) { clearHands(); return; } if (e.button) return; e.preventDefault(); canvas.focus({ preventScroll: true });
  const touch = e.pointerType !== 'mouse'; Object.assign(press, { id: e.pointerId, x: e.clientX, y: e.clientY, far: false, touch });
  if (picked || moving) { press.from = 'ghost'; ghostAt(e.clientX, e.clientY); if (!touch) { drop(e.clientX, e.clientY, e.shiftKey); press.from = null; } return; }
  const t = thingAt(e.clientX, e.clientY, touch ? 1.25 : 1); if (t) { press.from = 'thing'; press.thing = t; return; }
  if (selected) { select(null); press.from = touch ? 'cloth' : null; return; }
  press.from = 'cloth'; if (touch) aim(e.clientX, e.clientY); else { pinned = !pinned; view.pinned = pinned; sound.ui('lamp'); if (pinned && (save.seen.pin = (save.seen.pin || 0) + 1) < 4) ui.toast('The lamp stays here. Click to pick it up again.'); if (!pinned) aim(e.clientX, e.clientY); cursor(); }
});
addEventListener('pointermove', e => {
  if (!stage || !game || paused) return; const x = e.clientX, y = e.clientY, mouse = e.pointerType === 'mouse', mine = e.pointerId === press.id && press.from; if (mine && Math.hypot(x - press.x, y - press.y) > (mouse ? 7 : 12)) press.far = true;
  if (mode === 'title') { if (mouse || mine) aim(x, y); return; } if (mode !== 'play' || game.over) return;
  if (picked || moving) { ghostAt(x, y); return; }
  if (mine && press.from === 'thing' && press.far) { if (game.phase === 'build') { const t = press.thing; clearHands(); moving = t; press.from = 'ghost'; press.touch = true; ghostAt(x, y); cursor(); return; } press.from = 'cloth'; }
  if (mouse) { if (e.target !== canvas) { if (hoverThing) { hoverThing = null; cursor(); } return; } const t = thingAt(x, y); if (t !== hoverThing) { hoverThing = t; cursor(); } if (!pinned && !selected) aim(x, y); }
  else if (mine && press.from === 'cloth') aim(x, y);
});
const up = e => {
  if (e.pointerId !== press.id) return; const from = press.from, x = e.clientX, y = e.clientY; press.id = null; if (mode !== 'play' || paused) { press.from = null; return; }
  if (e.type === 'pointercancel') { if (from === 'ghost' || from === 'drawer') clearHands(); press.from = null; return; }
  if (from === 'drawer') { if (press.far) { if (overUi(x, y)) clearHands(); else if (!drop(x, y)) { if (picked && e.pointerType !== 'mouse') clearHands(); } } } else if (from === 'ghost' && press.touch) { if (!drop(x, y) && moving) clearHands(); } else if (from === 'thing' && !press.far) select(selected === press.thing ? null : press.thing);
  press.from = null;
};
addEventListener('pointerup', up); addEventListener('pointercancel', up); canvas.addEventListener('contextmenu', e => e.preventDefault()); addEventListener('blur', () => keys.clear());
addEventListener('keydown', e => {
  const k = e.key.toLowerCase(); if (e.metaKey || e.ctrlKey || e.altKey) return; if (['arrowup', 'arrowdown', 'arrowleft', 'arrowright', 'w', 'a', 's', 'd'].includes(k) && (mode === 'title' || mode === 'play' && !paused)) { keys.add(k); if (k.startsWith('arrow')) e.preventDefault(); }
  if (mode !== 'play') return; if (k === 'escape') { if (picked || moving || selected) clearHands(); else actions.pause(); return; } if (k === 'p') return actions.pause(); if (paused || e.repeat) return;
  if (k === ' ') { if (e.target.tagName === 'BUTTON' && e.target.matches(':focus-visible')) return; e.preventDefault(); if (game.phase === 'build') actions.go(); else actions.pause(); } if (k === 'f') actions.speed(); if (k === 'm') actions.mute(); const n = game.def.drawer[+k - 1]; if (n) { const p = view.lastMouse; actions.pick(n, null); if (picked && p) ghostAt(p.x, p.y); } if (k === 'u' && selected) actions.upgrade(selected); if ((k === 'x' || k === 'delete' || k === 'backspace') && selected) actions.sell(selected);
});
addEventListener('keyup', e => keys.delete(e.key.toLowerCase())); canvas.addEventListener('pointermove', e => { if (view) view.lastMouse = { x: e.clientX, y: e.clientY }; });
document.addEventListener('visibilitychange', () => { sound.rest(document.hidden); if (document.hidden && mode === 'play' && !paused && game.phase === 'wave') actions.pause(); });

function steerByKeys(dt) { if (!keys.size) return; const h = (keys.has('arrowright') || keys.has('d') ? 1 : 0) - (keys.has('arrowleft') || keys.has('a') ? 1 : 0), v = (keys.has('arrowdown') || keys.has('s') ? 1 : 0) - (keys.has('arrowup') || keys.has('w') ? 1 : 0); if (!h && !v) return; const [dx, dy] = stage.dir(h, v), L = game.lamp, q = 10 * dt / (h && v ? 1.41 : 1); L.tx = clamp(L.tx + dx * q, -1.2, COLS + 1.2); L.ty = clamp(L.ty + dy * q, -1.2, ROWS + 1.2); idle = 0; }

// ---- first-night lessons: each one waits until the thing it asks for has happened ------------------------------------

const touchy = () => matchMedia('(pointer: coarse)').matches;
const LESSONS = [
  { say: () => 'Take the <b>scissors</b> out of the drawer and stand them next to the sugar.', aim: '.slot[data-t=scissors]', done: g => g.things.length > 0 },
  { say: () => `Now ${touchy() ? 'drag' : 'move'} the lamp around them. <b>Watch the shadow.</b>`, start: (g, c) => { c.x = g.lamp.x; c.y = g.lamp.y; c.way = 0; }, done: (g, c, dt) => { c.way += Math.hypot(g.lamp.x - c.x, g.lamp.y - c.y); c.x = g.lamp.x; c.y = g.lamp.y; return c.way > 9; } },
  { say: () => 'Keep the scissors <b>between the lamp and the ants</b>, so the crocodile lies on the sugar.', aim: '#go', done: g => g.phase === 'wave' },
  { say: () => 'Lamp close: a short, dark, <b>fierce</b> shadow. Lamp far: a long, faint one.', done: g => g.scared > 0 || g.phase === 'build', least: 5 },
  { say: () => 'Nobody dies. They panic, run back, and <b>scare everyone they run into</b>.', done: g => g.phase === 'build' && g.wave > 0, least: 5 },
  { say: () => `Things move for free between waves: just <b>drag them</b>. ${touchy() ? 'Tap' : 'Click'} one to upgrade it.`, done: g => g.wave > 0 && g.phase === 'wave', least: 4 },
  { say: () => 'A shadow that <b>swings onto</b> a critter makes it jump. Keep the lamp moving.', done: g => g.phase === 'build' && g.wave > 1, least: 7 }
];
function teach(dt) {
  if (!coach) return; const l = LESSONS[coach.step]; if (!l) { coach = null; save.seen.coach = true; keep(); return; }
  if (!coach.on) { coach.on = true; coach.t = 0; l.start && l.start(game, coach); ui.note(l.say()); ui.point(l.aim); } coach.t += dt; if (l.done(game, coach, dt) && coach.t > (l.least || .4)) { coach.step++; coach.on = false; ui.note(null); ui.point(null); }
}
const CAT = '<b>The cat.</b> She is after your lamp. Lead the paw away from your things and onto the critters.';
function meet(k) { if (save.met.includes(k)) return; save.met.push(k); keep(); if (k === 'cat') ui.note(CAT, null, 9); else ui.note(`<b>${CRITTERS[k].name}.</b> ${CRITTERS[k].tip}`, k, 9); }

// ---- the loop --------------------------------------------------------------------------------------------------------------

function pump() { // hand out everything that happened in the rules since last time
  const list = game.events; if (!list.length) return; game.events = [];
  for (const e of list) {
    if (e.k === 'panic' && view.noSugar) e.sugar = 0; view.handle(e); if (mode === 'play') sound.play(e, game); else if (['snap', 'stomp', 'hiss', 'panic', 'boo'].includes(e.k)) sound.play(e, game);
    if (mode !== 'play') continue;
    if (e.k === 'panic') { if (e.chain.n >= 4) { const s = stage.screen(e.c.x, e.c.y); ui.shout(`Stampede ×${e.chain.n}`, s.x, s.y, 1 + Math.min(.7, e.chain.n * .025)); } if (e.c.type === 'mouse') hitstop = .12; }
    else if (e.k === 'wave') { ui.info(null); selected = null; view.selected = null; if (e.meet) meet(e.meet); if (game.night === 0 && !game.insomnia && game.wave === 0) meet('ant'); }
    else if (e.k === 'waveEnd') { if (!coach && game.wave === 4 && !save.seen.overlap) { save.seen.overlap = 1; ui.note('Where two shadows overlap it is darker, and <b>darker is scarier</b>. Line things up with the lamp.', null, 10); }
      if (game.insomnia) save.best = Math.max(save.best, game.wave); remember(); ui.toast(`Quiet again. +${e.bonus} sugar`); view.night = game.insomnia ? .5 : game.wave / game.waves; if (game.insomnia && game.wave % 5 === 0 && game.magnets.size < Object.keys(MAGNETS).length) magnetBreak(); if (!coach && game.night === 0 && game.wave === 2 && !touchy() && !save.seen.pinTip) { save.seen.pinTip = 1; ui.note('Click the cloth to leave the lamp where it is. Click again to pick it up.', null, 8); } }
    else if (e.k === 'slam') { hitstop = .1; if (e.n) { const s = stage.screen(e.x, e.y); ui.shout('Good kitty', s.x, s.y); } } else if (e.k === 'rat') { hitstop = .7; ui.shout('It ran!', innerWidth / 2, innerHeight * .4, 1.8); }
    else if (e.k === 'steal') { ui.bump('#plateLeft'); if (!save.seen.thief) { save.seen.thief = 1; keep(); if (coach) { coach = null; save.seen.coach = true; ui.point(null); } ui.note(`<b>Thief!</b> Scare it before it leaves the table and the ${game.def.one} comes back.`, game.def.treat, 9); } } else if (e.k === 'gone') ui.toast(`${e.n === 1 ? 'A ' + game.def.one : e.n + ' ' + game.def.many} gone for good`); else if (e.k === 'won') { dawnT = .001; view.night = 1; ui.dock(false); ui.note(null); clearHands(); }
    else if (e.k === 'lost') { overT = .001; ui.dock(false); ui.note(null); clearHands(); if (game.insomnia) { save.best = Math.max(save.best, game.wave); save.awake = null; keep(); } }
  }
}
function magnetBreak() { const g = game, owned = [...g.magnets]; mode = 'fridge'; clearHands(); ui.fridge({ note: null, magnets: deal(3, owned), owned, cta: 'Back to the table', heading: `Wave ${g.wave} done. Take a magnet`, onGo: m => { if (m) { if (m === 'second') { g.plateMax += 2; g.plate += 2; } if (m === 'jar') g.sugar += 90; g.magnets.add(m); } mode = 'play'; $('#fridge').hidden = true; if (m === 'second') { const s = g.save(); play(Game.load(s, 1)); } remember(); } }); }

function frame(t) {
  requestAnimationFrame(frame); const dt = Math.min(.05, (t - last) / 1000 || .016); last = t; if (mode === 'fridge' || mode === 'load') return; if (paused) { if ((frame.n = (frame.n || 0) + 1) % 12 === 0) stage.render(view.time.value); return; }
  steerByKeys(dt); hitstop = Math.max(0, hitstop - dt);
  if (mode === 'title') { titleT += dt; idle += dt; if (idle > 2.6) { const P = stage.portrait, x = Math.sin(titleT * .42 + 1.2) * (P ? 2.9 : 4.6), z = (P ? 4.0 : 3.0) + Math.sin(titleT * .67) * (P ? 1.3 : 1.05), c = P ? [z + 9, x + 5.5] : [x + 9, z + 5.5], f = Math.min(1, dt * 1.6); game.lamp.tx += (c[0] - game.lamp.tx) * f; game.lamp.ty += (c[1] - game.lamp.ty) * f; } if ((toTitle.next = (toTitle.next || .5) - dt) < 0 && game.critters.length < 26) { toTitle.next = .9 + Math.random() * .7; game.spawn({ type: Math.random() < .12 ? 'beetle' : 'ant', trail: 0 }); } }
  const shopping = mode === 'play' && game.phase === 'wave' && (picked || selected), rate = (mode === 'play' ? speed : 1) * (shopping ? .28 : 1) * (hitstop > 0 ? .12 : 1);
  acc = Math.min(dt * rate, .12); while (acc > 1e-5) { const step = Math.min(acc, 1 / 60); game.update(step); acc -= step; } pump(); if (mode === 'fridge') return;
  if (mode === 'finale') { ui.tick(dt); stage.dawn = 1; }
  if (mode === 'play') { teach(dt); ui.refresh(picked || (moving && moving.type)); ui.tick(dt); if (dawnT > 0) { dawnT += dt; const k = clamp((dawnT - .3) / 3.2, 0, 1); stage.dawn = k * k * (3 - 2 * k); if (dawnT > 3.9 && dawnT < 90) { dawnT = 99; morning(); } } if (overT > 0) { overT += dt; if (overT > 1.7 && overT < 90) { overT = 99; ui.lost(game, { again: () => { ui.sheet(null); save.run ? resume() : restart(); }, over: () => { ui.sheet(null); restart(); }, home }); } } }
  if (mode === 'play') view.idle(dt);
  view.sync(dt * (hitstop > 0 ? .25 : shopping ? .5 : 1)); stage.render(view.time.value); watch(dt);
}
// if the machine is struggling, draw fewer pixels rather than fewer frames
function watch(dt) { const w = watch; w.n = (w.n || 0) + 1; w.s = (w.s || 0) + dt; if (w.n < 90) return; const fps = w.n / w.s; w.n = w.s = 0; w.q = w.q || Math.min(2, devicePixelRatio || 1); if (fps < 42 && w.q > .8 && !document.hidden) { w.q = Math.max(.8, w.q * .78); stage.resize(stage.w, stage.h, stage.inset, w.q); view.place(); } }

const hot = window.claude?.hot; hot?.snapshot?.(() => ({ save })); hot?.ready ? hot.ready(start) : start(hot?.data ?? {});
window.teapot = { get hands() { return { picked, moving: moving && moving.id, pinned, selected: selected && selected.id, press: { ...press, thing: 0 } }; }, get game() { return game; }, get stage() { return stage; }, get view() { return view; }, get save() { return save; }, get mode() { return mode; }, actions, play, Game, frame }; // for poking at from the console
