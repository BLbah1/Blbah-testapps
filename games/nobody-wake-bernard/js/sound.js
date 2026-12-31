// Every sound is made here from noise and arithmetic. No music anywhere: the beat is clocks and snoring.
const { sin, exp, PI, min, max, abs, random: R, floor, cos } = Math,
  T2 = PI * 2,
  lerp = (a, b, t) => a + (b - a) * t,
  cl = (v, a = 0, b = 1) => (v < a ? a : v > b ? b : v);
const SR = 32000;
const buf = (d, f) => {
  const n = floor(d * SR),
    o = new Float32Array(n);
  for (let i = 0; i < n; i++) o[i] = f(i / SR, i / n, i);
  return o;
};
const noise = d => buf(d, () => R() * 2 - 1);
function res(x, f, bw, g = 1) {
  const o = new Float32Array(x.length);
  let a = 0,
    b = 0;
  for (let i = 0; i < x.length; i++) {
    const u = i / x.length,
      F = typeof f === 'function' ? f(u, i / SR) : f,
      r = exp((-PI * (typeof bw === 'function' ? bw(u) : bw)) / SR),
      c = 2 * r * cos((T2 * F) / SR),
      y = (1 - r) * x[i] * 2 + c * a - r * r * b;
    b = a;
    a = y;
    o[i] = y * g;
  }
  return o;
}
function lp(x, f) {
  const o = new Float32Array(x.length);
  let a = 0,
    b = 0;
  for (let i = 0; i < x.length; i++) {
    const F = typeof f === 'function' ? f(i / x.length) : f,
      k = 1 - exp((-T2 * F) / SR);
    a += (x[i] - a) * k;
    b += (a - b) * k;
    o[i] = b;
  }
  return o;
}
function hp(x, f) {
  const l = lp(x, f);
  return x.map((v, i) => v - l[i]);
}
const env = (x, f) => x.map((v, i) => v * f(i / x.length, i / SR));
const mix = (...p) => {
  const n = max(...p.map(q => q[0].length + floor((q[2] || 0) * SR))),
    o = new Float32Array(n);
  for (const [x, g, at = 0] of p) {
    const k = floor(at * SR);
    for (let i = 0; i < x.length; i++) o[i + k] += x[i] * g;
  }
  return o;
};
const norm = (x, p = 0.9) => {
  let m = 1e-6;
  for (const v of x) m = max(m, abs(v));
  return x.map(v => (v / m) * p);
};
const saw = (d, f, jit = 0) => {
  let p = 0;
  return buf(d, (t, u) => {
    p += ((typeof f === 'function' ? f(u, t) : f) * (1 + (R() - 0.5) * jit)) / SR;
    p -= floor(p);
    return p * 2 - 1;
  });
};
const sine = (d, f, v = 1) => {
  let p = 0;
  return buf(d, (t, u) => {
    p += (typeof f === 'function' ? f(u, t) : f) / SR;
    return sin(p * T2) * v;
  });
};
const parts = (d, F, dec, amp) =>
  buf(d, t => F.reduce((s, f, i) => s + sin(T2 * f * t + i) * exp(-t * dec * (1 + i * 0.55)) * (amp ? amp[i] : 1 / (i + 1)), 0));
