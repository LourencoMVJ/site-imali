import { Download, KeyRound, QrCode, UserPlus } from "lucide-react";
import { steps } from "../data/content";
import { SectionHeader } from "./ui";

const ICONS = { Download, UserPlus, KeyRound, QrCode };

export default function Steps() {
  return (
    <section id="como-funciona" className="px-4 py-16 md:px-8 md:py-24">
      <SectionHeader
        title="Conta aberta em"
        highlight="4 passos"
        text="Sem filas e sem papelada para começar: só precisas do teu telemóvel."
      />

      <div className="mx-auto mt-14 grid max-w-[1080px] gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-stretch">
        <div data-reveal className="relative min-h-[320px] overflow-hidden rounded-[32px] lg:min-h-0">
          <img
            src="/imali/foto-passos.jpg"
            alt="Duas pessoas a rir e a dançar juntas, com vestuário de padrões africanos coloridos"
            width="720"
            height="674"
            loading="lazy"
            className="absolute inset-0 size-full object-cover"
          />
        </div>

        <ol className="grid gap-4" data-reveal-group>
          {steps.map((step) => {
            const Icon = ICONS[step.icon];
            return (
              <li
                key={step.title}
                data-reveal
                className="group flex gap-4 rounded-3xl bg-white p-5 shadow-[0_1px_0_rgba(0,0,0,0.04)] ring-1 ring-line transition-shadow hover:shadow-lg"
              >
                <span className="grid size-12 shrink-0 place-items-center text-brand-600 transition-colors group-hover:text-brand-500">
                  <Icon size={30} strokeWidth={1.75} aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-display text-lg font-semibold text-ink">{step.title}</h3>
                  <p className="mt-1 text-[15px] leading-relaxed text-charcoal/80">{step.text}</p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
