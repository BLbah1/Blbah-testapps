// Numbers. One place for all of them.
export const CLOCK = {
  // r radius, h height, hp, v speed, z what it drops, loud how much a ring costs
  twin: { r: 0.62, h: 1.62, hp: 5, v: 2.1, z: 3 },
  beep: { r: 0.44, h: 0.98, hp: 2.4, v: 3.5, z: 1 },
  pocket: { r: 0.6, h: 1.3, hp: 7, v: 3.0, z: 3, roll: 1 },
  cuckoo: { r: 0.72, h: 1.95, hp: 16, v: 1.5, z: 6, bird: 1, every: 5.6 },
  wrist: { r: 0.6, h: 1.05, hp: 9, v: 2.7, z: 4, dig: 1 },
  egg: { r: 0.5, h: 1.15, hp: 6, v: 2.7, z: 3, fuse: 1, every: 7 },
  sand: { r: 0.55, h: 1.6, hp: 12, v: 1.9, z: 5, lives: 2 },
  grand: { r: 0.85, h: 3.7, hp: 70, v: 1.0, z: 20, heavy: 1, tall: 1, loud: 3, wind: 2 },
};
export const TOWER = {
  pillow: {
    cost: 40,
    lv: [
      { r: 8.2, cd: 1.15, dmg: 1.6, v: 17, n: 1, knock: 0.8, roof: 1.55 },
      { cost: 40, r: 8.8, cd: 0.92, dmg: 2.5, v: 18, n: 1, knock: 1, roof: 1.7 },
      { cost: 95, r: 9.2, cd: 0.95, dmg: 2.9, v: 19, n: 3, knock: 1, roof: 1.8, name: 'Pillow fight', say: 'Throws three at a time.' },
      {
        cost: 95,
        r: 9.6,
        cd: 1.7,
        dmg: 9,
        v: 14,
        n: 1,
        knock: 3.4,
        splash: 1.7,
        big: 1,
        roof: 1.8,
        name: 'Body pillow',
        say: 'One enormous pillow. Hits everything near it.',
      },
    ],
  },
  yarn: {
    cost: 50,
    lv: [
      { r: 8, cd: 1.6, dmg: 0.7, v: 15, n: 1, splash: 1.3, slow: 0.52, st: 2.6, roof: 1.3 },
      { cost: 45, r: 8.6, cd: 1.4, dmg: 1.4, v: 16, n: 1, splash: 1.8, slow: 0.42, st: 3, roof: 1.4 },
      {
        cost: 90,
        r: 9,
        cd: 1.5,
        dmg: 4.4,
        v: 18,
        n: 1,
        splash: 1.8,
        slow: 0.4,
        st: 3,
        root: 1.1,
        roof: 1.5,
        name: 'Knitted shut',
        say: 'Clocks stop completely for a moment.',
      },
      {
        cost: 90,
        r: 9,
        cd: 1.8,
        dmg: 1.6,
        v: 16,
        n: 1,
        splash: 2,
        slow: 0.3,
        st: 3,
        web: 2.6,
        roof: 1.5,
        name: 'Wool on the floor',
        say: 'Leaves a tangle that slows everyone who walks in.',
      },
    ],
  },
  sheep: {
    cost: 65,
    lv: [
      { r: 99, cd: 7, n: 1, bumps: 4, dmg: 2.4, knock: 2.2, roof: 1.2 },
      { cost: 55, r: 99, cd: 5.6, n: 1, bumps: 5, dmg: 4, knock: 2.6, roof: 1.2 },
      { cost: 110, r: 99, cd: 6.6, n: 3, bumps: 5, dmg: 4, knock: 2.6, roof: 1.2, name: 'The whole flock', say: 'Three sheep at once.' },
      { cost: 110, r: 99, cd: 5.6, n: 1, bumps: 14, dmg: 6.5, knock: 4, ram: 1, roof: 1.2, name: 'A ram', say: 'Goes through everybody.' },
    ],
  },
  cat: {
    cost: 80,
    lv: [
      { r: 7, cd: 2.4, n: 1, hold: 2.4, dmg: 8, roof: 1.3 },
      { cost: 70, r: 7.6, cd: 1.9, n: 1, hold: 2.8, dmg: 14, roof: 1.3 },
      { cost: 130, r: 8, cd: 1.8, n: 2, hold: 2.8, dmg: 14, roof: 1.3, name: 'Two cats', say: 'They share the cushion. Badly.' },
      { cost: 130, r: 8, cd: 1.8, n: 1, hold: 3.2, dmg: 34, splash: 2.4, roof: 1.3, name: 'A heavier cat', say: 'Lands like a sofa.' },
    ],
  },
  book: {
    cost: 95,
    lv: [
      { r: 5.2, cd: 4.6, dps: 1.0, yawn: 0.22, roof: 1.6 },
      { cost: 80, r: 5.8, cd: 4.2, dps: 1.8, yawn: 0.3, roof: 1.6 },
      { cost: 150, r: 6.2, cd: 2.8, dps: 2.0, yawn: 0.42, roof: 1.6, name: 'Chapter two', say: 'Clocks nod off much more often.' },
      { cost: 150, r: 6.2, cd: 4.2, dps: 4.6, yawn: 0.3, roof: 1.6, name: 'The part about taxes', say: 'Far more boring. Hurts more.' },
    ],
  },
  lamp: {
    cost: 60,
    lv: [
      { pull: 8, glow: 6.5, warm: 0.2, more: 0, roof: 9 },
      { cost: 50, pull: 10, glow: 7.5, warm: 0.32, more: 0, roof: 9 },
      { cost: 90, pull: 11, glow: 10, warm: 0.5, more: 0, roof: 9, name: 'A brighter bulb', say: 'Everything near it works half again as fast.' },
      { cost: 90, pull: 14, glow: 8, warm: 0.32, more: 1, roof: 9, name: 'Moth-eaten shade', say: "Z's it catches count double." },
    ],
  },
};
export const ORDER = ['pillow', 'yarn', 'sheep', 'cat', 'book', 'lamp'];
