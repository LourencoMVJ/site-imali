import { Link } from "react-router";
import { useCases } from "../data/content";
import { SectionHeader } from "./ui";

// Bento: o 1.º cartão (Escolas) ocupa as duas linhas à esquerda; os outros quatro formam 2x2.
function UseCaseCard({ item, featured }) {
  return (
    <li
      data-reveal
      className={`group relative isolate flex min-h-[300px] overflow-hidden rounded-[28px] bg-ink text-white ${
        featured ? "min-h-[420px] md:col-span-2 md:min-h-[420px] lg:col-span-1 lg:row-span-2 lg:min-h-0" : "md:min-h-[270px] lg:min-h-0"
      }`}
    >
      <img
        src={item.image}
        alt={item.alt}
        loading="lazy"
        className="absolute inset-0 -z-10 size-full object-cover transition-transform duration-700 group-hover:scale-105"
      />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-black/[0.63] via-black/[0.385] via-45% to-transparent" />

      <div className="mt-auto flex w-full items-end justify-between gap-4 p-5 [text-shadow:0_1px_10px_rgba(0,0,0,0.5)] md:p-6 lg:p-[clamp(1rem,1.6vw,1.5rem)]">
        <div className="min-w-0">
          <h3 className={`font-display font-semibold tracking-tight ${featured ? "text-3xl lg:text-[clamp(1.5rem,2.2vw,1.875rem)]" : "text-xl lg:whitespace-nowrap lg:text-[clamp(1rem,1.65vw,1.5rem)]"}`}>{item.title}</h3>
          <p className={`mt-2 leading-snug text-white/90 ${featured ? "max-w-md text-base lg:text-[clamp(0.8125rem,1.1vw,1rem)]" : "max-w-[30ch] text-[15px] lg:text-[clamp(0.75rem,1vw,0.9375rem)]"}`}>{item.text}</p>
        </div>
        <Link
          to="/contactos"
          className="shrink-0 whitespace-nowrap border-b-2 border-brand-400 pb-0.5 text-sm font-semibold lg:text-[clamp(0.75rem,0.95vw,0.875rem)]"
        >
          Saber mais
        </Link>
      </div>
    </li>
  );
}

export default function UseCases() {
  return (
    <section className="mx-3 rounded-[28px] bg-surface px-4 py-16 md:mx-6 md:rounded-[36px] md:px-8 md:py-24 lg:py-[clamp(2rem,6vh,6rem)] lg:max-2xl:[zoom:0.9]">
      <div className="mx-auto max-w-[1180px]">
        <SectionHeader
          title="Diferente,"
          highlight="como tu"
          text="Vem ser diferente em todos os lugares onde precisares."
        />
        <ul className="mt-12 grid gap-4 md:grid-cols-2 lg:mt-[clamp(1.25rem,4.5vh,3rem)] lg:h-[clamp(380px,calc(100svh-290px),580px)] lg:grid-cols-[1.1fr_1fr_1fr] lg:grid-rows-[repeat(2,minmax(0,1fr))]">
          {useCases.map((item, index) => (
            <UseCaseCard key={item.title} item={item} featured={index === 0} />
          ))}
        </ul>
      </div>
    </section>
  );
}
