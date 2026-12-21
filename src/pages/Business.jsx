import { ArrowUpRight, BadgeCheck, Code2, FlaskConical, Image as ImageIcon, Clock, Layers, Link2, Users } from "lucide-react";
import PageHero from "../components/PageHero";
import TiltCard from "../components/TiltCard";
import { SectionHeader } from "../components/ui";
import "../business-desktop.css";
import businessArt from "../data/businessArt.json";
import businessText from "../data/businessText.json";
import { apiPoints, businessAdvantages, businessModes, links, merchantDocs } from "../data/content";

// Arte só do mobile (<768px): a origem de cada imagem vem de src/data/businessArt.json e a posição/tamanho
// de src/business-mobile.css; ambos são geridos pelo laboratório do Business (npm run playground:business).
// Texto do cartão: no mobile pode ser substituído por businessText.json (editado no laboratório); o desktop mantém o original.
function BText({ id, field, original }) {
  const mobile = businessText.texts[id]?.[field] || original || "";
  return (
    <>
      <span data-bt={`${id}.${field}`} data-bt-orig={original || ""} className="block md:hidden">
        {mobile}
      </span>
      <span className="hidden md:block">{original}</span>
    </>
  );
}
const TRANSPARENT = "data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==";
function MobileArt({ id }) {
  const src = businessArt.sources[id];
  return (
    <img
      data-art={id}
      data-on={src ? "" : undefined}
      src={src || TRANSPARENT}
      alt=""
      aria-hidden="true"
      loading="lazy"
      draggable="false"
      className="business-art"
    />
  );
}

const BTN =
  "btn-shine inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold transition-transform duration-200 hover:-translate-y-0.5";

// Cartões laterais do bento: 2 à esquerda e 2 à direita.
const [qrCode, carteiras, payByLink] = businessModes;
const [dinheiroImediato, ...highlightAdvantages] = businessAdvantages;
// Lista do cartão alto: "Dinheiro imediatamente disponível" aparece em 2.º lugar.
const tallAdvantages = [...highlightAdvantages];
tallAdvantages.splice(1, 0, dinheiroImediato);
// Secção "Como gere o teu iMali Business" (portais de gestão): oculta até haver imagens.
const SHOW_PORTALS = false;
// Portais de gestão do iMali Business (imagens a colocar; textos provisórios).
const portals = [
  { title: "Portal de gestão 1", text: "Descrição do primeiro portal de gestão." },
  { title: "Portal de gestão 2", text: "Descrição do segundo portal de gestão." },
];
// Ícone de cada ponto da API (o texto vem de apiPoints).
const API_POINT_ICONS = [Users, Layers, Link2, Clock];
const API_EXTRAS = [
  { icon: Code2, label: "Documentação" },
  { icon: FlaskConical, label: "Ambiente de testes (sandbox)" },
];
// Logos das carteiras móveis (só mobile, no cartão "Carteiras móveis").
const WALLET_LOGOS = [
  { name: "M-Pesa", src: "/imali/business/mpesa.png" },
  { name: "e-Mola", src: "/imali/business/emola.png" },
  { name: "mKesh", src: "/imali/business/mkesh.png" },
];
const sideCards = [
  { id: "qr", ...qrCode, image: "/imali/qr-code-3d.webp", position: "lg:col-start-1 lg:row-start-1" },
  { id: "carteiras", ...carteiras, position: "lg:col-start-1 lg:row-start-2" },
  { id: "paylink", ...payByLink, position: "lg:col-start-3 lg:row-start-1" },
  { id: "advantage", title: "Entidade e Referência", text: "Paga por banco ou carteira móvel, com ENTIDADE e REFERÊNCIA.", position: "lg:col-start-3 lg:row-start-2" },
];

