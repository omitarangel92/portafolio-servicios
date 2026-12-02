import { toolRows } from "./data/site.js";
import { asset } from "./util.js";

const FRAME = 112; // ancho de cada fotograma, igual que en styles.css

// Cinta fotográfica en bucle: cada grupo repite la fila hasta cubrir pantallas anchas,
// se dibuja dos veces y la cinta avanza exactamente un grupo.
export function initTools() {
  const group = (row, copy) => {
    const times = Math.ceil(2600 / (row.length * FRAME));
    const items = Array.from({ length: times }, (_, t) => row
      .map(([name, file]) => `<li${t ? ' class="dup" aria-hidden="true"' : ""}><img src="${asset(`img/tools/${file}`)}" alt="" width="34" height="34" draggable="false"><span>${name}</span></li>`)
      .join("")).join("");
    return `<ul class="mq-group"${copy ? ' aria-hidden="true"' : ""}>${items}</ul>`;
  };
  document.getElementById("marquees").innerHTML = toolRows.map((row, i) => {
    const frames = row.length * Math.ceil(2600 / (row.length * FRAME));
    return `<div class="mq${i % 2 ? " mq-rev" : ""}"><div class="mq-track" style="animation-duration:${frames * 2.4}s">${group(row)}${group(row, true)}</div></div>`;
  }).join("");
}
