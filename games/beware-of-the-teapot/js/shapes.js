// The shadow beasts, drawn the way leather shadow puppets are cut: a solid silhouette
// with small holes punched through it so the light shows.
// Every drawing uses the same little world: x across, y from 0 (at the thing's feet) to 1 (the far tip).
// Frame 0 is always the honest shadow of the kitchen thing, so the beast can grow out of it.

const TAU = Math.PI * 2;

// ---- small drawing kit --------------------------------------------------------------------------

class Pen {
  constructor(ctx, eyes) { this.c = ctx; this.e = eyes; }
  // smooth closed shape through points
  blob(p, k = .5) {
    const c = this.c, n = p.length;
    c.beginPath(); c.moveTo(p[0][0], p[0][1]);
    for (let i = 0; i < n; i++) {
      const a = p[(i + n - 1) % n], b = p[i], d = p[(i + 1) % n], e = p[(i + 2) % n];
      c.bezierCurveTo(b[0] + (d[0] - a[0]) * k / 3, b[1] + (d[1] - a[1]) * k / 3, d[0] - (e[0] - b[0]) * k / 3, d[1] - (e[1] - b[1]) * k / 3, d[0], d[1]);
    }
    c.closePath(); c.fill();
  }
  poly(p) { const c = this.c; c.beginPath(); p.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); c.closePath(); c.fill(); }
  oval(x, y, rx, ry = rx, a = 0) { const c = this.c; c.beginPath(); c.ellipse(x, y, rx, ry, a, 0, TAU); c.fill(); }
  // a limb: tapered stroke along a curve given as t -> [x, y], with width t -> w
  limb(at, w, n = 40, cap = true) {
    const L = [], R = [];
    for (let i = 0; i <= n; i++) {
      const t = i / n, [x, y] = at(t), [x2, y2] = at(Math.min(1, t + .01)), [x1, y1] = at(Math.max(0, t - .01));
      const dx = x2 - x1, dy = y2 - y1, m = Math.hypot(dx, dy) || 1, h = w(t) / 2;
      L.push([x - dy / m * h, y + dx / m * h]); R.push([x + dy / m * h, y - dx / m * h]);
    }
    this.poly([...L, ...R.reverse()]);
    if (cap) { const [x, y] = at(1); this.oval(x, y, w(1) / 2); const [a, b] = at(0); this.oval(a, b, w(0) / 2); }
  }
  cut(f) { const c = this.c; c.save(); c.globalCompositeOperation = 'destination-out'; f(); c.restore(); }
  dots(list, r) { this.cut(() => { for (const [x, y, k = 1] of list) this.oval(x, y, r * k); }); }
  drop(x, y, l, w, a) { // teardrop, pointing along a
    const c = this.c; c.save(); c.translate(x, y); c.rotate(a);
    c.beginPath(); c.moveTo(l, 0); c.bezierCurveTo(l * .4, w * .2, l * .1, w, -l * .2, w * .8); c.bezierCurveTo(-l * .5, w * .4, -l * .5, -w * .4, -l * .2, -w * .8); c.bezierCurveTo(l * .1, -w, l * .4, -w * .2, l, 0); c.fill(); c.restore();
  }
  // an almond eye: a hole that also glows
  eye(x, y, w, h, a = 0, pupil = .42) {
    const almond = c => { c.save(); c.translate(x, y); c.rotate(a); c.beginPath(); c.moveTo(-w, 0); c.quadraticCurveTo(0, h * 1.9, w, 0); c.quadraticCurveTo(0, -h * 1.9, -w, 0); c.fill(); c.restore(); };
    this.cut(() => almond(this.c)); almond(this.e);
    if (pupil) { this.oval(x, y, h * pupil, h * pupil * 1.6, a); this.e.save(); this.e.globalCompositeOperation = 'destination-out'; this.e.beginPath(); this.e.ellipse(x, y, h * pupil, h * pupil * 1.6, a, 0, TAU); this.e.fill(); this.e.restore(); }
  }
  line(p, w) { const c = this.c; c.lineWidth = w; c.lineCap = 'round'; c.lineJoin = 'round'; c.beginPath(); p.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); c.stroke(); }
  mirror(f) { f(); for (const c of [this.c, this.e]) { c.save(); c.scale(-1, 1); } f(); for (const c of [this.c, this.e]) c.restore(); }
  turn(x, y, a, f) { for (const c of [this.c, this.e]) { c.save(); c.translate(x, y); c.rotate(a); c.translate(-x, -y); } f(); for (const c of [this.c, this.e]) c.restore(); }
}

