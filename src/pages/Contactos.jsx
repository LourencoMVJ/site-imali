import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import PageHero from "../components/PageHero";
import { links } from "../data/content";

const CARDS = [
  { icon: Phone, label: "Telefone", value: links.telLabel, href: links.tel },
  { icon: MessageCircle, label: "WhatsApp", value: links.whatsappLabel, href: links.whatsapp, external: true },
  { icon: Mail, label: "Email", value: links.emailLabel, href: links.email },
  { icon: MapPin, label: "Morada", value: links.address },
];

const SOCIALS = [
  { label: "Instagram", href: links.instagram },
  { label: "Facebook", href: links.facebook },
  { label: "LinkedIn", href: links.linkedin },
  { label: "X / Twitter", href: links.twitter },
];

export default function Contactos() {
  return (
    <>
      <PageHero
        eyebrow="Contactos"
        title="Fala"
        highlight="connosco"
        text="Liga, escreve ou visita-nos. A equipa iMali responde-te."
      />

      <section className="px-4 pb-16 md:px-8 md:pb-24">
        <div className="mx-auto max-w-[1080px]">
          <ul className="grid gap-4 sm:grid-cols-2">
            {CARDS.map(({ icon: Icon, label, value, href, external }) => {
              const body = (
                <>
                  <span className="grid size-12 place-items-center rounded-2xl bg-white text-brand-600">
                    <Icon size={22} aria-hidden="true" />
                  </span>
                  <span className="mt-5 block text-xs font-semibold uppercase tracking-widest text-charcoal/55">{label}</span>
                  <span className="mt-1 block font-display text-xl font-medium leading-snug text-ink md:text-2xl">{value}</span>
                </>
              );
              const cls = "block rounded-[28px] bg-surface p-6 transition-colors md:p-8";
              return (
                <li key={label} data-reveal>
                  {href ? (
                    <a
                      href={href}
                      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      className={`${cls} hover:bg-brand-100`}
                    >
                      {body}
                    </a>
                  ) : (
                    <div className={cls}>{body}</div>
                  )}
                </li>
              );
            })}
          </ul>

          <div data-reveal className="mt-10 flex flex-wrap items-center gap-3">
            <p className="mr-2 text-sm font-semibold text-ink">Segue-nos</p>
            {SOCIALS.map(({ label, href }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-surface px-5 py-2.5 text-sm font-semibold text-ink transition-colors hover:bg-ink hover:text-white"
              >
                {label}
              </a>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
