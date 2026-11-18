import { useRef } from "react";
import { Route, Routes, useLocation } from "react-router";
import { gsap, NO_REDUCED_MOTION, ScrollTrigger, useGSAP } from "./lib/gsap";
import useLenis from "./hooks/useLenis";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ScrollManager from "./components/ScrollManager";
import Home from "./pages/Home";
import Business from "./pages/Business";
import Tarifario from "./pages/Tarifario";
import Contactos from "./pages/Contactos";

export default function App() {
  const root = useRef(null);
  const { pathname } = useLocation();
  useLenis();

  // Revelação ao scroll: tudo o que tem [data-reveal] entra em lote.
  // Refeita a cada página (dependência pathname), porque os elementos mudam com a rota.
  // Com prefers-reduced-motion, nada é escondido nem animado (ver gsap-core: matchMedia).
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(NO_REDUCED_MOTION, () => {
        gsap.set("[data-reveal]", { autoAlpha: 0, y: 36 });
        ScrollTrigger.batch("[data-reveal]", {
          start: "top 88%",
          once: true,
          onEnter: (batch) =>
            gsap.to(batch, { autoAlpha: 1, y: 0, duration: 0.8, ease: "power3.out", stagger: 0.1, overwrite: true }),
        });
      });
    },
    { scope: root, dependencies: [pathname], revertOnUpdate: true },
  );

  return (
    <div ref={root}>
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-white focus:px-4 focus:py-2"
      >
        Saltar para o conteúdo
      </a>
      <ScrollManager />
      <Navbar />
      <main id="conteudo">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/business" element={<Business />} />
          <Route path="/tarifario" element={<Tarifario />} />
          <Route path="/contactos" element={<Contactos />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}