const bez = (a, b, c, d) => t => { const u = 1 - t; return [u * u * u * a[0] + 3 * u * u * t * b[0] + 3 * u * t * t * c[0] + t * t * t * d[0], u * u * u * a[1] + 3 * u * u * t * b[1] + 3 * u * t * t * c[1] + t * t * t * d[1]]; };
const mix = (a, b, t) => a + (b - a) * t;

// ---- the beasts -----------------------------------------------------------------------------------
// half: half width of the drawing. frames: how many poses after frame 0. loop: poses run in a circle.

export const PUPPETS = {

  // scissors -> crocodile. Pose 1..6 = jaws from shut to wide.
  scissors: {
    half: .27, frames: 6,
    thing(p) {
      p.mirror(() => {
        p.c.lineWidth = .03; p.c.beginPath(); p.c.ellipse(.062, .13, .045, .085, -.12, 0, TAU); p.c.stroke();
        p.poly([[.05, .2], [.075, .22], [.0, .46], [-.03, .42]]);
        p.poly([[-.012, .38], [.02, .4], [-.018, .98], [-.032, .98], [-.05, .5]]);
      });
      p.oval(0, .42, .026);
    },
    draw(p, i, lv) {
      const open = [.05, .13, .22, .31, .4, .5][i - 1];
      // neck, thick and scaly
      p.blob([[-.055, -.01], [-.09, .1], [-.112, .24], [-.115, .38], [-.05, .47], [.05, .47], [.1, .38], [.088, .24], [.07, .1], [.05, -.01]], .56);
      const scutes = lv > 1 ? 7 : 6;
      for (let k = 0; k < scutes; k++) {
        const y = .05 + k * .34 / scutes, x = -.075 - .036 * Math.sin(k / scutes * 2.2), s = .028 + .012 * Math.sin(k * 1.3) + (lv - 1) * .006;
        p.poly([[x + .03, y - .03], [x - s, y + .012], [x + .02, y + .042]]);
        if (lv > 2) p.poly([[-x - .035, y - .025], [-x + s * .7, y + .012], [-x - .03, y + .036]]);
      }
      const H = [-.01, .41];
      // upper jaw with brow and nostril
      p.turn(...H, open * .62, () => {
        p.blob([[-.004, .4], [-.002, .6], [-.004, .8], [-.004, .955], [-.02, .995], [-.05, .985], [-.066, .95], [-.052, .895], [-.052, .8], [-.064, .7], [-.088, .625], [-.132, .585], [-.15, .535], [-.142, .475], [-.115, .4], [-.06, .36]], .56);
        for (let k = 0; k < 9; k++) { const y = .54 + k * .05, s = k % 3 === 1 ? .042 : .029; p.poly([[-.012, y - .018], [s, y + .006], [-.012, y + .024]]); }
        if (lv > 1) p.poly([[-.135, .5], [-.2, .415 - lv * .008], [-.11, .42]]);
        if (lv > 2) p.poly([[-.12, .44], [-.172, .345], [-.08, .37]]);
        p.eye(-.098, .53, .032, .013, 1.15, .55);
        p.cut(() => {
          p.oval(-.043, .957, .009, .006, .6);
          for (let k = 0; k < 6; k++) p.oval(-.034 - .002 * k, .885 - k * .052, .0055 + .0007 * k);
          p.c.lineWidth = .009; p.c.lineCap = 'round'; p.c.beginPath(); p.c.arc(-.095, .52, .05, 2.0, 3.6); p.c.stroke();
        });
      });
      // lower jaw
      p.turn(...H, -open * .5, () => {
        p.blob([[.0, .4], [.002, .6], [.002, .8], [.004, .94], [.02, .972], [.044, .955], [.052, .9], [.05, .8], [.06, .68], [.084, .56], [.098, .46], [.09, .38], [.04, .36]], .56);
        for (let k = 0; k < 8; k++) { const y = .57 + k * .05, s = k % 3 === 2 ? .04 : .027; p.poly([[.012, y - .018], [-s, y + .006], [.012, y + .022]]); }
        p.cut(() => { for (let k = 0; k < 6; k++) p.oval(.03 + k * .0025, .86 - k * .054, .005 + .0006 * k); });
      });
      // scales down the neck
      p.cut(() => {
        for (let r = 0; r < 6; r++) for (let k = -1; k <= 1; k++) {
          const y = .06 + r * .052 + (k ? .02 : 0), x = k * (.032 + r * .002) - .004, s = .0095 + (lv > 1 ? .001 : 0);
          p.poly([[x, y - s * 1.35], [x + s, y], [x, y + s * 1.35], [x - s, y]]);
        }
        p.c.lineWidth = .009; p.c.lineCap = 'round'; p.c.beginPath(); p.c.arc(-.012, .41, .042, -2.6, -.5); p.c.stroke();
      });
    }
  },

  // teapot -> elephant. Poses: 1 rest, 2 ears back, 3 trunk raised, 4 slam.
  teapot: {
    half: .4, frames: 4,
    thing(p) {
      p.blob([[-.1, .02], [-.2, .12], [-.235, .28], [-.19, .43], [-.1, .5], [.1, .5], [.19, .43], [.235, .28], [.2, .12], [.1, .02]], .56);
      p.blob([[-.12, .47], [-.11, .55], [-.03, .6], [.03, .6], [.11, .55], [.12, .47]], .52); p.oval(0, .635, .035, .04);
      p.limb(bez([.17, .2], [.3, .26], [.27, .44], [.36, .56]), t => mix(.1, .038, t));
      p.c.lineWidth = .034; p.c.beginPath(); p.c.ellipse(-.22, .32, .1, .13, 0, .9, 5.4); p.c.stroke();
    },
    draw(p, i, lv) {
      const ear = [1, .84, 1.1, .8][i - 1], lift = [0, 0, 1, 0][i - 1], slam = i === 4 ? 1 : 0;
      p.blob([[-.075, -.01], [-.115, .08], [-.14, .2], [-.1, .3], [.1, .3], [.14, .2], [.115, .08], [.075, -.01]], .56);
      p.mirror(() => {
        const k = ear, E = (x, y) => [.09 + (x - .09) * k, y + (1 - k) * .1];
        p.blob([E(.07, .32), E(.12, .2), E(.2, .125), E(.295, .115), E(.36, .19), E(.375, .3), E(.345, .41), E(.3, .5), E(.25, .575), E(.205, .53), E(.16, .47), E(.09, .46)], .56);
        // tusks
        const tl = lv > 1 ? .05 : 0;
        p.limb(bez([.06, .49], [.085, .6], [.125 + tl * .4, .62 + tl], [.142 + tl * .6, .7 + tl]), t => mix(.034, .006, t), 20);
        if (lv > 2) p.limb(bez([.09, .46], [.15, .54], [.19, .55], [.225, .62]), t => mix(.03, .005, t), 20);
        // ear cut-work: petals and beads following the edge
        p.cut(() => {
          for (let q = 0; q < 5; q++) { const a = -1.05 + q * .56, [x, y] = E(.2 + Math.cos(a) * .068, .315 + Math.sin(a) * .082); p.drop(x, y, .034 * k, .0135, a); }
          for (let q = 0; q < 12; q++) { const a = -1.8 + q * .3, [x, y] = E(.212 + Math.cos(a) * .132, .315 + Math.sin(a) * (a > .7 ? .2 : .165)); p.oval(x, y, .0074); }
        });
      });
      // head
      p.blob([[-.1, .24], [-.135, .34], [-.12, .46], [-.07, .55], [.07, .55], [.12, .46], [.135, .34], [.1, .24], [.04, .2], [-.04, .2]], .56);
      // trunk
      const end = slam ? 1 : lift ? .8 : .985, sw = lift ? .09 : slam ? 0 : .028;
      const at = t => [Math.sin(t * Math.PI * (lift ? 1.35 : 1.8)) * sw * (lift ? 1.2 : t + .3), mix(.48, end, lift ? Math.sin(t * 1.75) / Math.sin(1.75) : t)];
      p.limb(at, t => mix(.135, slam ? .062 : .05, Math.pow(t, .7)), 48);
      { const [x, y] = at(1); p.oval(x - .018, y + .008, .017, .022); p.oval(x + .02, y + .004, .015, .018); if (slam) p.oval(x, y - .01, .052, .03); }
      p.cut(() => {
        for (let q = 0; q < 9; q++) { const t = .16 + q * .082, [x, y] = at(t), w = mix(.135, .05, Math.pow(t, .7)) * .33; p.c.lineWidth = .0085; p.c.lineCap = 'round'; p.c.beginPath(); p.c.moveTo(x - w, y - .006); p.c.quadraticCurveTo(x, y + .014, x + w, y - .006); p.c.stroke(); }
        // painted forehead
        p.poly([[0, .29], [.021, .325], [0, .36], [-.021, .325]]);
        for (const s of [-1, 1]) { p.oval(s * .036, .325, .0075); p.oval(s * .056, .318, .006); p.oval(s * .02, .372, .006); p.oval(s * .02, .28, .006); }
        p.oval(0, .392, .0075); p.oval(0, .255, .0075);
        for (let r = 0; r < 4; r++) for (let q = -r; q <= r; q += 2) p.oval(q * .019, .185 - r * .036, .0068);
        if (lv > 1) for (let q = 0; q < 7; q++) { const a = .55 + q * .34; p.oval(Math.cos(a) * .085, .3 + Math.sin(a) * -.075, .006); }
      });
      p.mirror(() => p.eye(.078, .432, .026, .0115, .75, .5));
    }
  },

  // spoon -> cobra. Poses: 1 calm, 2 tongue out, 3 strike.
  spoon: {
    half: .19, frames: 3,
    thing(p) {
      p.blob([[-.05, 0], [-.075, .06], [-.07, .14], [.07, .14], [.075, .06], [.05, 0]], .52);
      p.limb(t => [0, mix(.1, .68, t)], t => mix(.03, .022, t), 10);
      p.oval(0, .82, .078, .16);
    },
    draw(p, i, lv) {
      const flare = [1, 1.06, 1.24][i - 1], reach = i === 3 ? 1 : .955;
      const path = t => [Math.sin(t * 8.6 + .5) * .034 * (1 - t * .6), t * .66];
      p.limb(path, t => mix(.05, .062, Math.sin(t * 2.6)), 60);
      p.blob([[-.032, 0], [-.055, .02], [-.05, .05], [.0, .066], [.05, .05], [.055, .02], [.032, 0]], .52);
      const F = x => x * flare;
      p.blob([[F(-.024), .57], [F(-.055), .62], [F(-.1), .7], [F(-.118), .775], [F(-.1), .845], [F(-.058), .9], [-.036, .945], [-.026, reach], [0, reach + .012], [.026, reach], [.036, .945], [F(.058), .9], [F(.1), .845], [F(.118), .775], [F(.1), .7], [F(.055), .62], [F(.024), .57]], .56);
      if (lv > 1) p.mirror(() => { for (let k = 0; k < 4; k++) { const y = .69 + k * .05, x = F([.094, .114, .114, .096][k]); p.poly([[x - .02, y - .018], [x + .022, y + .012], [x - .02, y + .022]]); } });
      if (lv > 2) p.mirror(() => { // two smaller heads rise beside it
        p.limb(bez([.02, .3], [.12, .36], [.09, .48], [.15, .56]), t => mix(.04, .026, t), 24);
        p.blob([[.128, .53], [.112, .575], [.118, .62], [.142, .652], [.158, .668], [.17, .648], [.182, .6], [.172, .55]], .56);
        p.eye(.148, .62, .009, .005, .6, 0);
      });
      if (i > 1) { p.limb(t => [0, mix(reach, reach + .03, t)], () => .008, 6); p.mirror(() => p.limb(bez([0, reach + .028], [.002, reach + .04], [.014, reach + .046], [.02, reach + .058]), t => mix(.007, .003, t), 8)); }
      p.cut(() => {
        // the mark on the hood: a second, bigger pair of eyes
        p.c.lineWidth = .0095; p.c.lineCap = 'round';
        for (const m of [-1, 1]) {
          p.drop(F(m * .052), .765, .044, .021, m > 0 ? 1.02 : Math.PI - 1.02);
          p.c.beginPath(); p.c.moveTo(F(m * .014), .7); p.c.quadraticCurveTo(F(m * .05), .685, F(m * .084), .735); p.c.stroke();
          p.oval(F(m * .088), .795, .0055); p.oval(F(m * .078), .83, .005); p.oval(F(m * .06), .858, .0045);
        }
        p.drop(0, .735, .026, .008, -Math.PI / 2); p.oval(0, .8, .006); p.oval(0, .825, .005); p.oval(0, .848, .004);
        // belly bands
        for (let k = 0; k < 13; k++) { const t = .1 + k * .066, [x, y] = path(t); p.c.lineWidth = .0085; p.c.beginPath(); p.c.moveTo(x - .014, y); p.c.lineTo(x + .014, y); p.c.stroke(); }
      });
      for (const m of [-1, 1]) p.oval(F(m * .049), .757, .0068, .0105, m * -.5);
      p.mirror(() => p.eye(.0185, .94, .0125, .0062, -.7, .3));
    }
  },

  // whisk -> octopus. Poses 1..8 = arms writhing, in a loop.
  whisk: {
    half: .4, frames: 8, loop: true,
    thing(p) {
      p.limb(t => [0, mix(0, .42, t)], t => mix(.075, .055, t), 10);
      p.c.lineWidth = .013;
      for (const w of [.03, .085, .14, .185]) { p.c.beginPath(); p.c.moveTo(-.018, .42); p.c.bezierCurveTo(-w * 1.5, .62, -w * 1.35, .985, 0, .985); p.c.bezierCurveTo(w * 1.35, .985, w * 1.5, .62, .018, .42); p.c.stroke(); }
    },
    draw(p, i, lv) {
      const f = (i - 1) / 8 * TAU, arms = lv > 2 ? 10 : 8;
      for (let k = 0; k < arms; k++) {
        const u = (k / (arms - 1)) * 2 - 1, s = Math.sign(u), w = f + k * 1.7;
        const sway = Math.sin(w) * .055, curl = Math.cos(w * 1 + .8) * .06;
        const tip = [u * .31 + sway + curl * .5, .97 - Math.abs(u) * .16 + Math.cos(w) * .02];
        const at = bez([u * .1, .4], [u * .2 - sway * .7, .56], [u * .36 + sway, .7], tip);
        const hook = t => { const [x, y] = at(Math.min(1, t * 1.12)); if (t < .82) return [x, y]; const q = (t - .82) / .18, a = q * 2.6 * (s || 1); return [x + Math.sin(a) * .03 * (s || 1) * (1 + curl * 6), y - (1 - Math.cos(a)) * .03]; };
        p.limb(hook, t => mix(.066, .011, Math.pow(t, .8)), 44);
      }
      p.blob([[-.055, -.01], [-.1, .05], [-.155, .14], [-.165, .25], [-.13, .345], [-.135, .42], [-.07, .47], [.07, .47], [.135, .42], [.13, .345], [.165, .25], [.155, .14], [.1, .05], [.055, -.01]], .56);
      p.cut(() => {
        for (let k = 0; k < arms; k++) { // suckers
          const u = (k / (arms - 1)) * 2 - 1, w = f + k * 1.7, sway = Math.sin(w) * .055, curl = Math.cos(w + .8) * .06;
          const at = bez([u * .1, .4], [u * .2 - sway * .7, .56], [u * .36 + sway, .7], [u * .31 + sway + curl * .5, .97 - Math.abs(u) * .16 + Math.cos(w) * .02]);
          for (let q = 0; q < 6; q++) { const [x, y] = at(.24 + q * .115); p.oval(x, y, .0098 - q * .001); }
        }
        const spots = [[0, .1, 1.1], [-.045, .13], [.045, .13], [0, .165, 1.5], [-.075, .18], [.075, .18], [-.035, .205], [.035, .205], [-.11, .22, .9], [.11, .22, .9], [0, .235], [-.07, .25], [.07, .25], [0, .05, .8], [-.03, .07, .8], [.03, .07, .8]];
        for (const [x, y, k = 1] of spots) p.oval(x, y, .0115 * k);
        if (lv > 1) { p.c.lineWidth = .008; p.c.lineCap = 'round'; p.mirror(() => { p.c.beginPath(); p.c.arc(.085, .22, .055, -.7, 1.3); p.c.stroke(); }); }
      });
      p.mirror(() => p.eye(.078, .36, .04, .0165, -.32, .55));
    }
  },

  // drink umbrella -> bats. Poses 1..6 = one wing beat, in a loop.
  umbrella: {
    half: .6, frames: 6, loop: true,
    thing(p) {
      p.limb(t => [0, mix(0, .9, t)], () => .022, 4);
      p.oval(0, .03, .07, .05);
      const c = p.c; c.beginPath(); c.moveTo(-.46, .5); c.quadraticCurveTo(-.3, .9, 0, .97); c.quadraticCurveTo(.3, .9, .46, .5);
      for (let k = 0; k < 6; k++) { const x0 = .46 - k * .1533, x1 = x0 - .1533; c.quadraticCurveTo((x0 + x1) / 2, .6, x1, .5); } c.fill();
    },
    draw(p, i, lv) {
      const f = (i - 1) / 6 * TAU, up = Math.sin(f) * .16, fold = 1 - .12 * (1 + Math.cos(f)) / 2;
      wings(p, up, fold, lv, 1);
      p.limb(t => [Math.sin(t * 5) * .012, mix(0, .36, t)], t => mix(.045, .03, t), 20); // still tied to the umbrella by its tail
    }
  },

  // twigs in a bottle -> stag. Poses: 1 proud, 2 breathing, 3 head down to charge.
  twigs: {
    half: .37, frames: 3,
    thing(p) {
      p.blob([[-.085, 0], [-.095, .05], [-.095, .22], [-.045, .3], [-.04, .37], [.04, .37], [.045, .3], [.095, .22], [.095, .05], [.085, 0]], .55);
      p.mirror(() => {
        p.limb(bez([.0, .3], [.03, .5], [.1, .6], [.2, .92]), t => mix(.018, .006, t));
        p.limb(bez([.075, .56], [.13, .62], [.2, .64], [.28, .74]), t => mix(.012, .004, t));
        p.limb(bez([.04, .5], [.05, .65], [.04, .8], [.075, .98]), t => mix(.012, .004, t));
      });
    },
    draw(p, i, lv) {
      const low = i === 3 ? .035 : 0, br = i === 2 ? .008 : 0;
      p.blob([[-.1, -.01], [-.165 - br, .045], [-.155 - br, .13], [-.115, .22], [-.092, .32], [-.07, .4], [.07, .4], [.092, .32], [.115, .22], [.155 + br, .13], [.165 + br, .045], [.1, -.01]], .56);
      for (let k = 0; k < 7; k++) p.mirror(() => { const y = .03 + k * .046, x = [.158, .158, .142, .122, .108, .098, .088][k]; p.poly([[x - .03, y - .014], [x + .026, y - .008], [x - .02, y + .034]]); }); // shaggy neck
      p.blob([[-.034, .185], [-.047, .23], [-.05, .3], [-.076, .38], [-.082, .45], [-.05, .52 + low], [.05, .52 + low], [.082, .45], [.076, .38], [.05, .3], [.047, .23], [.034, .185], [0, .172]], .56);
      p.mirror(() => {
        p.blob([[.06, .43], [.105, .455], [.155, .455], [.19, .425], [.15, .4], [.1, .392]], .56);          // ears
        const L = low, beam = bez([.028, .49 + L], [.12, .57 + L], [.3, .6 + L], [.255, .82 + L]);
        p.limb(beam, t => mix(.036, .016, t), 40);
        p.limb(bez([.255, .82 + L], [.245, .88], [.21, .93], [.175, .985]), t => mix(.017, .004, t), 20);
        const tine = (t, ax, ay, bx, by, w = .021) => { const [x, y] = beam(t); p.limb(bez([x, y], [x + ax * .5, y + ay * .6], [x + ax, y + ay], [x + bx, y + by]), q => mix(w, .004, q), 20); };
        tine(.14, -.005, .1, -.035, .17); tine(.42, .0, .1, -.045, .22); tine(.66, -.01, .1, -.06, .2); tine(.88, .05, .06, .062, .15, .017);
        if (lv > 1) { tine(.3, .07, -.02, .1, .02, .015); tine(.56, .08, .02, .075, .085, .015); }
        if (lv > 2) { tine(.76, .07, .0, .105, .06, .016); tine(.28, -.01, .1, -.03, .2, .016); }
      });
      p.cut(() => {
        // star on the brow, nostrils, a collar of beads
        for (let k = 0; k < 4; k++) p.drop(0, .452, .026, .0085, k * TAU / 4 + TAU / 8);
        p.mirror(() => { // the face is drawn by the light around it
          p.oval(.0175, .208, .0078, .006, .5);
          p.c.lineWidth = .0095; p.c.lineCap = 'round'; p.c.beginPath(); p.c.moveTo(.022, .163); p.c.bezierCurveTo(.06, .19, .05, .27, .062, .31); p.c.quadraticCurveTo(.07, .345, .088, .372); p.c.stroke();
          p.drop(.13, .428, .03, .0085, .06);
        });
        p.drop(0, .33, .05, .0075, Math.PI / 2);
        for (let r = 0; r < 3; r++) for (let q = -3 + (r % 2) * .5; q <= 3; q++) p.oval(q * .034, .118 - r * .04 + Math.abs(q) * .009, .0078);
        if (lv > 1) for (const m of [-1, 1]) for (let q = 0; q < 3; q++) p.oval(m * (.105 + q * .008), .3 - q * .042, .0062);
      });
      p.mirror(() => p.eye(.049, .4, .0215, .0105, .85, .42));
    }
  },

  // the little ones that fly off on their own
  batling: {
    half: .62, frames: 6, loop: true,
    thing(p) { p.oval(0, .5, .05, .1); },
    draw(p, i, lv) { const f = (i - 1) / 6 * TAU; wings(p, Math.sin(f) * .24, 1 - .2 * (1 + Math.cos(f)) / 2, lv, .9); }
  }
};