export default function Business() {
  return (
    <>
      <PageHero
        compact
        raiseGlow
        richBackdrop
        eyebrow="iMali Business"
        title="Aceita pagamentos"
        highlight="com iMali"
        text="Na loja ou na tua plataforma online: o cliente paga com a conta iMali, de forma segura e instantânea."
      />

      {/* Formas de receber */}
      <section className="px-4 pb-14 pt-9 md:px-8 md:pb-20 md:pt-12">
        <div className="mx-auto max-w-[1080px]">
          <SectionHeader center={false} title="Como recebes" highlight="os pagamentos" />
          {/* Bento: cartão alto ao centro, dois cartões de cada lado No mobile (<768px): os 4 cartões em grelha 2x2 e o cartão das vantagens por baixo; a partir de 768px fica como estava. */}
          <ul data-bgrid className="mt-10 grid grid-cols-2 gap-3 md:gap-4 lg:h-[clamp(420px,calc(100svh-340px),520px)] lg:grid-cols-[1fr_1.1fr_1fr] lg:grid-rows-[repeat(2,minmax(0,1fr))]">
            <li data-reveal data-bcard="tall" className="col-span-2 [perspective:1100px] max-md:order-last md:col-span-2 lg:col-span-1 lg:col-start-2 lg:row-span-2 lg:row-start-1">
              <TiltCard tone="dark" className="flex min-h-[460px] flex-col justify-end p-6 text-white md:p-8 lg:min-h-0">
                <div aria-hidden="true" className="pointer-events-none absolute -right-16 -top-16 -z-10 size-72 rounded-full bg-brand-500/30 blur-3xl" />
                {/* Imagem no espaço livre por cima do texto: nunca se sobrepõe a ele */}
                <div className="relative mb-4 min-h-[120px] flex-1">
                  <MobileArt id="tall" />
                  <img
                    src="/imali/vantagens-crescimento.webp"
                    alt=""
                    aria-hidden="true"
                    loading="lazy"
                    width="720"
                    height="697"
                    className="pointer-events-none absolute inset-0 size-full scale-110 select-none object-contain opacity-[0.72] max-md:hidden"
                  />
                </div>
                <h3 className="font-display text-3xl font-medium leading-tight tracking-tight">Vantagens para o teu negócio</h3>
                <ul className="mt-6 grid gap-3">
                  {tallAdvantages.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-[15px] leading-snug text-white/90">
                      <BadgeCheck size={20} className="mt-px shrink-0 fill-brand-500/25 text-brand-400" aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
              </TiltCard>
            </li>

            {sideCards.map((card) => (
              <li key={card.title} data-reveal data-bcard={card.id} className={`[perspective:1100px] ${card.position}`}>
                <TiltCard tone="light" className={`flex min-h-[170px] flex-col p-4 md:min-h-[200px] md:p-8 lg:min-h-0 ${card.image ? "justify-start overflow-hidden" : "justify-start"}`}>
                  <MobileArt id={card.id} />
                  <MobileArt id={`${card.id}-2`} />
                  <MobileArt id={`${card.id}-3`} />
                  {card.image && (
                    <img
                      src={card.image}
                      alt=""
                      aria-hidden="true"
                      loading="lazy"
                      className="pointer-events-none absolute -bottom-5 -right-5 -z-10 size-40 select-none object-contain max-md:hidden opacity-[0.72] blur-[1.5px] drop-shadow-[0_12px_16px_rgba(12,14,12,0.2)]"
                    />
                  )}
                  {card.eyebrow && <p className="text-xs font-semibold uppercase tracking-widest text-brand-700 max-md:hidden">{card.eyebrow}</p>}
                  <h3 className="mt-1 font-display text-lg font-medium leading-tight tracking-tight text-ink md:text-2xl">
                    <BText id={card.id} field="title" original={card.title} />
                  </h3>
                  <p data-bdesc className={`mt-2 text-[13px] leading-snug text-charcoal/80 md:text-[15px] md:leading-relaxed ${card.text ? "" : "md:mt-0"}`}>
                    <BText id={card.id} field="text" original={card.text} />
                  </p>
                  {card.id === "carteiras" && (
                    <ul className="wl-row mt-3 flex items-start justify-between [perspective:420px] md:mt-auto md:justify-start md:gap-6 md:pt-4" aria-label="Carteiras móveis aceites">
                      {WALLET_LOGOS.map((logo, i) => (
                        <li key={logo.name} className="flex flex-col items-center gap-2">
                          {/* Ícone ao estilo Apple: cantos contínuos (squircle), fundo opaco, brilho fino no topo e sombra em duas camadas */}
                          <span
                            className="wl-tile grid size-11 place-items-center rounded-[24%] bg-gradient-to-b from-white to-[#eef1ec] shadow-[inset_0_1px_0_#fff,0_0_0_1px_rgba(12,14,12,0.06),0_2px_4px_rgba(12,14,12,0.08),0_10px_22px_-4px_rgba(12,14,12,0.2)] [corner-shape:squircle] [transform-style:preserve-3d] [transform:rotateX(16deg)_rotateY(calc(var(--i)*20deg))] md:size-16 md:[transform:none]"
                            style={{ "--i": i - 1 }}
                          >
                            <img src={logo.src} alt={logo.name} loading="lazy" className="wl-img size-8 object-contain [transform:translateZ(6px)] md:size-11 md:[transform:none]" />
                          </span>
                        </li>
                      ))}
                    </ul>
                  )}
                </TiltCard>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Oculta até termos as imagens dos portais: pôr SHOW_PORTALS a true para voltar a mostrar. */}
      {SHOW_PORTALS && (
        <>
        {/* Gestão do iMali Business: adesão passo a passo. No mobile o título e a descrição ficam por cima, fora do cartão escuro. */}
        <div className="px-4 pb-6 md:hidden">
          <div className="mx-auto max-w-[1080px]">
            <SectionHeader center={false} title="Como gere o teu" highlight="iMali Business" text="Gere o teu negócio nos nossos dois portais de gestão." />
          </div>
        </div>
        <section className="mx-3 rounded-[28px] depth-graphite px-4 py-10 text-white md:mx-6 md:rounded-[36px] md:px-8 md:py-24">
          <div className="mx-auto max-w-[1080px]">
            <div className="max-md:hidden">
              <SectionHeader center={false} tone="light" title="Como gere o teu" highlight="iMali Business" text="Gere o teu negócio nos nossos dois portais de gestão." />
            </div>
            <ul className="mt-12 grid gap-5 max-md:mt-0 md:grid-cols-2 md:gap-6">
              {portals.map((portal, index) => (
                <li key={portal.title} data-reveal className="rounded-[28px] bg-white/[0.06] p-3 ring-1 ring-inset ring-white/10 md:p-4">
                  {/* Espaço reservado para a imagem do portal */}
                  <div
                    className="relative grid aspect-[16/10] place-items-center overflow-hidden rounded-[20px] bg-gradient-to-br from-white/[0.12] to-white/[0.03] text-white/35 ring-1 ring-inset ring-white/10"
                    role="img"
                    aria-label={`Espaço reservado para a imagem do ${portal.title}`}
                  >
                    <ImageIcon size={44} strokeWidth={1.25} aria-hidden="true" />
                    <span className="absolute left-3 top-3 rounded-full bg-brand-500/90 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-widest text-ink">
                      Portal {index + 1}
                    </span>
                  </div>
                  <div className="px-2 pb-2 pt-5 md:px-3">
                    <h3 className="font-display text-xl font-medium leading-tight tracking-tight md:text-2xl">{portal.title}</h3>
                    <p className="mt-2 text-[15px] leading-relaxed text-white/70">{portal.text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>
        </>
      )}

      {/* Adesão à conta Business */}
      <section className="px-4 py-16 md:px-8 md:py-24">
        <div className="mx-auto max-w-[1080px]">
          <div data-reveal>
            <SectionHeader center={false} title="Adesão" highlight="à conta Business" />
          </div>

          <div className="mt-10 grid gap-8 lg:grid-cols-2 lg:items-stretch lg:gap-12">
            <div data-reveal className="overflow-hidden rounded-[28px] ring-1 ring-inset ring-ink/5 lg:min-h-[360px]">
              <img
                src="/imali/business/consultoria-imali.webp"
                alt="Consultor iMali a apresentar o iMali Business a um comerciante, num tablet"
                width="1400"
                height="933"
                loading="lazy"
                className="size-full min-h-[260px] object-cover"
              />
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
        <div className="mx-auto grid max-w-[1080px] gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
          <div data-reveal className="flex flex-col lg:sticky lg:top-28 lg:self-start">
            <SectionHeader
              center={false}
              title="Recebe de várias formas"
              highlight="com a mesma conta"
              text="Com a conta iMali Business, o teu negócio passa a receber pagamentos de formas diferentes."
            />
            <ul className="mt-6 flex flex-wrap gap-2">
              {API_EXTRAS.map(({ icon: Icon, label }) => (
                <li key={label} className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-2 text-[13px] font-medium text-ink ring-1 ring-inset ring-ink/5">
                  <Icon size={15} className="text-brand-600" aria-hidden="true" />
                  {label}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-col gap-4">
              <a href={links.imaliWay} target="_blank" rel="noopener noreferrer" className={`${BTN} self-start bg-ink text-white`}>
                Conheça o iMali Way <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </div>
          </div>

          <ul className="grid gap-4">
            {apiPoints.map((point, index) => {
              const Icon = API_POINT_ICONS[index];
              return (
                <li key={point.title} data-reveal className="relative overflow-hidden rounded-[24px] bg-white p-6 shadow-[0_18px_30px_-22px_rgba(12,14,12,0.35)] md:p-7">
                  {/* Ícone fantasma no canto, como o círculo dos cartões da página inicial */}
                  <Icon aria-hidden="true" strokeWidth={1.25} className="pointer-events-none absolute -bottom-8 -right-6 size-40 text-brand-500 opacity-[0.16]" />
                  <div className="relative max-w-[88%]">
                    <h3 className="font-display text-xl font-medium leading-tight tracking-tight text-ink">{point.title}</h3>
                    <p className="mt-2 text-[15px] leading-relaxed text-charcoal/80">{point.text}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </section>
    </>
  );
}
