// Everything that draws: surfaces, baked light, reflections, the lamp in your hand, the film look.
import * as THREE from 'three';

// ------------------------------------------------------------------ shared GLSL
const COMMON = /* glsl */ `
precision highp float;
precision highp sampler3D;
#define PI 3.14159265
vec3 openLight(vec3 t){ return exp2(t * 12. - 9.); }
float lum(vec3 c){ return dot(c, vec3(.2126, .7152, .0722)); }
`;

// light hanging in the air: six directions at each point, stacked in one 3D picture
const PROBE = /* glsl */ `
uniform sampler3D uProbe; uniform vec3 uProbeLo, uProbeHi, uProbeN, uBake; uniform float uAir;
vec3 airSide(vec3 g, float side){
  float z = clamp(g.z, .5, uProbeN.z - .5) + side * uProbeN.z;
  return openLight(textureLod(uProbe, vec3(g.xy / uProbeN.xy, z / (uProbeN.z * 6.)), 0.).rgb);
}
vec3 airLight(vec3 p, vec3 n){
  vec3 g = (p - uProbeLo) / (uProbeHi - uProbeLo) * uProbeN;
  vec3 q = n * n;
  return (airSide(g, n.x > 0. ? 0. : 1.) * q.x + airSide(g, n.y > 0. ? 2. : 3.) * q.y + airSide(g, n.z > 0. ? 4. : 5.) * q.z) * uAir * uBake;
}
`;

const LAMP = /* glsl */ `
uniform vec3 uLampP, uLampD, uLampC; uniform vec4 uLampA; // cos inner, cos outer, range, on
uniform mat4 uLampM; uniform highp sampler2DShadow uLampS; uniform vec2 uLampT;
float lampShadow(vec3 p, vec3 n){
  vec4 q = uLampM * vec4(p + n * .012, 1.);
  vec3 c = q.xyz / q.w * .5 + .5;
  if (c.x < 0. || c.x > 1. || c.y < 0. || c.y > 1.) return 1.;
  c.z -= .0006;
  float s = 0.;
  for (int i = 0; i < 9; i++) s += texture(uLampS, vec3(c.xy + vec2(float(i % 3) - 1., float(i / 3) - 1.) * uLampT * 1.4, c.z));
  return s / 9.;
}
float ggx(float nh, float a){ float d = nh * nh * (a * a - 1.) + 1.; return a * a / (PI * d * d); }
void lamp(vec3 p, vec3 n, vec3 v, float rough, inout vec3 diff, inout vec3 spec){
  if (uLampA.w < .001) return;
  vec3 l = uLampP - p; float d2 = dot(l, l), d = sqrt(d2); l /= d;
  float c = dot(-l, uLampD), cone = smoothstep(uLampA.y, uLampA.x, c), nl = dot(n, l);
  if (cone <= 0. || nl <= 0. || d > uLampA.z) return;
  float ring = 1. - .22 * smoothstep(.0, .012, abs(c - mix(uLampA.y, uLampA.x, .62))); // a slightly imperfect lens
  float fall = pow(clamp(1. - pow(d / uLampA.z, 4.), 0., 1.), 2.) / (d2 + 2.);
  vec3 e = uLampC * (cone * ring * fall * nl * lampShadow(p, n) * uLampA.w);
  vec3 h = normalize(l + v); float a = max(rough * rough, .02), nh = max(dot(n, h), 0.), nv = max(dot(n, v), .05), k = a * .5;
  diff += e; spec += e * ggx(nh, a) * PI / (4. * (nl * (1. - k) + k) * (nv * (1. - k) + k)) * (.04 + .96 * pow(1. - max(dot(h, v), 0.), 5.)) * .8;
}
`;

const ROOM = /* glsl */ `
uniform samplerCube uCube; uniform vec3 uCubeP, uCubeLo, uCubeHi; uniform float uCubeK;
vec3 roomSeen(vec3 p, vec3 r, float rough){
  vec3 a = (uCubeHi - p) / r, b = (uCubeLo - p) / r, m = max(a, b);
  float t = min(min(m.x, m.y), m.z);
  vec3 q = p + r * t - uCubeP;
  return textureLod(uCube, q, sqrt(rough) * 6.2).rgb * uCubeK;
}
vec3 fresnel(vec3 f0, float rough, float nv){ // both halves of the split sum in one line
  vec4 r = rough * vec4(-1., -.0275, -.572, .022) + vec4(1., .0425, 1.04, -.04);
  float a = min(r.x * r.x, exp2(-9.28 * nv)) * r.x + r.y; vec2 ab = vec2(-1.04, 1.04) * a + r.zw;
  return f0 * ab.x + ab.y;
}
`;

const FOG = /* glsl */ `
uniform vec3 uFogC; uniform vec4 uFog; // density, height falloff, base height, most
vec3 mist(vec3 c, vec3 p, vec3 eye){
  vec3 d = p - eye; float L = length(d), h = uFog.y * d.y;
  float k = uFog.x * exp(-uFog.y * (eye.y - uFog.z)) * L * (abs(h) > .001 ? (1. - exp(-h)) / h : 1.);
  return mix(c, uFogC, min(1. - exp(-k), uFog.w));
}
`;

const VERT = /* glsl */ `
in vec3 position; in vec4 normal; in vec2 uv; in vec4 color;
#ifdef BAKED
in vec2 uv1; out vec2 vL;
#endif
uniform mat4 modelMatrix, viewMatrix, projectionMatrix;
#ifdef INSTANCE
in mat4 instanceMatrix; in vec4 iFx; flat out vec4 vFx;
#endif
out vec3 vP, vN; out vec2 vU; out vec4 vC;
void main(){
  mat4 M = modelMatrix;
  #ifdef INSTANCE
  M = M * instanceMatrix; vFx = iFx;
  #endif
  vec4 w = M * vec4(position, 1.); vP = w.xyz; vN = mat3(M) * normal.xyz; vU = uv; vC = vec4(color.rgb * 2., color.a);
  #ifdef BAKED
  vL = uv1;
  #endif
  gl_Position = projectionMatrix * viewMatrix * w;
}`;

