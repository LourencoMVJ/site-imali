import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { Link, NavLink, useLocation } from "react-router";
import { links, nav } from "../data/content";
import { scrollToHash, scrollToTop } from "../lib/lenis";

// Rotas de página usam NavLink (estado activo); âncoras da home usam Link simples.
function NavItem({ item, go, className }) {
  const isPage = !item.to.includes("#");
  if (!isPage) {
    return (
      <Link to={item.to} onClick={(e) => go(e, item.to)} className={className}>
        {item.label}
      </Link>
    );
  }
  return (
    <NavLink to={item.to} onClick={(e) => go(e, item.to)} className={({ isActive }) => `${className} ${isActive ? "bg-white/10 !text-white" : ""}`}>
      {item.label}
    </NavLink>
  );
}

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const { pathname } = useLocation();

  // Âncoras ("/#faq"): se já estamos na home, só desliza; caso contrário o router muda de página
  // e o ScrollManager faz o scroll depois. Rotas normais seguem o comportamento do Link.
  const go = (event, to) => {
    setOpen(false);
    const hash = to.includes("#") ? to.slice(to.indexOf("#")) : "";
    if (pathname === "/" && (hash || to === "/")) {
      event.preventDefault();
      if (hash) scrollToHash(hash);
      else scrollToTop();
    }
  };


  return (
    <header className="fixed left-1/2 top-4 z-50 w-[calc(100%-32px)] max-w-[1080px] -translate-x-1/2">
      <nav
        aria-label="Principal"
        className="flex items-center justify-between rounded-full bg-ink/95 py-2 pl-2 pr-2 text-white shadow-[0_18px_40px_-12px_rgba(0,0,0,0.5)] backdrop-blur"
      >
        <Link to="/" onClick={(e) => go(e, "/")} className="rounded-full px-4 py-1.5" aria-label="iMali, página inicial">
          <img src="/imali/logo-white.png" alt="iMali" width="96" height="32" className="h-8 w-auto" />
        </Link>

        <ul className="hidden items-center gap-1 lg:flex">
          {nav.map((item) => (
            <li key={item.to}>
              <NavItem item={item} go={go} className="rounded-full px-3 py-2 text-[13px] font-medium text-white/80 transition-colors hover:bg-white/10 hover:text-white xl:px-3.5" />
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <a
            href={links.playStore}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-shine hidden rounded-full bg-brand-500 px-5 py-2.5 text-[13px] font-bold text-ink transition-colors hover:bg-brand-400 sm:inline-block"
          >
            Criar conta
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="menu-movel"
            aria-label={open ? "Fechar menu" : "Abrir menu"}
            className="grid size-10 place-items-center rounded-full bg-white/10 lg:hidden"
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="menu-movel"
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className="mt-2 rounded-3xl bg-ink/95 p-3 text-white shadow-2xl backdrop-blur lg:hidden"
          >
            <ul className="grid gap-1">
              {nav.map((item) => (
                <li key={item.to}>
                  <NavItem item={item} go={go} className="block rounded-2xl px-4 py-3 text-sm font-medium hover:bg-white/10" />
                </li>
              ))}
              <li>
                <a
                  href={links.playStore}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 block rounded-2xl bg-brand-500 px-4 py-3 text-center text-sm font-bold text-ink"
                >
                  Criar conta
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
