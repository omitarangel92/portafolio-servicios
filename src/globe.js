import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { works } from "./data/site.js";
import { asset, reduced } from "./util.js";

// Globo 3D: las piezas de diseño gráfico sobre una esfera que gira sola, con el scroll y al arrastrar.
export function initGlobe(lenis) {
  const globe = document.getElementById("globe");
  const ALL = [...works, ...works], N = ALL.length, GOLD = Math.PI * (1 + Math.sqrt(5));
  let R = 300;
  const tiles = ALL.map((w, i) => {
    const b = document.createElement("button");
    b.type = "button"; b.className = "gtile"; b.dataset.n = w.n;
    b.setAttribute("aria-label", `Ampliar: ${w.title}`);
    b.innerHTML = `<img src="${asset(`img/work/${w.n}-s.webp`)}" alt="${w.title}" loading="lazy" draggable="false">`;
    const lat = (Math.asin(1 - 2 * (i + 0.5) / N) * 180) / Math.PI, lon = (((GOLD * i) % (2 * Math.PI)) * 180) / Math.PI;
    b._lat = lat; b._lon = lon;
    globe.appendChild(b);
    return b;
  });
  const size = () => {
    R = Math.max(150, Math.min(innerWidth * (innerWidth < 700 ? 0.42 : 0.27), innerHeight * 0.4, 400));
    const tw = R * 0.4;
    globe.style.setProperty("--tw", `${tw}px`); globe.style.setProperty("--th", `${tw * 1.25}px`);
    tiles.forEach((t) => { t.style.transform = `rotateY(${t._lon}deg) rotateX(${t._lat}deg) translateZ(${R}px)`; });
    globe.parentElement.style.setProperty("--R", `${R}px`);
  };
  size(); addEventListener("resize", size);

  const st = { ry: 20, rx: -14, vy: 0, vx: 0, drag: false, lx: 0, ly: 0, moved: 0, scroll: 0 };
  const wrap = globe.parentElement;
  ScrollTrigger.create({ trigger: ".globe-sec", start: "top bottom", end: "bottom top", onUpdate: (s) => { st.scroll = s.progress * 260; } });
  // El puntero solo se captura cuando ya hay arrastre: si se captura al presionar,
  // en escritorio el clic llega al contenedor y no a la pieza, y el visor no abre.
  wrap.addEventListener("pointerdown", (e) => { if (e.button !== 0) return; st.drag = true; st.moved = 0; st.lx = e.clientX; st.ly = e.clientY; });
  wrap.addEventListener("pointermove", (e) => {
    if (!st.drag) return;
    const dx = e.clientX - st.lx, dy = e.clientY - st.ly; st.lx = e.clientX; st.ly = e.clientY; st.moved += Math.abs(dx) + Math.abs(dy);
    if (st.moved > 8 && !wrap.hasPointerCapture(e.pointerId)) { wrap.setPointerCapture(e.pointerId); wrap.classList.add("grab"); }
    st.ry += dx * 0.35; st.rx = Math.max(-45, Math.min(45, st.rx - dy * 0.25)); st.vy = dx * 0.35;
  });
  const end = () => { st.drag = false; wrap.classList.remove("grab"); };
  addEventListener("pointerup", end); addEventListener("pointercancel", end);

  gsap.ticker.add(() => {
    if (!st.drag) { st.vy *= 0.94; st.ry += st.vy + (reduced ? 0 : 0.12); }
    globe.style.transform = `rotateX(${st.rx}deg) rotateY(${st.ry + st.scroll}deg)`;
  });

  // Visor
  const dlg = document.getElementById("viewer"), img = document.getElementById("viewer-img"), cap = document.getElementById("viewer-cap");
  let idx = 0, opener = null;
  const show = (i) => {
    idx = (i + works.length) % works.length; const w = works[idx];
    img.src = asset(`img/work/${w.n}.webp`); img.alt = w.title; cap.textContent = `${w.title}  (${idx + 1} de ${works.length})`;
  };
  globe.addEventListener("click", async (e) => {
    const el = e.target.closest(".gtile"); if (!el || (e.detail && st.moved > 8)) return; // detail 0 = teclado
    opener = el; show(works.findIndex((w) => w.n === +el.dataset.n));
    const from = el.getBoundingClientRect();
    dlg.showModal(); lenis?.stop();
    if (reduced) return;
    await img.decode().catch(() => {});
    const to = img.getBoundingClientRect();
    gsap.from(img, { x: from.left + from.width / 2 - (to.left + to.width / 2), y: from.top + from.height / 2 - (to.top + to.height / 2), scale: from.width / to.width, duration: 0.6, ease: "expo.out", clearProps: "transform" });
  });
  const step = (d) => { show(idx + d); if (!reduced) gsap.fromTo(img, { x: d * 80, opacity: 0 }, { x: 0, opacity: 1, duration: 0.4, ease: "power3.out", clearProps: "transform" }); };
  dlg.querySelector(".v-prev").onclick = () => step(-1);
  dlg.querySelector(".v-next").onclick = () => step(1);
  dlg.querySelector(".v-close").onclick = () => dlg.close();
  dlg.addEventListener("click", (e) => { if (e.target === dlg || e.target.tagName === "FIGURE") dlg.close(); });
  dlg.addEventListener("keydown", (e) => { if (e.key === "ArrowRight") step(1); if (e.key === "ArrowLeft") step(-1); });
  dlg.addEventListener("close", () => { lenis?.start(); opener?.focus({ preventScroll: true }); });
}
