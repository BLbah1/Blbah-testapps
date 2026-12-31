// What you hear: the rooms, your boots, the gun, the loudspeaker, the fish, the cat. There is no music.
import { SHOTS, LOOPS } from './sounds.js';
import { VOICES } from './voices.js';

// how loud each room sound is in each place
const PLACES = {
  park: { rain: 0.5, breeze: 0.14, neon: 0.03 },
  lobby: { roof: 0.24, neon: 0.07, fridge: 0.06 },
  hall: { fridge: 0.2, roof: 0.1, neon: 0.05, air: 0.1 },
  frozen: { fridge: 0.3, air: 0.24 },
  fresh: { fridge: 0.22, air: 0.2, drips: 0.12 },
  toys: { air: 0.26, neon: 0.06, lamp: 0.06 },
  ware: { air: 0.3, deep: 0.42, drips: 0.28 },
  office: { lamp: 0.12, clock: 0.34, air: 0.1 },
  lit: { lamp: 0.08, fridge: 0.13, air: 0.1 },
  dawn: { birds: 0.42, breeze: 0.3 },
};
// how big each place sounds: how much comes back from the walls, and for how long
const ECHO = {
  park: [0.03, 0.5],
  lobby: [0.13, 0.7],
  hall: [0.2, 1.4],
  frozen: [0.16, 0.9],
  fresh: [0.16, 0.9],
  toys: [0.14, 1.0],
  ware: [0.3, 2.1],
  office: [0.07, 0.35],
  lit: [0.16, 1.3],
  dawn: [0.02, 0.4],
};
const LOUD = {
  tick: 0.5,
  ui: 0.6,
  goal: 0.5,
  peel: 0.8,
  stick: 0.75,
  slap: 0.7,
  jump: 0.6,
  land: 0.8,
  boing: 0.8,
  boing2: 0.6,
  crash: 1,
  smash: 0.8,
  glass: 1,
  thoomp: 0.95,
  dingdong: 0.42,
  beep: 0.5,
  meow: 0.7,
  mrrp: 0.7,
  ride: 0.5,
  belt: 0.5,
  rumble: 1,
  party: 0.7,
};
const FEEL = {
  card: 'card',
  foam: 'card',
  flour: 'soft',
  soft: 'soft',
  tin: 'tin',
  plastic: 'plastic',
  ball: 'plastic',
  wood: 'plastic',
  metal: 'metal',
  china: 'plastic',
  trolley: 'metal',
};
const rnd = (a, b) => a + Math.random() * (b - a);

