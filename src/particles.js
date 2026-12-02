// Sistema de partículas en WebGL puro (sin librerías).
// Cada partícula viaja: avatar → iconos de diseño → portátil → inteligencia artificial → polvo ambiente.
// El scroll decide cuánto avanza cada tramo (uM = 4 progresos).
import { PHOTO } from "./data/site.js";
import { asset, loadImage } from "./util.js";

const VERT = `
attribute vec4 aA; attribute vec4 aB; attribute vec4 aD; attribute vec4 aE;
attribute vec4 aS;
uniform mat4 uProj;
uniform vec4 uM;
uniform float uCam, uIntro, uTime, uSize, uPR, uAlpha, uCalm, uAScale, uBScale, uXScale, uRotB, uTiltB, uMouseR;
uniform vec3 uAOff, uBOff, uCScale, uMouse;
varying vec4 vC;
const vec3 BG = vec3(3.0, 26.0, 24.0)/255.0;
float ease(float t){ return t*t*(3.0-2.0*t); }
vec3 unpack(float v){ return vec3(floor(v/65536.0), floor(mod(v, 65536.0)/256.0), mod(v, 256.0))/255.0; }
void main(){
  float hA = aA.y + 0.5;
  vec3 pC = vec3(fract(aS.x*7919.13 + aS.w*3.7)*2.0 - 1.0, fract(aS.y*6151.7 + aS.x*5.3)*2.0 - 1.0, fract(aS.z*4421.9 + aS.y*9.1)*1.4 - 0.9) * uCScale;
  float q = fract(aS.w*131.7 + aS.z*17.3);
  vec3 cC = q < 0.72 ? mix(BG, vec3(0.16, 0.55, 0.5), 0.55) : q < 0.92 ? mix(BG, vec3(0.77, 0.92, 0.23), 0.85) : mix(BG, vec3(0.9, 0.96, 0.9), 0.5);
  float tI = clamp(uIntro*1.7 - aS.w*0.7, 0.0, 1.0);
  vec3 pA = mix(pC*1.4, aA.xyz*uAScale + uAOff, ease(tI));
  vec3 b = aB.xyz;
  float cy = cos(uRotB), sy = sin(uRotB);
  b = vec3(cy*b.x + sy*b.z, b.y, -sy*b.x + cy*b.z);
  float ct = cos(uTiltB), st = sin(uTiltB);
  b = vec3(b.x, ct*b.y - st*b.z, st*b.y + ct*b.z);
  vec3 pB = b*uBScale + uBOff;
  vec3 pD = aD.xyz*uXScale + uBOff;
  vec3 pE = aE.xyz*uXScale + uBOff;
  float t1 = clamp((uM.x - (0.36*(1.0-hA) + 0.24*aS.x)) / 0.4, 0.0, 1.0);
  float t2 = clamp((uM.y - 0.6*aS.y) / 0.4, 0.0, 1.0);
  float t3 = clamp((uM.z - 0.6*aS.z) / 0.4, 0.0, 1.0);
  float t4 = clamp((uM.w - 0.6*aS.w) / 0.4, 0.0, 1.0);
  float e1 = ease(t1), e2 = ease(t2), e3 = ease(t3), e4 = ease(t4);
  float b1 = sin(3.14159*t1), b2 = sin(3.14159*t2), b3 = sin(3.14159*t3), b4 = sin(3.14159*t4);
  vec3 dir = normalize(aS.yzw - 0.5 + vec3(0.001));
  vec3 p = mix(pA, pD, e1) + dir*b1*(0.35 + aS.x*0.9);
  p = mix(p, pB, e2) + dir*b2*(0.3 + aS.y*0.8);
  p = mix(p, pE, e3) + dir*b3*(0.3 + aS.z*0.8);
  p = mix(p, pC, e4) + dir*b4*(0.3 + aS.w*0.6);
  float live = 1.0 - uCalm;
  p += live*0.006*vec3(sin(uTime*0.8 + aS.x*40.0), cos(uTime*0.7 + aS.y*40.0), sin(uTime*0.6 + aS.z*40.0));
  p.xy += live*e4*0.05*vec2(sin(uTime*0.3 + aS.x*20.0), cos(uTime*0.25 + aS.y*20.0));
  vec2 d = p.xy - uMouse.xy;
  float f = exp(-dot(d, d)/(uMouseR*uMouseR))*live;
  p.xy += normalize(d + vec2(0.0001))*f*0.14;
  p.z += f*0.2;
  vec3 c = mix(unpack(aA.w), unpack(aD.w), e1);
  c = mix(c, unpack(aB.w), e2);
  c = mix(c, unpack(aE.w), e3);
  c = mix(c, cC, e4);
  float bst = max(max(b1, b2), max(b3, b4));
  gl_Position = uProj*vec4(p.xy, p.z - uCam, 1.0);
  gl_PointSize = uSize*uPR*(uCam/(uCam - p.z))*(0.6 + aS.w*0.8)*(1.0 + bst*0.7);
  float tw = 0.88 + 0.12*sin(uTime*2.0 + aS.x*30.0);
  vC = vec4(c, uAlpha*tw*clamp(tI*3.0, 0.0, 1.0));
}`;

