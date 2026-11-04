import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { links, nav } from "../data/content";
import { scrollToHash } from "../lib/lenis";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const go = (event, href) => {
    event.preventDefault();
    setOpen(false);
    scrollToHash(href);
  };

  return (
    <header className="fixed left-1/2 top-4 z-50 w-[calc(100%-32px)] max-w-[1080px] -translate-x-1/2">
      <nav
        aria-label="Principal"
        className="flex items-center justify-between rounded-full bg-ink/95 py-2 pl-2 pr-2 text-white shadow-[0_18px_40px_-12px_rgba(0,0,0,0.5)] backdrop-blur"
      >
        <a
          href="#topo"
          onClick={(e) => go(e, "#topo")}
          className="rounded-full px-4 py-1.5"
          aria-label="iMali, ir para o topo"
        >
          <img src="/imali/logo-white.png" alt="iMali" width="96" height="32" className="h-8 w-auto" />
        </a>

        <ul className="hidden items-center gap-1 lg:flex">
          {nav.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                onClick={(e) => go(e, item.href)}
                className="rounded-full px-3.5 py-2 text-[13px] font-medium text-white/80 transition-colors hover:bg-white/10 hover:text-white"
              >
                {item.label}
              </a>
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
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={(e) => go(e, item.href)}
                    className="block rounded-2xl px-4 py-3 text-sm font-medium hover:bg-white/10"
                  >
                    {item.label}
                  </a>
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
