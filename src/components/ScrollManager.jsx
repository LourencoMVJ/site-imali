import { useEffect } from "react";
import { useLocation } from "react-router";
import { scrollToHash, scrollToTop } from "../lib/lenis";

// Em cada navegação: vai para a âncora (/#faq) ou volta ao topo da nova página.
export default function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (!hash) {
      scrollToTop(true);
      return undefined;
    }
    // A página nova pode ainda estar a montar: tenta algumas vezes até a âncora existir.
    let tries = 0;
    const timer = setInterval(() => {
      tries += 1;
      if (scrollToHash(hash) || tries > 15) clearInterval(timer);
    }, 80);
    return () => clearInterval(timer);
  }, [pathname, hash]);

  return null;
}
