import { BadgeCheck } from "lucide-react";
import PageHero from "../components/PageHero";
import { SectionHeader } from "../components/ui";
import { tariff } from "../data/content";

function FeeTable({ title, rows }) {
  return (
    <div data-reveal className="overflow-hidden rounded-[28px] bg-surface">
      <h3 className="px-6 pt-6 font-display text-xl font-medium tracking-tight text-ink md:px-8">{title}</h3>
      <table className="mt-4 w-full text-left text-[15px]">
        <caption className="sr-only">{title}</caption>
        <thead>
          <tr className="text-xs font-semibold uppercase tracking-wider text-charcoal/60">
            <th scope="col" className="px-6 py-2 md:px-8">Valor transferido (MT)</th>
            <th scope="col" className="px-6 py-2 text-right md:px-8">Tarifa (MT)</th>
          </tr>
        </thead>
        <tbody>
          {rows.map(([range, fee]) => (
            <tr key={range} className="border-t border-line">
              <td className="px-6 py-3 text-charcoal md:px-8">{range}</td>
              <td className="px-6 py-3 text-right font-semibold tabular-nums text-ink md:px-8">{fee}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function Tarifario() {
  const mpesa = tariff.bands.map((band, i) => [band, tariff.mpesa[i]]);
  const emola = tariff.bands.map((band, i) => [band, tariff.emolaMkesh[i]]);

  return (
    <>
      <PageHero
        eyebrow="Tarifário"
        title="Quanto custa"
        highlight="cada operação"
        text="Dentro da app não pagas nada. Só há tarifa quando envias dinheiro para fora do iMali."
      />

      <section className="px-4 pb-14 md:px-8 md:pb-20">
        <div className="mx-auto max-w-[1080px]">
          <SectionHeader center={false} title="Operações" highlight="gratuitas" />
          <ul className="mt-8 grid gap-3 md:grid-cols-2">
            {tariff.free.map((item) => (
              <li key={item.label} data-reveal className="flex items-center justify-between gap-4 rounded-3xl bg-surface px-5 py-4">
                <span className="flex items-start gap-3 text-[15px] font-medium text-ink">
                  <BadgeCheck size={20} className="mt-0.5 shrink-0 fill-brand-500/20 text-brand-600" aria-hidden="true" />
                  <span>
                    {item.label}
                    {item.detail && <span className="block text-sm font-normal text-charcoal/65">{item.detail}</span>}
                  </span>
                </span>
                <span className="shrink-0 rounded-full bg-brand-100 px-3 py-1 text-xs font-bold uppercase tracking-wide text-brand-700">Grátis</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mx-3 mb-3 rounded-[28px] bg-white px-4 py-6 md:mx-6 md:mb-6 md:px-8">
        <div className="mx-auto max-w-[1080px]">
          <SectionHeader center={false} title="Transferir para" highlight="fora do iMali" text="Carteiras móveis e bancos." />
          <div className="mt-8 grid gap-4 lg:grid-cols-2">
            <FeeTable title="Contas M-Pesa" rows={mpesa} />
            <FeeTable title="Contas e-Mola e mKesh" rows={emola} />
          </div>
          <div data-reveal className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-[28px] bg-surface px-6 py-5 md:px-8">
            <div>
              <h3 className="font-display text-xl font-medium tracking-tight text-ink">Bancos, por NIB</h3>
              <p className="text-sm text-charcoal/70">De {tariff.nib.range} MT, qualquer valor</p>
            </div>
            <p className="font-display text-3xl font-medium tabular-nums text-ink">
              {tariff.nib.fee} <span className="text-base text-charcoal/60">MT</span>
            </p>
          </div>
          <p className="mt-6 text-sm text-charcoal/70">{tariff.note}</p>
          <p className="mt-1 text-xs text-charcoal/50">{tariff.version}</p>
        </div>
      </section>
    </>
  );
}
