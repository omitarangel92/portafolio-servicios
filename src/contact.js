import { CONTACT, NEBU } from "./data/site.js";

// Esta frase permite reconocer en Nebu a los clientes que llegan desde el portafolio
const ORIGIN = "Vengo del portafolio de Omar.";

export function initContact() {
  const { phone, phoneLabel, email } = NEBU;
  document.getElementById("job-wa").href = `https://wa.me/${CONTACT.phone}?text=${encodeURIComponent("Hola Omar, vi tu portafolio y quiero hablarte de una oferta laboral.")}`;
  document.getElementById("job-mail").href = `mailto:${CONTACT.email}?subject=${encodeURIComponent("Oferta laboral")}`;
  document.getElementById("mail-text").textContent = email;
  const tel = document.getElementById("tel"); tel.href = `tel:+${phone}`; tel.querySelector("b").textContent = phoneLabel;
  document.getElementById("wa").href = `https://wa.me/${phone}?text=${encodeURIComponent(`Hola, NebuExperiencias. ${ORIGIN} Quiero cotizar un proyecto.`)}`;

  const hint = document.getElementById("mail-hint");
  document.getElementById("copy-mail").addEventListener("click", async () => {
    try { await navigator.clipboard.writeText(email); hint.textContent = "Correo copiado"; }
    catch { hint.textContent = "Selecciona y copia el correo"; }
    setTimeout(() => (hint.textContent = "Copiar correo"), 2200);
  });

  const form = document.getElementById("contact-form");

  // "Quiero algo así" en un proyecto: deja la referencia escrita en el formulario
  let auto = "";
  document.addEventListener("click", (e) => {
    const like = e.target.closest("[data-like]");
    const box = form.elements.msg;
    if (!like || (box.value && box.value !== auto)) return;
    box.value = auto = `Quiero algo parecido a: ${like.dataset.like}.`;
  });
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = form.elements.name.value.trim() || "un visitante";
    const svc = [...form.querySelectorAll('input[name="svc"]:checked')].map((c) => c.value).join(", ") || "tus servicios";
    const msg = form.elements.msg.value.trim();
    const text = `Hola, NebuExperiencias. Soy ${name}. ${ORIGIN} Me interesa: ${svc}.${msg ? "\n\n" + msg : ""}`;
    if (e.submitter?.value === "mail") location.href = `mailto:${email}?subject=${encodeURIComponent("Proyecto desde el portafolio: " + svc)}&body=${encodeURIComponent(text)}`;
    else {
      const a = Object.assign(document.createElement("a"), { href: `https://wa.me/${phone}?text=${encodeURIComponent(text)}`, target: "_blank", rel: "noopener" });
      document.body.append(a); a.click(); a.remove();
    }
  });
}
