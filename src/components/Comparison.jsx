import { Check } from "lucide-react";
import { comparison } from "../data/content";
import { SectionHeader } from "./ui";

export default function Comparison() {
  const [brand, other] = comparison.columns;
  return (
    <section id="comparacao" className="px-4 py-16 md:px-8 md:py-24">
      <SectionHeader
        title="A diferença"
        highlight="salta aos olhos"
        text="Veja o que muda quando o dinheiro passa a caber no telemóvel."
      />

      <div
        className="mx-auto mt-12 max-w-[920px] overflow-hidden rounded-[28px] bg-white shadow-[0_30px_70px_-30px_rgba(0,0,0,0.3)] ring-1 ring-line"
        data-reveal
      >
        <table className="w-full border-collapse text-left">
          <thead>
            <tr>
              <th scope="col" className="p-4 md:p-6"><span className="sr-only">Critério</span></th>
              <th scope="col" className="bg-brand-100 p-4 text-center font-display text-sm font-bold uppercase tracking-widest text-brand-700 md:p-6">
                {brand}
              </th>
              <th scope="col" className="p-4 text-center text-xs font-semibold uppercase tracking-widest text-charcoal/50 md:p-6">
                {other}
              </th>
            </tr>
          </thead>
          <tbody>
            {comparison.rows.map(([label, ours, theirs]) => (
              <tr key={label} className="border-t border-line">
                <th scope="row" className="p-4 text-sm font-semibold text-ink md:p-6 md:text-base">{label}</th>
                <td className="bg-brand-100/60 p-4 text-center text-sm font-semibold text-brand-700 md:p-6 md:text-base">
                  <span className="inline-flex items-center justify-center gap-1.5">
                    <Check size={16} aria-hidden="true" /> {ours}
                  </span>
                </td>
                <td className="p-4 text-center text-sm text-charcoal/60 md:p-6 md:text-base">{theirs}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
