import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { career } from "./data/site.js";
import { reduced } from "./util.js";

// Línea de tiempo vertical: una línea al centro que se dibuja al bajar.
// Ordenados por año y alternando un lado y otro (izquierda, derecha, izquierda...).
export function initJourney() {
  const list = document.getElementById("tline-list");
  const items = [
    ...career.work.map((r) => ({ ...r, type: "work", kind: "Experiencia" })),
    ...career.study.map((r) => ({ ...r, type: "study", kind: "Estudios" })),
  ].sort((a, b) => a.from - b.from);
  list.innerHTML = items.map((r, i) => `
    <li class="tl-item ${i % 2 ? "side-r" : "side-l"} t-${r.type}" style="--s:${[0.7, 1.15, 0.9, 1.3][i % 4]}">
      <span class="tl-dot" aria-hidden="true"></span><span class="tl-tick" aria-hidden="true"></span>
      <div class="tl-card">
        <p class="tl-kind">${r.kind}</p>
        <h3 class="tl-date">${r.date}</h3>
        <h4>${r.title}</h4>
        <p class="tl-place">${r.place}</p>
        ${r.points ? `<ul class="tl-points">${r.points.map((p) => `<li>${p}</li>`).join("")}</ul>` : ""}
      </div>
    </li>`).join("");
  if (reduced) { list.querySelectorAll(".tl-dot").forEach((d) => d.classList.add("on")); document.querySelector(".tline-fill").style.transform = "scaleY(1)"; return; }

  const wrap = document.getElementById("tline");
  gsap.fromTo(".tline-fill", { scaleY: 0 }, { scaleY: 1, ease: "none", scrollTrigger: { trigger: wrap, start: "top 62%", end: "bottom 60%", scrub: 0.4 } });
  gsap.to(".journey-range", { yPercent: -60, ease: "none", scrollTrigger: { trigger: ".journey", start: "top bottom", end: "bottom top", scrub: true } });

  list.querySelectorAll(".tl-item").forEach((li) => {
    const card = li.querySelector(".tl-card"), s = +li.style.getPropertyValue("--s");
    const side = matchMedia("(max-width: 859px), (max-aspect-ratio: 9/10)").matches ? 0.5 : li.classList.contains("side-l") ? -1 : 1;
    ScrollTrigger.create({ trigger: li, start: "top 62%", onEnter: () => li.classList.add("on"), onLeaveBack: () => li.classList.remove("on") });
    gsap.fromTo(card, { opacity: 0, x: side * 50 }, { opacity: 1, x: 0, duration: 0.9, ease: "expo.out", scrollTrigger: { trigger: li, start: "top 82%", toggleActions: "play none none reverse" } });
    // parallax: cada tarjeta se mueve a distinta velocidad
    gsap.fromTo(li, { y: 44 * s }, { y: -44 * s, ease: "none", scrollTrigger: { trigger: li, start: "top bottom", end: "bottom top", scrub: true } });
  });
}
