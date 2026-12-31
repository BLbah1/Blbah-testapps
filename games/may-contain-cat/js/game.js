// The rules of the game: the label gun, what you are pointing at, the story's clock. Nothing here draws or makes a sound; it tells others to.
import { Sim, STEP, HIT, add, sub, dot, len, unit, rot, unrot, clamp } from './sim.js';
import { You, REACH } from './you.js';
import { WORDS } from './words.js';

const V = (x = 0, y = 0, z = 0) => ({ x, y, z });
export const FAR = 16; // how far the gun can reach
const SILENT = new Proxy({}, { get: () => () => {} });

export class Game {
  constructor({ R, props, view = SILENT, lines = {}, packs = null, save = null }) {
    this.R = R;
    this.props = props;
    this.view = view;
    this.lines = lines;
    this.packs = packs;
    this.keep = save || { get: () => null, set() {} };
    this.words = [];
    this.pick = 0;
    this.hasGun = false;
    this.canSelf = false;
    this.flags = {};
    this.goal = '';
    this.time = 0;
    this.scripts = [];
    this.queue = [];
    this.speaking = null;
    this.busy = false;
    this.aim = null;
    this.caught = 0;
    this.used = {};
    this.heardIds = new Set();
    this.hintAt = 0;
    this.paused = false;
    this.coin = true;
    this.input = {};
  }
  // ------------------------------------------------------------------ rooms
  /** start a chapter: {rooms: {name: data}, at, yaw, script} */
  begin(chapter, data, at, yaw = 0) {
    this.chapter = chapter;
    this.sim = new Sim(this.R, this.props);
    this.man = null;
    this.scripts = [];
    this.queue = [];
    this.speaking = null;
    this.shelf = [];
    this.loose = [];
    this.areas = [];
    this.last = null;
    this.holdE = 0;
    for (const [name, d] of Object.entries(data)) {
      this.sim.build(
        name === 'park' || name === 'dawn'
          ? d.solid.map(b => (Math.abs(b[0]) > 23 || b[2] > 47 ? [b[0], 38.5, b[2], b[3], 40, ...b.slice(5)] : b))
          : d.solid,
      );
      /* the hedge is much taller than it looks */ if (d.arrays?.items && this.packs) this.stock(name, d.arrays.items);
    }
    this.pick = clamp(this.pick, 0, Math.max(0, this.words.length - 1));
    this.you = new You(this.sim, at, yaw);
    const s = this.sim;
    s.on('smash', (t, w) => {
      this.view.smash(t);
      if (w) this.back(w);
      if (this.last?.on === t) this.last = null;
    });
    s.on('lost', t => {
      if (t.word) this.back(t.word);
      this.view.lost(t);
      if (t.home) {
        t.body.setTranslation(t.home, true);
        t.body.setLinvel(V(), true);
      } else s.drop(t);
    });
    s.on('word', (t, w) => this.view.word(t, w));
    s.on('peeled', (t, w) => this.view.peeled(t, w));
    for (const e of ['jump', 'land', 'boing', 'grab', 'throw', 'drop', 'stomp']) s.on(e, (...a) => this.view[e](...a));
    s.on('broken', () => this.out('broken'));
    s.on('land', v => {
      if (v > 2) this.tell('landed', v);
    });
  }
  stock(name, it) {
    const W = it.size[1],
      P = this.packs;
    for (let i = 0; i < it.size[0]; i++) {
      const o = i * W,
        id = P.ids[it[o]],
        s = P.size(P.list[id]);
      this.shelf.push({
        room: name,
        i,
        id,
        x: it[o + 1],
        y: it[o + 2],
        z: it[o + 3],
        ry: it[o + 4],
        w: s[0],
        h: s[1],
        d: s[2],
        kind: P.list[id].kind,
      });
    }
  }

