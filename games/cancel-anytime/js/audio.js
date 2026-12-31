// Every sound is made here on the spot. No recordings.

import { Music } from './music.js';

const semi = n => Math.pow(2, n / 12);

export class Sound {
  constructor() { this.on = true; this.tune = true; this.want = null; this.c = null; this.last = {}; this.streak = 0; this.year = 1998; }
  // browsers only allow sound after a tap or a key
  wake() {
    if (this.c) { if (this.c.state !== 'running') this.c.resume().catch(() => {}); return; }
    const A = window.AudioContext || window.webkitAudioContext; if (!A) return; try { this.c = new A(); } catch { return; }
    const c = this.c, all = this.all = c.createGain(), m = this.out = c.createGain(), k = c.createDynamicsCompressor(); all.gain.value = this.on ? 1 : 0; m.gain.value = 2.3; m.connect(all); k.threshold.value = -16; k.ratio.value = 5; k.attack.value = .003; k.release.value = .16; all.connect(k); k.connect(c.destination); this.exit = k;
    const n = c.sampleRate * 2, b = this.hiss = c.createBuffer(1, n, c.sampleRate), d = b.getChannelData(0); for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1;
    this.music = new Music(c, all); this.music.loud = this.tune ? 1 : 0; if (this.want) this.music.scene(this.want, { wait: .7 });
  }
  // the hold music
  scene(name, o) { this.want = name; this.music?.scene(name, o); }
  hold(on) { this.tune = on; this.music?.level(on ? 1 : 0); }
  set(on) { this.on = on; if (this.c) this.all.gain.setTargetAtTime(on ? 1 : 0, this.c.currentTime, .02); }
  rest(hidden) { if (!this.c) return; hidden ? this.c.suspend().catch(() => {}) : this.c.resume().catch(() => {}); }
  env(g, t, a, d, v) { g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(v, t + a); g.gain.exponentialRampToValueAtTime(0.0001, t + a + d); }
  // one note. f to f2 over its length
  note(f, d = .1, v = .2, o = {}) {
    if (!this.c || !this.on) return; const c = this.c, t = c.currentTime + (o.at || 0), n = c.createOscillator(), g = c.createGain(); n.type = o.type || 'sine'; n.frequency.setValueAtTime(f, t); if (o.to) n.frequency.exponentialRampToValueAtTime(o.to, t + (o.glide || d)); if (o.shake) { const l = c.createOscillator(), q = c.createGain(); l.frequency.value = o.shake[0]; q.gain.value = o.shake[1]; l.connect(q); q.connect(n.frequency); l.start(t); l.stop(t + d + .2); }
    this.env(g, t, o.a || .004, d, v); let last = n; if (o.low) { const q = c.createBiquadFilter(); q.type = 'lowpass'; q.frequency.value = o.low; last.connect(q); last = q; } last.connect(g); this.end(g, o); n.start(t); n.stop(t + (o.a || .004) + d + .05);
  }
  // a burst of air
  puff(f, d = .1, v = .2, o = {}) {
    if (!this.c || !this.on) return; const c = this.c, t = c.currentTime + (o.at || 0), s = c.createBufferSource(), q = c.createBiquadFilter(), g = c.createGain(); s.buffer = this.hiss; q.type = o.kind || 'bandpass'; q.Q.value = o.q ?? 1.2; q.frequency.setValueAtTime(f, t); if (o.to) q.frequency.exponentialRampToValueAtTime(o.to, t + d); this.env(g, t, o.a || .002, d, v); s.connect(q); q.connect(g); this.end(g, o); s.start(t, Math.random() * 1.5); s.stop(t + (o.a || 0) + d + .05);
  }
  end(g, o) { if (o.pan !== undefined && this.c.createStereoPanner) { const p = this.c.createStereoPanner(); p.pan.value = Math.max(-.8, Math.min(.8, o.pan)); g.connect(p); p.connect(this.out); } else g.connect(this.out); }
  // don't let the same sound pile up
  busy(k, gap) { const t = performance.now(); if (t - (this.last[k] || 0) < gap) return true; this.last[k] = t; return false; }

