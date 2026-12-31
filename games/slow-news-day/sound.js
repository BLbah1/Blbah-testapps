// Slow News Day, the noises. Wind, dirt, wood, fire and paper. Everything is made from noise: there is no music and no melody.
const Sound = (() => {
  let ac = null, out, air, noise, mute = false, wind, windTone, rustle, rustleTone, last = {};
  const LOUD = .9;
  function open() {
    if (ac) { ac.resume(); return; }
    ac = new (window.AudioContext || window.webkitAudioContext)();
    const glue = ac.createDynamicsCompressor(), stop = ac.createDynamicsCompressor(), trim = ac.createGain(), soft = ac.createWaveShaper();
    glue.threshold.value = -20; glue.ratio.value = 3; glue.attack.value = .004; glue.release.value = .14; stop.threshold.value = -6; stop.ratio.value = 20; stop.attack.value = .001; stop.release.value = .06; trim.gain.value = .62;
    const c = new Float32Array(1025); for (let i = 0; i < 1025; i++) c[i] = Math.tanh(1.3 * (i / 512 - 1)) / Math.tanh(1.3) * .93; soft.curve = c;
    out = ac.createGain(); out.gain.value = mute ? 0 : LOUD; out.connect(glue); glue.connect(stop); stop.connect(trim); trim.connect(soft); soft.connect(ac.destination);
    noise = ac.createBuffer(1, ac.sampleRate * 2, ac.sampleRate); const d = noise.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    const len = ac.sampleRate * 1.1 | 0, room = ac.createBuffer(2, len, ac.sampleRate); for (let ch = 0; ch < 2; ch++) { const r = room.getChannelData(ch); for (let i = 0; i < len; i++) r[i] = (Math.random() * 2 - 1) * (1 - i / len) ** 4; }
    const verb = ac.createConvolver(); verb.buffer = room; air = ac.createGain(); air.gain.value = .25; air.connect(verb); verb.connect(out);
    // two beds that never stop: the wind you blow, and the dry rustle of how many you are
    const bed = (type, f, q) => { const s = ac.createBufferSource(), k = ac.createBiquadFilter(), v = ac.createGain(); s.buffer = noise; s.loop = true; k.type = type; k.frequency.value = f; k.Q.value = q; v.gain.value = 0; s.connect(k); k.connect(v); v.connect(out); s.start(0, Math.random()); return [v, k]; };
    [wind, windTone] = bed('bandpass', 420, 1.15); [rustle, rustleTone] = bed('highpass', 2600, .4);
  }
  const env = (t, peak, a, d, wet) => { const v = ac.createGain(); v.gain.setValueAtTime(.0001, t); v.gain.exponentialRampToValueAtTime(Math.max(.0002, peak), t + a); v.gain.exponentialRampToValueAtTime(.0001, t + a + d); v.connect(out); if (wet) { const s = ac.createGain(); s.gain.value = wet; v.connect(s); s.connect(air); } return v; };
  const hiss = (t, dur, type, f, q, dest, f2) => { const s = ac.createBufferSource(), k = ac.createBiquadFilter(); s.buffer = noise; k.type = type; k.frequency.setValueAtTime(f, t); if (f2) k.frequency.exponentialRampToValueAtTime(f2, t + dur); k.Q.value = q; s.connect(k); k.connect(dest); s.start(t, Math.random() * 1.6); s.stop(t + dur + .02); };
  const weight = (t, f, f2, dur, dest) => { const o = ac.createOscillator(); o.type = 'sine'; o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(f2, t + dur); o.connect(dest); o.start(t); o.stop(t + dur + .02); };
  const ready = (k, gap) => { if (!ac || mute || ac.state !== 'running') return false; const t = ac.currentTime; if (t - (last[k] || -1) < gap) return false; last[k] = t; return true; };
  const N = {
    // the ground: heavier the more of you there are
    slam(many, size) { if (!ready('slam', .045)) return; const t = ac.currentTime, k = Math.min(1, .25 + many / 60), big = Math.min(1, size / 24); hiss(t, .1, 'lowpass', 900 - big * 380, .6, env(t, .5 * k + .15, .002, .09, .2)); weight(t, 118 - big * 46, 34, .16 + big * .16, env(t, .4 * k + .25 * big, .003, .14 + big * .22)); for (let i = 0; i < 2 + 7 * k; i++) hiss(t + Math.random() * .1, .02, 'bandpass', 1000 + Math.random() * 2600, 2.2, env(t + Math.random() * .1, .1 + .1 * k, .001, .016)); },
    burn() { if (!ready('burn', .06)) return; const t = ac.currentTime; hiss(t, .22, 'bandpass', 900, .7, env(t, .3, .01, .2), 3200); },
    flip(k) { if (!ready('flip', .05)) return; const t = ac.currentTime; hiss(t, .26, 'bandpass', 500, .8, env(t, .5, .01, .24, .3), 4200); hiss(t, .06, 'highpass', 3000, .5, env(t, .22, .001, .05)); weight(t, 90, 40, .2, env(t, .4, .003, .18)); },
    splash() { if (!ready('splash', .07)) return; const t = ac.currentTime; hiss(t, .2, 'bandpass', 1400, 1.2, env(t, .34, .004, .18, .2), 420); },
    shot() { if (!ready('shot', .06)) return; const t = ac.currentTime; hiss(t, .05, 'highpass', 1100, .4, env(t, .5, .001, .045, .8)); hiss(t, .2, 'lowpass', 1400, .4, env(t, .34, .001, .17, .7)); },
    eat() { if (!ready('eat', .075)) return; const t = ac.currentTime; hiss(t, .07, 'bandpass', 700 + Math.random() * 500, 2.4, env(t, .5, .004, .06)); hiss(t + .03, .04, 'highpass', 2600, .6, env(t + .03, .16, .001, .03)); },
    spit() { if (!ready('spit', .09)) return; const t = ac.currentTime; hiss(t, .16, 'bandpass', 260, 1.4, env(t, .7, .006, .15), 900); },
    fence() { if (!ready('fence', .12)) return; const t = ac.currentTime; hiss(t, .07, 'bandpass', 520, 3, env(t, .4, .002, .06)); },
    pile() { if (!ready('pile', .035)) return; const t = ac.currentTime; hiss(t, .035, 'bandpass', 380 + Math.random() * 260, 2.4, env(t, .34, .001, .032)); },
    gate() { if (!ready('gate', .4)) return; const t = ac.currentTime; for (let i = 0; i < 13; i++) { const a = t + (i ? Math.random() * .42 : 0); hiss(a, .1, 'bandpass', 240 + Math.random() * 1300, 2.2, env(a, i ? .34 : .9, .001, .09, .4)); } weight(t, 130, 28, .55, env(t, .9, .002, .5, .3)); hiss(t, .7, 'lowpass', 2400, .4, env(t, .42, .004, .65, .4), 200); },
    // every thousandfold: the whole world drops
    mark(m) { if (!ready('mark', .1)) return; const t = ac.currentTime, d = .5 + m * .07; weight(t, 96, 24, d, env(t, 1, .002, d, .25)); hiss(t, .5, 'lowpass', 3200, .5, env(t, .7, .001, .46, .5), 140); hiss(t + .02, .3, 'highpass', 4200, .4, env(t + .02, .2, .001, .26, .6)); },
    paper() { if (!ready('paper', .2)) return; const t = ac.currentTime; hiss(t, .09, 'highpass', 1800, .4, env(t, .5, .001, .08, .2)); weight(t + .01, 110, 46, .14, env(t + .01, .7, .002, .13)); },
    pick() { if (!ready('pick', .1)) return; const t = ac.currentTime; hiss(t, .05, 'bandpass', 900, 2, env(t, .5, .001, .045)); hiss(t + .07, .14, 'highpass', 2400, .5, env(t + .07, .24, .002, .12)); },
    clack() { if (!ready('clack', .03)) return; const t = ac.currentTime; hiss(t, .016, 'bandpass', 2100, 2, env(t, .22, .001, .014)); },
    still() { if (!ready('still', .5)) return; const t = ac.currentTime; hiss(t, 1.4, 'bandpass', 500, .8, env(t, .22, .1, 1.2), 160); }
  };
  // blow: 0 to 1, size: how many digits you are, fast: rolling or not, high: how far up. The wind climbs with you and drops with you.
  function bed(blow, size, fast, high) {
    if (!ac) return; const t = ac.currentTime, up = Math.min(1, high / 420);
    wind.gain.setTargetAtTime(blow * (.26 + size * .01 + up * .12) + (1 - blow) * up * .1, t, blow > .5 ? .05 : .07); windTone.frequency.setTargetAtTime(240 + blow * 170 + up * 900, t, .06);
    rustle.gain.setTargetAtTime(Math.min(.11, size * .006) * fast, t, .1); rustleTone.frequency.setTargetAtTime(Math.max(900, 3000 - size * 90), t, .2);
  }
  return { open, N, bed, toggle() { mute = !mute; if (ac) out.gain.setTargetAtTime(mute ? 0 : LOUD, ac.currentTime, .02); return mute; }, sleep() { if (ac) ac.suspend(); }, wake() { if (ac) ac.resume(); }, get on() { return !!ac; } };
})();
