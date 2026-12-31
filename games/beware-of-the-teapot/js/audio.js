// Every sound is made on the spot from tones and noise, so there is nothing to load.

const LOUD = 2.5;

export class Sound {
  constructor() { this.on = true; this.ctx = null; this.last = {}; this.tink = 0; }

  // browsers only allow sound after a click or a tap
  wake() {
    if (this.ctx) { if (this.ctx.state === 'suspended') this.ctx.resume(); return; }
    const C = window.AudioContext || window.webkitAudioContext; if (!C) return;
    try { this.ctx = new C(); } catch { return; }
    const c = this.ctx; this.out = c.createGain(); this.out.gain.value = this.on ? LOUD : 0;
    const squash = c.createDynamicsCompressor(); squash.threshold.value = -14; squash.knee.value = 10; squash.ratio.value = 7; squash.attack.value = .002; squash.release.value = .16; this.out.connect(squash); squash.connect(c.destination);
    const n = c.sampleRate, b = this.hiss = c.createBuffer(1, n * 2, n), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    // a small tiled room
    const ir = c.createBuffer(2, n * .55, n); for (let k = 0; k < 2; k++) { const x = ir.getChannelData(k); for (let i = 0; i < x.length; i++) x[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / x.length, 3.2); }
    const room = c.createConvolver(); room.buffer = ir; this.wet = c.createGain(); this.wet.gain.value = .22; this.wet.connect(room); room.connect(this.out);
    this.hum();
  }
  set(on) { this.on = on; if (this.ctx) this.out.gain.setTargetAtTime(on ? LOUD : 0, this.ctx.currentTime, .03); }
  rest(sleeping) { if (this.ctx) sleeping ? this.ctx.suspend() : this.ctx.resume(); }

