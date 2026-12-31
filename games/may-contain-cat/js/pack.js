// Reads the shapes. They travel as numbers inside PNG files.
import { BufferAttribute, BufferGeometry, Box3, Sphere, Vector3 } from 'three';

async function unpack(file) {
  const b = new Uint8Array(await (await file).arrayBuffer());
  const v = new DataView(b.buffer);
  const parts = [];
  let w = 0;
  let h = 0;
  for (let p = 8; p < b.length;) {
    const n = v.getUint32(p);
    const kind = String.fromCharCode(...b.subarray(p + 4, p + 8));
    if (kind === 'IHDR') {
      w = v.getUint32(p + 8);
      h = v.getUint32(p + 12);
    }
    if (kind === 'IDAT') parts.push(b.subarray(p + 8, p + 8 + n));
    p += 12 + n;
  }
  const flat = new Uint8Array(await new Response(new Blob(parts).stream().pipeThrough(new DecompressionStream('deflate'))).arrayBuffer());
  const row = w * 4;
  const out = new Uint8Array(row * h);
  for (let y = 0; y < h; y++) out.set(flat.subarray(y * (row + 1) + 1, (y + 1) * (row + 1)), y * row);
  return out;
}

// numbers kept as differences, low bytes first and then high bytes, one column after another
function unsquash(b, at, n, k) {
  const out = new Uint16Array(n * k);
  const high = at + n * k;
  for (let c = 0; c < k; c++) {
    let a = 0;
    for (let i = 0; i < n; i++) {
      const j = c * n + i;
      const z = b[at + j] | (b[high + j] << 8);
      a = (a + (z & 1 ? -((z + 1) >> 1) : z >> 1)) & 65535;
      out[i * k + c] = a;
    }
  }
  return out;
}

function shape(b, h) {
  const { n, m, lo, sp, ulo, us } = h;
  const p = unsquash(b, h.p, n, 3);
  const o = unsquash(b, h.o, n, 2);
  const u = unsquash(b, h.u, n, 2);
  const P = new Float32Array(n * 3);
  const N = new Int16Array(n * 4);
  const U = new Float32Array(n * 2);
  const C = new Uint8Array(n * 4);
  for (let i = 0; i < n; i++) {
    for (let c = 0; c < 3; c++) {
      P[i * 3 + c] = lo[c] + (p[i * 3 + c] / 65535) * sp[c];
      C[i * 4 + c] = b[h.c + c * n + i];
    }
    C[i * 4 + 3] = b[h.c + 3 * n + i];
    let x = (o[i * 2] / 65535) * 2 - 1;
    let y = (o[i * 2 + 1] / 65535) * 2 - 1;
    const z = 1 - Math.abs(x) - Math.abs(y);
    if (z < 0) [x, y] = [(1 - Math.abs(y)) * Math.sign(x || 1), (1 - Math.abs(x)) * Math.sign(y || 1)];
    const l = 32767 / Math.hypot(x, y, z);
    N[i * 4] = x * l;
    N[i * 4 + 1] = y * l;
    N[i * 4 + 2] = z * l;
    U[i * 2] = ulo[0] + (u[i * 2] / 65535) * us[0];
    U[i * 2 + 1] = ulo[1] + (u[i * 2 + 1] / 65535) * us[1];
  }
  const F = n > 65535 ? new Uint32Array(m) : new Uint16Array(m);
  let top = -1;
  for (let i = 0; i < m; i++) {
    const z = b[h.f + i] | (b[h.f + m + i] << 8) | (b[h.f + 2 * m + i] << 16);
    const f = (z & 1 ? -((z + 1) >> 1) : z >> 1) + top + 1;
    F[i] = f;
    if (f > top) top = f;
  }
  const g = new BufferGeometry();
  g.setAttribute('position', new BufferAttribute(P, 3));
  g.setAttribute('normal', new BufferAttribute(N, 4, true));
  g.setAttribute('uv', new BufferAttribute(U, 2));
  g.setAttribute('color', new BufferAttribute(C, 4, true));
  if (h.l !== undefined) g.setAttribute('uv1', new BufferAttribute(unsquash(b, h.l, n, 2), 2, true));
  g.setIndex(new BufferAttribute(F, 1));
  g.boundingBox = new Box3(new Vector3(...lo), new Vector3(lo[0] + sp[0], lo[1] + sp[1], lo[2] + sp[2]));
  g.boundingSphere = g.boundingBox.getBoundingSphere(new Sphere());
  g.userData.groups = h.g;
  g.userData.x = h.x;
  return g;
}

const KINDS = { float32: Float32Array, uint8: Uint8Array, uint16: Uint16Array, int16: Int16Array, int32: Int32Array };

/** → { shapes: {name: BufferGeometry}, arrays: {name: typed array}, ...everything else in the header } */
/** file: a file, or the promise of one */
export async function readPack(file) {
  const b = await unpack(file);
  const n = new DataView(b.buffer).getUint32(0, true);
  const head = JSON.parse(new TextDecoder().decode(b.subarray(4, 4 + n)));
  const body = b.subarray(4 + n);
  const shapes = {};
  for (const [name, h] of Object.entries(head.meshes)) shapes[name] = shape(body, h);
  const arrays = {};
  for (const [name, [kind, size, at]] of Object.entries(head.arrays || {})) {
    const K = KINDS[kind];
    const len = size.reduce((a, c) => a * c, 1);
    arrays[name] = new K(body.slice(at, at + len * K.BYTES_PER_ELEMENT).buffer);
    arrays[name].size = size;
  }
  return { ...head, shapes, arrays };
}