const FRAG = `
precision mediump float;
varying vec4 vC;
void main(){
  float d = length(gl_PointCoord - 0.5);
  if (d > 0.5) discard;
  gl_FragColor = vec4(vC.rgb, vC.a*smoothstep(0.5, 0.12, d));
}`;

function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const LIME = [0.77, 0.92, 0.23];

// ── A: tu avatar, tomado píxel a píxel de la imagen ──
async function buildAvatar(n, rnd) {
  const img = await loadImage(asset(PHOTO));
  const W = 360, H = Math.round((W * img.height) / img.width);
  const cv = document.createElement("canvas");
  cv.width = W; cv.height = H;
  const cx = cv.getContext("2d", { willReadFrequently: true });
  cx.drawImage(img, 0, 0, W, H);
  const d = cx.getImageData(0, 0, W, H).data;
  const al = (i, j) => (i < 0 || j < 0 || i >= W || j >= H ? 0 : d[(j * W + i) * 4 + 3]);
  const idx = [];
  for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) if (al(i, j) > 140) idx.push(j * W + i);
  const P = new Float32Array(n * 3), C = new Uint8Array(n * 4), asp = W / H;
  for (let k = 0; k < n; k++) {
    let p, i, j, yf;
    do { p = idx[(rnd() * idx.length) | 0]; j = (p / W) | 0; i = p % W; yf = j / H; }
    while (yf > 0.86 && rnd() < (yf - 0.86) / 0.14); // el borde inferior se disuelve
    const o = p * 4;
    let r = d[o] / 255, g = d[o + 1] / 255, b = d[o + 2] / 255;
    const lum = 0.3 * r + 0.59 * g + 0.11 * b;
    const edge = al(i - 4, j) < 100 || al(i + 4, j) < 100 || al(i, j - 4) < 100 || al(i, j + 4) < 100;
    r = 0.07 + 0.82 * r; g = 0.17 + 0.8 * g; b = 0.16 + 0.8 * b; // sube los oscuros para que se vean
    if (edge) [r, g, b] = LIME;
    P[k * 3] = ((i + rnd()) / W - 0.5) * asp;
    P[k * 3 + 1] = -((j + rnd()) / H - 0.5);
    P[k * 3 + 2] = (0.5 - lum) * 0.05 + (rnd() - 0.5) * 0.015;
    C.set([r * 255, g * 255, b * 255, (edge ? 1 : 0.82 + 0.18 * rnd()) * 255], k * 4);
  }
  return { P, C };
}

