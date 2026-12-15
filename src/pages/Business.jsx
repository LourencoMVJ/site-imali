import { ArrowUpRight, BadgeCheck, Code2, Image as ImageIcon } from "lucide-react";
import PageHero from "../components/PageHero";
import TiltCard from "../components/TiltCard";
import "../components/notch-card.css";
import { NOTCH } from "../lib/notchPath";
import { SectionHeader } from "../components/ui";
import { apiModes, businessAdvantages, businessModes, businessSteps, links, merchantDocs } from "../data/content";

const BTN =
  "btn-shine inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold transition-transform duration-200 hover:-translate-y-0.5";

// Cartões laterais do bento: 2 à esquerda e 2 à direita.
const [qrCode, carteiras, payByLink] = businessModes;
const [dinheiroImediato, ...highlightAdvantages] = businessAdvantages;
const sideCards = [
  { ...qrCode, image: "/imali/qr-code-3d.webp", position: "lg:col-start-1 lg:row-start-1" },
  { ...carteiras, position: "lg:col-start-1 lg:row-start-2" },
  { ...payByLink, position: "lg:col-start-3 lg:row-start-1" },
  { eyebrow: "Vantagem", title: dinheiroImediato, position: "lg:col-start-3 lg:row-start-2" },
];

export default function Business() {
  return (
    <>
      <PageHero
        eyebrow="iMali Business"
        title="Aceita pagamentos"
        highlight="com iMali"
        text="Na loja ou na tua plataforma online: o cliente paga com a conta iMali, de forma segura e instantânea."
      />

      {/* Formas de receber */}
      <section className="px-4 py-14 md:px-8 md:py-20">
        <div className="mx-auto max-w-[1080px]">
          <SectionHeader center={false} title="Como recebes" highlight="os pagamentos" />
          {/* Bento: cartão alto ao centro, dois cartões de cada lado (em ecrãs menores, o alto fica no topo) */}
          <ul className="mt-10 grid gap-4 md:grid-cols-2 lg:h-[clamp(420px,calc(100svh-340px),520px)] lg:grid-cols-[1fr_1.1fr_1fr] lg:grid-rows-[repeat(2,minmax(0,1fr))]">
            <li data-reveal className="[perspective:1100px] md:col-span-2 lg:col-span-1 lg:col-start-2 lg:row-span-2 lg:row-start-1">
              <TiltCard tone="dark" className="flex min-h-[460px] flex-col justify-end p-6 text-white md:p-8 lg:min-h-0">
                <div aria-hidden="true" className="pointer-events-none absolute -right-16 -top-16 -z-10 size-72 rounded-full bg-brand-500/30 blur-3xl" />
                {/* Imagem no espaço livre por cima do texto: nunca se sobrepõe a ele */}
                <div className="relative mb-4 min-h-[120px] flex-1">
                  <img
                    src="/imali/vantagens-crescimento.webp"
                    alt=""
                    aria-hidden="true"
                    loading="lazy"
                    width="720"
                    height="697"
                    className="pointer-events-none absolute inset-0 size-full scale-110 select-none object-contain opacity-[0.72]"
                  />
                </div>
                <h3 className="font-display text-3xl font-medium leading-tight tracking-tight">Vantagens para o teu negócio</h3>
                <ul className="mt-6 grid gap-3">
                  {highlightAdvantages.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-[15px] leading-snug text-white/90">
                      <BadgeCheck size={20} className="mt-px shrink-0 fill-brand-500/25 text-brand-400" aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
              </TiltCard>
            </li>

            {sideCards.map((card) => (
              <li key={card.title} data-reveal className={`[perspective:1100px] ${card.position}`}>
                <TiltCard tone="light" className={`flex min-h-[200px] flex-col p-6 md:p-8 lg:min-h-0 ${card.image ? "justify-start overflow-hidden" : "justify-end"}`}>
                  {card.image && (
                    <img
                      src={card.image}
                      alt=""
                      aria-hidden="true"
                      loading="lazy"
                      className="pointer-events-none absolute -bottom-5 -right-5 -z-10 size-40 select-none object-contain opacity-[0.72] blur-[1.5px] drop-shadow-[0_12px_16px_rgba(12,14,12,0.2)]"
                    />
                  )}
                  {card.eyebrow && <p className="text-xs font-semibold uppercase tracking-widest text-brand-700">{card.eyebrow}</p>}
                  <h3 className="mt-1 font-display text-2xl font-medium leading-tight tracking-tight text-ink">{card.title}</h3>
                  {card.text && <p className="mt-2 text-[15px] leading-relaxed text-charcoal/80">{card.text}</p>}
                </TiltCard>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Gestão do iMali Business: adesão passo a passo */}
      <section className="mx-3 rounded-[28px] depth-graphite px-4 py-16 text-white md:mx-6 md:rounded-[36px] md:px-8 md:py-24">
        <div className="mx-auto max-w-[1080px]">
          <SectionHeader center={false} tone="light" title="Como gere o teu" highlight="iMali Business" text="Da adesão à gestão diária, em cinco passos." />
          <ol className="mt-12 grid justify-items-center gap-6 sm:grid-cols-2 lg:grid-cols-5 lg:gap-4">
            {businessSteps.map((step, index) => (
              <li key={step.title} data-reveal className="notch-wrap w-full">
                <article className="notch-card" style={{ aspectRatio: NOTCH.aspect }} aria-labelledby={`passo-${index + 1}`}>
                  <svg className="notch-shape" viewBox={NOTCH.viewBox} aria-hidden="true">
                    <defs>
                      <linearGradient id="notch-fill" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0" stopColor="#4a4c4a" />
                        <stop offset="0.55" stopColor="#393a39" />
                        <stop offset="1" stopColor="#2c2d2c" />
                      </linearGradient>
                      <radialGradient id="notch-glow" cx="0" cy="0" r="0.9">
                        <stop offset="0" stopColor="#fff" stopOpacity="0.14" />
                        <stop offset="1" stopColor="#fff" stopOpacity="0" />
                      </radialGradient>
                      <linearGradient id="notch-edge" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0" stopColor="#fff" stopOpacity="0.3" />
                        <stop offset="0.5" stopColor="#fff" stopOpacity="0.05" />
                        <stop offset="1" stopColor="#000" stopOpacity="0.35" />
                      </linearGradient>
                    </defs>
                    <path d={NOTCH.path} fill="url(#notch-fill)" />
                    <path d={NOTCH.path} fill="url(#notch-glow)" />
                    <path d={NOTCH.path} fill="none" stroke="url(#notch-edge)" strokeWidth="1.5" />
                  </svg>
                  <div className="notch-content">
                    <h3 id={`passo-${index + 1}`} className="notch-title">
                      {step.title}
                    </h3>
                    <p className="notch-text">{step.text}</p>
                  </div>
                  <div className="notch-badge" style={NOTCH.badge} role="img" aria-label={`Passo ${index + 1}`}>
                    <span aria-hidden="true">{index + 1}</span>
                  </div>
                </article>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Adesão à conta Business */}
      <section className="px-4 py-16 md:px-8 md:py-24">
        <div className="mx-auto max-w-[1080px]">
          <div data-reveal>
            <SectionHeader center={false} title="Adesão" highlight="à conta Business" />
          </div>

          <div className="mt-10 grid gap-8 lg:grid-cols-2 lg:items-stretch lg:gap-12">
            {/* Espaço reservado para uma imagem */}
            <div
              data-reveal
              className="flex min-h-[280px] items-center justify-center rounded-[28px] bg-surface text-charcoal/40 ring-1 ring-inset ring-ink/5 lg:min-h-[360px]"
              role="img"
              aria-label="Espaço reservado para uma imagem"
            >
              <ImageIcon size={48} strokeWidth={1.25} aria-hidden="true" />
            </div>

            <div className="flex flex-col justify-center gap-5">
              <p data-reveal className="text-[15px] leading-relaxed text-charcoal/80">
                Submeta estes documentos para te tornares Business.
              </p>
              <ul data-reveal className="grid gap-3">
                {merchantDocs.map((doc) => (
                  <li key={doc} className="flex items-center gap-3 rounded-3xl bg-surface px-5 py-4 text-[15px] font-medium text-ink">
                    <BadgeCheck size={20} className="shrink-0 fill-brand-500/20 text-brand-600" aria-hidden="true" />
                    {doc}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* API: aqui só apresentamos; a documentação vive no iMali Way */}
      <section className="mx-3 mb-3 rounded-[28px] bg-surface px-4 py-16 md:mx-6 md:mb-6 md:rounded-[36px] md:px-8 md:py-24">
        <div className="mx-auto max-w-[1080px]">
          <div data-reveal className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeader center={false} title="API de" highlight="pagamentos" text="Integra o QR code iMali na tua plataforma. Tens três formas de o fazer:" />
            <span className="grid size-14 place-items-center rounded-2xl bg-white text-brand-600">
              <Code2 size={28} aria-hidden="true" />
            </span>
          </div>
          <ol className="mt-10 grid gap-4 md:grid-cols-3">
            {apiModes.map((mode, index) => (
              <li key={mode} data-reveal className="rounded-[24px] bg-white p-6">
                <span className="font-display text-3xl font-medium text-brand-600">{index + 1}</span>
                <p className="mt-3 text-[15px] leading-relaxed text-charcoal">{mode}</p>
              </li>
            ))}
          </ol>
          <div data-reveal className="mt-10 flex flex-wrap items-center gap-4">
            <a href={links.imaliWay} target="_blank" rel="noopener noreferrer" className={`${BTN} bg-ink text-white`}>
              Ver a documentação no iMali Way <ArrowUpRight size={16} aria-hidden="true" />
            </a>
            <p className="max-w-md text-sm text-charcoal/70">
              Documentação, ambiente de testes (sandbox) e pedido de acesso estão no iMali Way.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
