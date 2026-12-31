// Chapter three: Toys. You are put in a box. Then the claw machine.
import { Fixture, add, clamp, len, sub, qy } from '../sim.js';
import { Manager, Floor } from '../manager.js';
import { Cat } from '../cat.js';
import { stock } from './common.js';

const V = (x = 0, y = 0, z = 0) => ({ x, y, z });
const PI = Math.PI,
  BOX = V(-10.2, 3.0, 4.2),
  M = V(4.6, 0, -1.5),
  HALF = 2.0;

export default {
  name: 'toys',
  rooms: ['toys'],
  start: { p: V(8, 0, 12.4), yaw: 0 },
  setup(g, o, data) {
    g.hasGun = true;
    const { sim } = g,
      S = (this.s = {
        boxed: false,
        free: false,
        dark: 0,
        darkTo: 0,
        broke: false,
        weak: false,
        hug: false,
        box: { p: V(BOX.x, BOX.y, BOX.z), tilt: 0 },
        swing: 0,
        claw: 0,
        open: false,
        pipe: data.toys.marks.pipe,
        man: 0,
        lid: 0,
        crane: 0,
      }),
      { T, P } = stock(g);
    g.hasFish = true;
    g.setGoal('Find Biscuit in Toys.');
    g.cat = S.cat = new Cat(V(...data.toys.marks.cat), -PI / 2 - 0.4, 'sleep');
    // ---- the box you will wake up in
    S.boxF = new Fixture(sim, 'toybox', {
      p: BOX,
      q: qy(PI / 2),
      boxes: [
        [0, 1.05, -0.5, 0.65, 1.05, 0.02],
        [-0.65, 1.05, 0, 0.02, 1.05, 0.5],
        [0.65, 1.05, 0, 0.02, 1.05, 0.5],
        [-0.285, 0.05, 0.5, 0.365, 0.05, 0.012],
        [0.555, 0.05, 0.5, 0.095, 0.05, 0.012],
        [0, 1.91, 0.5, 0.65, 0.19, 0.012],
        [-0.6, 1.05, 0.5, 0.05, 1.05, 0.012],
        [0.6, 1.05, 0.5, 0.05, 1.05, 0.012],
      ],
      no: 'It’s a toy box. It isn’t interested.',
      takes: Object.fromEntries(
        ['FRAGILE', 'FAMILY SIZE', 'TRAVEL SIZE', 'SPRING', 'HEAVY', 'SELF-RAISING', 'FREE-RANGE', 'LIGHT', 'NOT'].map(w => [
          w,
          (f, on) => {
            if (on && S.boxed) this.burst(g, w, 'box');
          },
        ]),
      ),
    });
    S.lidF = new Fixture(sim, 'toylid', { p: V(BOX.x, BOX.y + 2.1, BOX.z), q: qy(PI / 2), boxes: [[0, 0, 0, 0.65, 0.012, 0.5]] });
    S.winF = new Fixture(sim, 'toywin', {
      p: V(BOX.x + 0.5, BOX.y, BOX.z),
      q: qy(PI / 2),
      seeThrough: true,
      boxes: [
        [-0.235, 0.91, 0, 0.315, 0.81, 0.01],
        [0.505, 0.91, 0, 0.045, 0.81, 0.01],
        [0.27, 1.26, 0, 0.19, 0.46, 0.01],
      ],
    });
    // ---- useful things on top of the island, all looking your way
    const top = 2.386,
      F = -PI / 2;
    const put = (k, z, w, at, more) => {
      const t = T(k, -5.36, top, z, F);
      t.put(w, at);
      Object.assign(t, more || {});
      return t;
    };
    put('game', 6.5, 'FAMILY SIZE', { p: V(0, -0.145, 0.0465), n: V(0, 0, 1) });
    S.castle = put('castle', 5.35, 'SELF-RAISING', { p: V(0, 0.02, 0.1315), n: V(0, 0, 1) });
    put('jack', 4.3, 'SPRING', { p: V(0, 0.01, 0.1365), n: V(0, 0, 1) });
    put('travel', 3.45, 'TRAVEL SIZE', { p: V(0, -0.05, 0.0265), n: V(0, 0, 1) });
    put('china', 2.6, 'FRAGILE', { p: V(0, -0.02, 0.1515), n: V(0, 0, 1) });
    put('ball', 1.5, 'HEAVY', { p: V(0, 0.02, 0.24), n: V(0, 0.08, 1) });
    const dk = put('duck', 0.7, 'FREE-RANGE', { p: V(0, -0.06, 0.142), n: V(0, 0, 1) });
    dk.head = -PI / 2;
    // ---- toys to play with
    for (const [k, x, y, z, a] of [
      ['block', -1.8, 0, 5.8, 0.3],
      ['block', -1.35, 0, 5.75, 0.1],
      ['block', -1.55, 0.38, 5.8, 0.6],
      ['block', 1.9, 0, -6.6, 0.8],
      ['duck', -2.4, 0, 0.6, 2.2],
      ['duck', 5.6, 0, 4.0, -0.6],
      ['car', 0.6, 0, 5.8, 0.9],
      ['car', 1.6, 0, 1.4, 2.4],
      ['ball', -3.0, 0, -3.0, 0],
      ['ball', 6.6, 0, 6.2, 0],
      ['teddy', 2.1, 0, 2.9, 0.4],
      ['castle', -2.6, 0, -6.6, 0.4],
      ['castle', 8.0, 0, 3.3, -0.5],
      ['boxL', 9.7, 0, -7.0, 0.3],
      ['boxM', 9.6, 0.62, -7.0, 0.6],
      ['boxM', 6.9, 0, 3.4, 0.2],
      ['stool', 2.0, 0, -7.6, 0],
      ['trolley', 9.2, 0, 7.8, 2.6],
      ['game', -1.0, 0, -7.3, 0.4],
      ['china', 9.9, 0, 2.1, 0.2],
      ['teddy', -8.7, 0, 0.6, 1.2],
      ['crate', 6.6, 0, -7.9, 0.4],
    ])
      T(k, x, y, z, a);
    // ---- the claw machine: its frame and its glass
    S.frame = new Fixture(sim, 'machine', {
      p: M,
      no: 'It’s bolted down. And very proud of itself.',
      takes: {
        FRAGILE: (f, on) => {
          S.weak = on || S.glass.word === 'FRAGILE';
          if (on) g.remark('f_claw3');
        },
        SPRING: (f, on) => {
          if (on) g.run(this.toss(g));
        },
      },
      use: () => {
        g.view.click('It wants £1. You have £1.');
        g.remark('f_coin');
        return true;
      },
    });
    const no = S.frame.refuses.bind(S.frame);
    S.frame.refuses = w =>
      w === 'FAMILY SIZE'
        ? 'There isn’t room for it to be that big.'
        : w === 'TRAVEL SIZE'
          ? 'It’s bolted to the floor, and the floor is not coming.'
          : no(w);
    for (const [h, v] of sim.colOf) if (v.still && v.tag === 11) sim.colOf.set(h, S.frame);
    S.glass = new Fixture(sim, 'panes', {
      p: M,
      boxes: [
        [0, 2.24, HALF, HALF, 1.42, 0.02],
        [0, 2.24, -HALF, HALF, 1.42, 0.02],
        [HALF, 2.24, 0, 0.02, 1.42, HALF],
        [-HALF, 2.24, 0, 0.02, 1.42, HALF],
      ],
      no: 'Labels slide off the glass. It has just been cleaned.',
      takes: {
        FRAGILE: (f, on) => {
          S.weak = on || S.frame.word === 'FRAGILE';
        },
        SPRING: (f, on) => {
          if (on) g.run(this.toss(g));
        },
      },
      use: S.frame.use,
    });
    S.chute = new Fixture(sim, 'chute', {
      p: V(8.4, 1.0, -8.86),
      boxes: [[0, 0, 0, 0.56, 0.62, 0.1]],
      no: 'It takes returns, not labels.',
      use: () => {
        if (!S.hug) {
          g.view.click('Not without Biscuit.');
          return true;
        }
        this.slide(g);
        return true;
      },
    });
    // ---- moments
    g.area(V(-11, -1, -9), V(11, 3, 8.2), () => {
      if (!S.free && !S.boxed && !S.seen) {
        S.seen = true;
        g.run(this.enter(g));
      }
    });
    g.area(
      V(7.7, -0.5, -8.7),
      V(9.1, 2.6, -8.2),
      () => {
        if (S.hug) this.slide(g);
      },
      true,
    );
    g.safe('toys', this.start.p, 0);
    if (o.at === 'toysfree' || o.at === 'toyshug') {
      S.seen = S.free = S.open = true;
      g.canSelf = true;
      this.gone(g);
      g.you.place(V(-8.4, 0, 1.6), -PI / 2);
      g.safe('toysfree', V(-8.4, 0, 1.6), -PI / 2);
      g.setGoal('Get Biscuit out of the claw machine.');
      if (o.at === 'toyshug') {
        S.hug = true;
        S.cat.shown = false;
        S.dark = S.darkTo = 1;
        g.setGoal('Follow him down the RETURNS chute.');
      } else g.run(this.after(g));
    } else if (o.at === 'toysbox') {
      S.seen = true;
      g.run(this.boxed(g));
    } else g.view.save('toys');
  },
  *enter(g) {
    const S = this.s,
      { you } = g;
    g.view.gaze(V(M.x + 0.3, 1.2, M.z), 2.2);
    yield 0.8;
    yield g.say('f_claw1');
    g.setGoal('Get Biscuit out of the claw machine.');
    const t = g.time;
    yield () => Math.hypot(you.p.x - M.x, you.p.z - M.z) < 5.2 || g.time - t > 9;
    S.darkTo = 1;
    g.view.sound('lightsout');
    g.busy = true;
    if (you.held) you.letGo();
    you.drop();
    yield 1.0;
    yield g.say('f_quiet', { now: true });
    yield g.say('m_there');
    g.view.out('shelved');
    yield 1.3;
    g.busy = false;
    yield* this.boxed(g);
  },
  /** ages three and up */
  *boxed(g) {
    const S = this.s,
      { you } = g;
    S.boxed = true;
    S.darkTo = 0;
    S.dark = 0;
    g.words = [];
    g.pick = 0;
    g.view.words();
    if (you.word) {
      you.take();
      g.view.selfWord(null);
    }
    you.k = you.kTo = 1;
    you.place(V(BOX.x - 0.02, BOX.y + 0.02, BOX.z), -PI / 2);
    you.pitch = -0.1;
    g.last = null;
    g.safe('box', V(BOX.x - 0.02, BOX.y + 0.02, BOX.z), -PI / 2);
    g.view.save('toysbox');
    yield 0.6;
    g.view.wake('box');
    yield 0.8;
    g.setGoal('Get out of the box.');
    yield g.say('f_box1');
    yield g.say('f_box2');
    if (!g.canSelf) {
      yield g.say('f_box3');
      g.view.tip('self', 'Q: turn the gun round and read what it says.');
      const t = g.time;
      yield () => g.canSelf || (g.warned || 0) > g.time || S.free;
      if (!g.canSelf && !S.free) yield g.say('f_warn1');
      yield () => g.canSelf || S.free;
      g.view.tipDone('self');
      yield 0.3;
      yield g.say('f_warn2');
    }
    if (S.free || !S.boxed) return;
    yield g.say('f_box4');
    g.view.tip('self2', 'Right click a word on the shelf across the way. Then Q puts it on you, and Q again takes it off.');
    const t1 = g.time;
    yield () => !S.boxed || S.leaving || g.time - t1 > 150;
    if (!S.boxed || S.leaving) return;
    S.tape = 3;
    yield g.say('f_tape');
  },
  /** how each word gets you out. who: 'you' or 'box' */
  burst(g, w, who) {
    const S = this.s;
    if (!S.boxed || S.leaving) return;
    S.leaving = true;
    g.run(this.leave(g, w, who));
  },
  *leave(g, w, who) {
    const S = this.s,
      { you } = g,
      B = S.box,
      me = () => {
        you.place(add(B.p, V(-0.02, 0.03, 0)), you.yaw);
      };
    const ride = function* (sec, f) {
      g.frozenYou = true;
      const p0 = V(B.p.x, B.p.y, B.p.z);
      let t = 0;
      while (t < sec) {
        t += 1 / 60;
        f(Math.min(1, t / sec), p0);
        me();
        yield 1 / 60;
      }
    };
    const drop = function* () {
      const p0 = V(B.p.x, B.p.y, B.p.z);
      let v = 0;
      g.frozenYou = true;
      while (B.p.y > 0.01) {
        v += 14 / 60;
        B.p.y = Math.max(0, B.p.y - v / 60);
        me();
        yield 1 / 60;
      }
      g.view.shake(0.5);
      g.view.sound('smashhard');
    };
    const say = { 'FAMILY SIZE': 'f_big', 'TRAVEL SIZE': 'f_small', SPRING: 'f_boing', 'SELF-RAISING': 'f_up' }[w];
    if (w === 'TRAVEL SIZE' && who === 'you') {
      yield g.say(say, { now: true });
      yield () => you.word !== 'TRAVEL SIZE' || you.p.x > BOX.x + 0.72 || you.p.y < 2.2;
      if (you.word !== 'TRAVEL SIZE' && you.p.x < BOX.x + 0.62 && you.p.y > 2.6) {
        S.leaving = false;
        return;
      }
      S.slipped = true;
    } else if (w === 'SELF-RAISING' && who === 'you') {
      yield 0.5;
      S.lidOff = true;
      g.view.sound('pop');
      S.lidF.solid(false);
      g.say(say, { now: true });
      yield () => you.p.y > BOX.y + 1.1 || you.word !== w;
      yield 0.4;
    } else if (w === 'SPRING') {
      g.say(say, { now: true });
      for (let i = 0; i < 4; i++) {
        yield* ride(0.5, (s, p0) => {
          B.p = V(p0.x + s * 0.55, 3.0 + Math.sin(s * PI) * 0.55, p0.z);
        });
        g.view.sound('boing2');
        g.view.shake(0.15);
      }
      yield* drop();
    } else if (w === 'HEAVY') {
      g.view.sound('creak');
      g.view.shake(0.3);
      yield* ride(0.5, (s, p0) => {
        B.p = V(p0.x + s * 0.1, p0.y - s * 0.05, p0.z);
      });
      yield* ride(0.55, (s, p0) => {
        B.p = V(p0.x + s * 1.75, p0.y, p0.z);
      });
      yield* drop();
      g.view.sound('stomp');
    } else if (w === 'FREE-RANGE') {
      for (let i = 0; i < 7; i++) {
        yield* ride(0.26, (s, p0) => {
          B.p = V(p0.x + s * 0.28, 3.0 + Math.sin(s * PI) * 0.09, p0.z + Math.sin(s * PI) * (i % 2 ? 0.03 : -0.03));
        });
        g.view.sound('drop');
      }
      yield* drop();
    } else if (w === 'SELF-RAISING') {
      g.say(say, { now: true });
      yield* ride(2.0, (s, p0) => {
        B.p = V(p0.x + s * 0.4, p0.y + s * s * 0.72, p0.z);
      });
      g.view.sound('thud');
      g.view.shake(0.4);
      yield 0.2;
    } else if (w === 'NOT' || w === 'LIGHT') {
      S.leaving = false;
      g.remark('f_notbox');
      return;
    } else {
      yield 0.35;
    }
    g.frozenYou = false;
    const intact = S.slipped || S.lidOff;
    if (!intact) {
      this.gone(g);
      S.popped = true;
      g.view.sound('smash');
      g.view.shake(0.35);
    }
    if (w === 'FAMILY SIZE' && who === 'you') g.say(say, { now: true });
    S.boxed = false;
    S.free = true;
    S.freeAt = g.time;
    const at = V(clamp(you.p.x, -9.9, -8.4), 0, clamp(you.p.z, 1, 7.6));
    g.safe('toysfree', V(-8.3, 0, at.z), -PI / 2);
    g.view.tipDone('self2');
    yield g.say('f_out');
    g.setGoal('Get Biscuit out of the claw machine.');
    g.view.save('toysfree');
    yield* this.after(g);
  },
  gone(g) {
    const S = this.s;
    S.open = true;
    for (const f of [S.boxF, S.lidF, S.winF]) {
      f.solid(false);
      if (f.word) {
        const w = f.take();
        g.back(w);
      }
    }
  },
  *after(g) {
    const S = this.s;
    const t0 = g.time;
    yield 9;
    this.man(g);
    for (const [t, id] of [
      [60, 'f_claw2'],
      [125, 'f_claw3'],
      [190, 'f_claw4'],
    ]) {
      yield () => S.hug || S.hugging || g.time - t0 > t;
      if (S.hug || S.hugging) return;
      g.remark(id);
    }
  },
  man(g) {
    if (g.man) return;
    const f = new Floor(g.sim.still, V(-11, 0, -9), V(11, 0, 9));
    g.man = new Manager(g, f, V(9.6, 0, 6.4), 0, { speed: 3.3 });
    g.man.start = { p: V(9.6, 0, 6.4), yaw: -2.4 };
    const s = this.s;
    g.man.lit = m => s.dark < 0.5 || m.word === 'LIGHT' || g.lampOn?.(m) !== false;
    g.view.man(g.man);
    g.man.on = true;
  },
  /** the whole heap jumps, and the lightest thing in it goes furthest */
  *toss(g) {
    const S = this.s,
      c = S.cat;
    if (S.tossed || S.hugging || S.hug) return;
    S.tossed = true;
    g.view.sound('boing');
    c.look = 'you';
    let i = 0;
    for (const h of [1.2, 2.6]) {
      let done = false;
      c.jump([c.p.x, 0.34, c.p.z], h, 0.55 + h * 0.16, () => {
        done = true;
      });
      yield () => done;
      g.view.sound('boing2', { at: c.p });
    }
    let done = false;
    c.jump([1.5, 0, M.z + 1.6], 5.2, 1.5, () => {
      done = true;
    });
    yield () => done;
    c.sit('sit');
    c.look = 'you';
    S.out = true;
    g.view.sound('mrrp');
  },
  smash(g) {
    const S = this.s;
    if (S.broke) return;
    S.broke = true;
    S.glass.solid(false);
    for (const f of [S.glass, S.frame]) if (f.word === 'FRAGILE') g.back(f.take());
    g.view.sound('glass');
    g.view.shake(0.45);
    g.remark('f_glass');
    if (S.cat.pose === 'sleep') {
      S.cat.pose = 'loaf';
      S.cat.look = 'you';
    }
  },
  *hugs(g) {
    const S = this.s,
      { you } = g,
      c = S.cat;
    S.hugging = true;
    g.view.tipDone('claw');
    if (g.man) {
      g.man.on = false;
      g.man.wait = 99;
    }
    if (you.held) you.letGo();
    you.drop();
    g.frozenYou = true;
    c.look = 'you';
    if (c.pose === 'sleep') c.pose = 'loaf';
    g.view.gaze(add(c.p, V(0, 0.2, 0)), 1.4);
    g.view.sound('mrrp');
    yield 1.5;
    c.pose = 'sit';
    yield 0.7;
    if (you.word) {
      if (you.word === 'TRAVEL SIZE') {
        g.say('f_giant', { now: true });
        yield 2.4;
      }
      const w = you.take();
      g.give(w);
      g.view.selfWord(null);
      g.view.sound('lick');
      yield 0.8;
    }
    c.held = true;
    c.pose = 'held';
    c.happy = true;
    g.view.sound('purr');
    g.setGoal('Take Biscuit home.');
    yield 3.2;
    yield g.say('f_him');
    yield 1.6;
    g.view.sound('lightsout');
    S.darkTo = 1;
    c.happy = false;
    yield 0.9;
    g.view.sound('purrstop');
    yield g.say('m_box');
    c.held = false;
    c.pose = 'tube';
    g.view.sound('thoomp');
    g.view.shake(0.35);
    if (!S.broke && Math.max(Math.abs(you.p.x - M.x), Math.abs(you.p.z - M.z)) < HALF) this.smash(g);
    let gone = false;
    const up = [
      [c.p.x, c.p.y + 0.4, c.p.z],
      [(c.p.x + M.x) / 2, Math.max(4.7, c.p.y + 1), (c.p.z + M.z) / 2],
      [M.x, 4.95, M.z],
    ];
    c.suck([...up, ...S.pipe], () => {
      gone = true;
    });
    yield () => gone;
    c.shown = false;
    g.frozenYou = false;
    S.hug = true;
    S.hugging = false;
    g.setGoal('Follow him down the RETURNS chute.');
    g.safe('toyshug', V(-1.2, 0, -5.2), -PI / 2);
    g.view.save('toyshug');
    yield 0.6;
    yield g.say('f_angry');
    if (g.man) {
      g.man.on = true;
      g.man.wait = 0;
    }
    yield g.say('f_chute');
  },
  slide(g) {
    const S = this.s;
    if (S.sliding) return;
    S.sliding = true;
    g.frozenYou = true;
    g.view.sound('slide');
    g.view.next('warehouse');
  },
  heard(g, what, t, w) {
    const S = this.s;
    if (what === 'landed' && S.boxed && S.tape > 0 && --S.tape === 0) this.burst(g, 'FRAGILE', 'box');
    if (what === 'self' && S.boxed) this.burst(g, w, 'you');
    if (what === 'not' && S.boxed) g.view.tipDone('self');
    if (what === 'wake' && t === 'shelved') g.say(['m_shelf1', 'm_shelf2', 'm_shelf3', 'm_shelf4'][Math.min(3, (S.sh = (S.sh || 0) + 1) - 1)]);
    if (what === 'manpeel') g.remark('m_wrong');
    if (what === 'self' && S.free && w === 'THIS WAY UP') g.remark('f_ceiling');
  },
  tick(g, dt) {
    const S = this.s,
      { you, sim } = g,
      c = S.cat;
    if (!c.held) c.tick(dt);
    S.dark += clamp(S.darkTo - S.dark, -dt * 1.4, dt * 9);
    g.cone = undefined;
    you.refuses = S.boxed ? () => null : undefined;
    if (!S.boxed) delete you.refuses;
    const B = S.box;
    S.boxF.move(B.p);
    S.winF.move(add(B.p, V(0.5, 0, 0)));
    if (S.lidOff) {
      S.lid = Math.min(1.6, S.lid + dt * 1.4);
    }
    S.lidF.move(add(B.p, V(-S.lid * 0.35, 2.1 + Math.sin(Math.min(1, S.lid) * PI) * 0.7 - S.lid * 0.1, 0)));
    // the castle hangs over its place until somebody takes it, or its word
    const cs = S.castle;
    if (cs && (cs.gone || cs.held || cs.word !== 'SELF-RAISING')) S.castle = null;
    else if (cs) {
      const p = cs.pos,
        h = cs.home;
      cs.body.setLinvel(V((h.x - p.x) * 3, (2.86 + Math.sin(g.time * 1.3) * 0.05 - p.y) * 4, (h.z - p.z) * 3), true);
    }
    // the flap swings when something goes through it
    const near = (p, r) => (Math.abs(p.x - (M.x - HALF)) < 0.55 && Math.abs(p.z - M.z) < 0.4 && p.y < 0.6 ? r : 0);
    S.swing += (Math.max(near(you.p, you.k < 1 ? 1.1 : 0.12), ...sim.things.map(t => near(t.pos, 0.8))) - S.swing) * Math.min(1, dt * 8);
    S.crane += dt;
    // is the glass going to survive this?
    if (!S.broke)
      for (const t of sim.things) {
        const p = t.pos,
          dx = p.x - M.x,
          dz = p.z - M.z,
          h = Math.max(t.half.x, t.half.z),
          out = Math.max(Math.abs(dx), Math.abs(dz));
        if (p.y < 0.7 || p.y > 4.2 || out > HALF + h + 0.5) continue;
        const v = t.body.linvel(),
          hit = len(sub(v, t.last));
        if (Math.abs(out - HALF) < h + 0.16 && hit > 1.3 && (S.weak || t.mass * hit > 170)) {
          this.smash(g);
          break;
        }
        if (out < HALF && t.mass >= 60 && p.y < 1.6) {
          this.smash(g);
          break;
        }
      }
    if (!S.broke && S.weak) {
      const dx = Math.abs(you.p.x - M.x),
        dz = Math.abs(you.p.z - M.z),
        o_ = Math.max(dx, dz),
        sp = Math.hypot(you.v.x, you.v.z);
      if (Math.abs(o_ - HALF) < 0.42 * you.k + 0.05 && Math.min(dx, dz) < HALF && you.p.y < 3.6 && (sp > 2.2 || you.v.y * you.up > 2)) this.smash(g);
    }
    if (!S.broke && you.k > 1.5) {
      const o_ = Math.max(Math.abs(you.p.x - M.x), Math.abs(you.p.z - M.z));
      if (o_ < HALF + 0.3 * you.k + 0.4 && Math.hypot(you.v.x, you.v.z) > 2.6) this.smash(g);
    }
    // Biscuit, at last
    if (!S.hug && !S.hugging && S.free && !g.busy && !c.air) {
      const d = len(sub(add(c.p, V(0, 0.15, 0)), you.middle())),
        in_ = Math.max(Math.abs(you.p.x - M.x), Math.abs(you.p.z - M.z)) < HALF - 0.05 && you.p.y < 3;
      if ((in_ && d < (you.k < 1 ? 1.25 : 1.75)) || (S.out && d < 1.7) || (S.broke && d < 1.75 * Math.max(1, you.k * 1.05))) g.run(this.hugs(g));
    }
    if (c.held) {
      const s = Math.sin(you.yaw),
        k = Math.cos(you.yaw),
        e = you.eye;
      c.p = V(e.x - s * 0.47 + k * 0.04, e.y - 0.63, e.z - k * 0.47 - s * 0.04);
      c.yaw = you.yaw + 0.4;
      you.pitch += (-0.27 - you.pitch) * Math.min(1, dt * 3);
    }
  },
};