function wings(p, up, fold, lv, k) {
  p.mirror(() => {
    const X = (x, y) => [x * fold, y + up * Math.pow(Math.abs(x) / .5, 1.6)];
    const c = p.c, m = (x, y) => X(x, y);
    c.beginPath();
    c.moveTo(...m(0, .62));
    c.bezierCurveTo(...m(.08, .7), ...m(.12, .77), ...m(.2, .8));           // shoulder to wrist
    c.quadraticCurveTo(...m(.225, .87), ...m(.24, .8));                     // thumb claw
    c.bezierCurveTo(...m(.36, .8), ...m(.48, .72), ...m(.565, .5));         // to the wing tip
    c.quadraticCurveTo(...m(.47, .57), ...m(.425, .36));
    c.quadraticCurveTo(...m(.345, .5), ...m(.27, .29));
    c.quadraticCurveTo(...m(.2, .46), ...m(.11, .31));
    c.quadraticCurveTo(...m(.06, .42), ...m(0, .34));
    c.closePath(); c.fill();
    if (lv > 1) p.poly([m(.545, .53), m(.6, .4), m(.5, .56)]);
    if (lv > 2) { p.poly([m(.19, .78), m(.23, .92), m(.26, .77)]); p.poly([m(.33, .76), m(.39, .86), m(.39, .73)]); }
    p.cut(() => { // finger bones and little windows between them
      c.lineCap = 'round'; c.lineWidth = .0095;
      for (const [x, y] of [[.425, .4], [.27, .335], [.125, .355]]) { const a = m(.215, .755), b = m(mix(.215, x, .9), mix(.755, y, .9)), q = m((.215 + x) / 2 + .03, (.755 + y) / 2 + .03); c.beginPath(); c.moveTo(...a); c.quadraticCurveTo(...q, ...b); c.stroke(); }
      for (const [x, y, a] of [[.42, .57, -1.2], [.3, .52, -1.5], [.17, .52, -1.7]]) { const [qx, qy] = m(x, y); p.drop(qx, qy, .04, .013, a); }
      { const [qx, qy] = m(.49, .585); p.oval(qx, qy, .009); }
    });
  });
  p.blob([[-.05, .3], [-.07, .42], [-.066, .56], [-.05, .66], [-.058, .73], [-.02, .8], [.02, .8], [.058, .73], [.05, .66], [.066, .56], [.07, .42], [.05, .3], [0, .27]], .56);
  p.mirror(() => p.poly([[.012, .775], [.062, .9], [.066, .72]]));
  p.cut(() => { for (let q = 0; q < 4; q++) p.oval(0, .37 + q * .055, .0085); for (const s of [-1, 1]) for (let q = 0; q < 3; q++) p.oval(s * .027, .4 + q * .055, .0065); });
  p.mirror(() => p.eye(.0275, .725, .019 * k, .0095 * k, .55, .3));
}

