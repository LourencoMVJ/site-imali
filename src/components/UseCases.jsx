import { Link } from "react-router";
import { useCases } from "../data/content";
import { SectionHeader } from "./ui";

// Bento: o 1.º cartão (Escolas) ocupa as duas linhas à esquerda; os outros quatro formam 2x2.
function UseCaseCard({ item, featured }) {
  return (
    <li
      data-reveal
      className={`group relative isolate flex overflow-hidden rounded-[22px] bg-ink text-white md:rounded-[28px] ${
        featured
          ? "col-span-2 min-h-[250px] md:min-h-[420px] lg:col-span-1 lg:row-span-2 lg:min-h-0"
          : "min-h-[185px] md:min-h-[270px] lg:min-h-0"
      }`}
    >
      <img
        src={item.image}
        alt={item.alt}
        loading="lazy"
        className="absolute inset-0 -z-10 size-full object-cover transition-transform duration-700 group-hover:scale-105"
      />
      {/* Mobile: degradê da pré-visualização; a partir de 768px, o degradê do site. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[linear-gradient(0deg,#000b,transparent_85%)] md:bg-none md:bg-gradient-to-t md:from-black/[0.63] md:via-black/[0.385] md:via-45% md:to-transparent"
      />

      <div className="mt-auto flex w-full items-end justify-between gap-4 p-4 [text-shadow:0_1px_10px_rgba(0,0,0,0.5)] md:p-6 lg:p-[clamp(1rem,1.6vw,1.5rem)]">
        <div className="min-w-0">
          <h3 className={`font-display font-semibold tracking-tight ${featured ? "text-lg md:text-3xl lg:text-[clamp(1.5rem,2.2vw,1.875rem)]" : "text-lg md:text-xl lg:whitespace-nowrap lg:text-[clamp(1rem,1.65vw,1.5rem)]"}`}>{item.title}</h3>
          <p className={`mt-[5px] text-xs leading-[1.45] text-white/90 md:mt-2 md:leading-snug ${featured ? "max-w-md md:text-base lg:text-[clamp(0.8125rem,1.1vw,1rem)]" : "max-w-[30ch] md:text-[15px] lg:text-[clamp(0.75rem,1vw,0.9375rem)]"}`}>{item.text}</p>
        </div>
        <Link
          to="/contactos"
          className="hidden shrink-0 whitespace-nowrap border-b-2 border-brand-400 pb-0.5 text-sm font-semibold md:block lg:text-[clamp(0.75rem,0.95vw,0.875rem)]"
        >
          Saber mais
        </Link>
      </div>
    </li>
  );
}

export default function UseCases() {
  return (
    <section className="mx-3 rounded-[28px] bg-surface px-4 py-12 md:mx-6 md:rounded-[36px] md:px-8 md:py-24 lg:py-[clamp(2rem,6vh,6rem)] lg:max-2xl:[zoom:0.9]">
      <div className="mx-auto max-w-[1180px]">
        <SectionHeader
          title="Diferente,"
          highlight="como tu"
          text="Vem ser diferente em todos os lugares onde precisares."
        />
        <ul className="mt-7 grid grid-cols-2 gap-3 md:mt-12 md:gap-4 lg:mt-[clamp(1.25rem,4.5vh,3rem)] lg:h-[clamp(380px,calc(100svh-290px),580px)] lg:grid-cols-[1.1fr_1fr_1fr] lg:grid-rows-[repeat(2,minmax(0,1fr))]">
          {useCases.map((item, index) => (
            <UseCaseCard key={item.title} item={item} featured={index === 0} />
          ))}
        </ul>
      </div>
    </section>
  );
}
