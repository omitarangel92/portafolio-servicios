import "@fontsource-variable/bricolage-grotesque/opsz.css";
import "@fontsource-variable/figtree";
import "@fontsource-variable/jetbrains-mono";
import "./styles.css";
import { career, CONTACT, cvSkills } from "./data/site.js";
import { asset } from "./util.js";

document.documentElement.dataset.theme = "dark";
document.documentElement.style.setProperty("--logo", `url("${new URL(asset("img/logo.webp"), document.baseURI).href}")`);

const row = (it) => `<li><span>${it.date}</span><div><h3>${it.title}</h3><p>${it.place}</p>${it.points ? `<ul>${it.points.map((p) => `<li>${p}</li>`).join("")}</ul>` : ""}</div></li>`;
document.getElementById("cv-work").innerHTML = career.work.map(row).join("");
document.getElementById("cv-study").innerHTML = career.study.map(row).join("");
document.getElementById("cv-tools").innerHTML = cvSkills.map((t) => `<li>${t}</li>`).join("");
document.getElementById("cv-contact").innerHTML = [
  `<li>Manizales y Bogotá, Colombia</li>`,
  `<li><a href="tel:+${CONTACT.phone}">${CONTACT.phoneLabel}</a></li>`,
  `<li><a href="mailto:${CONTACT.email}">${CONTACT.email}</a></li>`,
  `<li><a href="https://github.com/omitarangel92" target="_blank" rel="noopener">GitHub</a></li>`,
  `<li><a href="https://www.linkedin.com/in/omar-angel-loaiza-139517144/" target="_blank" rel="noopener">LinkedIn</a></li>`,
].join("");
