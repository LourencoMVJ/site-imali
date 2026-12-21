import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { cardVariants } from "../data/content";
import { gsap, useGSAP } from "../lib/gsap";
import { SectionHeader } from "./ui";

const COUNT = cardVariants.length;
const AUTOPLAY_MS = 4500;
const AUTOPLAY_MS_MOBILE = 3000; // mobile: roda de 3 em 3 segundos
const MOVE_SECONDS = 0.9;
const MOVE_SECONDS_MOBILE = 0.55; // mobile: transição mais rápida
const MOBILE_QUERY = "(max-width: 767px)";
const SIDE_SHIFT = 54; // % da largura do cartão
const SIDE_TILT = 36; // graus
const SIDE_SCALE = 0.74;

// -1 = cartão à esquerda, 0 = ao centro, 1 = à direita (a rodar em círculo).
const offsetOf = (index, active) => ((index - active + 1 + COUNT * 2) % COUNT) - 1;

function poseFor(offset) {
  if (offset === 0) {
    return { xPercent: -50, yPercent: -50, rotationY: 0, scale: 1, opacity: 1, zIndex: 3, filter: "brightness(1)" };
  }
  return {
    yPercent: -50,
    xPercent: -50 + offset * SIDE_SHIFT,
    rotationY: -offset * SIDE_TILT,
    scale: SIDE_SCALE,
    opacity: 0.9,
    zIndex: 1,
    filter: "brightness(0.78)",
  };
}

// O círculo do cartão, medido nas imagens: dois anéis iguais (raio exterior 425,6 e abertura 195,9 num
// cartão de 1115 px), semitransparentes, deslocados 26,6 px na horizontal. Onde se sobrepõem a cor
// fica mais forte. Aqui na escala 0,5.
const RING_RADIUS = 213;
const HOLE_RADIUS = 98;
const RING_OFFSET = 13.3;
const RING_BOX = 470;

const circlePath = (cx, cy, r) => `M${cx - r} ${cy}a${r} ${r} 0 1 0 ${r * 2} 0a${r} ${r} 0 1 0 ${-r * 2} 0Z`;
const ringPath = (cx, cy) => circlePath(cx, cy, RING_RADIUS) + circlePath(cx, cy, HOLE_RADIUS);

function RingGlyph({ color, className, fillOpacity = 0.24 }) {
  return (
    <svg aria-hidden="true" viewBox={`0 0 ${RING_BOX} ${RING_BOX}`} className={className}>
      <g fillRule="evenodd" fillOpacity={fillOpacity} className="transition-[fill] duration-1000" style={{ fill: color }}>
        <path d={ringPath(RING_BOX / 2 - RING_OFFSET / 2, RING_BOX / 2)} />
        <path d={ringPath(RING_BOX / 2 + RING_OFFSET / 2, RING_BOX / 2)} />
      </g>
    </svg>
  );
}

