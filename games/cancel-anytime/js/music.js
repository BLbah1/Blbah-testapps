// The hold music. One tune, arranged again for every year, because you are always on hold.
// Written for this game and played live, note by note.

const semi = n => Math.pow(2, n / 12), hz = m => 440 * semi(m - 69);

// The tune: sixteen bars, eight steps in each. [step, length, note]
const TUNE = [
  [[0, 3, 76], [3, 3, 79], [6, 2, 76]], [[0, 3, 72], [3, 1, 74], [4, 4, 76]], [[0, 3, 77], [3, 3, 81], [6, 2, 77]], [[0, 3, 74], [3, 1, 76], [4, 2, 77], [6, 2, 74]],
  [[0, 3, 76], [3, 3, 79], [6, 2, 83]], [[0, 3, 84], [3, 1, 83], [4, 2, 81], [6, 2, 79]], [[0, 3, 81], [3, 1, 79], [4, 2, 77], [6, 2, 76]], [[0, 6, 74]],
  [[0, 1, 81], [1, 1, 81], [2, 1, 79], [3, 3, 81], [6, 2, 84]], [[0, 3, 80], [3, 1, 79], [4, 4, 77]], [[0, 1, 79], [1, 1, 79], [2, 1, 77], [3, 3, 79], [6, 2, 83]], [[0, 3, 79], [3, 1, 77], [4, 2, 76], [6, 2, 73]],
  [[0, 2, 74], [2, 2, 77], [4, 2, 81], [6, 2, 84]], [[0, 3, 83], [3, 1, 81], [4, 2, 79], [6, 2, 77]], [[0, 6, 76]], [[4, 1, 67], [5, 1, 69], [6, 1, 71], [7, 1, 74]]
];
// bass note, then the notes of the chord above it
const CM = [36, [52, 55, 59, 64]], AM = [33, [52, 55, 60, 64]], DM = [38, [53, 57, 60, 64]], G7 = [31, [53, 57, 59, 64]], FM = [41, [52, 57, 60, 65]], F6 = [41, [53, 56, 60, 62]], EM = [40, [52, 55, 59, 62]], A7 = [33, [52, 55, 61, 64]], GS = [31, [53, 57, 60, 62]];
const CHORDS = [CM, AM, DM, G7, CM, AM, FM, G7, FM, F6, EM, A7, DM, G7, CM, GS];
const SCALE = [0, 2, 4, 5, 7, 9, 11];

