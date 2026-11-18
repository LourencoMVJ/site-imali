import { useLayoutEffect, useRef } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Banknote, Droplets, HandCoins, QrCode, Send, Smartphone, Tv, Users, Wallet, Zap } from "lucide-react";
import { features } from "../data/content";
import { SectionHeader } from "./ui";

const ICONS = { Banknote, QrCode, HandCoins, Send, Smartphone, Tv, Zap, Droplets, Users, Wallet };

// A faixa abre já deslocada para a esquerda: o 1.º cartão fica visível por inteiro, com
// uma margem de 16px (scroll-pl-4), e os seguintes preenchem o ecrã até à direita.
// Tamanho e posição de cada ilustração dentro do cartão (a proporção da imagem decide o resto).
const ART_BOX = {
  "carteira-nota-1000.png": "-bottom-3 -right-5 h-[53%] w-[35%]",
  "telemovel-qr-code.png": "-bottom-4 right-3 h-[63%] w-[31%]",
  "aviao-papel-1000.png": "bottom-3 right-0 h-[47%] w-[50%]",
  "caixa-levantar.png": "bottom-2 right-3 h-[56%] w-[46%]",
  "recargas-cartoes.png": "bottom-1 right-2 h-[68%] w-[34%]",
  "nota-receber.png": "-bottom-2 -right-6 h-[50%] w-[55%]",
  "raio-credelec.png": "bottom-1 right-0 h-[58%] w-[28%]",
  "gota-agua.png": "bottom-2 right-3 h-[52%] w-[26%]",
  "tv-pacotes.png": "-bottom-3 -right-3 h-[52%] w-[34%]",
};

// Brilho suave dentro do próprio branco, nos cantos superior esquerdo e inferior direito (junto da ilustração).
const GLOW =
  "radial-gradient(ellipse 55% 65% at 0% 0%, rgba(120,194,15,0.14) 0%, rgba(120,194,15,0) 70%), radial-gradient(ellipse 70% 80% at 88% 100%, rgba(120,194,15,0.16) 0%, rgba(120,194,15,0) 70%), linear-gradient(180deg, #f6f7f2 0%, #e6eadf 100%)";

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
              className={`group relative min-h-[280px] shrink-0 snap-start overflow-hidden rounded-[28px] bg-white p-6 ring-1 ring-black/[0.04] transition-transform duration-300 hover:-translate-y-1 ${
                feature.art ? "w-[86%] sm:w-[56%] lg:w-[40%]" : "w-[78%] sm:w-[44%] lg:w-[30%]"
              }`}
              style={{ backgroundImage: GLOW }}
            >
              <div className={`relative z-10 flex h-full min-h-[232px] flex-col ${feature.art ? "max-w-[50%] pt-4" : ""}`}>
                <h3 className={`font-display text-2xl font-semibold leading-[1.1] tracking-tight text-ink ${feature.art ? "whitespace-nowrap" : ""}`}>
                  {feature.title}
                </h3>
                <p className={`text-[15px] font-medium leading-relaxed text-charcoal ${feature.art ? "mt-3" : "mt-2"}`}>{feature.text}</p>
                {feature.art && (
                  <a
                    href="#contas"
                    className={`mt-auto inline-flex items-center gap-2.5 pt-5 text-[11px] font-semibold uppercase tracking-wider text-ink`}
                  >
                    <span className={`grid size-7 place-items-center rounded-full bg-ink text-white`}>
                      <ArrowUpRight size={13} aria-hidden="true" />
                    </span>
                    Saber mais
                  </a>
                )}
              </div>
              {feature.art ? (
                <img
                  src={`/imali/${feature.art}`}
                  alt=""
                  aria-hidden="true"
                  className={`pointer-events-none absolute ${ART_BOX[feature.art]} object-contain object-right-bottom transition-transform duration-500 group-hover:scale-105`}
                />
              ) : (
                <Icon
                  aria-hidden="true"
                  strokeWidth={1.25}
                  className="pointer-events-none absolute -bottom-3 -right-3 size-28 text-charcoal opacity-[0.16] transition-transform duration-500 group-hover:scale-110"
                />
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