const FRAG = /* glsl */ `
in vec3 vP, vN; in vec2 vU; in vec4 vC; out vec4 o;
#ifdef INSTANCE
flat in vec4 vFx;
#endif
#include <points>
uniform vec3 cameraPosition; uniform float uSize, uMetal, uShine, uBump, uClip; uniform vec2 uRough; uniform vec3 uTint;
#ifdef MAP
uniform sampler2D uMap;
#endif
#ifdef NRM
uniform sampler2D uNrm;
#endif
#ifdef BAKED
in vec2 vL; uniform sampler2D uLight; uniform float uLightK;
#endif
#ifdef MIRROR
uniform sampler2D uMirror; uniform vec2 uView; uniform float uMirrorK;
#endif
#ifdef BAKED
uniform float uFrost, uLeast; // uLeast: no crack is darker than this share of the light around it
float fh(vec3 p){ p = fract(p * .3183099 + .1); p *= 17.; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
float fn(vec3 x){ vec3 i = floor(x), f = fract(x); f = f * f * (3. - 2. * f); return mix(mix(mix(fh(i), fh(i + vec3(1,0,0)), f.x), mix(fh(i + vec3(0,1,0)), fh(i + vec3(1,1,0)), f.x), f.y), mix(mix(fh(i + vec3(0,0,1)), fh(i + vec3(1,0,1)), f.x), mix(fh(i + vec3(0,1,1)), fh(i + 1.), f.x), f.y), f.z); }
#endif
#include <probe>
#include <lamp>
#include <room>
#include <fog>
void main(){
  if (uClip > .5 && vP.y < .002) discard;
  vec2 u = vU / uSize; vec4 base = vec4(vC.rgb, 1.); float rough = uRough.y;
  #ifdef MAP
  vec4 t = texture(uMap, u); base *= t;
  #ifdef CUT
  if (t.a < .5) discard;
  #endif
  #endif
  base.rgb *= uTint;
  vec3 V = cameraPosition - vP; float far = length(V); V /= far;
  vec3 ng = normalize(vN); if (!gl_FrontFacing) ng = -ng; vec3 n = ng;
  #ifdef NRM
  vec3 m = texture(uNrm, u).xyz; vec2 b = (m.xy * 2. - 1.) * uBump; rough = mix(uRough.x, uRough.y, m.z);
  vec3 px = dFdx(vP), py = dFdy(vP); vec2 ux = dFdx(vU), uy = dFdy(vU);
  vec3 r1 = cross(py, ng), r2 = cross(ng, px); vec3 T = r1 * ux.x + r2 * uy.x, B = r1 * ux.y + r2 * uy.y; float iv = inversesqrt(max(max(dot(T, T), dot(B, B)), 1e-20));
  n = normalize(ng + (T * b.x + B * b.y) * iv);
  #endif
  #ifdef BAKED
  if (uFrost > 0.) { const mat3 fr = mat3(0., .8, .6, -.8, .36, -.48, -.6, -.48, .64); vec3 fp = fr * vP; float q = fn(fp * 1.1) * .54; fp = fr * fp; q += fn(fp * 3.7) * .25; fp = fr * fp; q += fn(fp * 11.3) * .13; fp = fr * fp; q += fn(fp * 31.) * .08; float a = smoothstep(.56, .82, q + .26 * max(ng.y, 0.) * step(.05, vP.y) + .2 * smoothstep(1.3, 0., vP.y) * (1. - ng.y) - .06) * uFrost; base.rgb = mix(base.rgb, vec3(.84, .93, 1.), a * .82); rough = mix(rough, .55, a); }
  vec3 e = openLight(texture(uLight, vL).rgb) * uLightK * uBake;
  if (uLeast > 0.) e = max(e, airLight(vP, ng) * uLeast);
  #ifdef NRM
  vec3 a0 = airLight(vP, ng), a1 = airLight(vP, n); e *= clamp((a1 + .004) / (a0 + .004), .55, 1.7);
  #endif
  #else
  vec3 e = airLight(vP, n) * vC.a;
  #endif
  #ifdef INSTANCE
  if (vFx.w > .5) { int q = int(vFx.w + .5); float g = dot(base.rgb, vec3(.3, .6, .1)); vec3 k = q == 1 ? vec3(.40, .42, .45) : q == 2 ? vec3(.045, .045, .05) : q == 3 ? vec3(.86, .78, .64) : q == 4 ? vec3(.30, .19, .11) : q == 5 ? vec3(.25, .28, .33) : vec3(.62, .44, .26); base.rgb = k * (.35 + g * 1.3); }
  float ice = vFx.x; if (ice > .001) { vec3 q = vP * 34.; float f = sin(q.x + sin(q.y * 1.3)) * sin(q.y * 1.1 + sin(q.z)) * sin(q.z * .9 + q.x * .3); base.rgb = mix(base.rgb, vec3(.72, .9, 1.) * (.8 + .3 * f), ice * (.55 + .35 * smoothstep(-.2, .6, n.y + f * .5))); rough = mix(rough, .22 + .2 * abs(f), ice); }
  #endif
  vec3 diff = e, spec = vec3(0.); lamp(vP, n, V, rough, diff, spec); points(vP, n, V, rough, diff, spec);
  float nv = max(dot(n, V), .02); vec3 R = reflect(-V, n);
  vec3 f0 = mix(vec3(.04), base.rgb, uMetal), F = fresnel(f0, rough, nv);
  vec3 seen = roomSeen(vP, R, rough); float dark = clamp(lum(e) / (lum(seen) * .5 + .02), 0., 1.); seen *= mix(1., dark, .75);
  #ifdef MIRROR
  vec2 s = gl_FragCoord.xy / uView; s.y = 1. - s.y; s += (n.xz - ng.xz) * mix(.05, .17, smoothstep(.12, .5, rough)); float lod = rough * 7.5 + clamp(far * .04, 0., 1.);
  vec3 mir = vec3(0.); vec2 px2 = exp2(lod) / vec2(textureSize(uMirror, 0)) * .5; for (int i = 0; i < 4; i++) mir += textureLod(uMirror, s + px2 * vec2(i % 2 == 0 ? -.75 : .75, i < 2 ? -.75 : .75), lod).rgb * .25;
  seen = mix(seen, mir, uMirrorK);
  #endif
  vec3 c = base.rgb * (1. - uMetal) * diff + (seen * F + spec) * uShine;
  #ifdef INSTANCE
  c += base.rgb * vFx.y * vec3(1., .86, .55) + vFx.z * (vec3(1., .95, .8) * pow(1. - nv, 2.) * .55 + base.rgb * .05);
  #endif
  o = vec4(mist(c, vP, cameraPosition), 1.);
}`;

// packets on the shelves: one shape drawn thousands of times
const PACK_VERT = /* glsl */ `
in vec3 position; in vec3 normal; in vec3 uv; // uv.z: 0 front, 1 side, 2 top
in vec4 iSize; // size + which
#ifdef LOOSE
in mat4 instanceMatrix; in vec4 iFx; flat out vec4 vFx;
#else
in vec4 iPos; in vec4 iLa; in vec4 iLb; // place + turn, light map corner + step along, step up + place on it
#endif
uniform mat4 modelMatrix, viewMatrix, projectionMatrix; uniform vec4 uRects[192];
out vec3 vP, vN, vF; out vec2 vU, vL, vE; out float vA; flat out vec4 vR;
void main(){
  vec3 q = position * iSize.xyz;
  #ifdef LOOSE
  vec3 w = (instanceMatrix * vec4(q.x, q.y - iSize.y * .5, q.z, 1.)).xyz; vN = mat3(instanceMatrix) * normal; vF = vN; vP = w; vFx = iFx;
  #else
  float c = cos(iPos.w), s = sin(iPos.w); vec3 w = vec3(c * q.x + s * q.z, q.y, -s * q.x + c * q.z) + iPos.xyz;
  vN = vec3(c * normal.x + s * normal.z, normal.y, -s * normal.x + c * normal.z); vF = vec3(s, 0., c); vP = w;
  #endif
  int k = int(iSize.w) * 3 + int(uv.z + .5); vec4 r = uRects[k]; vU = uv.xy; vR = r; vE = uv.z > 1.5 ? vec2(q.x, q.z) : uv.z > .5 ? vec2(q.z, q.y - iSize.y * .5) : vec2(q.x, q.y - iSize.y * .5);
  #ifdef LOOSE
  vL = vec2(0.); vA = 1.;
  #else
  vL = iLa.xy + iLa.zw * (iLb.z + q.x) + iLb.xy * (iLb.w + q.y); vA = .5 + q.z / iSize.z; // 1 at the front, 0 at the back
  #endif
  gl_Position = projectionMatrix * viewMatrix * modelMatrix * vec4(w, 1.);
}`;
const PACK_FRAG = /* glsl */ `
in vec3 vP, vN, vF; in vec2 vU, vL, vE; in float vA; flat in vec4 vR; out vec4 o;
#ifdef LOOSE
flat in vec4 vFx;
#endif
#include <points>
uniform vec3 cameraPosition; uniform sampler2D uMap, uLight; uniform float uClip, uLightK, uShine, uRoughP;
#include <probe>
#include <lamp>
#include <room>
#include <fog>
void main(){
  if (uClip > .5 && vP.y < .002) discard;
  vec2 u = mix(vR.xy, vR.zw, fract(vU)), k = vR.zw - vR.xy; vec3 base = textureGrad(uMap, u, dFdx(vU) * k, dFdy(vU) * k).rgb, V = cameraPosition - vP; float far = length(V); V /= far; vec3 n = normalize(vN);
  float rough = uRoughP;
  #ifdef LOOSE
  vec3 e = airLight(vP, n); float ice = vFx.x; base = mix(base, vec3(.72, .9, 1.), ice * .6); rough = mix(rough, .2, ice);
  #else
  vec3 e = openLight(texture(uLight, vL).rgb) * uLightK * uBake; vec3 a0 = airLight(vP, normalize(vF)), a1 = airLight(vP, n);
  e *= clamp((a1 + .004) / (a0 + .004), .3, 2.) * mix(.22, 1., smoothstep(0., 1., clamp(vA * 1.15, 0., 1.)));
  #endif
  vec3 diff = e, spec = vec3(0.); lamp(vP, n, V, rough, diff, spec); points(vP, n, V, rough, diff, spec);
  float nv = max(dot(n, V), .02); vec3 R = reflect(-V, n), F = fresnel(vec3(.045), rough, nv), seen = roomSeen(vP, R, rough); seen *= mix(1., clamp(lum(e) / (lum(seen) * .5 + .02), 0., 1.), .85);
  vec3 c = base * diff + (seen * F + spec) * uShine;
  #ifdef LOOSE
  c += base * vFx.y * vec3(1., .86, .55) + vFx.z * (vec3(1., .95, .8) * pow(1. - nv, 2.) * .55 + base * .05);
  #endif
  o = vec4(mist(c, vP, cameraPosition), 1.);
}`;