// ---- the instruments ----
class Band {
  constructor(c, out) {
    this.c = c; const g = v => { const n = c.createGain(); n.gain.value = v; return n; };
    this.all = g(1); this.door = c.createBiquadFilter(); this.door.type = 'lowpass'; this.door.frequency.value = 18000; this.door.Q.value = .4; this.all.connect(this.door); this.door.connect(out);
    this.lead = g(1); this.comp = g(1); this.drum = g(1); for (const b of [this.lead, this.comp, this.drum]) b.connect(this.all);
    const n = c.sampleRate, b = this.hiss = c.createBuffer(1, n, n), d = b.getChannelData(0); let s = 12345; for (let i = 0; i < n; i++) { s = (s * 16807) % 2147483647; d[i] = s / 1073741823 - 1; }
  }
  // a small telephone speaker
  phone(to) { const c = this.c, a = c.createBiquadFilter(), b = c.createBiquadFilter(); a.type = 'highpass'; a.frequency.value = 260; b.type = 'lowpass'; b.frequency.value = 3300; this.all.disconnect(); this.all.connect(a); a.connect(b); b.connect(this.door); }
  // one note. hold: stays until its time is up. Otherwise it is struck and dies away.
  tone(bus, t, f, d, v, o = {}) {
    const c = this.c, g = c.createGain(), a = o.a ?? .004, r = o.r ?? .08; let head = g; g.gain.setValueAtTime(.0001, t);
    if (o.hold) { g.gain.linearRampToValueAtTime(v, t + a); g.gain.setValueAtTime(v, Math.max(t + a, t + d - r)); g.gain.linearRampToValueAtTime(.0001, t + Math.max(a, d - r) + r); } else { g.gain.linearRampToValueAtTime(v, t + a); g.gain.exponentialRampToValueAtTime(.0001, t + a + d); }
    const end = t + a + d + r + .02; if (o.low) { const q = c.createBiquadFilter(); q.type = 'lowpass'; q.Q.value = o.q ?? .7; q.frequency.setValueAtTime(o.low, t); if (o.shut) q.frequency.exponentialRampToValueAtTime(o.shut, t + d); q.connect(g); head = q; }
    for (const [ratio, gain, type] of o.parts || [[1, 1, o.w || 'triangle']]) { const n = c.createOscillator(), k = c.createGain(); n.type = type || 'sine'; n.frequency.setValueAtTime(f * ratio, t); if (o.det) n.detune.value = o.det * (ratio > 1 ? -1 : 1); if (o.from) { n.frequency.setValueAtTime(f * ratio * o.from, t); n.frequency.exponentialRampToValueAtTime(f * ratio, t + .05); } if (o.vib) { const l = c.createOscillator(), q = c.createGain(); l.frequency.value = o.vib[0]; q.gain.setValueAtTime(0, t); q.gain.linearRampToValueAtTime(f * ratio * o.vib[1], t + Math.min(.3, d)); l.connect(q); q.connect(n.frequency); l.start(t); l.stop(end); } k.gain.value = gain; n.connect(k); k.connect(head); n.start(t); n.stop(end); }
    if (o.pan) { const p = c.createStereoPanner(); p.pan.value = o.pan; g.connect(p); p.connect(this[bus]); } else g.connect(this[bus]);
  }
  air(bus, t, f, d, v, kind = 'bandpass', q = 1) { const c = this.c, s = c.createBufferSource(), k = c.createBiquadFilter(), g = c.createGain(); s.buffer = this.hiss; s.loop = true; k.type = kind; k.frequency.value = f; k.Q.value = q; g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.0001, t + d); s.connect(k); k.connect(g); g.connect(this[bus]); s.start(t, (t * 7.31) % .9); s.stop(t + d + .02); }
  kick(t, v = 1, f = 118) { const c = this.c, n = c.createOscillator(), g = c.createGain(); n.frequency.setValueAtTime(f, t); n.frequency.exponentialRampToValueAtTime(f * .4, t + .1); g.gain.setValueAtTime(.34 * v, t); g.gain.exponentialRampToValueAtTime(.0001, t + .2); n.connect(g); g.connect(this.drum); n.start(t); n.stop(t + .22); }
  hat(t, v = 1, d = .035) { this.air('drum', t, 7800, d, .07 * v, 'highpass', .7); }
  rim(t, v = 1) { this.air('drum', t, 1900, .03, .16 * v, 'bandpass', 3); this.tone('drum', t, 830, .03, .05 * v, { w: 'square' }); }
  clap(t, v = 1) { for (const a of [0, .011, .022]) this.air('drum', t + a, 1500, a === .022 ? .12 : .02, .13 * v, 'bandpass', 1.1); }
  snare(t, v = 1) { this.air('drum', t, 2400, .13, .12 * v, 'bandpass', .6); this.tone('drum', t, 190, .07, .1 * v, { w: 'triangle' }); }
  uke(t, notes, v = 1, up) { (up ? [...notes].reverse() : notes).forEach((m, i) => this.tone('comp', t + i * .013, hz(m + 12), .42, .05 * v, { a: .002, parts: [[1, 1, 'triangle'], [2, .45, 'sine'], [3, .2, 'sine']], low: 3600, shut: 900 })); }
  keys(t, notes, d, v = 1, o = {}) { notes.forEach((m, i) => this.tone('comp', t + (o.roll || 0) * i, hz(m), d, .042 * v, { a: .006, parts: [[1, 1, 'sine'], [2, .34, 'sine'], [4, .12, 'sine'], [1.002, .4, 'triangle']], low: o.low || 2600, ...o })); }
  pad(t, notes, d, v = 1, o = {}) { notes.forEach((m, i) => this.tone('comp', t, hz(m), d, .02 * v, { a: d * .28, r: d * .3, hold: true, parts: [[1, 1, 'sawtooth'], [1.006, .8, 'sawtooth']], low: o.low || 900, q: .3, pan: (i - 1.5) * .3, ...o })); }
  bass(t, m, d, v = 1, o = {}) { this.tone('comp', t, hz(m + 12), d, .13 * v, { a: .006, parts: [[1, 1, 'triangle'], [2, .25, 'sine']], low: 1100, ...o }); }
}

