import { CONTACT, CV_FILE } from "./data/site.js";
import { asset } from "./util.js";

export function initContact() {
  const { phone, phoneLabel, email } = CONTACT;
  document.getElementById("mail-text").textContent = email;
  const tel = document.getElementById("tel"); tel.href = `tel:+${phone}`; tel.querySelector("b").textContent = phoneLabel;
  document.getElementById("wa").href = `https://wa.me/${phone}?text=${encodeURIComponent("¡Hola Omar! Vi tu portafolio y quiero saber más de tus servicios.")}`;

  const hint = document.getElementById("mail-hint");
  document.getElementById("copy-mail").addEventListener("click", async () => {
    try { await navigator.clipboard.writeText(email); hint.textContent = "Correo copiado"; }
    catch { hint.textContent = "Selecciona y copia el correo"; }
    setTimeout(() => (hint.textContent = "Copiar correo"), 2200);
  });

  const form = document.getElementById("contact-form");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = form.elements.name.value.trim() || "un visitante";
    const svc = [...form.querySelectorAll('input[name="svc"]:checked')].map((c) => c.value).join(", ") || "tus servicios";
    const msg = form.elements.msg.value.trim();
    const text = `¡Hola Omar! Soy ${name}. Me interesa: ${svc}.${msg ? "\n\n" + msg : ""}`;
    if (e.submitter?.value === "mail") location.href = `mailto:${email}?subject=${encodeURIComponent("Proyecto: " + svc)}&body=${encodeURIComponent(text)}`;
    else {
      const a = Object.assign(document.createElement("a"), { href: `https://wa.me/${phone}?text=${encodeURIComponent(text)}`, target: "_blank", rel: "noopener" });
      document.body.append(a); a.click(); a.remove();
    }
  });

  // El botón de la hoja de vida solo aparece si el PDF está publicado
  fetch(asset(CV_FILE), { method: "HEAD" }).then((r) => {
    if (!r.ok || !(r.headers.get("content-type") || "").includes("pdf")) return;
    const cv = document.getElementById("cv");
    cv.href = asset(CV_FILE); cv.download = "CV-OmarAngelLoaiza.pdf"; cv.hidden = false;
  }).catch(() => {});
}
