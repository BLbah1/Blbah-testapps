// Chapter two: Frozen and Fresh. A hole, a wind, and a fish with opinions.
import { Fixture, clamp, len, sub, qy } from '../sim.js';
import { Manager, Floor } from '../manager.js';
import { stock } from './common.js';

const V = (x = 0, y = 0, z = 0) => ({ x, y, z });
const PI = Math.PI;

export default {
  name: 'frozen',
  rooms: ['frozen'],
  start: { p: V(0, 0, 16.2), yaw: 0 },
  setup(g, o, data) {
    g.hasGun = true;
    const { sim } = g,
      S = (this.s = { door: 0, fan: 1, spin: 0, fish: 0, warm: 0 }),
      { T, P } = stock(g);
    g.setGoal('Find out where Biscuit went.');
    g.cat = null;
    g.hasFish = false;
    // ---- words
    S.peas = P('peasb', -1.7, 1.32, 11.6, 0.5, 'FROZEN', { p: V(0, -0.03, 0.039), n: V(0, 0, 1) });
    P('ffing', 4.3, 0.45, 5.6, -0.5, 'FAMILY SIZE');
    P('chips', -4.6, 0.4, 5.4, 0.4, 'SPRING', null, { set: { jolly: true } });
    const hv = T('foambox', -5.6, 0, -5.0, 0.4);
    hv.put('HEAVY', { p: V(0, 0.02, 0.215), n: V(0, 0, 1) });
    // ---- things
    for (const [k, x, y, z, a] of [
      ['plank', 5.6, 0, 9.6, 1.5],
      ['boxL', 4.9, 0, 12.4, 0.2],
      ['boxM', 4.8, 0.62, 12.4, 0.5],
      ['trolley', -4.6, 0, 12.6, 0.8],
      ['foambox', 3.9, 0, 4.6, 0.6],
      ['foambox', 6.4, 0, 3.0 + 1.6, 0.1],
      ['foambox', 6.3, 0.23, 4.65, 0.3],
      ['crate', -6.9, 0, 3.9, 0.3],
      ['boxL', 5.4, 0, -5.0, 0.5],
      ['boxM', 3.6, 0, -5.4, 0.2],
      ['trolley', 5.0, 0, -3.9, 1.2],
      ['foambox', -3.3, 0, -5.5, 0.9],
      ['foambox', -3.3, 0.23, -5.5, 0.7],
      ['stool', -6.8, 0, -4.4, 0],
      ['basket', 1.6, 0, 12.6, 0.4],
      ['wet', 0.8, 0, 5.2, 0.4],
      ['tinA', 6.9, 0, 12.9, 0],
      ['bucket', 4.2, 0, -17.2, 2.2],
      ['wet', 6.4, 0, -20.0, -0.7],
      ['boxM', -2.4, 0, -21.4, 0.4],
      ['trolley', 2.6, 0, -15.4, 1.9],
    ]) {
      const t = T(k, x, y, z, a);
      if (k === 'bucket') S.bucket = t;
    }
    // ---- the fan and its wind. labels thrown at it come straight back
    S.fanF = new Fixture(sim, 'fan', {
      p: V(0, 1.95, -22.38),
      boxes: [[0, 0, -0.1, 1.5, 1.5, 0.25]],
      no: 'It’s a fan. It’s very keen on being a fan.',
      takes: {
        'OUT OF ORDER': (f, on) => {
          S.fan = on ? 0 : 1;
        },
        FROZEN: (f, on) => {
          S.fan = on ? 0 : 1;
        },
        CLOSED: (f, on) => {
          S.fan = on ? 0 : 1;
        },
      },
    });
    const ref = S.fanF.refuses.bind(S.fanF);
    S.fanF.refuses = w => (S.fan && Math.abs(g.you.p.x) < 2.4 ? 'The wind brings it straight back.' : ref(w));
    S.wind3 = { lo: V(-1.7, 0, -21.6), hi: V(1.7, 4, -14.6), dir: V(0, 0, 1), speed: 2.8, from: V(0, 1.6, -22), shade: false };
    S.wind = { lo: V(-2.1, 0, -14.6), hi: V(2.1, 4, -6.4), dir: V(0, 0, 1), speed: 9.6, from: V(0, 1.6, -22) };
    S.wind2 = { lo: V(-2.4, -3, -6.4), hi: V(2.4, 4, 4.0), dir: V(0, 0, 1), speed: 2.0, from: V(0, 1.6, -14) };
    sim.winds = [S.wind, S.wind2, S.wind3];
    // ---- the fish
    S.fishF = new Fixture(sim, 'fish', {
      p: V(-5.12, 1.12, -18.1),
      q: qy(PI / 2 + 0.25),
      boxes: [[0.02, 0, 0, 0.17, 0.09, 0.07]],
      no: 'He’s FRESH. He doesn’t need another one.',
      takes: {},
      use: () => {
        if (S.fish === 0) return true;
        if (S.fish === 1) {
          S.fish = 2;
        }
        return true;
      },
      wontPeel: () => 'Leave that on. It’s the only thing keeping him together.',
    });
    S.fishF.tag2 = { h: 0.05, bend: 0 };
    S.fishF.label = { p: V(0.05, -0.012, 0.0385), n: V(0, 0, 1) };
    S.fishF.word = 'FRESH';
    g.view.word(S.fishF, 'FRESH');
    // ---- the staff door: it opens for anything that says STAFF
    S.staff = new Fixture(sim, 'staffdoor', {
      p: V(7.96, 0, -18.6),
      q: qy(-PI / 2),
      boxes: [[0, 1.11, 0, 0.65, 1.11, 0.04]],
      no: 'The door is STAFF ONLY. It’s quite firm about it.',
      takes: { STAFF: () => {} },
    });
    S.staff.tag2 = { h: 0.21, bend: 0 };
    S.staff.put('STAFF', { p: V(-0.2, 1.525, 0.027), n: V(0, 0, 1) });
    g.safe('start', this.start.p, 0);
    g.view.save('frozen');
    g.area(V(-7.8, -1, 4), V(7.8, 3, 13.8), () => g.run(this.enter(g)));
    g.area(V(-7.8, -4, -3.0), V(7.8, -1.6, 3.0), () => g.out('cold'), true);
    g.area(V(-7.8, -0.5, -6.5), V(7.8, 3, -3.2), () => {
      g.safe('across', V(-4.6, 0, -4.9), PI);
      g.safe('across', V(-1.4, 0, -4.8), 0);
      g.view.save('frozen2');
      S.over = true;
      g.run(this.gale(g));
    });
    g.area(V(-7.8, -0.5, -22.6), V(7.8, 3, -14.4), () => {
      S.north = true;
      g.safe('north', V(-2.6, 0, -15.6), 0.6);
      g.view.save('frozen3');
      g.run(this.meetFish(g));
    });
    g.area(V(9.3, -1, -19.4), V(12, 3, -17.8), () => g.view.next('toys'));
    if (o.at === 'frozen2' || o.at === 'frozen3') {
      S.over = S.said = true;
      g.you.place(o.at === 'frozen2' ? V(-1.4, 0, -4.8) : V(-2.6, 0, -15.6), 0);
      g.safe('x', g.you.p, 0);
    }
  },
  *enter(g) {
    const S = this.s;
    if (S.said) return;
    S.said = true;
    yield 0.4;
    yield g.say('m_cold1');
    g.setGoal('Get across the hole.');
    const t0 = g.time;
    yield () => S.over || g.time - t0 > 6;
    if (!S.over) g.remark('m_gap1');
    for (const [t, id] of [
      [90, 'm_gap2'],
      [180, 'm_gap3'],
    ]) {
      yield () => S.over || g.time - t0 > t;
      if (S.over) return;
      g.say(id);
    }
  },
  *gale(g) {
    const S = this.s;
    g.setGoal('Get past the wind.');
    const t0 = g.time;
    yield 1.0;
    yield g.say('m_fan1');
    yield () => S.north || g.time - t0 > 80;
    if (!S.north) g.say('m_fan2');
  },
  *meetFish(g) {
    const S = this.s;
    if (S.fish) return;
    yield 0.7;
    g.view.gaze(V(-5.12, 1.12, -18.1), 1.4);
    yield g.say('f_oi');
    g.setGoal('Talk to the fish.');
    yield () => len(sub(g.you.eye, S.fishF.pos)) < 3.1;
    yield g.say('f_stare');
    yield g.say('f_cat');
    yield g.say('f_soft');
    yield g.say('f_deal');
    S.fish = 1;
    g.setGoal('Take the fish.');
    g.view.tip('fish', 'E: pick up the fish.');
    yield () => S.fish === 2;
    g.view.tipDone('fish');
    S.fish = 3;
    S.fishF.word = null;
    g.view.peeled(S.fishF);
    S.fishF.solid(false);
    g.hasFish = true;
    g.view.fish(true);
    g.view.sound('water');
    g.setGoal('Find the way to Toys.');
    yield 0.5;
    yield g.say('f_bag');
    yield 0.4;
    this.man(g);
    yield g.say('f_derek');
    yield g.say('f_party');
    yield g.say('f_manages');
    yield () => S.seenDoor || S.door > 0.2;
    if (S.door < 0.2) yield g.say('f_staff1');
    const t0 = g.time;
    yield () => S.door > 0.2 || g.time - t0 > 45;
    if (S.door < 0.2) yield g.say('f_staff2');
  },
  /** he has come in out of the cold, and he is in the doorway */
  man(g) {
    const S = this.s,
      f = new Floor(g.sim.still, V(-8, 0, -23), V(8, 0, -4));
    g.man = new Manager(g, f, V(0, 0, -12.2), PI, { speed: 3.1 });
    g.man.start = { p: V(0, 0, -7.6), yaw: PI };
    g.man.yaw = 0;
    g.view.man(g.man);
    S.manAt = g.time + 4;
  },
  heard(g, what, t, w) {
    const S = this.s;
    if (what === 'peel') {
      if (w === 'FROZEN' && t === S.peas) g.remark('m_frozen');
      if (t.jolly) t.jolly = false;
      if (w === 'STAFF' && g.hasFish && S.door < 0.1) g.remark('f_staff2');
    }
    if (what === 'stick' && w === 'STAFF' && t === S.bucket) S.worker = t;
    if (what === 'wake' && t === 'shelved') g.say(['m_shelf1', 'm_shelf2', 'm_shelf3', 'm_shelf4'][Math.min(3, (S.sh = (S.sh || 0) + 1) - 1)]);
    if (what === 'manpeel') g.remark('m_wrong');
  },
  tick(g, dt) {
    const S = this.s,
      { you, sim } = g;
    S.speed = (S.speed ?? 1) + ((S.fan ? 1 : 0) - (S.speed ?? 1)) * Math.min(1, dt * 0.9);
    S.spin += dt * 9 * S.speed;
    S.wind.speed = 9.6 * S.speed;
    S.wind2.speed = 2.0 * S.speed;
    S.wind3.speed = 2.8 * S.speed;
    S.wind.on = S.wind2.on = S.wind3.on = S.speed > 0.08;
    you.icy = false;
    if (!S.seenDoor && g.hasFish && len(sub(you.p, V(7, 0, -18.6))) < 4.4) S.seenDoor = true;
    // who is at the door?
    let ok = false;
    const at = V(7.9, 0.6, -18.6);
    if (S.staff.word !== 'STAFF' || true) {
      for (const t of sim.things) if (t.word === 'STAFF' && len(sub(t.pos, at)) < 2.1) ok = true;
      if (you.word === 'STAFF' && len(sub(you.p, at)) < 2.4) ok = true;
    }
    if (S.door > 0.4 && Math.abs(you.p.x - 7.9) < 0.9 && Math.abs(you.p.z + 18.6) < 0.8) ok = true;
    const was = S.door;
    S.door += clamp((ok ? 1 : 0) - S.door, -dt * 1.4, dt * 1.6);
    if (was < 0.02 && S.door >= 0.02) {
      g.view.sound('staffdoor');
      if (g.hasFish) g.remark('f_staff3');
    }
    S.staff.move(V(7.96, 0, -18.6 - S.door * 1.32));
    for (const t of sim.things)
      if (t.jolly && !t.held && t.word === 'SPRING') {
        const v = t.body.linvel();
        t.level(dt, 5);
        if (Math.abs(v.y) < 0.6 && t.pos.y < 0.4) {
          const h = t.home,
            p = t.pos;
          t.body.setLinvel(V((h.x - p.x) * 0.9, 5.4, (h.z - p.z) * 0.9), true);
          g.view.pling(t);
        }
      }
    const m = g.man;
    if (m && !m.on && g.time > S.manAt) m.on = true;
  },
};
