let instance = null;

export function setLenis(lenis) {
  instance = lenis;
}

export function scrollToHash(hash) {
  const el = document.querySelector(hash);
  if (!el) return;
  if (instance) instance.scrollTo(el, { offset: -90 });
  else el.scrollIntoView({ behavior: "smooth" });
}
