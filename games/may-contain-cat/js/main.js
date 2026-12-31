// Starts everything, listens to your hands, and keeps time.
import R from '@dimforge/rapier3d-compat';
import { Gfx } from './gfx.js';
import { Room } from './room.js';
import { View } from './view.js';
import { UI } from './ui.js';
import { Sound } from './sound.js';
import { Game } from './game.js';
import { LINES } from './lines.js';
import { VOICES } from './voices.js';
import { STAGES } from './stages.js';
import { TEAR } from './words.js';
import { NEEDS } from './needs.js';
import hall from './chapters/hall.js';
import frozen from './chapters/frozen.js';
import toys from './chapters/toys.js';
import warehouse from './chapters/warehouse.js';
import till from './chapters/till.js';

const CHAPTERS = { hall, frozen, toys, warehouse, till };
/** the parts of the story you can go back to: chapter, place in it, name, words in the gun */
const PARTS = [
  ['hall', '', 'The car park', []],
  ['hall', 'hall', 'Biscuit Mountain', ['CLOSED', 'SELF-RAISING']],
  ['frozen', '', 'Frozen & Fresh', ['SELF-RAISING']],
  ['toys', '', 'Toys', ['FROZEN']],
  ['warehouse', '', 'The warehouse', ['NOT', 'SPRING']],
  ['till', '', 'The tills', ['NOT', 'RETIRED']],
  [
    'hall',
    'hours',
    'After hours, with every word',
    ['SELF-RAISING', 'FAMILY SIZE', 'TRAVEL SIZE', 'SPRING', 'HEAVY', 'FROZEN', 'FREE-RANGE', 'LIGHT', 'FRAGILE', 'THIS WAY UP'],
  ],
];
const PLACES = {
  lobby: 'The entrance',
  hall: 'The main hall',
  met: 'The main hall, and the manager',
  frozen: 'Frozen & Fresh',
  frozen2: 'Frozen, past the hole',
  frozen3: 'Fresh, with the fish',
  toys: 'Toys',
  toysbox: 'Toys, in a box',
  toysfree: 'Toys, the claw machine',
  toyshug: 'Toys, the RETURNS chute',
  warehouse: 'The warehouse',
  ware2: 'The warehouse, up with the boxes',
  ware3: 'The office',
  till: 'The tills',
  tillask: 'The tills, with a question',
  tillsold: 'The tills, one sale later',
};
/** what comes after what, and where it starts: fetched while you play, so that no door is slow */
const AFTER = { hall: ['frozen', 'frozen'], frozen: ['toys', 'toys'], toys: ['warehouse', 'ware'], warehouse: ['till', 'lit'] };
const STEP = 1 / 60;
const $ = s => document.querySelector(s);
const store = {
  get(k) {
    try {
      return JSON.parse(localStorage.getItem('sayso.' + k));
    } catch {
      return null;
    }
  },
  set(k, v) {
    try {
      localStorage.setItem('sayso.' + k, JSON.stringify(v));
    } catch {
      /* private window */
    }
  },
};

