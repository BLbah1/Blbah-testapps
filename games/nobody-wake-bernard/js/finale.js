// Good morning.
import { Game } from './game.js';
import { $ } from './ui.js';
import * as T from './story.js';
import * as mem from './save.js';
import { CREAM } from './scene.js';
const wait = ms => new Promise(r => setTimeout(r, ms)),
  { min, max, random: R, sin } = Math;
// where everybody's head is in each picture (the pictures are 40 by 22.5)
const AT = {
  sit: { b: [23.4, 9.7], n: [10.2, 9.9], cam: [20, 11.2, 40], below: 'b', tall: { c: 21, b: 23, n: 13 } },
  mum: { o: [30, 13.9], n: [12.6, 13.2], b: [11, 16], m: [24.6, 17.2], cam: [20, 11.2, 40], tall: { c: 9, o: 27.4, n: 11.4 } },
  up: { m: [27.6, 16.6], b: [12.6, 16.6], cam: [20, 11.2, 40], tall: { m: 26.4, b: 12 } },
  eggs: { m: [28.8, 16], b: [12, 15.6], cam: [20, 11.2, 40], tall: { m: 28, c: 13.4 } },
  last: {
    e: [27.2, 3.6],
    m: [26.6, 18.2],
    cam: [12.8, 7.6, 23],
    go: { e: [23, 8.4, 28], m: [20, 11.2, 40] },
    below: 'e',
    tall: { c: 12.8, e: 25, m: 25.4 },
  },
};
Game.prototype.finale = async function () {
  const s = this.s,
    u = this.ui,
    V = this.V,
    S = this.snd;
  s.quiet = 1;
  await wait(500);
  this.eightAt = null;
  await this.talk(T.SAY.eight.gate, { hold: 1 });
  this.talking = 1;
  s.frozen = 1;
  s.still = 1;
  const N = (V.actors.nod = { fc: 'mad' });
  this.look = [s.h.x + 1, s.h.y + 2.2, 0.5];
  await this.shoutNow(N);
  if (this.s !== s) return;
  S.play('shout', 1, { wet: 0.5, j: 0 });
  V.shake(1);
  const im = $('#shout');
  im.hidden = false;
  im.animate(
    [
      { transform: 'translate(-50%,-50%) scale(.15) rotate(-6deg)' },
      { transform: 'translate(-50%,-50%) scale(1.12) rotate(2deg)', offset: 0.3 },
      { transform: 'translate(-50%,-50%) scale(1)' },
    ],
    { duration: V.calm ? 1 : 520, easing: 'cubic-bezier(.2,1.2,.4,1)', fill: 'forwards' },
  );
  for (let i = 0; i < 5; i++) V.add({ ring: 8 + i * 6, x: s.h.x, y: s.h.y + 1, w: 0.12, c: CREAM, T: 0.8 + i * 0.2, a: 0.9 });
  const sh = setInterval(() => V.shake(0.8), 90);
  await wait(1500);
  clearInterval(sh);
  await wait(600);
  im.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 400, fill: 'forwards' });
  await this.dark();
  im.hidden = true;
  im.getAnimations().forEach(a => a.cancel());
  u.hud(false);
  u.clear();
  this.s = null;
  this.talking = 0;
  V.actors.nod = null;
  this.look = null;
  await this.whole();
  this.bernard({ hour: 0.95 });
  V.fx.length = 0;
  this.aim(42.4, 9, 17, 1, 1);
  this.tiny = [47.7, 4.7];
  this.tiny2 = { x: 1.7, y: 0, face: -1, fc: 'wide' };
  V.actors.nod = { fc: 'wide' };
  this.light();
  await wait(1600);
  this.eyes = 'one';
  S.play('pop', 0.4, { r: 0.4 });
  await wait(1300);
  this.eyes = 'both';
  S.play('pop', 0.4, { r: 0.4 });
  this.aim(41, 9.6, 21, 0.8);
  await wait(900);
  this.seeSkip(1);
  const nd = () => [47.8, 5.9],
    eg = () => [48.6, 5.4];
  for (const [w, t] of T.FIN.wake) {
    if (u.fast) break;
    V.actors.nod = { fc: w === 'n' ? 'up' : 'wide', talk: 0 };
    this.tiny2.talk = w === 'e';
    if (t === 'Oh no.') this.aim(42.4, 9, 15, 2);
    if (/EGGS/.test(t)) this.eyes = 'smile';
    await u.say(w === 'b' ? 'bern' : w === 'n' ? 'nod' : 'eight', t, w === 'b' ? () => [42.5, 6.7] : w === 'n' ? nd : eg, { below: w === 'b' });
  }
  this.tiny2 = null;
  this.tiny = null;
  V.actors.nod = null;
  for (const k of ['sit', 'mum', 'up', 'eggs', 'last']) {
    if (u.fast) u.fast = false;
    await this.scene(k);
  }
  this.seeSkip(0);
  const d = this.d;
  d.end = true;
  d.mid = null;
  d.at = 0;
  if (!d.done.includes(7)) d.done.push(7);
  mem.keep();
  await wait(1200);
  this.aim(innerWidth < innerHeight ? 13 : 20, 11.2, 40, 0.5);
  S.play('birds', 0.2);
  await u.box(
    '<h2 style="font-size:2.4em">The end</h2><p style="max-width:24em;margin:auto">Everybody’s up, except the night watch. Shh.</p><div class="row"><button class="btn felt gold">Back to the start</button></div>',
    '.btn',
    { veil: false },
  );
  await this.dark();
  this.result && this.result('done');
};
// hold it as long as you can
Game.prototype.shoutNow = function (N) {
  const u = this.ui,
    h = $('#hold'),
    b = h.firstElementChild,
    V = this.V;
  b.innerHTML = `Hold ${this.inp.how === 'touch' ? '' : this.inp.how === 'pad' ? '<kbd>A</kbd>' : '<kbd>Space</kbd>'} to shout<span class="bar"><i></i></span>`;
  h.hidden = false;
  const bar = b.querySelector('i');
  let on = 0,
    k = 0,
    p = 0;
  const dn = e => {
      e.preventDefault();
      p = 1;
    },
    up = () => (p = 0);
  b.addEventListener('pointerdown', dn);
  addEventListener('pointerup', up);
  addEventListener('pointercancel', up);
  return new Promise(ok => {
    const t = setInterval(() => {
      on = p || this.inp.jump || this.inp.held.act;
      k = max(0, min(1, k + (on ? 0.0125 : -0.02)));
      bar.style.transform = `scaleX(${k})`;
      N.fc = k > 0.06 ? 'yawn' : 'mad';
      N.pose = { sq: 1 + k * 0.14, hy: 1.13 + k * 0.1, hr: k * 0.22, a1: [0.5, 0.5 + k * 0.5, 0], a2: [-0.5, 0.42 + k * 0.5, 0] };
      if (on) {
        V.shake(k * 0.5);
        if (R() < 0.1) this.snd.play('flap', 0.15 + k * 0.2, { r: 0.7 + k * 0.6 });
        if (this.look) this.look[2] = 0.5 - k * 0.16;
      }
      if (k >= 1 || this.dead) {
        clearInterval(t);
        h.hidden = true;
        removeEventListener('pointerup', up);
        removeEventListener('pointercancel', up);
        N.fc = 'shout';
        N.pose = { sq: 0.94, hy: 1.16, hr: 0.1, a1: [0.62, 1.2, 0.5], a2: [-0.62, 1.2, -0.5], lean: 0.05 };
        ok();
      }
    }, 16);
  });
};
Game.prototype.scene = async function (k) {
  const u = this.ui,
    A = AT[k];
  const tall = innerWidth < innerHeight,
    X = A.tall,
    L0 = T.FIN[k][0][0];
  await this.cut('s_' + k, tall ? [X[L0], 11.2, 40] : A.cam);
  if (k === 'sit') this.snd.play('birds', 0.3);
  const V = { b: 'bern', n: 'nod', e: 'eight', m: 'mum', o: 'other' };
  await u.nap(700);
  for (const [w, t] of T.FIN[k]) {
    if (u.fast) break;
    if (tall) this.aim(X[w], 11.2, 40, 1.5);
    if (w === 'c') {
      await u.caption(t);
      continue;
    }
    if (!tall && k === 'mum' && w === 'o') this.aim(25, 12, 24, 1.6);
    if (!tall && k === 'mum' && w === 'n') this.aim(20, 12, 32, 1.6);
    if (!tall && A.go && A.go[w]) {
      this.aim(...A.go[w], w === 'm' ? 0.8 : 1.2);
      if (k === 'last' && w === 'm') await u.nap(500);
    }
    await u.say(V[w], t, () => A[w], { big: w === 'm' || w === 'b', slow: w === 'm', below: A.below === w });
  }
  await u.nap(k === 'last' ? 1600 : 300);
};