const GLOW_FRAG = /* glsl */ `
in vec3 vP, vN; in vec2 vU; in vec4 vC; out vec4 o; uniform vec3 uTint, cameraPosition; uniform float uClip, uOn;
#include <fog>
void main(){ if (uClip > .5 && vP.y < .002) discard; o = vec4(mist(uTint * uOn, vP, cameraPosition), 1.); }`;

const NEON_FRAG = /* glsl */ `
in vec3 vP, vN; in vec2 vU; in vec4 vC; out vec4 o; uniform sampler2D uMap; uniform vec3 uTint, cameraPosition; uniform float uClip, uOn;
#include <fog>
void main(){ if (uClip > .5 && vP.y < .002) discard; vec3 c = texture(uMap, vU).rgb; o = vec4(mist(c * c * uTint * uOn + .004, vP, cameraPosition), 1.); }`;
const SKY_FRAG = /* glsl */ `
in vec3 vP, vN; in vec2 vU; in vec4 vC; out vec4 o; uniform vec3 cameraPosition; uniform float uTime, uDawn;
float h(vec2 p){ vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float n2(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(h(i), h(i + vec2(1, 0)), f.x), mix(h(i + vec2(0, 1)), h(i + 1.), f.x), f.y); }
float fbm(vec2 p){ float a = .5, s = 0.; for (int i = 0; i < 5; i++) { s += a * n2(p); p = p * 2.03 + 17.; a *= .5; } return s; }
void main(){ vec3 d = normalize(vP - cameraPosition); float y = max(d.y, 0.); vec2 q = d.xz / (y + .16) * 1.1 + uTime * vec2(.006, .002); float c = smoothstep(.34, .8, fbm(q) + .12 * (1. - y)); float town = exp(-y * 5.5) * (.55 + .45 * sin(atan(d.x, d.z) * 1.0 + 2.4));
  vec3 night = mix(vec3(.004, .008, .022), vec3(.012, .02, .045), y * .0 + .5) + vec3(.16, .075, .03) * town * (.35 + .9 * c) + vec3(.012, .018, .035) * c;
  float a = atan(d.x, d.z) * 9.; float roof = .035 + .03 * h(vec2(floor(a), 1.)) + .02 * step(.7, h(vec2(floor(a * 2.3), 5.))); float b = step(d.y, roof); vec2 w = vec2(a * 7., d.y * 210.); float win = step(.955, h(floor(w))) * step(.25, fract(w.x)) * step(.3, fract(w.y)) * step(.004, d.y); night = mix(night, vec3(.006, .007, .012) + vec3(1., .62, .25) * win * .35, b);
  vec3 dawn = mix(vec3(1.5, .62, .28), vec3(.22, .34, .62), smoothstep(0., .5, y)) * (1. - .28 * c) + vec3(1.6, .7, .4) * c * exp(-y * 3.) * .5; { vec3 s = normalize(vec3(.54, .135, 1.)); float k = max(dot(d, s), 0.); dawn += vec3(1.5, .72, .3) * pow(k, 14.) * .55 + vec3(2.6, 1.5, .7) * pow(k, 220.) + vec3(9., 6., 3.) * smoothstep(.9991, .9996, k); } dawn = mix(dawn, vec3(.10, .07, .09), b); o = vec4(mix(night, dawn, uDawn), 1.); }`;
const GLASS_FRAG = /* glsl */ `
in vec3 vP, vN; in vec2 vU; in vec4 vC; out vec4 o; uniform vec3 uTint, cameraPosition; uniform float uClip;
#include <probe>
#include <lamp>
#include <room>
#include <fog>
void main(){ if (uClip > .5 && vP.y < .002) discard; vec3 V = normalize(cameraPosition - vP), n = normalize(vN); if (dot(n, V) < 0.) n = -n; float nv = dot(n, V), f = .04 + .96 * pow(1. - nv, 5.); vec3 d = vec3(0.), s = vec3(0.); lamp(vP, n, V, .08, d, s);
  vec3 c = roomSeen(vP, reflect(-V, n), .03) * f + s * .18 + airLight(vP, n) * uTint * .02; o = vec4(c, clamp(f + .05, 0., 1.)); }`;
const RAIN_FRAG = /* glsl */ `
in vec3 vP, vN; in vec2 vU; in vec4 vC; out vec4 o; uniform vec3 uTint, cameraPosition; uniform float uClip, uTime;
#include <fog>
float h(vec2 p){ vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float runs(vec2 u, float n){ vec2 c = vec2(floor(u.x * n), 0.); float r = h(c), v = u.y * 1.4 - uTime * (.25 + r * .5); float d = floor(v), f = fract(v), k = h(vec2(c.x, d)); float x = fract(u.x * n) - .5 - (k - .5) * .5 - sin(u.y * 9. + r * 20.) * .08; return step(.45, k) * smoothstep(.12, .0, abs(x)) * smoothstep(0., .15, f) * smoothstep(.75, .2, f); }
void main(){ if (uClip > .5 && vP.y < .002) discard; vec3 V = normalize(cameraPosition - vP); float s = runs(vU.yx * vec2(1., -.45) , 5.) + runs(vU.yx * vec2(1., -.6) + 3.7, 8.) * .5; vec2 g = vU * 17.; vec2 gi = floor(g); float dots = smoothstep(.16, .03, length(fract(g) - .5 - (vec2(h(gi), h(gi + 9.)) - .5) * .8)) * step(.66, h(gi + 3.));
  vec3 c = uTint * (.55 + .45 * abs(V.y)) + vec3(.35, .5, .75) * (s * .16 + dots * .05); o = vec4(mist(c, vP, cameraPosition), 1.); }`;
// small lamps: things that say LIGHT
const POINTS = /* glsl */ `
#define MAXPT 6
uniform vec4 uPt[MAXPT]; uniform vec3 uPtC[MAXPT]; uniform int uPtN;
float ggx2(float nh, float a){ float d = nh * nh * (a * a - 1.) + 1.; return a * a / (3.14159 * d * d); }
void points(vec3 p, vec3 n, vec3 v, float rough, inout vec3 diff, inout vec3 spec){
  for (int i = 0; i < MAXPT; i++) { if (i >= uPtN) break; vec3 l = uPt[i].xyz - p; float d2 = dot(l, l), r = uPt[i].w; if (d2 > r * r) continue; float d = sqrt(d2); l /= d; float nl = max(dot(n, l), 0.), f = pow(clamp(1. - pow(d / r, 4.), 0., 1.), 2.) / (d2 + .22); vec3 e = uPtC[i] * f * (nl * .85 + .15); vec3 h = normalize(l + v); float a = max(rough * rough, .03); diff += e; spec += uPtC[i] * f * nl * ggx2(max(dot(n, h), 0.), a) * .12; }
}
`;
const include = s =>
  s
    .replace('#include <points>', POINTS)
    .replace('#include <probe>', PROBE)
    .replace('#include <lamp>', LAMP)
    .replace('#include <room>', ROOM)
    .replace('#include <fog>', FOG);

