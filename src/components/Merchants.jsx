import { Code2, FileCheck2, Phone, Store } from "lucide-react";
import { apiModes, links, merchantDocs } from "../data/content";
import { SectionHeader } from "./ui";

export default function Merchants() {
  return (
    <section id="comerciantes" className="px-4 py-14 md:px-8 md:py-16 xl:py-24">
      <SectionHeader
        title="Aceita pagamentos"
        highlight="com iMali"
        text="Na loja ou na tua plataforma online: o cliente paga com a conta iMali, de forma segura e instantânea."
      />

      <div className="mx-auto mt-8 grid max-w-[1080px] gap-5 md:grid-cols-2 xl:mt-12" data-reveal-group>
        <article data-reveal className="rounded-[28px] bg-ink p-6 text-white xl:p-7">
          <span className="grid size-11 place-items-center rounded-2xl bg-brand-500 text-ink">
            <Store size={20} aria-hidden="true" />
          </span>
          <h3 className="mt-5 font-display text-2xl font-medium">Adesão na loja</h3>
          <p className="mt-2 text-white/70">
            Liga ou escreve à equipa e agenda o encontro. No dia, leva estes documentos:
          </p>
          <ul className="mt-3 grid gap-1.5 text-[15px] xl:mt-4 xl:gap-2">
            {merchantDocs.map((doc) => (
              <li key={doc} className="flex gap-2">
                <FileCheck2 size={18} className="mt-0.5 shrink-0 text-brand-400" aria-hidden="true" />
                {doc}
              </li>
            ))}
          </ul>
          <div className="mt-5 flex flex-wrap gap-3 xl:mt-6">
            <a href={links.tel} className="btn-shine inline-flex items-center gap-2 rounded-full bg-brand-500 px-5 py-3 text-sm font-bold text-ink">
              <Phone size={16} aria-hidden="true" /> {links.telLabel}
            </a>
            <a href={links.email} className="rounded-full px-5 py-3 text-sm font-semibold ring-1 ring-white/30 hover:bg-white/10">
              Enviar email
            </a>
          </div>
        </article>

        <article data-reveal className="rounded-[28px] bg-brand-100 p-6 xl:p-7">
          <span className="grid size-11 place-items-center rounded-2xl bg-ink text-brand-400">
            <Code2 size={20} aria-hidden="true" />
          </span>
          <h3 className="mt-5 font-display text-2xl font-medium text-ink">API de pagamentos</h3>
          <p className="mt-2 text-charcoal/80">
            Integra o QR code iMali na tua plataforma. Tens três formas de o fazer:
          </p>
          <ol className="mt-3 grid gap-2.5 xl:mt-4 xl:gap-3">
            {apiModes.map((mode, index) => (
              <li key={mode} className="flex gap-3 text-[15px] leading-relaxed text-charcoal">
                <span className="grid size-7 shrink-0 place-items-center rounded-full bg-ink text-xs font-bold text-white">
                  {index + 1}
                </span>
                {mode}
              </li>
            ))}
          </ol>
          <p className="mt-5 text-sm text-charcoal/70">
            A API está documentada. Para criar o ambiente de testes (sandbox), os parceiros preenchem um formulário de
            aprovação em{" "}
            <a href={`${links.original}/api/`} target="_blank" rel="noopener noreferrer" className="font-semibold text-brand-700 underline underline-offset-4">
              imali.co.mz/api
            </a>
            .
          </p>
        </article>
      </div>
    </section>
  );
}
