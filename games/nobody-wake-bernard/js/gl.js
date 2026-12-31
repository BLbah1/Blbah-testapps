// The drawing engine. Pictures come from Blender; here they get bent (breathing, dents, lumps), lit and put together.
const HEAD = `#version 300 es
precision highp float; precision highp int; precision highp sampler2DArray;`;
const LIGHTS = `
uniform vec4 uL[8]; uniform vec4 uC[8]; uniform int uNL; uniform vec3 uAmb;
vec3 lit(vec3 c, vec3 n, vec2 p, float k) { vec3 o = c * uAmb; for (int i = 0; i < uNL; i++) { vec2 d = uL[i].xy - p; float q = dot(d, d), r = uL[i].z; if (q > r * r) continue; float f = 1. - q / (r * r); vec3 v = normalize(vec3(d, uL[i].w)); float nl = max(dot(n, v) * .78 + .22, 0.); o += c * uC[i].rgb * f * f * nl * k; } return o; }`;
const VS_LAYER = `${HEAD} layout(location=0) in vec2 q; uniform vec4 uV; uniform vec4 uR; out vec2 p; void main() { p = mix(uR.xy, uR.zw, q); gl_Position = vec4((p - uV.xy) * uV.zw, 0., 1.); }`;
const FS_LAYER = `${HEAD} in vec2 p; out vec4 o; uniform sampler2D uT, uN; uniform vec4 uS; uniform vec4 uG[4]; uniform vec4 uB; uniform vec4 uD[10]; uniform int uND; uniform vec4 uU[8]; uniform int uNU; uniform vec4 uM; uniform float uW; uniform vec4 uH; ${LIGHTS}
// uS: picture box in game units. uB: breath amount, base lift, jolt time, jolt size. uG: bumps of breath (x, width, height). uD: dents (x, y, depth, radius). uU: lumps under the cloth
void main() { vec2 s = p; float g = 0.; if (uM.x > .5) { float d = uB.y; for (int i = 0; i < 4; i++) if (uG[i].z != 0.) { float e = (p.x - uG[i].x) / uG[i].y; d += uG[i].z * exp(-e * e); } d *= uB.x; if (uB.z > 0.) { float u = uB.z * 14. - max(0., (uW - p.x) * .16); if (u > 0.) d += sin(u) * exp(-u * .28) * .55 * uB.w; } s.y -= d; }
  for (int i = 0; i < uND; i++) { vec2 e = (p - uD[i].xy) / vec2(uD[i].w, 1.35); if (abs(e.x) < 2.6) { float a = uD[i].z * exp(-e.x * e.x) * (e.y > 0. ? exp(-e.y * e.y * 5.) : exp(-e.y * e.y)); s.y += a; g += a * 2. * e.x / uD[i].w; } }
  for (int i = 0; i < uNU; i++) { vec2 e = (p - uU[i].xy) / vec2(uU[i].w, .95); if (abs(e.x) < 2.6) { float a = uU[i].z * exp(-e.x * e.x) * (e.y > 0. ? 1. : exp(-e.y * e.y)); s.y -= a; g -= a * 2.2 * e.x / uU[i].w; } }
  float deep = 0.; if (uM.x > .5 && uS.y < .01 && s.y < 0.) { deep = -s.y; float P = 1.5; s.y = P - abs(mod(-s.y, 2. * P) - P); } vec2 uv = (s - uS.xy) / (uS.zw - uS.xy); uv.y = clamp(uv.y, 0., 1.); vec4 t = texture(uT, vec2(uv.x, 1. - uv.y)); if (t.a < .004) discard; vec3 c = t.rgb / t.a; c *= c; vec3 n = vec3(0., 0., 1.); if (uM.y > .5) { n = texture(uN, vec2(uv.x, 1. - uv.y)).xyz * 2. - 1.; n.x -= g * .8; n = normalize(n + vec3(0., 0., .001)); } c *= clamp(1. + g * .55, .45, 1.6) * exp(-deep * .16); vec3 q = lit(c, n, p, uM.z); o = vec4(mix(q, uH.rgb, uH.a) * t.a, t.a) * uM.w; }`;
