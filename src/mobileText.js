// Textos alternativos só para mobile (<768px), geridos pelo laboratório mobile.
// Altera apenas o valor do nó de texto (nunca a estrutura), por isso é seguro com o React.
// Em ecrãs maiores repõe o texto original: o desktop fica exactamente como estava.
import savedEntries from "./mobile-text.json";

const mobileQuery = window.matchMedia("(max-width: 767px)");

let entries = savedEntries;
let previous = [];

function applyEntries() {
  const isMobile = mobileQuery.matches;
  // Entradas retiradas entretanto (ao vivo) voltam ao texto original.
  const removed = previous.filter((p) => !entries.some((e) => e.sel === p.sel && e.idx === p.idx));
  const work = [...removed.map((r) => ({ ...r, text: r.orig })), ...entries];
  for (const { sel, idx, orig, text } of work) {
    const el = document.querySelector(sel);
    const node = el && [...el.childNodes].filter((n) => n.nodeType === 3)[idx];
    if (!node) continue;
    const [, lead, , trail] = node.nodeValue.match(/^(\s*)([\s\S]*?)(\s*)$/);
    const next = lead + (isMobile ? text : orig) + trail;
    if (node.nodeValue !== next) node.nodeValue = next;
  }
  previous = entries;
}

// Usado só em dev pela ponte ao vivo (src/labLive.js).
export function setMobileTextEntries(list) {
  entries = list;
  applyEntries();
}

mobileQuery.addEventListener("change", applyEntries);
// Só childList: alterar o valor de um nó de texto não volta a disparar o observador.
new MutationObserver(applyEntries).observe(document.getElementById("root"), { childList: true, subtree: true });
applyEntries();
