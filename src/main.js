import "@fontsource-variable/bricolage-grotesque/opsz.css";
import "@fontsource-variable/figtree";
import "@fontsource-variable/jetbrains-mono";
import "./styles.css";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { initHero } from "./hero.js";
import { initJourney } from "./journey.js";
import { initWork } from "./hwork.js";
import { initGlobe } from "./globe.js";
import { initContact } from "./contact.js";
import { initTools } from "./tools.js";
import { initLoader } from "./loader.js";
import { asset, reduced } from "./util.js";

gsap.registerPlugin(ScrollTrigger);
document.documentElement.style.setProperty("--logo", `url("${new URL(asset("img/logo.webp"), document.baseURI).href}")`);

let lenis = null;
if (!reduced) {
  lenis = new Lenis({ lerp: 0.1 });
  lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.add((t) => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
}
const scrollToY = (y) => (lenis ? lenis.scrollTo(y, { duration: 1.2 }) : window.scrollTo(0, y));

document.addEventListener("click", (e) => {
  const a = e.target.closest('a[href^="#"]');
  if (!a || a.getAttribute("href") === "#") return;
  const el = document.querySelector(a.getAttribute("href"));
  if (!el) return;
  e.preventDefault();
  scrollToY(el.getBoundingClientRect().top + scrollY);
});

// Botón para volver al inicio: aparece al bajar
const top = document.getElementById("to-top");
top.addEventListener("click", () => scrollToY(0));
let topOn = false;
const topCheck = () => {
  const on = scrollY > innerHeight * 1.2;
  if (on !== topOn) { topOn = on; top.hidden = false; requestAnimationFrame(() => top.classList.toggle("on", on)); }
};
addEventListener("scroll", topCheck, { passive: true });
topCheck();

const heroReady = initHero();
initLoader(Promise.all([heroReady, document.fonts.ready]));
initJourney();
initTools();
initWork();
initGlobe(lenis);
initContact();

document.fonts.ready.then(() => ScrollTrigger.refresh());
addEventListener("load", () => ScrollTrigger.refresh());
