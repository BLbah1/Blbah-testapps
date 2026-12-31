// Everything made of felt that sits on top of the picture.
import ICONS from './icons.js';
import { TOWER, ORDER } from './stats.js';
import { TOW, PATCH } from './story.js';
export const $ = q => document.querySelector(q);
const mk = (t, c, h) => {
  const e = document.createElement(t);
  if (c) e.className = c;
  if (h != null) e.innerHTML = h;
  return e;
};
export const icon = (n, st = '') => {
  const i = ICONS.at[n] ?? 0,
    c = i % ICONS.cols,
    r = Math.floor(i / ICONS.cols);
  return `<i class="ic" style="background-size:${ICONS.cols * 100}% ${ICONS.rows * 100}%;background-position:${((c / (ICONS.cols - 1)) * 100).toFixed(3)}% ${((r / (ICONS.rows - 1)) * 100).toFixed(3)}%;${st}"></i>`;
};
const PN = ['pockets', 'deep', 'loud', 'hands', 'shoes', 'wind', 'socks', 'nap', 'heavy', 'bowl', 'yawn', 'cheap', 'feather'];
const KEY = {
  keys: { jump: 'Space', act: 'E', early: 'R', down: 'S', walk: 'A</kbd> <kbd>D', back: 'Esc' },
  pad: { jump: 'A', act: 'X', early: 'Y', down: '↓', walk: '◄</kbd> <kbd>►', back: 'Start' },
  touch: { jump: 'Jump', act: 'Build', early: 'Tap', down: 'pull down', walk: 'slide', back: 'II' },
};
export class UI {
  constructor(inp, snd) {
    this.inp = inp;
    this.snd = snd;
    this.hudOn = false;
    this.bubs = [];
    this.c = {};
    this.wait = null;
    this.tipText = '';
    this.map = null;
    document.querySelectorAll('.ic[data-i]').forEach(e => (e.outerHTML = icon(e.dataset.i)));
    addEventListener('pointerdown', e => {
      if (this.wait && !e.target.closest('button')) {
        this.push();
      }
    });
    this.calm = false;
    this.fast = false;
  }
  push() {
    const w = this.wait;
    if (w) w();
  }
  k(a) {
    const m = this.inp.how;
    return m === 'touch' ? `<b class="num">${KEY.touch[a]}</b>` : `<kbd>${KEY[m][a]}</kbd>`;
  }
  size(big) {
    const w = innerWidth,
      h = innerHeight,
      p = h > w,
      e = p ? Math.max(14, Math.min(24, Math.min(w / 25.5, h / 42))) : Math.max(12.5, Math.min(23, Math.min(w / 80, h / 43)));
    this.e = e * (big ? 1.18 : 1);
    document.documentElement.style.setProperty('--e', this.e.toFixed(2) + 'px');
  }
  touch(on) {
    document.body.classList.toggle('touch', on);
    $('#pads').hidden = !(on && this.hudOn);
  }
  // ---- counters ----
  hud(on) {
    this.hudOn = on;
    const h = $('#hud');
    if (on) h.hidden = false;
    requestAnimationFrame(() => h.classList.toggle('off', !on));
    $('#pads').hidden = !(on && this.inp.how === 'touch');
    if (!on) {
      this.tip('');
      $('#boss').hidden = true;
    }
  }
  fresh(s, L) {
    this.c = {};
    const g = $('#eye svg'),
      N = s.sleepMax;
    g.innerHTML = Array.from({ length: N }, (_, i) => {
      const a = -Math.PI / 2 + ((i + 0.5) / N) * Math.PI * 2,
        x = Math.cos(a),
        y = Math.sin(a),
        q = 0.055;
      return `<line x1="${(x * 36 - y * q * 36).toFixed(1)}" y1="${(y * 36 + x * q * 36).toFixed(1)}" x2="${(x * 55 + y * q * 55).toFixed(1)}" y2="${(y * 55 - x * q * 55).toFixed(1)}" style="--dx:${(x * 26).toFixed(0)}px;--dy:${(y * 26 + 14).toFixed(0)}px"/>`;
    }).join('');
    $('#when b').textContent = L.at;
    const n = L.waves.length;
    $('#pips').innerHTML = Array.from({ length: n }, (_, i) => `<i class="${L.boss === i ? 'big' : ''}"></i>`).join('');
    $('#next').classList.add('off');
  }
  counters(s) {
    const c = this.c,
      z = Math.floor(s.z);
    if (c.z !== z) {
      $('#zs b').textContent = z;
      if (z > (c.z ?? z)) {
        const e = $('#zs');
        e.classList.remove('bump');
        void e.offsetWidth;
        e.classList.add('bump');
      }
      c.z = z;
    }
    if (c.sl !== s.sleep) {
      const N = s.sleepMax,
        L = [...$('#eye svg').children];
      L.forEach((l, i) => l.classList.toggle('gone', i >= Math.ceil(s.sleep)));
      const u = s.sleep / N,
        f = s.sleep <= 0 ? 4 : u > 0.85 ? 0 : u > 0.6 ? 1 : u > 0.32 ? 2 : 3;
      $('#eye i').style.backgroundPosition = `${f * 25}% 0`;
      if (c.sl != null && s.sleep > c.sl) {
        const e = $('#eye');
        e.classList.remove('hurt');
        void e.offsetWidth;
      }
      if (c.sl != null && s.sleep < c.sl) {
        const e = $('#eye');
        e.classList.remove('hurt');
        void e.offsetWidth;
        e.classList.add('hurt');
        this.snd.play('stitch', 0.6);
      }
      $('#eye').setAttribute('aria-label', `Bernard can sleep through ${Math.ceil(s.sleep)} more rings`);
      c.sl = s.sleep;
    }
    const w = s.wave + (s.on ? 0.5 : 0);
    if (c.w !== w) {
      [...$('#pips').children].forEach((p, i) => {
        p.classList.toggle('done', i < s.wave);
        p.classList.toggle('now', i === s.wave && s.on);
      });
      c.w = w;
    }
    const showN = !s.on && !s.over && !s.hold && s.wave < s.L.waves.length;
    if (c.n !== (showN ? s.wave : -1)) {
      c.n = showN ? s.wave : -1;
      const e = $('#next');
      if (showN) {
        const m = {};
        for (const q of s.groups()) m[q[0]] = (m[q[0]] || 0) + q[1];
        e.querySelector('.who').innerHTML =
          (s.L.boss === s.wave ? '<span class="num">!?</span>' : '') +
          Object.entries(m)
            .map(([k, n]) => `<span class="num">${icon('c_' + k)}${n}</span>`)
            .join('');
        c.sec = null;
      }
      e.classList.toggle('off', !showN);
    }
    if (showN) {
      const t = Math.ceil(s.calm);
      if (c.sec !== t || c.how !== this.inp.how) {
        c.sec = t;
        c.how = this.inp.how;
        $('#next .in').textContent = t;
        const m = this.inp.how;
        $('#next small').innerHTML = `${m === 'touch' ? 'Tap' : this.k('early')} to start now${t > 2 ? `, +${t} Z` : ''}`;
      }
    }
    const T = s.town,
      b = $('#boss');
    if (T && !T.done && T.x > -3) {
      b.hidden = false;
      const k = T.st === 'open' ? T.t / (T.T || 11) : T.st === 'walk' ? T.hp / T.max : 0;
      b.firstChild.style.transform = `scaleX(${Math.max(0, k).toFixed(3)})`;
      b.classList.toggle('open', T.st === 'open');
      const t = T.st === 'open' ? 'Jump on its button!' : `The town clock  ${'●'.repeat(T.left)}${'○'.repeat(3 - T.left)}`;
      if (c.bt !== t) b.lastChild.textContent = c.bt = t;
    } else if (!b.hidden) b.hidden = true;
  }
  poor() {
    const e = $('#zs');
    e.classList.remove('no');
    void e.offsetWidth;
    e.classList.add('no');
    this.snd.play('no', 0.5);
  }
  tip(html) {
    if (html === this.tipText) return;
    this.tipText = html;
    const e = $('#tip');
    if (html) e.firstElementChild.innerHTML = html;
    e.classList.toggle('off', !html);
  }
  big(a, b, T = 2100) {
    const e = $('#big');
    e.hidden = false;
    e.querySelector('b').textContent = a;
    e.querySelector('span').textContent = b;
    e.classList.remove('off', 'in');
    void e.offsetWidth;
    e.classList.add('in');
    clearTimeout(this.bt);
    this.bt = setTimeout(() => {
      e.classList.add('off');
      this.bt = setTimeout(() => (e.hidden = true), 500);
    }, T);
  }
  // somebody is nearly at the ear and you can't see it: a badge at the edge of the screen, pointing
  edge(L) {
    const E =
      this.eg ||
      (this.eg = [0, 1, 2].map(() => {
        const e = mk('div', 'edge', '<i class="pt"></i><b></b>');
        e.hidden = true;
        $('#ui').insertBefore(e, $('#bubs'));
        return e;
      }));
    E.forEach((e, i) => {
      const q = L[i];
      e.hidden = !q;
      if (!q) return;
      if (e.k !== q.i) {
        e.k = q.i;
        e.lastChild.innerHTML = icon(q.i);
      }
      e.classList.toggle('hot', q.hot);
      e.style.transform = `translate(${q.x.toFixed(1)}px,${q.y.toFixed(1)}px)`;
      e.firstChild.style.transform = `rotate(${q.a.toFixed(2)}rad)`;
    });
  }
  // ---- talk ----
  // who says it, where their head is (a function), and the words. resolves when the reader moves on
  async say(who, words, at, o = {}) {
    const e = mk('div', 'bub felt cream in' + (o.dream ? ' dream' : '') + (who === 'bern' || o.big ? ' big' : '')),
      p = mk('p');
    e.append(p);
    $('#bubs').append(e);
    const b = { e, at, o };
    this.bubs.push(b);
    this.place(b);
    const quick = o.auto || o.dream;
    await this.type(p, words, who, quick, o);
    if (o.auto || o.dream) {
      await this.nap(o.hold || 1300 + words.length * 45);
    } else {
      e.classList.add('ready');
      await this.tap();
    }
    this.drop(b);
  }
  drop(b) {
    b.e.remove();
    this.bubs = this.bubs.filter(q => q !== b);
  }
  clear() {
    for (const b of this.bubs) b.e.remove();
    this.bubs = [];
    $('#cap').hidden = true;
    $('#note').hidden = true;
  }
  nap(ms) {
    return new Promise(ok => {
      const t0 = performance.now(),
        f = () => {
          if (this.fast || performance.now() - t0 >= ms) ok();
          else setTimeout(f, 30);
        };
      f();
    });
  }
  tap() {
    if (this.fast) return Promise.resolve();
    return new Promise(ok => {
      this.wait = () => {
        this.wait = null;
        this.snd.play('pop', 0.12);
        ok();
      };
    });
  }
  async type(p, words, who, quick, o = {}) {
    const W = [...words];
    let cut = this.calm || this.fast;
    if (!quick)
      this.wait = () => {
        cut = true;
      };
    let i = 0,
      last = -9;
    const show = n => {
      p.innerHTML = esc(W.slice(0, n).join('')) + `<u>${esc(W.slice(n).join(''))}</u>\u2060<i class="go"></i>`;
    };
    show(0);
    const per = (o.slow ? 46 : 27) * (who === 'bern' ? 1.8 : 1);
    while (i < W.length && !cut && !this.fast) {
      i++;
      show(i);
      const ch = W[i - 1];
      if (/[a-z0-9]/i.test(ch) && i - last > 2) {
        last = i;
        if (!o.mute) this.snd.say(who, o.dream ? 0.07 : 0.2);
      }
      await new Promise(r => setTimeout(r, /[.!?…]/.test(ch) && W[i] === ' ' ? per * 7 : ch === ',' ? per * 4 : per));
    }
    show(W.length);
    if (!quick) this.wait = null;
  }
  async caption(words, o = {}) {
    const c = $('#cap'),
      p = c.firstElementChild;
    c.hidden = false;
    c.classList.remove('ready');
    await this.type(p, words, o.who || 'nod', false, o);
    c.classList.add('ready');
    await this.tap();
    if (!o.keep) c.hidden = true;
  }
  async paper(words) {
    const n = $('#note');
    n.textContent = words;
    n.hidden = false;
    n.style.animation = 'none';
    void n.offsetWidth;
    n.style.animation = '';
    this.snd.play('page', 0.5);
    for (let i = 0; i < 4; i++) this.snd.say('note', 0.1);
    await this.nap(350);
    await this.tap();
    n.hidden = true;
  }
  place(b) {
    const q = b.at && b.at();
    if (!q || !this.map) return;
    const [x, y] = this.map(q[0], q[1]),
      e = b.e,
      w = e.offsetWidth,
      h = e.offsetHeight,
      W = innerWidth,
      H = innerHeight,
      m = 8;
    let X = x - w / 2,
      Y = y - h - this.e * 1.1,
      up = false;
    const topm = m;
    if (b.o.below) {
      Y = y + this.e * 1.2;
      up = true;
    } else if (Y < topm) {
      if (y + this.e * 3.4 + h < H * 0.8) {
        Y = y + this.e * 3.2;
        up = true;
      } else Y = topm;
    }
    X = Math.max(m, Math.min(W - w - m, X));
    Y = Math.min(H - h - m, Y);
    const tx = Math.max(-w / 2 + this.e * 1.9, Math.min(w / 2 - this.e * 1.9, x - (X + w / 2)));
    e.classList.toggle('up', up);
    e.style.setProperty('--tx', tx.toFixed(0) + 'px');
    e.style.transform = `translate(${X.toFixed(1)}px,${Y.toFixed(1)}px)`;
  }
  frame() {
    for (const b of this.bubs) this.place(b);
  }
  // ---- building ----
  menu(s, slot, pick) {
    const m = $('#menu'),
      w = slot.tower,
      it = [];
    m.innerHTML = '';
    const num = this.inp.how === 'keys';
    const add = (o, html, cls = '') => {
      const i = it.length,
        b = mk('button', 'card felt ' + cls, html + (num ? `<kbd>${i + 1}</kbd>` : ''));
      o.el = b;
      it.push(o);
      b.addEventListener('pointerenter', e => {
        if (e.pointerType === 'mouse') sel(i);
      });
      b.addEventListener('click', () => {
        sel(i);
        pick(o);
      });
      m.append(b);
    };
    const cost = c => `<span class="cost">${icon('z')}${c}</span>`,
      P = c => Math.round(c * (1 - 0.1 * (s.perk.cheap || 0)));
    if (!w)
      for (const k of ORDER) {
        if (!s.can.has(k)) continue;
        add(
          { k, r: TOWER[k].lv[0].r || TOWER[k].lv[0].glow, c: s.price(k) },
          `${icon(k + '1')}<b>${TOW[k][0]}</b>${cost(s.price(k))}<span class="say">${TOW[k][1]}</span>`,
        );
      }
    else {
      const nx = s.next(w);
      m.append(mk('div', 'hd num', w.lv === 3 ? w.s.name : TOW[w.k][0]));
      nx.forEach((n, i) =>
        add(
          { up: i, r: n.r || n.glow, c: P(n.cost) },
          `${icon(w.k + (w.lv === 1 ? 2 : 3 + i))}<b>${n.name || 'Make it better'}</b>${cost(P(n.cost))}<span class="say">${n.say || better(w)}</span>`,
          'wide',
        ),
      );
      if (w.k === 'cat')
        add(
          { pet: 1, c: 0 },
          `${icon('cat' + (w.lv < 3 ? w.lv : 2 + w.br))}<b>Stroke</b><span class="say">${w.petT && s.t - w.petT < 12 ? 'She’s had enough for now.' : 'Twice as fast for a while.'}</span>`,
          'small',
        );
      add({ away: 1, c: 0 }, `${icon('z5')}<b>Put away</b><span class="say">You get ${Math.round(w.spent * 0.7)} Z’s back.</span>`, 'small');
    }
    let at = 0;
    const sel = i => {
      at = (i + it.length) % it.length;
      it.forEach((o, j) => {
        o.el.classList.toggle('sel', j === at);
        o.el.classList.toggle('poor', o.c > s.z);
      });
      this.pick = it[at];
    };
    m.hidden = false;
    sel(
      Math.max(
        0,
        it.findIndex(o => o.c <= s.z),
      ),
    );
    $('#tip').classList.add('off');
    this.tipText = '';
    return {
      move: d => {
        sel(at + d);
        this.snd.play('tick', 0.2);
      },
      go: () => pick(it[at]),
      n: i => {
        if (it[i]) {
          sel(i);
          pick(it[i]);
        }
      },
      close: () => {
        m.hidden = true;
        m.innerHTML = '';
        this.pick = null;
      },
      fresh: () => sel(at),
    };
  }
  // ---- a card in the middle: resolves with the number of the button ----
  box(html, q = '.btn,.patch', o = {}) {
    const b = $('#box');
    b.innerHTML = `<div class="${o.bare ? '' : 'felt'}">${html}</div>`;
    b.hidden = false;
    const v = $('#veil');
    if (o.veil !== false) {
      v.hidden = false;
      requestAnimationFrame(() => v.classList.add('on'));
    }
    const L = [...b.querySelectorAll(q)];
    let at = o.at || 0;
    const sel = i => {
      at = (i + L.length) % L.length;
      L.forEach((e, j) => e.classList.toggle('sel', j === at));
      if (o.sel) o.sel(at);
    };
    return new Promise(ok => {
      const done = i => {
        b.hidden = true;
        b.innerHTML = '';
        v.classList.remove('on');
        v.hidden = true;
        this.modal = null;
        this.snd.play('pop', 0.3);
        ok(i);
      };
      L.forEach((e, i) => {
        e.addEventListener('click', ev => {
          ev.preventDefault();
          if (o.on && o.on(i, e) === false) return;
          done(i);
        });
        e.addEventListener('pointerenter', ev => ev.pointerType === 'mouse' && sel(i));
      });
      this.modal = {
        move: d => {
          sel(at + d);
          this.snd.play('tick', 0.2);
        },
        go: () => L[at] && L[at].click(),
        back: o.back ? () => done(-1) : null,
        n: i => L[i] && L[i].click(),
        done,
      };
      sel(at);
    });
  }
  patches(three, line = '') {
    return this.box(
      `${line ? `<p style="margin-bottom:.7em">${line}</p>` : ''}<h2 style="font-size:2em;text-shadow:0 .08em .3em #0008">Sew on a patch</h2><div class="row">${three
        .map(k => {
          const i = PN.indexOf(k);
          return `<button class="patch"><i style="background-position:${((i % 7) / 6) * 100}% ${Math.floor(i / 7) * 100}%"></i><div><b>${PATCH[k][0]}</b><span>${PATCH[k][1]}</span></div></button>`;
        })
        .join('')}</div>`,
      '.patch',
      { bare: 1, at: 1 },
    );
  }
  meet(k) {
    return this.box(
      `<div style="display:flex;flex-direction:column;align-items:center">${icon(k + '1', 'font-size:8.2em;margin:-.05em 0 .02em')}<h2>${TOW[k][0]}</h2><p style="max-width:22em">${TOW[k][1]}</p><div class="row"><button class="btn felt gold">Good</button></div></div>`,
    );
  }
}
const esc = t => t.replace(/&/g, '&amp;').replace(/</g, '&lt;'),
  better = w =>
    ({
      pillow: 'Faster, heavier pillows.',
      yarn: 'Bigger tangles.',
      sheep: 'Stronger sheep, more often.',
      cat: 'Sits longer, and heavier.',
      book: 'Even more boring.',
      lamp: 'Reaches further.',
    })[w.k];
