// What each chapter looks like: which parts of the building move, and the mood of each place.
import * as THREE from 'three';
import { CatMesh, Herd } from './actors.js';
const V3 = a => new THREE.Vector3(...a);

/** a place with its own mood. fog: [density, falloff, floor, most] */
const mood = o => ({ expo: 1.55, fog: [0.01, 0.12, 0, 0.6], fogC: '#0a1a24', gain: '#ffffff', sat: 1.12, vig: 0.34, bloom: 0.035, lamp: 0.55, ...o });

export class Stage {
  constructor(view, rooms) {
    this.v = view;
    this.rooms = rooms;
    this.places = [];
    this.now = null;
    this.look = null;
  }
  /** photograph the surroundings once from the middle of each place, for everything shiny */
  prepare(places) {
    const { gfx } = this.v;
    this.places = places;
    for (const p of places) {
      p.cube = new THREE.WebGLCubeRenderTarget(128, { type: THREE.HalfFloatType, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter });
      gfx.u.uFog.value.set(...p.mood.fog);
      gfx.u.uFogC.value.set(p.mood.fogC);
      gfx.takeCube(V3(p.eye), V3(p.lo), V3(p.hi), [], p.cube);
    }
    this.now = null;
  }
  frame(dt) {
    const { gfx, g } = this.v,
      u = gfx.u,
      p = g.you.p,
      L = gfx.look;
    const at = this.places.find(q => q.in(p, g)) || this.places[0];
    if (at !== this.now) {
      const first = !this.now;
      this.now = at;
      u.uCube.value = at.cube.texture;
      u.uCubeP.value.set(...at.eye);
      u.uCubeLo.value.set(...at.lo);
      u.uCubeHi.value.set(...at.hi);
      u.uCubeK.value = 1;
      this.rooms[at.room]?.enter(true);
      this.v.snd.place(at.name);
      if (first) this.k = 1;
    }
    const m = at.mood,
      k = this.k === 1 ? 1 : Math.min(1, dt * 2.2);
    this.k = 0;
    const mix = (a, b) => a + (b - a) * k;
    L.expo = mix(L.expo, m.expo);
    L.sat = mix(L.sat, m.sat);
    L.vig = mix(L.vig, m.vig);
    L.bloom = mix(L.bloom, m.bloom);
    L.gain.lerp(new THREE.Color(m.gain), k);
    u.uFogC.value.lerp(new THREE.Color(m.fogC), k);
    const f = u.uFog.value;
    f.set(mix(f.x, m.fog[0]), mix(f.y, m.fog[1]), mix(f.z, m.fog[2]), mix(f.w, m.fog[3]));
    this.v.lamp = mix(this.v.lamp ?? m.lamp, m.lamp);
    this.each?.(dt, g);
    const d = this.dark || 0,
      n = this.night || [0.05, 0.075, 0.14];
    u.uBake.value.setRGB(1 + (n[0] - 1) * d, 1 + (n[1] - 1) * d, 1 + (n[2] - 1) * d);
    u.uGlow.value = 1 - d * 0.985;
    u.uCubeK.value = 1 - d * 0.9;
  }
  leave() {
    const u = this.v.gfx.u;
    u.uBake.value.setRGB(1, 1, 1);
    u.uGlow.value = 1;
    u.uCubeK.value = 1;
    for (const p of this.places) p.cube.dispose();
    for (const b of this.beams || []) b.removeFromParent();
    this.v.fx.weather(false);
  }
}

