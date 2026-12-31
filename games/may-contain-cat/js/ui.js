// Everything written on the glass: the shopping list, the stickers you hold, what people say, the menus.
import { WORDS } from './words.js';

const el = (tag, cls = '', html = '') => {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (html) e.innerHTML = html;
  return e;
};
const WHO = { M: 'Loudspeaker', F: 'Fish', T: 'Till', W: '' };
export const DEFAULTS = { fov: 68, sens: 1, vol: 0.8, voice: 1, bob: true, subs: true, quality: 'auto', calm: false, invert: false };

export class UI {
  constructor(root) {
    this.root = root;
    this.set = { ...DEFAULTS };
    try {
      Object.assign(this.set, JSON.parse(localStorage.getItem('sayso.set') || '{}'));
    } catch {
      /* private window: keep the defaults */
    }
    root.innerHTML = `<div class="hud" hidden>
      <div class="list" aria-live="polite"><b>SHOPPING LIST</b><ol></ol></div>
      <div class="cross"><i></i><span></span></div>
      <div class="note" role="status"></div>
      <div class="talk" aria-live="polite"><em></em><p></p></div>
      <div class="card"></div>
      <div class="me" hidden><small>You are</small><u></u><kbd>Q</kbd></div>
      <div class="words"></div>
      <div class="pad"><button data-t="peel">Peel</button><button data-t="use">Hand</button><button data-t="self">Me</button><button data-t="jump">Jump</button><button data-t="back">Call back</button><button data-t="tear" hidden>Tear</button><button data-t="stop">Stop</button></div>
    </div><div class="fade"></div><div class="slow" hidden>Stocking the shelves…</div><div class="menu" hidden></div>`;
    const q = s => root.querySelector(s);
    this.hud = q('.hud');
    this.ol = q('.list ol');
    this.listBox = q('.list');
    this.cross = q('.cross');
    this.crossT = q('.cross span');
    this.noteBox = q('.note');
    this.talkBox = q('.talk');
    this.card = q('.card');
    this.me = q('.me');
    this.wordBox = q('.words');
    this.fader = q('.fade');
    this.menuBox = q('.menu');
    this.tearB = q('[data-t="tear"]');
    this.rects = null;
    this.cards = new Set();
    this.aimKey = '';
  }
  keep() {
    try {
      localStorage.setItem('sayso.set', JSON.stringify(this.set));
    } catch {
      /* nothing to do */
    }
  }
  /** the sticker for a word, as a small picture */
  sticker(w, h = 46) {
    const r = this.rects?.[w];
    if (!r) return `<span class="st">${w}</span>`;
    const W = 1 / (r[2] - r[0]),
      H = 1 / (r[3] - r[1]);
    return `<span class="st" role="img" aria-label="${w}" style="width:${h * 2}px;height:${h}px;background-size:${h * 2 * W}px ${h * H}px;background-position:${-r[0] * h * 2 * W}px ${-(1 - r[3]) * h * H}px"></span>`;
  }
  words(list, pick) {
    this.wordBox.innerHTML = list
      .map((w, i) => `<div class="w${i === pick ? ' on' : ''}" data-i="${i}">${this.sticker(w, i === pick ? 60 : 42)}<kbd>${i + 1}</kbd></div>`)
      .join('');
    this.wordBox.style.setProperty('--n', Math.max(6, list.length));
    const w = list[pick];
    if (w && w !== this.lastWord) {
      this.lastWord = w;
      clearTimeout(this.aboutT);
      this.wordBox.dataset.about = WORDS[w]?.about || '';
      this.wordBox.classList.add('tell');
      this.aboutT = setTimeout(() => this.wordBox.classList.remove('tell'), 3200);
    }
    if (!w) {
      this.lastWord = null;
      this.wordBox.classList.remove('tell');
    }
  }
  selfWord(w) {
    this.me.hidden = !w;
    if (w) {
      this.me.querySelector('u').innerHTML = this.sticker(w, 54);
      this.note(WORDS[w].you, 3.2);
    }
  }
  goal(t) {
    const old = this.ol.lastElementChild;
    if (old) {
      old.classList.add('done');
      while (this.ol.children.length > 2) this.ol.firstElementChild.remove();
    }
    if (!t) return;
    for (const o of [...this.ol.children]) if (o.textContent === t) o.remove();
    const li = el('li', 'new', `<span>${t}</span>`);
    this.ol.append(li);
    requestAnimationFrame(() => li.classList.remove('new'));
    this.goalText = t;
  }
  clearGoals() {
    this.ol.innerHTML = '';
  }
  /** what is under the cross */
  aim(a, g) {
    let cls = '',
      txt = '';
    if (g.you.held) {
      cls = 'hold';
      txt = 'Click to throw. E to put down.';
    } else if (g.you.pull) {
      cls = 'hold';
      txt = 'E to let go.';
    } else if (a) {
      const t = a.what,
        near = a.t < 2.7 * Math.max(1, g.you.k);
      if (a.still) cls = '';
      else if (a.packet) {
        cls = near ? 'grab' : 'thing';
      } else {
        cls = t.word ? 'peel' : near && (t.use || (t.spec && (g.you.canLift(t) || g.you.canPull(t)))) ? 'grab' : 'thing';
      }
    }
    if (!g.hasGun && cls === 'thing') cls = '';
    const hint =
      cls === 'peel' && !this.know.peel
        ? 'Right click: peel'
        : cls === 'grab' && a.what.verb
          ? a.what.verb
          : cls === 'grab' && !this.know.grab
            ? a.what.use
              ? 'E: use'
              : a.packet || g.you.canLift(a.what)
                ? 'E: pick up'
                : 'E: push or pull'
            : cls === 'hold' && !this.know.hold
              ? txt
              : '';
    const key = cls + hint;
    if (key === this.aimKey) return;
    this.aimKey = key;
    this.cross.className = 'cross ' + cls;
    this.crossT.textContent = this.keys(hint);
  }
  know = { peel: false, grab: false, hold: false };
  /** the same advice for a mouse, a gamepad or a finger */
  keys(t) {
    const m = this.hands;
    if (!m || m === 'mouse') return t;
    const pad = m === 'pad',
      K = pad ? ['LT', 'RT', 'RT', 'X', 'Y', 'Up'] : ['Peel', 'A tap', 'Tap', 'Hand', 'Me', 'Tear'];
    t = t.replace(
      'W A S D walks. Shift runs. Space jumps.',
      pad ? 'The left stick walks, the right one looks. A jumps.' : 'Your left thumb walks. Your right thumb looks around.',
    );
    return [/Right click/g, /Left click/g, /\bClick\b/g, /\bE\b/g, /\bQ\b/g, /\bT\b/g].reduce((s, r, i) => s.replace(r, K[i]), t);
  }
  with(m) {
    if (this.hands === m) return;
    this.hands = m;
    this.aimKey = '?';
    this.me.querySelector('kbd').textContent = this.keys('Q');
    document.body.classList.toggle('touch', m === 'touch');
    if (this.cardText) this.card.innerHTML = this.keys(this.cardText);
  }
  learn(k) {
    this.know[k] = true;
    this.aimKey = '?';
  }
  note(t, s = 2.4) {
    this.noteBox.textContent = this.keys(t);
    this.noteBox.classList.add('on');
    clearTimeout(this.noteT);
    this.noteT = setTimeout(() => this.noteBox.classList.remove('on'), s * 1000);
  }
  speak(l) {
    if (!this.set.subs && l.who !== 'W') return;
    this.talkBox.className = 'talk on ' + l.who;
    this.talkBox.querySelector('em').textContent = WHO[l.who] || '';
    this.talkBox.querySelector('p').textContent = l.text;
  }
  quiet() {
    this.talkBox.classList.remove('on');
  }
  tip(id, html) {
    if (this.cards.has(id)) return;
    this.cards.add(id);
    this.cardId = id;
    this.cardText = html;
    this.card.innerHTML = this.keys(html);
    this.card.classList.add('on');
    clearTimeout(this.cardT);
    this.cardT = setTimeout(() => this.card.classList.remove('on'), 16000);
  }
  tipDone(id) {
    this.cards.add(id);
    if (this.cardId === id) this.card.classList.remove('on');
  }
  fade(to, s = 0.6, colour = '#000') {
    this.fader.style.transitionDuration = s + 's';
    this.fader.style.background = colour;
    this.fader.style.opacity = to;
  }
  /** a door that is slow to open */
  waiting(on) {
    this.root.querySelector('.slow').hidden = !on;
  }
  save() {
    this.root.dispatchEvent(new CustomEvent('save', { detail: arguments[0] }));
  }
  aimOff() {
    this.cross.className = 'cross';
  }
  next(n) {
    this.root.dispatchEvent(new CustomEvent('next', { detail: n }));
  }
  show(on) {
    this.hud.hidden = !on;
  }
  /** only the picture, and what is said */
  film(on) {
    this.hud.classList.toggle('film', !!on);
  }
}