  // ---- building blocks
  tone(f0, f1, dur, vol, { type = 'sine', at = 0, attack = .004, bend = 'exp', wet = 1, trem = 0, tremF = 0 } = {}) {
    const c = this.ctx; if (!c || !this.on) return; const t = c.currentTime + at, o = c.createOscillator(), g = c.createGain(); o.type = type;
    o.frequency.setValueAtTime(f0, t); bend === 'exp' ? o.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t + dur) : o.frequency.linearRampToValueAtTime(f1, t + dur);
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + attack); g.gain.exponentialRampToValueAtTime(.0001, t + dur);
    if (trem) { const l = c.createOscillator(), lg = c.createGain(); l.frequency.value = tremF; lg.gain.value = trem; l.connect(lg); lg.connect(o.frequency); l.start(t); l.stop(t + dur); }
    o.connect(g); g.connect(this.out); if (wet) g.connect(this.wet); o.start(t); o.stop(t + dur + .02);
  }
  noise(dur, vol, { type = 'bandpass', f0 = 1000, f1 = f0, q = 1, at = 0, attack = .003, wet = 1, chop = 0 } = {}) {
    const c = this.ctx; if (!c || !this.on) return; const t = c.currentTime + at, s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain(); s.buffer = this.hiss; s.loop = true;
    f.type = type; f.Q.value = q; f.frequency.setValueAtTime(f0, t); f.frequency.exponentialRampToValueAtTime(f1, t + dur);
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + attack); g.gain.exponentialRampToValueAtTime(.0001, t + dur); s.connect(f); f.connect(g);
    let end = g; if (chop) { const a = c.createGain(), l = c.createOscillator(), lg = c.createGain(); a.gain.value = .5; l.type = 'square'; l.frequency.value = chop; lg.gain.value = .5; l.connect(lg); lg.connect(a.gain); l.start(t); l.stop(t + dur); g.connect(a); end = a; }
    end.connect(this.out); if (wet) end.connect(this.wet); s.start(t, Math.random()); s.stop(t + dur + .02);
  }
  gate(key, gap) { const n = performance.now() / 1000; if (n - (this.last[key] || 0) < gap) return false; this.last[key] = n; return true; }

  // the fridge, far-off crickets, a clock
  hum() {
    const c = this.ctx, g = c.createGain(); g.gain.value = .0022; for (const [f, v] of [[50, 1], [100, .5], [151, .16]]) { const o = c.createOscillator(), q = c.createGain(); o.frequency.value = f; q.gain.value = v; o.connect(q); q.connect(g); o.start(); } g.connect(this.out);
    const chirp = () => { if (this.on && c.state === 'running' && !this.day) { const n = 3 + Math.floor(Math.random() * 3), f = 4100 + Math.random() * 500, v = .002 + Math.random() * .003; for (let i = 0; i < n; i++) this.tone(f, f * .985, .035, v, { at: i * .062 }); } this.cricket = setTimeout(chirp, 700 + Math.random() * 2600); }; chirp();
    let k = 0; this.clock = setInterval(() => { if (this.on && c.state === 'running') { k ^= 1; this.noise(.018, .012, { f0: k ? 2300 : 1800, q: 9 }); } }, 1000);
  }

  ui(k) {
    if (k === 'click') { this.noise(.02, .3, { f0: 2600, q: 2.4 }); this.tone(900, 500, .035, .08, { type: 'square' }); }
    if (k === 'no') { this.tone(210, 150, .12, .12, { type: 'triangle' }); }
    if (k === 'lift') this.tone(500, 760, .07, .11);
    if (k === 'lamp') { this.noise(.014, .5, { f0: 3200, q: 1.6 }); this.noise(.018, .42, { f0: 1700, q: 2, at: .05 }); }
    if (k === 'magnet') { this.noise(.03, .4, { f0: 1500, q: 4 }); this.tone(320, 120, .09, .22); }
  }

  play(e, game) {
    if (!this.ctx || !this.on) return;
    switch (e.k) {
      case 'snap': if (this.gate('snap', .05)) { const p = .9 + Math.random() * .2; this.noise(.035, .34, { f0: 1500 * p, q: 1.6 }); this.tone(230 * p, 90, .09, .26, { type: 'triangle' }); this.noise(.03, .16, { f0: 3400 * p, q: 3, at: .012 }); } break;
      case 'stomp': if (this.gate('stomp', .08)) { this.tone(118, 34, .38, .62); this.noise(.22, .3, { type: 'lowpass', f0: 520, f1: 90 }); if (Math.random() < .3) this.tone(310, 520, .34, .05, { type: 'sawtooth', attack: .06, at: .04, trem: 18, tremF: 26 }); } break;
      case 'hiss': if (this.gate('hiss', 1.3)) this.noise(.5, .045, { type: 'highpass', f0: 4200, f1: 6800, attack: .09 }); break;
      case 'grab': if (this.gate('grab', .2)) { this.tone(420, 120, .26, .16, { trem: 60, tremF: 17 }); this.noise(.2, .14, { f0: 500, f1: 1500, q: 5 }); } break;
      case 'bat': if (this.gate('bat', .12)) { this.noise(.26, .3, { f0: 900, f1: 1700, q: 1.2, chop: 24 }); this.tone(5200, 6400, .06, .03); } break;
      case 'nip': if (this.gate('nip', .06)) { this.tone(3100, 2100, .06, .09, { type: 'triangle' }); this.noise(.03, .3, { f0: 2700, q: 2.4 }); } break;
      case 'charge': if (this.gate('charge', .15)) { for (let i = 0; i < 6; i++) { this.tone(130 - i * 6, 48, .1, .34 - i * .02, { at: i * .085 + (i % 2) * .018 }); this.noise(.04, .13, { f0: 480, q: 1.5, at: i * .085 + (i % 2) * .018 }); } this.noise(.55, .14, { f0: 300, f1: 1500, q: .8, attack: .12 }); } break;
      case 'gore': if (this.gate('gore', .05)) { this.noise(.05, .2, { f0: 900, q: 1.4 }); this.tone(190, 80, .1, .16, { type: 'triangle' }); } break;
      case 'boo': if (this.gate('boo', .045)) this.tone(640 + Math.random() * 240, 1150, .065, .05); break;
      case 'panic': {
        if (!this.gate('panic' + (e.c.type === 'ant' ? '' : e.c.id), .035)) break;
        const base = { ant: 1500, beetle: 760, roach: 1050, moth: 1900, firefly: 2100, mouse: 1250, rat: 330 }[e.c.type], n = Math.min(e.chain.n, 26), f = base * (1 + n * .035) * (.94 + Math.random() * .12), big = e.c.type === 'mouse' || e.c.type === 'rat';
        this.tone(f, f * 1.7, .06, .085, { type: 'triangle' }); this.tone(f * 1.7, f * .9, big ? .5 : .12, .09, { type: big ? 'sawtooth' : 'triangle', at: .055, trem: big ? 90 : 0, tremF: 21 });
        if (e.c.type === 'rat') { this.tone(420, 90, 1.5, .28, { type: 'sawtooth', trem: 60, tremF: 13, at: .1 }); this.noise(1.2, .3, { type: 'lowpass', f0: 900, f1: 120, at: .1 }); }
        break;
      }
      case 'steal': this.noise(.05, .3, { f0: 1100, q: 1.2 }); this.noise(.06, .26, { f0: 800, q: 1.2, at: .1 }); this.tone(420, 250, .18, .1, { type: 'triangle', at: .02 }); break;
      case 'drop': this.tone(380, 900, .16, .14, { type: 'triangle' }); this.tone(700, 1250, .12, .08, { at: .12 }); this.tone(1900, 1900, .3, .05, { at: .5 }); break;
      case 'gone': this.tone(330, 110, .55, .22, { type: 'triangle' }); this.tone(220, 73, .6, .12, { type: 'sine', at: .06 }); break;
      case 'place': { const t = e.thing.type; if (t === 'teapot' || t === 'spoon' || t === 'candle') { this.tone(1450, 1400, .3, .12); this.tone(2370, 2300, .2, .06); } else if (t === 'scissors' || t === 'whisk') { this.tone(2900, 2850, .24, .06); this.tone(4300, 4200, .16, .03); this.noise(.03, .16, { f0: 4000, q: 2 }); } else if (t === 'twigs') { this.tone(1900, 1880, .34, .1); } this.tone(200, 90, .1, .3); this.noise(.03, .2, { f0: 700, q: 1 }); break; }
      case 'move': this.tone(200, 90, .09, .26); this.noise(.03, .16, { f0: 700, q: 1 }); break;
      case 'sell': this.tone(520, 300, .12, .12, { type: 'triangle' }); for (let i = 0; i < 4; i++) this.tone(1800 + i * 190, 1800 + i * 190, .09, .04, { at: .05 + i * .045 }); break;
      case 'upgrade': this.tone(180, 420, .4, .16, { type: 'sawtooth', attack: .05 }); this.noise(.5, .1, { f0: 500, f1: 3400, q: 1.5, attack: .1 }); for (let i = 0; i < 3; i++) this.tone([900, 1350, 1800][i], [900, 1350, 1800][i], .4, .05, { at: .16 + i * .06 }); break;
      case 'wave': this.ui('lamp'); for (let i = 0; i < 7; i++) this.noise(.024, .3, { f0: 1500 + Math.random() * 900, q: 4, at: .3 + i * .07 }); break;
      case 'waveEnd': this.tone(784, 784, .5, .1); this.tone(1175, 1175, .7, .09, { at: .14 }); break;
      case 'catStalk': this.tone(260, 420, .16, .13, { type: 'sawtooth', attack: .04, trem: 14, tremF: 24 }); this.tone(420, 300, .3, .13, { type: 'sawtooth', at: .15, trem: 14, tremF: 24 }); break;
      case 'catLock': this.noise(.42, .34, { type: 'lowpass', f0: 260, f1: 900, attack: .16, chop: 11 }); break;
      case 'slam': this.tone(90, 28, .5, .8); this.noise(.3, .5, { type: 'lowpass', f0: 900, f1: 120 }); if (e.things.length) for (let i = 0; i < 6; i++) this.tone(1500 + Math.random() * 2200, 1400, .3, .05, { at: .04 + Math.random() * .25 }); break;
      case 'stand': this.tone(1300, 1700, .1, .11); break;
      case 'won': this.dawn(); break;
      case 'lost': for (let i = 0; i < 7; i++) this.noise(.06, .3 - i * .02, { f0: 700 + Math.random() * 700, q: 1.2, at: i * .16 }); this.tone(300, 80, 1.1, .2, { type: 'triangle', at: 1.1 }); break;
    }
  }
  sugar() { if (!this.gate('sugar', .028)) return; const n = performance.now(); this.tink = n - (this.tinkAt || 0) < 420 ? Math.min(14, this.tink + 1) : 0; this.tinkAt = n; const f = 1750 * Math.pow(1.045, this.tink); this.tone(f, f * .995, .12, .075); }
  dawn() { this.day = true; for (let b = 0; b < 9; b++) { const at = .5 + b * .42 + Math.random() * .3, f = 2300 + Math.random() * 1700, n = 2 + Math.floor(Math.random() * 4); for (let i = 0; i < n; i++) this.tone(f * (1 + Math.random() * .2), f * (.8 + Math.random() * .6), .09, .03, { at: at + i * .11 }); } this.tone(523, 523, 1.6, .07, { at: .1, attack: .2 }); this.tone(659, 659, 1.6, .06, { at: .3, attack: .2 }); this.tone(784, 784, 1.9, .06, { at: .5, attack: .2 }); }
}