export class App {
  constructor() {
    this.keys = {};
    this.state = 'boot';
    this.acc = 0;
    this.last = 0;
    this.rooms = {};
    this.pad = {};
    this.touch = null;
    this.slow = 0;
    this.frames = 0;
  }
  async boot() {
    this.ui = new UI($('#ui'));
    this.sound = new Sound(this.ui.set);
    const say = t => {
      const p = $('#wait p');
      if (p) p.textContent = t;
    };
    try {
      this.gfx = new Gfx($('#c'));
    } catch {
      throw new Error('this browser has 3D graphics (WebGL) switched off.');
    }
    const bar = $('#wait i'),
      { gfx } = this,
      tick = setInterval(() => {
        if (bar) bar.style.transform = `scaleX(${Math.min(1, gfx.got / Math.max(NEEDS.first, gfx.asked))})`;
      }, 90);
    this.quality(this.ui.set.quality);
    this.resize();
    addEventListener('resize', () => this.resize());
    const old = console.warn;
    console.warn = (...a) => (/deprecated parameters/.test(String(a[0])) ? 0 : old(...a));
    await R.init();
    console.warn = old;
    say('Turning the lights on…');
    this.view = new View(this.gfx, this.ui, this.sound);
    await this.view.load();
    this.ui.rects = this.view.rects;
    await this.need(['park', 'hall'], say);
    await document.fonts.ready;
    for (const [id, v] of Object.entries(VOICES)) if (LINES[id]) LINES[id][2] = v[3];
    this.game = new Game({ R, props: this.view.spec, view: this.view, lines: LINES, packs: this.view.packs, save: store });
    this.listen();
    clearInterval(tick);
    $('#wait')?.remove();
    this.sound.load();
    this.title();
    requestAnimationFrame(t => this.loop(t));
  }
  async need(names, say) {
    for (const n of names)
      if (!this.rooms[n]) {
        say?.('Stocking the shelves…');
        this.rooms[n] = await new Room(this.gfx, n).load();
      }
  }
  resize() {
    const w = innerWidth,
      h = innerHeight,
      s = this.gfx.quality;
    this.gfx.size(w, h, Math.min(devicePixelRatio || 1, s.dpr));
  }
  quality(q) {
    const G = this.gfx.quality;
    const set = {
      ultra: { dpr: 2, scale: 1, samples: 4, mirror: 0.75, bloom: true },
      high: { dpr: 1.5, scale: 1, samples: 4, mirror: 0.5, bloom: true },
      medium: { dpr: 1, scale: 1, samples: 2, mirror: 0.35, bloom: true },
      low: { dpr: 1, scale: 0.7, samples: 0, mirror: 0, bloom: true },
    };
    this.auto = q === 'auto';
    Object.assign(G, set[q === 'auto' ? this.autoQ || 'high' : q]);
    if (this.gfx.main) this.resize();
  }

