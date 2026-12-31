// What we remember between visits. Works without storage too.
const KEY = 'bernard-1';
let mem = null;
const FRESH = () => ({ v: 1, at: 0, done: [], perks: [], set: { sound: true, big: false, calm: false }, mid: null, seen: {}, end: false, best: {} });
export function load() {
  if (mem) return mem;
  let d = null;
  try {
    d = JSON.parse(localStorage.getItem(KEY));
  } catch {}
  mem = Object.assign(FRESH(), d && d.v === 1 ? d : {});
  mem.set = Object.assign(FRESH().set, mem.set);
  return mem;
}
export function keep() {
  try {
    localStorage.setItem(KEY, JSON.stringify(mem));
  } catch {}
}
export function wipe() {
  const s = mem && mem.set;
  mem = FRESH();
  if (s) mem.set = s;
  keep();
  return mem;
}
