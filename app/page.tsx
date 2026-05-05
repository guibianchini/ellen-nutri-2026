import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import Sobre from "@/components/sections/Sobre";
import Servicos from "@/components/sections/Servicos";
import ComoFunciona from "@/components/sections/ComoFunciona";
import Planos from "@/components/sections/Planos";
import Depoimentos from "@/components/sections/Depoimentos";
import Instagram from "@/components/sections/Instagram";
import CtaFinal from "@/components/sections/CtaFinal";

export default function Home() {
  return (
    <>
      <Header />
      <main id="main-content">
        <Hero />
        <Sobre />
        <Servicos />
        <ComoFunciona />
        <Planos />
        <Depoimentos />
        <Instagram />
        <CtaFinal />
      </main>
      <Footer />
    </>
  );
}
