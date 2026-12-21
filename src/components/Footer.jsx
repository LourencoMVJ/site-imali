import { Link } from "react-router";
import { links, nav } from "../data/content";
import { StoreButtons } from "./ui";

const socials = [
  ["Instagram", links.instagram],
  ["Facebook", links.facebook],
  ["LinkedIn", links.linkedin],
  ["X / Twitter", links.twitter],
];

export default function Footer() {
  return (
    <footer id="contacto" className="px-3 pb-3 md:px-6 md:pb-6">
      <div className="px-1 md:px-2">
        <div className="relative mx-auto max-w-[1080px] overflow-hidden rounded-[28px] bg-gradient-to-br from-brand-700 via-brand-600 to-brand-500 px-6 py-9 text-center md:rounded-[36px] md:py-12">
          <div aria-hidden="true" className="logo-mark pointer-events-none absolute -right-28 -top-16 h-[300px] w-[507px] bg-white/[0.08] md:top-10 md:h-[380px] md:w-[643px]" />
          <div className="relative mx-auto max-w-4xl" data-reveal>
            <h2 className="font-display text-3xl font-medium leading-[1.05] tracking-tight text-white md:text-5xl">
              Baixa a app e torna-te diferente.
            </h2>
            <p className="mx-auto mt-3 max-w-lg text-base text-white/85 md:text-lg">
              Cria a tua conta digital iMali em poucos minutos.
            </p>
            <div className="mt-6 flex justify-center">
              <StoreButtons tone="light" />
            </div>
          </div>
        </div>
      </div>

      <div className="mt-3 rounded-[28px] bg-charcoal px-6 py-12 text-white md:rounded-[36px] md:px-12">
        <div className="mx-auto grid max-w-[1080px] grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-[1.3fr_1fr_1fr_1.2fr] md:gap-10">
          <div className="col-span-2 md:col-span-1">
            <img src="/imali/logo-white.png" alt="iMali" width="120" height="40" className="h-10 w-auto" />
            <p className="mt-4 max-w-xs text-sm text-white/65">
              Serviço financeiro regulado pelo Banco de Moçambique. Operado pela Paytek Tecnologias e Serviços de
              Pagamentos, Limitada.
            </p>
          </div>

          <nav aria-label="Rodapé" className="hidden md:block">
            <p className="text-xs font-semibold uppercase tracking-widest text-white/50">Navegação</p>
            <ul className="mt-4 grid gap-2 text-sm">
              {nav.map((item) => (
                <li key={item.to}>
                  <Link to={item.to} className="text-white/80 hover:text-brand-400">{item.label}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-white/50">Redes</p>
            <ul className="mt-4 grid gap-2 text-sm">
              {socials.map(([label, href]) => (
                <li key={label}>
                  <a href={href} target="_blank" rel="noopener noreferrer" className="text-white/80 hover:text-brand-400">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-white/50">Fala connosco</p>
            <address className="mt-4 grid gap-2 text-sm not-italic text-white/80">
              <a href={links.tel} className="hover:text-brand-400">{links.telLabel}</a>
              <a href={links.email} className="hover:text-brand-400">{links.emailLabel}</a>
              <span>{links.address}</span>
            </address>
          </div>
        </div>

        <p className="mx-auto mt-10 max-w-[1080px] border-t border-white/10 pt-6 text-xs text-white/50">
          iMali® é uma marca da Paytek.
        </p>
      </div>
    </footer>
  );
}