  // ------------------------------------------------------------------ what are you pointing at
  look() {
    const { you, sim } = this,
      o = you.eye,
      d = you.look;
    const hit = sim.ray(o, d, FAR, [you, you.held]);
    let far = hit ? hit.t : FAR,
      best = null;
    if (hit && hit.what && !hit.what.still) best = { what: hit.what, p: hit.p, n: hit.n, t: hit.t };
    if (!best || best.what.shelfLike) {
      // packets sit inside the shelf's own block, so look a little deeper
      const limit = far + (hit && hit.what?.tag === 1 ? 0.62 : hit?.what?.tag === 3 ? 0.05 : 0);
      let bt = limit,
        bp = null,
        bn = null;
      const rx = 1 / d.x,
        ry = 1 / d.y,
        rz = 1 / d.z;
      for (const p of this.shelf) {
        if (p.gone) continue;
        const cx = p.x - o.x,
          cz = p.z - o.z;
        const al = cx * d.x + (p.y - o.y) * d.y + cz * d.z;
        if (al < -0.5 || al > bt + 0.5) continue;
        const r = Math.max(p.w, p.d) * 0.5;
        const x0 = (cx - r) * rx,
          x1 = (cx + r) * rx,
          y0 = (p.y - o.y) * ry,
          y1 = (p.y + p.h - o.y) * ry,
          z0 = (cz - r) * rz,
          z1 = (cz + r) * rz;
        const a = Math.max(Math.min(x0, x1), Math.min(y0, y1), Math.min(z0, z1)),
          b = Math.min(Math.max(x0, x1), Math.max(y0, y1), Math.max(z0, z1));
        if (a < b && a > 0 && a < bt) {
          bt = a;
          bp = p;
        }
      }
      if (bp && bp.kind !== 'tin') {
        bn = V(Math.sin(bp.ry), 0, Math.cos(bp.ry));
        if (dot(bn, d) > 0) bn = V(-bn.x, 0, -bn.z);
        best = { what: bp, packet: true, p: add(o, d, bt), n: bn, t: bt };
      }
    }
    if (!best && hit) best = { what: hit.what, still: true, p: hit.p, n: hit.n, t: hit.t };
    return (this.aim = best);
  }
  /** take a packet off its shelf, as a thing of its own */
  unshelve(p) {
    p.gone = true;
    this.view.unshelve(p);
    const round = p.kind !== 'box',
      m = p.kind === 'tin' ? 9 : p.h > 0.3 ? 1.1 : 0.6;
    const spec = {
      col: [round ? ['c', 0, 0, 0, p.h / 2, p.w / 2] : ['b', 0, 0, 0, p.w / 2, p.h / 2, p.d / 2]],
      mass: m,
      half: [p.w / 2, p.h / 2, p.d / 2],
      snd: p.kind === 'box' ? 'card' : p.kind === 'bot' ? 'plastic' : 'tin',
      pack: p.id,
    };
    const t = this.sim.thing('packet', V(p.x, p.y + p.h / 2 + 0.004, p.z), p.ry, { spec });
    this.view.add(t);
    // somebody has to tidy up: past forty of them, the oldest one that nobody is using goes
    const l = (this.loose = (this.loose || []).filter(q => !q.gone));
    l.push(t);
    if (l.length > 40) {
      const y = this.you,
        idle = q => !q.word && !q.held && q !== t && y.on?.what !== q && y.pull?.t !== q,
        old = l.find(q => idle(q) && len(sub(q.pos, y.p)) > 6) || l.find(idle);
      if (old) {
        this.view.lost(old);
        this.sim.drop(old);
      }
    }
    return t;
  }

