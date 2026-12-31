// Chapter four: the warehouse. It is dark, he is in it, and the boxes may contain cat. Then the office above.
import { Fixture, HIT, add, clamp, len, rot, sub, unit, qy } from '../sim.js';
import { Manager, Floor } from '../manager.js';
import { Cat } from '../cat.js';
import { stock } from './common.js';

const V = (x = 0, y = 0, z = 0) => ({ x, y, z });
const PI = Math.PI,
  TOP = 4.8,
  LIFT = V(3.7, 0, -9.1),
  HINGE = V(7.35, TOP, -11.1);
/** where the ceiling lamps still work: x, z, how far they reach */
const POOLS = [
  [-10.6, 8.6, 3.2],
  [0.4, 4.0, 3.0],
  [-11.6, -3.6, 2.8],
  [3.7, -5.4, 3.0],
  [12.6, 7.4, 2.7],
];
// the boxes on the platform: x, z, how high up, turn
const BOXES = [
  [6.4, -5.6, 0, 0.1],
  [7.1, -5.5, 0, -0.2],
  [6.7, -5.55, 0.46, 0.3],
  [12.9, -5.2, 0, 0.2],
  [12.2, -5.1, 0, -0.1],
  [12.9, -5.9, 0, 0.1],
  [12.6, -5.3, 0.46, 0.4],
  [13.2, -7.4, 0, 1.5],
  [13.2, -8.1, 0, 1.7],
  [13.2, -7.8, 0.46, 1.4],
  [12.9, -9.9, 0, 0.5],
  [12.1, -10.2, 0, 0.1],
  [11.3, -10.3, 0, -0.1],
  [11.7, -10.2, 0.46, 0.2],
  [10.6, -10.35, 0, 0.05],
  [5.7, -6.5, 0, 1.4],
  [9.9, -8.8, 0, 0.8],
  [8.9, -6.0, 0, 0.3],
  [10.8, -6.6, 0, -0.5],
  [7.4, -9.4, 0, 0.6],
  [6.0, -10.3, 0, 0.2],
  [6.7, -10.4, 0, -0.1],
  [6.3, -10.35, 0.46, 0.15],
  [11.6, -8.6, 0, 1.0],
  [9.4, -10.4, 0, 0.0],
  [5.6, -7.3, 0, 1.6],
  [13.3, -9.0, 0, 1.55],
  [13.2, -6.6, 0, 1.4],
  [13.25, -6.2, 0.46, 1.6],
];

