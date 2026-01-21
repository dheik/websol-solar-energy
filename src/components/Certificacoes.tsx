import { Award, ShieldCheck } from "lucide-react";
import certEcori from "@/assets/cert-ecori.png";
import certTotum from "@/assets/cert-totum.png";

const Certificacoes = () => {
  return (
    <section className="py-20 bg-deep-blue relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-accent/10 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-12">
          <span className="inline-flex items-center gap-2 bg-white/10 text-white font-semibold text-sm px-4 py-2 rounded-full mb-4">
            <Award className="w-4 h-4" />
            Credenciamento
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Certificações e <span className="text-accent">Credenciamentos</span>
          </h2>
          <p className="text-white/70 text-lg max-w-2xl mx-auto">
            Nossa equipe possui certificações reconhecidas nacionalmente, 
            garantindo qualidade e segurança em todos os projetos.
          </p>
        </div>

        {/* Certificates Grid */}
        <div className="flex flex-wrap justify-center items-center gap-8 lg:gap-16">
          {/* Ecori Certificate */}
          <div className="group bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 hover:bg-white/10 transition-all duration-300">
            <img
              src={certEcori}
              alt="Certificado Profissional Ecori"
              className="h-32 md:h-40 w-auto object-contain mx-auto group-hover:scale-105 transition-transform duration-300"
            />
            <p className="text-white/80 text-center mt-4 text-sm font-medium">
              Profissional Certificado Ecori
            </p>
          </div>

          {/* Totum Certificate */}
          <div className="group bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 hover:bg-white/10 transition-all duration-300">
            <img
              src={certTotum}
              alt="Certificado Instituto Totum"
              className="h-32 md:h-40 w-auto object-contain mx-auto group-hover:scale-105 transition-transform duration-300"
            />
            <p className="text-white/80 text-center mt-4 text-sm font-medium">
              Instituto Totum Certificado
            </p>
          </div>

          {/* Additional badge */}
          <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8">
            <div className="w-32 h-32 md:w-40 md:h-40 flex items-center justify-center">
              <div className="text-center">
                <ShieldCheck className="w-16 h-16 text-primary mx-auto mb-2" />
                <span className="text-white font-bold text-lg">INMETRO</span>
                <p className="text-white/60 text-xs mt-1">Equipamentos Homologados</p>
              </div>
            </div>
            <p className="text-white/80 text-center mt-4 text-sm font-medium">
              Homologação INMETRO
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Certificacoes;