// ------------------------------------------------------------------ what each surface is like
// size: metres across the picture. rough: [at 0, at 1] of the roughness picture, or one number
const SURFACES = {
  floor: { map: 'floor', nrm: 1, size: 2.44, rough: [0, 1], bump: 0.55, mirror: 1 },
  ceil: { map: 'ceil', nrm: 1, size: 1.2, rough: [0, 1], bump: 0.8 },
  wall: { map: 'wall', nrm: 1, size: 2, rough: [0, 1], bump: 0.5 },
  enamel: { map: 'enamel', nrm: 1, size: 1, rough: [0, 1], bump: 0.4 },
  card: { map: 'card', nrm: 1, size: 0.5, rough: [0, 1], bump: 0.6 },
  conc: { map: 'conc', nrm: 1, size: 3, rough: [0, 1], bump: 0.8 },
  wood: { map: 'wood', nrm: 1, size: 1, rough: [0, 1], bump: 0.4 },
  steel: { map: 'steel', nrm: 1, size: 0.5, rough: [0, 1], bump: 0.5, metal: 0.9 },
  rubber: { map: 'rubber', nrm: 1, size: 0.5, rough: [0, 1], bump: 1 },
  brick: { map: 'brick', nrm: 1, size: 1.2, rough: [0, 1], bump: 1 },
  tar: { map: 'tar', nrm: 1, size: 2.4, rough: [0, 1], bump: 1, mirror: 1 },
  plastic: { map: 'plastic', nrm: 1, size: 1, rough: [0, 1], bump: 0.4 },
  rail: { map: 'rail', size: 1, rough: 0.34 },
  signs: { map: 'signs', size: 1, rough: 0.42 },
  signcut: { map: 'signs', size: 1, rough: 0.6, cut: 1 },
  signs2: { map: 'signs2', size: 1, rough: 0.42 },
  signs2cut: { map: 'signs2', size: 1, rough: 0.6, cut: 1 },
  plush: { map: 'wool', nrm: 1, size: 0.075, rough: [0.4, 1], bump: 1.2, shine: 0.25 },
  velvet: { map: 'wall', nrm: 1, size: 0.6, rough: [0.7, 1], bump: 0.6, shine: 0.3 },
  wire: { map: 'wire.png', size: 0.25, rough: 0.25, metal: 0.9, cut: 1 },
  slots: { map: 'slots.png', size: 0.33, rough: 0.35, cut: 1 },
  paper: { map: 'wall', nrm: 1, size: 0.7, rough: [0.3, 1], bump: 0.9 },
  water: { rough: 0.06, size: 1 },
  frost: { map: 'frost', nrm: 1, size: 1, rough: [0, 1], bump: 1 },
  crushed: { map: 'crushed', nrm: 1, size: 0.5, rough: [0, 1], bump: 1.5, shine: 1.5, tint: '#93acba' },
  blackice: { map: 'blackice', nrm: 1, size: 3, rough: [0, 1], bump: 0.6, shine: 1.3 },
  foam: { map: 'foam', nrm: 1, size: 0.3, rough: [0, 1], bump: 0.6 },
  ice: { rough: 0.08, size: 1, shine: 1.5 },
  wool: { map: 'wool', nrm: 1, size: 0.045, rough: [0, 1], bump: 1.1, shine: 0.35 },
  rainco: { map: 'rainco', nrm: 1, size: 0.2, rough: [0, 1], bump: 1 },
  scales: { map: 'scales', nrm: 1, size: 0.09, rough: [0, 1], bump: 0.8 },
  eye: { rough: 0.08, size: 1 },
  screen: { rough: 0.15, size: 1, tint: '#0b0f10' },
  leaf: { map: 'leaf', nrm: 1, size: 1, rough: [0, 1], bump: 1 },
  paint: { map: 'paint', nrm: 1, size: 2.4, rough: [0, 1], bump: 0.6 },
  packA: { map: 'packA', size: 1, rough: 0.36 },
  packB: { map: 'packB', size: 1, rough: 0.24 },
};

export class Gfx {
  constructor(canvas, base = '') {
    this.base = base;
    const r = (this.r = new THREE.WebGLRenderer({
      canvas,
      antialias: false,
      powerPreference: 'high-performance',
      alpha: false,
      stencil: false,
      depth: false,
    }));
    r.autoClear = false;
    r.toneMapping = THREE.NoToneMapping;
    r.outputColorSpace = THREE.LinearSRGBColorSpace;
    r.info.autoReset = false;
    this.cam = new THREE.PerspectiveCamera(72, 1, 0.06, 120);
    this.rooms = [];
    this.scene = new THREE.Scene();
    this.scene.matrixWorldAutoUpdate = true;
    this.tex = {};
    this.mats = {};
    this.waiting = [];
    this.early = new Map();
    this.asked = this.got = 0;
    this.black3 = new THREE.Data3DTexture(new Uint8Array(4 * 6), 1, 1, 6);
    this.black3.format = THREE.RGBAFormat;
    this.black3.needsUpdate = true;
    const U = v => ({ value: v });
    this.uDawn = U(0);
    this.u = {
      // shared by every surface
      uBake: U(new THREE.Color(1, 1, 1)),
      uGlow: U(1),
      uProbe: U(this.black3),
      uProbeLo: U(new THREE.Vector3()),
      uProbeHi: U(new THREE.Vector3(1, 1, 1)),
      uProbeN: U(new THREE.Vector3(1, 1, 1)),
      uAir: U(1),
      uLampP: U(new THREE.Vector3()),
      uLampD: U(new THREE.Vector3(0, 0, -1)),
      uLampC: U(new THREE.Vector3(1, 0.93, 0.8).multiplyScalar(26)),
      uLampA: U(new THREE.Vector4(Math.cos(0.3), Math.cos(0.52), 26, 0)),
      uLampM: U(new THREE.Matrix4()),
      uLampS: U(null),
      uLampT: U(new THREE.Vector2(1 / 1024, 1 / 1024)),
      uCube: U(null),
      uCubeP: U(new THREE.Vector3()),
      uCubeLo: U(new THREE.Vector3(-1, -1, -1)),
      uCubeHi: U(new THREE.Vector3(1, 1, 1)),
      uCubeK: U(0),
      uFogC: U(new THREE.Color(0, 0, 0)),
      uFog: U(new THREE.Vector4(0, 0.2, 0, 0.9)),
      uClip: U(0),
      uMirror: U(null),
      uView: U(new THREE.Vector2(1, 1)),
      uMirrorK: U(0),
      uTime: U(0),
      uPt: U(Array.from({ length: 6 }, () => new THREE.Vector4())),
      uPtC: U(Array.from({ length: 6 }, () => new THREE.Color())),
      uPtN: U(0),
    };
    const lampRT = (this.lampRT = new THREE.WebGLRenderTarget(1024, 1024, {
      depthTexture: new THREE.DepthTexture(1024, 1024, THREE.UnsignedIntType),
    }));
    lampRT.depthTexture.compareFunction = THREE.LessEqualCompare;
    lampRT.depthTexture.minFilter = lampRT.depthTexture.magFilter = THREE.LinearFilter;
    r.initRenderTarget(lampRT);
    r.setRenderTarget(lampRT);
    r.clear();
    r.setRenderTarget(null);
    this.u.uLampS.value = lampRT.depthTexture;
    this.lampCam = new THREE.PerspectiveCamera(62, 1, 0.12, 26);
    this.mirrorCam = new THREE.PerspectiveCamera();
    this.cube = new THREE.WebGLCubeRenderTarget(128, { type: THREE.HalfFloatType, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter });
    this.noCube = new THREE.WebGLCubeRenderTarget(1);
    this.u.uCube.value = this.noCube.texture;
    this.cubeCam = new THREE.CubeCamera(0.05, 80, this.cube);
    this.look = {
      expo: 1,
      bloom: 0.035,
      grain: 0.03,
      vig: 0.35,
      sat: 1.12,
      lift: new THREE.Color(0, 0, 0),
      gain: new THREE.Color(1, 1, 1),
      fade: 0,
      lens: 0.0006,
    };
    this.quality = { scale: 1, samples: 4, mirror: 0.5, bloom: true };
    this.makePost();
    this.time = 0;
  }

  // -------------------------------------------------- files
  /** a file. if it was fetched early it is already here */
  grab(name) {
    const had = this.early.get(name);
    if (had) {
      this.early.delete(name);
      return had.then(b => b || this.fetch(name));
    }
    return this.fetch(name);
  }
  async fetch(name) {
    this.asked++;
    for (let n = 0; ; n++) {
      try {
        const a = await fetch(this.base + name);
        if (!a.ok) throw new Error(`${name}: ${a.status}`);
        const b = await a.blob();
        this.got++;
        return b;
      } catch (e) {
        if (n > 1) throw e;
        await new Promise(r => setTimeout(r, 500 * (n + 1)));
      }
    }
  }
  /** fetch what the next place will need, a few at a time, while you are busy playing */
  async soon(names) {
    for (const n of names)
      if (!this.early.has(n) && !this.tex[n]) {
        const p = this.fetch(n).catch(() => null);
        this.early.set(n, p);
        await p;
      }
  }