// ── B: un portátil armado con puntos; en la pantalla se dibuja una web ──
function paintScreen() {
  const w = 256, h = 160, cv = document.createElement("canvas");
  cv.width = w; cv.height = h;
  const x = cv.getContext("2d", { willReadFrequently: true });
  const bg = x.createLinearGradient(0, 0, w, h);
  bg.addColorStop(0, "#0d5a53"); bg.addColorStop(1, "#042321");
  x.fillStyle = bg; x.fillRect(0, 0, w, h);
  x.fillStyle = "#031a18"; x.fillRect(0, 0, w, 16);
  x.fillStyle = "#c4eb3a"; x.beginPath(); x.arc(10, 8, 3.5, 0, 7); x.fill();
  x.fillStyle = "#cfe7d8"; for (let i = 0; i < 4; i++) x.fillRect(150 + i * 22, 6, 14, 4);
  x.fillStyle = "#f3fbe9"; [[118, 14], [96, 14], [74, 14]].forEach(([wd, hh], i) => x.fillRect(16, 34 + i * 20, wd, hh));
  x.fillStyle = "#7fb5a8"; for (let i = 0; i < 3; i++) x.fillRect(16, 100 + i * 8, 100 - i * 14, 3);
  x.fillStyle = "#c4eb3a"; x.beginPath(); x.roundRect(16, 130, 58, 16, 8); x.fill();
  const g2 = x.createLinearGradient(140, 30, 240, 130);
  g2.addColorStop(0, "#c4eb3a"); g2.addColorStop(1, "#0f8a7d");
  x.fillStyle = g2; x.beginPath(); x.roundRect(140, 30, 100, 78, 8); x.fill();
  x.fillStyle = "#031a18"; x.beginPath(); x.arc(190, 69, 20, 0, 7); x.fill();
  x.fillStyle = "#e6efd9"; x.beginPath(); x.arc(190, 69, 9, 0, 7); x.fill();
  x.fillStyle = "#0b3f3a"; for (let i = 0; i < 3; i++) { x.beginPath(); x.roundRect(140 + i * 35, 116, 30, 30, 5); x.fill(); }
  return { w, h, d: x.getImageData(0, 0, w, h).data };
}

