import { ArrowRight, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import AvaliacaoGoogle from "@/components/AvaliacaoGoogle";
import heroImage from "@/assets/hero-solar.jpg";

const Hero = () => {
  const scrollTo = (selector: string) => {
    const element = document.querySelector(selector);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="inicio"
      className="relative min-h-screen min-h-[100svh] flex items-center overflow-hidden"
    >
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="Instalação de painéis solares fotovoltaicos"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 gradient-hero" />
      </div>

      {/* Content Grid: Início à esquerda + Perfil Oficial no Google à direita */}
      <div className="relative z-10 container mx-auto px-4 sm:px-6 pt-28 sm:pt-32 lg:pt-36 pb-16 sm:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 xl:gap-12 items-center">
          {/* Coluna Esquerda: Mensagem Principal + Métricas */}
          <div className="lg:col-span-7 min-w-0">
            <div className="flex items-center gap-3 mb-5">
              <span className="h-px w-8 bg-accent shrink-0" aria-hidden="true" />
              <span className="text-white/85 text-xs sm:text-sm font-semibold uppercase tracking-[0.14em]">
                Engenharia Fotovoltaica · Araraquara e Todo o Brasil
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl xl:text-5xl 2xl:text-[3.35rem] font-bold text-white leading-[1.12] tracking-tight mb-5">
              Transforme sua conta de luz em{" "}
              <span className="text-accent">investimento</span> com energia solar.
            </h1>

            <p className="text-base sm:text-lg md:text-xl text-white/80 max-w-2xl leading-relaxed mb-8 sm:mb-10">
              Reduza seus custos com energia em até{" "}
              <strong className="font-semibold text-white">95%</strong> com
              projetos dimensionados sob medida, equipamentos homologados pelo
              INMETRO e equipe certificada.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3.5 mb-10 lg:mb-12">
              <Button
                variant="hero"
                size="lg"
                onClick={() => scrollTo("#simulador")}
                className="group h-12 sm:h-14 px-6 sm:px-8"
              >
                Simular Minha Economia
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button
                variant="hero-outline"
                size="lg"
                onClick={() => scrollTo("#projetos")}
                className="h-12 sm:h-14 px-6 sm:px-8"
              >
                Ver Projetos Realizados
              </Button>
            </div>

            {/* Metrics Bar */}
            <div className="border-t border-white/15 pt-7 grid grid-cols-1 sm:grid-cols-3 gap-5 sm:gap-6">
              <div className="sm:pr-4 sm:border-r sm:border-white/15">
                <div className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                  Até 95%
                </div>
                <div className="text-white/70 text-xs sm:text-sm mt-1">
                  Economia na conta de energia elétrica
                </div>
              </div>
              <div className="sm:pr-4 sm:border-r sm:border-white/15">
                <div className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                  200+
                </div>
                <div className="text-white/70 text-xs sm:text-sm mt-1">
                  Sistemas residenciais, comerciais e rurais
                </div>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                  12 anos
                </div>
                <div className="text-white/70 text-xs sm:text-sm mt-1">
                  Garantia dos módulos fotovoltaicos
                </div>
              </div>
            </div>
          </div>

          {/* Coluna Direita: Perfil Oficial no Google */}
          <div className="lg:col-span-5 min-w-0">
            <AvaliacaoGoogle />
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <button
        type="button"
        onClick={() => scrollTo("#eventos")}
        aria-label="Rolar para a próxima seção"
        className="hidden sm:flex absolute bottom-4 left-1/2 -translate-x-1/2 z-10 p-2 text-white/60 hover:text-white transition-colors"
      >
        <ChevronDown className="w-7 h-7" />
      </button>
    </section>
  );
};

export default Hero;