  // -------------------------------------------------- pictures
  picture(name, { srgb = true, repeat = true, mips = true, flip = true } = {}) {
    if (this.tex[name]) return this.tex[name];
    const t = (this.tex[name] = new THREE.Texture());
    t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace;
    t.wrapS = t.wrapT = repeat ? THREE.RepeatWrapping : THREE.ClampToEdgeWrapping;
    t.anisotropy = Math.min(8, this.r.capabilities.getMaxAnisotropy());
    t.generateMipmaps = mips;
    t.minFilter = mips ? THREE.LinearMipmapLinearFilter : THREE.LinearFilter;
    t.flipY = flip;
    this.waiting.push(
      this.grab(name)
        .then(b => createImageBitmap(b, { imageOrientation: flip ? 'flipY' : 'none', premultiplyAlpha: 'none', colorSpaceConversion: 'none' }))
        .then(im => {
          t.flipY = false;
          t.image = im;
          t.needsUpdate = true;
        }),
    );
    return t;
  }
  async settled() {
    while (this.waiting.length) {
      const w = this.waiting.splice(0);
      await Promise.all(w);
    }
  }

  raw(o) {
    return new THREE.RawShaderMaterial({
      glslVersion: THREE.GLSL3,
      ...o,
      vertexShader: COMMON + o.vertexShader,
      fragmentShader: COMMON + include(o.fragmentShader),
    });
  }

  /** a surface. kind: a name from SURFACES or 'glow:#colour:bake:show'. light: a light map, or nothing for things that move */
  surface(kind, light = null, extra = {}) {
    const key = kind + (light ? light.uuid : '') + (extra.key || '');
    if (this.mats[key]) return this.mats[key];
    const u = { ...this.u, ...(extra.air || {}) };
    if (kind.startsWith('glow')) {
      const [, c, , show] = kind.split(':');
      return (this.mats[key] = this.raw({
        vertexShader: VERT,
        fragmentShader: GLOW_FRAG,
        uniforms: { uTint: { value: new THREE.Color(c).multiplyScalar(+show) }, uOn: u.uGlow, uClip: u.uClip, uFog: u.uFog, uFogC: u.uFogC },
        defines: extra.instance ? { INSTANCE: 1 } : {},
        side: THREE.DoubleSide,
      }));
    }
    if (kind.startsWith('neon'))
      return (this.mats[key] = this.raw({
        vertexShader: VERT,
        fragmentShader: NEON_FRAG,
        uniforms: {
          uMap: { value: this.picture('t/neon.webp', { repeat: false }) },
          uTint: { value: new THREE.Color(1, 1, 1).multiplyScalar(+kind.split(':')[2]) },
          uOn: u.uGlow,
          uClip: u.uClip,
          uFog: u.uFog,
          uFogC: u.uFogC,
        },
      }));
    if (kind === 'sky' || kind === 'skydawn')
      return (this.mats[key] = this.raw({
        vertexShader: VERT,
        fragmentShader: SKY_FRAG,
        uniforms: { uTime: u.uTime, uDawn: kind === 'sky' ? this.uDawn : { value: 1 } },
        side: THREE.BackSide,
        depthWrite: false,
      }));
    if (kind === 'bag' || kind === 'bagwater')
      return (this.mats[key] = this.raw({
        vertexShader: VERT,
        fragmentShader: GLASS_FRAG.replace('* uTint * .02', kind === 'bag' ? '* uTint * .05' : '* uTint * .16').replace(
          'f + .05',
          kind === 'bag' ? 'f * 1.2 + .06' : 'f + .16',
        ),
        uniforms: { ...u, uTint: { value: new THREE.Color(...(kind === 'bag' ? [1, 1, 1] : [0.35, 0.75, 0.85])) } },
        side: THREE.DoubleSide,
        transparent: true,
        depthWrite: false,
        blending: THREE.CustomBlending,
        blendSrc: THREE.OneFactor,
        blendDst: THREE.OneMinusSrcAlphaFactor,
      }));
    if (kind === 'glassice' || kind === 'strip')
      return (this.mats[key] = this.raw({
        vertexShader: VERT,
        fragmentShader: GLASS_FRAG.replace(
          '* uTint * .02',
          kind === 'strip'
            ? '* uTint * .22'
            : '* uTint * (.05 + .30 * smoothstep(.55, 1., sin(vP.y * 3.1 + sin(vP.z * 5. + vP.x * 3.) * .7) * .5 + .5) * smoothstep(1.4, .3, vP.y))',
        ).replace(
          'f + .05',
          kind === 'strip' ? 'f + .3' : 'f + .07 + .28 * smoothstep(1.3, .2, vP.y) * (.6 + .4 * sin(vP.x * 9. + vP.z * 7. + sin(vP.y * 11.)))',
        ),
        uniforms: { ...u, uTint: { value: new THREE.Color(...(kind === 'strip' ? [0.75, 0.9, 0.95] : [0.8, 0.95, 1])) } },
        side: THREE.DoubleSide,
        transparent: true,
        depthWrite: false,
        blending: THREE.CustomBlending,
        blendSrc: THREE.OneFactor,
        blendDst: THREE.OneMinusSrcAlphaFactor,
      }));
    if (kind === 'glass')
      return (this.mats[key] = this.raw({
        vertexShader: VERT,
        fragmentShader: GLASS_FRAG,
        uniforms: { ...u, uTint: { value: new THREE.Color(0.6, 0.8, 0.78) } },
        side: THREE.DoubleSide,
        transparent: true,
        depthWrite: false,
        blending: THREE.CustomBlending,
        blendSrc: THREE.OneFactor,
        blendDst: THREE.OneMinusSrcAlphaFactor,
      }));
    if (kind === 'night')
      return (this.mats[key] = this.raw({
        vertexShader: VERT,
        fragmentShader: NEON_FRAG.replace('uOn;', 'uOn, uDawn;').replace(
          'c * c * uTint * uOn + .004',
          'mix(c * c * uTint * uOn + .004, mix(vec3(1.5, .72, .34), vec3(.42, .5, .78), smoothstep(.15, 1., vU.y)) * .8, uDawn)',
        ),
        uniforms: {
          uMap: { value: this.picture('t/night.webp', { repeat: false }) },
          uTint: { value: new THREE.Color(1, 1, 1).multiplyScalar(1.6) },
          uOn: { value: 1 },
          uDawn: this.uDawn,
          uClip: u.uClip,
          uFog: u.uFog,
          uFogC: u.uFogC,
        },
      }));
    if (kind === 'inside')
      return (this.mats[key] = this.raw({
        vertexShader: VERT,
        fragmentShader: NEON_FRAG,
        uniforms: {
          uMap: { value: this.picture(`t/${kind}.webp`, { repeat: false }) },
          uTint: { value: new THREE.Color(1, 1, 1).multiplyScalar(1.6) },
          uOn: { value: 1 },
          uClip: u.uClip,
          uFog: u.uFog,
          uFogC: u.uFogC,
        },
      }));
    if (kind === 'rainglass')
      return (this.mats[key] = this.raw({
        vertexShader: VERT,
        fragmentShader: RAIN_FRAG.replace('uTime;', 'uTime, uDawn;').replace(
          'o = vec4(mist(c',
          'c = mix(c, mix(vec3(1.2, .7, .5), vec3(.5, .62, .95), abs(V.y)) * .9, uDawn); o = vec4(mist(c',
        ),
        uniforms: {
          uDawn: this.uDawn,
          uTint: { value: new THREE.Color(0.02, 0.035, 0.07) },
          uTime: u.uTime,
          uClip: u.uClip,
          uFog: u.uFog,
          uFogC: u.uFogC,
        },
        side: THREE.DoubleSide,
      }));
    const s = { ...SURFACES[kind], ...extra },
      D = {},
      U = {
        ...u,
        uSize: { value: s.size || 1 },
        uMetal: { value: s.metal || 0 },
        uShine: { value: s.shine ?? 1 },
        uBump: { value: s.bump || 0 },
        uRough: { value: new THREE.Vector2(...(Array.isArray(s.rough) ? s.rough : [s.rough ?? 0.5, s.rough ?? 0.5])) },
        uTint: { value: new THREE.Color(s.tint || '#fff') },
      };
    if (s.map) {
      D.MAP = 1;
      U.uMap = { value: typeof s.map === 'string' ? this.picture(`t/${s.map}${s.map.includes('.') ? '' : '.webp'}`) : s.map };
    }
    if (s.nrm) {
      D.NRM = 1;
      U.uNrm = { value: this.picture(`t/${s.map}_n.webp`, { srgb: false }) };
    }
    if (light) {
      D.BAKED = 1;
      U.uLight = { value: light };
      U.uLightK = { value: 1 };
      U.uFrost = extra.frost || { value: 0 };
      U.uLeast = extra.least || { value: 0 };
    }
    if (s.mirror) D.MIRROR = 1;
    if (s.cut) D.CUT = 1;
    if (s.instance) D.INSTANCE = 1;
    const m = this.raw({ vertexShader: VERT, fragmentShader: FRAG, uniforms: U, defines: D, side: s.side ?? THREE.FrontSide });
    m.name = kind;
    m.userData.mirror = !!s.mirror;
    return (this.mats[key] = m);
  }

