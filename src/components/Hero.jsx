import { useRef } from "react";
import { gsap, NO_REDUCED_MOTION, useGSAP } from "../lib/gsap";
import { StoreButtons } from "./ui";

export default function Hero() {
  const root = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(NO_REDUCED_MOTION, () => {
        const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
        tl.from("[data-hero='line']", { yPercent: 110, duration: 0.9, stagger: 0.12 })
          .from("[data-hero='text']", { y: 24, autoAlpha: 0, duration: 0.7 }, "-=0.5")
          .from("[data-hero='cta']", { y: 24, autoAlpha: 0, duration: 0.7 }, "-=0.5")
          .from("[data-hero='phone']", { y: 80, scale: 0.92, autoAlpha: 0, duration: 1.1 }, "-=1");

        gsap.to("[data-hero='parallax']", {
          yPercent: -10,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
        });
      });
    },
    { scope: root },
  );

  return (
    <section
      id="topo"
      ref={root}
      className="relative overflow-hidden px-4 pb-16 pt-32 md:px-8 md:pb-24 md:pt-40 lg:flex lg:min-h-[min(100svh,883px)] lg:items-center lg:pb-[clamp(2rem,10.5vh,6rem)] lg:pt-[clamp(6rem,17vh,10rem)]"
    >
      <div aria-hidden="true" className="pointer-events-none absolute -right-40 -top-40 size-[640px] rounded-full bg-brand-400/30 blur-3xl" />
      <div aria-hidden="true" className="pointer-events-none absolute -left-52 top-1/2 size-[520px] rounded-full bg-brand-600/15 blur-3xl" />

      <div className="relative mx-auto grid w-full max-w-[1180px] items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
        <div>
          <h1 className="font-display text-5xl font-medium leading-[1.02] tracking-[-0.035em] text-ink md:text-7xl lg:text-[min(72px,4.7vw,10vh)]">
            <span className="block overflow-hidden pb-1">
              <span data-hero="line" className="block">A tua conta digital,</span>
            </span>
            <span className="block overflow-hidden pb-2">
              <span data-hero="line" className="block text-gradient-brand">diferente como tu.</span>
            </span>
          </h1>

          <p data-hero="text" className="mt-6 max-w-xl text-lg leading-relaxed text-charcoal/80">
            Paga com a leitura de um <strong className="text-ink">QR code</strong>, envia e recebe dinheiro, compra
            Credelec e recargas e paga a água.{" "}
            <strong className="text-ink">Sem custos nas operações dentro da app.</strong>
          </p>

          <div data-hero="cta" className="mt-8">
            <StoreButtons />
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[460px]">
          <div data-hero="parallax">
            <div className="float-slow">
              <img
                data-hero="phone"
                src="/imali/phone-home.webp"
                alt="Ecrã inicial da app iMali com os serviços Pagar, Receber, Enviar, Recargas, TV, Credelec, Pedir Dinheiro, Água e Carregamento"
                width="586"
                height="1024"
                fetchPriority="high"
                className="relative z-10 mx-auto h-auto w-[78%] lg:h-[min(627px,70vh)] lg:w-auto drop-shadow-[0_40px_50px_rgba(0,0,0,0.25)]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
