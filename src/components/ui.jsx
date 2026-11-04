import { ArrowUpRight } from "lucide-react";
import { links } from "../data/content";

export function SectionHeader({ title, highlight, text, tone = "dark", center = true }) {
  const light = tone === "light";
  return (
    <div className={`${center ? "mx-auto text-center" : ""} max-w-2xl`} data-reveal>
      <h2
        className={`font-display text-4xl font-medium leading-[1.05] tracking-tight md:text-5xl ${
          light ? "text-white" : "text-ink"
        }`}
      >
        {title} {highlight && <span className="text-gradient-brand">{highlight}</span>}
      </h2>
      {text && (
        <p className={`mt-4 text-base leading-relaxed md:text-lg ${light ? "text-white/70" : "text-charcoal/80"}`}>
          {text}
        </p>
      )}
    </div>
  );
}

export function StoreButtons({ tone = "dark" }) {
  const base =
    "btn-shine inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold transition-transform duration-200 hover:-translate-y-0.5 active:translate-y-0";
  const primary = tone === "dark" ? "bg-ink text-white" : "bg-white text-ink";
  const secondary =
    tone === "dark"
      ? "bg-white text-ink ring-1 ring-ink/15 hover:ring-ink/40"
      : "bg-white/10 text-white ring-1 ring-white/30 hover:bg-white/15";
  return (
    <div className="flex flex-wrap items-center gap-3">
      <a href={links.playStore} target="_blank" rel="noopener noreferrer" className={`${base} ${primary}`}>
        Google Play <ArrowUpRight size={16} aria-hidden="true" />
      </a>
      <a href={links.appStore} target="_blank" rel="noopener noreferrer" className={`${base} ${secondary}`}>
        App Store <ArrowUpRight size={16} aria-hidden="true" />
      </a>
    </div>
  );
}
