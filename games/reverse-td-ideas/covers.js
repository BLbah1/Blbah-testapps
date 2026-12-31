// The four covers at the top, drawn with the same characters as the toys.
const Covers = (() => {
  const W = 300, H = 330, up = [0, -1];
  const one = (c, dt, now) => {
    const t = calm.matches ? .3 : now;
    // the ear you are marching into
    oval(c, 296, 172, 126, 160, '#2f50e4', .1); oval(c, 306, 178, 88, 118, '#2440c6', .1); oval(c, 320, 196, 60, 78, '#121c56', .1);
    c.strokeStyle = '#4a69fb'; c.lineWidth = 74; c.lineCap = 'round'; c.beginPath(); c.moveTo(-60, 258); c.bezierCurveTo(90, 262, 200, 262, 292, 226); c.stroke();
    const go = (x, y, k, kind, ph) => { const q = .5 - .5 * Math.cos((t * 2.1 + ph) % TAU), a = 26 + 22 * q, hump = Math.sqrt(Math.max(0, 48 * 48 - a * a)) * .92; c.save(); c.translate(x, y); c.scale(k, k); Catchy.creature(c, [-a, 0], [0, 0], [-a / 2, 0], up, up, hump, kind, q); c.restore(); };
    go(66, 262, 2.1, 'drum', 1.4); go(214, 252, 3.05, 'tune', 0);
  };
  const two = (c, dt, now) => {
    const t = calm.matches ? 1 : now, D = Family.DRAW, put = (id, x, y, k, o) => { c.save(); c.translate(x, y); c.scale(k, k); D[id](c, { step: 0, stun: 0, ...o }, t); c.restore(); };
    put('uncle', 164, 396, 2.6, { has: {} }); put('aunt', 76, 424, 2.6, { has: {} }); put('gran', 262, 410, 2.5, {});
  };
  const four = (c, dt, now) => {
    const t = calm.matches ? 1 : now;
    c.strokeStyle = '#3d5cb8'; c.lineWidth = 2.4; for (const [x, y, r, a] of [[34, 116, 26, 0], [268, 60, 20, 2], [150, 66, 15, 4], [28, 36, 16, 3], [222, 128, 14, 1]]) { c.beginPath(); for (let i = 0; i < 34; i++) { const q = i / 34; c.lineTo(x + Math.cos(a + q * 11) * r * (1 - q), y + Math.sin(a + q * 11) * r * (1 - q)); } c.stroke(); disc(c, x - r * .9, y + r * .9, 3, '#d6a02f'); }
    c.save(); c.translate(-118, -24); c.scale(.9, .9); Snails.keep(c, { x: 414, h: 96, col: '#c23b22', drawn: 1, bites: 2, gone: 0, shake: 0, aim: .6 }, t); c.restore();
    c.fillStyle = '#d6a02f'; c.strokeStyle = '#3a2214'; c.lineWidth = 2.6; c.beginPath(); c.roundRect(-10, 305, 330, 17, 6); c.fill(); c.stroke(); c.fillStyle = '#c23b22'; c.fillRect(6, 309.500, 128, 8); c.fillStyle = '#2b4ba0'; c.fillRect(144, 309.500, 160, 8);
    c.save(); c.translate(112, 305); c.scale(2.35, 2.35); Snails.snail(c, 0, 0, 0, { x: 40, col: '#c23b22', tuck: 0, walk: t * .7, darts: [], flag: 1 }, t); c.restore();
  };
  const mount = () => {
    stage($('cover-1'), W, H, one); stage($('cover-2'), W, H, two); stage($('cover-4'), W, H, four);
    $('cover-3').innerHTML = ['won', 'pills', 'prince', 'you'].map(id => Spam.pic(id, id)).join('');
  };
  return { mount };
})();
