import { partners } from "../data/content";

// 4 cópias: a animação desloca exactamente 2 cópias (-50%), por isso o fim encaixa
// no início sem salto e nunca aparece espaço vazio, mesmo em ecrãs muito largos.
const COPIES = 4;

function PartnerMark({ partner }) {
  if (partner.logo) {
    return (
      <img
        src={partner.logo}
        alt={partner.name}
        height={partner.height}
        loading="lazy"
        style={{ height: partner.height }}
        className="w-auto max-w-[190px] object-contain"
      />
    );
  }
  return <span className="font-display text-2xl font-bold tracking-tight text-charcoal/55">{partner.name}</span>;
}

export default function Marquee() {
  const items = Array.from({ length: COPIES }, (_, copy) => partners.map((partner) => ({ partner, copy }))).flat();

  return (
    <div
      className="marquee relative overflow-hidden border-y border-line bg-white py-6"
      role="region"
      aria-label="Serviços e parceiros disponíveis na app iMali"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-white to-transparent" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-white to-transparent" />
      <ul className="marquee-track flex w-max items-center gap-16 pr-16">
        {items.map(({ partner, copy }) => (
          <li key={`${copy}-${partner.name}`} aria-hidden={copy > 0} className="flex h-16 shrink-0 items-center">
            <PartnerMark partner={partner} />
          </li>
        ))}
      </ul>
    </div>
  );
}