  ui(k) {
    const y = this.year; switch (k) {
      case 'click': this.puff(2600, .018, .22); this.note(y === 2007 ? 1300 : y === 2020 ? 520 : 900, .035, .09, { type: y === 1998 ? 'square' : 'sine' }); break;
      case 'lift': this.note(420, .06, .12, { to: 640 }); break;
      case 'place': this.puff(420, .07, .5, { kind: 'lowpass' }); this.note(180, .1, .32, { to: 90 }); this.note(760, .05, .1, { at: .02 }); break;
      case 'update': [0, 4, 7, 12].forEach((n, i) => this.note(523 * semi(n), .11, .11, { at: i * .045, type: 'triangle' })); break;
      case 'sell': this.puff(3200, .16, .16, { to: 900 }); this.note(500, .12, .1, { to: 260 }); break;
      case 'no': this.note(170, .09, .16, { type: 'square', low: 900 }); this.note(150, .12, .16, { type: 'square', low: 900, at: .1 }); break;
      case 'message': if (y === 1998) { this.note(1047, .09, .12, { type: 'square', low: 3000 }); this.note(784, .16, .12, { type: 'square', low: 3000, at: .1 }); } else if (y === 2007) { [0, 5, 9].forEach((n, i) => this.note(784 * semi(n), .16, .13, { at: i * .07 })); } else if (y === 2014) { this.note(1175, .1, .16); this.note(1568, .2, .13, { at: .09 }); } else if (y === 2020) { this.note(330, .16, .22, { to: 440 }); this.note(660, .1, .08, { at: .08 }); } else { [0, 7, 12, 16].forEach((n, i) => this.note(660 * semi(n), .5, .055, { at: i * .05, a: .03 })); } break;
      case 'start': if (y === 1998) { [0, 7, 12].forEach((n, i) => this.note(392 * semi(n), .13, .1, { at: i * .09, type: 'square', low: 2600 })); } else [0, 5, 12].forEach((n, i) => this.note(440 * semi(n), .2, .13, { at: i * .08, type: 'triangle' })); break;
      case 'done': [0, 4, 7, 12].forEach((n, i) => this.note(587 * semi(n), .24, .12, { at: i * .085, type: 'triangle' })); break;
      case 'won': [0, 4, 7, 12, 16, 19, 24].forEach((n, i) => this.note(392 * semi(n), .5, .11, { at: i * .09, type: 'triangle' })); break;
      case 'lost': [0, -2, -5, -9].forEach((n, i) => this.note(392 * semi(n), .34, .16, { at: i * .17, type: 'triangle' })); break;
      case 'modem': { const pad = [[941, 1336], [697, 1209], [770, 1477], [852, 1336], [697, 1477], [770, 1209]]; pad.forEach(([a, b], i) => { this.note(a, .07, .06, { at: i * .1 }); this.note(b, .07, .06, { at: i * .1 }); }); this.note(2100, .42, .05, { at: .75, a: .02 }); this.note(1300, .26, .05, { at: 1.22, type: 'square', low: 2400 }); this.note(2250, .24, .05, { at: 1.5, to: 1100, type: 'sawtooth', low: 3200 }); this.puff(1800, .75, .09, { at: 1.76, q: .5, a: .03 }); this.note(1650, .5, .03, { at: 1.8, shake: [38, 600], type: 'square', low: 3600 }); break; }
    }
  }

