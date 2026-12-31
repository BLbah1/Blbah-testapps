// Fetching the pictures and handing them to the engine.
import { PAGES, SPR } from './atlas.js';
import TILES from './tiles.js';
const once = u =>
  new Promise((ok, no) => {
    const i = new Image();
    i.onload = () => (i.decode ? i.decode().catch(() => {}) : Promise.resolve()).then(() => ok(i));
    i.onerror = () => no(new Error('picture ' + u));
    i.src = 'i/' + u + '.webp';
  });
const img = async u => {
  for (let k = 0; ; k++)
    try {
      return await once(u);
    } catch (e) {
      if (k > 2) throw e;
      await new Promise(r => setTimeout(r, 500 + k * 900));
    }
};
export async function cast(g, tick) {
  const n = PAGES * 2;
  let k = 0;
  const get = u => img(u).then(i => (tick && tick(++k / n), i));
  const [a, b] = await Promise.all([
    Promise.all(Array.from({ length: PAGES }, (_, i) => get('a' + i))),
    Promise.all(Array.from({ length: PAGES }, (_, i) => get('n' + i))),
  ]);
  g.pages(a, a[0].naturalWidth, 'A');
  g.pages(b, b[0].naturalWidth, 'AN');
  for (const k in SPR) {
    const s = SPR[k];
    g.S[k] = { l: s[0], u0: s[1], v0: s[2], u1: s[3], v1: s[4], x0: s[5], y0: s[6], w: s[7], h: s[8] };
  }
}
const pool = {};
export function pic(g, name, normal) {
  const key = name + (normal ? '*' : '');
  if (!pool[key])
    pool[key] = Promise.all([img(name), normal ? img(name + 'n') : null])
      .then(([c, n]) => ({ c: g.tex(c), n: n && g.tex(n), w: c.naturalWidth, h: c.naturalHeight }))
      .catch(e => {
        delete pool[key];
        throw e;
      });
  return pool[key];
}
export function drop(g, keep) {
  for (const k in pool)
    if (!keep.some(q => k.startsWith(q))) {
      const p = pool[k];
      delete pool[k];
      p.then(t => {
        g.gl.deleteTexture(t.c);
        if (t.n) g.gl.deleteTexture(t.n);
      }).catch(() => {});
    }
}
export async function hill(g, i, W, H) {
  const T = TILES['L' + i];
  if (!T) return [];
  return Promise.all(
    T.map(async ([a, b, c = 0, d = 1], k) => ({ t: await pic(g, `L${i}_${k}`, 1), box: [-1 + a * (W + 2), c * H, -1 + b * (W + 2), d * H] })),
  );
}
export async function fingers(g) {
  return TILES.F ? Promise.all(TILES.F.map(async (r, j) => ({ t: await pic(g, 'F' + j, 1), r }))) : [];
}
// letters and little signs, drawn once
export function letters(g) {
  const c = document.createElement('canvas');
  c.width = 1024;
  c.height = 512;
  const x = c.getContext('2d');
  x.textAlign = 'center';
  x.textBaseline = 'alphabetic';
  x.fillStyle = '#fff';
  g.G = {};
  let px = 6,
    py = 6,
    rh = 0;
  const put = (k, s, font, h = 76) => {
    x.font = `${h}px ${font}`;
    const m = x.measureText(s),
      w = Math.ceil(m.width) + 14,
      H = Math.ceil(h * 1.24);
    if (px + w > 1018) {
      px = 6;
      py += rh + 6;
      rh = 0;
    }
    x.fillText(s, px + w / 2, py + h * 0.95);
    g.G[k] = { u0: px / 1024, v0: py / 512, u1: (px + w) / 1024, v1: (py + H) / 512, w: w, h: H };
    px += w + 6;
    rh = Math.max(rh, H);
  };
  for (let i = 0; i < 10; i++) put('d' + i, '' + i, 'Num');
  for (let i = 2; i < 13; i++) put('x' + i, '×' + i, 'Num');
  for (const w of ['blah', 'and', 'thus', 'also']) put(w, w, 'Talk', 46);
  put('z', 'z', 'Num', 60);
  put('zz', 'zZ', 'Num', 60);
  put('early', 'early!', 'Num', 60);
  put('!', '!', 'Num');
  put('ding', 'ding', 'Num', 60);
  put('RING', 'RRRING!', 'Num', 84);
  put('shh', 'shh', 'Talk', 60);
  put('bye', 'back on', 'Talk', 46);
  put('DONG', 'DONG', 'Num', 84);
  const heart = (cx, cy, r) => {
    x.beginPath();
    x.moveTo(cx, cy + r);
    x.bezierCurveTo(cx - r * 1.6, cy - r * 0.1, cx - r * 0.8, cy - r * 1.3, cx, cy - r * 0.45);
    x.bezierCurveTo(cx + r * 0.8, cy - r * 1.3, cx + r * 1.6, cy - r * 0.1, cx, cy + r);
    x.fill();
  };
  if (px + 80 > 1018) {
    px = 6;
    py += rh + 6;
  }
  heart(px + 36, py + 40, 30);
  g.G.heart = { u0: px / 1024, v0: py / 512, u1: (px + 72) / 1024, v1: (py + 76) / 512, w: 72, h: 76 };
  const im = x.getImageData(0, 0, 1024, 512).data;
  for (let i = 0; i < im.length; i += 4) {
    im[i] = im[i + 1] = im[i + 2] = im[i + 3];
  }
  const t = new Uint8Array(im.buffer);
  g.txt = g.tex(t, 1024, 512);
}
