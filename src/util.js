export const asset = (p) => globalThis.__ASSETS?.[p] ?? import.meta.env.BASE_URL + p;
export const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
export const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

export const loadImage = (src) =>
  new Promise((ok, ko) => {
    const i = new Image();
    i.onload = () => ok(i);
    i.onerror = ko;
    i.src = src;
  });

// Convierte una imagen en un boceto a lápiz (detección de bordes)
export function drawSketch(canvas, img, size = 900) {
  const w = (canvas.width = size), h = (canvas.height = Math.round(size * img.height / img.width));
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  ctx.drawImage(img, 0, 0, w, h);
  const src = ctx.getImageData(0, 0, w, h), out = ctx.createImageData(w, h);
  const lum = new Float32Array(w * h);
  for (let i = 0; i < lum.length; i++) lum[i] = src.data[i * 4] * 0.3 + src.data[i * 4 + 1] * 0.59 + src.data[i * 4 + 2] * 0.11;
  for (let y = 0; y < h; y++)
    for (let x = 0; x < w; x++) {
      const i = y * w + x;
      const gx = x && x < w - 1 ? lum[i + 1] - lum[i - 1] : 0;
      const gy = y && y < h - 1 ? lum[i + w] - lum[i - w] : 0;
      const e = Math.min(1, Math.max(0, (Math.hypot(gx, gy) - 10) / 60));
      const grid = x % 60 === 0 || y % 60 === 0 ? 14 : 0;
      out.data.set([244 - e * 200 - grid, 246 - e * 196 - grid, 240 - e * 188 - grid, 255], i * 4);
    }
  ctx.putImageData(out, 0, 0);
}