  // ------------------------------------------------------------------ the gun
  get word() {
    return this.words[this.pick] || null;
  }
  give(w) {
    if (this.words.includes(w)) return;
    this.words.push(w);
    this.pick = this.words.length - 1;
    this.view.words();
  }
  lose(w) {
    const i = this.words.indexOf(w);
    if (i < 0) return;
    this.words.splice(i, 1);
    this.pick = clamp(this.pick, 0, Math.max(0, this.words.length - 1));
    this.view.words();
  }
  back(w) {
    if (!this.words.includes(w)) {
      this.give(w);
      this.view.returned(w);
    }
    if (this.last?.word === w) this.last = null;
  }
  choose(i) {
    if (i >= 0 && i < this.words.length) {
      this.pick = i;
      this.view.words();
    }
  }
  turnPick(d) {
    if (this.you?.held) {
      this.you.turn += (d * Math.PI) / 4;
      this.view.sound('tick');
      return;
    }
    const n = this.words.length;
    if (n) {
      this.pick = (this.pick + d + n) % n;
      this.view.words();
    }
  }
  /** left button */
  stick() {
    const { you } = this;
    if (you.held) return you.letGo(true);
    if (!this.hasGun || this.busy) return;
    const w = this.word;
    if (!w) return this.view.click('Nothing in the gun.');
    if (this.selfie) return this.self();
    const a = this.look();
    if (!a) return this.view.click();
    if (a.still) return this.view.click(a.t < 7 ? 'That’s part of the building. Too big to label.' : '');
    let t = a.what;
    const no = a.packet ? null : t.refuses(w);
    if (no) return this.view.click(no);
    if (a.packet) t = this.unshelve(t);
    const old = t.word;
    if (old) {
      t.take();
      this.lose(w);
      this.give(old);
    } else this.lose(w);
    const q = t.rot,
      k = t.k || 1,
      l = unrot(q, sub(a.p, t.pos)),
      n = unrot(q, a.n);
    this.view.shot(a.p, a.n, w);
    this.used[w] = (this.used[w] || 0) + 1;
    this.last = { on: t, word: w };
    t.put(w, { p: V(l.x / k, l.y / k, l.z / k), n });
    this.tell('stick', t, w);
    return t;
  }
  /** right button */
  /** NOT for use on people: a sticker like any other */
  freeSelf() {
    this.canSelf = true;
    this.warned = 0;
    this.give('NOT');
    this.view.notOff();
    this.tell('not');
    return 'NOT';
  }
  peel() {
    if (!this.hasGun && !this.bare) return;
    if (this.busy) return;
    if (this.hasGun && !this.canSelf && this.time < (this.warned || 0)) return this.freeSelf();
    if (this.selfie) return this.peelSelf();
    const a = this.look();
    let t = a?.what;
    if (!a || a.still || a.packet || !t.word) {
      const near = this.nearLabel();
      if (near) t = near;
      else if (t?.name === 'manager') {
        const b = this.chapter.badge?.(this, t);
        if (b) return b;
        return this.view.click('It’s pinned on. With a real pin.');
      } else return this.view.click(a?.packet ? 'That’s printed on. Only stickers peel.' : '');
    }
    if (!this.hasGun && len(sub(t.pos, this.you.eye)) > 3.4) return;
    const no = t.wontPeel?.();
    if (no) return this.view.click(no);
    if (this.words.includes(t.word)) return this.view.click(`You already have a ${t.word}.`);
    const w = t.take();
    this.view.tear(t, w);
    if (this.last?.on === t) this.last = null;
    if (!t.drops) this.give(w);
    this.tell('peel', t, w);
    return w;
  }
  /** be kind: the label nearest to the middle of the view, if you only just missed it */
  nearLabel() {
    const { you, sim } = this,
      o = you.eye,
      d = you.look;
    let best = null,
      bs = 0.055;
    for (const t of [...sim.things, ...sim.fixtures]) {
      if (!t.word || !t.label) continue;
      const k = t.k || 1,
        l = t.label.p,
        p = add(t.pos, rot(t.rot, V(l.x * k, l.y * k, l.z * k))),
        v = sub(p, o),
        dist = len(v);
      if (dist > FAR) continue;
      const s = 1 - dot(unit(v), d);
      if (s < bs * (0.12 + 0.6 / Math.max(1, dist))) {
        const h = sim.ray(o, unit(v), dist - 0.12, [you, you.held, t], HIT.solid);
        if (!h) {
          bs = s;
          best = t;
        }
      }
    }
    return best;
  }
  /** put the word on yourself */
  self() {
    const { you } = this,
      w = this.word;
    if (!this.hasGun || this.busy) return;
    if (!this.canSelf) {
      this.warned = this.time + 5;
      this.view.warning();
      this.tell('warning');
      return;
    }
    if (!w) {
      if (you.word) return this.peelSelf();
      return this.view.click('Nothing in the gun.');
    }
    const no = you.refuses(w);
    if (no) return this.view.click(no);
    const old = you.word;
    this.lose(w);
    if (old) {
      you.take();
      this.give(old);
    }
    this.used[w] = (this.used[w] || 0) + 1;
    you.put(w, null);
    this.last = { on: you, word: w };
    this.view.selfWord(w);
    this.tell('self', you, w);
  }
  peelSelf() {
    const { you } = this;
    if (!you.word) return this.view.click('There’s nothing stuck on you.');
    const no = you.stuckWith();
    if (no) return this.view.click(no);
    const w = you.take();
    this.give(w);
    if (this.last?.on === you) this.last = null;
    this.view.selfWord(null);
    this.tell('unself', you, w);
  }
  /** Q: on, or off again */
  q() {
    if (this.busy || !this.hasGun) return;
    if (this.canSelf && this.you.word) return this.peelSelf();
    this.self();
  }
  /** R: call the last label back from wherever it is */
  recall() {
    if (this.busy) return;
    const l = this.last;
    if (!l || l.on.word !== l.word) return this.view.click('No label to call back.');
    if (l.on === this.you) return this.peelSelf();
    const no = l.on.wontPeel?.();
    if (no) return this.view.click(no);
    const w = l.on.take();
    this.view.tear(l.on, w, true);
    this.last = null;
    this.give(w);
    this.tell('peel', l.on, w);
  }
  /** E */
  use() {
    const { you } = this;
    if (this.busy) return;
    if (you.held) return this.putDown();
    if (you.pull) return you.drop();
    const a = this.look();
    let t = a?.what;
    if (!a || a.t > REACH * Math.max(1, you.k) || a.still) {
      const n = this.nearThing();
      if (!n) return;
      t = n;
    }
    if (a?.packet && t === a.what) {
      if (a.t > REACH + 0.3) return;
      if (you.k < 1) return this.view.click('It’s bigger than you are.');
      return you.grab(this.unshelve(t));
    }
    if (t.use) {
      const r = t.use(t);
      if (r !== false) return;
    }
    if (t.spec) {
      if (you.canLift(t)) you.grab(t);
      else if (you.canPull(t)) you.takeHold(t);
      else
        this.view.click(
          t.word === 'FROZEN'
            ? 'It won’t move. It says FROZEN.'
            : t.word === 'HEAVY'
              ? 'It won’t move. It says HEAVY.'
              : you.k < 1
                ? 'It’s bigger than you are.'
                : 'Far too heavy to move.',
        );
    }
  }
  /** put it where you are looking, if that is somewhere flat; otherwise just let go */
  putDown() {
    const { you, sim } = this,
      t = you.held,
      h = sim.ray(you.eye, you.look, (REACH + 0.5) * Math.max(1, you.k), [you, t], HIT.ray);
    you.letGo(false);
    if (t.gone || !h || h.n.y * you.up < 0.75 || h.what === t) return;
    const up = Math.abs(rot(t.rot, V(0, 1, 0)).y) > 0.7 ? t.half.y : Math.min(t.half.x, t.half.z),
      p = V(h.p.x, h.p.y + you.up * (up + 0.015), h.p.z),
      gap = Math.hypot(p.x - you.p.x, p.z - you.p.z) - Math.max(t.half.x, t.half.z);
    if (gap < 0.34 * you.k && Math.abs(p.y - you.p.y - you.tall / 2) < you.tall / 2 + up) return;
    t.body.setTranslation(p, true);
    t.body.setLinvel(V(), true);
    t.body.setAngvel(V(), true);
  }
  nearThing() {
    const { you, sim } = this,
      o = you.eye,
      d = you.look;
    let best = null,
      bs = 0.09;
    for (const t of [...sim.things, ...sim.fixtures]) {
      if (t.held || (!t.spec && !t.use)) continue;
      const v = sub(t.pos, o),
        dist = len(v);
      if (dist > REACH) continue;
      const s = 1 - dot(unit(v), d);
      if (s < bs) {
        bs = s;
        best = t;
      }
    }
    return best;
  }

