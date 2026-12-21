import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import PageHero from "../components/PageHero";
import { links } from "../data/content";

// O lucide-react v1 já não traz ícones de marcas, por isso desenhamos os das redes sociais aqui.
const SVG = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
  className: "size-[22px]",
};

const SOCIALS = [
  {
    label: "WhatsApp",
    href: links.whatsapp,
    icon: (
      <svg {...SVG}>
        <path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21" />
        <path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1" />
      </svg>
    ),
  },
  {
    label: "Instagram",
    href: links.instagram,
    icon: (
      <svg {...SVG}>
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <path d="M17.5 6.5h.01" />
      </svg>
    ),
  },
  {
    label: "Facebook",
    href: links.facebook,
    icon: (
      <svg {...SVG}>
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
      </svg>
    ),
  },
  {
    label: "LinkedIn",
    href: links.linkedin,
    icon: (
      <svg {...SVG}>
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" />
        <rect x="2" y="9" width="4" height="12" />
        <circle cx="4" cy="4" r="2" />
      </svg>
    ),
  },
  {
    label: "X (Twitter)",
    href: links.twitter,
    icon: (
      <svg {...SVG}>
        <path d="M4 4l16 16M20 4L4 20" />
      </svg>
    ),
  },
];

const LINES = [
  { icon: Phone, label: "Telefone", value: links.telLabel, href: links.tel },
  { icon: MessageCircle, label: "WhatsApp", value: links.whatsappLabel, href: links.whatsapp, external: true },
  { icon: Mail, label: "Email", value: links.emailLabel, href: links.email },
  { icon: MapPin, label: "Morada", value: links.address },
];

export default function Contactos() {
  return (
    <>
      <PageHero
        compact
        raiseGlow
        richBackdrop
        eyebrow="Contactos"
        title="Fala"
        highlight="connosco"
        text="Liga, escreve ou visita-nos."
      />

      <section className="px-4 pb-16 pt-9 md:px-8 md:pb-24 md:pt-12">
        <div className="mx-auto max-w-[1080px]">
          <ul data-reveal className="flex flex-wrap items-center justify-center gap-3">
            {SOCIALS.map(({ label, href, icon }) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  title={label}
                  className="grid size-14 place-items-center rounded-full bg-surface text-ink transition-colors hover:bg-ink hover:text-white"
                >
                  {icon}
                </a>
              </li>
            ))}
          </ul>

          <ul className="mt-12 grid max-w-[1056px] gap-3 text-left sm:grid-cols-2">
            {LINES.map(({ icon: Icon, label, value, href, external }) => {
              const content = (
                <>
                  <span className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-charcoal/55">
                    <Icon size={16} className="shrink-0 text-brand-600" aria-hidden="true" />
                    {label}
                  </span>
                  <span className="font-display text-lg font-medium leading-snug text-ink">{value}</span>
                </>
              );
              const row =
                "flex h-full flex-col items-start gap-1.5 rounded-2xl bg-white px-6 py-5 shadow-[0_8px_24px_-8px_rgba(12,14,12,0.18)] ring-1 ring-ink/5";
              return (
                <li key={label} data-reveal>
                  {href ? (
                    <a
                      href={href}
                      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      className={`${row} transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_14px_32px_-10px_rgba(12,14,12,0.25)]`}
                    >
                      {content}
                    </a>
                  ) : (
                    <div className={row}>{content}</div>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      </section>
    </>
  );
}
