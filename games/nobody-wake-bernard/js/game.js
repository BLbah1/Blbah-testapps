// The evening, from the first tick to breakfast.
import { Stage } from './gl.js';
import { View, WARM, CREAM } from './scene.js';
import { Sim, DT } from './sim.js';
import { LEVELS } from './levels.js';
import { cast, pic, hill, fingers, letters, drop } from './art.js';
import { Input } from './input.js';
import { Sound } from './sound.js';
import { UI, $, icon } from './ui.js';
import * as T from './story.js';
import * as mem from './save.js';
import { canFull, isFull, setFull, onFull } from './full.js';
const { abs, min, max, sin, exp, round, random: R, hypot, floor } = Math,
  cl = (v, a, b) => (v < a ? a : v > b ? b : v),
  lerp = (a, b, t) => a + (b - a) * t,
  wait = ms => new Promise(r => setTimeout(r, ms)),
  any = a => a[floor(R() * a.length)];
// light and backdrop for each part of him. hill, sky, far, mid: how much of the lamp-light of the hour gets on them
const N = {
    sky: 'night',
    far: 'night',
    amb: [0.95, 0.97, 1.14],
    hill: [0.94, 0.96, 1.12],
    skyA: [0.85, 0.9, 1.12],
    farA: [0.4, 0.44, 0.74],
    midA: [0.5, 0.54, 0.86],
    hz: [0.045, 0.045, 0.17],
  },
  LT = {
    sky: 'late',
    far: 'late',
    amb: [1, 0.96, 1.12],
    hill: [0.96, 0.92, 1.08],
    skyA: [0.9, 0.88, 1.05],
    farA: [0.46, 0.44, 0.72],
    midA: [0.58, 0.56, 0.86],
    hz: [0.075, 0.05, 0.19],
  },
  DW = {
    sky: 'dawn',
    far: 'dawn',
    amb: [1.06, 1, 1.06],
    hill: [0.96, 0.9, 1.0],
    skyA: [0.95, 0.95, 1],
    farA: [0.66, 0.6, 0.78],
    midA: [0.74, 0.68, 0.86],
    hz: [0.2, 0.11, 0.21],
  },
  SN = {
    sky: 'sun',
    far: 'sun',
    amb: [1.14, 1.08, 1.0],
    hill: [1.08, 1.03, 0.98],
    skyA: [1, 1, 1],
    farA: [0.9, 0.84, 0.84],
    midA: [0.95, 0.88, 0.86],
    hz: [0.52, 0.33, 0.25],
  };
const SET = {
  foot: { ...N, mid: ['mid1', 48, 1.8, 0.62] },
  knee: { ...N, mid: ['mid2', 50, 3.2, 0.5] },
  hand: { ...LT, mid: ['mid3', 50, 3.4, 0.5] },
  belly: { ...LT, hill: [0.86, 0.84, 1.02], mid: ['mid4', 54, 3.4, 0.5] },
  beard: { ...DW, mid: ['mid5', 46, 6.5, 0.5] },
  face: { ...DW, hill: [0.9, 0.84, 0.98] },
  ear: { ...DW, mid: ['mid7', 54, 2, 0.4] },
  eight: { ...SN, mid: ['mid8', 54, 2, 0.4] },
};
const START = [52, 24],
  WHOLE = [0, 0.9, 52, 24.9],
  ROOM = [0, 1.3, 52, 31],
  HEAD = [37, 2.4, 48.5, 14.4];
const UNLOCK = [['pillow'], ['yarn'], ['cat'], ['sheep'], ['book'], ['lamp'], [], []],
  STOPS = [
    [4.6, 11.4],
    [14.2, 12.2],
    [22.8, 6.2],
    [29.6, 13.4],
    [40.6, 6.4],
    [42.4, 11.2],
    [47.2, 10.6],
    [47.2, 10.6],
  ];
const PERKMAX = { wind: 1, yawn: 1, feather: 2, bowl: 2, heavy: 2, nap: 2, socks: 2, shoes: 2, hands: 2, loud: 3, deep: 3, pockets: 3, cheap: 2 };

