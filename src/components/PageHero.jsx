// Cabeçalho comum das páginas internas (Business, Tarifário, Contactos).
// raiseGlow: sobe a mancha verde do fundo. compact: hero mais baixa (menos espaço em cima e em baixo).
// richBackdrop: fundo mais trabalhado (duas luzes verdes e a marca d'água do logótipo), usado em Contactos.
export default function PageHero({ eyebrow, title, highlight, text, children, raiseGlow = false, compact = false, richBackdrop = false }) {
  return (
    <section className={`relative overflow-hidden px-4 md:px-8 ${compact ? "pb-5 pt-28 md:pb-8 md:pt-36" : "pb-12 pt-32 md:pb-16 md:pt-40"}`}>
      <div aria-hidden="true" className={`pointer-events-none absolute -right-40 size-[560px] rounded-full bg-brand-400/25 blur-3xl ${raiseGlow ? "-top-64" : "-top-40"}`} />
      {richBackdrop && (
        <>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_75%_at_88%_0%,rgba(155,220,47,0.30),transparent_70%),radial-gradient(ellipse_65%_60%_at_0%_100%,rgba(96,168,2,0.16),transparent_72%)]"
          />
          <div
            aria-hidden="true"
            className="logo-mark pointer-events-none absolute -right-28 top-14 h-[240px] w-[406px] bg-brand-600/[0.10] md:-right-10 md:top-16 md:h-[340px] md:w-[575px]"
          />
        </>
      )}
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