  // ------------------------------------------------------------------ chapters
  async start(name, o = {}) {
    const ch = CHAPTERS[name],
      ticket = (this.ticket = (this.ticket || 0) + 1);
    this.ui.fade(1, 0.01);
    this.sound.still();
    this.sound.chapter(name);
    clearTimeout(this.early);
    const slow = setTimeout(() => this.ui.waiting(true), 900);
    try {
      await this.need(ch.rooms);
    } finally {
      clearTimeout(slow);
      this.ui.waiting(false);
    }
    if (ticket !== this.ticket) return false;
    for (const r of Object.values(this.rooms)) r.leave();
    this.view.stage?.leave();
    const g = this.game;
    const data = {};
    for (const n of ch.rooms) data[n] = this.rooms[n].data;
    g.busy = g.frozenYou = false;
    g.begin(ch, data, ch.start.p, ch.start.yaw);
    this.view.attach(g);
    for (const n of ch.rooms) {
      this.rooms[n].makeDecor(this.view.props, s => View.split(s, this.gfx, { instance: 1, key: 'i' }));
      this.rooms[n].enter(n === ch.rooms[0]);
    }
    this.ui.clearGoals();
    g.goal = '';
    ch.setup(g, o, data);
    const rooms = {};
    for (const n of ch.rooms) rooms[n] = this.rooms[n];
    this.view.stage = STAGES[name](this.view, rooms);
    await this.gfx.settled();
    if (g.hasGun) this.view.hands.take();
    this.view.hands.k = g.hasGun ? 0.6 : 0;
    this.view.hands.bagP.visible = !!g.hasFish;
    this.view.hands.bk = 1;
    this.chapter = name;
    this.acc = 0;
    this.view.before();
    this.view.after();
    this.view.before();
    return ticket === this.ticket;
  }
  title() {
    this.state = 'title';
    const s = store.get('at');
    this.start('hall').then(ok => {
      if (!ok || this.state !== 'title') return;
      this.ui.fade(0, 1.6);
      this.game.frozenYou = true;
      this.game.scripts = [];
      this.game.words = [];
      this.game.hasGun = false;
      this.view.hands.gunP.visible = false;
      this.drift = 0;
      const { you, cat } = this.game;
      this.game.areas = [];
      you.place({ x: 3.2, y: 0, z: 34.8 }, 0.8);
      you.e0 = you.e1 = null;
      cat.way = [];
      cat.p = { x: 2.38, y: 0, z: 33.3 };
      cat.sit('sit');
      cat.yaw = Math.atan2(0.82, 1.5);
      cat.look = 'you';
      cat.shown = true;
      this.view.sink = 0.72;
    });
    this.ui.show(false);
    const done = store.get('done');
    this.menu(
      `<h1 class="title" aria-label="May contain cat"><span class="may">MAY</span><span>CONTAIN</span><span>CAT</span></h1>${s ? `<button class="btn" data-do="continue">Carry on<small>${s.label || ''}</small></button><button class="btn b2" data-do="new">Start again</button>` : `<button class="btn" data-do="new">Go shopping</button>`}${done ? '<button class="btn b2" data-do="parts">Choose a part</button>' : ''}<button class="btn b2" data-do="settings">Settings</button>`,
    );
  }
  menu(html, pause) {
    const m = this.ui.menuBox;
    m.innerHTML = html;
    m.hidden = false;
    m.className = 'menu' + (pause ? ' ' + (pause === true ? 'pause' : pause) : '');
    m.querySelector('.btn')?.focus({ preventScroll: true });
  }
  closeMenu() {
    this.ui.menuBox.hidden = true;
  }
  pause() {
    if (this.state !== 'play') return;
    this.state = 'pause';
    this.sound.pause(true);
    this.free();
    this.menu(
      `<h2>Stopped</h2><button class="btn" data-do="resume">Carry on</button><button class="btn b2" data-do="settings">Settings</button><button class="btn b2" data-do="again">Back to the last safe place</button><button class="btn b2" data-do="quit">Leave the shop</button>`,
      true,
    );
  }
  settings() {
    const s = this.ui.set,
      sl = (k, t, a, b, st) =>
        `<label for="s-${k}">${t}</label><input id="s-${k}" type="range" min="${a}" max="${b}" step="${st}" value="${s[k]}" data-k="${k}">`,
      sw = (k, t, on) =>
        `<span id="l-${k}">${t}</span><button class="sw" role="switch" aria-checked="${on}" aria-labelledby="l-${k}" data-sw="${k}">${on ? 'On' : 'Off'}</button>`;
    const full = !!document.fullscreenElement;
    this.menu(
      `<h2>Settings</h2><div class="two"><div class="rows">${sw('full', 'Full screen', full)}${sl('sens', 'Mouse speed', 0.2, 3, 0.05)}${sl('fov', 'How wide you see', 55, 95, 1)}${sl('vol', 'Sound', 0, 1, 0.05)}${sl('voice', 'Voices', 0, 1, 0.05)}<label for="s-quality">Picture</label><select id="s-quality" data-k="quality">${['auto', 'ultra', 'high', 'medium', 'low'].map(q => `<option value="${q}"${q === s.quality ? ' selected' : ''}>${{ auto: 'Choose for me', ultra: 'Best', high: 'High', medium: 'Medium', low: 'Fast' }[q]}</option>`).join('')}</select>${sw('subs', 'Words on screen', s.subs)}${sw('bob', 'Head movement', s.bob)}${sw('invert', 'Up is down', s.invert)}${sw('calm', 'Gentler manager', s.calm)}</div><div class="keys"><kbd>W A S D</kbd><span>walk, with <kbd>Shift</kbd> to run and <kbd>Space</kbd> to jump</span><kbd>Left click</kbd><span>stick the word on something</span><kbd>Right click</kbd><span>peel a word off</span><kbd>Wheel</kbd><span>choose a word (or 1 to 9)</span><kbd>E</kbd><span>pick up, put down, use</span><kbd>Q</kbd><span>the word on yourself</span><kbd>R</kbd><span>call your last label back</span><kbd>T</kbd><span>tear a word on its dotted line</span><kbd>F</kbd><span>full screen</span><kbd>P</kbd><span>stop for a moment</span></div></div><button class="btn" data-do="back">Done</button>`,
      'pause set',
    );
  }
  async act(what) {
    this.sound.wake();
    if (what === 'new') {
      store.set('at', null);
      this.closeMenu();
      this.lock();
      this.ui.fade(1, 0.5);
      await new Promise(r => setTimeout(r, 520));
      this.state = 'load';
      this.fresh();
      await this.start('hall');
      this.play();
    }
    if (what === 'continue') {
      const s = store.get('at');
      this.closeMenu();
      this.lock();
      this.ui.fade(1, 0.4);
      await new Promise(r => setTimeout(r, 420));
      this.state = 'load';
      Object.assign(this.game, {
        words: [...(s.words || [])],
        hasGun: false,
        hasFish: false,
        canSelf: !!s.self,
        time: s.time || 0,
        caught: s.caught || 0,
        used: s.used || {},
        coin: s.coin !== false,
      });
      await this.start(s.ch, { at: s.at });
      this.play();
    }
    if (what === 'parts') this.parts();
    if (/^part\d/.test(what)) {
      const [ch, at, , words] = PARTS[+what.slice(4)];
      this.closeMenu();
      this.lock();
      this.ui.fade(1, 0.4);
      await new Promise(r => setTimeout(r, 420));
      this.state = 'load';
      this.fresh();
      this.game.words = [...words];
      this.game.canSelf = ch === 'warehouse' || ch === 'till' || at === 'hours';
      await this.start(ch, { at });
      this.play();
    }
    if (what === 'resume') {
      this.closeMenu();
      this.lock();
      this.play();
    }
    if (what === 'settings') this.settings();
    if (what === 'back') {
      if (this.state === 'title' || this.state === 'end') {
        this.closeMenu();
        this.title();
      } else {
        this.state = 'play';
        this.pause();
      }
    }
    if (what === 'again') {
      this.closeMenu();
      this.lock();
      this.play();
      this.game.out('again');
    }
    if (what === 'quit') {
      this.closeMenu();
      this.ui.fade(1, 0.4);
      setTimeout(() => this.title(), 420);
    }
  }
  /** a new shopper */
  fresh() {
    Object.assign(this.game, {
      words: [],
      pick: 0,
      hasGun: false,
      canSelf: false,
      hasFish: false,
      caught: 0,
      used: {},
      time: 0,
      coin: true,
      bare: false,
    });
    this.game.heardIds.clear();
    this.ui.cards.clear();
  }
  parts() {
    this.menu(
      `<h2>Choose a part</h2>${PARTS.map((p, i) => `<button class="btn${i ? ' b2' : ''}" data-do="part${i}">${p[2]}</button>`).join('')}<button class="btn b2" data-do="back">Back</button>`,
      'set',
    );
  }
  /** the receipt */
  finish(d) {
    this.state = 'end';
    store.set('done', { ...(store.get('done') || {}), [d.end]: 1 });
    store.set('at', null);
    this.free();
    this.sound.end?.();
    const done = store.get('done') || {},
      n = Object.values(d.used).reduce((a, b) => a + b, 0),
      fav = Object.entries(d.used).sort((a, b) => b[1] - a[1])[0]?.[0],
      min = Math.max(1, Math.round(d.time / 60));
    const row = (a, b) => `<li><span>${a}</span><b>${b}</b></li>`;
    const ENDS = { family: 'FAMILY', free: 'FREE', one: 'ONE POUND', not: 'NOT FOR SALE', manager: 'THE BOSS' };
    this.ui.fade(1, 1.6, '#f6e2cf');
    this.ui.show(false);
    setTimeout(() => {
      if (this.state !== 'end') return;
      this.menu(
        `<div class="receipt"><h2>SAYSO</h2><p>If it says so, it is so.</p><ul>${row('1 cat, ginger', ENDS[d.end])}${row(d.end === 'one' ? '' : '1 thing off the shelf', d.end === 'one' ? '' : '£1.00').replace('<li><span></span><b></b></li>', '')}${row('Nights open', '4,017')}${row('Sales', '1')}${row('Times you were put on a shelf', d.caught)}${row('Labels used', n)}${fav ? row('Mostly', fav) : ''}${row('Minutes in the shop', min)}</ul><p>You were served by: ${d.boss === 'fish' ? 'the fish' : 'a cat'}.</p><p>There are other true answers at that till. You have found ${Object.keys(done).length} of 5.</p><p>Thank you for shopping. Come back Thursday.</p></div><div class="after"><button class="btn" data-do="part5">Back to the till</button><button class="btn b2" data-do="part6">After hours<small>the shop, the cat, every word</small></button><button class="btn b2" data-do="parts">Choose a part</button><button class="btn b2" data-do="new">Shop again</button></div>`,
      );
      this.ui.menuBox.classList.add('end');
    }, 1700);
  }
  play() {
    const next = AFTER[this.chapter];
    if (next)
      this.early = setTimeout(() => {
        this.gfx.soon(NEEDS[next[0]]);
        this.sound.soon(...next);
      }, 7000);
    this.state = 'play';
    this.view.sink = 0;
    this.game.gentle = this.ui.set.calm;
    this.game.frozenYou = false;
    this.ui.show(true);
    this.ui.fade(0, 1.2);
    this.sound.pause(false);
    this.last = performance.now();
  }
  full(on) {
    const e = document.documentElement;
    try {
      const p = on
        ? (e.requestFullscreen || e.webkitRequestFullscreen)?.call(e, { navigationUI: 'hide' })
        : (document.exitFullscreen || document.webkitExitFullscreen)?.call(document);
      p?.catch?.(() => this.ui.note('This browser would not go full screen. Try F11.'));
      if (!p && on && !document.fullscreenElement) this.ui.note('This browser would not go full screen. Try F11.');
    } catch {
      this.ui.note('This browser would not go full screen. Try F11.');
    }
  }

