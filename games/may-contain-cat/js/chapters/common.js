// Putting things on the floor of a room.
const V = (x = 0, y = 0, z = 0) => ({ x, y, z });
export function stock(g) {
  const { sim } = g;
  const T = (k, x, y, z, a = 0, opt) => {
    const h = g.props[k].half[1],
      t = sim.thing(k, V(x, y + h, z), a, opt);
    t.home = V(x, y + h + 0.05, z);
    g.view.add(t);
    return t;
  };
  const P = (id, x, y, z, a = 0, word = null, at = null, more = {}) => {
    const p = g.packs.list[id],
      [w, h, d] = g.packs.size(p),
      round = p.kind !== 'box';
    const t = sim.thing('packet', V(x, y, z), a, {
      spec: {
        col: [round ? ['c', 0, 0, 0, h / 2, w / 2] : ['b', 0, 0, 0, w / 2, h / 2, d / 2]],
        mass: more.mass || 0.8,
        half: [w / 2, h / 2, d / 2],
        snd: round ? 'plastic' : 'card',
        pack: id,
      },
    });
    t.home = V(x, y, z);
    if (word) t.put(word, at || { p: V(0, -h * 0.12, d / 2), n: V(0, 0, 1) });
    Object.assign(t, more.set || {});
    g.view.add(t);
    return t;
  };
  return { T, P };
}