  // -------------------------------------------------- stickers, soft shadows, little screens
  stickers() {
    return this.raw({
      side: THREE.DoubleSide,
      polygonOffset: true,
      polygonOffsetFactor: -2,
      polygonOffsetUnits: -2,
      uniforms: { ...this.u, uMap: { value: this.picture('t/labels.webp', { repeat: false }) } },
      vertexShader: /* glsl */ `in vec3 position; in vec2 uv; in mat4 iM; in vec4 iR; in vec4 iD; // iD: height, how round, how far peeled, lift
      uniform mat4 viewMatrix, projectionMatrix; out vec3 vP, vN; out vec2 vU;
      void main(){ float h = iD.x, w = h * 2., k = iD.y, q = iD.z; vec3 p = vec3(position.x * w, position.y * h, 0.), n = vec3(0., 0., 1.); vec2 flat2 = p.xy;
        if (k > .001) { float a = p.x * k; p.z = (cos(a) - 1.) / k; p.x = sin(a) / k; n = vec3(sin(a), 0., cos(a)); }
        if (q > .001) { vec2 d = normalize(vec2(.9, .42)); float L = w * .62, c = mix(L, -L, q), t = dot(flat2, d) - c; if (t > 0.) { float r = h * .2, a = t / r; vec2 b = flat2 - d * t; if (a < 3.1416) { p = vec3(b + d * r * sin(a), r * (1. - cos(a))); n = normalize(vec3(-d * sin(a), cos(a))); } else { p = vec3(b - d * (t - 3.1416 * r), 2. * r); n = vec3(0., 0., -1.); } } }
        p.z += .0022 + iD.w; vec4 W = iM * vec4(p, 1.); vP = W.xyz; vN = mat3(iM) * n; vU = mix(iR.xy, iR.zw, uv); gl_Position = projectionMatrix * viewMatrix * W; }`,
      fragmentShader: /* glsl */ `in vec3 vP, vN; in vec2 vU; out vec4 o; uniform sampler2D uMap; uniform vec3 cameraPosition; uniform float uClip;
      #include <probe>
      #include <lamp>
      #include <points>
      #include <fog>
      void main(){ if (uClip > .5 && vP.y < .002) discard; vec4 t = texture(uMap, vU); if (t.a < .5) discard; vec3 b = gl_FrontFacing ? t.rgb : vec3(.62, .6, .55), n = normalize(vN), V = normalize(cameraPosition - vP); if (!gl_FrontFacing) n = -n; vec3 e = airLight(vP, n), s = vec3(0.); lamp(vP, n, V, .5, e, s); points(vP, n, V, .5, e, s); o = vec4(mist(b * (e + .035) + s, vP, cameraPosition), 1.); }`,
    });
  }
  blobs() {
    return this.raw({
      transparent: true,
      depthWrite: false,
      polygonOffset: true,
      polygonOffsetFactor: -1,
      polygonOffsetUnits: -1,
      blending: THREE.CustomBlending,
      blendSrc: THREE.ZeroFactor,
      blendDst: THREE.OneMinusSrcAlphaFactor,
      uniforms: {},
      vertexShader: /* glsl */ `in vec3 position; in vec4 iA, iB; uniform mat4 viewMatrix, projectionMatrix; out vec2 vQ; flat out vec4 vB; void main(){ vec2 s = iB.xy * .5 + iB.w * 1.6; vec2 q = position.xz * 2. * s; float c = cos(iA.w), d = sin(iA.w); vQ = q; vB = iB; gl_Position = projectionMatrix * viewMatrix * vec4(iA.x + c * q.x + d * q.y, iA.y, iA.z - d * q.x + c * q.y, 1.); }`,
      fragmentShader: /* glsl */ `in vec2 vQ; flat in vec4 vB; out vec4 o; void main(){ vec2 h = vB.xy * .5, r = vec2(min(h.x, h.y) * .35); vec2 q = abs(vQ) - h + r; float d = length(max(q, 0.)) + min(max(q.x, q.y), 0.) - r.x; o = vec4(0., 0., 0., vB.z * smoothstep(vB.w * 1.5, -vB.w * .9, d)); }`,
    });
  }
  /** a picture that shines by itself (k), and also takes the light of the room */
  lit(tex, k = 1, key = '') {
    const m = this.raw({
      vertexShader: VERT.replace('in vec4 color;', 'const vec4 color = vec4(.5, .5, .5, 1.);'),
      fragmentShader: /* glsl */ `in vec3 vP, vN; in vec2 vU; in vec4 vC; out vec4 o; uniform sampler2D uMap; uniform vec3 cameraPosition; uniform float uK, uClip;
      #include <probe>
      #include <fog>
      void main(){ vec4 t = texture(uMap, vU); if (t.a < .4) discard; vec3 n = normalize(vN); o = vec4(t.rgb * (uK + airLight(vP, n) + .02), 1.); }`,
      uniforms: { ...this.u, uMap: { value: tex }, uK: { value: k } },
      side: THREE.DoubleSide,
    });
    m.name = 'lit' + key;
    return m;
  }