export default {
  name: 'warehouse',
  rooms: ['ware'],
  start: { p: V(-10.2, 0.14, 8.0), yaw: -0.5 },
  setup(g, o, data) {
    g.hasGun = true;
    const { sim } = g,
      S = (this.s = {
        lift: 0,
        liftTo: 0,
        liftT: 0,
        liftWait: 0,
        may: true,
        opened: 0,
        herd: [],
        strays: [],
        pop: 0,
        office: 0,
        officeTo: 0,
        exit: 0,
        exitTo: 0,
        out: false,
        found: false,
      }),
      { T } = stock(g),
      K = data.ware.marks;
    g.hasFish = true;
    g.setGoal('Find where returned things go.');
    g.cat = S.cat = new Cat(V(9.9, TOP, -8.8), 0.8, 'sit');
    S.cat.shown = false;
    // ---- words
    for (const [x, y, z, a] of [
      [-7.7, 0, 8.4, -0.3],
      [1.0, 0, 4.0, 0.4],
      [-3.2, 1.605, -1.75, 0],
    ])
      T('bulb', x, y, z, a).put('LIGHT', { p: V(0, 0.0, 0.1015), n: V(0, 0, 1) });
    // this one stands on the underside of the platform. it says so
    const up = T('boxM', 6.3, 4.095, -6.2, { x: 0, y: 0, z: 1, w: 0 });
    up.put('THIS WAY UP', { p: V(0, 0.02, -0.2115), n: V(0, 0, -1) });
    T('castle', -3.8, 0, 3.9, 0.2).put('SELF-RAISING', { p: V(0, 0.02, 0.1315), n: V(0, 0, 1) });
    T('game', 3.0, 0, 8.6, 0.6).put('FAMILY SIZE', { p: V(0, -0.145, 0.0465), n: V(0, 0, 1) });
    T('jack', 11.0, 0, 2.4, -0.4).put('SPRING', { p: V(0, 0.01, 0.1365), n: V(0, 0, 1) });
    T('tinB', -11.8, 0, -8.2, 0.6).put('HEAVY', { p: V(0, 0, 0.301), n: V(0, 0, 1) });
    // ---- things
    for (const [k, x, y, z, a] of [
      ['boxL', -6.4, 0, 8.6, 0.2],
      ['boxM', -5.6, 0, 8.9, -0.3],
      ['boxM', 5.8, 0, 5.9, 0.4],
      ['boxL', 8.2, 0, 1.0, 0.7],
      ['boxL', 11.6, 0, 0.3, -0.2],
      ['boxM', 11.4, 0.62, 0.3, 0.1],
      ['trolley', -1.4, 0, 8.8, 1.2],
      ['trolley', 2.2, 0, -5.0, 2.4],
      ['pallet', 6.4, 0, -0.6, 0.2],
      ['pallet', -11.4, 0, 3.8, 1.2],
      ['plank', -11.9, 0, 5.8, 1.5],
      ['stool', -8.0, 0, -7.4, 0],
      ['crate', -7.2, 0, -7.6, 0.4],
      ['bucket', 0.6, 0, -8.6, 0.6],
      ['wet', -0.2, 0, -8.2, -0.4],
      ['boxL', 6.6, 3.105, -2.0, 0.1],
      ['boxM', 0.4, 4.605, -2.0, 0.8],
      ['boxS', 9.7, 1.1, -2.4, 0.3],
      ['tinA', -2.2, 0, -8.8, 0],
      ['boxL', -12.6, 1.24, -6.3, 0.4],
    ])
      T(k, x, y, z, a);
    // ---- the boxes that may
    S.boxes = [];
    const box = (x, y, z, a) => {
      const t = T('catbox', x, y, z, a);
      t.verb = 'E: open';
      t.use = () => {
        this.open(g, t);
        return true;
      };
      S.boxes.push(t);
      return t;
    };
    for (const [x, z, h, a] of BOXES) box(x, TOP + h + 0.002, z, a);
    box(-9.0, 0, 8.9, 0.4);
    box(9.6, 0, 6.2, 0.7);
    box(-0.4, 0, -4.4, -0.3);
    // ---- the sign over them
    S.sign = new Fixture(sim, 'sign', {
      p: V(...K.may),
      boxes: [[0, 0, -0.03, 0.62, 0.32, 0.03]],
      no: 'That doesn’t make a sentence.',
      takes: {
        MAY: (f, on) => {
          if (!on && S.may) {
            S.may = false;
            g.run(this.cats(g));
          }
        },
        NOT: (f, on) => {
          if (on) g.remark('f_notsign');
        },
      },
    });
    S.sign.tag2 = { h: 0.6, bend: 0 };
    S.sign.put('MAY', { p: V(0, 0, 0.004), n: V(0, 0, 1) });
    // ---- the lift
    S.liftF = new Fixture(sim, 'liftplate', {
      p: LIFT,
      boxes: [
        [0, -0.4, 0, 1.15, 0.4, 1.15],
        [0, 0.55, -1.05, 1.05, 0.55, 0.03],
      ],
      no: 'It’s a lift. It goes up and it goes down, and that’s all it wants to discuss.',
      takes: {
        'OUT OF ORDER': (f, on) => {
          if (!on) {
            g.view.sound('power');
            S.liftT = 0;
          }
        },
        'SELF-RAISING': () => {},
        FROZEN: () => {},
        HEAVY: () => {},
      },
      use: () => {
        if (S.liftF.word === 'OUT OF ORDER') {
          g.view.click('OUT OF ORDER. It says so.');
          return true;
        }
        if (S.liftF.word) return true;
        S.liftTo = S.liftTo ? 0 : 1;
        g.view.sound('clunk');
        return true;
      },
      verb: 'E: up or down',
    });
    S.liftF.tag2 = { h: 0.32, bend: 0 };
    S.liftF.put('OUT OF ORDER', { p: V(0, 0.8, -1.018), n: V(0, 0, 1) });
    // ---- the office
    S.door = new Fixture(sim, 'officedoor', {
      p: V(HINGE.x + 0.65, TOP, HINGE.z),
      boxes: [[0, 1.12, 0, 0.65, 1.12, 0.03]],
      no: 'The door has standards.',
      takes: {
        STAFF: (f, on) => {
          if (on) S.officeTo = 1;
        },
      },
      use: () => {
        g.view.click(S.found ? '' : 'Locked. Not without Biscuit.');
        return true;
      },
    });
    S.card = new Fixture(sim, 'card', {
      p: V(...K.badge),
      boxes: [[0, 0, 0, 0.31, 0.16, 0.01]],
      no: 'It’s a card. They meant it, probably.',
      takes: { RETIRED: () => {} },
    });
    S.card.tag2 = { h: 0.1, bend: 0 };
    S.card.put('RETIRED', { p: V(0.02, -0.225, 0.012), n: V(0, 0, 1) });
    const look = (name, p, h, fn) =>
      new Fixture(sim, name, {
        p: V(...p),
        boxes: [[0, 0, 0, ...h]],
        no: 'Leave that as it is.',
        verb: 'E: look',
        use: () => {
          fn();
          return true;
        },
      });
    S.book = look('ledger', K.desk, [0.4, 0.03, 0.27], () => this.read(g));
    S.photo = look('photo', K.photo, [0.65, 0.43, 0.03], () => g.say('f_photo', { once: true }));
    S.cake = look('cake', K.cake, [0.27, 0.1, 0.27], () => g.say('f_cake', { once: true }));
    S.exitF = new Fixture(sim, 'liftdoor', {
      p: V(12.56, TOP, -14.6),
      q: qy(-PI / 2),
      boxes: [[0, 1.12, 0, 0.65, 1.12, 0.02]],
      no: 'It’s only a lift door.',
      use: () => {
        if (!S.exitTo) {
          g.remark('f_wait');
          g.view.click('The lift is on its way. Slowly.');
        }
        return true;
      },
    });
    // ---- him
    const f = new Floor(sim.still, V(-14, 0, -11), V(14, 0, 11));
    g.man = new Manager(g, f, V(6.0, 0, 4.4), -2, { speed: 2.95, lit: m => this.lit(g, m.p) });
    g.view.man(g.man);
    g.man.on = false;
    // ---- moments
    g.area(V(5, TOP - 0.3, -11), V(14, 8.5, -4.2), () => {
      g.safe('platform', V(6.4, TOP, -8.6), -PI / 2);
      g.view.save('ware2');
      if (!S.found) {
        g.setGoal('Find Biscuit in the boxes.');
        g.run(this.look(g));
      }
    });
    g.area(V(6.4, TOP - 0.2, -16.2), V(12.6, 7, -11.6), () => {
      S.inside = true;
      g.safe('office', V(8.0, TOP, -12.4), 0);
      g.view.save('ware3');
      g.run(this.office(g));
    });
    g.area(
      V(11.7, TOP - 0.2, -15.3),
      V(12.7, 7, -13.9),
      () => {
        if (S.exit > 0.7) g.view.next('till');
      },
      true,
    );
    g.area(V(2.2, -1, -10.6), V(5.2, 3, -6.6), () => {
      if (S.liftF.word === 'OUT OF ORDER') g.remark('f_up1');
    });
    g.safe('ware', this.start.p, this.start.yaw);
    g.view.save('warehouse');
    g.canSelf = true;
    if (o.at === 'ware2' || o.at === 'ware3') {
      S.started = true;
      g.man.on = true;
      S.liftF.take();
      if (!g.words.includes('OUT OF ORDER')) g.words.push('OUT OF ORDER');
      S.lift = S.liftTo = 1;
      g.you.place(V(6.4, TOP, -8.6), -PI / 2);
      if (o.at === 'ware3') {
        S.may = false;
        S.found = true;
        S.sign.word = null;
        g.view.peeled(S.sign);
        for (const t of [...S.boxes]) this.unbox(g, t, true);
        S.officeTo = 1;
        S.office = 1;
        g.man.on = false;
        S.cat.shown = true;
        S.cat.p = V(8.6, TOP, -12.8);
        S.cat.follow(g.you);
        g.you.place(V(8.0, TOP, -10.2), 0);
        g.setGoal('Go through the office.');
      }
    } else g.run(this.arrive(g));
  },
  /** is there enough light at this place to see a cardboard man by? */
  lit(g, p) {
    const { sim, you } = g,
      at = V(p.x, 1.2, p.z);
    for (const [x, z, r] of POOLS) if (Math.hypot(p.x - x, p.z - z) < r) return true;
    if (g.man?.word === 'LIGHT') return true;
    const near = (q, r, me) => {
      const v = sub(q, at),
        d = len(v);
      return d < r && !sim.ray(at, unit(v), Math.max(0.05, d - 0.35), [me, g.man, you, you.held], HIT.wall);
    };
    for (const t of sim.things) if (t.word === 'LIGHT' && near(t.pos, 7, t)) return true;
    return you.word === 'LIGHT' && near(you.middle(), 7.5, you);
  },
  *arrive(g) {
    const S = this.s,
      { you } = g;
    g.view.shake(0.25);
    g.view.sound('land', { k: 0.8 });
    yield 1.0;
    yield g.say('f_lamp');
    yield g.say('f_dark1');
    yield g.say('f_dark2');
    S.started = true;
    g.man.on = true;
    yield 0.5;
    g.say('m_dark');
    const has = () => g.words.includes('LIGHT') || g.used.LIGHT;
    const t0 = g.time;
    yield () => has() || g.time - t0 > 9;
    if (!has()) yield g.say('f_light1');
    yield () => has() || you.p.y > 3;
    if (you.p.y > 3) return;
    yield 0.6;
    yield g.say('f_light2');
    const t1 = g.time;
    yield () => g.time - t1 > 45 || you.p.y > 4;
    if (you.p.y < 4) g.remark('f_trick');
  },
  *look(g) {
    const S = this.s;
    yield 0.4;
    yield g.say('f_boxes');
    g.view.tip('box', 'E opens a box.');
    yield () => S.opened >= 3 || S.found || !S.may;
    g.view.tipDone('box');
    const t = g.time;
    yield () => S.found || !S.may || S.opened >= 9 || g.time - t > 32;
    if (S.may) {
      g.view.gaze(add(S.sign.pos, V(1.2, 0.2, 0)), 1.8);
      yield g.say('f_empty4');
    }
  },
  /** open one. if it only MAY contain a cat, then you look, and it does not */
  open(g, t) {
    const S = this.s;
    if (!S.boxes.includes(t)) return;
    const n = ++S.opened;
    this.unbox(g, t);
    if (S.may) {
      const id = ['f_empty1', 'f_empty2', 'f_empty3'][n - 1];
      if (id) g.say(id, { now: n < 3, once: true });
    }
  },
  unbox(g, t, quiet) {
    const S = this.s,
      { sim } = g;
    S.boxes = S.boxes.filter(q => q !== t);
    if (g.you.held === t) g.you.letGo();
    if (g.you.pull?.t === t) g.you.drop();
    if (t.word) g.back(t.take());
    const h = g.props.catboxo.half[1] - t.half.y,
      n = sim.thing('catboxo', add(t.pos, rot(t.rot, V(0, h, 0))), t.rot);
    n.home = t.home;
    t.gone = true;
    g.view.lost(Object.assign(t, { home: null }));
    sim.drop(t);
    g.view.add(n);
    if (!quiet) {
      g.view.sound('flap', { at: n.pos });
    }
    if (!S.may) this.fill(g, n);
    else (S.empties ||= []).push(n);
    return n;
  },
  /** something looks out */
  fill(g, n) {
    const S = this.s,
      i = S.herd.length,
      R = () => g.sim.rand();
    S.herd.push({
      on: n,
      p: V(0, 0, 0),
      yaw: R() * 6.3,
      pose: ['sit', 'loaf', 'sit', 'sleep', 'sit'][i % 5],
      coat: 1 + ((i * 5 + (i >> 2)) % 6),
      t: 0,
      k: 0.86 + R() * 0.2,
    });
    g.view.sound('meow', { at: n.pos, k: 0.7 + R() * 0.7, soft: true });
  },
  *cats(g) {
    const S = this.s,
      { sim, you } = g;
    S.boxes = S.boxes.filter(t => !t.gone);
    S.empties = (S.empties || []).filter(t => !t.gone);
    g.view.sound('rumble');
    g.view.shake(0.5);
    g.man.on = false;
    for (const t of S.boxes) t.body.applyImpulse(V(0, t.mass * 1.2, 0), true);
    yield 0.9;
    const mine = S.boxes.reduce((a, t) => (!a || (len(sub(t.pos, you.p)) > len(sub(a.pos, you.p)) && t.pos.y > 4) ? t : a), null);
    for (const n of S.empties || []) {
      this.fill(g, n);
      yield 0.05;
    }
    const rest = S.boxes.filter(t => t !== mine);
    for (const t of rest) {
      this.unbox(g, t);
      yield 0.12 + sim.rand() * 0.16;
    }
    // a few that have already got out
    for (const [x, z, a, c] of [
      [9.4, -10.3, 0.2, 2],
      [7.6, -9.8, 1.2, 1],
      [10.9, -7.6, -0.9, 4],
    ]) {
      const q = new Cat(V(x, TOP, z), a, 'sit');
      q.coat = c;
      q.shown = true;
      S.strays.push(q);
    }
    for (const [i, h] of [
      [
        0,
        [
          [8.8, TOP, -7.9],
          [7.0, TOP, -7.0],
        ],
      ],
      [
        2,
        [
          [9.3, TOP, -5.0],
          [11.4, TOP, -4.8],
        ],
      ],
    ])
      S.strays[i].go(h, 0.8, () => {});
    yield 0.4;
    yield g.say('f_done', { now: true });
    yield g.say('f_cats1');
    yield g.say('f_cats2');
    const p = mine ? mine.pos : V(12.9, TOP + 0.2, -9.9);
    const c = S.cat;
    if (mine) {
      const n = this.unbox(g, mine);
      S.herd.pop();
      c.p = V(n.pos.x, n.pos.y - 0.2, n.pos.z);
    } else c.p = V(p.x, TOP, p.z);
    c.shown = true;
    c.look = 'you';
    c.yaw = Math.atan2(you.p.x - c.p.x, you.p.z - c.p.z);
    c.pose = 'sit';
    g.view.sound('meow', { at: c.p, k: 1 });
    g.view.gaze(add(c.p, V(0, 0.3, 0)), 1.8);
    yield 1.2;
    yield g.say('f_cats3');
    let d = false;
    const to = unit(V(you.p.x - c.p.x, 0, you.p.z - c.p.z));
    c.jump([c.p.x + to.x * 0.9, TOP, c.p.z + to.z * 0.9], 0.55, 0.55, () => {
      d = true;
    });
    yield () => d;
    c.go([[you.p.x - to.x * 0.7, TOP, you.p.z - to.z * 0.7]], 1.5);
    yield () => c.pose !== 'walk' || len(sub(c.p, you.p)) < 0.9;
    g.view.sound('purr');
    yield g.say('f_cats4');
    S.found = true;
    c.follow(you);
    g.setGoal('Take Biscuit home.');
    yield g.say('m_over');
    g.view.sound('purrstop');
    S.officeTo = 1;
    g.view.sound('dooropen', { at: HINGE });
    g.setGoal('Go through the office.');
  },
  *office(g) {
    const S = this.s;
    yield 0.7;
    yield g.say('f_office');
    const t = g.time;
    yield () => S.read || len(sub(g.you.eye, S.book.pos)) < 1.9 || g.time - t > 40;
    this.read(g);
    yield () => S.done;
    for (;;) {
      if (S.exitTo && S.saidPhoto && S.saidCake) return;
      if (!S.saidPhoto && len(sub(g.you.eye, S.photo.pos)) < 1.7) {
        S.saidPhoto = true;
        g.say('f_photo', { once: true });
      }
      if (!S.saidCake && len(sub(g.you.eye, S.cake.pos)) < 1.5) {
        S.saidCake = true;
        g.say('f_cake', { once: true });
      }
      yield 0.3;
    }
  },
  read(g) {
    const S = this.s;
    if (S.read) return;
    S.read = true;
    g.run(
      (function* () {
        g.view.gaze(S.book.pos, 1.6);
        yield g.say('f_book1');
        yield g.say('f_book2');
        S.done = true;
        yield 0.8;
        g.view.sound('dingdong');
        S.exitTo = 1;
        g.setGoal('Take the lift down to the tills.');
        yield g.say('f_lift');
      })(),
    );
  },
  heard(g, what, t, w) {
    const S = this.s;
    if (what === 'peel') {
      if (w === 'RETIRED') g.remark('f_badge');
      if (w === 'THIS WAY UP') g.remark('f_up2');
    }
    if (what === 'self' && w === 'THIS WAY UP') g.say('f_ceiling', { once: true });
    if (what === 'wake' && t === 'shelved') g.say(['m_shelf1', 'm_shelf2', 'm_shelf3', 'm_shelf4'][Math.min(3, (S.sh = (S.sh || 0) + 1) - 1)]);
    if (what === 'manpeel') g.remark('m_wrong');
  },
  tick(g, dt) {
    const S = this.s,
      { you, sim } = g,
      c = S.cat;
    c.tick(dt);
    for (const q of S.strays) q.tick(dt);
    for (const h of S.herd) h.t += dt;
    // the lift
    const L = S.liftF,
      w = L.word,
      on = Math.abs(you.p.x - LIFT.x) < 1.1 && Math.abs(you.p.z - LIFT.z) < 1.1 && Math.abs(you.p.y - S.lift * TOP) < 0.4;
    if (!w) {
      if (on && !S.liftOn) S.liftT = 0;
      S.liftOn = on;
      if (on) {
        S.liftT += dt;
        if (S.liftT > 0.7 && !S.liftMoved) {
          S.liftMoved = true;
          S.liftTo = S.lift < 0.5 ? 1 : 0;
          g.view.sound('clunk');
        }
        S.liftWait = 0;
      } else {
        S.liftMoved = false;
        S.liftWait += dt;
        if (S.liftWait > 6 && you.p.y < 2.5 && S.liftTo === 1) S.liftTo = 0;
      }
    }
    const to = w === 'OUT OF ORDER' || w === 'FROZEN' ? S.lift : w === 'SELF-RAISING' ? 1.6 : w === 'HEAVY' ? 0 : S.liftTo;
    const was = S.lift;
    S.lift += clamp(to - S.lift, -dt * 0.3, dt * (w === 'SELF-RAISING' ? 0.18 : 0.3));
    if (Math.abs(was - S.lift) > 1e-5) {
      if (!S.hum) {
        S.hum = true;
        g.view.sound('lifthum');
      }
    } else if (S.hum) {
      S.hum = false;
      g.view.sound('liftstop');
    }
    L.move(V(LIFT.x, 0.012 + S.lift * (TOP - 0.012), LIFT.z));
    // the two doors
    S.office += clamp(S.officeTo - S.office, -dt, dt * 1.1);
    const a = S.office * S.office * (3 - 2 * S.office) * 1.75;
    S.door.move(V(HINGE.x + Math.cos(a) * 0.65, TOP, HINGE.z - Math.sin(a) * 0.65));
    S.door.body.setNextKinematicRotation(qy(a));
    S.exit += clamp(S.exitTo - S.exit, -dt, dt * 0.9);
    S.exitF.move(V(12.56, TOP, -14.6 - S.exit * 1.28));
    if (S.exit > 0.5) S.exitF.solid(false);
  },
};
