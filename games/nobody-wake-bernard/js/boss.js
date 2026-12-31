// The town's own clock tower. It has said the same time for years. Tonight it gets up.
const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
export const SHAPE = {
  w: 2.35,
  h: 12.6,
  ledges: [
    [-3.3, -1.9, 4.7],
    [1.9, 3.3, 7.2],
    [-3.3, -1.9, 9.7],
  ],
  top: [-2.1, 2.1, 12.4],
  sit: 1.35,
};
const flat = (a, b, y) => ({
  pts: [
    [a, y],
    [b, y],
  ],
  dir: 1,
  you: 1,
  free: 1,
  town: 1,
  c: { x0: a, x1: b, step: (b - a) / 2, h: new Float32Array([y, y, y, y]) },
  x0: a,
  x1: b,
  ox: 0,
  oy: 0,
  dx: 0,
  dy: 0,
});
export function townFloors() {
  return [...SHAPE.ledges, SHAPE.top].map(q => flat(...q));
}
export function TOWN(s) {
  const f = s.F[0],
    c = {
      id: s.id++,
      k: 'town',
      S: { boss: 1, heavy: 1, tall: 1, r: 2.3, h: 9, hp: 1, v: 0.8, z: 0 },
      x: -5,
      y: s.top(f, 0),
      vx: 0,
      vy: 0,
      f,
      lf: 0,
      st: 'walk',
      dir: 1,
      gait: 0,
      hit: 0,
      slow: 1,
      slowT: 0,
      t: 0,
      left: 3,
      round: 0,
      max: 74 * (s.L.hard || 1) * (1 - 0.12 * (s.o.easy || 0)),
      hp: 74 * (s.L.hard || 1) * (1 - 0.12 * (s.o.easy || 0)),
      sit: 0,
      lid: 0,
      dong: 5,
      birds: 9,
      floors: townFloors(),
      under: 0,
      lives: 1,
    };
  for (const q of c.floors) {
    q.i = s.F.length;
    s.F.push(q);
  }
  s.clocks.push(c);
  s.emit('townup', { c, x: c.x, y: c.y });
  return c;
}
export function townOpen(s, c, d) {
  if (c.done || c.st !== 'walk' || c.x < 0.5) return;
  c.hp -= d;
  c.hit = s.t;
  if (c.hp <= 0) {
    c.hp = 0;
    c.st = 'open';
    c.t = c.T = 11 + (s.o.easy || 0) * 1.5;
    s.emit('open', { c, x: c.x, y: c.y + 12 });
  }
}
export function townTick(s, DT) {
  const c = s.town,
    f = s.F[0];
  c.slowT -= DT;
  if (c.slowT <= 0) c.slow = 1;
  const ox = c.x,
    oy = c.y - c.sit * SHAPE.sit;
  const v = (0.82 + c.round * 0.2) * Math.max(0.7, c.slow);
  c.t -= DT;
  if (c.st === 'walk') {
    const p = Math.sin(c.gait),
      go = clamp(Math.abs(p) * 1.5, 0.15, 1.2);
    c.x += v * go * DT;
    const g0 = c.gait;
    c.gait += v * DT * 1.55;
    if (Math.floor(g0 / Math.PI) !== Math.floor(c.gait / Math.PI)) {
      s.emit('step', { big: 1, x: c.x, y: c.y });
      s.jog = 1;
    }
    c.dong -= DT;
    if (c.dong <= 0) {
      c.dong = 7.5 - c.round;
      s.emit('dong', { x: c.x, y: c.y + 10 });
      for (const o of s.clocks) if (o !== c && !o.gone && o.st === 'sleep' && Math.abs(o.x - c.x) < 11) o.t = Math.min(o.t, 0.15);
    }
    if (c.round > 0) {
      c.birds -= DT;
      if (c.birds <= 0) {
        c.birds = 8.5 - c.round;
        for (let i = 0; i < c.round; i++) s.birds.push({ id: s.id++, x: c.x + (i ? 1 : -1), y: c.y + 9, vx: 0, vy: 2, hp: 3, t: -i * 0.4 });
        s.emit('cuckoo', { x: c.x, y: c.y + 9, c });
      }
    }
    if (c.x >= 49) {
      c.st = 'ring';
      c.t = 2.2;
      s.emit('windup', { c, x: c.x, y: c.y + 10 });
    }
  } else if (c.st === 'ring') {
    if (c.t <= 0) {
      s.sleep -= 3;
      s.stats.rung++;
      s.stir = 1.8;
      s.stirT = s.t;
      s.emit('ring', { c, x: c.x, y: c.y + 10, n: 3 });
      if (s.sleep <= 0 && !s.over) {
        s.sleep = 0;
        s.over = -1;
        s.emit('lost', {});
      }
      c.st = 'slip';
      c.t = 1.5;
    }
  } else if (c.st === 'slip') {
    c.x -= 13 * DT;
    c.gait -= 9 * DT;
    if (c.t <= 0) {
      c.st = 'walk';
      c.dong = 6;
    }
  } else if (c.st === 'open') {
    if (c.t <= 0) {
      c.st = 'walk';
      c.hp = c.max * 0.45;
      s.emit('shut', { c, x: c.x, y: c.y + 12 });
    }
  } else if (c.st === 'dozed') {
    if (c.t <= 0) {
      c.round++;
      c.max *= 1.18;
      c.hp = c.max;
      c.st = 'walk';
      c.dong = 3;
      c.birds = 4;
      s.emit('townup', { c, x: c.x, y: c.y, again: c.round });
      for (let i = 0; i < 5 + c.round * 2; i++) s.queue.push({ t: s.wt + 0.6 + i * 0.55, k: ['twin', 'beep', 'pocket', 'egg'][i % 4], x: c.x + 2.4 });
      s.queue.sort((a, b) => a.t - b.t);
    }
  }
  const sit = c.st === 'open' || c.st === 'dozed' || c.st === 'done' ? 1 : 0;
  c.sit += (sit - c.sit) * (1 - Math.exp(-DT * 9));
  c.lid += ((c.st === 'open' ? 1 : 0) - c.lid) * (1 - Math.exp(-DT * 12));
  c.y = s.top(f, clamp(c.x, f.x0, f.x1));
  const y = c.y - c.sit * SHAPE.sit,
    bob = c.st === 'walk' ? Math.abs(Math.sin(c.gait)) * 0.16 : 0;
  for (const q of c.floors) {
    q.dx = c.x - ox;
    q.ox = c.x;
    q.dy = y + bob - (q.last ?? y + bob);
    q.last = q.oy = y + bob;
    q.x0 = q.c.x0 + c.x;
    q.x1 = q.c.x1 + c.x;
  }
  c.bob = bob;
}
// the button on the roof, and its big feet
export function townHero(s, h, py) {
  const c = s.town,
    y = c.y - c.sit * SHAPE.sit + (c.bob || 0);
  if (c.done) return;
  if (c.st === 'open' && !h.f && h.vy < 0 && Math.abs(h.x - c.x) < 1.15 && py >= y + 13.0 && h.y <= y + 13.35) {
    h.y = y + 13.35;
    h.vy = s.in.jump ? 27 : 20;
    h.spring = 0.4;
    h.dive = 0;
    h.combo = 0;
    h.chain++;
    c.sq = s.t;
    c.left--;
    s.stats.stomps++;
    c.hit = s.t;
    if (c.left > 0) {
      c.st = 'dozed';
      c.t = 2.6;
      s.emit('snoozed', { c, x: c.x, y: y + 13, left: c.left });
    } else {
      c.st = 'done';
      c.done = 1;
      c.t = 1e9;
      s.queue.length = 0;
      for (const o of s.clocks)
        if (o !== c && !o.gone) {
          o.gone = 1;
          s.emit('out', { c: o, x: o.x, y: o.y + 0.6 });
        }
      s.birds.length = 0;
      s.clocks = s.clocks.filter(o => o !== c);
      s.emit('towndone', { c, x: c.x, y: y + 13 });
    }
    s.puff(c.x, y + 14, 12);
  }
  if (c.st === 'walk' && !h.inv && !s.kind && h.y < c.y + 1.3 && Math.abs(h.x - (c.x + 0.5)) < 1.7) s.hurt(c);
}
