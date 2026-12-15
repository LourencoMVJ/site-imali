// Cabeçalho comum das páginas internas (Business, Tarifário, Contactos).
export default function PageHero({ eyebrow, title, highlight, text, children }) {
  return (
    <section className="relative overflow-hidden px-4 pb-12 pt-32 md:px-8 md:pb-16 md:pt-40">
      <div aria-hidden="true" className="pointer-events-none absolute -right-40 -top-40 size-[560px] rounded-full bg-brand-400/25 blur-3xl" />
      <div className="relative mx-auto max-w-[1080px]">
        {eyebrow && (
          <p data-reveal className="text-xs font-semibold uppercase tracking-widest text-brand-700">
            {eyebrow}
          </p>
        )}
        <h1 data-reveal className="mt-3 max-w-3xl font-display text-5xl font-medium leading-[1.03] tracking-[-0.03em] text-ink md:text-7xl">
          {title} {highlight && <span className="text-gradient-brand">{highlight}</span>}
        </h1>
        {text && (
          <p data-reveal className="mt-6 max-w-2xl text-lg leading-relaxed text-charcoal/80">
            {text}
          </p>
        )}
        {children && <div data-reveal className="mt-8">{children}</div>}
      </div>
      {/* Sombreado de transição para a secção seguinte */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-b from-transparent to-ink/[0.07] md:h-28" />
    </section>
  );
}