// ---- turning drawings into distance fields -----------------------------------------------------------
// Each frame is stored as "how far is this spot from the edge", which keeps edges crisp at any size,
// lets far tips go soft, and lets one pose melt into the next.

const S = 300, PAD = .062, SPREAD = 14;

export function drawFrame(type, frame, level, scale = S) {
  const d = PUPPETS[type], w = Math.round((d.half + PAD) * 2 * scale), h = Math.round((1 + PAD * 2) * scale);
  const make = () => { const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d', { willReadFrequently: true }); x.setTransform(scale, 0, 0, -scale, w / 2, h - PAD * scale); x.fillStyle = x.strokeStyle = '#000'; return [c, x]; };
  const [body, bx] = make(), [eyes, ex] = make();
  const pen = new Pen(bx, ex);
  if (frame === 0) d.thing(pen); else d.draw(pen, frame, level);
  return { body, eyes, w, h };
}

const INF = 1e20;
function edt1(f, o, st, n, v, z, q) {
  v[0] = 0; z[0] = -INF; z[1] = INF; q[0] = f[o];
  for (let i = 1, k = 0, s = 0; i < n; i++) {
    q[i] = f[o + i * st]; const i2 = i * i;
    do { const r = v[k]; s = (q[i] - q[r] + i2 - r * r) / (i - r) / 2; } while (s <= z[k] && --k > -1);
    k++; v[k] = i; z[k] = s; z[k + 1] = INF;
  }
  for (let i = 0, k = 0; i < n; i++) { while (z[k + 1] < i) k++; const r = v[k], g = i - r; f[o + i * st] = q[r] + g * g; }
}
function field(alpha, w, h) {
  const n = w * h, out = new Float64Array(n), inn = new Float64Array(n), m = Math.max(w, h);
  const v = new Uint16Array(m), z = new Float64Array(m + 1), q = new Float64Array(m);
  for (let i = 0; i < n; i++) {
    const a = alpha[i * 4 + 3] / 255;
    if (a >= .999) { out[i] = 0; inn[i] = INF; } else if (a <= .001) { out[i] = INF; inn[i] = 0; } else { const d = .5 - a; out[i] = d > 0 ? d * d : 0; inn[i] = d < 0 ? d * d : 0; }
  }
  for (const f of [out, inn]) { for (let x = 0; x < w; x++) edt1(f, x, w, h, v, z, q); for (let y = 0; y < h; y++) edt1(f, y * w, 1, w, v, z, q); }
  const r = new Uint8Array(n);
  for (let i = 0; i < n; i++) r[i] = Math.max(0, Math.min(255, Math.round(128 + (Math.sqrt(inn[i]) - Math.sqrt(out[i])) * 127 / SPREAD)));
  return r;
}

// All poses of one beast at one level: two bytes per texel (distance, eye glow), one layer per pose.
export function buildPuppet(type, level) {
  const d = PUPPETS[type], n = d.frames + 1;
  let data, w, h;
  for (let i = 0; i < n; i++) {
    const f = drawFrame(type, i, level);
    if (!data) { w = f.w; h = f.h; data = new Uint8Array(w * h * 2 * n); }
    const sd = field(f.body.getContext('2d').getImageData(0, 0, w, h).data, w, h), ey = f.eyes.getContext('2d').getImageData(0, 0, w, h).data;
    const o = i * w * h * 2;
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const s = (h - 1 - y) * w + x, t = o + (y * w + x) * 2; data[t] = sd[s]; data[t + 1] = ey[s * 4 + 3]; }
  }
  return { data, w, h, layers: n, half: d.half + PAD, pad: PAD, texel: 1 / S, spread: SPREAD / S, loop: !!d.loop };
}