const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export default function Cards() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const stage = useRef(null);
  const section = useRef(null);
  const swipeStart = useRef(null);
  const hasPlaced = useRef(false);

  const go = (index) => setActive((index + COUNT) % COUNT);

  // Posições dos cartões: a 1.ª vez coloca-os; depois anima cada um para o novo lugar.
  useGSAP(
    () => {
      const cards = gsap.utils.toArray("[data-card]", stage.current);
      const moveSeconds = window.matchMedia(MOBILE_QUERY).matches ? MOVE_SECONDS_MOBILE : MOVE_SECONDS;
      const duration = hasPlaced.current && !prefersReducedMotion() ? moveSeconds : 0;
      cards.forEach((card, index) => {
        const offset = offsetOf(index, active);
        const crossesBehind = Math.abs(offset - Number(card.dataset.offset ?? offset)) === 2;
        card.dataset.offset = offset;
        const { zIndex, ...pose } = poseFor(offset);
        gsap.set(card, { zIndex: crossesBehind ? 0 : zIndex });
        gsap.to(card, { ...pose, duration, ease: "power3.inOut", overwrite: "auto", onComplete: () => gsap.set(card, { zIndex }) });
      });
      hasPlaced.current = true;
    },
    { scope: stage, dependencies: [active] },
  );

  // Rotação automática, pausada com o rato/foco por cima e com prefers-reduced-motion.
  useEffect(() => {
    if (paused || prefersReducedMotion()) return undefined;
    const delay = window.matchMedia(MOBILE_QUERY).matches ? AUTOPLAY_MS_MOBILE : AUTOPLAY_MS;
    const timer = setTimeout(() => go(active + 1), delay);
    return () => clearTimeout(timer);
  }, [active, paused]);

  const onPointerDown = (event) => {
    swipeStart.current = event.clientX;
  };
  const onPointerUp = (event) => {
    if (swipeStart.current === null) return;
    const delta = event.clientX - swipeStart.current;
    swipeStart.current = null;
    if (Math.abs(delta) > 45) go(active + (delta < 0 ? 1 : -1));
  };

  const current = cardVariants[active];

  return (
    <section ref={section} id="cartoes" className="relative overflow-hidden px-4 py-16 md:px-8 md:py-24">
      {/* O fundo acompanha o cartão em exibição, de forma muito discreta. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.06] transition-colors duration-1000"
        style={{ backgroundColor: current.accent }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-1/2 size-[620px] -translate-y-1/2 rounded-full opacity-[0.16] blur-3xl transition-colors duration-1000"
        style={{ backgroundColor: current.accent }}
      />

      {/* O círculo do cartão em exibição (anel com abertura, duas camadas sobrepostas): o centro fica a
          10px da borda direita da secção (metade de 654px = 327px, menos 10px) e a 56% da altura. */}
      <svg
        aria-hidden="true"
        viewBox={`0 0 ${RING_BOX} ${RING_BOX}`}
        className="pointer-events-none absolute -right-[317px] top-[56%] hidden size-[654px] -translate-y-1/2 lg:block"
      >
        <g
          fillRule="evenodd"
          fillOpacity="0.24"
          className="transition-[fill] duration-1000"
          style={{ fill: current.circle }}
        >
          <path d={ringPath(RING_BOX / 2 - RING_OFFSET / 2, RING_BOX / 2)} />
          <path d={ringPath(RING_BOX / 2 + RING_OFFSET / 2, RING_BOX / 2)} />
        </g>
      </svg>

      <div
        className="relative mx-auto grid max-w-[1180px] items-center gap-8 lg:grid-cols-2 lg:gap-12"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocus={() => setPaused(true)}
        onBlur={() => setPaused(false)}
      >
        {/* Mobile: título, depois os cartões em animação e, no fim, a descrição de cada cartão (o wrapper usa
            display: contents para os filhos entrarem na grelha e poderem ser reordenados). */}
        <div className="contents lg:relative lg:block">
          <div className="order-1 lg:order-none">
            <SectionHeader
              center={false}
              title="Um cartão que"
              highlight="te entende"
              text="Com o cartão VISA iMali, acedes à tua conta digital em mais de 44 milhões de POS e ATM em todo o mundo, e controlas funções a partir da app."
            />
          </div>
          <ul className="order-3 grid gap-3 lg:order-none lg:mt-8" data-reveal-group>
            {cardVariants.map((variant, index) => {
              const isActive = index === active;
              return (
                // Mobile: só a descrição do cartão que está no ecrã; a partir de 768px mostram-se as três.
                <li key={variant.name} data-reveal className={isActive ? "" : "hidden md:block"}>
                  <button
                    type="button"
                    onClick={() => go(index)}
                    aria-pressed={isActive}
                    style={{ "--accent": variant.accent }}
                    className={`group relative flex w-full items-center gap-5 overflow-hidden rounded-[28px] px-6 py-5 text-left backdrop-blur-sm transition-all duration-500 ${
                      isActive
                        ? "bg-white shadow-[0_18px_40px_-22px_rgba(12,14,12,0.45)] ring-2 ring-[color:var(--accent)]"
                        : "bg-white/50 ring-1 ring-ink/5 hover:bg-white/80"
                    }`}
                  >
                    <RingGlyph
                      color={variant.circle}
                      className={`pointer-events-none absolute -bottom-16 -right-14 size-48 transition-opacity duration-500 ${
                        isActive ? "opacity-100" : "opacity-0 group-hover:opacity-60"
                      }`}
                    />
                    <span className="relative">
                      <span className="block font-display text-xl font-medium tracking-tight text-ink">{variant.name}</span>
                      <span className="mt-0.5 block text-sm leading-relaxed text-charcoal/75">{variant.text}</span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        <div data-reveal className="relative order-2 px-3 sm:px-6 lg:order-none">
          <div
            ref={stage}
            role="group"
            aria-roledescription="carrossel"
            aria-label="Cartões VISA iMali"
            onPointerDown={onPointerDown}
            onPointerUp={onPointerUp}
            onPointerCancel={() => (swipeStart.current = null)}
            className="relative mx-auto aspect-[16/10] w-full max-w-[560px] touch-pan-y select-none"
            style={{ perspective: 1100 }}
          >
            {cardVariants.map((variant, index) => (
              <button
                key={variant.name}
                type="button"
                data-card
                onClick={() => go(index)}
                aria-label={`Cartão ${variant.name}`}
                aria-current={index === active}
                className="absolute left-1/2 top-1/2 w-[62%] cursor-pointer will-change-transform"
              >
                <img
                  src={variant.image}
                  alt=""
                  width="960"
                  height="604"
                  draggable="false"
                  className="block h-auto w-full drop-shadow-[0_24px_28px_rgba(12,14,12,0.28)]"
                />
              </button>
            ))}
          </div>

          <div className="mt-4 flex items-center justify-center gap-5">
            <button
              type="button"
              onClick={() => go(active - 1)}
              aria-label="Cartão anterior"
              className="grid size-11 place-items-center rounded-full bg-white ring-1 ring-line transition hover:bg-ink hover:text-white"
            >
              <ArrowLeft size={18} aria-hidden="true" />
            </button>

            <div className="min-w-[9rem] text-center" aria-live="polite">
              <AnimatePresence mode="wait" initial={false}>
                <motion.p
                  key={current.name}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                  className="font-display text-3xl font-medium tracking-tight text-ink"
                >
                  {current.name}
                </motion.p>
              </AnimatePresence>
              <div className="mt-2 flex justify-center gap-1.5" aria-hidden="true">
                {cardVariants.map((variant, index) => (
                  <span
                    key={variant.name}
                    className={`h-1.5 rounded-full transition-all duration-500 ${index === active ? "w-6 bg-ink" : "w-1.5 bg-ink/20"}`}
                  />
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={() => go(active + 1)}
              aria-label="Cartão seguinte"
              className="grid size-11 place-items-center rounded-full bg-white ring-1 ring-line transition hover:bg-ink hover:text-white"
            >
              <ArrowRight size={18} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      <p className="relative mx-auto mt-10 max-w-[1180px] text-xs leading-relaxed text-ink/40 md:mt-14">
        <span className="font-semibold uppercase tracking-widest text-ink/50">Nota:</span> Os cartões VISA iMali
        estarão disponíveis brevemente.
        <br />
        Acompanha as nossas redes sociais e fica por dentro das novidades que estamos a preparar para ti.
      </p>
    </section>
  );
}