const VS_SPR = `${HEAD} layout(location=0) in vec2 q; layout(location=1) in vec4 m; layout(location=2) in vec4 t; layout(location=3) in vec4 u; layout(location=4) in vec4 c; layout(location=5) in vec4 e; uniform vec4 uV; out vec2 p; out vec2 uv; out vec2 lq; flat out vec4 vc; flat out vec4 ve; flat out vec2 lm; flat out vec4 ax; void main() { p = m.xy * q.x + m.zw * q.y + t.xy; uv = mix(u.xy, u.zw, vec2(q.x, 1. - q.y)); lq = q * 2. - 1.; vc = c; ve = e; lm = t.zw; ax = vec4(normalize(m.xy + 1e-7), normalize(m.zw + 1e-7)); gl_Position = vec4((p - uV.xy) * uV.zw, 0., 1.); }`;
const FS_SPR = `${HEAD} in vec2 p; in vec2 uv; in vec2 lq; flat in vec4 vc; flat in vec4 ve; flat in vec2 lm; flat in vec4 ax; out vec4 o; uniform sampler2DArray uA, uAN; uniform sampler2D uX; ${LIGHTS}
void main() { int k = int(lm.y + .5); if (k == 0) { vec4 t = texture(uA, vec3(uv, lm.x)); if (t.a < .004) discard; vec3 c = t.rgb / t.a; c *= c; vec3 n = texture(uAN, vec3(uv, lm.x)).xyz * 2. - 1.; n = normalize(vec3(ax.xy * n.x + ax.zw * n.y, n.z + .001)); vec3 l = mix(c, lit(c, n, p, 1.), ve.y); l = mix(l, vec3(1., .97, .9) * 1.3, ve.x) * vc.rgb; float a = t.a * vc.a; o = vec4(l * a, a); }
  else if (k == 1) { float d = length(lq); if (d > 1.) discard; float f = 1. - d; f = f * f * (3. - 2. * f); f *= f * ve.x + (1. - ve.x); o = vec4(vc.rgb * f * vc.a, 0.); }
  else if (k == 2) { float d = length(lq); if (d > 1.) discard; float f = 1. - d * d; o = vec4(vc.rgb * f * f * vc.a, f * f * vc.a); }
  else if (k == 3) { float d = length(lq); float w = ve.x; float f = smoothstep(1., 1. - w * .35, d) * smoothstep(1. - w, 1. - w * .55, d); if (f < .003) discard; o = vec4(vc.rgb * f * vc.a, f * vc.a * ve.y); }
  else if (k == 4) { vec4 t = texture(uX, uv); if (t.a < .004) discard; o = vec4(t.rgb * t.rgb / max(t.a, .01) * vc.rgb, t.a) * vc.a; }
  else { vec2 h = vec2(ve.z, 1.); vec2 d = abs(lq * h) - (h - vec2(ve.x)); float r = length(max(d, 0.)) - ve.x; float f = smoothstep(.12, -.12, r); o = vec4(vc.rgb * f * vc.a, f * vc.a); } }`;
