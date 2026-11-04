import { useRef } from "react";
import { gsap, NO_REDUCED_MOTION, ScrollTrigger, useGSAP } from "./lib/gsap";
import useLenis from "./hooks/useLenis";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Marquee from "./components/Marquee";
import Steps from "./components/Steps";
import Features from "./components/Features";
import Accounts from "./components/Accounts";
import Cards from "./components/Cards";
import UseCases from "./components/UseCases";
import Merchants from "./components/Merchants";
import Faq from "./components/Faq";
import Footer from "./components/Footer";

export default function App() {
  const root = useRef(null);
  useLenis();

  // Revelação ao scroll: tudo o que tem [data-reveal] entra em lote.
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
    { scope: root },
  );

  return (
    <div ref={root}>
      <a
        href="#como-funciona"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-white focus:px-4 focus:py-2"
      >
        Saltar para o conteúdo
      </a>
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <Steps />
        <Features />
        {/* Secção "A diferença salta aos olhos" ocultada por agora: reactivar com
            <Comparison /> (src/components/Comparison.jsx) e a entrada "Comparação" em nav (content.js). */}
        <Accounts />
        <Cards />
        <UseCases />
        <Merchants />
        <Faq />
      </main>
      <Footer />
    </div>
  );
}
