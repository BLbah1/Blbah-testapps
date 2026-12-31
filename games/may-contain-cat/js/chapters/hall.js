// Chapter one: the car park, the entrance, the big hall.
import { Fixture, add, clamp, len, sub, qy } from '../sim.js';
import { Manager, Floor } from '../manager.js';
import { Cat } from '../cat.js';

const V = (x = 0, y = 0, z = 0) => ({ x, y, z });
const PI = Math.PI;
export const rooms = ['park', 'hall'];
export const start = { p: V(5.5, 0, 41.5), yaw: 0.17 };

export default {
  name: 'hall',
  rooms,
  start,
  setup(g, o = {}, data) {
    const { sim } = g,
      S = (this.s = { pipe: data.hall.marks.pipe, door: 0, doorTo: 0, shut: 0, shutV: 0, cold: 0, load: 0, needle: 0, tube: 0, lob: false });
    g.setGoal('Get Biscuit.');
    // ---- the front doors
    const dz = 21.55;
    const leaf = q =>
      new Fixture(sim, 'door' + (q < 0 ? 'L' : 'R'), {
        p: V(q * 0.74, 1.24, dz),
        boxes: [[0, 0, 0, 0.74, 1.24, 0.03]],
        takes: {
          CLOSED: () => {
            S.doorTo = 0;
            g.view.sound('doorshut');
          },
        },
        no: 'It only knows OPEN and CLOSED.',
      });
    S.L = leaf(-1);
    S.R = leaf(1);
    S.L.put('CLOSED', { p: V(0.1, 0.36, 0.05), n: V(0, 0, 1) });
    // ---- the shutter
    S.shutter = new Fixture(sim, 'shutter', {
      p: V(0, 1.35, 13.13),
      boxes: [[0, 0, 0, 1.65, 1.35, 0.05]],
      no: 'The shutter shrugs it off.',
      takes: {
        'SELF-RAISING': (f, on) => {
          if (on) g.view.sound('shutter');
        },
        FROZEN: () => {},
      },
    });
    // ---- the gun on the desk
    S.gunF = new Fixture(sim, 'deskgun', {
      p: V(-3.98, 1.17, 16.75),
      boxes: [[0, 0, 0, 0.24, 0.12, 0.2]],
      no: 'It’s the label gun. It does the labelling.',
      verb: 'E: take it',
      use: () => this.takeGun(g),
    });
    // ---- the ride
    S.ride = new Fixture(sim, 'ride', {
      p: V(4.4, 0.34, 19.6),
      q: qy(-PI / 2 - 0.3),
      boxes: [[0, 0.42, 0, 0.3, 0.42, 0.55]],
      no: 'It’s a rocket. Leave it some dignity.',
      takes: {
        'OUT OF ORDER': () => {
          S.riding = false;
        },
      },
      use: () => {
        if (S.ride.word) {
          g.view.click('OUT OF ORDER. It says so.');
          return true;
        }
        g.view.sound('ride');
        return true;
      },
    });
    S.ride.put('OUT OF ORDER', { p: V(-0.31, 0.45, 0.05), n: V(-1, 0, 0) });
    // ---- the cold store door and its scale
    S.colds = new Fixture(sim, 'colddoor', {
      p: V(-13.2, 1.25, -12.87),
      boxes: [[0, 0, 0, 1.25, 1.25, 0.06]],
      no: 'It’s a door for deliveries. It isn’t interested.',
      takes: {
        'SELF-RAISING': (f, on) => {
          if (on) g.remark('m_lifted');
        },
        FROZEN: () => {},
      },
    });
    // ---- things lying about
    const T = (k, x, y, z, a = 0, opt) => {
      const t = sim.thing(k, V(x, y + g.props[k].half[1], z), a, opt);
      t.home = V(x, y + g.props[k].half[1] + 0.05, z);
      g.view.add(t);
      return t;
    };
    const P = (id, x, y, z, a, word, at, more = {}) => {
      const p = g.packs.list[id],
        [w, h, d] = g.packs.size(p),
        round = p.kind !== 'box';
      const t = sim.thing('packet', V(x, y, z), a, {
        spec: {
          col: [round ? ['c', 0, 0, 0, h / 2, w / 2] : ['b', 0, 0, 0, w / 2, h / 2, d / 2]],
          mass: more.mass || 0.8,
          half: [w / 2, h / 2, d / 2],
          snd: round ? 'plastic' : 'card',
          pack: id,
        },
      });
      t.home = V(x, y, z);
      if (word) t.put(word, at || { p: V(0, -h * 0.12, d / 2), n: V(0, 0, 1) });
      Object.assign(t, more.set || {});
      g.view.add(t);
      return t;
    };
    for (const [x, z] of [
      [4.9, 14.75],
      [4.9, 15.5],
      [4.9, 16.25],
    ])
      T('trolley', x, 0, z, PI / 2);
    T('basket', 1.5, 0.2, 14.75, 0.3);
    T('basket', 1.85, 0.2, 15.2, -0.4);
    T('stool', -2.6, 0, 18.7);
    T('wet', 2.4, 0, 18.4, 0.5);
    S.flour = T('flour', 1.7, 2.66, 16.0, 0.4);
    S.flour.put('SELF-RAISING', { p: V(0, 0.105, 0.077), n: V(0, 0, 1) });
    T('flour', 1.45, 0.2, 14.95, 0.2);
    T('flour', 2.0, 0.2, 14.8, -0.3);
    T('flour', 1.95, 0.2, 15.25, 0.1);
    // words in the hall
    S.flour2 = T('flour', -10.4, 4.3, 10.2, 1.2);
    S.flour2.put('SELF-RAISING', { p: V(0, 0.105, 0.077), n: V(0, 0, 1) });
    P('cereal1', 9.95, 0.42, 3.9, 0.35, 'FAMILY SIZE');
    const tt = T('trolley', 2.75, 0.5, 6.7, 0.9);
    tt.put('TRAVEL SIZE', { p: V(0, 0.45, 0.545), n: V(0, 0, 1) });
    T('crate', 2.75, 0, 6.7, 0.5);
    P('water', -9.95, 0.6, 1.2, 0, 'SPRING', { p: V(0, -0.045, 0.05), n: V(0, 0, 1) }, { set: { jolly: true } });
    const hb = T('ball', 6.05, -0.06, 7.0);
    hb.put('HEAVY', { p: V(0, 0.1, 0.22), n: V(0, 0.4, 0.92) });
    hb.home = V(6.05, 0.2, 7.0);
    T('eggs', -13.4, 0, -4, 1).put('FREE-RANGE', { p: V(0, 0.045, 0.075), n: V(0, 0, 1) });
    // toys for your hands
    for (const [k, x, y, z, a] of [
      ['trolley', -4.9, 0, 3.4, 2.2],
      ['trolley', 5.3, 0, -8.6, 0.4],
      ['trolley', -12.0, 0, 8.0, 1.1],
      ['tinA', 5.0, 0, 4.6, 0],
      ['tinB', 5.55, 0, 4.2, 1],
      ['tinC', 5.2, 0.38, 4.45, 2],
      ['tinD', -5.0, 0, 0.6, 0],
      ['tinA', -4.9, 0, -4.9, 0],
      ['tinB', 3.75, 1.9, 1.8, 0],
      ['tinC', -3.75, 1.9, -3.6, 0],
      ['tinD', 2.85, 3.8, -3.2, 0],
      ['tinA', -2.85, 3.8, 0.9, 0],
      ['tinC', 1.95, 5.7, 0.6, 0],
      ['boxM', 13.3, 0, 7.6, 0.4],
      ['boxL', 13.6, 0, -9.6, 0.2],
      ['boxM', 13.5, 0.62, -9.6, 0.5],
      ['boxS', -6.6, 0, -10.8, 0.7],
      ['boxL', -15.6, 0, 8.7, 0.1],
      ['crate', 6.4, 0, -10.9, 0.3],
      ['crate', 6.4, 0.3, -10.9, 0.5],
      ['plank', 13.5, 0, 0.0, 1.45],
      ['stool', 7.0, 0, 9.7, 0],
      ['bucket', -7.0, 0, 10.4, 0.8],
      ['wet', -6.3, 0, 9.6, -0.4],
      ['ball', 13.4, 0, 4.4, 0],
      ['basket', 3.4, 0, 9.0, 0.6],
    ])
      T(k, x, y, z, a);
    // ---- Biscuit
    g.cat = S.cat = new Cat(V(2.6, 0, 37), PI);
    g.safe('park', start.p, start.yaw);
    // ---- moments
    g.area(V(-3, -1, 24), V(3, 3, 26.5), () => {
      if (S.L.word) g.view.tip('peel', 'The door is shut because it says so. Right click to peel the sign off.');
    });
    g.area(V(-5.9, -1, 13.4), V(5.9, 3, 20.6), () => {
      g.run(this.lobby(g));
    });
    g.area(V(-16.8, -1, -12.8), V(16.8, 3, 12.4), () => {
      g.run(this.hall(g));
    });
    g.area(
      V(-15.2, -1, -12.4),
      V(-11.2, 3, -8.6),
      () => {
        if (S.met) g.run(this.atDoor(g));
        else g.remark('m_door1');
      },
      true,
    );
    g.area(V(-14.4, -1, -17), V(-12, 3, -13.7), () => g.view.next('frozen'));
    if (o.at === 'hours') this.hours(g);
    else if (o.at === 'hall' || o.at === 'met') this.skip(g, o.at);
    else if (o.at === 'lobby') {
      S.doorTo = S.door = 1;
      g.bare = true;
      S.L.take();
      if (!g.words.includes('CLOSED')) g.give('CLOSED');
      S.cat.shown = false;
      g.you.place(V(0, 0, 21.0), 0);
      g.setGoal('Find Biscuit.');
    } else g.run(this.open(g));
  },
  skip(g, at) {
    const S = this.s;
    S.L.take();
    S.doorTo = S.door = 1;
    g.hasGun = true;
    S.lob = S.gunTaken = true;
    S.gunF.solid(false);
    if (!g.words.includes('CLOSED')) g.words.unshift('CLOSED');
    S.cat.p = V(0, 7.91, -1);
    S.cat.sit('sit');
    S.cat.yaw = 0;
    g.view.words();
    g.you.place(V(0, 0, 11.4), 0);
    g.safe('hall', V(0, 0, 11.4), 0);
    if (at === 'met') {
      S.met = S.hallSeen = true;
      this.meet(g);
    }
  },
  /** after the story: the shop, the cat, every word, and nobody watching */
  hours(g) {
    const S = this.s;
    this.skip(g, 'hall');
    S.met = S.hallSeen = true;
    S.shut = 1;
    S.shutter.put('SELF-RAISING', { p: V(0, 0, 0.055), n: V(0, 0, 1) });
    S.cat.p = V(1.1, 0, 10.0);
    S.cat.follow(g.you);
    g.lose('CLOSED');
    g.pick = 0;
    g.view.words();
    g.setGoal('Do what you like. Nobody is watching.');
  },
  *open(g) {
    const S = this.s,
      z = g.you.p.z;
    g.bare = true;
    yield 1.2;
    g.say('w1');
    yield 2.4;
    g.say('w2');
    yield 1.2;
    g.view.tip('walk', 'W A S D walks. Shift runs. Space jumps.');
    S.cat.go(
      [
        [1.2, 0, 31],
        [0.4, 0.14, 25.2],
        [0.12, 0.14, 22.6],
      ],
      2.0,
      () => {
        S.cat.pose = 'sit';
        S.cat.yaw = 0.3;
      },
    );
    g.run(
      (function* () {
        yield () => g.you.p.z < z - 3;
        yield 1.5;
        g.view.tipDone('walk');
      })(),
    );
    yield () => S.cat.pose === 'sit' && g.you.p.z < 33;
    yield 0.6;
    S.cat.go(
      [
        [0.02, 0, 21.0],
        [0.4, 0, 17],
        [0.2, 0, 14.4],
      ],
      1.6,
      () => {
        S.cat.shown = false;
      },
    );
    g.view.sound('squeeze');
    yield 1.4;
    g.setGoal('Follow Biscuit into the shop.');
    g.bare = true;
    yield () => !S.L.word;
    S.doorTo = 1;
    g.view.sound('dooropen');
    g.view.tipDone('peel');
    yield 0.6;
    g.setGoal('Find Biscuit.');
  },
  *lobby(g) {
    const S = this.s;
    if (S.lob) return;
    S.lob = true;
    S.cat.shown = false;
    g.safe('lobby', V(0, 0, 19.4), 0);
    g.view.save('lobby');
    g.view.sound('dingdong');
    yield 1.6;
    yield g.say('m_hello');
    yield 0.5;
    if (!g.hasGun) g.setGoal('Find a way past the shutter.');
    yield g.say('m_feet');
    yield 0.4;
    yield g.say('m_rule');
    const t0 = g.time;
    yield () => S.gunTaken || g.time - t0 > 16;
    if (!S.gunTaken) yield g.say('m_desk');
    yield () => S.gunTaken;
    yield 0.4;
    yield g.say('m_gun');
    yield 0.3;
    g.view.tip('gun', 'Right click takes a word off. Left click sticks it on something else.');
    yield () => S.shut > 0.2 || g.time - S.gunAt > 25;
    if (S.shut < 0.2 && !g.words.includes('SELF-RAISING')) yield g.say('m_flour', { once: true });
    yield () => S.shut > 0.2 || g.time - S.gunAt > 50;
    if (S.shut < 0.2) yield g.say('m_shut1');
    yield () => S.shut > 0.9;
    g.view.tipDone('gun');
    yield g.say('m_shut2');
  },
  *hall(g) {
    const S = this.s;
    if (S.hallSeen) return;
    S.hallSeen = true;
    S.cat.shown = true;
    S.cat.p = V(0, 7.91, -1);
    S.cat.sit('sit');
    S.cat.yaw = 0;
    g.safe('hall', V(0, 0, 11.4), 0);
    g.view.save('hall');
    yield 0.8;
    g.view.sound('meow');
    g.view.gaze(V(0, 8.1, -1), 2.2);
    yield 1.6;
    g.setGoal('Get Biscuit down from Biscuit Mountain.');
    yield g.say('m_stock');
    yield g.say('m_collar');
    g.view.tip('move', 'E picks things up. Every packet and every tin. Click to throw.');
    for (const [t, id] of [
      [85, 'm_hint_mt1'],
      [180, 'm_hint_mt2'],
      [280, 'm_hint_mt3'],
    ]) {
      const t0 = g.time;
      yield () => S.met || (g.time - t0 > t - (id === 'm_hint_mt1' ? 0 : 0) && g.you.p.y < 3);
      if (S.met) return;
      g.say(id);
    }
  },
  *reach(g) {
    const S = this.s;
    S.met = true;
    g.frozenYou = true;
    S.cat.look = 'you';
    g.view.gaze(V(0, 8.05, -1), 1.6);
    g.view.sound('mrrp');
    yield 1.5;
    S.tube = 1;
    g.view.sound('thoomp');
    g.view.shake(0.35);
    let gone = false;
    S.cat.suck(S.pipe, () => {
      gone = true;
    });
    yield () => gone;
    S.cat.shown = false;
    g.frozenYou = false;
    yield 0.7;
    g.setGoal('Find out where he went.');
    yield g.say('m_alive');
    g.setGoal('Get into Frozen & Fresh.');
    this.meet(g);
    yield 0.3;
    yield g.say('m_complain');
    yield () => S.seenMan || g.time - S.metAt > 12;
    yield 2.2;
    g.say('m_kind');
  },
  /** he is standing at the foot of the mountain, smiling */
  meet(g) {
    const S = this.s,
      y = g.you.p;
    S.cat.shown = false;
    S.metAt = g.time;
    g.setGoal('Get into Frozen & Fresh.');
    const f = new Floor(g.sim.still, V(-17, 0, -13), V(17, 0, 12.4));
    S.floor = f;
    const p = y.y > 4 ? V(Math.abs(y.x) > 2 ? Math.sign(y.x) * 5.4 : 0, 0, y.z > -1 ? 6.4 : -7.4) : V(0, 0, 5.8);
    const yaw = Math.atan2(y.x - p.x, y.z - p.z);
    g.man = new Manager(g, f, p, yaw, { speed: 3.5 });
    g.man.start = { p: V(0, 0, -9.2), yaw: 0 };
    g.view.man(g.man);
    g.safe('hall', V(0, 0, 11.4), 0);
    g.view.save('met');
    S.manOn = g.time + 5;
  },
  *atDoor(g) {
    const S = this.s;
    if (S.cold > 0.5 || S.doorSaid) return;
    S.doorSaid = true;
    yield g.say('m_door1');
    const t = g.time;
    yield () => S.cold > 0.5 || g.time - t > 50;
    if (S.cold < 0.5) g.say('m_door2');
  },
  heard(g, what, t, w) {
    const S = this.s;
    if (what === 'peel') {
      const id = { 'FAMILY SIZE': 'm_family', 'TRAVEL SIZE': 'm_travel', SPRING: 'm_spring', HEAVY: 'm_heavy', 'FREE-RANGE': 'm_free' }[w];
      if (id && S.hallSeen) g.remark(id);
      if (w === 'OUT OF ORDER') {
        S.riding = true;
        g.remark('m_ride');
        g.view.sound('ride');
      }
      if (t.jolly) t.jolly = false;
    }
    if (what === 'stick' && w === 'FAMILY SIZE' && t.spec?.pack) g.remark('m_big');
    if (what === 'wake' && t === 'shelved') {
      const n = (S.shelved = (S.shelved || 0) + 1);
      g.say(['m_shelf1', 'm_shelf2', 'm_shelf3', 'm_shelf4'][Math.min(3, n - 1)]);
    }
    if (what === 'manpeel') g.remark('m_wrong');
  },
  tick(g, dt) {
    const S = this.s,
      { you, sim } = g;
    S.cat.tick(dt);
    // front doors: they open for anybody unless they say CLOSED
    const near = !S.L.word && !S.R.word && S.doorTo && Math.abs(you.p.z - 21.5) < 3.2 && Math.abs(you.p.x) < 3.4;
    const go = S.L.word || S.R.word ? 0 : near || (S.door > 0.02 && Math.abs(you.p.z - 21.5) < 3.6) ? 1 : 0;
    if (go !== S.was) {
      if (S.was !== undefined && S.doorTo) g.view.sound(go ? 'dooropen' : 'doorshut');
      S.was = go;
    }
    S.door += clamp(go - S.door, -dt * 1.1, dt * 0.9);
    S.L.move(V(-0.74 - S.door * 1.4, 1.24, 21.55));
    S.R.move(V(0.74 + S.door * 1.4, 1.24, 21.55));
    // the shutter
    const under = Math.abs(you.p.z - 13.13) < 0.55 && Math.abs(you.p.x) < 1.9;
    if (S.shutter.word === 'SELF-RAISING') {
      S.shutV = Math.min(0.62, S.shutV + dt * 0.8);
      S.shut = Math.min(1, S.shut + S.shutV * dt);
    } else if (S.shutter.word === 'FROZEN') S.shutV = 0;
    else if (S.shut > 0) {
      const lo = under ? 0.8 : 0;
      S.shutV = Math.max(-4, Math.min(0, S.shutV) - dt * 5);
      const was = S.shut;
      S.shut = Math.max(lo, S.shut + S.shutV * dt);
      if (S.shut === lo && was > lo) {
        if (S.shutV < -1.5) {
          g.view.sound('crash');
          g.view.shake(0.4);
        }
        S.shutV = 0;
      }
    }
    S.shutter.move(V(0, 1.35 + S.shut * 2.55, 13.13));
    // the gun on the desk
    if (!S.gunTaken && len(sub(you.eye, V(-3.98, 1.1, 16.75))) < 1.9) {
      S.gunNear = true;
    } else S.gunNear = false;
    // the rocket
    if (S.riding) S.rock = (S.rock || 0) + dt;
    // the scale: what is standing on the plate?
    let kg = 0;
    for (const t of sim.things) {
      const p = t.pos;
      if (
        Math.abs(p.x + 13.2) < 1.15 &&
        Math.abs(p.z + 10.6) < 1.15 &&
        p.y < 3.4 &&
        !t.held &&
        !['SELF-RAISING', 'FROZEN', 'THIS WAY UP'].includes(t.word)
      )
        kg += t.mass;
    }
    if (Math.abs(you.p.x + 13.2) < 1.15 && Math.abs(you.p.z + 10.6) < 1.15 && you.p.y < 3 && you.ground)
      kg += you.word === 'HEAVY' ? 1200 : you.word === 'LIGHT' ? 2 : 62 * Math.min(6, you.k ** 3);
    S.load = kg;
    S.needle += (Math.min(kg, 1000) - S.needle) * Math.min(1, dt * 5);
    const want = S.colds.word === 'SELF-RAISING' ? 1 : S.colds.word === 'FROZEN' ? S.cold : kg >= 500 ? 1 : 0;
    const doorway = Math.abs(you.p.z + 12.87) < 0.5 && Math.abs(you.p.x + 13.2) < 1.6;
    const c0 = S.cold;
    S.cold += clamp(want - S.cold, doorway ? 0 : -dt * 0.42, dt * 0.55);
    if (c0 < 0.02 && S.cold >= 0.02) {
      g.view.sound('coldopen');
      if (kg >= 500) g.remark('m_door3');
    }
    if (c0 > 0.02 && S.cold <= 0.02) g.view.sound('thud');
    S.colds.move(V(-13.2, 1.25 + S.cold * 2.42, -12.87));
    // the bottle that cannot stop
    for (const t of sim.things)
      if (t.jolly && !t.held && t.word === 'SPRING') {
        const v = t.body.linvel();
        t.level(dt, 5);
        if (Math.abs(v.y) < 0.6 && t.pos.y < 0.3) {
          const h = t.home,
            p = t.pos;
          t.body.setLinvel(V((h.x - p.x) * 0.9, 5.4, (h.z - p.z) * 0.9), true);
          g.view.pling(t);
        }
      }
    // Biscuit at the top
    if (S.hallSeen && !S.met && !g.busy) {
      const d = len(sub(S.cat.p, you.eye));
      if (d < 2.6 && you.p.y > 6.7) g.run(this.reach(g));
    }
    // the manager
    const m = g.man;
    if (m) {
      if (m.seen && m.near < 14) S.seenMan = true;
      if (!m.on && g.time > S.manOn && S.seenMan) m.on = true;
      m.block = null;
    }
  },
  takeGun(g) {
    const S = this.s;
    if (S.gunTaken) return false;
    S.gunTaken = true;
    S.gunAt = g.time;
    S.gunF.solid(false);
    g.hasGun = true;
    g.view.gun();
    g.view.sound('gunup');
    return true;
  },
  use(g) {
    return this.s.gunNear ? this.takeGun(g) : false;
  },
};
