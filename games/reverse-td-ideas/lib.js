// Helpers shared by the four toys.
const TAU = Math.PI * 2;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const lerp = (a, b, t) => a + (b - a) * t;
const ease = t => t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
const calm = matchMedia('(prefers-reduced-motion: reduce)');
const $ = id => document.getElementById(id);

// A canvas drawn in its own fixed units (W x H). It redraws only while it is on screen.
// frame(c, dt, now) draws one picture; dt is 0 when only a repaint is needed.
function stage(cv, W, H, frame) {
  const c = cv.getContext('2d');
  let k = 1, seen = false, last = 0, id = 0;
  const paint = dt => {
    c.setTransform(k, 0, 0, k, 0, 0);
    c.clearRect(0, 0, W, H);
    frame(c, dt, performance.now() / 1000);
  };
  const fit = () => {
    const w = cv.clientWidth || W, d = Math.min(window.devicePixelRatio || 1, 2);
    cv.width = Math.round(w * d);
    cv.height = Math.round(w * H / W * d);
    k = cv.width / W;
    paint(0);
  };
  const loop = now => {
    id = 0;
    if (!seen) return;
    const dt = Math.min((now - last) / 1000, .05);
    last = now;
    paint(dt);
    id = requestAnimationFrame(loop);
  };
  new ResizeObserver(fit).observe(cv);
  new IntersectionObserver(es => {
    seen = es[es.length - 1].isIntersecting;
    if (seen && !id) { last = performance.now(); id = requestAnimationFrame(loop); }
  }).observe(cv);
  if (document.fonts) document.fonts.ready.then(fit);
  return {
    at: e => {
      const r = cv.getBoundingClientRect();
      return [(e.clientX - r.left) * W / r.width, (e.clientY - r.top) * H / r.height];
    },
    paint
  };
}

// Drawing shortcuts
const disc = (c, x, y, r, f) => { c.fillStyle = f; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill(); };
const oval = (c, x, y, a, b, f, rot = 0) => { c.fillStyle = f; c.beginPath(); c.ellipse(x, y, a, b, rot, 0, TAU); c.fill(); };
const box = (c, x, y, w, h, r, f) => { c.fillStyle = f; c.beginPath(); c.roundRect(x, y, w, h, r); c.fill(); };
const line = (c, pts, w, s, close) => {
  c.strokeStyle = s; c.lineWidth = w; c.lineCap = c.lineJoin = 'round';
  c.beginPath(); pts.forEach((p, i) => i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]));
  if (close) c.closePath();
  c.stroke();
};
const words = (c, s, x, y, font, f, align = 'center') => {
  c.font = font; c.fillStyle = f; c.textAlign = align; c.textBaseline = 'middle'; c.fillText(s, x, y);
};
