import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Eventos from "@/components/Eventos";
import Projetos from "@/components/Projetos";
import Simulador from "@/components/Simulador";
import Diferenciais from "@/components/Diferenciais";
import AreasAtendimento from "@/components/AreasAtendimento";
import Certificacoes from "@/components/Certificacoes";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />
        <Eventos />
        <Projetos />
        <Simulador />
        <AreasAtendimento />
        <Diferenciais />
        <Certificacoes />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
};

export default Index;