const hit = (f, q, d) => buf(d, t => sin(T2 * f * t) * exp(-t * q));
const V = {
  a: [760, 1250, 2500],
  o: [520, 860, 2400],
  u: [360, 780, 2250],
  e: [500, 1750, 2500],
  i: [330, 2150, 2900],
  uh: [600, 1150, 2400],
  m: [260, 900, 2100],
};
const voice = (src, seq, bws = [90, 120, 180]) => {
  const at = (u, k) => {
    const q = u * (seq.length - 1),
      i = min(seq.length - 2, floor(q)),
      f = cl((q - i - 0.25) * 2);
    return lerp(V[seq[i]][k], V[seq[i + 1]][k], f);
  };
  return mix(...[0, 1, 2].map(k => [res(src, u => at(u, k), bws[k]), [1, 0.75, 0.35][k]]));
};
const bell = (d, f0 = 1180, rate = 22, dec = 9) => {
  const F = [1, 2.1, 3.32, 4.4, 5.9].map(k => k * f0);
  return norm(
    buf(d, t => {
      const k = floor(t * rate),
        u = t - k / rate,
        o = k % 2 ? 1.06 : 1;
      return (
        F.reduce((s, f, i) => s + (sin(T2 * f * o * u + i) * exp(-u * dec * (1 + i * 0.5))) / (1 + i * 0.6), 0) + exp(-u * 900) * (R() - 0.5) * 1.4
      );
    }),
  );
};
const MAKE = {
  tick: () =>
    norm(
      mix(
        [
          res(
            env(noise(0.05), (u, t) => exp(-t * 700)),
            2900,
            160,
          ),
          1,
        ],
        [
          res(
            env(noise(0.05), (u, t) => exp(-t * 500)),
            4700,
            260,
          ),
          0.6,
        ],
        [hit(900, 260, 0.04), 0.12],
      ),
    ),
  tock: () =>
    norm(
      mix(
        [
          res(
            env(noise(0.05), (u, t) => exp(-t * 600)),
            1950,
            150,
          ),
          1,
        ],
        [
          res(
            env(noise(0.05), (u, t) => exp(-t * 500)),
            3300,
            240,
          ),
          0.5,
        ],
        [hit(640, 220, 0.04), 0.16],
      ),
    ),
  snooze: () =>
    norm(
      mix(
        [env(bell(0.1, 1500, 30, 20), u => (1 - u) ** 2), 0.3],
        [
          res(
            env(noise(0.09), (u, t) => exp(-t * 130)),
            1100,
            200,
          ),
          1.1,
        ],
        [hit(150, 26, 0.16), 0.9, 0.01],
        [
          lp(
            env(noise(0.16), (u, t) => exp(-t * 34)),
            700,
          ),
          1.5,
          0.015,
        ],
      ),
    ),
  boing: () =>
    norm(
      env(
        mix(
          [sine(0.62, (u, t) => 190 + 210 * u + 90 * sin(T2 * 27 * t) * exp(-t * 4)), 1],
          [sine(0.62, (u, t) => (190 + 210 * u + 90 * sin(T2 * 27 * t) * exp(-t * 4)) * 2.76), 0.28],
        ),
        (u, t) => exp(-t * 6.4) * min(1, t * 400),
      ),
    ),
  whump: () =>
    norm(
      mix(
        [
          lp(
            env(noise(0.2), (u, t) => exp(-t * 26) * min(1, t * 300)),
            u => 1300 - 1000 * u,
          ),
          2.4,
        ],
        [hit(88, 20, 0.2), 0.8],
      ),
    ),
  paf: () =>
    norm(
      lp(
        env(noise(0.12), (u, t) => exp(-t * 46) * min(1, t * 500)),
        1900,
      ),
    ),
  fwip: () =>
    norm(
      env(
        res(noise(0.16), u => 700 + 2300 * u, 500),
        u => sin(u * PI) ** 1.5,
      ),
    ),
  zip: () =>
    norm(
      env(
        res(noise(0.16), u => 1400 + 1500 * u, 700),
        (u, t) => sin(u * PI) * (0.4 + 0.6 * (sin(T2 * 95 * t) > 0)),
      ),
    ),
  jump: () =>
    norm(
      env(
        lp(noise(0.1), u => 500 + 1500 * u),
        u => sin(u * PI),
      ),
    ),
  land: () =>
    norm(
      mix(
        [
          lp(
            env(noise(0.1), (u, t) => exp(-t * 55)),
            480,
          ),
          2,
        ],
        [hit(110, 45, 0.1), 0.5],
      ),
    ),
  flap: () =>
    norm(
      env(
        lp(noise(0.2), u => 600 + 900 * sin(u * PI)),
        (u, t) => sin(u * PI) * (0.6 + 0.4 * sin(T2 * 16 * t)),
      ),
    ),
  flop: () =>
    norm(
      mix(
        [
          lp(
            env(noise(0.42), (u, t) => exp(-t * 13) * min(1, t * 200)),
            u => 1100 - 900 * u,
          ),
          2.6,
        ],
        [hit(58, 9, 0.4), 1.1],
      ),
    ),
  kick: () =>
    norm(
      mix(
        [hit(420, 60, 0.1), 0.9],
        [
          res(
            env(noise(0.06), (u, t) => exp(-t * 200)),
            1500,
            260,
          ),
          0.9,
        ],
        [parts(0.12, [1900, 3150, 4800], 40), 0.25],
      ),
    ),
  clank: () =>
    norm(
      mix(
        [parts(0.3, [1420, 2260, 3510, 4730, 6100], 15), 0.6],
        [
          res(
            env(noise(0.05), (u, t) => exp(-t * 260)),
            2600,
            500,
          ),
          1,
        ],
      ),
    ),
  crash: () =>
    norm(
      mix(
        [parts(0.5, [830, 1310, 2140, 3370, 5080, 6420], 9), 0.7],
        [parts(0.4, [1130, 1810, 2960, 4210], 12), 0.5, 0.035],
        [env(hp(noise(0.2), 2400), (u, t) => exp(-t * 26)), 0.5],
        [hit(170, 24, 0.2), 0.9],
      ),
    ),
  out: () =>
    norm(
      mix(
        [
          env(
            sine(0.4, (u, t) => 520 - 260 * u + 120 * sin(T2 * 34 * t) * exp(-t * 6)),
            (u, t) => exp(-t * 9),
          ),
          0.45,
        ],
        [
          lp(
            env(noise(0.2), (u, t) => exp(-t * 24)),
            900,
          ),
          1.5,
        ],
        ...[0.05, 0.11, 0.16, 0.24, 0.31, 0.43].map((a, i) => [parts(0.12, [2300 + i * 390, 3900 + i * 510, 6100], 34), 0.22 - i * 0.025, a]),
      ),
    ),
  pip: () =>
    norm(
      mix(
        [
          env(
            sine(0.07, u => 480 + 320 * u),
            u => sin(u * PI) ** 0.7 * (1 - u),
          ),
          1,
        ],
        [env(noise(0.03), u => (1 - u) ** 3), 0.12],
      ),
    ),
  pop: () =>
    norm(
      env(
        sine(0.08, u => 260 + 520 * u * u),
        u => sin(u * PI) * (1 - u * 0.5),
      ),
    ),
  no: () =>
    norm(
      mix(
        [
          lp(
            env(noise(0.09), (u, t) => exp(-t * 60)),
            420,
          ),
          1.6,
        ],
        [
          lp(
            env(noise(0.09), (u, t) => exp(-t * 60)),
            340,
          ),
          1.6,
          0.13,
        ],
      ),
    ),
  build: () =>
    norm(
      mix(
        ...[0, 0.075, 0.15].map((a, i) => [
          env(
            res(noise(0.06), u => 1500 + 1500 * u + i * 300, 700),
            u => sin(u * PI),
          ),
          0.8,
          a,
        ]),
        [hit(120, 22, 0.2), 1, 0.23],
        [
          lp(
            env(noise(0.14), (u, t) => exp(-t * 36)),
            800,
          ),
          1.8,
          0.23,
        ],
      ),
    ),
  up: () =>
    norm(
      mix(
        ...[0, 0.06, 0.12, 0.18, 0.24].map((a, i) => [
          env(
            res(noise(0.055), u => 1500 + 1800 * u + i * 420, 700),
            u => sin(u * PI),
          ),
          0.8,
          a,
        ]),
        [hit(150, 18, 0.22), 1, 0.32],
        [parts(0.3, [1760, 2640, 4100], 14), 0.22, 0.32],
      ),
    ),
  rip: () => norm(env(hp(noise(0.34), 1300), (u, t) => (R() > 0.82 ? 1 : 0.22) * sin(min(1, u * 1.4) * PI))),
  ring: () => norm(mix([env(bell(1.15, 1180, 23), u => min(1, (1 - u) * 5)), 1], [hit(240, 8, 0.4), 0.2])),
  brring: () => norm(env(bell(0.36, 1650, 30), u => min(1, (1 - u) * 4))),
  wind: () =>
    norm(
      buf(0.9, (t, u) => {
        const r = 10 + 34 * u,
          k = (t * r) % 1;
        return (R() - 0.5) * exp(-k * 9) * (0.3 + u) + sin(T2 * 1900 * t) * exp(-k * 14) * 0.25 * u;
      }),
    ),
  coo: () =>
    norm(
      mix(
        [env(sine(0.17, 830), u => sin(u * PI) ** 0.6), 1],
        [env(sine(0.26, 660), u => sin(u * PI) ** 0.6), 1, 0.21],
        [env(res(noise(0.45), 800, 260), u => 0.5), 0.15],
      ),
    ),
  baa: () =>
    norm(
      env(
        voice(
          saw(0.5, (u, t) => 330 - 60 * u + 22 * sin(T2 * 8.5 * t), 0.06),
          ['m', 'e', 'a', 'e'],
        ),
        (u, t) => min(1, t * 30) * (1 - u) ** 0.6 * (0.75 + 0.25 * sin(T2 * 8.5 * t)),
      ),
    ),
  ram: () =>
    norm(
      env(
        voice(
          saw(0.55, (u, t) => 185 - 30 * u + 14 * sin(T2 * 7.5 * t), 0.09),
          ['m', 'o', 'a', 'uh'],
        ),
        (u, t) => min(1, t * 30) * (1 - u) ** 0.6 * (0.7 + 0.3 * sin(T2 * 7.5 * t)),
      ),
    ),
  mrrp: () =>
    norm(
      env(
        voice(
          saw(0.3, (u, t) => 330 + 260 * u, 0.03),
          ['m', 'u', 'i'],
        ),
        (u, t) => sin(u * PI) ** 0.7 * (0.55 + 0.45 * sin(T2 * 27 * t) * (1 - u)),
      ),
    ),
  mrow: () =>
    norm(
      env(
        voice(
          saw(0.42, u => 470 + 160 * sin(u * PI) - 120 * u, 0.03),
          ['m', 'a', 'u'],
        ),
        u => sin(u * PI) ** 0.8,
      ),
    ),
  purr: () =>
    norm(
      buf(1, t => {
        const k = (t * 25) % 1;
        return (R() - 0.5) * exp(-k * 5) * (0.7 + 0.3 * sin(T2 * t));
      }),
    ),
  murmur: () =>
    norm(
      mix(
        ...[0, 0.13, 0.24, 0.4].map((a, i) => [
          env(
            voice(
              mix([saw(0.12, 128 - i * 7, 0.02), 0.5], [noise(0.12), 0.25]),
              [
                ['a', 'o'],
                ['uh', 'e'],
                ['o', 'u'],
                ['e', 'uh'],
              ][i],
            ),
            u => sin(u * PI),
          ),
          1,
          a,
        ]),
      ),
    ),
  dig: () => norm(env(lp(noise(0.36), 620), (u, t) => sin(u * PI) * (0.5 + 0.5 * sin(T2 * 19 * t)))),
  undig: () =>
    norm(
      mix(
        [env(lp(noise(0.2), 900), u => sin(u * PI)), 1.4],
        [
          env(
            sine(0.12, u => 220 + 420 * u),
            u => sin(u * PI),
          ),
          0.6,
          0.08,
        ],
      ),
    ),
  snoreIn: () =>
    norm(
      env(
        mix(
          [
            res(
              buf(1.9, t => {
                const k = (t * (27 + 5 * sin(t * 3))) % 1;
                return (R() - 0.5) * exp(-k * 4.2);
              }),
              u => 250 + 130 * u,
              90,
            ),
            1,
          ],
          [res(noise(1.9), u => 420 + 260 * u, 220), 0.5],
        ),
        u => sin(u * PI) ** 0.8,
      ),
    ),
  snoreOut: () =>
    norm(
      env(
        mix([lp(noise(2.2), u => 520 - 200 * u), 1.6], [res(noise(2.2), (u, t) => 1080 + 170 * sin(t * 5) - 260 * u, 34), 0.5]),
        u => min(1, u * 9) * (1 - u) ** 1.1,
      ),
    ),
  rumble: () =>
    norm(
      env(
        mix([sine(1.4, (u, t) => 58 + 26 * sin(t * 9) + 14 * sin(t * 23)), 1], [res(noise(1.4), (u, t) => 170 + 110 * sin(t * 13), 60), 0.7]),
        (u, t) => sin(u * PI) * (0.6 + 0.4 * sin(T2 * 6 * t)),
      ),
    ),
  tap: () =>
    norm(
      mix(
        [hit(66, 15, 0.3), 1.2],
        [
          lp(
            env(noise(0.14), (u, t) => exp(-t * 40)),
            500,
          ),
          1.6,
        ],
      ),
    ),
  gust: () =>
    norm(
      env(
        res(noise(1.5), (u, t) => 420 + 240 * sin(u * PI), 260),
        u => sin(u * PI),
      ),
    ),
  ding: () => norm(parts(1.6, [1860, 3910, 6170, 8800], 3.1)),
  dong: () => norm(mix([parts(2.4, [110, 220, 263, 331, 442, 660, 880], 1.7, [0.8, 1, 0.8, 0.5, 0.5, 0.3, 0.2]), 1], [hit(70, 9, 0.5), 0.5])),
  step: () =>
    norm(
      mix(
        [hit(48, 11, 0.5), 1.4],
        [
          lp(
            env(noise(0.3), (u, t) => exp(-t * 16)),
            420,
          ),
          2.2,
        ],
        [parts(0.3, [610, 970, 1510], 16), 0.12],
      ),
    ),
  stitch: () => norm(mix([env(hp(noise(0.05), 2400), u => (1 - u) ** 2), 0.7], [hit(330, 70, 0.08), 0.8, 0.01])),
  page: () =>
    norm(
      env(
        res(noise(0.3), u => 2600 - 1300 * u, 1100),
        u => sin(u * PI) ** 1.3 * (0.7 + 0.3 * R()),
      ),
    ),
  shout: () => {
    const S = (d, f, seq, a = 1) =>
        env(
          voice(mix([saw(d, (u, t) => f(u) * (1 + 0.012 * sin(T2 * 6 * t)), 0.05), 1], [noise(d), 0.22]), seq, [70, 100, 150]),
          u => min(1, u * 14) * min(1, (1 - u) * 9) * a,
        ),
      one = k =>
        mix(
          [env(lp(noise(0.03), 900), u => 1 - u), 0.4],
          [S(0.3, u => (300 + 70 * u) * k, ['u', 'u']), 1, 0.02],
          [S(0.12, () => 300 * k, ['m', 'm'], 0.5), 1, 0.34],
          [S(0.62, u => (400 - 40 * u) * k, ['o', 'o', 'm']), 1.1, 0.45],
          [S(0.7, u => (340 - 90 * u) * k, ['i', 'i', 'm']), 1, 1.03],
        );
    return norm(mix([one(1), 1], [one(0.985), 0.5, 0.013], [one(0.5), 0.4, 0.006]));
  },
  yawn: () =>
    norm(
      env(
        voice(mix([saw(1.5, u => 210 + 170 * sin(u * PI) ** 1.4 - 60 * u, 0.03), 0.7], [noise(1.5), 0.35]), ['m', 'a', 'a', 'o', 'm']),
        u => sin(min(1, u * 1.1) * PI) ** 0.8,
      ),
    ),
  creak: () =>
    norm(
      buf(0.8, (t, u) => {
        const f = 34 + 30 * sin(u * PI),
          k = (t * f) % 1;
        return sin(T2 * (420 + 180 * u) * t) * exp(-k * 7) * sin(u * PI);
      }),
    ),
  birds: () =>
    norm(
      mix(
        ...[0, 0.31, 0.5, 1.02, 1.2, 1.38].map((a, i) => [
          env(
            sine(0.13, u => 2700 + (i % 3) * 520 + 900 * sin(u * PI * (1 + (i % 2)))),
            u => sin(u * PI),
          ),
          0.6,
          a,
        ]),
      ),
    ),
};
// how whispers sound: a few breathy syllables for each person
const WHO = {
  nod: { k: 1, n: 1, v: 0.05, f: 150 },
  eight: { k: 1.34, n: 0.9, v: 0.14, f: 330 },
  town: { k: 1.08, n: 0.9, v: 0.1, f: 190 },
  mum: { k: 1.05, n: 0.3, v: 0.8, f: 205 },
  bern: { k: 0.74, n: 0.4, v: 1, f: 68 },
  other: { k: 1.12, n: 1, v: 0.08, f: 170 },
  note: { k: 0.74, n: 0.9, v: 0.2, f: 74 },
};
function syllable(w) {
  const K = Object.keys(V),
    a = K[floor(R() * 6)],
    b = K[floor(R() * 6)],
    d = 0.075 + R() * 0.05,
    src = mix([noise(d), w.n], [saw(d, w.f * (0.92 + R() * 0.16), 0.04), w.v]);
  const at = (u, k) => lerp(V[a][k], V[b][k], cl(u * 1.6 - 0.3)) * w.k;
  return norm(
    env(mix(...[0, 1, 2].map(k => [res(src, u => at(u, k), [120, 160, 240][k]), [1, 0.8, 0.5][k]])), u => sin(u * PI) ** 0.8),
    0.8,
  );
}
export class Sound {
  constructor(on = true) {
    this.on = on;
    this.c = null;
    this.B = {};
    this.last = {};
    this.cam = null;
    this.tk = 0;
  }
  wake() {
    try {
      if (!this.c) {
        const C = window.AudioContext || window.webkitAudioContext;
        if (!C) return;
        const c = (this.c = new C());
        this.out = c.createGain();
        this.out.gain.value = this.on ? 1.1 : 0;
        const z = c.createDynamicsCompressor();
        z.threshold.value = -14;
        z.ratio.value = 5;
        z.release.value = 0.18;
        this.out.connect(z);
        z.connect(c.destination);
        const L = floor(c.sampleRate * 0.7),
          ir = c.createBuffer(2, L, c.sampleRate);
        for (let k = 0; k < 2; k++) {
          const d = ir.getChannelData(k);
          let q = 0;
          for (let i = 0; i < L; i++) {
            q += (R() * 2 - 1 - q) * 0.28;
            d[i] = q * exp((-i / L) * 6.2);
          }
        }
        this.rev = c.createConvolver();
        this.rev.buffer = ir;
        const rg = c.createGain();
        rg.gain.value = 0.5;
        this.rev.connect(rg);
        rg.connect(this.out);
        this.todo = Object.keys(MAKE);
        this.bake();
      }
      if (this.c.state === 'suspended') this.c.resume();
    } catch {}
  }
  bake() {
    const k = this.todo.shift();
    if (!k) {
      this.voices = {};
      const w = Object.keys(WHO),
        n = () => {
          const q = w.shift();
          if (!q) return;
          this.voices[q] = Array.from({ length: 9 }, () => this.buffer(syllable(WHO[q])));
          setTimeout(n, 4);
        };
      n();
      return;
    }
    if (!this.B[k]) this.B[k] = this.buffer(MAKE[k]());
    setTimeout(() => this.bake(), 0);
  }
  buffer(x) {
    const b = this.c.createBuffer(1, x.length, SR);
    b.copyToChannel(x, 0);
    return b;
  }
  set(on) {
    this.on = on;
    if (this.c) this.out.gain.setTargetAtTime(on ? 1.1 : 0, this.c.currentTime, 0.04);
  }
  raw(b, { g = 1, r = 1, pan = 0, wet = 0.12, at = 0, loop = 0 } = {}) {
    const c = this.c,
      s = c.createBufferSource(),
      v = c.createGain();
    s.buffer = b;
    s.playbackRate.value = r;
    s.loop = !!loop;
    v.gain.value = g;
    let e = v;
    if (pan && c.createStereoPanner) {
      const p = c.createStereoPanner();
      p.pan.value = cl(pan, -0.8, 0.8);
      v.connect(p);
      e = p;
    }
    s.connect(v);
    e.connect(this.out);
    if (wet) {
      const w = c.createGain();
      w.gain.value = wet;
      e.connect(w);
      w.connect(this.rev);
    }
    s.start(c.currentTime + at);
    return { s, v };
  }
  // name, loudness, and where it is in the level
  play(k, g = 0.5, o = {}) {
    if (!this.c || !this.on || this.c.state !== 'running') return;
    let b = this.B[k];
    if (!b) {
      if (!MAKE[k]) return;
      b = this.B[k] = this.buffer(MAKE[k]());
    }
    const now = this.c.currentTime;
    if (o.gap && now - (this.last[k] || -9) < o.gap) return;
    this.last[k] = now;
    let pan = 0;
    if (o.x != null && this.cam) {
      const d = (o.x - this.cam.x) / (this.cam.w * 0.5);
      pan = d * 0.55;
      g *= cl(1.25 - abs(d) * 0.55, 0.12, 1);
    }
    return this.raw(b, { g, r: (o.r || 1) * (o.j === 0 ? 1 : 1 + (R() - 0.5) * (o.j || 0.09)), pan, wet: o.wet ?? 0.12, at: o.at || 0 });
  }
  say(who, g = 0.2) {
    const v = this.voices && this.voices[who];
    if (!v || !this.on || this.c.state !== 'running') return;
    this.raw(v[floor(R() * v.length)], {
      g: g * (who === 'bern' ? 2.6 : who === 'mum' ? 1.7 : 1),
      r: 0.92 + R() * 0.16,
      wet: who === 'bern' || who === 'mum' ? 0.3 : 0.16,
    });
  }
  loop(k, g) {
    if (!this.c) return;
    const L = this.loops || (this.loops = {});
    if (g > 0 && !L[k]) {
      const b = this.B[k];
      if (!b) return;
      L[k] = this.raw(b, { g: 0, loop: 1, wet: 0.05 });
    }
    if (L[k]) L[k].v.gain.setTargetAtTime(this.on ? g : 0, this.c.currentTime, 0.12);
  }
  // the ticking of everybody who's awake
  ticks(s, dt) {
    if (!this.c || !this.on) return;
    const A = s.clocks.filter(c => c.st !== 'sleep' && c.st !== 'dead' && !c.under && !c.gone);
    this.tk -= dt;
    if (!A.length || this.tk > 0) return;
    const n = min(11, 1.7 + A.length * 0.75);
    this.tk = (1 / n) * (0.7 + R() * 0.6);
    const c = A[floor(R() * A.length)];
    this.alt = !this.alt;
    this.play(this.alt ? 'tick' : 'tock', 0.1 + 0.012 * min(8, A.length), {
      x: c.x,
      r: c.k === 'beep' ? 1.5 : c.k === 'grand' ? 0.45 : c.k === 'sand' ? 1.2 : 1,
      wet: 0.05,
    });
  }
}
export const TEST = { MAKE, syllable, WHO, SR };