const CONF = [
  [0.9, 0.3, 0.17],
  [0.95, 0.76, 0.15],
  [0.1, 0.53, 0.54],
  [0.85, 0.27, 0.54],
  [0.17, 0.6, 0.82],
];
const COATS = [null, [0.4, 0.42, 0.45], [0.05, 0.05, 0.055], [0.86, 0.78, 0.64], [0.3, 0.19, 0.11], [0.25, 0.28, 0.33], [0.62, 0.44, 0.26]];
export const STAGES = {
  till(view, rooms) {
    const st = new Stage(view, rooms),
      { gfx, fx } = view,
      S = view.g.chapter.s,
      R = rooms.lit,
      D = rooms.dawn;
    for (const [f, n] of [
      [S.shutter, 'shutter'],
      [S.colds, 'colddoor'],
      [S.L, 'doorL'],
      [S.R, 'doorR'],
      [S.ride, 'rocket'],
      [S.priceF, 'price'],
      [S.screenF, 'screen'],
    ])
      view.part(f, n, R);
    D.enter(false);
    R.enter(true);
    st.night = [0.035, 0.05, 0.1];
    // the till's screen
    const c = document.createElement('canvas');
    c.width = 512;
    c.height = 320;
    const x = c.getContext('2d'),
      tx = new THREE.CanvasTexture(c);
    tx.colorSpace = THREE.SRGBColorSpace;
    tx.anisotropy = 4;
    const face = new THREE.Mesh(new THREE.PlaneGeometry(0.53, 0.331), gfx.lit(tx, 1.25));
    face.position.z = 0.0045;
    S.screenF.mesh.add(face);
    let shown = '';
    const draw = () => {
      const [a, b] = S.screen;
      x.fillStyle = '#0d1a13';
      x.fillRect(0, 0, 512, 320);
      x.fillStyle = '#a8f0c4';
      x.textAlign = 'center';
      const put = (t, y, f, w = 460) => {
        let s = f;
        x.font = `400 ${s}px Dela, sans-serif`;
        while (x.measureText(t).width > w && s > 14) x.font = `400 ${--s}px Dela, sans-serif`;
        x.fillText(t, 256, y);
      };
      put(a, b ? 128 : 180, 84);
      if (b) {
        if (b.length > 18) {
          x.font = '700 40px Sofia, sans-serif';
          x.fillText(
            b.toLowerCase().replace(/^./, q => q.toUpperCase()),
            256,
            224,
          );
        } else put(b, 232, 72);
      }
      tx.needsUpdate = true;
    };
    let bag = null,
      party = false,
      tag = 'BISCUIT';
    view.actors.cat.says('BISCUIT');
    st.prepare([
      {
        name: 'dawn',
        room: 'dawn',
        in: p => p.z > 21.7,
        eye: [0, 2.2, 30],
        lo: [-24, 0, 21.6],
        hi: [24, 14, 48],
        mood: mood({ fog: [0.004, 0.08, 0, 0.35], fogC: '#e8a888', lamp: 0, expo: 1.12, sat: 1.06, bloom: 0.05, vig: 0.2 }),
      },
      {
        name: 'lobby',
        room: 'lit',
        in: p => p.z > 13.2,
        eye: [0, 1.8, 17.4],
        lo: [-6, 0, 13.3],
        hi: [6, 3.4, 21.5],
        mood: mood({ expo: 1.25, lamp: 0 }),
      },
      {
        name: 'lit',
        room: 'lit',
        in: () => true,
        eye: [0, 3.2, 6.8],
        lo: [-17, 0, -13],
        hi: [17, 5.2, 13],
        mood: mood({ expo: 1.3, fog: [0.002, 0.1, 0, 0.3], fogC: '#c8b89a', lamp: 0, vig: 0.24, sat: 1.08 }),
      },
    ]);
    st.each = (dt, g) => {
      if (S.flicker > 0) {
        S.flicker -= dt;
        st.dark = Math.random() < 0.45 * S.flicker ? 0.85 : S.dark;
      } else st.dark = S.dark;
      gfx.uDawn.value = S.dawn * 0.9;
      const key = S.screen.join('|');
      if (key !== shown) {
        shown = key;
        draw();
      }
      if (S.tag !== tag) {
        tag = S.tag;
        view.actors.cat.says(tag);
        fx.bits(new THREE.Vector3(S.cat.p.x, S.cat.p.y + 0.2, S.cat.p.z));
      }
      if (S.riding && S.ride.mesh) {
        const r = S.rock || 0;
        S.ride.mesh.rotation.x = Math.sin(r * 2.6) * 0.09;
        S.ride.mesh.position.y = 0.34 + Math.sin(r * 5.2) * 0.02;
      }
      if (S.fishOut && !bag) {
        bag = view.hands.copyBag();
        gfx.scene.add(bag);
        view.parts.counterbag = bag;
        bag.position.set(8.98, 1.17, 9.12);
        bag.rotation.y = -Math.PI / 2;
      }
      if (bag) {
        const sp = g.speaking?.who === 'F',
          t = view.t,
          F = bag.userData.fish;
        F.userData.jaw.rotation.z = sp ? (0.5 + 0.5 * Math.sin(t * 23) * Math.sin(t * 9.1)) * 0.42 : 0;
        F.rotation.y = -0.6 + Math.sin(t * 0.5) * 0.5;
        F.position.y = -0.172 + Math.sin(t * 1.3) * 0.006;
      }
      if (S.party && !party) {
        party = true;
        for (let i = 0; i < 230; i++) {
          const c_ = CONF[i % 5],
            p = { x: 8.4 + (Math.random() - 0.5) * 5, y: 3.6 + Math.random() * 1.3, z: 8.9 + (Math.random() - 0.5) * 3.6 };
          fx.bit(p, { v: 0.7, size: 0.05, colour: c_, life: 14, g: 1.1 + Math.random() });
        }
      }
      D.group.visible = g.you.p.z > 12.4 || S.shut > 0.02;
    };
    const off = st.leave.bind(st);
    st.leave = () => {
      off();
      gfx.uDawn.value = 0;
      view.actors.cat.says('BISCUIT');
    };
    return st;
  },
  warehouse(view, rooms) {
    const st = new Stage(view, rooms),
      { gfx, fx } = view,
      S = view.g.chapter.s,
      R = rooms.ware;
    R.enter(true);
    for (const [f, n] of [
      [S.liftF, 'liftplate'],
      [S.door, 'officedoor'],
      [S.exitF, 'liftdoor'],
      [S.card, 'card'],
    ])
      view.part(f, n, R);
    st.beams = [
      [-10.6, 8.6, 6.3, 0.05],
      [0.4, 4.0, 6.3, 0.045],
      [-11.6, -3.6, 6.3, 0.035],
      [3.7, -5.4, 7.3, 0.045],
      [12.6, 7.4, 6.3, 0.03],
      [9.4, -7.4, 7.9, 0.05],
    ].map(([x, z, y, k]) => fx.beam([x, y, z], [x, x > 5 && z < -4.2 ? 4.8 : 0, z], 0.16, 3.0, '#ffb070', k, R.group));
    const herd = new Herd(view.actors.kit, gfx);
    gfx.scene.add(herd.root);
    let made = 0;
    st.prepare([
      {
        name: 'office',
        room: 'ware',
        in: p => p.z < -11.15 && p.y > 4,
        eye: [9.5, 6.4, -13.6],
        lo: [6.4, 4.8, -16.2],
        hi: [12.6, 7.5, -11.1],
        mood: mood({ expo: 1.5, fog: [0.002, 0.1, 4, 0.2], fogC: '#2a1c10', lamp: 0, sat: 1.05 }),
      },
      {
        name: 'ware',
        room: 'ware',
        in: () => true,
        eye: [-1, 3, -5.6],
        lo: [-14, 0, -11],
        hi: [14, 9, 11],
        mood: mood({ expo: 2.2, fog: [0.016, 0.1, 0, 0.7], fogC: '#0a0f18', lamp: 0, vig: 0.42, bloom: 0.05 }),
      },
    ]);
    st.each = dt => {
      herd.frame(S.herd, view.t);
      while (made < S.strays.length) {
        const q = S.strays[made++],
          c = COATS[q.coat];
        q.mesh = new CatMesh(view.actors.kit, 'CAT', { layers: 7, coat: new THREE.Vector4(...c, 1), band: [0.05, 0.12, 0.3], iris: '#c2a23a' });
        gfx.scene.add(q.mesh.root);
        view.actors.extra.push(q);
      }
    };
    const off = st.leave.bind(st);
    st.leave = () => {
      off();
      herd.root.removeFromParent();
    };
    return st;
  },
  toys(view, rooms) {
    const st = new Stage(view, rooms),
      { gfx, fx } = view,
      S = view.g.chapter.s,
      R = rooms.toys,
      m = R.data.marks.machine;
    R.enter(true);
    const box = view.part(S.boxF, 'toybox', R),
      lid = view.part(S.lidF, 'toylid', R),
      win = view.part(S.winF, 'toywin', R),
      panes = view.part(S.glass, 'panes', R),
      flap = view.part(null, 'flap', R),
      gantry = view.part(null, 'gantry', R),
      claw = view.part(null, 'claw', R);
    flap.position.set(m[0] - 2.02, 0.775, m[2]);
    flap.rotation.order = 'YXZ';
    flap.rotation.y = -Math.PI / 2;
    st.beams = [fx.beam([m[0], 6.7, m[2]], [m[0], 0.4, m[2]], 0.9, 1.9, '#ffd9b8', 0.05, R.group)];
    st.prepare([
      {
        name: 'toys',
        room: 'toys',
        in: () => true,
        eye: [0, 2.2, 0.5],
        lo: [-11, 0, -9],
        hi: [11, 7, 9],
        mood: mood({ expo: 1.62, fog: [0.006, 0.12, 0, 0.5], fogC: '#241a30', sat: 1.1, lamp: 0.42 }),
      },
    ]);
    let broke = false,
      popped = false;
    st.each = dt => {
      st.dark = S.dark;
      st.beams[0].visible = S.dark < 0.4;
      flap.rotation.x = -S.swing * (1 + Math.sin(view.t * 9) * 0.08);
      const t = S.crane,
        x = m[0] + 0.4 + Math.sin(t * 0.31) * 1.0,
        z = m[2] + Math.sin(t * 0.23) * 1.0;
      gantry.position.set(x, 3.95, m[2]);
      claw.position.set(x, 2.42 + Math.sin(t * 0.5) * 0.12, z);
      claw.rotation.set(Math.sin(t * 1.3) * 0.03, t * 0.12, Math.cos(t * 1.1) * 0.03);
      lid.rotation.order = 'YXZ';
      if (S.lidOff) lid.rotation.x = -S.lid * 1.1;
      if (S.broke && !broke) {
        broke = true;
        panes.visible = false;
        for (const [px, pz, d] of [
          [0, 2, { x: 0, z: 1 }],
          [0, -2, { x: 0, z: 1 }],
          [2, 0, { x: 1, z: 0 }],
          [-2, 0, { x: 1, z: 0 }],
        ])
          fx.glass({ x: m[0] + px, y: 2.2, z: m[2] + pz }, 1.9, 1.35, 62, d);
      }
      if (S.popped && !popped) {
        popped = true;
        box.visible = lid.visible = win.visible = false;
        const p = { x: S.box.p.x + 0.3, y: S.box.p.y + 1, z: S.box.p.z };
        for (let i = 0; i < 46; i++)
          fx.bit(
            { x: p.x + Math.random() - 0.5, y: p.y + (Math.random() - 0.5) * 1.8, z: p.z + (Math.random() - 0.5) * 1.2 },
            { v: 2.8, size: 0.12 + Math.random() * 0.2, colour: Math.random() < 0.6 ? [0.55, 0.35, 0.18] : [0.75, 0.12, 0.32], life: 6 },
          );
        for (let i = 0; i < 9; i++) fx.puff(p, { spread: 0.7, size: 0.7, a: 0.3 });
      }
    };
    return st;
  },
  frozen(view, rooms) {
    const st = new Stage(view, rooms),
      { gfx, fx } = view,
      S = view.g.chapter.s;
    rooms.frozen.enter(true);
    view.part(S.staff, 'staffdoor', rooms.frozen);
    const bl = view.part(null, 'blades', rooms.frozen),
      f = rooms.frozen.data.marks.fan;
    bl.position.set(f[0], f[1], f[2]);
    const fish = view.hands.copyFish();
    gfx.scene.add(fish);
    view.parts.fish = fish;
    fish.position.set(-5.12, 1.115, -18.1);
    fish.rotation.set(0, Math.PI / 2 + 0.25, 0);
    fish.scale.setScalar(1.15);
    const mist = [
      fx.mist([-8, 8, 3.1, 13.9], [0.12, 0.26, 0.42, 0.6], '#cfeaff', 0.5),
      fx.mist([-8, 8, -3.0, 3.0], [-2.7, -2.2, -1.6, -1.0, -0.45], '#8fd0f0', 0.75),
      fx.mist([-8, 8, -23, -3.1], [0.1, 0.24, 0.4], '#cfeaff', 0.42),
    ];
    const c = fx.gust(S.wind3, 130),
      a = fx.gust(S.wind, 420),
      b = fx.gust({ ...S.wind2, lo: { x: -2.4, y: 0, z: -6.4 } }, 90);
    view.lamp = 0.5;
    st.prepare([
      {
        name: 'frozen',
        room: 'frozen',
        in: p => p.z > -6.6,
        eye: [0, 1.9, 7.5],
        lo: [-8, 0, -6.6],
        hi: [8, 4, 14],
        mood: mood({ expo: 1.75, fog: [0.035, 0.55, 0, 0.7], fogC: '#173646', gain: '#eefaff', sat: 1.1, lamp: 0.42 }),
      },
      {
        name: 'fresh',
        room: 'frozen',
        in: () => true,
        eye: [0, 1.9, -17.5],
        lo: [-8, 0, -23],
        hi: [8, 4, -14],
        mood: mood({ expo: 1.6, fog: [0.022, 0.4, 0, 0.6], fogC: '#1c3a48', gain: '#fbfdff', lamp: 0.4 }),
      },
    ]);
    st.each = (dt, g) => {
      bl.rotation.z = -S.spin;
      fish.visible = S.fish < 3;
      const sp = g.speaking?.who === 'F' && S.fish < 3,
        t = view.t;
      fish.userData.jaw.rotation.z = sp ? (0.5 + 0.5 * Math.sin(t * 23) * Math.sin(t * 9.1)) * 0.42 : 0;
      fish.rotation.z = sp ? Math.sin(t * 12) * 0.035 : 0;
      for (const w of [a, b, c]) {
        w.run.value += dt * 9.6 * S.speed;
        w.sp.value = S.speed;
      }
    };
    const off = st.leave.bind(st);
    st.leave = () => {
      off();
      for (const m of mist) m.removeFromParent();
      for (const w of [a, b, c]) w.mesh.removeFromParent();
    };
    return st;
  },
  hall(view, rooms) {
    const st = new Stage(view, rooms),
      { gfx } = view,
      S = view.g.chapter.s,
      sim = view.g.sim;
    const part = (f, n) => view.part(f, n, rooms.hall);
    part(S.L, 'doorL');
    part(S.R, 'doorR');
    part(S.shutter, 'shutter');
    part(S.colds, 'colddoor');
    part(S.ride, 'rocket');
    const needle = part(null, 'needle'),
      d = rooms.hall.data.marks.dial;
    needle.position.set(d[0], d[1], d[2] + 0.02);
    // the gun waiting on the desk
    const G = view.hands.copyGun();
    gfx.scene.add(G);
    view.parts.deskgun = G;
    G.position.set(-3.98, 1.115, 16.75);
    G.rotation.set(0, 2.2, Math.PI / 2 - 0.1);
    G.scale.setScalar(1.25);
    rooms.park.enter(false);
    rooms.hall.enter(true);
    st.lamps = [{ p: [-13.2, 1.8, -13.3], r: 6.5, c: [1.5, 2.3, 3.0], k: () => S.cold }];
    let cold = 0;
    // light you can see in the air
    st.beams = [];
    for (const [x, z, k, a] of [
      [-14, 33, 1, -0.5],
      [13.5, 34, 1, -2.4],
      [-7, 45, 0.55, Math.PI],
    ]) {
      const cx = x + Math.sin(a) * 1.6,
        cz = z + Math.cos(a) * 1.6;
      st.beams.push(view.fx.beam([cx, 6.6, cz], [cx, 0, cz], 0.12, 4.6, '#ff9a4a', 0.075 * k, rooms.park.group));
    }
    st.beams.push(view.fx.beam([0, 9.6, -1], [0, 0, -1], 5.2, 6.6, '#5f8ae8', 0.016, rooms.hall.group));
    st.beams.push(view.fx.beam([3.4, 8.4, 2.9], [0, 7.2, -1], 0.08, 1.3, '#ffe2b0', 0.1, rooms.hall.group));
    st.prepare([
      {
        name: 'park',
        room: 'park',
        in: p => p.z > 21.7,
        eye: [0, 2.2, 30],
        lo: [-24, 0, 21.6],
        hi: [24, 14, 48],
        mood: mood({ fog: [0.01, 0.08, 0, 0.7], fogC: '#0b1626', lamp: 0, expo: 1.6 }),
      },
      {
        name: 'lobby',
        room: 'hall',
        in: p => p.z > 13.2,
        eye: [0, 1.8, 17.4],
        lo: [-6, 0, 13.3],
        hi: [6, 3.4, 21.5],
        mood: mood({ expo: 1.45, lamp: 0.4 }),
      },
      {
        name: 'hall',
        room: 'hall',
        in: () => true,
        eye: [0, 3.2, 6.8],
        lo: [-17, 0, -13],
        hi: [17, 5.2, 13],
        mood: mood({ expo: 1.6, fogC: '#0a1a24' }),
      },
    ]);
    st.each = (dt, g) => {
      if (S.cold > 0.05 && S.cold < 0.98 && (cold += dt) > 0.07) {
        cold = 0;
        view.fx.puff(new THREE.Vector3(-13.2 + (Math.random() - 0.5) * 2, 0.15 + Math.random() * 0.3, -12.7), {
          spread: 0.5,
          size: 0.8,
          a: 0.16,
          colour: [0.75, 0.9, 1],
        });
      }
      G.visible = !S.gunTaken;
      needle.rotation.z = 2.2 - (S.needle / 1000) * 4.4;
      if (S.ride.mesh) {
        const r = S.rock || 0;
        if (S.riding) ((S.ride.mesh.rotation.x = Math.sin(r * 2.6) * 0.09), (S.ride.mesh.position.y = 0.34 + Math.sin(r * 5.2) * 0.02));
      }
      const p = g.you.p;
      rooms.park.group.visible = p.z > 12.4 || S.shut > 0.02;
      view.fx.weather(rooms.park.group.visible && p.z > 13);
      for (const m of rooms.hall.packets) m.visible = p.z < 21 || S.shut > 0.02 || true;
    };
    return st;
  },
};
