import { ArrowRight, Zap, TrendingDown, Shield, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroImage from "@/assets/hero-solar.jpg";

const Hero = () => {
  const scrollToSimulator = () => {
    const element = document.querySelector("#simulador");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="inicio"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="Instalação de painéis solares"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 gradient-hero" />
      </div>

      {/* Floating Elements */}
      <div className="absolute top-1/4 left-10 w-64 h-64 bg-primary/10 rounded-full blur-3xl animate-pulse-slow" />
      <div className="absolute bottom-1/4 right-10 w-80 h-80 bg-accent/10 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: "2s" }} />

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 pt-24 pb-16">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-5 py-2 mb-8 animate-fade-in">
            <Zap className="w-4 h-4 text-accent" />
            <span className="text-white/90 text-sm font-medium">
              Transforme despesa em investimento energético
            </span>
          </div>

          {/* Main Heading */}
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6 animate-slide-up">
            Energia Solar{" "}
            <span className="text-accent">Limpa</span> e {" "}
            <span className="text-primary">Renovável</span>
          </h1>

          {/* Subtitle */}
          <p className="text-lg md:text-xl text-white/80 max-w-2xl mx-auto mb-10 animate-slide-up" style={{ animationDelay: "0.1s" }}>
            Reduza sua conta de luz em até{" "}
            <span className="font-bold text-accent">95%</span> com a tecnologia
            da Websol. Atendimento especializado para todo o Brasil.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16 animate-slide-up" style={{ animationDelay: "0.2s" }}>
            <Button
              variant="hero"
              size="xl"
              onClick={scrollToSimulator}
              className="group"
            >
              Simular Minha Economia Agora
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button
              variant="hero-outline"
              size="xl"
              onClick={() => document.querySelector("#projetos")?.scrollIntoView({ behavior: "smooth" })}
            >
              Ver Projetos Realizados
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-3xl mx-auto animate-slide-up" style={{ animationDelay: "0.3s" }}>
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
              <div className="flex items-center justify-center gap-2 mb-2">
                <TrendingDown className="w-6 h-6 text-primary" />
              </div>
              <div className="text-3xl font-bold text-white mb-1">Até 95%</div>
              <div className="text-white/70 text-sm">Economia na conta de luz</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
              <div className="flex items-center justify-center gap-2 mb-2">
                <Zap className="w-6 h-6 text-accent" />
              </div>
              <div className="text-3xl font-bold text-white mb-1">200+</div>
              <div className="text-white/70 text-sm">Projetos instalados</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
              <div className="flex items-center justify-center gap-2 mb-2">
                <Shield className="w-6 h-6 text-primary" />
              </div>
              <div className="text-3xl font-bold text-white mb-1">12 anos</div>
              <div className="text-white/70 text-sm">Garantia dos painéis</div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-4 w-full flex justify-center animate-bounce">
        <ChevronDown className="w-10 h-10 text-white/40 hover:text-white/60 transition-colors cursor-pointer" onClick={() => document.querySelector("#simulador")?.scrollIntoView({ behavior: "smooth" })} />
      </div>
    </section>
  );
};

export default Hero;
