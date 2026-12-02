import { gsap } from "gsap";
import { reduced } from "./util.js";

// Pantalla de carga con la marca: sube el contador mientras cargan fuentes e imágenes y luego se levanta.
export function initLoader(ready) {
  const el = document.getElementById("loader");
  if (!el) return;
  const n = document.getElementById("loader-n"), fill = document.getElementById("loader-fill");
  document.documentElement.classList.add("is-loading");
  const st = { v: 0 };
  const paint = () => { const v = Math.round(st.v); n.textContent = v; fill.style.transform = `scaleX(${st.v / 100})`; };
  const done = () => {
    document.documentElement.classList.remove("is-loading");
    el.remove();
    document.dispatchEvent(new Event("loader:done"));
  };
  if (reduced) { Promise.resolve(ready).finally(done); return; }
  const tw = gsap.to(st, { v: 90, duration: 1.6, ease: "power1.out", onUpdate: paint });
  Promise.all([ready, new Promise((r) => setTimeout(r, 900))]).catch(() => {}).then(() => {
    tw.kill();
    gsap.to(st, { v: 100, duration: 0.35, ease: "none", onUpdate: paint, onComplete: () =>
      gsap.to(el, { yPercent: -100, duration: 0.9, ease: "expo.inOut", delay: 0.15, onComplete: done }) });
  });
}