function buildLaptop(n, rnd) {
  const P = new Float32Array(n * 3), C = new Uint8Array(n * 4);
  let k = 0;
  const put = (x, y, z, c, a = 1) => {
    if (k >= n) return;
    P[k * 3] = x; P[k * 3 + 1] = y; P[k * 3 + 2] = z;
    C.set([c[0] * 255, c[1] * 255, c[2] * 255, a * 255], k * 4); k++;
  };
  const T = 0.05, D = 0.68, Hs = 0.62, th = 0.2618;
  const u = [0, Math.cos(th), -Math.sin(th)], nm = [0, Math.sin(th), Math.cos(th)], hz = -D / 2;
  const scr = (x, s, off = 0) => [x + nm[0] * off, T + u[1] * s * Hs + nm[1] * off, hz + u[2] * s * Hs + nm[2] * off];
  const ui = paintScreen();
  const silver = () => { const v = 0.56 + rnd() * 0.18; return [v, v + 0.03, v + 0.02]; };
  const cnt = (f) => Math.round(n * f);

  for (let i = 0, m = cnt(0.4); i < m; i++) { // web en pantalla
    const x = -0.46 + rnd() * 0.92, s = 0.06 + rnd() * 0.88;
    const px = Math.min(ui.w - 1, ((x + 0.46) / 0.92 * ui.w) | 0), py = Math.min(ui.h - 1, ((1 - (s - 0.06) / 0.88) * ui.h) | 0);
    const o = (py * ui.w + px) * 4;
    const p = scr(x, s, 0.014);
    put(p[0], p[1], p[2], [ui.d[o] / 255, ui.d[o + 1] / 255, ui.d[o + 2] / 255]);
  }
  for (let i = 0, m = cnt(0.05); i < m; i++) { // marco lima de la pantalla
    const t = rnd() * 4, e = t | 0, f = t - e;
    const x = e === 0 ? -0.49 + f * 0.98 : e === 2 ? 0.49 - f * 0.98 : e === 1 ? 0.49 : -0.49;
    const s = e === 1 ? f : e === 3 ? 1 - f : e === 0 ? 0 : 1;
    const p = scr(x, s, 0.016);
    put(p[0], p[1], p[2], LIME);
  }
  for (let i = 0, m = cnt(0.03); i < m; i++) { // bisel oscuro
    const p = scr(-0.49 + rnd() * 0.98, rnd(), 0.01);
    put(p[0], p[1], p[2], [0.02, 0.09, 0.08]);
  }
  for (let i = 0, m = cnt(0.13); i < m; i++) { // teclas
    const c = (rnd() * 14) | 0, r = (rnd() * 5) | 0;
    const x = -0.46 + (c + 0.12 + rnd() * 0.76) * (0.92 / 14), z = -0.3 + (r + 0.12 + rnd() * 0.76) * (0.32 / 5);
    const v = 0.16 + rnd() * 0.12;
    put(x, T + 0.012, z, [v, v + 0.1, v + 0.09]);
  }
  for (let i = 0, m = cnt(0.12); i < m; i++) put(-0.5 + rnd(), T, -0.34 + rnd() * 0.68, silver()); // cubierta
  for (let i = 0, m = cnt(0.04); i < m; i++) { // panel táctil
    const edge = rnd() < 0.6, x = -0.16 + rnd() * 0.32, z = 0.1 + rnd() * 0.2;
    if (edge) { const t = rnd() * 4, e = t | 0, f = t - e; put(e < 2 ? -0.16 + f * 0.32 : e === 2 ? -0.16 : 0.16, T + 0.004, e < 2 ? (e ? 0.3 : 0.1) : 0.1 + f * 0.2, [0.45, 0.6, 0.58]); }
    else put(x, T + 0.003, z, [0.5, 0.56, 0.55], 0.6);
  }
  for (let i = 0, m = cnt(0.06); i < m; i++) { // frente y lados de la base
    const side = rnd();
    if (side < 0.5) put(-0.5 + rnd(), rnd() * T, D / 2, silver());
    else put(side < 0.75 ? -0.5 : 0.5, rnd() * T, -D / 2 + rnd() * D, silver());
  }
  for (let i = 0, m = cnt(0.04); i < m; i++) { // línea lima del borde de la base
    const t = rnd() * 3, e = t | 0, f = t - e;
    if (e === 0) put(-0.5 + f, T * 0.5, D / 2 + 0.004, LIME);
    else put(e === 1 ? -0.5 : 0.5, T * 0.5, D / 2 - f * D, LIME);
  }
  for (let i = 0, m = cnt(0.05); i < m; i++) { // reverso de la tapa
    const p = scr(-0.49 + rnd() * 0.98, rnd(), -0.014);
    put(p[0], p[1], p[2], silver());
  }
  for (let i = 0, m = cnt(0.07); i < m; i++) { // luz sobre la superficie
    const a = rnd() * 6.283, r = Math.sqrt(rnd());
    put(Math.cos(a) * r * 0.78, -0.012, Math.sin(a) * r * 0.5 + 0.04, LIME, 0.18 + (1 - r) * 0.35);
  }
  while (k < n) { // lo que falte, más pantalla
    const x = -0.46 + rnd() * 0.92, s = 0.06 + rnd() * 0.88, p = scr(x, s, 0.014);
    const px = Math.min(ui.w - 1, ((x + 0.46) / 0.92 * ui.w) | 0), py = Math.min(ui.h - 1, ((1 - (s - 0.06) / 0.88) * ui.h) | 0);
    const o = (py * ui.w + px) * 4;
    put(p[0], p[1], p[2], [ui.d[o] / 255, ui.d[o + 1] / 255, ui.d[o + 2] / 255]);
  }
  // centrar
  let mn = [1e9, 1e9, 1e9], mx = [-1e9, -1e9, -1e9];
  for (let i = 0; i < n; i++) for (let a = 0; a < 3; a++) { mn[a] = Math.min(mn[a], P[i * 3 + a]); mx[a] = Math.max(mx[a], P[i * 3 + a]); }
  for (let i = 0; i < n; i++) for (let a = 0; a < 3; a++) P[i * 3 + a] -= (mn[a] + mx[a]) / 2;
  return { P, C };
}

// ── D y E: formas dibujadas en un canvas 2D y muestreadas como partículas ──
function sampleCanvas(n, rnd, W, H, draw, depth) {
  const cv = document.createElement("canvas");
  cv.width = W; cv.height = H;
  const x = cv.getContext("2d", { willReadFrequently: true });
  draw(x, W, H);
  const d = x.getImageData(0, 0, W, H).data;
  const idx = [], wt = [];
  for (let k = 0; k < W * H; k++) {
    if (d[k * 4 + 3] < 140) continue;
    const lum = (0.3 * d[k * 4] + 0.59 * d[k * 4 + 1] + 0.11 * d[k * 4 + 2]) / 255;
    idx.push(k); wt.push(0.12 + lum * 1.1);
  }
  const P = new Float32Array(n * 3), C = new Uint8Array(n * 4);
  for (let k = 0; k < n; k++) {
    // muestreo por rechazo con el peso del píxel
    let tries = 0, m, w;
    do { const j = (rnd() * idx.length) | 0; m = idx[j]; w = wt[j]; tries++; } while (rnd() > w && tries < 8);
    const i = m % W, j = (m / W) | 0, o = m * 4;
    P[k * 3] = (i + rnd()) / W - 0.5;
    P[k * 3 + 1] = -((j + rnd()) / H - 0.5) * (H / W);
    P[k * 3 + 2] = (rnd() - 0.5) * depth;
    C.set([d[o], d[o + 1], d[o + 2], 235 + rnd() * 20], k * 4);
  }
  return { P, C };
}

