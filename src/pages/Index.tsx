import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Diferenciais from "@/components/Diferenciais";
import Simulador from "@/components/Simulador";
import Projetos from "@/components/Projetos";
import AreasAtendimento from "@/components/AreasAtendimento";
import Certificacoes from "@/components/Certificacoes";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <Hero />
      <Diferenciais />
      <Simulador />
      <Projetos />
      <AreasAtendimento />
      <Certificacoes />
      <Footer />
      <WhatsAppButton />
    </div>
  );
};

export default Index;