const VS_RIB = `${HEAD} layout(location=0) in vec4 q; layout(location=1) in vec4 r; uniform vec4 uV; uniform vec4 uQ; uniform vec4 uE; uniform float uY; out vec2 p; out vec2 uv; out vec2 lq; flat out vec4 vc; flat out vec4 ve; flat out vec2 lm; flat out vec4 ax; void main() { p = q.xy; uv = q.zw; lq = vec2(0.); vc = uQ; ve = uE; lm = vec2(uY, 0.); ax = r; gl_Position = vec4((p - uV.xy) * uV.zw, 0., 1.); }`;
const VS_POST = `${HEAD} layout(location=0) in vec2 q; out vec2 uv; void main() { uv = q; gl_Position = vec4(q * 2. - 1., 0., 1.); }`;
const FS_DOWN = `${HEAD} in vec2 uv; out vec4 o; uniform sampler2D uT; uniform vec2 uP; uniform float uK; void main() { vec3 c = vec3(0.); for (int i = 0; i < 4; i++) { vec2 d = vec2(float(i & 1) * 2. - 1., float(i >> 1) * 2. - 1.) * uP; vec3 s = min(texture(uT, uv + d).rgb, vec3(4.)); if (uK > 0.) { float l = max(s.r, max(s.g, s.b)); s *= smoothstep(uK, uK * 2.6, l); } c += s; } o = vec4(c * .25, 1.); }`;
const FS_BLUR = `${HEAD} in vec2 uv; out vec4 o; uniform sampler2D uT; uniform vec2 uP; void main() { vec3 c = texture(uT, uv).rgb * .227; c += (texture(uT, uv + uP * 1.385).rgb + texture(uT, uv - uP * 1.385).rgb) * .316; c += (texture(uT, uv + uP * 3.231).rgb + texture(uT, uv - uP * 3.231).rgb) * .0703; o = vec4(c, 1.); }`;
const FS_END = `${HEAD} in vec2 uv; out vec4 o; uniform sampler2D uT, uB0, uB1; uniform vec4 uK; uniform vec3 uLift, uGain; uniform vec4 uF; uniform vec2 uZ; float h(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
void main() { vec3 c = texture(uT, uv).rgb + texture(uB0, uv).rgb * uK.x + texture(uB1, uv).rgb * uK.x * 1.3; c = mix(vec3(dot(c, vec3(.3, .59, .11))), c, uK.w); c = c * uGain + uLift * (1. - min(c, vec3(1.))); vec2 q = uv - .5; q.x *= uZ.x; float v = dot(q, q); c *= 1. - uK.y * smoothstep(.12, 1.05, v); c = max(c, 0.); c = c / (1. + c * .16) * 1.08; c = sqrt(c); c += (h(uv * 917. + uK.z) - .5) * .022; c = mix(c, uF.rgb, uF.a); o = vec4(c, 1.); }`;
function prog(gl, vs, fs) {
  const mk = (t, s) => {
    const o = gl.createShader(t);
    gl.shaderSource(o, s);
    gl.compileShader(o);
    if (!gl.getShaderParameter(o, gl.COMPILE_STATUS) && !gl.isContextLost()) throw new Error(gl.getShaderInfoLog(o));
    return o;
  };
  const p = gl.createProgram();
  gl.attachShader(p, mk(gl.VERTEX_SHADER, vs));
  gl.attachShader(p, mk(gl.FRAGMENT_SHADER, fs));
  gl.linkProgram(p);
  if (!gl.getProgramParameter(p, gl.LINK_STATUS) && !gl.isContextLost()) throw new Error(gl.getProgramInfoLog(p));
  const u = {},
    n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS) || 0;
  for (let i = 0; i < n; i++) {
    const a = gl.getActiveUniform(p, i);
    u[a.name.replace('[0]', '')] = gl.getUniformLocation(p, a.name);
  }
  return { p, u };
}
const MAX = 3000,
  ST = 20;