// Iconos de diseño gráfico: Photoshop, Illustrator y una curva de pluma
function buildDesign(n, rnd) {
  return sampleCanvas(n, rnd, 520, 330, (x) => {
    const tile = (px, fill, line, txt) => {
      x.beginPath(); x.roundRect(px, 24, 214, 214, 40); x.fillStyle = fill; x.fill();
      x.lineWidth = 12; x.strokeStyle = line; x.stroke();
      x.fillStyle = line; x.font = "800 116px 'Bricolage Grotesque', 'Figtree', system-ui, sans-serif";
      x.textAlign = "center"; x.textBaseline = "middle"; x.fillText(txt, px + 107, 134);
    };
    tile(30, "#0a3a5e", "#31a8ff", "Ps");
    tile(276, "#5a2600", "#ff9a00", "Ai");
    x.lineWidth = 7; x.strokeStyle = "#c4eb3a"; x.lineCap = "round";
    x.beginPath(); x.moveTo(40, 292); x.bezierCurveTo(170, 214, 330, 340, 482, 270); x.stroke();
    x.lineWidth = 2.5; x.strokeStyle = "#9fdcc9";
    x.beginPath(); x.moveTo(40, 292); x.lineTo(110, 262); x.moveTo(482, 270); x.lineTo(420, 304); x.stroke();
    x.fillStyle = "#f3fbe9";
    [[40, 292], [482, 270]].forEach(([a, b]) => x.fillRect(a - 8, b - 8, 16, 16));
    [[110, 262], [420, 304]].forEach(([a, b]) => { x.beginPath(); x.arc(a, b, 7, 0, 7); x.fill(); });
  }, 0.05);
}

// Inteligencia artificial: destellos y un chat
function buildAI(n, rnd) {
  return sampleCanvas(n, rnd, 520, 330, (x) => {
    const star = (cx, cy, R, g1, g2) => {
      const g = x.createLinearGradient(cx - R, cy - R, cx + R, cy + R);
      g.addColorStop(0, g1); g.addColorStop(1, g2);
      x.fillStyle = g; x.beginPath();
      x.moveTo(cx, cy - R); x.quadraticCurveTo(cx, cy, cx + R, cy); x.quadraticCurveTo(cx, cy, cx, cy + R);
      x.quadraticCurveTo(cx, cy, cx - R, cy); x.quadraticCurveTo(cx, cy, cx, cy - R); x.fill();
    };
    star(165, 175, 150, "#c4eb3a", "#2fd3b9");
    star(335, 62, 46, "#e9f5df", "#7fe3cf");
    star(300, 280, 30, "#c4eb3a", "#7fe3cf");
    x.fillStyle = "#031a18"; x.font = "800 64px 'Bricolage Grotesque', 'Figtree', system-ui, sans-serif";
    x.textAlign = "center"; x.textBaseline = "middle"; x.fillText("IA", 165, 178);
    x.lineWidth = 9; x.strokeStyle = "#e9f5df"; x.lineJoin = "round";
    x.beginPath(); x.roundRect(318, 130, 186, 110, 28); x.stroke();
    x.beginPath(); x.moveTo(352, 240); x.lineTo(340, 282); x.lineTo(392, 240); x.stroke();
    x.fillStyle = "#c4eb3a";
    [366, 411, 456].forEach((a) => { x.beginPath(); x.arc(a, 186, 11, 0, 7); x.fill(); });
  }, 0.05);
}

// Empaqueta posición + color (mezclado con el fondo según su opacidad) en un vec4
const BGC = [3, 26, 24];
function pack4(P, C, n) {
  const o = new Float32Array(n * 4);
  for (let k = 0; k < n; k++) {
    const a = C[k * 4 + 3] / 255;
    const r = Math.round(BGC[0] + (C[k * 4] - BGC[0]) * a), g = Math.round(BGC[1] + (C[k * 4 + 1] - BGC[1]) * a), b = Math.round(BGC[2] + (C[k * 4 + 2] - BGC[2]) * a);
    o[k * 4] = P[k * 3]; o[k * 4 + 1] = P[k * 3 + 1]; o[k * 4 + 2] = P[k * 3 + 2];
    o[k * 4 + 3] = r * 65536 + g * 256 + b;
  }
  return o;
}

