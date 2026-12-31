// Slow News Day, the rules. No drawing and no sound in here.
// You are the wind: hold to lift the tumbleweeds, let go to drop them.
// A weed that hits the ground hard enough scatters seeds and becomes several weeds.
// Heights are measured up from the ground. One drawn weed can stand for many: that is its weight.
const Sim = (() => {
  const MAX = 1200;
  const F = () => new Float64Array(MAX);
  const X = F(), Y = F(), VX = F(), VY = F(), W = F(), R = F(), A = F(), LIFT = F(), SEEN = F(), ECHO = F(), LIT = F(), AGE = F(), TURN = F(), FAR = F(), HARD = F();
  const all = [X, Y, VX, VY, W, R, A, LIFT, SEEN, ECHO, LIT, AGE, TURN, FAR, HARD];
  const rnd = (a, b) => a + Math.random() * (b - a);

  const K = {                                     // the feel, in one place
    gravity: 1900, rise: 1500, top: 520, fall: 1350, windSpeed: 335, airSpeed: 215,
    slam: 600, hard: 900, huge: 1150, cap: 900, spreadUp: [150, 400], fence: 74
  };

  // What can get stuck in your branches. Taking the same thing again makes it stronger. n: how many you will have.
  const ITEMS = {
    shoe: { name: 'Horseshoe', does: n => n < 2 ? 'Every slam makes one more of each of you.' : `Every slam makes ${n} more of each of you.` },
    spring: { name: 'Bed spring', does: n => n < 2 ? 'Every slam bounces, and slams again half as hard.' : `Every slam bounces ${n} times, and every bounce slams.`, most: 3 },
    chicken: { name: 'A chicken', does: n => n < 2 ? 'The higher you fall from, the more you multiply.' : 'High falls multiply you even more.', most: 4 },
    sack: { name: 'Seed sack', does: n => `Start every street with ${n < 2 ? 20 : (20 ** n).toLocaleString('en-US')} times as many.`, most: 4 },
    match: { name: 'Lit match', does: n => n < 2 ? 'Fire stops burning you. It multiplies you by 6.' : `Fire multiplies you by ${6 * n}.`, flips: 'fire', by: 6 },
    boot: { name: 'Leaky boot', does: n => n < 2 ? 'Water stops drowning you. It multiplies you by 6.' : `Water multiplies you by ${6 * n}.`, flips: 'water', by: 6 },
    wire: { name: 'Barbed wire', does: n => n < 2 ? 'Fences stop blocking you. They multiply you by 8.' : `Fences multiply you by ${8 * n}.`, flips: 'fence', by: 8 },
    badge: { name: 'Deputy’s badge', does: n => `Every bullet that hits a weed makes ${100 * n}.`, flips: 'gun', by: 100 },
    saddle: { name: 'Camel saddle', does: n => n < 2 ? 'What the camel eats comes out the other end, times 100.' : `The camel multiplies what it eats by ${100 * n}.`, flips: 'camel', by: 100 }
  };

  // Each street: how long, how many must reach the gate, and what the town puts in the way
  const STREETS = [
    { long: 2350, need: 50, has: ['fence'] },
    { long: 3000, need: 1e4, has: ['fire', 'fence', 'fire'] },
    { long: 3500, need: 5e7, has: ['water', 'fire', 'gun', 'fence'] },
    { long: 4000, need: 1e13, has: ['fire', 'gun', 'camel', 'water', 'fence'] },
    { long: 4900, need: 1e22, has: ['fire', 'water', 'gun', 'camel', 'fence', 'fire', 'gun', 'water'] }
  ];
  // After the fifth street there is always another town, and it has always heard about you
  const MORE = ['fire', 'water', 'gun', 'camel', 'fence'], made = {};
  function street(r) {
    if (r < STREETS.length) return STREETS[r]; if (made[r]) return made[r];
    const past = r - STREETS.length + 1, has = []; for (let i = 0; i < Math.min(11, 7 + past); i++) has.push(MORE[(i * 2 + r + (Math.random() < .35 ? 1 : 0)) % 5]);
    return made[r] = { long: Math.min(6400, 4900 + past * 200), need: Number('1e' + needs(past)), has };
  }
  const needs = past => Math.round(22 + past * 8.6 + past * past * .78);
  const WIDTH = { fire: 128, water: 138, fence: 10, gun: 60, camel: 190 };

  let n = 0, S;
  const own = {};                                 // items you carry
  const has = k => own[k] || 0, by = k => ITEMS[k].by * has(k);

  function fresh() { for (const k in own) delete own[k]; for (const k in made) delete made[k]; S = null; }
  function add(x, y, vx, vy, w, seen = 0) {
    if (n >= K.cap) return -1;
    const i = n++; X[i] = x; Y[i] = y; VX[i] = vx; VY[i] = vy; W[i] = w; R[i] = rnd(12, 19); A[i] = rnd(0, 6.3); LIFT[i] = rnd(.93, 1.07); HARD[i] = 0; TURN[i] = rnd(0, 6.3); FAR[i] = Math.sqrt(Math.random()); SEEN[i] = seen; ECHO[i] = 0; LIT[i] = 0; AGE[i] = 0;
    return i;
  }
  function drop(i) { n--; if (i !== n) for (const a of all) a[i] = a[n]; }

  // Lay out a street. extra: more of whatever killed the most weeds last time.
  function layout(st, extra) {
    const kinds = [...st.has]; for (let i = 0; i < extra.length; i++) kinds.splice(1 + Math.floor((i + .5) / extra.length * kinds.length), 0, extra[i]);
    const from = 640, to = st.long - 330, gap = (to - from) / Math.max(1, kinds.length - (kinds.length > 1 ? 1 : 0));
    return kinds.map((type, i) => {
      const x = kinds.length === 1 ? (from + to) / 2 + 120 : from + gap * i + rnd(-24, 24), w = WIDTH[type];
      return { id: i + 1, type, x, a: x - w / 2, b: x + w / 2, hit: 0, cool: 0, chew: 0, spit: [], seed: Math.random(), open: 0 };
    });
  }

  function start(round, count, extra = []) {
    const st = street(round); n = 0;
    S = { round, need: st.need, gate: st.long, things: layout(st, extra), blow: false, t: 0, idle: 0, pile: 0, piled: 0, total: count, best: count, lost: { fire: 0, water: 0, gun: 0, camel: 0 }, state: 'run', over: 0, cx: 150, cy: 0, lead: 150, ev: [], mark: Math.floor(Math.log10(Math.max(1, count)) / 3), limit: 26 + st.long / 160, slams: 0, start: count };
    const m = count <= 12 ? count : Math.min(80, Math.round(12 + 8 * Math.log10(count / 12)));
    for (let i = 0; i < m; i++) add(150 + (m > 1 ? rnd(-1, 1) * (34 + m) : 0), rnd(0, 6) + (m > 12 ? rnd(0, m * .5) : 0), 0, 0, count / m);
    return S;
  }

  // One weed becomes k. Never more drawn than the cap: beyond it each one simply stands for more.
  function multiply(i, k, burst, seen) {
    const kids = Math.max(0, Math.min(Math.ceil(k) - 1, 5, K.cap - n)), each = W[i] * k / (kids + 1); W[i] = each;
    if (seen) SEEN[i] = seen;
    for (let j = 0; j < kids; j++) {
      const c = add(X[i] + rnd(-8, 8), Y[i] + rnd(0, 6), VX[i] + rnd(-150, 170) * burst, rnd(...K.spreadUp) * burst, each, SEEN[i]);
      if (c >= 0) { ECHO[c] = ECHO[i]; HARD[c] = HARD[i]; LIT[c] = LIT[i]; }
    }
  }
  const slamSize = v => {
    let k = 2 + has('shoe');
    if (has('chicken')) k += v > 760 ? Math.floor((v - 760) / 150 * (.5 + .5 * has('chicken'))) + 1 : 0; else k += (v > K.hard ? 1 : 0) + (v > K.huge ? 1 : 0);
    return k;
  };

  function tick(dt) {
    if (!S) return; const ev = S.ev;
    S.t += dt; S.over += S.state === 'run' ? 0 : dt;
    S.idle = S.blow ? 0 : S.idle + dt;
    let sx = 0, sy = 0, sw = 0, front = -1e9, slams = 0, bigK = 0, atX = 0, burn = 0, wet = 0, sum = 0;
    const lift = K.rise * (has('chicken') ? 1.12 : 1), top = K.top * (has('chicken') ? 1.2 : 1);
    // the air gets thin above 500, so holding for ever only wastes street
    const wide = Math.min(128, 16 + 4.4 * Math.sqrt(n));            // the cloud: every weed has a place in it, and the wind stirs it
    for (let i = n - 1; i >= 0; i--) {
      AGE[i] += dt; LIT[i] = Math.max(0, LIT[i] - dt); if (S.blow) TURN[i] += dt * (1.6 + 2 * (1 - FAR[i]));
      const ground = Y[i] <= 0.01, ox = Math.cos(TURN[i]) * FAR[i] * wide, pull = Math.max(-190, Math.min(190, (S.cx + ox - X[i]) * 1.7));
      if (S.blow && !S.broke) { ECHO[i] = 0; const oy = S.cy + Math.sin(TURN[i]) * FAR[i] * wide * .72 - Y[i]; VY[i] += lift * LIFT[i] * dt; if (!ground) Y[i] = Math.max(.02, Y[i] + Math.max(-150, Math.min(150, oy * 2)) * dt); const roof = top * LIFT[i] * Math.max(0, Math.min(1, (690 - Y[i]) / 190)); if (VY[i] > roof) VY[i] = Math.max(roof, VY[i] - 3400 * dt); VX[i] += (K.windSpeed + pull - VX[i]) * Math.min(1, 4.2 * dt); }
      else if (S.broke) { VY[i] = ground && Math.random() < dt * 5 ? rnd(170, 520) : Math.max(-K.fall, VY[i] - K.gravity * dt); VX[i] += (430 * LIFT[i] + pull - VX[i]) * Math.min(1, 2.6 * dt); }
      else { VY[i] = Math.max(-K.fall, VY[i] - K.gravity * dt); VX[i] += ((ground ? pull * .5 : K.airSpeed + pull) - VX[i]) * Math.min(1, (ground ? 2.1 : 1.1) * dt); }
      const px = X[i]; X[i] += VX[i] * dt; Y[i] += VY[i] * dt; A[i] += VX[i] / R[i] * dt * (ground ? 1 : .55);

      // landing
      if (Y[i] <= 0) {
        const again = ECHO[i] < has('spring'), v = ECHO[i] ? HARD[i] : -VY[i]; Y[i] = 0;      // a bounce lands half as hard as the fall before it
        if (v >= K.slam && AGE[i] > .08) {
          const k = ECHO[i] ? Math.max(2, Math.round(slamSize(v) / 2)) : slamSize(v); HARD[i] = v; ECHO[i] = again ? ECHO[i] + 1 : 0; VY[i] = again ? rnd(420, 470) : rnd(120, 250);
          multiply(i, k, 1); if (again) VY[i] = rnd(420, 470);
          slams++; bigK = Math.max(bigK, k); atX += X[i];
        } else { if (i === 0 && v > 220) ev.push(['soft']); VY[i] = v > 130 ? v * rnd(.2, .42) : 0; }
      }

      // what the town put in the way
      let gone = false;
      for (const h of S.things) {
        if (X[i] < h.a - 60 || X[i] > h.b + 60) continue;
        if (h.type === 'fence') {
          if (Y[i] < K.fence && px <= h.x && X[i] >= h.x - R[i] * .6 && SEEN[i] !== h.id) {
            if (has('wire')) { h.hit = 1; multiply(i, by('wire'), 1.25, h.id); ev.push(['flip', h, by('wire')]); } else { X[i] = h.x - R[i] * .6 - .5; VX[i] = Math.min(0, VX[i]); h.hit = Math.min(1, h.hit + .3); }
          }
        } else if (h.type === 'fire') {
          const d = (X[i] - h.x) / (WIDTH.fire / 2); if (Math.abs(d) > 1 || SEEN[i] === h.id) continue;
          if (Y[i] < 78 * Math.sqrt(1 - d * d) + 6) {
            h.hit = 1;
            if (has('match')) { LIT[i] = 1.6; VY[i] = Math.max(VY[i], rnd(330, 560)); multiply(i, by('match'), 1.5, h.id); ev.push(['flip', h, by('match')]); }
            else { burn++; S.lost.fire += W[i]; ev.push(['burn', X[i], Y[i]]); drop(i); gone = true; break; }
          }
        } else if (h.type === 'water') {
          if (X[i] < h.a || X[i] > h.b || Y[i] > 10 || SEEN[i] === h.id) continue;
          h.hit = 1;
          if (has('boot')) { VY[i] = Math.max(VY[i], rnd(330, 540)); multiply(i, by('boot'), 1.4, h.id); ev.push(['flip', h, by('boot')]); }
          else { wet++; S.lost.water += W[i]; ev.push(['splash', X[i]]); drop(i); gone = true; break; }
        }
      }
      if (gone) continue;
      if (S.state !== 'fail' && !S.broke && X[i] > S.gate - 26) { S.pile += W[i]; S.piled++; ev.push(['pile', X[i], Y[i], W[i]]); drop(i); continue; }
      const u = Math.min(W[i], 1e300); sx += X[i]; sy += Y[i]; sw++; sum += u; if (X[i] > front) front = X[i];
    }
    if (slams) { S.slams++; ev.push(['slam', slams, bigK, atX / slams, sum]); }
    if (burn) ev.push(['burned', burn]); if (wet) ev.push(['drowned', wet]);

    // shooters and the camel work on whoever is in reach
    for (const h of S.things) {
      h.hit = Math.max(0, h.hit - dt * 3); h.cool -= dt;
      if (h.type === 'gun' && h.cool <= 0 && S.state === 'run' && n) {
        let best = -1, bd = 430; for (let i = 0; i < n; i++) { const d = Math.hypot(X[i] - h.x, Y[i] - 190); if (d < bd && SEEN[i] !== h.id) { bd = d; best = i; } }
        if (best >= 0) {
          h.cool = has('badge') ? .13 : .3; h.hit = 1; ev.push(['shot', h, X[best], Y[best]]);
          if (has('badge')) { multiply(best, by('badge'), 1.3, h.id); ev.push(['flip', h, by('badge')]); } else { S.lost.gun += W[best]; drop(best); }
        }
      }
      if (h.type === 'camel') {
        h.open = Math.max(0, h.open - dt * 2);
        if (h.cool <= 0) for (let i = 0; i < n; i++) if (Math.abs(X[i] - h.x + 30) < 105 && Y[i] < 236 && SEEN[i] !== h.id) {
          h.cool = .034; h.open = 1; h.chew += 1;
          if (has('saddle')) { h.spit.push(W[i] * by('saddle')); ev.push(['flip', h, by('saddle')]); } else S.lost.camel += W[i];
          ev.push(['eat', h, X[i], Y[i]]); drop(i); break;
        }
        while (h.spit.length && n < K.cap) { const w = h.spit.shift(); for (let j = 0; j < 3; j++) add(h.x + 92, 92, rnd(160, 420), rnd(120, 460), w / 3, h.id); }
        if (h.spit.length) { const i = Math.floor(Math.random() * n); W[i] += h.spit.splice(0).reduce((a, b) => a + b, 0); }
      }
    }

    // the group
    let tot = 0; for (let i = 0; i < n; i++) tot += W[i];
    S.total = tot + S.pile; S.best = Math.max(S.best, S.total); S.n = n;
    if (sw) { const k = Math.min(1, 10 * dt); S.cx += (sx / sw - S.cx) * k; S.cy += (sy / sw - S.cy) * k; S.lead += (front - S.lead) * k; }
    const m = Math.floor(Math.log10(Math.max(1, S.total)) / 3 + 1e-9); if (m > S.mark && S.state !== 'fail') { S.mark = m; ev.push(['mark', m]); }
    if (S.total >= 1e100 && S.start < 1e100 && !S.googol) { S.googol = 1; ev.push(['googol']); }

    if (S.state === 'run') {
      if (S.pile >= S.need || S.total > 1e300) { S.state = 'won'; S.broke = true; ev.push(['gate']); for (let j = 0; j < Math.min(S.piled, K.cap - n, 260); j++) add(S.gate + rnd(-30, 20), rnd(0, 230), rnd(200, 620), rnd(-40, 420), 0); }
      else if ((!n && !S.things.some(h => h.spit.length)) || S.t > S.limit) { S.state = 'fail'; ev.push(['fail']); }
    }
  }

  // Which of the town's defences did the most damage
  const worst = () => { const e = Object.entries(S.lost).sort((a, b) => b[1] - a[1])[0]; return e[1] > 0 ? e[0] : null; };
  return { K, ITEMS, STREETS, street, by, own, has, fresh, start, tick, worst, get S() { return S; }, get n() { return n; }, X, Y, VX, VY, W, R, A, LIT, SEEN, AGE, WIDTH };
})();
if (typeof module !== 'undefined') module.exports = Sim;
