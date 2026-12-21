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
        {title} {highlight && (
          // Uma só palavra (ex.: "dia-a-dia") não parte nos hífens.
          <span className={`text-gradient-brand ${highlight.includes(" ") ? "" : "whitespace-nowrap"}`}>{highlight}</span>
        )}
      </h2>
      {text && (
        <p className={`mt-4 text-base leading-relaxed md:text-lg ${light ? "text-white/70" : "text-charcoal/80"}`}>
          {text}
        </p>
      )}
    </div>
  );
}

// Logótipos das lojas (só em mobile; no desktop mantém-se a seta).
function GooglePlayLogo({ className }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
      <path fill="#00c3ff" d="M3.6 1.6 13.2 12 3.6 22.4a1.6 1.6 0 0 1-.4-1.1V2.7c0-.4.1-.8.4-1.1Z" />
      <path fill="#00e676" d="M3.6 1.6c.4-.4 1-.5 1.6-.2l11.7 7.5-3.7 3.1L3.6 1.6Z" />
      <path fill="#ff3a44" d="m3.6 22.4 9.6-10.4 3.7 3.1-11.7 7.5c-.6.3-1.2.2-1.6-.2Z" />
      <path fill="#ffc400" d="m16.9 8.9 3.7 2.3c.9.5.9 1.1 0 1.6l-3.7 2.3-3.7-3.1 3.7-3.1Z" />
    </svg>
  );
}

function AppleLogo({ className }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor" className={className}>
      <path d="M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701" />
    </svg>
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
    <div className="flex flex-wrap items-center justify-center gap-3 md:justify-start">
      <a href={links.playStore} target="_blank" rel="noopener noreferrer" className={`${base} ${primary}`}>
        <GooglePlayLogo className="size-5 md:hidden" />
        Google Play <ArrowUpRight size={16} aria-hidden="true" className="hidden md:block" />
      </a>
      <a href={links.appStore} target="_blank" rel="noopener noreferrer" className={`${base} ${secondary}`}>
        <AppleLogo className="size-5 md:hidden" />
        App Store <ArrowUpRight size={16} aria-hidden="true" className="hidden md:block" />
      </a>
    </div>
  );
}