const perspective = (fov, asp, near, far) => {
  const f = 1 / Math.tan(fov / 2), nf = 1 / (near - far);
  return new Float32Array([f / asp, 0, 0, 0, 0, f, 0, 0, 0, 0, (far + near) * nf, -1, 0, 0, 2 * far * near * nf, 0]);
};

export async function createParticles(canvas, { count, calm }) {
  const gl = canvas.getContext("webgl", { alpha: false, antialias: false, powerPreference: "high-performance" });
  if (!gl) return null;
  const sh = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s)); return s; };
  const prog = gl.createProgram();
  gl.attachShader(prog, sh(gl.VERTEX_SHADER, VERT));
  gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FRAG));
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(prog));
  gl.useProgram(prog);

  const rnd = rng(7), n = count;
  const A = await buildAvatar(n, rnd), B = buildLaptop(n, rnd), D = buildDesign(n, rnd), E = buildAI(n, rnd);
  const S = new Float32Array(n * 4); for (let i = 0; i < S.length; i++) S[i] = rnd();

  const attr = (name, data, size, type = gl.FLOAT, norm = false) => {
    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf); gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, name);
    gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, size, type, norm, 0, 0);
  };
  attr("aA", pack4(A.P, A.C, n), 4); attr("aB", pack4(B.P, B.C, n), 4); attr("aD", pack4(D.P, D.C, n), 4); attr("aE", pack4(E.P, E.C, n), 4);
  attr("aS", S, 4);

  const U = {};
  ["uProj", "uCam", "uM", "uIntro", "uTime", "uSize", "uPR", "uAlpha", "uCalm", "uAScale", "uBScale", "uXScale", "uRotB", "uTiltB", "uMouseR", "uAOff", "uBOff", "uCScale", "uMouse"]
    .forEach((k) => (U[k] = gl.getUniformLocation(prog, k)));
  const FOV = (35 * Math.PI) / 180, CAM = 1 / Math.tan(FOV / 2);
  gl.disable(gl.DEPTH_TEST); gl.enable(gl.BLEND); gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
  gl.clearColor(3 / 255, 26 / 255, 24 / 255, 1);

  const st = { w: 1, h: 1, pr: 1, asp: 1 };
  const api = {
    asp: () => st.asp,
    resize() {
      st.pr = Math.min(devicePixelRatio || 1, 1.6);
      st.w = innerWidth; st.h = innerHeight; st.asp = st.w / st.h;
      canvas.width = Math.round(st.w * st.pr); canvas.height = Math.round(st.h * st.pr);
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniformMatrix4fv(U.uProj, false, perspective(FOV, st.asp, 0.1, 30));
      gl.uniform1f(U.uCam, CAM); gl.uniform1f(U.uPR, st.pr);
      gl.uniform1f(U.uCalm, calm ? 1 : 0);
      gl.uniform1f(U.uSize, st.w < 700 ? 2.6 : 2.2);
    },
    draw(v) {
      gl.clear(gl.COLOR_BUFFER_BIT);
      if (v.alpha <= 0.005) return;
      gl.uniform4f(U.uM, v.m[0], v.m[1], v.m[2], v.m[3]); gl.uniform1f(U.uXScale, v.xScale); gl.uniform1f(U.uIntro, v.intro);
      gl.uniform1f(U.uTime, v.time); gl.uniform1f(U.uAlpha, v.alpha);
      gl.uniform1f(U.uAScale, v.aScale); gl.uniform3f(U.uAOff, ...v.aOff);
      gl.uniform1f(U.uBScale, v.bScale); gl.uniform3f(U.uBOff, ...v.bOff);
      gl.uniform1f(U.uRotB, v.rotB); gl.uniform1f(U.uTiltB, v.tiltB);
      gl.uniform3f(U.uCScale, st.asp * 1.15, 1.15, 1);
      gl.uniform3f(U.uMouse, v.mouse[0], v.mouse[1], 0); gl.uniform1f(U.uMouseR, 0.32);
      gl.drawArrays(gl.POINTS, 0, n);
    },
  };
  api.resize();
  return api;
}
