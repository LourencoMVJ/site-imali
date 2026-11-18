import { ArrowUpRight, BadgeCheck, Code2, Mail, Phone } from "lucide-react";
import PageHero from "../components/PageHero";
import { SectionHeader } from "../components/ui";
import { apiModes, businessAdvantages, businessModes, businessSteps, links, merchantDocs } from "../data/content";

const BTN =
  "btn-shine inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold transition-transform duration-200 hover:-translate-y-0.5";

export default function Business() {
  return (
    <>
      <PageHero
        eyebrow="iMali Business"
        title="Aceita pagamentos"
        highlight="com iMali"
        text="Na loja ou na tua plataforma online: o cliente paga com a conta iMali, de forma segura e instantânea."
      >
        <div className="flex flex-wrap gap-3">
          <a href={links.tel} className={`${BTN} bg-ink text-white`}>
            <Phone size={16} aria-hidden="true" /> {links.telLabel}
          </a>
          <a href={links.email} className={`${BTN} bg-white text-ink ring-1 ring-ink/15 hover:ring-ink/40`}>
            <Mail size={16} aria-hidden="true" /> Enviar email
          </a>
        </div>
      </PageHero>

      {/* Formas de receber */}
      <section className="px-4 py-14 md:px-8 md:py-20">
        <div className="mx-auto max-w-[1080px]">
          <SectionHeader center={false} title="Como recebes" highlight="os pagamentos" />
          <ul className="mt-10 grid gap-4 md:grid-cols-3">
            {businessModes.map((mode) => (
              <li key={mode.title} data-reveal className="rounded-[28px] bg-surface p-6 md:p-8">
                <h3 className="font-display text-2xl font-medium tracking-tight text-ink">{mode.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-charcoal/80">{mode.text}</p>
              </li>
            ))}
          </ul>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {businessAdvantages.map((item) => (
              <li key={item} data-reveal className="flex items-center gap-3 text-[15px] font-medium text-ink">
                <BadgeCheck size={22} className="shrink-0 fill-brand-500/20 text-brand-600" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Gestão do iMali Business: adesão passo a passo */}
      <section className="mx-3 rounded-[28px] bg-ink px-4 py-16 text-white md:mx-6 md:rounded-[36px] md:px-8 md:py-24">
        <div className="mx-auto max-w-[1080px]">
          <SectionHeader center={false} tone="light" title="Como gere o teu" highlight="iMali Business" text="Da adesão à gestão diária, em cinco passos." />
          <ol className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-5">
            {businessSteps.map((step, index) => (
              <li key={step.title} data-reveal className="rounded-[24px] bg-white/[0.06] p-6 ring-1 ring-white/10">
                <span className="grid size-9 place-items-center rounded-full bg-brand-500 text-sm font-bold text-ink">{index + 1}</span>
                <h3 className="mt-4 font-display text-lg font-semibold leading-snug">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/70">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Adesão na loja */}
      <section className="px-4 py-16 md:px-8 md:py-24">
        <div className="mx-auto grid max-w-[1080px] gap-10 lg:grid-cols-2 lg:items-start">
          <div data-reveal>
            <SectionHeader center={false} title="Adesão" highlight="na loja" text="Liga ou escreve à equipa e agenda o encontro. No dia, leva estes documentos:" />
            <p className="mt-6 text-sm text-charcoal/70">
              Ao contactar, indica o teu nome e apelido, o negócio, a localização e a hora e o local do encontro.
            </p>
          </div>
          <ul data-reveal className="grid gap-3">
            {merchantDocs.map((doc) => (
              <li key={doc} className="flex items-center gap-3 rounded-3xl bg-surface px-5 py-4 text-[15px] font-medium text-ink">
                <BadgeCheck size={20} className="shrink-0 fill-brand-500/20 text-brand-600" aria-hidden="true" />
                {doc}
              </li>
            ))}
          </ul>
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