  // ------------------------------------------------------------------ being caught, and starting again from the last safe place
  safe(name, p, yaw) {
    this.spot = { name, p: V(p.x, p.y, p.z), yaw };
  }
  out(why) {
    if (this.busy) return;
    this.busy = true;
    this.caught++;
    if (this.you.held) this.you.letGo();
    this.you.drop();
    this.view.out(why);
    this.run(this.wake(why));
  }
  *wake(why) {
    yield 1.1;
    const { you } = this;
    if (you.word) {
      const w = you.take();
      this.give(w);
      this.view.selfWord(null);
    }
    you.k = you.kTo = 1;
    you.up = 1;
    you.tune();
    you.col.setShape(new this.R.Capsule(1.75 / 2 - 0.29, 0.29));
    you.place(this.spot.p, this.spot.yaw);
    you.pitch = 0;
    this.man?.home();
    yield 0.35;
    this.view.wake(why);
    this.busy = false;
    this.tell('wake', why);
  }

  // ------------------------------------------------------------------ the story's clock. scripts are generators: yield seconds, a function to wait for, or a line to be spoken
  run(gen) {
    const s = { gen, wait: 0, until: null };
    this.scripts.push(s);
    this.stepScript(s, 0);
    return s;
  }
  stepScript(s, dt) {
    if (s.done) return;
    if (s.wait > 0) {
      s.wait -= dt;
      if (s.wait > 0) return;
    }
    if (s.until) {
      if (!s.until()) return;
      s.until = null;
    }
    for (let i = 0; i < 50; i++) {
      const r = s.gen.next();
      if (r.done) {
        s.done = true;
        return;
      }
      const v = r.value;
      if (typeof v === 'number') {
        s.wait = v;
        return;
      }
      if (typeof v === 'function') {
        if (!v()) {
          s.until = v;
          return;
        }
      } else if (Array.isArray(v)) {
        const k = v.map(g => this.run(g));
        s.until = () => k.every(q => q.done);
        if (!s.until()) return;
        s.until = null;
      }
    }
  }
  /** speak. returns something a script can wait for */
  say(id, { now = false, once = false } = {}) {
    const l = this.lines[id];
    if (!l) {
      if (typeof console !== 'undefined') console.warn('no line', id);
      return () => true;
    }
    if (once && this.heardIds.has(id)) return () => true;
    this.heardIds.add(id);
    const e = { id, who: l[0], text: l[1], dur: l[2] || 0.8 + l[1].length * 0.062, done: false };
    if (now) {
      this.queue = [];
      if (this.speaking) {
        this.speaking.done = true;
        this.view.hush();
        this.speaking = null;
      }
    }
    this.queue.push(e);
    return () => e.done;
  }
  /** a small remark, only if nobody is talking */
  remark(id) {
    if (this.speaking || this.queue.length || this.heardIds.has(id)) return false;
    this.say(id);
    return true;
  }
  talk(dt) {
    const s = this.speaking;
    if (s) {
      s.left -= dt;
      if (s.left > 0) return;
      s.done = true;
      this.speaking = null;
      this.view.quiet(s);
      this.gap = 0.28;
      return;
    }
    if (this.gap > 0) {
      this.gap -= dt;
      return;
    }
    if (this.queue.length) {
      const n = (this.speaking = this.queue.shift());
      n.left = n.dur;
      this.view.speak(n);
    }
  }
  setGoal(t) {
    if (this.goal !== t) {
      this.goal = t;
      this.view.goal(t);
      this.hintAt = this.time;
    }
  }
  tell(what, ...a) {
    this.chapter?.heard?.(this, what, ...a);
  }
  /** a box in the air that does something when you walk into it */
  area(lo, hi, fn, again = false) {
    const a = { lo, hi, fn, again, in: false };
    this.areas.push(a);
    return a;
  }

  // ------------------------------------------------------------------ one sixtieth of a second
  tick(input) {
    this.time += STEP;
    const dt = STEP,
      { you, sim } = this;
    if (!sim) return;
    const inp = this.busy || this.frozenYou ? { x: 0, z: 0 } : input;
    you.tick(dt, inp);
    sim.step();
    this.man?.tick(dt);
    this.talk(dt);
    for (const s of [...this.scripts]) this.stepScript(s, dt);
    this.scripts = this.scripts.filter(s => !s.done);
    const p = you.p;
    for (const a of [...this.areas]) {
      const i = p.x > a.lo.x && p.x < a.hi.x && p.y > a.lo.y && p.y < a.hi.y && p.z > a.lo.z && p.z < a.hi.z;
      if (i && !a.in && !this.busy) {
        if (!a.again) this.areas = this.areas.filter(q => q !== a);
        a.fn();
      }
      a.in = i;
    }
    if ((p.y < -12 || p.y > 32) && !this.busy) this.out('fell');
    this.chapter?.tick?.(this, dt);
  }
}
export { WORDS, STEP };