  play(e, g) {
    if (!this.c || !this.on) return; const at = e.c || e.t || e.s?.t, pan = at && at.x !== undefined ? (at.x - 10) / 14 : 0;
    switch (e.k) {
      case 'shot': if (e.s.kind === 'puppy') { if (this.busy('dog', 260)) return; this.note(690, .3, .085, { to: 470, shake: [9, 32], a: .03, pan, low: 1900 }); } else { if (this.busy('pop', 45)) return; const f = 520 + Math.random() * 180; this.note(f, .045, .075, { to: f * 1.8, pan }); this.puff(3000, .012, .06, { pan }); } break;
      case 'hit': if (e.by?.type === 'cookie') { if (!this.busy('crunch', 50)) { this.puff(1500, .05, .16, { q: .8, pan }); this.puff(700, .04, .12, { at: .02, pan }); } } else if (e.by?.type === 'puppy') { this.note(330, .2, .1, { to: 220, pan, type: 'triangle' }); } else if (!this.busy('tick', 40)) this.puff(2200, .012, .045, { pan }); break;
      case 'shield': if (!this.busy('tink', 45)) { this.note(1900, .06, .06, { type: 'triangle', pan }); if (e.left === 0) { this.note(900, .16, .12, { to: 300, type: 'triangle', pan }); this.puff(4000, .12, .12, { pan }); } } break;
      case 'quit': { const t = performance.now(); this.streak = t - (this.last.quit || 0) < 520 ? Math.min(14, this.streak + 1) : 0; if (this.busy('quit', 32)) return; const f = 784 * semi([0, 2, 4, 7, 9, 12, 14, 16, 19, 21, 24, 26, 28, 31, 33][this.streak] * .5); this.note(f, .05, .075, { type: 'triangle', pan }); this.note(f * 1.335, .13, .085, { type: 'triangle', at: .045, pan }); break; }
      case 'press': this.puff(1800, .02, .6); this.puff(500, .06, .5, { at: .06, kind: 'lowpass' }); this.note(392, .16, .2, { at: .05, type: 'triangle' }); this.note(294, .34, .22, { at: .2, type: 'triangle' }); [0, 4, 7].forEach((n, i) => this.note(1047 * semi(n), .1, .04, { at: .1 + i * .05 })); break;
      case 'sure': this.note(660, .12, .2); this.note(880, .22, .2, { at: .12 }); break;
      case 'freeze': [1760, 2217, 2637, 3322].forEach((f, i) => this.note(f, .4, .04, { at: i * .025, pan })); this.puff(6000, .3, .07, { to: 1200, pan }); break;
      case 'offer': this.note(170, .34, .22, { to: 340, shake: [22, 60], type: 'triangle', pan }); this.note(466, .24, .055, { at: .05, type: 'sawtooth', low: 1500, to: 494, pan }); this.puff(3500, .12, .12, { pan }); break;
      case 'cookie': this.puff(260, .5, .3, { q: 2, to: 420, a: .05, pan }); break;
      case 'crumbs': for (let i = 0; i < 4; i++) this.puff(1200 + i * 400, .03, .14, { at: i * .028, pan }); break;
      case 'chain': if (this.busy('chain', 70)) return; e.path.forEach((q, i) => i < 7 && this.note(1175 * semi([0, 4, 7, 11, 12, 16, 19][i]), .12, .032, { at: i * .042, pan })); break;
      case 'hold': this.puff(3600, .018, .3, { pan }); this.puff(2600, .018, .26, { at: .07, pan }); this.note(988, .08, .06, { at: .1, pan }); break;
      case 'bot': this.note(1400, .16, .1, { to: 120, type: 'square', low: 2600, pan }); break;
      case 'click': if (!this.busy('clack', 60)) { this.puff(1400, .02, .2, { pan }); this.note(240, .05, .1, { to: 160, pan }); } break;
      case 'point': this.note(740, .07, .1, { pan }); this.note(988, .12, .1, { at: .08, pan }); break;
      case 'dash': this.puff(900, .24, .2, { to: 2600, pan }); break;
      case 'blink': if (!this.busy('blink', 90)) this.note(300, .05, .04, { to: 1200, type: 'square', low: 1800, pan }); break;
      case 'grab': this.puff(300, .08, .5, { kind: 'lowpass' }); this.note(880, .09, .13, { type: 'square', low: 2400, at: .06 }); this.note(880, .09, .13, { type: 'square', low: 2400, at: .2 }); break;
      case 'hide': this.puff(2600, .3, .22, { to: 260 }); this.note(520, .24, .1, { to: 130 }); break;
      case 'unhide': this.puff(300, .2, .2, { to: 2200 }); this.note(240, .12, .14, { to: 520 }); break;
      case 'canHide': this.note(1047, .08, .07); this.note(1568, .14, .06, { at: .07 }); break;
      case 'tired': [0, .26, .52].forEach(a => this.puff(1100, .13, .12, { at: a, a: .05, to: 700 })); break;
      case 'stamp': this.note(95, .3, .7, { to: 38 }); this.puff(240, .16, .6, { kind: 'lowpass' }); this.puff(2400, .05, .2); break;
      case 'y2k': this.note(420, 1.1, .2, { to: 28, type: 'sawtooth', low: 1200 }); this.puff(900, .5, .16, { to: 90 }); break;
      case 'reboot': [0, 7, 12].forEach((n, i) => this.note(330 * semi(n), .2, .13, { at: i * .1, type: 'square', low: 2200 })); break;
      case 'ghost': this.note(620, .3, .09, { to: 1240, shake: [30, 140], pan }); break;
      case 'ghostEnd': this.note(900, .2, .07, { to: 200, shake: [40, 120] }); break;
      case 'reprint': this.puff(2800, .14, .1, { pan }); break;
    }
  }
  step(i) { if (this.busy('step', 60)) return; this.note(i % 2 ? 1050 : 900, .022, .032, { to: 1500, type: 'triangle' }); this.puff(700, .014, .05); }
  pop(i) { const f = 440 * semi(Math.min(30, i)); this.note(f, .07, .12, { to: f * 1.6 }); this.puff(2600, .02, .1); }
  big() { this.puff(1500, .03, .8); this.puff(260, .12, .8, { kind: 'lowpass' }); this.note(110, .5, .5, { to: 55 }); [0, 4, 7, 12, 16].forEach((n, i) => this.note(523 * semi(n), 1.4, .1, { at: .05 + i * .05, type: 'triangle' })); }
}