  // ------------------------------------------------------------------ hands
  lock() {
    if (this.touching) return;
    const c = $('#c');
    if (!c.requestPointerLock) {
      this.drag = true;
      return;
    }
    const fail = () => {
      this.fails = (this.fails || 0) + 1;
      if (this.fails > 2) this.drag = true;
      else this.ui.note('Click once to look around.', 4);
    }; // browsers say no for a second after Esc
    try {
      const p = c.requestPointerLock({ unadjustedMovement: true });
      if (p?.catch)
        p.catch(() => {
          try {
            c.requestPointerLock()?.catch?.(fail);
          } catch {
            fail();
          }
        });
      else this.oldLock = true;
    } catch {
      fail();
    }
  }
  free() {
    if (document.pointerLockElement) document.exitPointerLock();
  }
  turn(dx, dy) {
    const g = this.game,
      y = g.you;
    if (!y || g.frozenYou || this.state !== 'play') return;
    const k = 0.0021 * this.ui.set.sens,
      i = this.ui.set.invert ? -1 : 1,
      u = y.up;
    y.yaw -= dx * k * u;
    y.pitch = Math.max(-1.53, Math.min(1.53, y.pitch - dy * k * i * u));
    this.view.look2.x += dx;
    this.view.look2.y += dy;
    if (this.view.gazeAt && Math.hypot(dx, dy) > 12) this.view.gazeAt = null;
  }
  listen() {
    const g = this.game,
      c = $('#c'),
      live = () => this.state === 'play';
    let at = 0;
    const finger = () => {
        at = performance.now();
        this.touching = true;
        this.ui.with('touch');
      },
      mouse = () => {
        if (this.touching && performance.now() - at > 900) {
          this.touching = false;
          this.stickT = null;
        }
        return !this.touching;
      };
    for (const n of ['touchstart', 'touchend']) addEventListener(n, finger, { capture: true, passive: true });
    this.ui.root.addEventListener('click', e => {
      const b = e.target.closest('[data-do]'),
        s = e.target.closest('[data-sw]'),
        w = e.target.closest('.w');
      if (b) {
        this.sound.play('ui');
        this.act(b.dataset.do);
      }
      if (s) {
        const k = s.dataset.sw;
        if (k === 'full') {
          this.full(!document.fullscreenElement);
          return;
        }
        this.ui.set[k] = !this.ui.set[k];
        s.setAttribute('aria-checked', this.ui.set[k]);
        s.textContent = this.ui.set[k] ? 'On' : 'Off';
        this.ui.keep();
        this.sound.play('ui');
      }
      if (w && live()) g.choose(+w.dataset.i);
    });
    this.ui.root.addEventListener('input', e => {
      const k = e.target.dataset?.k;
      if (!k) return;
      const v = e.target.type === 'range' ? +e.target.value : e.target.value;
      this.ui.set[k] = v;
      this.ui.keep();
      if (k === 'quality') this.quality(v);
      if (k === 'vol' || k === 'voice') this.sound.level();
    });
    document.addEventListener('fullscreenchange', () => {
      const s = this.ui.menuBox.querySelector('[data-sw="full"]'),
        on = !!document.fullscreenElement;
      if (s) {
        s.setAttribute('aria-checked', on);
        s.textContent = on ? 'On' : 'Off';
      }
      this.resize();
    });
    c.addEventListener('mousedown', e => {
      if (!mouse()) return;
      this.sound.wake();
      if (!live()) return;
      if (!document.pointerLockElement && !this.drag) {
        this.lock();
        return;
      }
      if (e.button === 0) {
        if (this.game.you.held) this.ui.learn('hold');
        g.stick();
      }
      if (e.button === 2) {
        if (g.peel()) this.ui.learn('peel');
      }
      if (e.button === 1) g.recall();
    });
    addEventListener('contextmenu', e => e.preventDefault());
    addEventListener('mousemove', e => {
      if ((e.movementX || e.movementY) && mouse()) this.ui.with('mouse');
      if (document.pointerLockElement || this.drag) {
        const m = v => Math.max(-260, Math.min(260, v || 0));
        this.turn(m(e.movementX), m(e.movementY));
      }
    });
    document.addEventListener('pointerlockchange', () => {
      if (document.pointerLockElement) {
        this.drag = false;
        this.fails = 0;
      }
      if (!document.pointerLockElement && live() && !this.drag && !this.touching) this.pause();
    });
    document.addEventListener('pointerlockerror', () => {
      if (this.oldLock) {
        this.fails = (this.fails || 0) + 1;
        if (this.fails > 2) this.drag = true;
      }
    });
    addEventListener(
      'wheel',
      e => {
        if (live()) g.turnPick(e.deltaY > 0 ? 1 : -1);
      },
      { passive: true },
    );
    addEventListener('keydown', e => {
      if (e.repeat && e.code !== 'ArrowUp') return;
      const k = e.code;
      if (/^(Space|Tab|Arrow|Quote|Slash)/.test(k) && live()) e.preventDefault();
      this.keys[k] = true;
      if (k === 'KeyF' && !e.ctrlKey && !e.metaKey && this.state !== 'boot') this.full(!document.fullscreenElement);
      if (!live()) {
        if (k === 'Escape' && this.state === 'pause') this.act('resume');
        else if (k === 'Escape' && this.ui.menuBox.querySelector('[data-do="back"]')) this.act('back');
        if (/Arrow(Up|Down)/.test(k)) this.focus(k === 'ArrowDown' ? 1 : -1);
        return;
      }
      if (k === 'KeyE') {
        const h = g.you.held;
        this.use();
        if (!h && g.you.held) this.ui.learn('grab');
      }
      if (k === 'KeyQ') g.q();
      if (k === 'KeyR') g.recall();
      if (k === 'KeyP' || k === 'Escape') this.pause();
      if (/^Digit[1-9]$/.test(k)) g.choose(+k[5] - 1);
      if (k === 'Space') this.jumpNow = true;
      if (k === 'KeyT') this.tear();
    });
    addEventListener('keyup', e => {
      this.keys[e.code] = false;
    });
    addEventListener('blur', () => {
      this.keys = {};
      if (live()) this.pause();
    });
    this.ui.root.addEventListener('save', e => {
      const g_ = this.game;
      store.set('at', {
        ch: this.chapter || 'hall',
        at: e.detail,
        words: g_.words,
        self: g_.canSelf,
        label: PLACES[e.detail] || '',
        time: g_.time,
        caught: g_.caught,
        used: g_.used,
        coin: g_.coin,
      });
    });
    this.ui.root.addEventListener('next', e => this.next(e.detail));
    this.ui.root.addEventListener('finish', e => this.finish(e.detail));
    this.touches(c);
  }
  focus(d) {
    const b = [...this.ui.menuBox.querySelectorAll('button, input, select')],
      i = b.indexOf(document.activeElement);
    b[(i + d + b.length) % b.length]?.focus();
  }
  tear() {
    const g = this.game;
    if (g.busy) return;
    if (g.chapter?.tear) g.chapter.tear(g);
    else if (g.word) g.view.click('Better keep that in one piece for now.');
  }
  use() {
    const g = this.game;
    if (g.busy) return;
    if (g.chapter.use?.(g)) return;
    g.use();
  }
  async next(n) {
    this.state = 'load';
    const g0 = this.game;
    if (g0.you?.word) {
      const w = g0.you.take();
      if (!g0.words.includes(w)) g0.words.push(w);
      this.view.selfWord(null);
    }
    if (g0.you?.held) g0.you.letGo();
    this.ui.fade(1, 0.5);
    await new Promise(r => setTimeout(r, 520));
    if (!CHAPTERS[n]) {
      this.ui.note('That is as far as the shop goes for now.', 6);
      return;
    }
    const y = this.game.you;
    const keep = { yaw: y.yaw, pitch: y.pitch };
    await this.start(n);
    this.game.you.pitch = keep.pitch * 0.4;
    this.play();
  }
  touches(c) {
    const pad = this.ui.root.querySelector('.pad');
    pad.addEventListener(
      'touchstart',
      e => {
        const b = e.target.closest('[data-t]');
        if (!b) return;
        e.preventDefault();
        if (this.state !== 'play') return;
        const g = this.game;
        ({
          peel: () => g.peel(),
          use: () => this.use(),
          self: () => g.q(),
          jump: () => {
            this.jumpNow = this.jumpDown = true;
          },
          back: () => g.recall(),
          tear: () => this.tear(),
          stop: () => this.pause(),
        })[b.dataset.t]?.();
      },
      { passive: false },
    );
    for (const n of ['touchend', 'touchcancel'])
      pad.addEventListener(n, () => {
        this.jumpDown = false;
      });
    const z = {};
    c.addEventListener(
      'touchstart',
      e => {
        e.preventDefault();
        this.sound.wake();
        for (const t of e.changedTouches)
          z[t.identifier] = {
            x: t.clientX,
            y: t.clientY,
            x0: t.clientX,
            y0: t.clientY,
            left: t.clientX < innerWidth * 0.42,
            t: performance.now(),
            far: 0,
          };
      },
      { passive: false },
    );
    c.addEventListener(
      'touchmove',
      e => {
        e.preventDefault();
        for (const t of e.changedTouches) {
          const q = z[t.identifier];
          if (!q) continue;
          const dx = t.clientX - q.x,
            dy = t.clientY - q.y;
          q.x = t.clientX;
          q.y = t.clientY;
          q.far += Math.hypot(dx, dy);
          if (q.left) this.stickT = { x: Math.max(-1, Math.min(1, (q.x - q.x0) / 55)), z: Math.max(-1, Math.min(1, (q.y - q.y0) / 55)) };
          else this.turn(dx * 2.1, dy * 2.1);
        }
      },
      { passive: false },
    );
    const end = e => {
      for (const t of e.changedTouches) {
        const q = z[t.identifier];
        if (!q) continue;
        if (q.left) this.stickT = null;
        else if (q.far < 12 && performance.now() - q.t < 280 && this.state === 'play') this.game.stick();
        delete z[t.identifier];
      }
    };
    c.addEventListener('touchend', end);
    c.addEventListener('touchcancel', end);
  }
  gamepad() {
    const p = navigator.getGamepads?.()?.find?.(q => q?.connected);
    if (!p) return null;
    const b = i => !!p.buttons[i]?.pressed,
      was = this.pad,
      now = {};
    const hit = i => {
      now[i] = b(i);
      return b(i) && !was[i];
    };
    const g = this.game,
      dz = v => (Math.abs(v) < 0.16 ? 0 : (v - Math.sign(v) * 0.16) / 0.84);
    const live = this.state === 'play';
    const out = { x: dz(p.axes[0]), z: dz(p.axes[1]), run: b(10) || Math.hypot(p.axes[0], p.axes[1]) > 0.93 || b(1), jump: false, jumpHeld: b(0) };
    if (hit(0) && live) out.jump = true;
    const rx = dz(p.axes[2]),
      ry = dz(p.axes[3]);
    if (live) this.turn(rx * Math.abs(rx) * 22, ry * Math.abs(ry) * 16);
    if (hit(7) && live) g.stick();
    if (hit(6) && live) g.peel();
    if (hit(2) && live) this.use();
    if (hit(3) && live) g.q();
    if (hit(5) && live) g.turnPick(1);
    if (hit(4) && live) g.turnPick(-1);
    if (hit(14) && live) g.turnPick(-1);
    if (hit(15) && live) g.turnPick(1);
    if ((hit(11) || (live && hit(13))) && live) g.recall();
    if (live && hit(12)) this.tear();
    if (hit(9)) live ? this.pause() : this.state === 'pause' && this.act('resume');
    if (Object.values(now).some(Boolean) || Math.hypot(out.x, out.z, rx, ry) > 0.3) this.ui.with('pad');
    if (!live) {
      if (hit(12)) this.focus(-1);
      if (hit(13)) this.focus(1);
      if (hit(0) && document.activeElement?.click) document.activeElement.click();
    }
    this.pad = now;
    return out;
  }
  input() {
    const k = this.keys,
      pad = this.padIn,
      t = this.stickT;
    let x = (k.KeyD || k.ArrowRight ? 1 : 0) - (k.KeyA || k.ArrowLeft ? 1 : 0),
      z = (k.KeyS || k.ArrowDown ? 1 : 0) - (k.KeyW || k.ArrowUp ? 1 : 0);
    let run = !!(k.ShiftLeft || k.ShiftRight),
      jump = this.jumpNow,
      held = !!k.Space || !!this.jumpDown;
    if (pad) {
      x += pad.x;
      z += pad.z;
      run ||= pad.run;
      jump ||= pad.jump;
      held ||= pad.jumpHeld;
    }
    if (t) {
      x += t.x;
      z += t.z;
      run ||= Math.hypot(t.x, t.z) > 0.92;
    }
    return { x, z, run, jump, jumpHeld: held };
  }

