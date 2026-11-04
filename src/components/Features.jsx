import { useLayoutEffect, useRef } from "react";
import { ArrowLeft, ArrowRight, Droplets, HandCoins, QrCode, Send, Smartphone, Tv, Users, Wallet, Zap } from "lucide-react";
import { features } from "../data/content";
import { SectionHeader } from "./ui";

const ICONS = { QrCode, HandCoins, Send, Smartphone, Tv, Zap, Droplets, Users, Wallet };

// A faixa abre já deslocada para a esquerda: o 1.º cartão fica visível por inteiro, com
// uma margem de 16px (scroll-pl-4), e os seguintes preenchem o ecrã até à direita.
const START_INDEX = 0;
const EDGE = 4;

// Posição de scroll em que cada cartão fica alinhado (respeita o scroll-padding da faixa).
function cardTargets(el) {
  const trackLeft = el.getBoundingClientRect().left;
  const inset = parseFloat(getComputedStyle(el).scrollPaddingLeft) || 0;
  return [...el.children].map((card) => card.getBoundingClientRect().left - trackLeft + el.scrollLeft - inset);
}

function startPosition(el) {
  const max = el.scrollWidth - el.clientWidth;
  return Math.min(cardTargets(el)[START_INDEX] ?? 0, max);
}

export default function Features() {
  const track = useRef(null);

  useLayoutEffect(() => {
    const el = track.current;
    if (el) el.scrollTo({ left: startPosition(el), behavior: "instant" });
  }, []);

  // Avança/recua um cartão de cada vez. No fim volta à posição inicial (e vice-versa).
  const step = (direction) => {
    const el = track.current;
    if (!el) return;

    const targets = cardTargets(el);
    const max = el.scrollWidth - el.clientWidth;

    let left;
    if (direction > 0) {
      const atEnd = el.scrollLeft >= max - EDGE;
      const nextTarget = targets.find((t) => t > el.scrollLeft + EDGE);
      left = atEnd || nextTarget === undefined ? startPosition(el) : Math.min(nextTarget, max);
    } else {
      const atStart = el.scrollLeft <= startPosition(el) + EDGE;
      const prevTarget = [...targets].reverse().find((t) => t < el.scrollLeft - EDGE);
      left = atStart || prevTarget === undefined ? max : Math.max(prevTarget, 0);
    }
    el.scrollTo({ left, behavior: "smooth" });
  };

  return (
    <section
      id="funcionalidades"
      className="mx-3 overflow-hidden rounded-[28px] bg-surface py-16 md:mx-6 md:rounded-[36px] md:py-24"
    >
      <div className="mx-auto flex max-w-[1180px] flex-wrap items-end justify-between gap-6 px-4 md:px-8">
        <SectionHeader
          center={false}
          title="Feito para o teu"
          highlight="dia-a-dia"
          text="Do pagamento na loja à conta da luz: tudo o que precisas, numa só app."
        />
        <div className="flex gap-2" data-reveal>
          <button
            type="button"
            onClick={() => step(-1)}
            aria-label="Anterior"
            className="grid size-12 place-items-center rounded-full bg-white ring-1 ring-line transition hover:bg-ink hover:text-white"
          >
            <ArrowLeft size={18} />
          </button>
          <button
            type="button"
            onClick={() => step(1)}
            aria-label="Seguinte"
            className="grid size-12 place-items-center rounded-full bg-white ring-1 ring-line transition hover:bg-ink hover:text-white"
          >
            <ArrowRight size={18} />
          </button>
        </div>
      </div>

      <ul
        ref={track}
        className="hide-scrollbar mt-10 flex snap-x snap-mandatory scroll-pl-4 gap-4 overflow-x-auto px-4 pb-4 md:px-[max(2rem,calc((100vw-1180px)/2+2rem))]"
        data-reveal
      >
        {features.map((feature) => {
          const Icon = ICONS[feature.icon];
          return (
            <li
              key={feature.title}
              className="group relative min-h-[280px] w-[78%] shrink-0 snap-start overflow-hidden rounded-[28px] bg-white p-6 transition-transform duration-300 hover:-translate-y-1 sm:w-[44%] lg:w-[30%]"
            >
              <span className="grid size-11 place-items-center text-brand-600 transition-colors group-hover:text-brand-500">
                <Icon size={32} strokeWidth={1.75} aria-hidden="true" />
              </span>
              <h3 className="mt-6 font-display text-2xl font-medium leading-tight tracking-tight text-ink">
                {feature.title}
              </h3>
              <p className="mt-2 text-[15px] leading-relaxed text-charcoal/80">{feature.text}</p>
              <Icon
                aria-hidden="true"
                strokeWidth={1.25}
                className="pointer-events-none absolute -bottom-3 -right-3 size-28 text-charcoal opacity-[0.16] transition-transform duration-500 group-hover:scale-110"
              />
            </li>
          );
        })}
      </ul>
    </section>
  );
}
