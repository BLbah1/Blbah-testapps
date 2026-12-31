// The last chapter: every light is on, and the till would like to know what Biscuit is.
import { Fixture, clamp, len, sub, qy } from '../sim.js';
import { Manager, Floor } from '../manager.js';
import { Cat } from '../cat.js';
import { TEAR } from '../words.js';
import { stock } from './common.js';

const V = (x = 0, y = 0, z = 0) => ({ x, y, z });
const PI = Math.PI,
  BELT = 0.876,
  X = 8.4,
  SCAN = 8.74,
  FROM = 10.25;

export default {
  name: 'till',
  rooms: ['lit', 'dawn'],
  start: { p: V(13.2, 0, -11.7), yaw: PI },
  setup(g, o, data) {
    g.hasGun = true;
    const { sim } = g,
      S = (this.s = {
        dark: 1,
        darkTo: 1,
        belt: false,
        ask: false,
        price: '4017',
        end: null,
        sold: false,
        shut: 0,
        shutTo: 0,
        door: 0,
        dawn: 0,
        dawnTo: 0,
        digits: [],
        screen: ['WELCOME', 'PLEASE PUT SOMETHING ON THE BELT.'],
        tag: 'BISCUIT',
        party: 0,
        open: false,
        spin: 0,
        fishOut: false,
      }),
      { T, P } = stock(g);
    g.hasFish = true;
    g.canSelf = true;
    g.setGoal('Take Biscuit to the tills.');
    g.cat = S.cat = new Cat(V(13.7, 0, -11.4), PI, 'sit');
    S.cat.follow(g.you);
    // ---- the building's own moving parts
    S.shutter = new Fixture(sim, 'shutter', {
      p: V(0, 1.35, 13.13),
      boxes: [[0, 0, 0, 1.65, 1.35, 0.05]],
      no: 'The shutter shrugs it off.',
      takes: {
        'SELF-RAISING': (f, on) => {
          S.shutTo = on || S.open ? 1 : 0;
          if (on) g.view.sound('shutter');
        },
      },
    });
    S.colds = new Fixture(sim, 'colddoor', {
      p: V(-13.2, 1.25, -12.87),
      boxes: [[0, 0, 0, 1.25, 1.25, 0.06]],
      no: 'It’s had enough deliveries for one night.',
    });
    const leaf = q =>
      new Fixture(sim, 'door' + (q < 0 ? 'L' : 'R'), {
        p: V(q * 0.74, 1.24, 21.55),
        boxes: [[0, 0, 0, 0.74, 1.24, 0.03]],
        no: 'It only knows OPEN and CLOSED.',
      });
    S.L = leaf(-1);
    S.R = leaf(1);
    S.ride = new Fixture(sim, 'ride', {
      p: V(4.4, 0.34, 19.6),
      q: qy(-PI / 2 - 0.3),
      boxes: [[0, 0.42, 0, 0.3, 0.42, 0.55]],
      no: 'It’s a rocket. Leave it some dignity.',
      use: () => {
        S.riding = true;
        g.view.sound('ride');
        return true;
      },
      verb: 'E: one last go',
    });
    // ---- the till: a screen, a price, a place for things
    S.screenF = new Fixture(sim, 'screen', {
      p: V(8.74, 1.46, 8.24),
      q: qy(-PI / 2 + 0.3),
      boxes: [[0, 0, 0, 0.29, 0.19, 0.03]],
      no: 'The till would rather ask the questions.',
      takes: {
        CLOSED: (f, on) => {
          if (on && S.ask) g.run(this.answer(g, 'CLOSED', f));
        },
        'OUT OF ORDER': (f, on) => {
          if (on && S.ask) g.run(this.answer(g, 'CLOSED', f));
        },
      },
      use: () => this.pay(g),
      verb: 'E: pay',
    });
    S.screenF.tag2 = { h: 0.1, bend: 0 };
    S.priceF = new Fixture(sim, 'price', {
      p: V(8.8, 1.66, 9.62),
      q: qy(-PI / 2),
      boxes: [[0, 0, 0, 0.42, 0.21, 0.01]],
      no: 'It already says what it says.',
    });
    [...'4017'].forEach((d, i) => {
      const f = new Fixture(sim, 'digit', {
        p: V(8.785, 1.625, 9.62 + (0.5 - [128, 206, 284, 362][i] / 512) * -0.84),
        q: qy(-PI / 2),
        boxes: [[0, 0, 0, 0.055, 0.06, 0.004]],
        no: 'One number is plenty.',
        drops: true,
        wontPeel: () => (S.ask ? null : 'He’s very proud of that number. Let him have his moment.'),
      });
      f.digit = d;
      f.tag2 = { h: 0.118, bend: 0 };
      f.word = 'D:' + d;
      f.label = { p: V(0, 0, 0.0052), n: V(0, 0, 1) };
      g.view.word(f, f.word);
      S.digits.push(f);
    });
    // what he is: this is the thing you label
    S.item = new Fixture(sim, 'biscuit', { p: V(X, -5, FROM), q: qy(-PI / 2), boxes: [[0, 0.18, 0, 0.13, 0.2, 0.2]] });
    S.item.tag2 = { h: 0.07, bend: 0 };
    S.item.refuses = () => (S.ask ? null : 'Not now. He’s busy being a customer.');
    // ---- useful things
    for (const [k, x, z, a, w, at] of [['eggs', 5.4, 8.6, PI / 2 + 0.2, 'FREE-RANGE', { p: V(0, 0.045, 0.075), n: V(0, 0, 1) }]]) {
      const t = T(k, x, 0.876, z, a);
      t.put(w, at);
      t.body.sleep();
    }
    P('cereal1', 6.1, 0.995, 6.84, 0.1 + PI, 'FAMILY SIZE');
    [
      ['bisc1', 7.02],
      ['bisc2', 7.24],
      ['bisc4', 7.46],
      ['bisc5', 7.68],
    ].forEach(([id, z], i) => {
      const h = g.packs.size(g.packs.list[id])[1];
      P(id, 6.2, 0.81 + h / 2, z, PI / 2 + [0.1, -0.1, 0.05, -0.15][i]);
      P(id, 5.98, 0.81 + h / 2, z + 0.03, PI / 2 - 0.05);
    });
    for (const [k, x, y, z, a] of [
      ['trolley', 4.0, 0, 7.6, 0.3],
      ['trolley', 12.9, 0, 7.7, -0.6],
      ['basket', 6.4, 0, 8.6, 0.4],
      ['tinA', -5.0, 0, 0.6, 0],
      ['tinB', 5.55, 0, 3.4, 1],
      ['ball', 11.0, 0, 6.6, 0],
      ['boxM', 13.6, 0, -8.6, 0.4],
      ['stool', 9.9, 0, 10.0, 0],
    ])
      T(k, x, y, z, a);
    // ---- him, on his best behaviour
    const f = new Floor(sim.still, V(-17, 0, -13), V(17, 0, 12.4));
    g.man = new Manager(g, f, V(9.86, 0, 8.7), -PI / 2, {});
    g.man.on = false;
    g.man.pose = 1;
    g.man.takes = w =>
      w === 'RETIRED'
        ? S.farewell
          ? null
          : 'Not yet. He’s still working.'
        : w === 'MANAGER'
          ? 'He’s had his turn.'
          : S.sold
            ? 'He’s had enough labels for one lifetime.'
            : undefined;
    g.man.wontPeel = () => (S.retired ? 'He’d like to keep that one.' : null);
    g.view.man(g.man);
    // ---- moments
    g.area(V(6.2, -1, 7.7), V(8.1, 3, 10.9), () => g.run(this.belt(g)));
    g.area(
      V(-3, -1, 23.2),
      V(3, 3, 27),
      () => {
        if (S.open) g.run(this.home(g));
      },
      true,
    );
    g.safe('till', this.start.p, PI);
    g.view.save('till');
    if (o.at === 'tillask') {
      S.dark = S.darkTo = 0;
      g.you.place(V(7.35, 0, 8.9), -PI / 2);
      S.cat.friend = null;
      S.cat.p = V(X, BELT, SCAN);
      S.cat.yaw = -PI / 2;
      S.cat.sit('sit');
      S.here = true;
      g.run(this.question(g));
    } else if (o.at === 'tillsold') {
      g.setGoal('Give the manager his RETIRED badge.');
      S.dark = S.darkTo = 0;
      S.here = true;
      S.end = 'family';
      S.tag = 'FAMILY';
      S.sold = true;
      g.you.place(V(7.35, 0, 8.9), -PI / 2);
      S.cat.p = V(7.0, 0, 9.6);
      g.run(this.farewell(g));
    } else g.run(this.enter(g));
  },
  *enter(g) {
    const S = this.s;
    yield 1.2;
    g.view.sound('lightson');
    S.darkTo = 0;
    S.flicker = 1.4;
    yield 1.8;
    yield g.say('m_lights');
    yield () => g.you.p.z > -3 || S.here;
    yield g.say('m_first');
  },
  *belt(g) {
    const S = this.s,
      c = S.cat;
    if (S.here) return;
    S.here = true;
    c.friend = null;
    c.way = [];
    g.safe('till', V(7.35, 0, 8.6), -PI / 2);
    if (len(sub(c.p, V(7.6, 0, 9.8))) > 5) c.p = V(7.2, 0, 7.0);
    let d = false;
    c.go([[7.75, 0, 10.0]], 1.8, () => {
      d = true;
    });
    const t = g.time;
    yield () => d || g.time - t > 5;
    d = false;
    c.jump([X, BELT, FROM], 0.35, 0.55, () => {
      d = true;
    });
    yield () => d;
    c.sit('sit');
    c.look = 'you';
    c.yaw = -PI / 2;
    yield 0.5;
    yield g.say('f_belt');
    yield g.say('m_belt');
    S.belt = true;
    g.view.sound('belt');
    yield () => c.p.z <= SCAN + 0.01;
    S.belt = false;
    g.view.sound('beep');
    S.screen = ['BISCUIT', '£4,017.00'];
    yield 0.5;
    yield g.say('t_price');
    yield 0.3;
    yield g.say('m_pound');
    yield 0.4;
    yield g.say('t_bag');
    g.view.save('tillask');
    yield* this.question(g);
  },
  *question(g) {
    const S = this.s;
    S.screen = ['WHAT IS', 'THIS ITEM?'];
    yield g.say('t_what');
    S.ask = true;
    g.setGoal('Tell the till what Biscuit is.');
    yield g.say('f_what');
    const t = g.time;
    yield () => S.end || g.time - t > 18;
    if (S.end) return;
    g.view.tip('tear', 'Some words have a dotted line. T tears them in two.');
    yield g.say('f_tear');
    yield () => S.end || g.time - t > 80;
    if (!S.end) g.remark('f_digits');
  },
  /** T: along the dotted line */
  tear(g) {
    const S = this.s,
      w = g.word;
    if (!S.here) return g.view.click('Better keep that in one piece for now.');
    const two = TEAR[w];
    if (!two) return g.view.click(w ? 'No dotted line on that one.' : 'Nothing in the gun.');
    g.lose(w);
    for (const q of [...two].reverse()) g.give(q);
    g.view.sound('tear');
    g.view.tipDone('tear');
    return two;
  },
  /** take the badge off him. he lets you, now */
  badge(g, m) {
    const S = this.s;
    if (!S.ask || S.badgeOff) return null;
    S.badgeOff = true;
    g.view.tear(m, 'MANAGER');
    g.view.unbadge(m);
    g.give('MANAGER');
    g.say('m_badgeoff', { now: true });
    return 'MANAGER';
  },
  *answer(g, w, on) {
    const S = this.s,
      c = S.cat;
    if (!S.ask) return;
    S.ask = false;
    const back = () => {
      on.take();
      g.back(w);
      S.ask = true;
      S.screen = ['WHAT IS', 'THIS ITEM?'];
    };
    yield 0.35;
    g.view.sound('beep');
    const wait = [];
    if (w === 'FAMILY') {
      S.end = 'family';
      S.screen = ['FAMILY', 'NOT FOR SALE'];
      yield g.say('t_family', { now: true });
      yield 0.7;
      yield g.say('t_family2');
      on.take();
      S.tag = 'FAMILY';
      g.view.sound('chime');
      c.happy = true;
      g.view.sound('purr');
      yield 0.9;
      yield g.say('m_family1');
      yield 1.0;
      yield g.say('m_family2');
    } else if (w === 'FREE') {
      S.end = 'free';
      S.screen = ['FREE', '£0.00'];
      yield g.say('t_free', { now: true });
      on.take();
      yield 0.6;
      yield g.say('m_free1');
      yield 0.6;
      yield g.say('m_family2');
    } else if (w === 'NOT') {
      S.end = 'not';
      S.screen = ['BISCUIT', 'NOT FOR SALE'];
      yield g.say('t_notsale', { now: true });
      on.take();
      yield 0.8;
      yield g.say('m_notsale');
    } else if (w === 'MANAGER') {
      S.end = 'manager';
      S.screen = ['MANAGER', 'STAFF ITEM'];
      yield g.say('t_manager', { now: true });
      yield 0.5;
      yield g.say('m_catman');
      yield g.say('f_catman');
    } else if (w === 'FAMILY SIZE') {
      c.kTo = 2.3;
      g.view.sound('boing');
      yield 0.8;
      yield g.say('t_bag', { now: true });
      yield g.say('f_bigcat');
      c.kTo = 1;
      back();
      return;
    } else if (w === 'TRAVEL SIZE') {
      c.kTo = 0.42;
      yield 0.7;
      yield g.say('t_tiny', { now: true });
      c.kTo = 1;
      back();
      return;
    } else if (w === 'STAFF') {
      S.screen = ['STAFF PRICE', '£3,615.30'];
      yield g.say('t_staff', { now: true });
      yield g.say('m_staff');
      back();
      return;
    } else if (w === 'CLOSED') {
      S.screen = ['CLOSED', 'USE ANOTHER TILL'];
      yield g.say('t_closed', { now: true });
      yield g.say('m_closed');
      const q = on.take();
      g.back(q);
      S.ask = true;
      S.screen = ['WHAT IS', 'THIS ITEM?'];
      return;
    } else {
      S.screen = [w, 'IS NOT AN ANSWER'];
      yield g.say('t_no', { now: true });
      back();
      return;
    }
    yield 0.4;
    c.happy = false;
    c.jump([7.2, 0, 9.7], 0.25, 0.5, () => {
      c.follow(g.you);
    });
    yield* this.shop(g);
  },
  /** you still have a pound */
  *shop(g) {
    const S = this.s;
    S.screen = ['NEXT, PLEASE', ''];
    yield g.say('f_pound');
    g.setGoal('Buy something. You have £1.');
    S.buy = true;
    g.view.tip('buy', 'Put anything you like on the belt.');
    yield () => S.bought;
    g.view.tipDone('buy');
    S.buy = false;
    S.belt = true;
    g.view.sound('belt');
    const t = S.bought,
      t0 = g.time;
    yield () => t.gone || t.pos.z < SCAN + 0.12 || g.time - t0 > 9;
    S.belt = false;
    g.view.sound('beep');
    yield 0.5;
    const bis = /^bisc/.test(t.spec?.pack || '');
    S.screen = [bis ? 'BISCUITS' : 'ONE ITEM', '£1.00'];
    yield g.say(bis ? 't_biscuits' : 't_any', { now: true });
    g.view.sound('coin');
    g.coin = false;
    yield* this.sold(g);
  },
  *sold(g) {
    const S = this.s;
    S.screen = ['SOLD', '1'];
    yield 0.8;
    g.man.pose = 1;
    yield g.say('m_sold1');
    yield 1.6;
    g.man.pose = 7;
    yield g.say('m_sold2');
    S.party = 1;
    g.view.sound('party');
    S.dawnTo = 1;
    yield 1.8;
    yield g.say('m_sold3');
    S.sold = true;
    g.view.save('tillsold');
    yield 0.6;
    yield* this.farewell(g);
  },
  /** peel the big number down to what you can afford */
  pay(g) {
    const S = this.s;
    if (S.price !== '1' || !g.coin) {
      g.view.click(S.price === '1' ? '' : S.ask ? 'You have £1. It says rather more than that.' : '');
      return true;
    }
    g.coin = false;
    S.ask = false;
    S.end = 'one';
    g.run(
      function* () {
        g.view.sound('coin');
        yield 0.6;
        yield g.say('t_sold', { now: true });
        S.screen = ['SOLD', '1'];
        S.cat.jump([7.2, 0, 9.7], 0.25, 0.5, () => {
          S.cat.follow(g.you);
        });
        yield* this.sold(g);
      }.call(this),
    );
    return true;
  },
  *number(g) {
    const S = this.s,
      left = S.digits
        .filter(f => f.word)
        .map(f => f.digit)
        .join('');
    S.price = left;
    if (left === '1') {
      S.screen = ['BISCUIT', '£1.00'];
      yield g.say('t_one', { now: true });
      yield g.say('m_one');
      g.setGoal('Pay £1 for Biscuit. Or tell the till what he is.');
      g.view.tip('pay', 'E on the screen pays with your £1.');
      return;
    }
    if (!left) {
      S.ask = false;
      S.screen = ['PRICE MISSING', ''];
      yield g.say('t_noprice', { now: true });
      yield g.say('m_noprice');
      for (const f of S.digits) {
        f.word = 'D:' + f.digit;
        g.view.word(f, f.word);
        g.view.sound('slap');
        yield 0.25;
      }
      S.price = '4017';
      S.ask = true;
      S.screen = ['WHAT IS', 'THIS ITEM?'];
      return;
    }
    S.screen = ['BISCUIT', '£' + Number(left).toLocaleString('en-GB') + '.00'];
    g.view.sound('beep');
  },
  /** the card they never gave him */
  *farewell(g) {
    const S = this.s;
    yield 0.4;
    if (!g.words.includes('RETIRED')) {
      yield g.say('m_card');
      S.note = new Fixture(g.sim, 'note', { p: V(8.42, 0.9, 8.42), boxes: [[0, 0, 0, 0.12, 0.02, 0.08]], no: 'Leave that.' });
      S.note.tag2 = { h: 0.13, bend: 0 };
      S.note.put('RETIRED', { p: V(0, 0.022, 0), n: V(0, 1, 0), up: V(1, 0, 0) });
    }
    S.farewell = true;
    g.setGoal('Give the manager his RETIRED badge.');
    g.man.pose = 1;
    yield () => S.retired;
    g.man.pose = 6;
    yield g.say('m_retired1');
    yield g.say('m_retired2');
    yield 0.3;
    if (S.end !== 'manager') {
      yield g.say('m_whois');
      S.fishOut = true;
      g.hasFish = false;
      g.view.fish(false);
      g.view.sound('water');
      S.fishF = new Fixture(g.sim, 'fishbag', {
        p: V(8.98, 0.99, 9.12),
        boxes: [[0, 0, 0, 0.13, 0.17, 0.13]],
        no: 'He says he’s fine as he is. He says it at length.',
        takes: {
          MANAGER: (f, on) => {
            if (on) S.boss = 'fish';
          },
        },
      });
      S.fishF.tag2 = { h: 0.075, bend: 0 };
      if (!g.words.includes('MANAGER')) g.give('MANAGER');
      g.setGoal('Make somebody the manager.');
      yield g.say('f_badge1');
      yield () => S.boss;
      g.view.sound('chime');
      yield g.say('f_boss1');
    }
    S.open = true;
    g.man.pose = 2;
    S.shutTo = 1;
    S.dawnTo = 1;
    g.view.sound('shutter');
    g.view.sound('dingdong');
    yield g.say('t_open');
    g.setGoal('Take Biscuit home.');
    yield g.say('f_bye');
  },
  *home(g) {
    const S = this.s,
      c = S.cat;
    if (S.homing) return;
    S.homing = true;
    g.frozenYou = true;
    if (g.you.word) {
      g.give(g.you.take());
      g.view.selfWord(null);
    }
    g.view.goal('');
    const y = g.you.p;
    if (Math.hypot(c.p.x - y.x, c.p.z - y.z) > 6) c.p = V(y.x - 0.6, 0, y.z - 0.8);
    c.friend = null;
    c.go([[y.x + 1.45, 0, y.z + 2.7]], 1.9, () => {
      c.sit('sit');
      c.yaw = Math.atan2(-1.45, -2.7);
      c.look = 'you';
    });
    g.view.gaze(V(y.x + 9.5, y.y - 2.3, y.z + 17.6), 12);
    yield 1.5;
    g.view.film(true);
    yield 3.6;
    const l = { family: 'w_family', free: 'w_free', one: 'w_one', not: 'w_not', manager: 'w_manager' }[S.end] || 'w_family';
    yield g.say(l);
    yield 2.2;
    g.view.finish({ end: S.end, time: g.time, caught: g.caught, used: g.used, boss: S.boss || 'cat' });
  },
  heard(g, what, t, w) {
    const S = this.s;
    if (what === 'stick' && t === S.item) g.run(this.answer(g, w, t));
    if (what === 'peel' && t?.digit) g.run(this.number(g));
    if (what === 'man' && t === 'RETIRED') {
      S.retired = true;
      g.man.wordT = 1e9;
      if (!S.badgeOff) {
        S.badgeOff = true;
        g.view.unbadge(g.man);
        if (!g.words.includes('MANAGER')) g.give('MANAGER');
      }
    }
    if (what === 'self' && w === 'MANAGER' && S.farewell) {
      g.say('f_notyou', { now: true });
    }
    if (what === 'manpeel') g.remark('m_wrong');
  },
  tick(g, dt) {
    const S = this.s,
      { you, sim } = g,
      c = S.cat;
    c.tick(dt);
    S.dark += clamp(S.darkTo - S.dark, -dt * 1.2, dt * 2);
    S.dawn += clamp(S.dawnTo - S.dawn, -dt, dt * 0.16);
    if (c.kTo && Math.abs(c.k - c.kTo) > 0.005) c.k += (c.kTo - c.k) * Math.min(1, dt * 5);
    // the belt carries whatever is on it
    if (S.belt) {
      S.spin += dt * 0.42;
      if (S.here && !S.end && c.p.y > 0.6 && !c.air) c.p = V(X, BELT, Math.max(SCAN, c.p.z - dt * 0.42));
      for (const t of sim.things) {
        const p = t.pos;
        if (!t.held && Math.abs(p.x - X) < 0.3 && p.z > 8.5 && p.z < 10.7 && p.y > 0.8 && p.y < 1.8) {
          const v = t.body.linvel();
          t.body.setLinvel(V(v.x * 0.8, v.y, -0.5), true);
        }
      }
    }
    S.item.move(c.p.y > 0.5 && !c.friend ? V(c.p.x, c.p.y, c.p.z) : V(X, -5, FROM));
    // something put down to be sold
    if (S.buy && !S.bought)
      for (const t of sim.things) {
        const p = t.pos;
        if (!t.held && Math.abs(p.x - X) < 0.36 && p.z > 8.4 && p.z < 10.8 && p.y > 0.8 && p.y < 2 && len(t.body.linvel()) < 1.2) {
          S.bought = t;
          break;
        }
      }
    if (S.boss === undefined && S.fishF && g.words && you.word === 'MANAGER') {
      /* you try it on. it does not suit you */
    }
    // the way out
    S.shut += clamp((S.open || S.shutter.word === 'SELF-RAISING' ? 1 : 0) - S.shut, -dt * 0.5, dt * 0.35);
    S.shutter.move(V(0, 1.35 + S.shut * 2.55, 13.13));
    const near = S.open && Math.abs(you.p.z - 21.5) < 3.4 ? 1 : 0;
    if (near !== S.was) {
      if (S.was !== undefined) g.view.sound(near ? 'dooropen' : 'doorshut');
      S.was = near;
    }
    S.door += clamp(near - S.door, -dt * 1.1, dt * 0.9);
    S.L.move(V(-0.74 - S.door * 1.4, 1.24, 21.55));
    S.R.move(V(0.74 + S.door * 1.4, 1.24, 21.55));
    if (S.riding) S.rock = (S.rock || 0) + dt;
  },
};