  // -------------------------------------------------- packets
  packets(map, light, rects, rough, air = {}) {
    const key = `pack${map}${rough}${light.uuid}`;
    if (this.mats[key]) return this.mats[key];
    const u = { ...this.u, ...air };
    return (this.mats[key] = this.raw({
      vertexShader: PACK_VERT,
      fragmentShader: PACK_FRAG,
      uniforms: {
        ...u,
        uMap: { value: this.picture(`t/${map}.webp`, { repeat: false }) },
        uLight: { value: light },
        uLightK: { value: 1 },
        uRects: { value: rects },
        uRoughP: { value: rough },
        uShine: { value: 1 },
      },
    }));
  }
  loosePackets(map, rects, rough) {
    const key = `loose${map}${rough}`;
    return (this.mats[key] ||= this.raw({
      vertexShader: PACK_VERT,
      fragmentShader: PACK_FRAG,
      defines: { LOOSE: 1 },
      uniforms: {
        ...this.u,
        uMap: { value: this.picture(`t/${map}.webp`, { repeat: false }) },
        uLight: { value: null },
        uLightK: { value: 1 },
        uRects: { value: rects },
        uRoughP: { value: rough },
        uShine: { value: 1 },
      },
    }));
  }
  static packShape(kind, far = false) {
    // unit sized: 1 wide, 1 tall, 1 deep, feet at y 0, the middle at x 0 z 0
    const P = [],
      N = [],
      T = [],
      F = [];
    const quad = (a, b, c, d, n, uv, f) => {
      const i = P.length / 3;
      for (const [p, t] of [
        [a, uv[0]],
        [b, uv[1]],
        [c, uv[2]],
        [d, uv[3]],
      ]) {
        P.push(...p);
        N.push(...n);
        T.push(...t, f);
      }
      F.push(i, i + 1, i + 2, i, i + 2, i + 3);
    };
    const S = [
      [0, 0],
      [1, 0],
      [1, 1],
      [0, 1],
    ];
    if (kind === 0) {
      quad([-0.5, 0, 0], [0.5, 0, 0], [0.5, 1, 0], [-0.5, 1, 0], [0, 0, 1], S, 0);
      quad([0.5, 0, 0], [0.5, 0, -1], [0.5, 1, -1], [0.5, 1, 0], [1, 0, 0], S, 1);
      quad([-0.5, 0, -1], [-0.5, 0, 0], [-0.5, 1, 0], [-0.5, 1, -1], [-1, 0, 0], S, 1);
      quad([-0.5, 1, 0], [0.5, 1, 0], [0.5, 1, -1], [-0.5, 1, -1], [0, 1, 0], S, 2);
    } else {
      const prof =
        kind === 3
          ? [
              [0.47, 0.005, 0],
              [0.5, 0.005, 0],
              [0.5, 0.05, 0],
              [0.49, 0.07, 1],
              [0.49, 0.87, 1],
              [0.505, 0.87, 0],
              [0.505, 0.975, 0],
              [0.49, 1, 0],
              [0.44, 1, 0],
              [0.43, 0.98, 0],
              [0, 0.98, 0],
            ]
          : kind === 1
            ? [
                [0.5, 0.0, 0],
                [0.5, 0.035, 0],
                [0.485, 0.05, 1],
                [0.485, 0.95, 1],
                [0.5, 0.965, 0],
                [0.5, 1, 0],
                [0.455, 1, 0],
                [0.45, 0.965, 0],
                [0, 0.965, 0],
              ]
            : [
                [0.46, 0, 2],
                [0.5, 0.02, 2],
                [0.5, 0.1, 1],
                [0.5, 0.52, 1],
                [0.5, 0.58, 2],
                [0.36, 0.76, 2],
                [0.18, 0.84, 2],
                [0.18, 0.9, 3],
                [0.21, 0.9, 3],
                [0.21, 1, 3],
                [0, 1, 3],
              ];
      if (far) {
        const keep = [
          [0, 3, 4, 6, 8, 10],
          [0, 3, 6, 8],
          [1, 3, 5, 6, 8, 10],
        ][[0, 1, 2, 0][kind]];
        if (kind === 3) prof.splice(0, prof.length, [0.5, 0, 0], [0.5, 0.05, 1], [0.5, 0.89, 1], [0.505, 0.9, 0], [0.505, 0.99, 0], [0, 0.99, 0]);
        else if (kind === 1) prof.splice(0, prof.length, [0.49, 0, 1], [0.49, 1, 1], [0, 1, 0]);
        else prof.splice(0, prof.length, [0.5, 0.02, 1], [0.5, 0.52, 1], [0.48, 0.58, 2], [0.18, 0.84, 2], [0.2, 0.9, 3], [0.2, 1, 3], [0, 1, 3]);
      }
      const seg = kind === 3 ? (far ? 16 : 24) : far ? 8 : 14,
        row = (r, y, ny, nr, v, f) => {
          const i = P.length / 3;
          for (let k = 0; k <= seg; k++) {
            const a = (k / seg) * Math.PI * 2 - Math.PI;
            P.push(Math.sin(a) * r, y, Math.cos(a) * r - 0.5);
            N.push(Math.sin(a) * nr, ny, Math.cos(a) * nr);
            T.push(kind === 3 ? (f === 0 ? (k / seg) * 2 : 0.5) : k / seg + (f === 0 ? 0.25 : 0), v, f);
          }
          return i;
        };
      for (let k = 0; k < prof.length - 1; k++) {
        const [r0, y0, m0] = prof[k],
          [r1, y1] = prof[k + 1];
        const l = Math.hypot(r1 - r0, y1 - y0) || 1,
          nr = (y1 - y0) / l,
          ny = -(r1 - r0) / l;
        const body = kind !== 2 ? m0 === 1 && r0 === r1 : m0 === 1,
          solid = kind === 3 ? 0.04 : 0.5;
        const a = row(r0, y0, ny, nr, body ? 0 : solid, body ? 0 : kind !== 2 ? 1 : m0 === 3 ? 2 : 1),
          b = row(r1, y1, ny, nr, body ? 1 : solid, body ? 0 : kind !== 2 ? 1 : m0 === 3 ? 2 : 1);
        for (let j = 0; j < seg; j++) F.push(a + j, a + j + 1, b + j + 1, a + j, b + j + 1, b + j);
      }
    }
    if (kind === 0) for (let i = 2; i < P.length; i += 3) P[i] += 0.5;
    else for (let i = 2; i < P.length; i += 3) P[i] += 0.5;
    const g = new THREE.InstancedBufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3));
    g.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(T, 3));
    g.setIndex(F);
    return g;
  }

  // -------------------------------------------------- the film look
  makePost() {
    const tri = new THREE.BufferGeometry();
    tri.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 3, -1, 0, -1, 3, 0], 3));
    const VS = 'in vec3 position; out vec2 v; void main(){ v = position.xy * .5 + .5; gl_Position = vec4(position.xy, 0., 1.); }';
    const pass = (fs, uniforms, o = {}) =>
      this.raw({ vertexShader: VS, fragmentShader: 'in vec2 v; out vec4 o;\n' + fs, uniforms, depthTest: false, depthWrite: false, ...o });
    this.full = new THREE.Mesh(tri);
    this.full.frustumCulled = false;
    this.fullScene = new THREE.Scene();
    this.fullScene.add(this.full);
    this.flat = new THREE.Camera();
    this.down = pass(
      `uniform sampler2D t; uniform vec2 px; uniform float first; vec3 s(vec2 d){ return texture(t, v + d * px).rgb; }
      vec3 k(vec3 c){ return c / (1. + lum(c) * .12); }
      void main(){ vec3 a = s(vec2(-2,2)), b = s(vec2(0,2)), c = s(vec2(2,2)), d = s(vec2(-2,0)), e = s(vec2(0)), f = s(vec2(2,0)), g = s(vec2(-2,-2)), h = s(vec2(0,-2)), i = s(vec2(2,-2)), j = s(vec2(-1,1)), l = s(vec2(1,1)), m = s(vec2(-1,-1)), n = s(vec2(1,-1));
        if (first > .5) { a = k(a); b = k(b); c = k(c); d = k(d); e = k(e); f = k(f); g = k(g); h = k(h); i = k(i); j = k(j); l = k(l); m = k(m); n = k(n); }
        o = vec4(e * .125 + (a + c + g + i) * .03125 + (b + d + f + h) * .0625 + (j + l + m + n) * .125, 1.); }`,
      { t: { value: null }, px: { value: new THREE.Vector2() }, first: { value: 0 } },
    );
    this.up = pass(
      `uniform sampler2D t; uniform vec2 px; uniform float k; void main(){ vec3 c = vec3(0.); for (int y = -1; y < 2; y++) for (int x = -1; x < 2; x++) c += texture(t, v + vec2(x, y) * px).rgb * float((2 - abs(x)) * (2 - abs(y))); o = vec4(c / 16. * k, 1.); }`,
      { t: { value: null }, px: { value: new THREE.Vector2() }, k: { value: 1 } },
      { blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor },
    );
    this.film = pass(
      `uniform sampler2D t, b; uniform float expo, bloom, grain, vig, sat, fade, lens, time; uniform vec3 lift, gain, fadeC; uniform vec2 px;
      float h(vec2 p){ vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
      vec3 curve(vec3 x){ return clamp(x * (2.51 * x + .03) / (x * (2.43 * x + .59) + .14), 0., 1.); }
      vec3 tone(vec3 x){ // a film curve: deep blacks, bright parts lose colour slowly
        x *= .78; float m = max(max(x.r, x.g), max(x.b, 1e-5)); vec3 hue = x / m; float t = curve(vec3(m)).r; vec3 keep = hue * t; keep = mix(keep, vec3(1.), smoothstep(1.2, 14., m) * .85); return mix(curve(x), keep, .55); }
      void main(){ vec2 c = v - .5; float r2 = dot(c, c); vec3 a = vec3(texture(t, v + c * r2 * lens * 6.).r, texture(t, v).g, texture(t, v - c * r2 * lens * 6.).b);
        a = mix(a, texture(b, v).rgb, bloom); a *= expo * (1. - vig * smoothstep(.08, .62, r2)); a = a * gain + lift; float l = lum(a); a = max(l + (a - l) * sat, 0.); a = tone(a);
        a = mix(a, fadeC, fade); a = mix(a * 12.92, 1.055 * pow(max(a, 0.), vec3(1. / 2.4)) - .055, step(.0031308, a)); float g = h(gl_FragCoord.xy + fract(time) * 917.) + h(gl_FragCoord.yx + fract(time * 1.7) * 431.) - 1.; a += g * grain * (.35 + .65 * (1. - lum(a))) * .6 + g / 255.; o = vec4(a, 1.); }`,
      {
        t: { value: null },
        b: { value: null },
        expo: { value: 1 },
        bloom: { value: 0 },
        grain: { value: 0 },
        vig: { value: 0 },
        sat: { value: 1 },
        fade: { value: 0 },
        lens: { value: 0 },
        time: { value: 0 },
        lift: { value: null },
        gain: { value: null },
        fadeC: { value: new THREE.Color(0, 0, 0) },
        px: { value: new THREE.Vector2() },
      },
    );
  }
  size(w, h, dpr = 1) {
    this.r.setPixelRatio(1);
    const W = Math.max(2, Math.round(w * dpr)),
      H = Math.max(2, Math.round(h * dpr));
    this.r.setSize(W, H, false);
    this.cam.aspect = w / h;
    this.cam.updateProjectionMatrix();
    const q = this.quality,
      iw = Math.max(2, Math.round(W * q.scale)),
      ih = Math.max(2, Math.round(H * q.scale));
    for (const t of [this.main, this.mirror, ...(this.blooms || [])]) t?.dispose();
    const o = { type: THREE.HalfFloatType, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter };
    this.main = new THREE.WebGLRenderTarget(iw, ih, { ...o, samples: q.samples, depthBuffer: true });
    this.mirror = q.mirror
      ? new THREE.WebGLRenderTarget(Math.max(2, Math.round(iw * q.mirror)), Math.max(2, Math.round(ih * q.mirror)), {
          ...o,
          minFilter: THREE.LinearMipmapLinearFilter,
          generateMipmaps: true,
          depthBuffer: true,
        })
      : null;
    this.blooms = [];
    if (q.bloom)
      for (let i = 0, a = iw >> 1, b = ih >> 1; i < 6 && a > 4 && b > 4; i++, a >>= 1, b >>= 1)
        this.blooms.push(new THREE.WebGLRenderTarget(a, b, { ...o, depthBuffer: false }));
    this.u.uView.value.set(iw, ih);
  }
  blit(mat, to) {
    this.full.material = mat;
    this.r.setRenderTarget(to);
    this.r.render(this.fullScene, this.flat);
  }

  /** remember what the room looks like from p, for shiny things */
  takeCube(p, lo, hi, hide = [], into = this.cube) {
    const u = this.u;
    u.uCubeK.value = 0;
    const k = u.uCube.value;
    u.uCube.value = this.noCube.texture;
    const m = u.uMirrorK.value;
    u.uMirrorK.value = 0;
    const lamp = u.uLampA.value.w;
    u.uLampA.value.w = 0;
    for (const o of hide) o.visible = false;
    this.cubeCam.position.copy(p);
    this.cubeCam.renderTarget = into;
    this.r.autoClear = true;
    this.r.setClearColor(u.uFogC.value, 1);
    this.cubeCam.update(this.r, this.scene);
    this.r.autoClear = false;
    for (const o of hide) o.visible = true;
    u.uCube.value = into.texture;
    u.uCubeK.value = 1;
    u.uCubeP.value.copy(p);
    u.uCubeLo.value.copy(lo);
    u.uCubeHi.value.copy(hi);
    u.uMirrorK.value = m;
    u.uLampA.value.w = lamp;
  }

  draw(dt = 0) {
    this.time += dt;
    const { r, scene, cam, u } = this;
    u.uTime.value = this.time;
    r.info.reset();
    cam.updateMatrixWorld();
    scene.updateMatrixWorld();
    // the shadow of the lamp in your hand
    if (u.uLampA.value.w > 0.001) {
      const c = this.lampCam;
      c.position.copy(u.uLampP.value);
      c.up.set(0, 1, 0);
      c.lookAt(c.position.clone().add(u.uLampD.value));
      c.updateMatrixWorld();
      u.uLampM.value.multiplyMatrices(c.projectionMatrix, c.matrixWorldInverse);
      u.uLampS.value = null;
      scene.overrideMaterial = null;
      this.shadowPass(c);
      u.uLampS.value = this.lampRT.depthTexture;
    }
    for (const q of this.rooms || []) q.tidy(cam.position);
    // the world upside down, for the floor
    u.uMirrorK.value = 0;
    u.uMirror.value = null;
    if (this.mirror && this.floorY !== undefined) {
      const m = this.mirrorCam,
        y = this.floorY;
      m.copy(cam, false);
      m.matrixAutoUpdate = false;
      const S = new THREE.Matrix4().set(1, 0, 0, 0, 0, -1, 0, 2 * y, 0, 0, 1, 0, 0, 0, 0, 1);
      m.matrixWorld.multiplyMatrices(S, cam.matrixWorld);
      m.matrixWorld.multiply(new THREE.Matrix4().makeScale(1, -1, 1));
      m.matrixWorldInverse.copy(m.matrixWorld).invert();
      m.matrixWorldAutoUpdate = false;
      m.projectionMatrix.copy(cam.projectionMatrix);
      const hid = [];
      scene.traverse(o => {
        if (o.visible && (o.userData.floor || (o.userData.packets && cam.position.distanceTo(o.userData.c) - o.userData.r > 15))) {
          o.visible = false;
          hid.push(o);
        }
      });
      u.uClip.value = 1;
      r.setRenderTarget(this.mirror);
      r.setClearColor(u.uFogC.value, 1);
      r.clear();
      r.render(scene, m);
      u.uClip.value = 0;
      for (const o of hid) o.visible = true;
      u.uMirror.value = this.mirror.texture;
      u.uMirrorK.value = 1;
    }
    r.setRenderTarget(this.main);
    r.setClearColor(u.uFogC.value, 1);
    r.clear();
    r.render(scene, cam);
    if (this.hand) {
      const on = u.uLampA.value.w;
      u.uLampA.value.w = 0;
      r.clearDepth();
      r.render(this.hand, this.handCam);
      u.uLampA.value.w = on;
    } // the lamp does not light the hand that holds it
    const L = this.look,
      B = this.blooms,
      f = this.film.uniforms;
    if (B.length) {
      let from = this.main;
      B.forEach((b, i) => {
        this.down.uniforms.t.value = from.texture;
        this.down.uniforms.px.value.set(1 / from.width, 1 / from.height);
        this.down.uniforms.first.value = i ? 0 : 1;
        this.blit(this.down, b);
        from = b;
      });
      for (let i = B.length - 1; i > 0; i--) {
        this.up.uniforms.t.value = B[i].texture;
        this.up.uniforms.px.value.set(1 / B[i].width, 1 / B[i].height);
        this.up.uniforms.k.value = 0.9;
        this.blit(this.up, B[i - 1]);
      }
    }
    f.t.value = this.main.texture;
    f.b.value = B.length ? B[0].texture : this.main.texture;
    for (const k of ['expo', 'grain', 'vig', 'sat', 'fade', 'lens', 'lift', 'gain']) f[k].value = L[k];
    f.bloom.value = B.length ? L.bloom : 0;
    f.time.value = this.time;
    this.blit(this.film, null);
  }
  shadowPass(c) {
    const r = this.r;
    r.setRenderTarget(this.lampRT);
    r.clear();
    this.depthOnly ||= new THREE.MeshBasicMaterial({ colorWrite: false, side: THREE.DoubleSide });
    const hid = [];
    const own = [];
    this.scene.traverseVisible(o => {
      if (o.isMesh && (o.userData.noShadow || o.userData.ownShadow)) {
        if (o.userData.ownShadow) own.push(o);
        hid.push(o);
      }
    });
    for (const o of hid) o.visible = false;
    this.scene.overrideMaterial = this.depthOnly;
    r.render(this.scene, c);
    this.scene.overrideMaterial = null;
    for (const o of hid) o.visible = true;
    for (const o of own) r.render(o, c);
  } // cut-out and furry things cast their real outline
}
