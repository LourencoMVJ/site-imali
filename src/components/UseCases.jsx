import { useCases } from "../data/content";
import { SectionHeader } from "./ui";

export default function UseCases() {
  return (
    <section className="mx-3 rounded-[28px] bg-surface px-4 py-16 md:mx-6 md:rounded-[36px] md:px-8 md:py-24">
      <div className="mx-auto grid max-w-[1180px] items-center gap-12 lg:grid-cols-[0.8fr_1.2fr]">
        <div data-reveal className="relative">
          <img
            src="/imali/foto-1.jpg"
            alt="Mãe e filha a olhar para um telemóvel, à mesa de casa"
            width="720"
            height="671"
            loading="lazy"
            className="aspect-[4/5] w-full rounded-[32px] object-cover"
          />
          <p className="absolute -bottom-4 left-4 right-4 rounded-2xl bg-white p-4 text-sm font-semibold text-ink shadow-xl md:left-auto md:w-72">
            Tem maior controlo das despesas diárias e mensais.
          </p>
        </div>

        <div>
          <SectionHeader
            center={false}
            title="Diferente,"
            highlight="como tu"
            text="Do restaurante à cantina da escola: paga com o telemóvel onde já pagavas com dinheiro."
          />
          <ul className="mt-8 grid gap-3 sm:grid-cols-2" data-reveal-group>
            {useCases.map((item, index) => (
              <li
                key={item.title}
                data-reveal
                className={`rounded-3xl bg-white p-5 ${index === useCases.length - 1 ? "sm:col-span-2" : ""}`}
              >
                <h3 className="font-display text-lg font-semibold text-ink">{item.title}</h3>
                <p className="mt-1 text-[15px] leading-relaxed text-charcoal/80">{item.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