// ---- the arrangements ----
// b: band, t: when, bar and s: where in the tune, q: seconds in a step, k: key, L: does the tune sing here, n: which time round
const BELL = [[1, 1, 'sine'], [2.76, .28, 'sine'], [5.4, .1, 'sine']], WOOD = [[1, 1, 'sine'], [4, .24, 'sine'], [10, .05, 'sine']];
const notesAt = (bar, s) => TUNE[bar].filter(x => x[0] === s);
const PLAY = {
  1998: { bpm: 116, key: 0, phone: true, gain: .33, step(b, t, bar, s, q, L, n) {
    const [r, ch] = CHORDS[bar]; if (L) for (const [, l, m] of notesAt(bar, s)) b.tone('lead', t, hz(m), l * q * .94, .085, { hold: true, a: .02, r: .05, parts: [[1, 1, 'triangle'], [2, .16, 'square']], vib: [5.4, .007], low: 3000 });
    if ([0, 3, 6].includes(s) !== (bar % 2 === 1 && s === 3)) b.keys(t, ch, .34, 1.15); if (s === 0 || s === 4) b.bass(t, s ? r + 7 : r, q * 2.6, 1); if (s === 3 || s === 7) b.bass(t, s === 7 ? r : r + 7, q * .8, .6); b.hat(t, s % 2 ? .5 : .9); if ([0, 3, 6].includes(s) && bar % 2 === 0 || [2, 4].includes(s) && bar % 2) b.rim(t, .9); if (s === 0 || s === 4) b.kick(t, .5);
  } },
  2007: { bpm: 120, key: 2, gain: .56, step(b, t, bar, s, q, L, n) {
    const [r, ch] = CHORDS[bar], k = 2; if (L) for (const [, l, m] of notesAt(bar, s)) { b.tone('lead', t, hz(m + k), .5, .125, { parts: WOOD }); b.tone('lead', t + q * 1.5, hz(m + k), .34, .028, { parts: WOOD, pan: .5 }); } if (s === 0) b.pad(t, ch.map(m => m + k), q * 8.2, 1.7, { low: 1700 }); if (s % 2 === 1) b.keys(t, ch.slice(1).map(m => m + k + 12), .16, .75, { low: 3800 }); if (s % 2 === 0) b.bass(t, r + k, q * .9, .5); else b.bass(t, r + k + 12, q * .7, .42);
    if (s % 2 === 0) b.kick(t, .5); else b.hat(t, 1, .06); if (s === 2 || s === 6) b.clap(t, .6); if (n % 2 && s === 7) b.hat(t + q / 2, .5);
  } },
  2014: { bpm: 104, key: -5, gain: .66, step(b, t, bar, s, q, L, n) {
    const [r, ch] = CHORDS[bar], k = -5; if (L) for (const [, l, m] of notesAt(bar, s)) b.tone('lead', t, hz(m + k + 12), 1.1, .062, { parts: BELL }); if ([0, 2, 3, 5, 6].includes(s)) b.uke(t, ch.map(m => m + k), s === 0 ? 1.45 : 1.05, s % 2 === 1); if (s === 0 || s === 4) b.bass(t, r + k + (s ? 7 : 0) + (r + k < 30 ? 12 : 0), q * 2.8, .6);
    if (s === 0 || s === 4 || s === 5 && bar % 2) b.kick(t, .48); if (s === 2 || s === 6) b.clap(t, .75); if (s % 2 === 0) b.hat(t, .35); if (L && n % 4 === 2) for (const [, l, m] of notesAt(bar, s)) if (l > 1) b.tone('lead', t, hz(m + k), l * q, .035, { hold: true, a: .05, r: .1, w: 'sine', vib: [5, .006] }); // somebody whistles along
  } },
  2020: { bpm: 80, key: -4, swing: .17, gain: .53, step(b, t, bar, s, q, L, n) {
    const [r, ch] = CHORDS[bar], k = -4; if (L) for (const [, l, m] of notesAt(bar, s)) if (l > 1 || s % 2 === 0) b.tone('lead', t, hz(m + k - 12), Math.max(.5, l * q * 1.1), .1, { parts: [[1, 1, 'sine'], [2, .2, 'triangle']], low: 1900, vib: [4.2, .008], a: .012 }); if (s === 0 || s === 5 && bar % 2 === 0) b.keys(t, ch.map(m => m + k), s ? .7 : 1.7, 1.45, { low: 1500, vib: [3.1, .005], roll: .022 }); if (s === 0 || s === 3 || s === 6 && bar % 2) b.bass(t, r + k + (r + k < 30 ? 12 : 0), q * (s ? 1.6 : 2.6), .72, { low: 560 });
    if (s === 0 || s === 5) b.kick(t, .7, 96); if (s === 2 || s === 6) b.snare(t, .62); b.hat(t, s % 2 ? .34 : .6, .03); if (s % 3 === 0) b.air('comp', t + q * ((bar * 7 + s * 3) % 5) / 5, 3200, .006, .05, 'bandpass', 2);
  } },
  2026: { bpm: 92, key: 1, gain: .34, step(b, t, bar, s, q, L, n) {
    const [r, ch] = CHORDS[bar], k = 1; if (s === 0) { b.pad(t, ch.map(m => m + k), q * 9, 1.25, { low: 1100 }); b.tone('comp', t, hz(r + k + 12), q * 7.5, .075, { hold: true, a: .15, r: .4, w: 'sine' }); }
    if (L) for (const [, l, m] of notesAt(bar, s)) { let u = m; if ((bar * 5 + s * 3 + n * 7) % 6 === 0) { const o = SCALE.indexOf(((m % 12) + 12) % 12); if (o >= 0) u = m - SCALE[o] + SCALE[(o + 3) % 7] + (o + 3 > 6 ? 12 : 0) - 0; } b.tone('lead', t, hz(u + k), l * q * 1.2, .062, { hold: true, a: .06, r: .22, parts: [[1, 1, 'sine'], [2, .12, 'sine'], [1.004, .5, 'sine']], vib: [5, .004] }); } // it knows the tune, nearly
    const spark = (bar * 3 + s * 5 + n) % 7; if (spark < 3) b.tone('lead', t + (spark === 1 ? q / 2 : 0), hz(ch[(s + bar) % 4] + k + 24), .7, .018, { parts: BELL, pan: Math.sin(bar * 8 + s) * .6 }); if (s % 4 === 0) b.kick(t, .55, 90); if (s === 4) b.clap(t, .25); if (s % 2 === 1) b.hat(t, .3, .05);
  } },
  free: { bpm: 126, key: 0, gain: .8, step(b, t, bar, s, q, L, n) { // everybody at once
    const [r, ch] = CHORDS[bar]; for (const [, l, m] of notesAt(bar, s)) { b.tone('lead', t, hz(m + 12), .9, .05, { parts: BELL }); b.tone('lead', t, hz(m), l * q * .92, .06, { hold: true, a: .015, r: .05, parts: [[1, 1, 'triangle'], [2, .2, 'square']], vib: [5.4, .006], low: 3400 }); } if ([0, 2, 3, 5, 6].includes(s)) b.uke(t, ch, s === 0 ? 1.1 : .8, s % 2 === 1); b.bass(t, s % 4 === 0 ? r : s % 2 ? r + 12 : r + 7, q * .9, .75); if (s % 2 === 0) b.kick(t, .9); else b.hat(t, .9, .05); if (s === 2 || s === 6) b.clap(t, .9);
  } },
  beach: { bpm: 92, key: 0, gain: 1.1, step(b, t, bar, s, q, L, n) {
    const [r, ch] = CHORDS[bar]; if (L || n % 2 === 0) for (const [, l, m] of notesAt(bar, s)) b.tone('lead', t, hz(m), .8, .075, { a: .006, parts: [[1, 1, 'sine'], [2, .5, 'sine'], [3.01, .16, 'sine']], from: .985 }); if ([0, 2, 3, 6].includes(s)) b.uke(t, ch, s === 0 ? .95 : .65, s === 3); if (s === 0 || s === 4) b.bass(t, s ? r + 7 : r, q * 3, .6);
    if (s === 0 && bar % 4 === 0) for (const [f, v, d] of [[520, .05, q * 26], [1500, .026, q * 20]]) { const c = b.c, z = c.createBufferSource(), k = c.createBiquadFilter(), g = c.createGain(); z.buffer = b.hiss; z.loop = true; k.type = 'lowpass'; k.frequency.value = f; g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(v, t + d * .4); g.gain.linearRampToValueAtTime(.0001, t + d); z.connect(k); k.connect(g); g.connect(b.comp); z.start(t); z.stop(t + d + .05); } // the sea
  } }
};

