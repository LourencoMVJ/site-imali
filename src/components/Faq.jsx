import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { faq } from "../data/content";
import { SectionHeader } from "./ui";

const PER_COLUMN = 4;

function FaqItem({ item, index, isOpen, onToggle }) {
  return (
    <div data-reveal className="rounded-3xl bg-surface">
      <h3>
        <button
          type="button"
          onClick={() => onToggle(index)}
          aria-expanded={isOpen}
          aria-controls={`faq-${index}`}
          className="flex w-full items-center justify-between gap-4 rounded-3xl px-6 py-5 text-left font-display text-lg font-medium leading-snug text-ink"
        >
          {item.q}
          <motion.span
            animate={{ rotate: isOpen ? 45 : 0 }}
            transition={{ duration: 0.2 }}
            className="grid size-8 shrink-0 place-items-center rounded-full bg-white"
          >
            <Plus size={16} aria-hidden="true" />
          </motion.span>
        </button>
      </h3>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            id={`faq-${index}`}
            role="region"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden"
          >
            <p className="px-6 pb-6 text-[15px] leading-relaxed text-charcoal/85">{item.a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function Faq() {
  const [open, setOpen] = useState(-1);
  const toggle = (index) => setOpen((current) => (current === index ? -1 : index));

  // Duas colunas independentes (4 + 4): abrir uma pergunta não estica a linha da outra coluna.
  const columns = [faq.slice(0, PER_COLUMN), faq.slice(PER_COLUMN, PER_COLUMN * 2)];

  return (
    <section id="faq" className="bg-white px-4 py-16 md:px-8 md:py-24">
      <SectionHeader title="Perguntas" highlight="frequentes" />

      <div className="mx-auto mt-12 grid max-w-[1080px] items-start gap-3 md:grid-cols-2 md:gap-4" data-reveal-group>
        {columns.map((items, column) => (
          <div key={column} className="grid gap-3 md:gap-4">
            {items.map((item, offset) => {
              const index = column * PER_COLUMN + offset;
              return <FaqItem key={item.q} item={item} index={index} isOpen={open === index} onToggle={toggle} />;
            })}
          </div>
        ))}
      </div>
    </section>
  );
}
