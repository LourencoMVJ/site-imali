import Hero from "../components/Hero";
import Marquee from "../components/Marquee";
import Steps from "../components/Steps";
import Features from "../components/Features";
import Accounts from "../components/Accounts";
import Cards from "../components/Cards";
import UseCases from "../components/UseCases";
import Faq from "../components/Faq";

export default function Home() {
  return (
    <>
      <Hero />
      <Marquee />
      <Steps />
      <Features />
      {/* Secção "A diferença salta aos olhos" ocultada por agora: reactivar com
          <Comparison /> (src/components/Comparison.jsx) e a entrada "Comparação" em nav (content.js). */}
      <Accounts />
      <Cards />
      <UseCases />
      <Faq />
    </>
  );
}
