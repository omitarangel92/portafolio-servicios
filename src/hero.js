// Hero: el avatar de partículas → iconos de diseño → portátil → IA → polvo, al bajar por la trayectoria.
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { createParticles } from "./particles.js";
import { reduced } from "./util.js";

const clamp = (v) => Math.min(1, Math.max(0, v));
const $ = (s) => document.querySelector(s);
const isDesktop = () => innerWidth >= 860 && innerWidth / innerHeight >= 0.9;

export async function initHero() {
  const root = document.documentElement;
  const canvas = $("#particles");
  const count = !isDesktop() ? 16000 : navigator.hardwareConcurrency <= 4 ? 28000 : 40000;
  let P = null;
  try { P = await createParticles(canvas, { count, calm: reduced }); } catch (e) { console.warn("WebGL:", e); }
  if (!P) { root.classList.add("no-gl"); return; }
  root.classList.add("has-gl");
  addEventListener("resize", () => P.resize());

  // El cursor empuja las partículas
  const mouse = [9, 9], mt = [9, 9];
  if (matchMedia("(hover: hover) and (pointer: fine)").matches && !reduced) {
    addEventListener("pointermove", (e) => {
      const asp = innerWidth / innerHeight;
      mt[0] = (e.clientX / innerWidth * 2 - 1) * asp; mt[1] = -(e.clientY / innerHeight * 2 - 1);
    }, { passive: true });
    document.addEventListener("pointerleave", () => { mt[0] = mt[1] = 9; });
  }

  // Entrada del hero (espera a que termine la pantalla de carga)
  const intro = { v: reduced || scrollY > 80 ? 1 : 0 };
  const whenLoaded = (fn) => (root.classList.contains("is-loading") ? document.addEventListener("loader:done", fn, { once: true }) : fn());
  if (!reduced) gsap.set(".hero-copy > *", { opacity: 0 });
  whenLoaded(() => {
    if (!intro.v) gsap.to(intro, { v: 1, duration: 2.6, ease: "power2.out", delay: 0.1 });
    if (!reduced) gsap.fromTo(".hero-copy > *", { y: 34, opacity: 0 }, { y: 0, opacity: 1, duration: 1.1, stagger: 0.1, ease: "expo.out", delay: 0.25 });
  });

  // Parallax del texto: sube más despacio que la página
  if (!reduced) {
    gsap.to(".hero-copy", { yPercent: -14, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });
    gsap.to(".hero .hint", { opacity: 0, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "40% top", scrub: true } });
  }

  const layout = () => {
    const asp = innerWidth / innerHeight;
    if (isDesktop()) return { aScale: 1.55, aOff: [asp * 0.43, -0.22, 0], bScale: Math.min(1.45, asp * 0.85), bOff: [asp * 0.42, 0.03, 0] };
    return { aScale: Math.min(1.2, asp * 1.9), aOff: [0, -0.46, 0], bScale: Math.min(1.2, asp * 1.75), bOff: [0, 0.36, 0] };
  };

  const journey = document.getElementById("trayectoria");
  gsap.ticker.add((time) => {
    const y = scrollY, vh = innerHeight, lay = layout();
    const r = journey.getBoundingClientRect(), jTop = r.top + y;
    const q = clamp((y - (jTop - 0.3 * vh)) / Math.max(1, r.height - 0.6 * vh)); // avance por la trayectoria
    const m1 = clamp(y / (0.9 * vh));            // avatar → iconos de diseño
    const m2 = clamp((q - 0.1) / 0.2);          // iconos → portátil
    const m3 = clamp((q - 0.46) / 0.2);         // portátil → inteligencia artificial
    const m4 = clamp((q - 0.9) / 0.1);          // IA → polvo (llegan los proyectos)
    const alpha = 1 - (isDesktop() ? 0.5 : 0.7) * clamp((y - 0.9 * vh) / (0.8 * vh));
    mouse[0] += (mt[0] - mouse[0]) * 0.18; mouse[1] += (mt[1] - mouse[1]) * 0.18;
    P.draw({ m: [m1, m2, m3, m4], alpha, intro: intro.v, time, mouse, ...lay, xScale: lay.bScale * 1.05, rotB: -0.7 + m2 * 0.5 + m3 * 0.4, tiltB: 0.24 });
  });
}
