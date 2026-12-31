// Keyboard, gamepad and fingers, all turned into the same few wishes.
const MAP = {
  KeyA: 'left',
  ArrowLeft: 'left',
  KeyD: 'right',
  ArrowRight: 'right',
  Space: 'jump',
  KeyW: 'jump',
  ArrowUp: 'jump',
  KeyS: 'down',
  ArrowDown: 'down',
  KeyE: 'act',
  Enter: 'act',
  KeyF: 'act',
  KeyR: 'early',
  Escape: 'back',
  KeyP: 'back',
  Digit1: 'n1',
  Digit2: 'n2',
  Digit3: 'n3',
  Digit4: 'n4',
  Digit5: 'n5',
  Digit6: 'n6',
  Numpad1: 'n1',
  Numpad2: 'n2',
  Numpad3: 'n3',
  Numpad4: 'n4',
  Numpad5: 'n5',
  Numpad6: 'n6',
};
export class Input {
  constructor() {
    this.held = {};
    this.hit = new Set();
    this.touch = 0;
    this.how = 'keys';
    this.ax = 0;
    this.pad = {};
    this.fing = {};
    this.onhow = null;
    addEventListener('keydown', e => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const a = MAP[e.code];
      if (!a) return;
      const t = e.target;
      if (t && /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName)) return;
      const btn = t && t.tagName === 'BUTTON' && (e.code === 'Enter' || e.code === 'Space');
      if (!btn) e.preventDefault();
      this.way('keys');
      if (!e.repeat) {
        this.held[a] = 1;
        if (!btn) {
          this.hit.add(a);
          if (e.code === 'ArrowUp' || e.code === 'KeyW') this.hit.add('up');
        }
      }
    });
    addEventListener('keyup', e => {
      const a = MAP[e.code];
      if (a) this.held[a] = 0;
    });
    addEventListener('blur', () => this.clear());
    document.addEventListener('visibilitychange', () => document.hidden && this.clear());
  }
  way(h) {
    if (this.how !== h) {
      this.how = h;
      this.onhow && this.onhow(h);
    }
  }
  clear() {
    this.held = {};
    this.fing = {};
    this.ax = 0;
    this.pad = {};
  }
  poll() {
    const g = (navigator.getGamepads ? [...navigator.getGamepads()] : []).find(p => p && p.connected && p.buttons.length > 9);
    if (!g) {
      this.gx = 0;
      return;
    }
    const b = i => g.buttons[i] && g.buttons[i].pressed,
      x = Math.abs(g.axes[0]) > 0.28 ? g.axes[0] : 0,
      y = Math.abs(g.axes[1]) > 0.55 ? g.axes[1] : 0;
    const S = {
      jump: b(0),
      back: b(1),
      act: b(2),
      early: b(3),
      pause: b(9),
      left: b(14) || x < -0.5,
      right: b(15) || x > 0.5,
      down: b(13) || y > 0.5,
      up: b(12) || y < -0.5,
    };
    for (const k in S) {
      if (S[k] && !this.pad[k]) {
        this.way('pad');
        this.hit.add(k === 'pause' ? 'back' : k);
      }
    }
    this.pad = S;
    this.gx = b(14) ? -1 : b(15) ? 1 : x;
  }
  took(a) {
    const h = this.hit.has(a);
    this.hit.delete(a);
    return h;
  }
  end() {
    this.hit.clear();
  }
  get x() {
    const k = (this.held.right ? 1 : 0) - (this.held.left ? 1 : 0);
    return k || this.gx || this.ax || 0;
  }
  get jump() {
    return this.held.jump || this.pad.jump || this.fing.jump ? 1 : 0;
  }
  get down() {
    return this.held.down || this.pad.down || this.fing.down ? 1 : 0;
  }
  // thumbs: slide the left one to walk, press the right one to jump
  thumbs(root) {
    const pad = root.querySelector('.walk'),
      nub = root.querySelector('.nub'),
      J = root.querySelector('.jump');
    let id = null,
      ox = 0,
      oy = 0;
    const set = (x, y) => {
      const r = pad.getBoundingClientRect(),
        cx = r.left + r.width / 2,
        d = x - cx,
        w = r.width / 2;
      this.ax = Math.abs(d) < w * 0.12 ? 0 : Math.max(-1, Math.min(1, d / (w * 0.55)));
      const dn = y - oy > 46;
      if (dn && !this.fing.down) this.fing.down = 1;
      if (!dn) this.fing.down = 0;
      nub.style.transform = `translate(${Math.max(-w * 0.6, Math.min(w * 0.6, d))}px,${Math.max(0, Math.min(26, y - oy))}px)`;
    };
    pad.addEventListener('pointerdown', e => {
      e.preventDefault();
      this.way('touch');
      id = e.pointerId;
      try {
        pad.setPointerCapture(id);
      } catch {}
      ox = e.clientX;
      oy = e.clientY;
      pad.classList.add('on');
      set(e.clientX, e.clientY);
    });
    pad.addEventListener('pointermove', e => {
      if (e.pointerId === id) set(e.clientX, e.clientY);
    });
    const up = e => {
      if (e.pointerId !== id) return;
      id = null;
      this.ax = 0;
      this.fing.down = 0;
      pad.classList.remove('on');
      nub.style.transform = '';
    };
    for (const k of ['pointerup', 'pointercancel', 'lostpointercapture']) pad.addEventListener(k, up);
    const press = (el, on, off) => {
      let p = null;
      el.addEventListener('pointerdown', e => {
        e.preventDefault();
        this.way('touch');
        p = e.pointerId;
        try {
          el.setPointerCapture(p);
        } catch {}
        el.classList.add('on');
        on();
      });
      const u = e => {
        if (e.pointerId !== p) return;
        p = null;
        el.classList.remove('on');
        off && off();
      };
      for (const k of ['pointerup', 'pointercancel', 'lostpointercapture']) el.addEventListener(k, u);
    };
    press(
      J,
      () => {
        this.fing.jump = 1;
        this.hit.add('jump');
      },
      () => (this.fing.jump = 0),
    );
    this.press = press;
  }
}
