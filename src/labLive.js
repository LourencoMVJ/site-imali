// Pré-visualização ao vivo dos laboratórios (mobile e business). Só existe em dev (ver main.jsx); não entra no build.
import { setMobileTextEntries } from "./mobileText";
import savedTexts from "./mobile-text.json";
import savedBusinessArt from "./data/businessArt.json";
import savedBusinessText from "./data/businessText.json";

const SAVED_MOBILE_CSS = 'style[data-vite-dev-id$="/src/mobile.css"]';
const SAVED_BUSINESS_CSS = 'style[data-vite-dev-id$="/src/business-mobile.css"]';

function liveStyleFor(channel) {
  const id = `lab-live-${channel}`;
  let el = document.getElementById(id);
  if (!el) {
    el = document.createElement("style");
    el.id = id;
    document.head.appendChild(el);
  }
  return el;
}

// O CSS de cada laboratório é o estado completo, por isso substitui o guardado (para as remoções também se verem).
function applyMobile(data) {
  const saved = document.querySelector(SAVED_MOBILE_CSS);
  const live = liveStyleFor("mobile");
  if (!data) {
    live.textContent = "";
    saved?.removeAttribute("media");
    setMobileTextEntries(savedTexts);
    return;
  }
  saved?.setAttribute("media", "not all");
  live.textContent = data.css;
  setMobileTextEntries(data.texts ?? []);
}

function setArtSources(sources) {
  for (const [id, src] of Object.entries(sources)) {
    document.querySelectorAll(`[data-art="${id}"]`).forEach((img) => {
      if (src) {
        if (img.getAttribute("src") !== src) img.setAttribute("src", src);
        img.setAttribute("data-on", "");
      } else {
        img.removeAttribute("data-on");
      }
    });
  }
}

function setBusinessTexts(texts) {
  document.querySelectorAll("[data-bt]").forEach((el) => {
    const [id, field] = el.dataset.bt.split(".");
    el.textContent = texts[id]?.[field] || el.dataset.btOrig || "";
  });
}

function applyBusiness(data) {
  const saved = document.querySelector(SAVED_BUSINESS_CSS);
  const live = liveStyleFor("business");
  if (!data) {
    live.textContent = "";
    saved?.removeAttribute("media");
    setArtSources(savedBusinessArt.sources);
    setBusinessTexts(savedBusinessText.texts);
    return;
  }
  saved?.setAttribute("media", "not all");
  live.textContent = data.css;
  setArtSources(data.sources ?? {});
  setBusinessTexts(data.texts ?? {});
}

const APPLY = { mobile: applyMobile, business: applyBusiness };
const apply = (channel, payload) => APPLY[channel]?.(payload);

if (import.meta.hot) {
  import.meta.hot.on("imali-live", ({ channel, payload }) => apply(channel, payload));
  fetch("/__live/state")
    .then((r) => r.json())
    .then((all) => Object.entries(all).forEach(([channel, payload]) => apply(channel, payload)))
    .catch(() => {});
}