export class Sound {
  constructor(set) {
    this.set = set;
    this.ctx = null;
    this.buf = {};
    this.raw = {};
    this.loops = {};
    this.where = 'park';
    this.foot = 0;
    this.now = null;
    this.stepT = 0;
  }
  get(name) {
    return (this.raw[name] ||= fetch(`s/${name}.mp3`)
      .then(r => (r.ok ? r.arrayBuffer() : null))
      .catch(() => null));
  }
  /** fetch what will be needed soon. nothing can be played before the first click, so there is no hurry */
  load() {
    this.get('all');
    for (const n of ['rain', 'breeze', 'neon', 'roof', 'fridge', 'air']) this.get(n);
  }
  /** the next chapter's voices and room sounds, fetched early */
  soon(part, place) {
    this.get('v_' + part);
    for (const n of Object.keys(PLACES[place] || {})) this.get(n);
  }
  async sound(name) {
    if (this.buf[name]) return this.buf[name];
    if (!this.ctx) return null;
    const b = await this.get(name);
    if (!b) return null;
    try {
      return (this.buf[name] ||= await this.ctx.decodeAudioData(b.slice(0)));
    } catch {
      return null;
    }
  }
  /** the voices for one chapter */
  chapter(name) {
    this.part = name;
    const want = ['v_all', 'v_' + name];
    for (const k of Object.keys(this.raw))
      if (/^v_/.test(k) && !want.includes(k)) {
        delete this.buf[k];
        delete this.raw[k];
      }
    for (const k of want) if (Object.values(VOICES).some(v => v[0] === k)) this.ctx ? this.sound(k) : this.get(k);
  }
  /** browsers only let a page make noise after a click */
  wake() {
    if (this.ctx) {
      if (this.ctx.state === 'suspended' && !this.held) this.ctx.resume();
      return;
    }
    const C = globalThis.AudioContext || globalThis.webkitAudioContext;
    if (!C) return;
    try {
      this.ctx = new C({ latencyHint: 'interactive' });
    } catch {
      return;
    }
    const c = this.ctx,
      g = (v, to) => {
        const n = c.createGain();
        n.gain.value = v;
        n.connect(to);
        return n;
      };
    const lim = c.createDynamicsCompressor();
    lim.threshold.value = -9;
    lim.ratio.value = 8;
    lim.attack.value = 0.003;
    lim.release.value = 0.16;
    lim.connect(c.destination);
    this.main = g(0, lim);
    this.rev = c.createConvolver();
    this.wet = g(0, this.main);
    this.rev.connect(this.wet);
    this.fx = g(1, this.main);
    this.fx.connect(this.rev);
    this.amb = g(1, this.main);
    this.talk = g(1, this.main);
    this.level();
    this.echo(this.where);
    this.sound('all');
    this.chapter(this.part || 'hall');
    this.place(this.where, true);
  }
  level() {
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    this.main.gain.setTargetAtTime(this.set.vol * 1.1, t, 0.05);
    this.talk.gain.setTargetAtTime(this.set.voice * 1.15, t, 0.05);
  }
  pause(on) {
    this.held = on;
    if (!this.ctx) return;
    if (on) this.ctx.suspend();
    else this.ctx.resume();
  }
  echo(name) {
    const [k, s] = ECHO[name] || ECHO.hall,
      c = this.ctx,
      n = Math.floor(c.sampleRate * s),
      b = c.createBuffer(2, n, c.sampleRate);
    for (let q = 0; q < 2; q++) {
      const d = b.getChannelData(q);
      let l = 0;
      for (let i = 0; i < n; i++) {
        const t = i / n,
          x = (Math.random() * 2 - 1) * (1 - t) ** 3.2 * Math.min(1, i / (c.sampleRate * 0.012));
        l += (x - l) * (0.62 - 0.4 * t);
        d[i] = l;
      }
    }
    this.rev.buffer = b;
    this.wet.gain.setTargetAtTime(k * 2.4, c.currentTime, 0.2);
  }
  /** walk into another place: its sounds come up, the old ones go down */
  place(name, now) {
    if (!PLACES[name]) name = 'hall';
    if (this.where === name && !now) return;
    this.where = name;
    if (!this.ctx) return;
    if (!now) this.echo(name);
    for (const [n, l] of Object.entries(this.loops)) if (l.room && !PLACES[name][n]) this.to(l, 0);
    for (const [n, v] of Object.entries(PLACES[name])) this.loop(n, v, { room: true });
  }
  to(l, v, s = 0.5) {
    if (l.v === v) return;
    l.v = v;
    l.g.gain.setTargetAtTime(v, this.ctx.currentTime, s);
  }
  /** a sound that goes round and round. at: a place it comes from */
  loop(name, v, { room = false, at = null, rate = 1, s = 0.5 } = {}) {
    if (!this.ctx) return null;
    let l = this.loops[name];
    if (!l) {
      if (!v) return null;
      l = this.loops[name] = { v: -1, room, src: [] };
      const c = this.ctx;
      l.g = c.createGain();
      l.g.gain.value = 0;
      if (at) {
        l.pan = this.spot(at, 2.2);
        l.g.connect(l.pan);
        l.pan.connect(this.fx);
      } else l.g.connect(room ? this.amb : this.fx);
      this.sound(name).then(b => {
        if (!b) return;
        const P = LOOPS[name];
        for (const side of at ? [0] : [-1, 1]) {
          const q = c.createBufferSource();
          q.buffer = b;
          q.loop = true;
          q.loopStart = 0.2;
          q.loopEnd = 0.2 + P;
          q.playbackRate.value = l.rate || rate;
          let out = l.g;
          if (side && c.createStereoPanner) {
            const p = c.createStereoPanner();
            p.pan.value = side * 0.7;
            p.connect(l.g);
            out = p;
          }
          q.connect(out);
          q.start(0, 0.2 + Math.random() * P);
          l.src.push(q);
        }
      });
    }
    l.rate = rate;
    for (const q of l.src) if (Math.abs(q.playbackRate.value - rate) > 0.01) q.playbackRate.setTargetAtTime(rate, this.ctx.currentTime, 0.1);
    if (at && l.pan) this.put(l.pan, at);
    this.to(l, v, s);
    return l;
  }
  spot(p, ref = 1.7) {
    const n = this.ctx.createPanner();
    n.panningModel = 'equalpower';
    n.distanceModel = 'inverse';
    n.refDistance = ref;
    n.rolloffFactor = 1.05;
    n.maxDistance = 60;
    this.put(n, p, true);
    return n;
  }
  put(n, p, now) {
    const t = this.ctx.currentTime;
    if (n.positionX) {
      if (now) {
        n.positionX.value = p.x;
        n.positionY.value = p.y;
        n.positionZ.value = p.z;
      } else {
        n.positionX.setTargetAtTime(p.x, t, 0.03);
        n.positionY.setTargetAtTime(p.y, t, 0.03);
        n.positionZ.setTargetAtTime(p.z, t, 0.03);
      }
    } else n.setPosition(p.x, p.y, p.z);
  }
  /** one sound, once */
  play(name, { at = null, k = 1, kind = null, soft = false, rate = 1, v = 1 } = {}) {
    if (!this.ctx || this.quietT > 0) return;
    if (name === 'lifthum') return void this.loop('motor', 0.34, { s: 0.15 });
    if (name === 'liftstop') this.loop('motor', 0, { s: 0.08 });
    if (name === 'purr') return void this.loop('purr', 0.62, { s: 0.4 });
    if (name === 'purrstop') return void this.loop('purr', 0, { s: 0.3 });
    if (name === 'grab') name = 'grab_' + (FEEL[kind] || 'card');
    let r = rate * rnd(0.96, 1.04);
    if (name === 'meow') {
      if (soft || Math.random() < 0.4) name = Math.random() < 0.55 ? 'meow2' : 'meow';
      r = rnd(0.88, 1.1) * (soft ? k : 1);
      v *= soft ? rnd(0.3, 0.8) : 1;
    } else if (name === 'land') {
      v *= Math.min(1, 0.25 + k);
      r *= 1.12 - k * 0.2;
    } else if (['dingdong', 'beep', 'chime', 'thoomp', 'lightson', 'lightsout', 'belt'].includes(name)) r = 1;
    const s = SHOTS[name],
      b = this.buf.all;
    if (!s || !b) return;
    const c = this.ctx,
      q = c.createBufferSource(),
      g = c.createGain();
    q.buffer = b;
    q.playbackRate.value = r;
    g.gain.value = (LOUD[name] ?? 0.7) * v;
    q.connect(g);
    if (at) {
      const p = this.spot(at, 2.4);
      g.connect(p);
      p.connect(this.fx);
    } else g.connect(this.fx);
    q.start(0, s[0], s[1] / 1 + 0.02);
    q.onended = () => {
      q.disconnect();
      g.disconnect();
    };
    return q;
  }
  /** somebody speaks. the words are on the screen as well */
  voice(line) {
    this.hush();
    const v = VOICES[line.id];
    if (!v || !this.ctx || !(this.set.voice > 0)) return;
    const turn = (this.turn = (this.turn || 0) + 1),
      t0 = this.ctx.currentTime;
    this.sound(v[0]).then(b => {
      if (!b || turn !== this.turn) return;
      const c = this.ctx,
        late = c.currentTime - t0;
      if (late > v[2] * 0.6) return;
      const q = c.createBufferSource(),
        g = c.createGain();
      q.buffer = b;
      g.gain.value = 1;
      q.connect(g);
      let out = g;
      if (line.who === 'F' && c.createStereoPanner) {
        const p = c.createStereoPanner();
        p.pan.value = this.fishPan ?? -0.28;
        g.connect(p);
        out = p;
      }
      out.connect(this.talk);
      if (line.who !== 'M') {
        const w = c.createGain();
        w.gain.value = 0.35;
        out.connect(w);
        w.connect(this.rev);
      }
      q.start(0, v[1], v[2]);
      this.now = { q, g };
    });
    this.amb.gain.setTargetAtTime(0.62, this.ctx.currentTime, 0.12);
  }
  hush() {
    this.turn = (this.turn || 0) + 1;
    if (this.ctx) this.amb.gain.setTargetAtTime(1, this.ctx.currentTime, 0.6);
    const n = this.now;
    this.now = null;
    if (!n) return;
    n.g.gain.setTargetAtTime(0, this.ctx.currentTime, 0.03);
    setTimeout(() => {
      try {
        n.q.stop();
      } catch {
        /* already over */
      }
    }, 200);
  }
  /** your boots. what are you walking on? */
  step(g) {
    if (!this.ctx) return;
    const y = g.you,
      u = y.under,
      sp = y.stepped;
    let k = 'floor';
    if (u?.spec)
      k =
        { card: 'card', foam: 'card', tin: 'tin', metal: 'metal', plastic: 'card', wood: 'wood', soft: 'soft', ball: 'soft' }[u.spec.snd] ||
        (u.spec.wheels ? 'metal' : 'card');
    else if (u && !u.still) k = 'metal';
    else {
      const t = u?.tag,
        w = this.where;
      if (t === 5 || w === 'park' || (w === 'dawn' && y.p.y < 0.1)) k = 'wet';
      else if (t === 3) k = w === 'ware' ? 'card' : 'tin';
      else if (t === 4) k = 'soft';
      else if (w === 'office') k = 'wood';
      else if (w === 'ware' && y.p.y > 1.4) k = 'wood';
      else if ((w === 'frozen' || w === 'fresh') && Math.random() < 0.45) k = 'ice';
      else if (t === 1) k = 'metal';
    }
    this.foot = (this.foot + 1 + Math.floor(Math.random() * 2)) % 4;
    const small = y.k < 1,
      big = y.k > 1.4;
    this.play('step_' + k + this.foot, {
      v: (sp > 4.4 ? 0.62 : 0.4) * (small ? 0.45 : big ? 1.5 : 1),
      rate: small ? 1.55 : big ? 0.62 : sp > 4.4 ? 1.05 : 1,
    });
    if (big) this.play('thud', { v: 0.5, rate: 0.8 });
  }
  frame(g, dt) {
    this.quietT = Math.max(0, (this.quietT || 0) - dt);
    const c = this.ctx;
    if (!c || !g?.you || c.state !== 'running') return;
    const y = g.you,
      L = c.listener,
      e = y.eye,
      d = y.look,
      t = c.currentTime;
    if (L.positionX) {
      const s = (p, v) => p.setTargetAtTime(v, t, 0.02);
      s(L.positionX, e.x);
      s(L.positionY, e.y);
      s(L.positionZ, e.z);
      s(L.forwardX, d.x);
      s(L.forwardY, d.y);
      s(L.forwardZ, d.z);
      s(L.upX, 0);
      s(L.upY, y.up);
      s(L.upZ, 0);
    } else {
      L.setPosition(e.x, e.y, e.z);
      L.setOrientation(d.x, d.y, d.z, 0, y.up, 0);
    }
    // wind in your ears, from the fan or from falling
    const w = Math.min(1, Math.max((y.windy || 0) / 10, (Math.abs(y.v.y) - 7) / 14));
    this.windK = (this.windK || 0) + (Math.max(0, w) - (this.windK || 0)) * Math.min(1, dt * 5);
    if (this.windK > 0.01 || this.loops.wind) this.loop('wind', this.windK > 0.01 ? +(this.windK * 0.6).toFixed(2) : 0, { s: 0.08 });
    // he is made of card, and the floor is not
    const m = g.man;
    if (m) {
      const on = m.moved > 0 && this.playing !== false && !g.busy;
      if (on || this.loops.scrape)
        this.loop('scrape', on ? 0.75 : 0, {
          at: { x: m.p.x, y: m.p.y + 0.3, z: m.p.z },
          s: on ? 0.03 : 0.06,
          rate: 0.85 + Math.min(0.5, (m.speed || 3) * 0.08),
        });
    } else if (this.loops.scrape) this.to(this.loops.scrape, 0, 0.05);
    const S = g.chapter?.s;
    if (g.chapter?.name === 'frozen' && S)
      this.loop('fan', +(0.75 * (S.speed ?? 1)).toFixed(2), { at: { x: 0, y: 1.9, z: -22.4 }, rate: 0.55 + 0.45 * (S.speed ?? 1), s: 0.2 });
    else if (this.loops.fan) this.to(this.loops.fan, 0, 0.1);
    if (S && S.dark > 0.5 && (this.where === 'toys' || this.where === 'lit')) this.loop('deep', 0.3, { s: 0.6 });
    else if (this.loops.deep && !PLACES[this.where].deep) this.to(this.loops.deep, 0, 0.6);
    this.fishPan = g.hasFish ? -0.28 : 0;
  }
  /** everything that is still going round stops: a new chapter */
  still() {
    for (const n of ['purr', 'motor', 'scrape', 'fan', 'wind', 'deep']) if (this.loops[n]) this.to(this.loops[n], 0, 0.15);
    this.hush();
  }
  end() {
    this.still();
  }
}
