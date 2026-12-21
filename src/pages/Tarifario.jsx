import { Download, ExternalLink } from "lucide-react";
import PageHero from "../components/PageHero";

const PDF = "/docs/Tarifario-iMali-V1.7_Maio_2024.pdf";
const PREVIEW = "/imali/tarifario-preview.webp";
const BTN =
  "btn-shine inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold transition-transform duration-200 hover:-translate-y-0.5";

export default function Tarifario() {
  return (
    <>
      <PageHero
        compact
        raiseGlow
        richBackdrop
        eyebrow="Tarifário"
        title="Quanto custa cada"
        highlight="operação"
        text="Dentro da app não pagas nada. Só há tarifa quando envias dinheiro para fora do iMali."
      />

      <section className="px-4 pb-16 pt-9 md:px-8 md:pb-24 md:pt-12">
        <div className="mx-auto max-w-[820px]">
          <div data-reveal className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="font-display text-2xl font-medium tracking-tight text-ink md:text-3xl">Tarifário de operações</h2>
              <p className="mt-1 text-sm text-charcoal/70">Versão 1.7 · Dezembro 2026</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a href={PDF} target="_blank" rel="noopener noreferrer" className={`${BTN} bg-white text-ink ring-1 ring-ink/15 hover:ring-ink/40`}>
                <ExternalLink size={16} aria-hidden="true" /> Abrir PDF
              </a>
              <a href={PDF} download className={`${BTN} bg-ink text-white`}>
                <Download size={16} aria-hidden="true" /> Descarregar
              </a>
            </div>
          </div>

          <a
            data-reveal
            href={PDF}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Abrir o tarifário iMali em PDF"
            className="mt-8 block overflow-hidden rounded-[20px] bg-white shadow-[0_24px_70px_-24px_rgba(12,14,12,0.35)] ring-1 ring-ink/10 transition-transform duration-300 hover:-translate-y-1 md:rounded-[28px]"
          >
            <img
              src={PREVIEW}
              alt="Pré-visualização do tarifário de operações iMali, versão 1.7, Maio de 2024"
              width="1170"
              height="1390"
              loading="lazy"
              className="block h-auto w-full"
            />
          </a>
        </div>
      </section>
    </>
  );
}