  // ------------------------------------------------------------------ time
  loop(now) {
    if (!this.manual) requestAnimationFrame(t => this.loop(t));
    const dt = Math.min(0.1, Math.max(0.001, (now - this.last) / 1000));
    this.last = now;
    this.beat(dt);
  }
  beat(dt) {
    const g = this.game,
      v = this.view;
    this.padIn = this.gamepad();
    if (!g.you || !v.stage || this.state === 'load' || this.state === 'boot') return;
    const run = this.state === 'play' || this.state === 'title';
    if (run) {
      this.acc += dt;
      let n = 0;
      while (this.acc >= STEP && n < 5) {
        this.acc -= STEP;
        n++;
        const i = this.input();
        this.jumpNow = false;
        v.before();
        g.tick(i);
        if (g.you.stepped) this.sound.step(g);
        v.after();
      }
      if (n === 5) this.acc = 0;
    }
    if (this.state === 'title') {
      this.drift = (this.drift || 0) + dt;
      const t = this.drift;
      g.you.yaw = 0.8 + Math.sin(t * 0.11) * 0.035;
      g.you.pitch = 0.055 + Math.sin(t * 0.083) * 0.012;
    }
    v.frame(run ? dt : 0, run ? this.acc / STEP : 1);
    this.gfx.draw(dt);
    this.sound.frame(g, dt);
    if (this.auto && this.state === 'play') this.adapt(dt);
    if (this.touching && this.ui.hands === 'touch') this.ui.tearB.hidden = !(g.chapter?.s?.here && g.chapter.tear && TEAR[g.word]);
  }
  /** too slow? make the picture a little simpler */
  adapt(dt) {
    this.slow = this.slow * 0.98 + dt * 0.02;
    this.frames++;
    if (this.frames < 150) return;
    const o = ['low', 'medium', 'high', 'ultra'],
      q = this.autoQ || 'high',
      i = o.indexOf(q);
    if (this.slow > 0.0245 && i > 0) {
      this.autoQ = o[i - 1];
      this.quality('auto');
      this.frames = 0;
      this.slow = 0.016;
    }
  }
}
const app = new App();
globalThis.app = app;
app.boot().catch(e => {
  console.error(e);
  const w = $('#wait p');
  if (w) w.textContent = 'The shop would not open: ' + (e?.message || e);
});