export class Game {
  constructor() {
    this.cv = $('#stage');
    this.g = new Stage(this.cv);
    this.V = new View(this.g);
    this.inp = new Input();
    this.d = mem.load();
    this.snd = new Sound(this.d.set.sound);
    this.ui = new UI(this.inp, this.snd);
    this.V.calm = this.d.set.calm || matchMedia('(prefers-reduced-motion: reduce)').matches;
    this.ui.calm = this.V.calm;
    this.mode = 'pic';
    this.s = null;
    this.acc = 0;
    this.ts = 1;
    this.slow = 1;
    this.q = 1;
    this.ft = [];
    this.fade = 0;
    this.fadeTo = 1;
    this.pc = { x: 26, y: 13, w: 52, tx: 26, ty: 13, tw: 52, k: 1.2 };
    this.preL = [];
    this.hero0 = null;
    this.stopped = 0;
    this.eightAt = null;
    this.dreamT = 12;
    this.tut = {};
    this.chatQ = Promise.resolve();
    this.inp.thumbs($('#pads'));
    this.inp.press($('#pads .act'), () => {
      this.inp.hit.add('act');
    });
    this.inp.onhow = h => {
      this.ui.touch(h === 'touch');
      this.tutTip = null;
    };
    if (matchMedia('(pointer: coarse)').matches && !matchMedia('(any-pointer: fine)').matches) {
      this.inp.how = 'touch';
      this.ui.touch(true);
    }
    const wake = () => this.snd.wake();
    for (const k of ['pointerdown', 'keydown', 'touchend']) addEventListener(k, wake, { passive: true });
    addEventListener('resize', () => this.size());
    onFull(() => {
      this.size();
      const e = $('.tog[data-k=full]');
      if (e) e.setAttribute('aria-pressed', isFull());
      if (!isFull())
        setTimeout(() => {
          if (this.playing()) this.pause();
        }, 80);
    });
    document.addEventListener('visibilitychange', () => {
      if (document.hidden && this.playing()) this.pause();
    });
    $('#set').addEventListener('click', () => this.pause());
    $('#skip').addEventListener('click', () => this.skip());
    addEventListener('pointerup', () =>
      setTimeout(() => {
        const a = document.activeElement;
        if (a && a !== document.body && a.blur) a.blur();
      }, 0),
    );
    $('#next').addEventListener('click', () => {
      if (this.playing()) this.inp.hit.add('early');
    });
    this.cv.addEventListener('webglcontextlost', e => {
      e.preventDefault();
      location.reload();
    });
    this.ui.map = (x, y) => {
      const c = this.V.cam;
      return [((x - c.x) / c.w) * innerWidth + innerWidth / 2, innerHeight / 2 - ((y - c.y) / c.h) * innerHeight];
    };
  }
  size() {
    const d = min(2, devicePixelRatio || 1) * this.q;
    this.g.resize(max(2, round(innerWidth * d)), max(2, round(innerHeight * d)));
    this.ui.size(this.d.set.big);
    this.V.cam.snap = this.V.cam.snap || 0;
  }
  playing() {
    return this.mode === 'level' && this.s && !this.s.over && !this.stopped && !this.ui.modal && !this.talking;
  }
  async boot() {
    this.size();
    const bar = $('#load i');
    await Promise.all([document.fonts.load('700 40px Num', '0'), document.fonts.load('20px Talk', 'a')]).catch(() => {});
    letters(this.g);
    await cast(this.g, k => (bar.style.transform = `scaleX(${(k * 0.7).toFixed(2)})`));
    await this.whole();
    for (const n of ['p_cream', 'p_plum', 'p_gold', 'p_rose', 'p_teal', 'p_dusk', 'eye', 'icons', 'title', 'patches', 'morning']) {
      const q = new Image();
      q.src = `i/${n}.webp`;
      (this.keepImg = this.keepImg || []).push(q);
      if (n === 'title' || n === 'icons' || n === 'p_gold') await (q.decode ? q.decode().catch(() => {}) : 0);
    }
    bar.style.transform = 'scaleX(1)';
    this.last = 0;
    if (!window.__MAN) requestAnimationFrame(n => this.loop(n));
    $('#load').hidden = true;
    this.ready = 1;
    for (;;) await this.home();
  }
  loop(n) {
    requestAnimationFrame(m => this.loop(m));
    if (this.manual) {
      this.last = n;
      return;
    }
    let dt = (n - (this.last || n)) / 1000;
    this.last = n;
    if (dt > 0.25) dt = 1 / 60;
    dt = min(0.05, dt);
    this.pace(dt);
    if (abs(dt - 1 / 60) < 0.003) dt = 1 / 60;
    this.step(dt);
    this.draw(dt);
  }
  // keep it smooth: fewer pixels when the machine struggles, more when it doesn't
  pace(dt) {
    const F = this.ft;
    F.push(dt);
    if (F.length < 70) return;
    const m = [...F].sort((a, b) => a - b)[45];
    F.length = 0;
    if (this.mode !== 'level' && m < 0.024) return;
    if (m > 0.0215 && this.q > 0.46) {
      this.q = max(0.45, this.q * 0.84);
      this.size();
      this.good = 0;
    } else if (m < 0.0175 && this.q < 1) {
      if (++this.good > 5) {
        this.q = min(1, this.q * 1.12);
        this.size();
        this.good = 0;
      }
    }
  }
  // ---- one frame ----
  step(dt) {
    this.inp.poll();
    this.keys();
    this.V.t += dt;
    this.fade += (this.fadeTo - this.fade) * (1 - exp(-dt * 7));
    if (abs(this.fade - this.fadeTo) < 0.004) this.fade = this.fadeTo;
    if (this.mode === 'level' && this.s && !this.stopped) {
      const s = this.s,
        V = this.V,
        menu = this.menu;
      const ts = (menu ? 0.07 : 1) * this.slow;
      if (this.freeze > 0) {
        this.freeze -= dt;
      } else {
        this.acc += dt * ts;
        const lock = menu || this.talking;
        const I = lock ? { x: 0, jump: 0, down: 0 } : { x: this.inp.x, jump: this.inp.jump, down: this.inp.down };
        while (this.acc >= DT) {
          s.step(I);
          this.acc -= DT;
          if (s.jog) {
            s.jog = 0;
            V.shake(0.4);
          }
        }
      }
      this.snd.cam = V.cam;
      this.events();
      if (!s.over || s.over > 0) this.snd.ticks(s, dt * ts);
      this.snd.loop('purr', s.towers.some(w => w.purr > s.t) ? 0.1 : 0);
      this.after(dt * ts);
      const h = s.h,
        w = h.f ? 0.13 + abs(h.vx) * 0.004 : 0;
      V.sink += (w - V.sink) * (1 - exp(-dt * 16));
      if (h.f) {
        V.sx = h.x;
        V.sy = h.y;
      }
      V.tickFx(dt * ts, s);
      V.frame(this.g.W, this.g.H, s, dt, this.cam());
      this.ui.counters(s);
      this.ui.edge(this.nearly(s));
      this.tips(dt);
    } else if (this.mode !== 'level') {
      this.ui.edge([]);
      this.V.tickFx(dt, null);
      this.pcam(dt);
      if (this.pt) this.pt(dt);
    }
    this.ui.frame();
    this.inp.end();
  }
  cam() {
    const o = {};
    if (this.g.W / this.g.H <= 1.05) o.low = this.talking || this.inp.how !== 'touch' ? 0.2 : 0.33;
    if (this.look) o.at = this.look;
    return o;
  }
  keys() {
    const I = this.inp,
      u = this.ui,
      m = u.modal,
      both = () => I.took('act') || I.took('jump');
    if (m) {
      if (I.took('left') || I.took('up')) {
        m.move(-1);
        I.hit.delete('jump');
      }
      if (I.took('right') || I.took('down')) m.move(1);
      for (let i = 0; i < 6; i++) if (I.took('n' + (i + 1))) m.n(i);
      if (I.took('back') && m.back) m.back();
      else if (both()) m.go();
      I.hit.clear();
      return;
    }
    if (this.onkey) {
      this.onkey(I);
      I.hit.clear();
      return;
    }
    if (u.wait) {
      if (both()) u.push();
      if (I.took('back') && !$('#skip').hidden) this.skip();
      I.hit.clear();
      return;
    }
    if (this.mode !== 'level' || !this.s || this.stopped || this.talking) {
      if (I.took('back') && !$('#skip').hidden) this.skip();
      I.hit.clear();
      return;
    }
    const s = this.s;
    if (this.menu) {
      if (I.took('left')) this.menu.move(-1);
      if (I.took('right')) this.menu.move(1);
      for (let i = 0; i < 6; i++) if (I.took('n' + (i + 1))) this.menu.n(i);
      if (this.menu && (I.took('down') || I.took('back'))) this.shut();
      else if (this.menu && both()) this.menu.go();
      I.hit.clear();
      return;
    }
    if (s.over) return;
    if (I.took('back')) {
      this.pause();
      return;
    }
    if (I.took('act')) this.act();
    if (I.took('early') && !s.on && !s.hold && s.wave < s.L.waves.length) {
      s.go(1);
      this.snd.play('pop', 0.4);
    }
  }
  // what the button does here
  can() {
    const s = this.s,
      h = s.h;
    if (!s || s.over) return null;
    if (s.L.walk) {
      const e = s.e8;
      if (e && e.st === 'sleep' && abs(e.x - h.x) < 2 && abs(e.y - h.y) < 1.8)
        return [
          'Wake him',
          () => {
            s.rouse(e);
          },
        ];
      const w = h.near && h.near.tower;
      if (w && !(w.off > s.t)) return ['Switch it off', () => s.hush(w)];
      return null;
    }
    if (h.near) return [h.near.tower ? 'Change it' : 'Build', () => this.open(h.near)];
    const [gx, gy] = s.gateAt();
    if (s.sleep < s.sleepMax && abs(h.x - gx) < 2.2 && abs(h.y - gy) < 1.6)
      return [
        'Tuck in',
        () => {
          if (!s.tuck()) this.ui.poor();
        },
        1,
      ];
    return null;
  }
  act() {
    const c = this.can();
    if (c) c[1]();
  }
  open(slot) {
    const s = this.s;
    this.slot = slot;
    this.snd.play('zip', 0.35);
    this.menu = this.ui.menu(s, slot, o => {
      if (o.c > s.z) {
        this.ui.poor();
        return;
      }
      const w = slot.tower;
      if (o.k) s.build(o.k, slot);
      else if (o.up != null) s.upgrade(w, o.up);
      else if (o.pet) {
        if (!s.pet(w)) {
          this.ui.poor();
          return;
        }
      } else if (o.away) s.unpick(w);
      this.shut();
    });
  }
  shut() {
    if (!this.menu) return;
    this.menu.close();
    this.menu = null;
    this.slot = null;
    this.inp.hit.clear();
  }
  // ---- things that happened ----
  events() {
    const s = this.s,
      V = this.V,
      S = this.snd,
      L = s.L;
    for (const e of s.ev) {
      const at = { x: e.x };
      switch (e.k) {
        case 'jump':
          S.play('jump', 0.3);
          V.puff(e.x, e.y + 0.1, 2, 0.4);
          if (e.lift) V.puff(e.x, e.y + 0.1, 3, 0.6);
          break;
        case 'flap':
          S.play('flap', 0.5);
          V.feathers(e.x, e.y + 0.3, 4, 0.7);
          break;
        case 'land':
          V.dent(e.x, e.y, min(0.42, 0.12 + e.v * 0.016), 1.2);
          s.h.lv = e.v;
          S.play('land', cl(e.v * 0.022, 0.06, 0.5));
          if (e.v > 16) V.puff(e.x, e.y + 0.2, 4, 0.5);
          break;
        case 'stomp':
          V.feathers(e.x, e.y, 2, 0.7);
          V.add({ ring: 1.5, x: e.x, y: e.y, w: 0.35, c: CREAM, T: 0.28, ry: 0.5, r0: 0.3 });
          if (e.n > 1 && (e.fresh || e.bird)) {
            V.word('x' + min(12, e.n), e.x + 0.7, e.y + 1, 0.8 + min(0.6, e.n * 0.05), e.n > 4 ? [1, 0.62, 0.2] : CREAM);
          }
          V.shake(0.16);
          S.play('snooze', 0.62, { ...at, r: 1 + min(8, e.n) * 0.035 });
          this.freeze = 0.035;
          this.tut.stomp = 1;
          break;
        case 'nap':
          if (R() < 0.5) S.play('yawn', 0.05, { ...at, r: 1.7 + R() * 0.5, gap: 0.5 });
          break;
        case 'kick':
          V.shake(0.22);
          S.play('kick', 0.6, at);
          V.sparks(e.x, e.y, 5);
          this.tut.kick = 1;
          break;
        case 'crash':
          V.sparks(e.x, e.y, 7);
          V.shake(0.26);
          S.play('crash', 0.5, { ...at, gap: 0.05 });
          if (e.n > 1) V.word('x' + min(12, e.n), e.x, e.y + 1.6, 1, [1, 0.62, 0.2]);
          this.freeze = max(this.freeze || 0, 0.03);
          break;
        case 'out':
          V.parts(e.x, e.y, 7);
          V.puff(e.x, e.y, 5, 0.8);
          S.play('out', 0.42, { ...at, gap: 0.03 });
          break;
        case 'flip':
          V.puff(e.x, e.y + 1, 5, 0.7);
          S.play('undig', 0.4, at);
          break;
        case 'clank':
          if (e.v > 6) S.play('clank', cl(e.v * 0.012, 0.05, 0.3), { ...at, gap: 0.05 });
          V.dent(e.x, e.y, min(0.25, e.v * 0.012), 0.9);
          break;
        case 'trail':
          S.play('pop', 0.18);
          break;
        case 'boing':
          V.dent(e.x, e.y - 0.4, 0.3, 1);
          this.boi = s.t - (this.boT || -9) < 1.6 ? min(6, (this.boi || 0) + 1) : 0;
          this.boT = s.t;
          S.play('boing', 0.42 * 0.74 ** this.boi, at);
          if (e.w) this.tut.bounce = 1;
          break;
        case 'roof':
          S.play(e.sheep ? 'baa' : 'whump', 0.35, at);
          V.puff(e.x, e.y, 3, 0.5);
          break;
        case 'flop':
          V.dent(e.x, e.y, 0.6, 1.9);
          V.shake(0.5);
          S.play('flop', 0.8);
          V.puff(e.x, e.y + 0.2, 10, 1.3);
          V.add({ ring: 3, x: e.x, y: e.y + 0.2, w: 0.3, c: CREAM, T: 0.35, ry: 0.3 });
          this.tut.flop = 1;
          break;
        case 'dive':
          S.play('fwip', 0.4);
          break;
        case 'hop':
          S.play('boing', 0.16, { ...at, r: 1.5, gap: 0.08 });
          break;
        case 'dig':
          S.play('dig', 0.3, at);
          break;
        case 'pop':
          S.play('undig', 0.35, at);
          V.puff(e.x, e.y + 0.3, 6, 0.9);
          break;
        case 'z':
          V.sparks(e.x, e.y, 3, WARM, 4);
          S.play('pip', 0.17, { r: 0.9 + R() * 0.3, gap: 0.025 });
          break;
        case 'throw':
          S.play(e.w.k === 'yarn' ? 'zip' : 'fwip', 0.2, { ...at, gap: 0.05 });
          break;
        case 'hit':
          V.feathers(e.x, e.y, e.s.big ? 8 : 3, 0.7);
          S.play(e.s.k === 'yarn' ? 'zip' : e.s.big ? 'whump' : 'paf', e.s.big ? 0.4 : 0.22, { ...at, gap: 0.04 });
          break;
        case 'birdout':
          V.feathers(e.x, e.y, 5, 0.7);
          S.play('paf', 0.3, at);
          break;
        case 'sheep':
          S.play(e.w.br === 2 ? 'ram' : 'baa', 0.2, at);
          break;
        case 'baa':
          S.play('whump', 0.3, { ...at, gap: 0.06 });
          if (R() < 0.4) S.play('baa', 0.22, at);
          V.puff(e.x, e.y, 4, 0.8);
          break;
        case 'poof':
          V.puff(e.x, e.y, 9, 1);
          S.play('land', 0.3, at);
          break;
        case 'pounce':
          S.play('mrow', 0.3, at);
          S.play('whump', 0.3, at);
          V.puff(e.x, e.y, 5, 0.8);
          break;
        case 'catch':
          S.play('mrrp', 0.4, at);
          V.feathers(e.x, e.y, 6, 0.7);
          break;
        case 'pet':
          S.play('mrrp', 0.5, at);
          this.tut.pet = 1;
          break;
        case 'read':
          S.play('murmur', 0.13, { ...at, gap: 0.3 });
          break;
        case 'build':
          S.play('build', 0.6, at);
          V.puff(e.x, e.y + 0.6, 12, 1.2);
          V.add({ ring: 2.4, x: e.x, y: e.y + 1, w: 0.25, c: [1, 0.85, 0.5], T: 0.4 });
          this.tut.build = 1;
          break;
        case 'upgrade':
          S.play('up', 0.6, at);
          V.sparks(e.x, e.y + 1.2, 16, [1, 0.85, 0.45], 11);
          V.add({ ring: 2.8, x: e.x, y: e.y + 1, w: 0.25, c: [1, 0.85, 0.5], T: 0.45 });
          break;
        case 'unpick':
          S.play('rip', 0.5, at);
          V.feathers(e.x, e.y + 1, 9);
          break;
        case 'cuckoo':
          S.play('coo', 0.34, at);
          this.seen('bird', () => this.chat(T.SAY.hand.bird));
          break;
        case 'brring':
          S.play('brring', 0.3, at);
          V.add({ ring: 6, x: e.x, y: e.y, w: 0.1, c: [1, 0.5, 0.3], T: 0.5, a: 0.7 });
          break;
        case 'woke':
          S.play('tick', 0.3, { ...at, r: 0.8 });
          V.word('!', e.x, e.y + 0.5, 0.7, [1, 0.5, 0.3]);
          break;
        case 'windup':
          S.play('wind', 0.5, at);
          this.warn(e);
          break;
        case 'ring': {
          const big = e.n > 2;
          this.buzz([40, 40, 40]);
          V.shake(1);
          for (let i = 0; i < 3; i++) V.add({ ring: 4 + i * 2.5, x: e.x, y: e.y, w: 0.2, c: [1, 0.4, 0.25], T: 0.6 + i * 0.15, a: 0.9 });
          V.word(e.c && e.c.S.boss ? 'DONG' : 'RING', e.x, e.y + 2, big ? 2 : 1.5, [1, 0.4, 0.25], { T: 1.1 });
          S.play(e.c && e.c.S.boss ? 'dong' : 'ring', e.bird ? 0.4 : 0.75, { x: e.x, wet: 0.3 });
          S.play('snoreIn', 0.4, { at: 0.5, r: 1.3 });
          if (!s.over && R() < 0.6) this.bark('nod', any(T.RUNG));
          this.tut.rung = 1;
          break;
        }
        case 'ouch':
          this.buzz(25);
          S.play('paf', 0.5);
          V.shake(0.4);
          V.sparks(e.x, e.y, 8);
          if (R() < 0.45) this.bark('nod', any(T.OUCH));
          break;
        case 'snore':
          S.play('snoreOut', this.talking ? 0.1 : 0.2, { j: 0.04 });
          break;
        case 'breathe':
          S.play('snoreIn', this.talking ? 0.08 : 0.17, { j: 0.04 });
          break;
        case 'rumble':
          S.play('rumble', 0.9, { wet: 0.3 });
          V.shake(0.8);
          this.seen('rumble', () => this.chat(T.SAY.belly.rumble));
          break;
        case 'tap':
          S.play('tap', 0.6, at);
          V.shake(0.35);
          V.dent(e.x, e.y, 0.3, 2);
          break;
        case 'step':
          if (e.big) {
            S.play('step', 0.8, at);
            V.dent(e.x, e.y, 0.5, 2.4);
          }
          break;
        case 'townup':
          S.play('creak', 0.7, at);
          if (!e.again) this.meetTown(e);
          break;
        case 'dong':
          S.play('dong', 0.6, at);
          V.shake(0.5);
          for (let i = 0; i < 2; i++) V.add({ ring: 9 + i * 4, x: e.x, y: e.y, w: 0.1, c: [1, 0.7, 0.4], T: 0.7 + i * 0.2, a: 0.7 });
          break;
        case 'open':
          S.play('creak', 0.6, { ...at, r: 1.5 });
          S.play('up', 0.4);
          V.shake(0.6);
          break;
        case 'shut':
          S.play('whump', 0.6, at);
          break;
        case 'snoozed':
          S.play('snooze', 1, at);
          S.play('yawn', 0.5, { ...at, r: 0.5 });
          V.shake(0.9);
          V.parts(e.x, e.y, 16);
          this.freeze = 0.12;
          break;
        case 'towndone':
          S.play('snooze', 1, at);
          S.play('yawn', 0.7, { ...at, r: 0.42 });
          V.shake(1);
          V.parts(e.x, e.y, 26);
          this.freeze = 0.2;
          this.slow = 0.4;
          break;
        case 'spawn':
          if (e.c.k === 'grand') this.seen('grand', () => this.chat(T.SAY.beard.grand));
          break;
        case 'early':
          V.word('early', s.h.x, s.h.y + 2.6, 0.7, [1, 0.85, 0.5]);
          break;
        case 'cleared':
          S.play('snoreOut', 0.3);
          this.cleared = e.wave;
          break;
        case 'lost':
          this.lostNow = 1;
          break;
        case 'won':
          this.wonNow = 1;
          break;
        case 'tuck':
          S.play('build', 0.6, at);
          S.play('snoreOut', 0.3, { at: 0.3 });
          V.sparks(e.x, e.y + 0.6, 14, [1, 0.85, 0.5], 8);
          V.puff(e.x, e.y, 8, 1);
          V.add({ ring: 2.6, x: e.x, y: e.y + 0.4, w: 0.25, c: [1, 0.85, 0.5], T: 0.5 });
          break;
        case 'hush':
          S.play('page', 0.4, at);
          V.word('shh', e.x, e.y + 2.6, 0.7);
          if (e.w.k === 'cat') S.play('mrrp', 0.4, at);
          break;
        case 'back':
          V.word('bye', e.x, e.y + 2.6, 0.5, [1, 0.6, 0.45]);
          S.play('tock', 0.35, at);
          break;
        case 'nodoff':
          S.play('yawn', 0.35, { ...at, r: 1.5 });
          if (R() < 0.8) this.bark('eight', any(T.SAY.eight.hits));
          break;
        case 'rouse':
          S.play('ding', 0.5, at);
          V.sparks(e.x, e.y, 12, CREAM);
          V.add({ ring: 2.2, x: e.x, y: e.y, w: 0.2, c: CREAM, T: 0.4 });
          break;
        case 'bonk':
          S.play('ding', 0.3, { ...at, r: 1.2 });
          break;
        case 'untie':
          V.puff(e.x, e.y, 4, 0.6);
          S.play('zip', 0.4, at);
          break;
      }
    }
    s.ev.length = 0;
  }
  buzz(p) {
    try {
      if (this.inp.how === 'touch' && !this.V.calm && navigator.vibrate) navigator.vibrate(p);
    } catch {}
  }
  seen(k, f) {
    if (this.d.seen[k]) return;
    this.d.seen[k] = 1;
    f();
  }
  warn(e) {
    if (this.wt && this.s.t - this.wt < 9) return;
    this.wt = this.s.t;
    if (this.eightAt && !this.talking) this.bark('eight', any(['One’s at the ear!', 'Nod! The ear!', 'Up here! Quick!']));
  }
  // who is about to ring where you can't see it
  nearly(s) {
    if (s.L.walk || this.talking || this.menu || s.over || !s.on) return [];
    const [gx, gy] = s.gateAt(),
      W = innerWidth,
      H = innerHeight,
      e = this.ui.e,
      floor_ = W > H * 1.05 ? H : H * 0.67,
      Q = [],
      add = (i, X, Y, hot, u) => {
        const [x, y] = this.ui.map(X, Y);
        if (x > 0 && x < W && y > 0 && y < floor_) return;
        const px = cl(x, e * 2.4, W - e * 2.4),
          py = cl(y, e * 9.8, floor_ - e * 2.4);
        Q.push({ i, x: px, y: py, a: Math.atan2(y - py, x - px), hot, u, side: abs(x - px) > abs(y - py) });
      };
    for (const c of s.clocks) {
      if (c.gone || c.under || c.st === 'sleep' || c.st === 'ringing' || c.S.boss) continue;
      const hot = c.st === 'gate',
        d = c.f && c.f.i === s.L.gate[1] ? abs(c.x - gx) : 99;
      if (hot || d < 10) add('c_' + c.k, c.x, c.y + c.S.h * 0.5, hot, hot ? -1 : d);
    }
    for (const b of s.birds) {
      const d = hypot(b.x - gx, b.y - gy);
      if (b.gone || d > 13) continue;
      if (d < 9 && !b.told) {
        b.told = 1;
        if (this.eightAt && s.t - (this.bt || -99) > 8) {
          this.bt = s.t;
          this.bark('eight', any(['Bird!', 'Nod! Bird!', 'A bird! Get it!']));
        }
      }
      add('bird', b.x, b.y, d < 5, d * 0.8);
    }
    Q.sort((a, b) => a.u - b.u);
    const O = Q.slice(0, 3);
    O.forEach((q, i) => {
      for (let k = 0; k < i; k++)
        if (abs(O[k].x - q.x) < e * 3 && abs(O[k].y - q.y) < e * 3) {
          if (q.side) q.y = O[k].y + e * 3.3;
          else q.x = O[k].x - e * 3.3;
        }
    });
    return O;
  }
  head(who) {
    const s = this.s;
    if (who === 'nod') return () => [s.h.x, s.h.y + 2.15];
    if (who === 'eight')
      return () => {
        const e = s.e8 || this.eightAt || { x: s.h.x + 1.5, y: s.h.y };
        return [e.x, e.y + (s.e8 ? 1.9 : 1.35)];
      };
    if (who === 'bern')
      return () => {
        const c = this.V.cam;
        return [c.x + c.w * 0.22, c.y + c.h * 0.02];
      };
    return () => [s.h.x, s.h.y + 2];
  }
  bark(who, words, must) {
    const n = this.V.t;
    if (this['b' + who] || this.talking || this.stopped || (!must && n - (this['w' + who] || -99) < 7)) return;
    this['w' + who] = n;
    this['b' + who] = 1;
    if (this.eightAt && who === 'eight') this.eightAt.talk = 1;
    this.ui.say(who, words, this.head(who), { auto: 1, hold: 900 + words.length * 38 }).then(() => {
      this['b' + who] = 0;
      if (this.eightAt) this.eightAt.talk = 0;
    });
  }
  // a few lines while everything carries on
  async chat(lines) {
    for (const l of lines) {
      if (this.talking || !this.s) return;
      const who = l[0] === 'n' ? 'nod' : 'eight';
      while (this['b' + who]) await wait(80);
      this['b' + who] = 1;
      const e = this.eightAt;
      if (e && who === 'eight') {
        e.talk = 1;
        e.fc = l[2] || 'half';
      }
      await this.ui.say(who, l[1], this.head(who), { auto: 1, hold: 1100 + l[1].length * 42 });
      this['b' + who] = 0;
      if (e) e.talk = 0;
    }
  }
  dream(dt) {
    const s = this.s;
    if (!s.L.homes || !s.L.homes.length) return;
    this.dreamT -= dt;
    if (this.dreamT > 0 || this.talking || this.menu) return;
    this.dreamT = 17 + R() * 14;
    const c = this.V.cam,
      H = s.L.homes.filter(([x]) => abs(x - c.x) < c.w * 0.4 && abs(x - s.h.x) > 3);
    if (!H.length) return;
    const [x, f] = any(H);
    let q = any(T.DREAMS);
    if (q === this.lastD) q = any(T.DREAMS);
    this.lastD = q;
    this.ui.say('town', q, () => [x, s.top(s.F[f], x) + 2.9], { dream: 1, hold: 2600 });
  }
  // ---- talk that stops the clocks ----
  async talk(lines, o = {}) {
    const s = this.s,
      V = this.V;
    if (!s) return;
    this.shut();
    this.talking = 1;
    s.hold = 1;
    s.still = 1;
    s.frozen = 1;
    this.ui.tip('');
    $('#skip').hidden = false;
    $('#hud').classList.add('off');
    this.ui.fast = false;
    const N_ = (V.actors.nod = { fc: 'idle' });
    for (let i = 0; i < 40 && !s.h.f; i++) await wait(20);
    let e = this.eightAt;
    if (this.withEight && lines.some(l => l[0] === 'e')) this.come();
    for (const l of lines) {
      if (this.dead) break;
      if (!Array.isArray(l)) {
        await this.cue(l);
        continue;
      }
      const [w, words, face] = l;
      e = this.eightAt;
      if (w === 'w') {
        this.frameTwo();
        await this.ui.paper(words);
        continue;
      }
      if (w === 'c') {
        await this.ui.caption(words);
        continue;
      }
      N_.talk = 0;
      if (e) e.talk = 0;
      const who = w === 'n' ? 'nod' : w === 'e' ? 'eight' : 'bern';
      if (w === 'n') {
        N_.fc = face || 'idle';
        N_.talk = 1;
        N_.mouth = { happy: 'smile', smile: 'talk' }[face] || 'talk';
        if (e) s.h.face = e.x > s.h.x ? 1 : -1;
      }
      if (w === 'e' && e) {
        e.fc = face || 'half';
        e.talk = 1;
        e.face = s.h.x > e.x ? 1 : -1;
      }
      if (!this.lookFix) this.frameTwo();
      const p = this.ui.say(who, words, this.head(who));
      const chk = setInterval(() => {
        if (!this.ui.wait || document.querySelector('.bub.ready')) {
          N_.talk = 0;
          if (e) e.talk = 0;
        }
      }, 60);
      await p;
      clearInterval(chk);
    }
    V.actors.nod = null;
    if (e) {
      e.talk = 0;
    }
    $('#skip').hidden = true;
    if (this.ui.hudOn && !s.L.walk) $('#hud').classList.remove('off');
    this.ui.fast = false;
    this.look = null;
    this.lookFix = 0;
    s.frozen = 0;
    s.still = 0;
    s.hold = o.hold ? 1 : 0;
    this.talking = 0;
    this.inp.clear();
    this.inp.hit.clear();
  }
  skip() {
    this.ui.fast = true;
    this.ui.push();
    this.snd.play('pop', 0.2);
  }
  frameTwo() {
    const s = this.s,
      e = this.eightAt,
      wide = this.g.W > this.g.H;
    const x = e && abs(e.x - s.h.x) < 7 ? (e.x + s.h.x) / 2 : s.h.x;
    this.look = [x, s.h.y + 2.6, wide ? 0.72 : 0.84];
  }
  async cue(l) {
    const s = this.s;
    if (l.spawn) {
      const c = s.spawn('twin', { x: 1.2 });
      this.first = c;
      s.clocks.forEach(q => (q.y = s.top(q.f, q.x)));
      this.look = [c.x + 4, c.y + 3, 0.75];
      this.lookFix = 1;
      this.snd.play('undig', 0.4);
      s.still = 0;
      const x0 = c.x;
      for (let i = 0; i < 120 && c.x < x0 + 3.2 && !this.ui.fast; i++) await wait(20);
      s.still = 1;
      this.lookFix = 0;
    }
    if (l.look === 'gate') {
      const [x, y] = s.gateAt();
      this.look = [x, y + 1, 1];
      this.lookFix = 1;
      await this.ui.nap(1000);
    }
    if (l.look === 'clock') {
      this.look = [this.first.x + 2, this.first.y + 2.4, 0.7];
      this.lookFix = 1;
      await this.ui.nap(700);
    }
    if (l.look === 'valley') {
      this.look = [s.L.w * 0.5, 17, 1.25];
      this.lookFix = 1;
      await this.ui.nap(2200);
      this.lookFix = 0;
    }
    if (l.eight === 'in') {
      this.withEight = 1;
      this.come(1);
      await this.ui.nap(900);
    }
    if (l.ding) {
      this.snd.play('ding', l.ding > 1 ? 0.16 : 0.34);
      const e = s.e8 || this.eightAt;
      this.V.word('ding', e.x, e.y + 1.9, 0.6);
      this.V.add({ ring: 1.8, x: e.x, y: e.y + 0.7, w: 0.15, c: CREAM, T: 0.5 });
      await this.ui.nap(1500);
    }
  }
  // Eight turns up beside you
  come(walk) {
    const s = this.s,
      h = s.h,
      f = h.f || s.F[0],
      side = h.x > s.L.w / 2 ? -1 : 1;
    let x = h.x + side * 2.1;
    if (x > f.x1 - 0.6 || x < f.x0 + 0.6) x = h.x - side * 2.1;
    x = cl(x, max(f.x0, 0.5) + 0.4, min(f.x1, s.L.w) - 0.4);
    this.eightAt = { x, y: s.top(f, x), f, face: h.x > x ? 1 : -1, fc: 'half', near: 1, drop: 1 };
    h.face = x > h.x ? 1 : -1;
    this.snd.play('clank', 0.16, { r: 1.5, at: 0.16 });
    this.V.puff(x, this.eightAt.y + 0.3, 4, 0.5);
  }
  lookout() {
    const s = this.s;
    if (!this.withEight || s.L.walk) {
      this.eightAt = null;
      return;
    }
    const [x, y] = s.gateAt();
    this.eightAt = { x: x + 1.2, y: y + 3.18, face: -1, fc: 'half', gate: 1 };
  }
  async meetTown(e) {
    if (this.d.seen.town) {
      this.look = [e.x + 8, e.y + 6, 1.15];
      setTimeout(() => (this.look = null), 1600);
      return;
    }
    this.d.seen.town = 1;
    const s = this.s;
    await wait(50);
    s.town.x = -1;
    this.look = [6, 8, 1.1];
    await wait(1500);
    this.lookFix = 1;
    await this.talk(T.SAY.ear.town);
  }
  // ---- between the ticks ----
  after(dt) {
    const s = this.s;
    if (!s) return;
    if (s.gust && !this.talking) {
      const p = ((s.t + s.breathT) % 5.2) / 5.2,
        on = p > 0.5 && p < 0.92;
      if (on && !this.gu) this.snd.play('gust', 0.32, { x: 28 });
      this.gu = on;
      if (on && R() < dt * 26) {
        const x = (R() < 0.5 ? 24.4 : 31.6) + (R() - 0.5) * 2,
          y = s.top(s.F[1], x) + 0.3;
        this.V.add({
          k: R() < 0.25 ? 'feather' : 'cotton',
          x,
          y,
          vx: (R() - 0.5) * 1.4,
          vy: 9 + R() * 6,
          dr: 0.7,
          r: R() * 6,
          vr: (R() - 0.5) * 4,
          s: 0.22 + R() * 0.22,
          grow: 0.8,
          T: 0.75 + R() * 0.4,
          a: 0.5,
          sway: 1,
        });
      }
    }
    this.dream(dt);
    const e = this.eightAt;
    if (e && e.near) {
      e.y = s.top(e.f, e.x) + (e.drop > 0 ? 9 * e.drop * e.drop : 0);
      if (e.drop > 0) {
        e.drop = max(0, e.drop - 0.045);
      }
    } else if (e && e.gate) {
      const [x, y] = s.gateAt();
      e.x = x + 1.2;
      e.y = y + 3.18;
      const near = s.clocks.some(c => c.f && c.f.i === s.L.gate[1] && abs(c.x - x) < 9 && c.st !== 'sleep');
      e.fc = near ? 'wide' : 'half';
    }
    if (this.cleared && !this.talking) {
      const w = this.cleared;
      this.cleared = 0;
      if (!s.over) this.rest(w);
    }
    if (this.lostNow) {
      this.lostNow = 0;
      this.lose();
    }
    if (this.wonNow) {
      this.wonNow = 0;
      this.win();
    }
    if (s.L.walk && s.e8 && s.e8.st === 'gate' && !this.fin) {
      this.fin = 1;
      this.finale();
    }
  }
  async rest(w) {
    const s = this.s;
    this.d.mid = { i: this.i, snap: s.snap() };
    mem.keep();
    this.snapAt = s.snap();
    const l = T.SAY[s.L.id].after && T.SAY[s.L.id].after[w];
    const key = s.L.id + w;
    if (l && !this.d.seen[key]) {
      this.d.seen[key] = 1;
      await wait(500);
      if (this.s !== s) return;
      await this.talk(l);
      this.lookout();
    }
  }
  // small hints, only until you've done the thing once
  tips(dt) {
    const s = this.s,
      u = this.ui,
      t = this.tut,
      h = s.h,
      d = this.d.seen;
    let q = '';
    const act = this.can();
    $('#pads .act').hidden = !act || this.talking || !!this.menu;
    if (act && this.inp.how === 'touch') {
      const l = $('#pads .act');
      if (l.textContent !== act[0]) l.textContent = act[0];
    }
    if (this.talking || this.menu || s.over || u.modal) {
      u.tip('');
      return;
    }
    if (this.keepTip > 0) {
      this.keepTip -= dt;
      return;
    }
    if (abs(h.vx) > 4) t.walk = (t.walk || 0) + dt;
    if (!h.f && h.vy > 4) t.jump = 1;
    if (h.glide) t.glide = (t.glide || 0) + dt;
    const id = s.L.id,
      touch = this.inp.how === 'touch';
    if (id === 'foot') {
      if (!d.stomp) {
        q =
          !t.jump && (t.walk || 0) < 0.4
            ? touch
              ? 'Slide your left thumb to walk. Press Jump to jump.'
              : `${u.k('walk')} to walk, ${u.k('jump')} to jump`
            : 'Jump on its head.';
        if (t.stomp) {
          d.stomp = 1;
        }
      } else if (!d.kick && s.on && s.clocks.some(c => c.st === 'sleep')) {
        q = 'It’s dozing. Walk into it to kick it.';
      }
      if (t.kick) d.kick = 1;
      if (d.stomp && !d.build && !s.on && s.z >= s.price('pillow')) {
        q = h.near ? (touch ? 'Press Build.' : `${u.k('act')} to build something`) : 'Find a button to build on. The big ones, sewn into the quilt.';
      }
      if (t.build) d.build = 1;
      if (d.build && !d.bounce && s.towers.length) {
        q = 'Now jump on your pillows.';
        if (t.bounce) d.bounce = 1;
      }
      if (d.bounce && !d.down && s.wave > 1 && h.f && !h.f.solid) {
        t.dn = (t.dn || 0) + dt;
        q = touch ? 'Pull your left thumb down to drop through a ledge.' : `${u.k('down')} to drop down through a ledge`;
        if (t.dn > 6 || h.skip) d.down = 1;
      }
      if (h.skip) d.down = 1;
    }
    if (id === 'knee' && !d.glide) {
      q = touch ? 'Hold Jump in the air to float.' : `Hold ${u.k('jump')} in the air to float`;
      if ((t.glide || 0) > 0.5) d.glide = 1;
    }
    if (id === 'belly' && !d.flop) {
      q = touch ? 'In the air, pull your left thumb down hard.' : `${u.k('down')} in the air to belly-flop`;
      if (t.flop) d.flop = 1;
    }
    if (id === 'hand' && !d.pet) {
      const w = h.near && h.near.tower;
      if (w && w.k === 'cat') q = touch ? 'You can stroke the cat.' : `${u.k('act')} and then Stroke. She likes it.`;
      if (t.pet) d.pet = 1;
    }
    if (!q && !d.tuck && !s.L.walk && !s.on && s.wave > 0 && s.sleep < s.sleepMax && s.z >= s.tuckCost() + 20) {
      t.tk = (t.tk || 0) + dt;
      q = 'He stirred. Go up to the SHH! sign and tuck him in.';
      if (t.tk > 9 || s.tucks) d.tuck = 1;
    }
    if (s.L.walk) {
      const e = s.e8;
      if (e && e.st === 'sleep') q = 'He’s nodded off. Jump on him to wake him up!';
      else if (!t.off) {
        q = touch ? 'Run ahead and switch your towers off.' : `Run ahead. ${u.k('act')} next to a tower switches it off.`;
        if (s.towers.some(w => w.off)) t.off = 1;
      }
    }
    if (act && act[2]) q = `${touch ? '<b class="num">Tuck in</b>' : u.k('act')} to sew a stitch back for ${s.tuckCost()} Z`;
    else if (!q && act && !touch && !s.on && !s.L.walk) q = h.near && h.near.tower ? '' : `${u.k('act')} build`;
    u.tip(q);
  }
  // ---- drawing ----
  back(S, L, asp) {
    const g = this.g,
      c = this.V.cam,
      v = this.V.view(1),
      D = this.bg,
      w0 = L.w,
      cx = w0 / 2,
      fit = (t, h) => (h * t.w) / t.h;
    if (D.sky) {
      const h = max(c.h * 1.06, ((c.w * D.sky.h) / D.sky.w) * 1.06),
        w = fit(D.sky, h);
      g.layer(D.sky, [-w / 2, -h / 2, w / 2, h / 2], { view: [(c.x - cx) * 0.02, (c.y - 9) * 0.015, v[2], v[3]], amb: S.skyA });
    }
    if (D.far) {
      const w = 50,
        h = (w * D.far.h) / D.far.w;
      g.layer(D.far, [cx - w / 2, 1.4, cx + w / 2, 1.4 + h], {
        view: [cx + (c.x - cx) * 0.2, c.y * 0.28 + 6.4, v[2], v[3]],
        amb: S.farA,
        haze: [...S.hz, 0.22],
      });
    }
    if (D.mid && S.mid) {
      const [, w, y, p] = S.mid,
        h = (w * D.mid.h) / D.mid.w;
      g.layer(D.mid, [cx - w / 2, y, cx + w / 2, y + h], {
        view: [cx + (c.x - cx) * p, c.y * p + 9 * (1 - p), v[2], v[3]],
        amb: S.midA,
        haze: [...S.hz, 0.4],
      });
    }
    return v;
  }
  draw(dt) {
    const g = this.g,
      V = this.V;
    if (this.mode === 'level' && this.s && this.bg) {
      const s = this.s,
        L = s.L,
        S = SET[L.id];
      V.L = g.lights = [];
      g.amb = S.amb;
      g.begin([0.03, 0.02, 0.08]);
      g.grade.bloom = 0.3;
      const v = this.back(S, L);
      V.setLevel(s);
      g.view = v;
      for (const t of this.preL) V.L.push(t);
      if (this.hero0) V.L.push(this.hero0);
      const o = { bend: 1, amb: S.hill, under: g.W > g.H ? 1 : 34 };
      for (const t of this.bg.b) g.layer(t.t, t.box, o);
      if (L.fingers)
        this.bg.f.forEach((q, j) => {
          const f = s.F[1 + j],
            cx = f.pts[2][0],
            y = s.top(f, cx),
            r = q.r;
          g.layer(q.t, [cx + r[0], y + r[1], cx + r[2], y + r[3]], { amb: S.hill });
        });
      for (const t of this.bg.hl) g.layer(t.t, t.box, o);
      V.L.length = 0;
      g.view = v;
      {
        const on = !s.on && !s.over && !L.walk && s.wave < L.waves.length && !this.talking ? 1 : 0;
        this.wayA = (this.wayA || 0) + (on - (this.wayA || 0)) * (1 - exp(-dt * 3));
        V.way(s, this.wayA);
      }
      V.props(s);
      const M = this.menu && this.ui.pick,
        sl = this.slot;
      V.spots(s, !s.on && s.z >= 40 && !s.over && !L.walk, M && M.r ? [sl.x, s.top(s.F[sl.f], sl.x), M.r] : null);
      for (const w of s.towers) V.tower(s, w);
      for (const k of s.clocks) if (k.S.heavy) V.clock(s, k);
      if (s.town && s.town.done) V.town(s, s.town);
      for (const k of s.clocks) if (!k.S.heavy) V.clock(s, k);
      if (this.eightAt && !L.walk) V.small(s, this.eightAt, dt);
      V.hero(s, dt, { acc: this.menu || this.freeze > 0 || this.stopped ? 0 : this.acc });
      V.zeds(s);
      V.shots(s);
      V.drawFx();
      this.hero0 = V.L[0] ? { ...V.L[0] } : null;
      this.preL = V.L.slice(1);
    } else {
      g.lights = V.L = [];
      g.amb = [1, 1, 1];
      g.begin([0.03, 0.02, 0.08]);
      g.grade.bloom = this.pbloom ?? 0.26;
      if (this.pd) this.pd(dt);
      V.drawFx();
    }
    const f = 1 - this.fade;
    g.grade.fade = [0.045, 0.03, 0.12, f];
    g.end(V.t);
  }
  // ---- pictures ----
  pcam(dt) {
    const c = this.pc,
      C = this.V.cam,
      W = this.g.W,
      H = this.g.H,
      asp = W / H,
      wide = asp > 1.05,
      low = wide ? 0 : 0.3,
      a = asp / (1 - low),
      [x0, y0, x1, y1] = this.pb || WHOLE,
      bw = x1 - x0,
      bh = y1 - y0;
    let w = c.tw * (wide ? 1 : 0.8),
      h = w / a;
    if (h > bh) {
      h = bh;
      w = h * a;
    }
    if (w > bw) {
      w = bw;
      h = w / a;
    }
    const x = cl(c.tx, x0 + w / 2, x1 - w / 2),
      y = cl(c.ty, y0 + h / 2, y1 - h / 2),
      k = c.snap ? 1 : 1 - exp(-dt * c.k);
    c.snap = 0;
    c.x = lerp(c.x, x, k);
    c.y = lerp(c.y, y, k);
    c.w = lerp(c.w, w, k);
    const Hf = c.w / asp,
      hh = c.w / a;
    C.x = c.x;
    C.w = c.w;
    C.h = Hf;
    C.y = c.y - hh / 2 - Hf * low + Hf / 2;
    C.sh = max(0, C.sh - dt * 1.4);
    C.b = null;
    C.lx = null;
  }
  aim(x, y, w, k = 1.2, snap) {
    Object.assign(this.pc, { tx: x, ty: y, tw: w, k });
    if (snap) this.pc.snap = 1;
  }
  async whole() {
    if (!this.wp) {
      const g = this.g,
        [a, b, c, d, sk, fr] = await Promise.all([
          pic(g, 'whole'),
          pic(g, 'wholeone'),
          pic(g, 'wholeboth'),
          pic(g, 'wholesmile'),
          pic(g, 'sky_night'),
          pic(g, 'far_night'),
        ]);
      this.wp = { a, one: b, both: c, smile: d, sk, fr };
    }
    return this.wp;
  }
  // him, all of him, breathing
  bernard(o = {}) {
    const P = this.wp,
      g = this.g,
      V = this.V;
    this.mode = 'pic';
    this.pb = ROOM;
    this.pbloom = 0.26;
    this.eyes = o.eyes || null;
    this.hour = o.hour || 0;
    this.pd = dt => {
      const v = V.view(1),
        c = V.cam,
        H = this.hour,
        A = [lerp(0.94, 1.12, H), lerp(0.94, 1.02, H), lerp(1.12, 0.98, H)];
      {
        const w = max(62, c.w * 1.25),
          h = (w * P.sk.h) / P.sk.w;
        g.layer(P.sk, [26 - w / 2, 7, 26 + w / 2, 7 + h], {
          view: [26 + (c.x - 26) * 0.2, c.y * 0.4 + 9, v[2], v[3]],
          amb: [lerp(0.9, 1.5, H), lerp(0.92, 1.15, H), lerp(1.15, 1, H)],
        });
      }
      const u = (V.t % 5.2) / 5.2,
        sm = x => x * x * (3 - 2 * x),
        br = u < 0.42 ? sm(u / 0.42) : u < 0.5 ? 1 : u < 0.94 ? 1 - sm((u - 0.5) / 0.44) : 0;
      g.lvl.g = [[28.5, 7.5, 0.42]];
      g.lvl.w = 52;
      g.lvl.b = [this.eyes ? 0.4 : br, 0, 0, 0];
      g.dents = [];
      g.lumps = [];
      g.view = v;
      g.layer(P.a, WHOLE, { bend: 1, pad: 0, amb: A, cut: g.W > g.H * 1.05 ? null : ROOM[1] });
      if (this.eyes) g.layer(P[this.eyes], HEAD, { bend: 1, pad: 0, amb: A });
      else if (u > 0.5 && u < 0.9 && R() < dt * 3.2)
        V.add({
          k: R() < 0.1 ? 'z5' : 'z1',
          x: 42.6,
          y: 7.6,
          vx: -0.5 - R(),
          vy: 1.5 + R(),
          r: 0,
          vr: (R() - 0.5) * 0.6,
          s: 0.5,
          grow: 2.4,
          T: 4.5,
          a: 0.95,
          sway: 1,
        });
      if (this.tiny) {
        const [x, y] = this.tiny;
        g.amb = A;
        g.glow(x + 0.25, y + 0.4, 1.15, WARM, 0.3);
        g.xf = { k: 0.52, x, y: y + 0.42 * br };
        const t = V.t;
        V.actors.nod = V.actors.nod || { fc: 'idle' };
        V.hero({ h: { x: 0, y: 0, vx: 0, vy: 0, f: null, face: 1, land: 0, inv: 0, stun: 0, run: 0 }, top: () => 0, under: () => null, t }, dt, {
          noLamp: 0,
        });
        if (this.tiny2) V.small(null, this.tiny2, dt);
        g.xf = null;
      }
    };
  }
  async home() {
    const d = this.d,
      u = this.ui;
    this.s = null;
    this.dead = 0;
    this.stopped = 0;
    u.hud(false);
    u.clear();
    await this.whole();
    this.bernard();
    this.tiny = [26.3, 11.35];
    this.V.actors.nod = { fc: 'idle' };
    this.aim(innerWidth > innerHeight ? 25 : 37.6, 13.6, 46, 0.5, 1);
    this.fadeTo = 1;
    const cx = innerWidth > innerHeight;
    this.pt = () => {
      const t = this.V.t;
      this.pc.tx = (cx ? 27 : 37.6) + sin(t * 0.07) * (cx ? 3 : 1.6);
    };
    $('#title').hidden = false;
    const go = d.mid || d.done.length;
    const row = $('#title .row');
    row.innerHTML = `<button class="btn felt gold main">${go ? 'Carry on' : 'Start'}</button>${d.done.length ? '<button class="btn felt dusk">Pick a minute</button>' : ''}<button class="btn felt dusk">Settings</button>`;
    row.style.marginTop = 'auto';
    const B = [...row.children];
    let at = 0;
    const sel = i => {
      at = (i + B.length) % B.length;
      B.forEach((b, j) => b.classList.toggle('sel', j === at));
    };
    sel(0);
    let which;
    do {
      which = await new Promise(ok => {
        this.onkey = I => {
          if (I.took('left')) sel(at - 1);
          if (I.took('right')) sel(at + 1);
          if (I.took('jump') || I.took('act')) {
            this.snd.play('pop', 0.3);
            ok(B[at].textContent);
          }
          if (I.took('back')) ok('Settings');
        };
        B.forEach(
          b =>
            (b.onclick = () => {
              this.snd.play('pop', 0.3);
              ok(b.textContent);
            }),
        );
      });
      this.onkey = null;
      if (which === 'Settings') {
        await this.settings(false);
        if (this.reset) {
          this.reset = 0;
          return;
        }
      }
    } while (which === 'Settings');
    $('#title').hidden = true;
    this.pt = null;
    if (which === 'Pick a minute') {
      const i = await this.chart(null, 1);
      if (i < 0) return;
      d.mid = null;
      await this.night(i, null);
      return;
    }
    if (which === 'Start') {
      await this.opening();
      await this.night(0, null);
    } else if (d.mid) await this.night(d.mid.i, d.mid.snap);
    else {
      const i = min(7, d.at);
      if (d.end) {
        const j = await this.chart(null, 1);
        if (j < 0) return;
        await this.night(j, null);
      } else await this.night(i, null);
    }
  }
  async opening() {
    const u = this.ui;
    this.seeSkip(1);
    await this.dark();
    this.tiny = null;
    this.aim(...T.OPEN[0].cam, 1, 1);
    this.light();
    await u.nap(700);
    for (const b of T.OPEN) {
      if (u.fast) break;
      if (b.pic) {
        await this.cut(b.pic, b.cam);
      } else if (!this.eyes) {
        this.tiny = b.nod || null;
      }
      $('#cap').hidden = true;
      this.aim(...b.cam, b.slow ? 0.9 : 1.5);
      if (b.nod) {
        this.V.actors.nod = { fc: 'smile', talk: 1 };
      }
      if (b.tick)
        this.tk = setInterval(() => {
          this.alt = !this.alt;
          this.snd.play(this.alt ? 'tick' : 'tock', 0.3, { j: 0.02 });
        }, 330);
      await u.nap(b.slow ? 900 : 350);
      await u.caption(b.say, { keep: 1 });
    }
    clearInterval(this.tk);
    this.seeSkip(0);
    $('#cap').hidden = true;
    await this.dark();
    this.tiny = null;
  }
  seeSkip(on) {
    this.ui.fast = false;
    $('#skip').hidden = !on;
  }
  async dark(ms = 420) {
    this.fadeTo = 0;
    if (this.fade > 0.05) await wait(ms);
  }
  async light() {
    this.fadeTo = 1;
  }
  // one of the painted scenes
  async cut(name, cam, o = {}) {
    await this.dark();
    const t = await pic(this.g, name);
    this.mode = 'pic';
    this.pbloom = name === 's_valley' ? 0.3 : 0.07;
    this.pb = o.box || [0, 0, 40, 22.5];
    this.V.fx.length = 0;
    this.tiny = null;
    this.pd = dt => {
      const g = this.g,
        v = this.V.view(1);
      g.view = v;
      g.lvl.b = [0, 0, 0, 0];
      g.layer(t, this.pb, { amb: o.amb || [0.97, 0.97, 0.98] });
      if (o.extra) o.extra(dt);
    };
    if (cam) this.aim(...cam, 1.2, 1);
    this.pc.snap = 1;
    this.light();
  }
  // ---- the map: how far up him you've got ----
  async chart(to, choose) {
    const d = this.d,
      u = this.ui;
    await this.dark();
    u.hud(false);
    await this.whole();
    this.bernard({ hour: min(1, (to ?? d.at) / 8) });
    this.V.fx.length = 0;
    this.aim(26, 14.4, 52, 1.2, 1);
    this.light();
    const M = $('#mapui');
    M.hidden = false;
    M.innerHTML = LEVELS.map((L, i) =>
      i === 7 && (to ?? -1) < 7 && !d.done.includes(7)
        ? ''
        : `<button class="stop ${choose ? (d.done.includes(i) || i === d.at ? '' : 'lock') : i < to ? '' : i === to ? 'now' : 'lock'}" data-i="${i}" aria-label="${T.PLACE[L.id]}, ${L.at}"><i></i><b>${L.at}</b></button>`,
    ).join('');
    const E = [...M.children],
      tall = () => innerWidth / innerHeight <= 1.05,
      place = () =>
        E.forEach((e, j) => {
          const i = +e.dataset.i,
            [X, Y] = STOPS[i],
            [x, y] =
              choose && tall()
                ? [innerWidth * (0.04 + (0.92 * ((j % 4) + 0.5)) / 4), innerHeight * (0.77 + 0.115 * floor(j / 4))]
                : u.map(X, Y + (i === 7 ? 2.6 : 0));
          e.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`;
        });
    this.pt = place;
    place();
    let r = -1;
    if (choose) {
      const O = E.filter(e => !e.classList.contains('lock'));
      let at = O.length - 1;
      const sel = i => {
        at = cl(i, 0, O.length - 1);
        O.forEach((e, j) => e.classList.toggle('now', j === at));
        const i0 = +O[at].dataset.i;
        if (tall()) this.aim(STOPS[i0][0], 14.4, 52, 2.2);
        u.tip(`${LEVELS[i0].at}. ${T.PLACE[LEVELS[i0].id]}`);
        this.snd.play('tick', 0.2);
      };
      sel(at);
      r = await new Promise(ok => {
        this.onkey = I => {
          if (I.took('left')) sel(at - 1);
          if (I.took('right')) sel(at + 1);
          if (I.took('jump') || I.took('act')) ok(+O[at].dataset.i);
          if (I.took('back')) ok(-1);
        };
        const bk = document.createElement('button');
        bk.className = 'btn felt dusk away';
        bk.textContent = 'Back';
        bk.onclick = () => ok(-1);
        M.append(bk);
        O.forEach((e, j) => {
          e.onpointerenter = q => q.pointerType === 'mouse' && sel(j);
          e.onclick = () => ok(+e.dataset.i);
        });
      });
      this.onkey = null;
      u.tip('');
      this.snd.play('pop', 0.3);
    } else {
      await u.nap(700);
      const [X, Y] = STOPS[to];
      this.aim(X, Y, 26, 1.1);
      u.big(LEVELS[to].at, T.PLACE[LEVELS[to].id], 1700);
      this.snd.play('dong', 0.16, { r: 1.6 });
      await u.nap(2100);
    }
    await this.dark();
    this.pt = null;
    M.hidden = true;
    M.innerHTML = '';
    return r;
  }
  // ---- one night: from this level on ----
  async night(i, snap) {
    this.leave = 0;
    while (i < 8 && !this.leave) {
      let r;
      try {
        r = await this.level(i, snap);
      } catch (e) {
        if (!/^picture /.test(e.message)) throw e;
        this.fadeTo = 1;
        const q = await this.ui.box(
          '<h2>A picture didn’t arrive</h2><p>The connection dropped for a moment. Nothing is lost.</p><div class="row"><button class="btn felt gold">Try again</button><button class="btn felt dusk">Leave</button></div>',
        );
        if (q) {
          this.leaveNow();
          return;
        }
        continue;
      }
      snap = null;
      if (r !== 'won') break;
      i++;
    }
  }
  async load(i) {
    const g = this.g,
      L = LEVELS[i],
      S = SET[L.id];
    const k = [
      'whole',
      'sky_night',
      'far_night',
      'sky_' + S.sky,
      'far_' + S.far,
      'L' + (i + 1),
      ...(S.mid ? [S.mid[0]] : []),
      ...(L.fingers ? ['F'] : []),
    ];
    const [sky, far, mid, hl, b, f] = await Promise.all([
      pic(g, 'sky_' + S.sky),
      pic(g, 'far_' + S.far),
      S.mid ? pic(g, S.mid[0]) : null,
      hill(g, i + 1, L.w, L.h),
      hill(g, i + 1 + 'b', L.w, L.h),
      L.fingers ? fingers(g) : [],
    ]);
    this.bg = { sky, far, mid, hl, b, f };
    drop(g, k.concat(LEVELS[i + 1] ? ['L' + (i + 2)] : []));
    if (LEVELS[i + 1])
      setTimeout(() => {
        const N1 = LEVELS[i + 1],
          S1 = SET[N1.id];
        hill(g, i + 2, N1.w, N1.h).catch(() => {});
        if (S1.mid) pic(g, S1.mid[0]).catch(() => {});
      }, 6000);
  }
  make(i, snap) {
    const d = this.d,
      L = LEVELS[i],
      perks = {};
    for (const p of d.perks.slice(0, 7)) perks[p] = (perks[p] || 0) + 1;
    const towers = UNLOCK.slice(0, i + 1).flat(),
      moves = [];
    if (i > 0) moves.push('glide');
    if (i > 2) moves.push('flop');
    const s = new Sim(L, {
      seed: 1 + floor(R() * 1e6),
      perks,
      towers,
      moves,
      easy: min(5, this.easy || 0),
      flow: i ? cl(1 + ((d.flow || 1) - 1) * 0.72, 0.85, 1.75) : 1,
    });
    s.calm = i ? 20 : 26;
    if (snap) s.back(snap);
    else if (d.extra) {
      s.z += d.extra;
      this.gift = d.extra;
    }
    if (L.walk) {
      s.kind = 1;
      const own = d.last7 || [];
      for (const q of own) s.put(q);
      for (const q of [
        [0, 'pillow', 2],
        [3, 'pillow', 2],
        [1, 'yarn', 1],
        [4, 'cat', 1],
        [6, 'pillow', 1],
        [8, 'sheep', 1],
      ])
        if (s.towers.length < 6) s.put({ i: q[0], k: q[1], lv: q[2], br: 0 });
      s.quiet = 1;
    }
    s.L.calm = 18;
    return s;
  }
  async level(i, snap) {
    const d = this.d,
      u = this.ui,
      L = LEVELS[i],
      V = this.V,
      story = T.SAY[L.id];
    this.i = i;
    this.easy = 0;
    this.fin = 0;
    this.cleared = this.lostNow = this.wonNow = 0;
    this.slow = 1;
    this.freeze = 0;
    d.at = max(d.at, i);
    this.withEight = i > 0 || (snap && snap.wave > 1) ? 1 : 0;
    this.tut = {};
    if (!snap) await this.chart(i);
    else await this.dark();
    await this.load(i);
    const s = (this.s = this.make(i, snap));
    this.snapAt = s.snap();
    V.fx.length = 0;
    V.dents = [];
    V.tailOk = 0;
    V.p = {};
    this.preL = [];
    this.hero0 = null;
    this.look = null;
    this.mode = 'level';
    V.cam.snap = 1;
    V.cam.b = null;
    V.cam.lx = null;
    this.acc = 0;
    u.fresh(s, L);
    this.lookout();
    if (L.walk) {
      s.eight(3.4);
      s.h.x = 5.6;
    }
    V.frame(this.g.W, this.g.H, s, 0.016, this.cam());
    this.result = null;
    const over = new Promise(ok => (this.result = ok));
    s.hold = 1;
    this.light();
    u.hud(true);
    if (L.walk) $('#hud').classList.add('off');
    await wait(500);
    if (!snap && story.start) {
      await this.talk(story.start, { hold: 1 });
      for (const k of UNLOCK[i])
        if (i) {
          this.stopped = 1;
          await u.meet(k);
          this.stopped = 0;
        }
      this.lookout();
    }
    if (this.gift && this.s === s && !L.walk) {
      this.V.word('z', s.h.x, s.h.y + 2.4, 1.1, WARM);
      u.tip(`${this.gift} Z’s left over from last time`);
      this.keepTip = 3.4;
    }
    this.gift = 0;
    if (this.s === s) {
      s.hold = 0;
      if (i === 0 && !snap) {
        s.calm = 0;
        s.go();
        s.queue.shift();
        s.wt = 0;
      }
      if (L.walk) {
        s.quiet = 0;
        for (const w of s.towers) if (w.slot.i === 0) w.off = s.t + 11;
      } else if (i && !s.on) s.trail();
    }
    const r = await over;
    return r;
  }
  async win() {
    const s = this.s,
      d = this.d,
      L = s.L,
      i = this.i,
      u = this.ui;
    this.slow = 0.35;
    await wait(900);
    this.slow = 1;
    if (this.s !== s) return;
    d.mid = null;
    if (!d.done.includes(i)) d.done.push(i);
    d.at = max(d.at, i + 1);
    if (i === 6) d.last7 = s.snap().towers;
    d.extra = min(120, floor(s.z * 0.4));
    d.flow = s.flow;
    mem.keep();
    u.tip('');
    await wait(900);
    this.withEight = 1;
    await this.talk(T.SAY[L.id].end, { hold: 1 });
    if (this.s !== s) return;
    this.stopped = 1;
    if (i < 7 && d.perks.length <= i) {
      const have = {};
      d.perks.forEach(p => (have[p] = (have[p] || 0) + 1));
      const pool = Object.keys(PERKMAX).filter(p => (have[p] || 0) < PERKMAX[p]);
      const three = [];
      while (three.length < 3) {
        const p = any(pool);
        if (!three.includes(p)) three.push(p);
      }
      const st = s.stats,
        k = await u.patches(
          three,
          `${T.PLACE[L.id]} is quiet. You put ${st.out} clocks to bed${st.best > 3 ? ` and bounced on ${st.best} in a row` : ''}.`,
        );
      d.perks.push(three[max(0, k)]);
      this.snd.play('up', 0.5);
      mem.keep();
    }
    await this.dark();
    u.hud(false);
    this.s = null;
    this.stopped = 0;
    this.result('won');
  }
  async lose() {
    const s = this.s,
      u = this.ui,
      V = this.V;
    this.shut();
    this.slow = 0.25;
    u.tip('');
    await wait(1100);
    this.stopped = 1;
    await this.dark();
    u.hud(false);
    u.clear();
    await this.whole();
    this.bernard({ eyes: 'one', hour: this.i / 9 });
    V.fx.length = 0;
    this.aim(42.6, 9.2, 15, 1, 1);
    this.light();
    this.snd.play('creak', 0.3);
    await wait(700);
    V.shake(0.5);
    await u.say('bern', any(T.LOST), () => [42.4, 8.4], { big: 1 });
    this.eyes = null;
    this.snd.play('snoreIn', 0.5);
    await wait(900);
    await this.dark();
    this.easy = (this.easy || 0) + 1;
    const p = {
      ...this.snapAt,
      flow: max(0.85, (this.snapAt.flow || 1) - 0.12),
      sleep: max(this.snapAt.sleep, min(6 + 2 * this.easy, s.sleepMax)),
      z: this.snapAt.z + 30,
    };
    const n = (this.s = this.make(this.i, p));
    this.snapAt = n.snap();
    this.lostNow = this.wonNow = this.cleared = 0;
    n.calm = 16;
    this.slow = 1;
    this.stopped = 0;
    this.mode = 'level';
    V.cam.snap = 1;
    V.cam.b = V.cam.lx = null;
    V.tailOk = 0;
    V.p = {};
    V.dents = [];
    this.look = null;
    u.fresh(n, n.L);
    this.lookout();
    u.hud(true);
    this.light();
    this.bark('nod', any(['He’s off again. One more try.', 'Close one. Again.', 'He’s asleep. Nobody move.']), 1);
  }
  async pause() {
    if (this.stopped || this.ui.modal || this.mode !== 'level') return;
    this.shut();
    this.stopped = 1;
    this.inp.clear();
    await this.settings(true);
    this.stopped = 0;
    this.last = 0;
    this.inp.hit.clear();
  }
  async settings(inGame) {
    const d = this.d,
      u = this.ui,
      S = d.set,
      tog = ([k, t]) =>
        `<button class="tog" data-k="${k}" aria-pressed="${k === 'full' ? isFull() : !!S[k]}"><span>${t}</span><i></i></button>${k === 'full' ? '<p class="nofull" hidden>That didn’t work here. Try it with a mouse click, or open the game in your browser.</p>' : ''}`,
      TG = [...(canFull() ? [['full', 'Full screen']] : []), ['sound', 'Sound'], ['big', 'Bigger letters'], ['calm', 'Less shaking']],
      n = TG.length,
      K = this.inp.how;
    const keys =
      K === 'touch'
        ? '<div>Left thumb</div><div>Slide to walk, pull down to drop</div><div>Jump</div><div>Hold in the air to float</div>'
        : `<div>${u.k('walk')}</div><div>walk</div><div>${u.k('jump')}</div><div>jump, hold to float</div><div>${u.k('down')}</div><div>drop down, or belly-flop in the air</div><div>${u.k('act')}</div><div>build</div><div>${u.k('early')}</div><div>start the next minute now</div><div>${K === 'keys' ? '<kbd>P</kbd>' : u.k('back')}</div><div>stop${K === 'keys' && canFull() ? ' (Esc does too, but it also leaves full screen)' : ''}</div>`;
    for (;;) {
      const r = await u.box(
        `<div style="padding:.2em .6em;min-width:min(23em,78vw)"><h2>${inGame ? 'Shh. Stopped.' : 'Settings'}</h2>${TG.map(tog).join('')}<div class="keys">${keys}</div><div class="row"><button class="btn felt gold">${inGame ? 'Carry on' : 'Done'}</button>${inGame ? `${this.s && this.s.L.walk ? '' : '<button class="btn felt dusk">Start this minute again</button>'}<button class="btn felt dusk">Leave</button>` : d.done.length || d.mid ? '<button class="btn felt rose">Forget everything</button>' : ''}</div></div>`,
        '.tog,.btn',
        {
          back: 1,
          at: n,
          on: (i, e) => {
            const k = e.dataset.k;
            if (!k) return;
            if (k === 'full') {
              const no = $('.nofull');
              setFull(!isFull()).then(ok => {
                if (no) no.hidden = ok;
              });
              this.snd.play('pop', 0.3);
              return false;
            }
            S[k] = !S[k];
            e.setAttribute('aria-pressed', S[k]);
            if (k === 'sound') this.snd.set(S.sound);
            if (k === 'big') this.size();
            if (k === 'calm') {
              this.V.calm = this.ui.calm = S.calm;
            }
            mem.keep();
            this.snd.play('pop', 0.3);
            return false;
          },
        },
      );
      if (r <= n) return;
      if (inGame) {
        if (r === n + 1 && !(this.s && this.s.L.walk)) this.redo();
        else this.leaveNow();
        return;
      }
      if (!inGame) {
        const y = await u.box(
          '<h2>Forget everything?</h2><p>You start again from the first tick, with no patches.</p><div class="row"><button class="btn felt gold">Keep it</button><button class="btn felt rose">Forget it</button></div>',
        );
        if (y === 1) {
          this.d = mem.wipe();
          this.reset = 1;
          return;
        }
      }
    }
  }
  redo() {
    const s = this.s;
    if (!s || s.L.walk) return;
    const n = (this.s = this.make(this.i, this.snapAt));
    n.calm = 16;
    this.lostNow = this.wonNow = this.cleared = 0;
    this.V.cam.snap = 1;
    this.V.fx.length = 0;
    this.ui.fresh(n, n.L);
    this.lookout();
    if (this.i === 0 && !this.snapAt.wave) {
      n.calm = 3;
    }
  }
  leaveNow() {
    this.leave = 1;
    this.ui.hud(false);
    this.ui.clear();
    this.s = null;
    this.stopped = 0;
    this.mode = 'pic';
    this.pd = null;
    this.result && this.result('left');
  }
}