export class Stage {
  constructor(canvas) {
    this.cv = canvas;
    const gl = (this.gl = canvas.getContext('webgl2', {
      alpha: false,
      antialias: false,
      depth: false,
      powerPreference: 'high-performance',
      preserveDrawingBuffer: !!window.__KEEP,
    }));
    if (!gl) throw new Error('webgl2');
    this.hdr = !!(gl.getExtension('EXT_color_buffer_float') || gl.getExtension('EXT_color_buffer_half_float'));
    gl.getExtension('OES_texture_float_linear');
    this.an = gl.getExtension('EXT_texture_filter_anisotropic');
    this.P = {
      layer: prog(gl, VS_LAYER, FS_LAYER),
      spr: prog(gl, VS_SPR, FS_SPR),
      rib: prog(gl, VS_RIB, FS_SPR),
      down: prog(gl, VS_POST, FS_DOWN),
      blur: prog(gl, VS_POST, FS_BLUR),
      end: prog(gl, VS_POST, FS_END),
    };
    this.quad = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, this.quad);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), gl.STATIC_DRAW);
    this.vq = gl.createVertexArray();
    gl.bindVertexArray(this.vq);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    this.D = new Float32Array(MAX * ST);
    this.ib = gl.createBuffer();
    this.vs = gl.createVertexArray();
    gl.bindVertexArray(this.vs);
    gl.bindBuffer(gl.ARRAY_BUFFER, this.quad);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    gl.bindBuffer(gl.ARRAY_BUFFER, this.ib);
    gl.bufferData(gl.ARRAY_BUFFER, this.D.byteLength, gl.DYNAMIC_DRAW);
    for (let i = 0; i < 5; i++) {
      gl.enableVertexAttribArray(1 + i);
      gl.vertexAttribPointer(1 + i, 4, gl.FLOAT, false, ST * 4, i * 16);
      gl.vertexAttribDivisor(1 + i, 1);
    }
    this.n = 0;
    this.S = {};
    this.lights = [];
    this.amb = [1, 1, 1];
    this.dents = [];
    this.lumps = [];
    this.view = [0, 0, 1, 1];
    this.white = this.tex(new Uint8Array([255, 255, 255, 255]), 1, 1);
    this.txt = this.white;
    this.draws = 0;
    this.lvl = { b: [0, 0, 0, 0], g: [] };
    this.grade = { bloom: 0.3, vig: 0.5, sat: 1.08, lift: [0, 0, 0], gain: [1, 1, 1], fade: [0, 0, 0, 0] };
  }
  tex(src, w, h, o = {}) {
    const gl = this.gl,
      t = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, t);
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
    gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, gl.NONE);
    if (src instanceof Uint8Array) gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, src);
    else {
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE, src);
      gl.generateMipmap(gl.TEXTURE_2D);
    }
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, src instanceof Uint8Array ? gl.LINEAR : gl.LINEAR_MIPMAP_LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, o.wrap ? gl.REPEAT : gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    return t;
  }
  pages(imgs, size, slot) {
    const gl = this.gl,
      t = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D_ARRAY, t);
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
    gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, gl.NONE);
    gl.texStorage3D(gl.TEXTURE_2D_ARRAY, 6, gl.RGBA8, size, size, imgs.length);
    imgs.forEach((im, i) => gl.texSubImage3D(gl.TEXTURE_2D_ARRAY, 0, 0, 0, i, size, size, 1, gl.RGBA, gl.UNSIGNED_BYTE, im));
    gl.generateMipmap(gl.TEXTURE_2D_ARRAY);
    gl.texParameteri(gl.TEXTURE_2D_ARRAY, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
    gl.texParameteri(gl.TEXTURE_2D_ARRAY, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D_ARRAY, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D_ARRAY, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    this[slot] = t;
  }
  target(w, h, hdr) {
    const gl = this.gl,
      t = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, t);
    gl.texImage2D(gl.TEXTURE_2D, 0, hdr ? gl.RGBA16F : gl.RGBA8, w, h, 0, gl.RGBA, hdr ? gl.HALF_FLOAT : gl.UNSIGNED_BYTE, null);
    for (const [k, v] of [
      [gl.TEXTURE_MIN_FILTER, gl.LINEAR],
      [gl.TEXTURE_MAG_FILTER, gl.LINEAR],
      [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE],
      [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE],
    ])
      gl.texParameteri(gl.TEXTURE_2D, k, v);
    const f = gl.createFramebuffer();
    gl.bindFramebuffer(gl.FRAMEBUFFER, f);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t, 0);
    return { t, f, w, h };
  }
  resize(w, h) {
    if (this.W === w && this.H === h) return;
    const gl = this.gl;
    this.W = this.cv.width = w;
    this.H = this.cv.height = h;
    for (const r of [this.rt, this.q0, this.q1, this.e0, this.e1])
      if (r) {
        gl.deleteTexture(r.t);
        gl.deleteFramebuffer(r.f);
      }
    const q = k => [Math.max(2, Math.round(w / k)), Math.max(2, Math.round(h / k))];
    this.rt = this.target(w, h, this.hdr);
    this.q0 = this.target(...q(4), this.hdr);
    this.q1 = this.target(...q(4), this.hdr);
    this.e0 = this.target(...q(14), this.hdr);
    this.e1 = this.target(...q(14), this.hdr);
  }
  look(cx, cy, vw, vh) {
    this.flush();
    this.view = [cx, cy, 2 / vw, 2 / vh];
  }
  begin(bg = [0, 0, 0]) {
    const gl = this.gl;
    gl.bindFramebuffer(gl.FRAMEBUFFER, this.rt.f);
    gl.viewport(0, 0, this.W, this.H);
    gl.clearColor(...bg, 1);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    this.n = 0;
    this.draws = 0;
  }
  setLights(u) {
    const gl = this.gl,
      L = this.lights,
      n = Math.min(8, L.length),
      a = new Float32Array(32),
      c = new Float32Array(32);
    for (let i = 0; i < n; i++) {
      const l = L[i];
      a.set([l.x, l.y, l.r, l.z || 1.6], i * 4);
      c.set([l.c[0] * l.k, l.c[1] * l.k, l.c[2] * l.k, 0], i * 4);
    }
    gl.uniform4fv(u.uL, a);
    gl.uniform4fv(u.uC, c);
    gl.uniform1i(u.uNL, n);
    gl.uniform3fv(u.uAmb, this.amb);
  }
  // a big picture. box: where it sits in game units. bend: breathes and dents with the level
  layer(t, box, o = {}) {
    this.flush();
    const gl = this.gl,
      { p, u } = this.P.layer;
    gl.useProgram(p);
    gl.bindVertexArray(this.vq);
    const v = o.view || this.view;
    gl.uniform4fv(u.uV, v);
    gl.uniform4fv(u.uS, box);
    const m = o.bend ? (o.pad ?? 3.4) : 0;
    gl.uniform4f(u.uR, box[0], o.cut ?? box[1] - (o.bend ? (box[1] < 0.01 ? (o.under ?? 1) : 1) : 0), box[2], box[3] + m);
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, t.c);
    gl.uniform1i(u.uT, 0);
    gl.activeTexture(gl.TEXTURE1);
    gl.bindTexture(gl.TEXTURE_2D, t.n || this.white);
    gl.uniform1i(u.uN, 1);
    gl.uniform4f(u.uM, o.bend ? 1 : 0, t.n ? 1 : 0, o.lit ?? 1, o.a ?? 1);
    gl.uniform4fv(u.uB, this.lvl.b);
    gl.uniform1f(u.uW, this.lvl.w || 50);
    const G = new Float32Array(16);
    this.lvl.g.forEach((g, i) => G.set([g[0], g[1], g[2], 0], i * 4));
    gl.uniform4fv(u.uG, G);
    const D = o.bend ? this.dents.slice(0, 10) : [],
      U = o.bend ? this.lumps.slice(0, 8) : [];
    gl.uniform1i(u.uND, D.length);
    if (D.length) gl.uniform4fv(u.uD, new Float32Array(D.flat()));
    gl.uniform1i(u.uNU, U.length);
    if (U.length) gl.uniform4fv(u.uU, new Float32Array(U.flat()));
    const hz = o.haze || NOH;
    gl.uniform4f(u.uH, hz[0], hz[1], hz[2], hz[3]);
    const amb = this.amb;
    if (o.amb) this.amb = o.amb;
    this.setLights(u);
    this.amb = amb;
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    this.draws++;
  }
  put(a, b, c, d, tx, ty, lay, mode, u0, v0, u1, v1, r, g, bl, al, e0, e1, e2, e3) {
    if (this.n >= MAX) this.flush();
    const X = this.xf;
    if (X) {
      const k = X.k;
      a *= k;
      b *= k;
      c *= k;
      d *= k;
      tx = X.x + tx * k;
      ty = X.y + ty * k;
    }
    const D = this.D;
    let i = this.n++ * ST;
    D[i++] = a;
    D[i++] = b;
    D[i++] = c;
    D[i++] = d;
    D[i++] = tx;
    D[i++] = ty;
    D[i++] = lay;
    D[i++] = mode;
    D[i++] = u0;
    D[i++] = v0;
    D[i++] = u1;
    D[i++] = v1;
    D[i++] = r;
    D[i++] = g;
    D[i++] = bl;
    D[i++] = al;
    D[i++] = e0;
    D[i++] = e1;
    D[i++] = e2;
    D[i++] = e3;
  }
  // name, where its pivot goes, and how it's turned and stretched
  spr(name, x, y, o = {}) {
    const s = this.S[name];
    if (!s) return;
    const r = o.r || 0,
      k = o.s ?? 1,
      sx = (o.sx ?? 1) * k * (o.flip ? -1 : 1),
      sy = (o.sy ?? 1) * k,
      C = Math.cos(r),
      N = Math.sin(r),
      sk = o.skew || 0;
    const ax = C * sx,
      ay = N * sx,
      bx = (-N + C * sk) * sy,
      by = (C + N * sk) * sy;
    const x0 = s.x0,
      y0 = s.y0,
      w = s.w,
      h = s.h,
      t = o.tint || W1;
    this.put(
      ax * w,
      ay * w,
      bx * h,
      by * h,
      x + ax * x0 + bx * y0,
      y + ay * x0 + by * y0,
      s.l,
      0,
      s.u0,
      s.v0,
      s.u1,
      s.v1,
      t[0],
      t[1],
      t[2],
      o.a ?? 1,
      o.flash || 0,
      o.lit ?? 1,
      0,
      0,
    );
  }
  // part of a strip picture, laid between two points
  slice(name, f0, f1, x0, y0, x1, y1, w, o = {}) {
    const s = this.S[name],
      dx = x1 - x0,
      dy = y1 - y0,
      l = Math.hypot(dx, dy) || 1,
      nx = -dy / l,
      ny = dx / l,
      u = f => s.u0 + (s.u1 - s.u0) * f,
      W = s.h * w,
      t = o.tint || W1;
    this.put(
      dx,
      dy,
      nx * W,
      ny * W,
      x0 - (nx * W) / 2,
      y0 - (ny * W) / 2,
      s.l,
      0,
      u(f0),
      s.v0,
      u(f1),
      s.v1,
      t[0],
      t[1],
      t[2],
      o.a ?? 1,
      0,
      o.lit ?? 1,
      0,
      0,
    );
  }
  ribbon(name, P, w, o = {}) {
    this.flush();
    if (this.xf) {
      const X = this.xf;
      P = P.map(p => ({ x: X.x + p.x * X.k, y: X.y + p.y * X.k }));
      w *= X.k;
    }
    const s = this.S[name],
      gl = this.gl,
      n = P.length,
      D = new Float32Array(n * 16),
      H = (s.h * w) / 2;
    for (let i = 0; i < n; i++) {
      const a = P[Math.max(0, i - 1)],
        b = P[Math.min(n - 1, i + 1)],
        l = Math.hypot(b.x - a.x, b.y - a.y) || 1,
        dx = (a.x - b.x) / l,
        dy = (a.y - b.y) / l,
        nx = -dy,
        ny = dx,
        u = s.u1 + ((s.u0 - s.u1) * i) / (n - 1);
      D.set([P[i].x - nx * H, P[i].y - ny * H, u, s.v1, dx, dy, nx, ny, P[i].x + nx * H, P[i].y + ny * H, u, s.v0, dx, dy, nx, ny], i * 16);
    }
    if (!this.rb) {
      this.rb = gl.createBuffer();
      this.vr = gl.createVertexArray();
      gl.bindVertexArray(this.vr);
      gl.bindBuffer(gl.ARRAY_BUFFER, this.rb);
      for (const i of [0, 1]) {
        gl.enableVertexAttribArray(i);
        gl.vertexAttribPointer(i, 4, gl.FLOAT, false, 32, i * 16);
      }
    }
    const { p, u } = this.P.rib;
    gl.useProgram(p);
    gl.bindVertexArray(this.vr);
    gl.bindBuffer(gl.ARRAY_BUFFER, this.rb);
    gl.bufferData(gl.ARRAY_BUFFER, D, gl.DYNAMIC_DRAW);
    gl.uniform4fv(u.uV, this.view);
    const t = o.tint || W1;
    gl.uniform4f(u.uQ, t[0], t[1], t[2], o.a ?? 1);
    gl.uniform4f(u.uE, 0, o.lit ?? 1, 0, 0);
    gl.uniform1f(u.uY, s.l);
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D_ARRAY, this.A);
    gl.uniform1i(u.uA, 0);
    gl.activeTexture(gl.TEXTURE1);
    gl.bindTexture(gl.TEXTURE_2D_ARRAY, this.AN);
    gl.uniform1i(u.uAN, 1);
    gl.activeTexture(gl.TEXTURE2);
    gl.bindTexture(gl.TEXTURE_2D, this.txt);
    gl.uniform1i(u.uX, 2);
    this.setLights(u);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, n * 2);
    this.draws++;
  }
  glow(x, y, r, c, a = 1, hard = 0, ry) {
    const q = ry || r;
    this.put(2 * r, 0, 0, 2 * q, x - r, y - q, 0, 1, 0, 0, 1, 1, c[0], c[1], c[2], a, hard, 0, 0, 0);
  }
  shade(x, y, rx, ry, a = 0.4, c = K0, rot = 0) {
    const C = Math.cos(rot),
      N = Math.sin(rot);
    this.put(
      2 * rx * C,
      2 * rx * N,
      -2 * ry * N,
      2 * ry * C,
      x - rx * C + ry * N,
      y - rx * N - ry * C,
      0,
      2,
      0,
      0,
      1,
      1,
      c[0],
      c[1],
      c[2],
      a,
      0,
      0,
      0,
      0,
    );
  }
  ring(x, y, r, w, c, a = 1, solid = 0, ry) {
    const q = ry || r;
    this.put(2 * r, 0, 0, 2 * q, x - r, y - q, 0, 3, 0, 0, 1, 1, c[0], c[1], c[2], a, w, solid, 0, 0);
  }
  bar(x, y, w, h, c, a = 1, r = 0) {
    const C = Math.cos(r),
      N = Math.sin(r);
    this.put(
      w * C,
      w * N,
      -h * N,
      h * C,
      x - (w / 2) * C + (h / 2) * N,
      y - (w / 2) * N - (h / 2) * C,
      0,
      5,
      0,
      0,
      1,
      1,
      c[0],
      c[1],
      c[2],
      a,
      0.6,
      0,
      w / h,
      0,
    );
  }
  line(x0, y0, x1, y1, w, c, a = 1) {
    const dx = x1 - x0,
      dy = y1 - y0;
    this.bar((x0 + x1) / 2, (y0 + y1) / 2, Math.hypot(dx, dy) + w * 0.8, w, c, a, Math.atan2(dy, dx));
  }
  glyph(g, x, y, h, c, a = 1, r = 0) {
    const s = this.G && this.G[g];
    if (!s) return 0;
    const k = h / s.h,
      w = s.w * k,
      C = Math.cos(r),
      N = Math.sin(r);
    this.put(
      w * C,
      w * N,
      -h * N,
      h * C,
      x - (w / 2) * C + (h / 2) * N,
      y - (w / 2) * N - (h / 2) * C,
      0,
      4,
      s.u0,
      s.v0,
      s.u1,
      s.v1,
      c[0],
      c[1],
      c[2],
      a,
      0,
      0,
      0,
      0,
    );
    return w;
  }
  flush() {
    if (!this.n) return;
    const gl = this.gl,
      { p, u } = this.P.spr;
    gl.useProgram(p);
    gl.bindVertexArray(this.vs);
    gl.bindBuffer(gl.ARRAY_BUFFER, this.ib);
    gl.bufferSubData(gl.ARRAY_BUFFER, 0, this.D.subarray(0, this.n * ST));
    gl.uniform4fv(u.uV, this.view);
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D_ARRAY, this.A);
    gl.uniform1i(u.uA, 0);
    gl.activeTexture(gl.TEXTURE1);
    gl.bindTexture(gl.TEXTURE_2D_ARRAY, this.AN);
    gl.uniform1i(u.uAN, 1);
    gl.activeTexture(gl.TEXTURE2);
    gl.bindTexture(gl.TEXTURE_2D, this.txt);
    gl.uniform1i(u.uX, 2);
    this.setLights(u);
    gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, this.n);
    this.n = 0;
    this.draws++;
  }
  end(time) {
    this.flush();
    const gl = this.gl,
      G = this.grade;
    gl.disable(gl.BLEND);
    gl.bindVertexArray(this.vq);
    const run = (P, dst, tex, px, k) => {
      gl.useProgram(P.p);
      gl.bindFramebuffer(gl.FRAMEBUFFER, dst.f);
      gl.viewport(0, 0, dst.w, dst.h);
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, tex.t);
      gl.uniform1i(P.u.uT, 0);
      gl.uniform2fv(P.u.uP, px);
      if (P.u.uK) gl.uniform1f(P.u.uK, k);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    };
    const { down, blur, end } = this.P;
    if (G.bloom > 0) {
      run(down, this.q0, this.rt, [1 / this.W, 1 / this.H], 0.62);
      run(blur, this.q1, this.q0, [1.1 / this.q0.w, 0]);
      run(blur, this.q0, this.q1, [0, 1.1 / this.q0.h]);
      run(down, this.e0, this.q0, [0.9 / this.q0.w, 0.9 / this.q0.h], 0);
      run(blur, this.e1, this.e0, [1.3 / this.e0.w, 0]);
      run(blur, this.e0, this.e1, [0, 1.3 / this.e0.h]);
    }
    gl.useProgram(end.p);
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.viewport(0, 0, this.W, this.H);
    const u = end.u;
    [this.rt, this.q0, this.e0].forEach((t, i) => {
      gl.activeTexture(gl.TEXTURE0 + i);
      gl.bindTexture(gl.TEXTURE_2D, t.t);
    });
    gl.uniform1i(u.uT, 0);
    gl.uniform1i(u.uB0, 1);
    gl.uniform1i(u.uB1, 2);
    gl.uniform4f(u.uK, G.bloom, G.vig, time % 7, G.sat);
    gl.uniform3fv(u.uLift, G.lift);
    gl.uniform3fv(u.uGain, G.gain);
    gl.uniform4fv(u.uF, G.fade);
    gl.uniform2f(u.uZ, this.W / this.H > 1.2 ? 1.25 : 0.9, 0);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    this.draws++;
  }
}
const NOH = [0, 0, 0, 0],
  W1 = [1, 1, 1],
  K0 = [0.012, 0.008, 0.03];
