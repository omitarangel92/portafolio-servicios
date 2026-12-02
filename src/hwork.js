import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { projects } from "./data/site.js";
import { asset, reduced } from "./util.js";

// Proyectos en una fila que se desplaza hacia un lado mientras bajas.
export function initWork() {
  const track = document.getElementById("htrack");
  track.innerHTML = projects.map((p, i) => {
    const host = p.url ? p.url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "") : "nebuexperiencias";
    const shot = p.image
      ? `<img src="${asset(p.image)}" alt="Captura del sitio ${p.title}" loading="lazy" draggable="false">`
      : `<div class="shot-empty" aria-hidden="true"><b>${p.title}</b></div>`;
    const cta = p.url
      ? `<a class="btn btn-solid" href="${p.url}" target="_blank" rel="noopener noreferrer">Visitar sitio<span class="sr"> de ${p.title} (se abre en otra pestaña)</span></a>`
      : `<a class="btn btn-solid" href="#contacto">Cuéntame tu idea</a>`;
    return `
    <article class="hcard" style="--accent:${p.accent === "#190a06" || p.accent === "#005c53" ? "#c4eb3a" : p.accent}">
      <div class="hcard-copy">
        <p class="hcard-n">${String(i + 1).padStart(2, "0")}</p>
        <p class="proj-kind">${p.kind}</p>
        <h3 class="proj-title">${p.title}</h3>
        <p class="hcard-text">${p.result}</p>
        <ul class="tags">${p.tools.map((t) => `<li>${t}</li>`).join("")}</ul>
        <div class="hcard-actions">${cta}${p.url ? `<a class="btn btn-line" href="#contacto" data-like="${p.title}">Quiero algo así</a>` : ""}</div>
      </div>
      <div class="hshot">
        <div class="bw${p.portrait ? " is-phone" : ""}">
          ${p.portrait ? "" : `<div class="bw-bar" aria-hidden="true"><i></i><i></i><i></i><span>${host}</span></div>`}
          <div class="bw-img">${shot}</div>
        </div>
      </div>
    </article>`;
  }).join("");
  document.getElementById("hw-t").textContent = String(projects.length).padStart(2, "0");

  const mm = gsap.matchMedia();
  mm.add("(min-width: 0px)", () => {
    if (reduced) { track.classList.add("is-static"); return; }
    const pin = document.querySelector(".hwork-pin"), n = document.getElementById("hw-n"), fill = document.getElementById("hw-fill");
    const dist = () => Math.max(0, track.scrollWidth - innerWidth);
    const k = () => (innerWidth < 860 ? 0.9 : 0.55); // en pantallas pequeñas hace falta más recorrido
    const tween = gsap.to(track, {
      x: () => -dist(), ease: "none",
      scrollTrigger: {
        trigger: pin, start: "top top", end: () => "+=" + dist() * k(), pin: true, scrub: 0.5, invalidateOnRefresh: true, anticipatePin: 1,
        onUpdate: (st) => { n.textContent = String(Math.min(projects.length, Math.round(st.progress * (projects.length - 1)) + 1)).padStart(2, "0"); fill.style.transform = `scaleX(${st.progress})`; },
      },
    });
    // parallax: la captura se mueve distinto a la tarjeta
    track.querySelectorAll(".bw-img img, .bw-img .shot-empty").forEach((el) => {
      gsap.fromTo(el, { xPercent: -7 }, { xPercent: 7, ease: "none", scrollTrigger: { trigger: el.closest(".hcard"), containerAnimation: tween, start: "left right", end: "right left", scrub: true } });
    });
    // entrada con parallax: al terminar la trayectoria, cada capa llega a distinta velocidad
    const enter = { trigger: "#proyectos", start: "top bottom", end: "top top", scrub: 0.8 };
    gsap.fromTo(".hwork-head", { y: 150, opacity: 0 }, { y: 0, opacity: 1, ease: "none", scrollTrigger: enter });
    const c0 = track.querySelector(".hcard");
    if (c0) {
      gsap.fromTo(c0, { y: 260, rotateX: 16, scale: 0.9, transformPerspective: 1100, transformOrigin: "50% 100%" }, { y: 0, rotateX: 0, scale: 1, ease: "none", scrollTrigger: enter });
      gsap.fromTo(c0.querySelector(".hcard-copy"), { y: 90 }, { y: 0, ease: "none", scrollTrigger: enter });
      gsap.fromTo(c0.querySelector(".hshot"), { y: -70 }, { y: 0, ease: "none", scrollTrigger: enter });
    }
    gsap.fromTo(".hwork-bar", { scaleX: 0, transformOrigin: "left" }, { scaleX: 1, ease: "none", scrollTrigger: enter });
    return () => { gsap.set(track, { clearProps: "transform" }); };
  });
}
