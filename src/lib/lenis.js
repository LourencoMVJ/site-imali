let instance = null;

export function setLenis(lenis) {
  instance = lenis;
}

export function scrollToHash(hash) {
  const el = document.querySelector(hash);
  if (!el) return false;
  if (instance) {
    instance.resize(); // a página mudou de altura (navegação): recalcula o limite antes de deslizar
    instance.scrollTo(el, { offset: -90 });
  }
  else el.scrollIntoView({ behavior: "smooth" });
  return true;
}

export function scrollToTop(immediate = false) {
  if (instance) instance.scrollTo(0, { immediate });
  else window.scrollTo({ top: 0, behavior: immediate ? "instant" : "smooth" });
}