export class Music {
  constructor(c, out) { this.c = c; this.out = c.createGain(); this.out.gain.value = 1; this.out.connect(out); this.name = null; this.band = null; this.loud = 1; this.busy = 0; this.shut = false; }
  // change the record
  scene(name, o = {}) {
    if (name === this.name && !o.again) return; const c = this.c, t = c.currentTime, old = this.band; if (old) { old.gain.gain.cancelScheduledValues(t); old.gain.gain.setTargetAtTime(0, t, o.cut ? .02 : .22); setTimeout(() => old.gain.disconnect(), o.cut ? 200 : 1800); }
    this.name = name; this.band = null; if (!name || !PLAY[name]) return; const gain = c.createGain(), P = PLAY[name]; gain.gain.value = P.gain * this.loud; gain.connect(this.out); const b = new Band(c, gain); b.gain = gain; if (P.phone) b.phone(); this.band = b; this.P = P; this.i = 0; this.at = t + (o.wait ?? .15); b.drum.gain.value = this.busy ? 1 : .3; b.lead.gain.value = this.busy ? .8 : 1; b.door.frequency.value = this.shut ? 420 : 18000;
  }
  // called every frame: write the next quarter second
  tick() {
    const b = this.band; if (!b || !this.loud) return; const P = this.P, q = 30 / P.bpm, now = this.c.currentTime; if (this.at < now - .5) this.at = now + .05;
    while (this.at < now + .28) {
      const i = this.i++, bar = (i >> 3) % 16, s = i % 8, n = Math.floor(i / 128), turn = n % 4; let t = this.at + (P.swing && s % 2 ? P.swing * q : 0);
      if (turn === 3 && bar === 15 && s >= 2 && P !== PLAY.free && P !== PLAY.beach) { if (s === 2) this.click(t); this.at += s === 7 ? q + .9 : q; continue; } // a click, as if somebody picked up. Nobody picked up.
      const L = turn === 0 || turn === 2 || turn === 3 && bar >= 8; P.step(b, t, bar, s, q, L, n); this.at += q;
    }
  }
  click(t) { this.band.air('drum', t, 1700, .02, .5, 'bandpass', 1); this.band.air('drum', t + .07, 900, .03, .4, 'bandpass', 1); }
  // quiet while you build, drums while they come
  work(on) { this.busy = on; const b = this.band; if (!b) return; const t = this.c.currentTime; b.drum.gain.setTargetAtTime(on ? 1 : .3, t, .25); b.lead.gain.setTargetAtTime(on ? .8 : 1, t, .3); }
  // behind a closed door: when he hides, and when the game is paused
  door(shut) { if (shut === this.shut) return; this.shut = shut; const b = this.band; if (b) b.door.frequency.setTargetAtTime(shut ? 420 : 18000, this.c.currentTime, shut ? .05 : .12); }
  // the year 1900: the tape stops
  stall() { const n = this.name; this.scene(null, { cut: true }); return n; }
  level(v) { this.loud = v; const b = this.band; if (b) b.gain.gain.setTargetAtTime(this.P.gain * v, this.c.currentTime, .05); }
}
export { PLAY, Band };
