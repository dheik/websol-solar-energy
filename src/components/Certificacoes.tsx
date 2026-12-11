import { ShieldCheck } from "lucide-react";
import certEcori from "@/assets/cert-ecori.png";
import certTotum from "@/assets/cert-totum.png";

const Certificacoes = () => {
  return (
    <section className="py-20 bg-deep-blue">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent mb-3">
            Credenciamento Técnico
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight mb-4">
            Certificações e homologações
          </h2>
          <p className="text-white/75 text-base md:text-lg leading-relaxed">
            Nossa equipe possui certificações reconhecidas nacionalmente,
            garantindo conformidade normativa e segurança em cada instalação.
          </p>
        </div>

        {/* Certificates Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Ecori Certificate */}
          <div className="bg-white/5 border border-white/15 rounded-xl p-7 flex flex-col items-center justify-center text-center">
            <div className="h-28 flex items-center justify-center w-full mb-4">
              <img
                src={certEcori}
                alt="Certificado Profissional Ecori"
                loading="lazy"
                className="max-h-full max-w-full object-contain"
              />
            </div>
            <p className="text-white font-semibold text-sm">
              Profissional Certificado Ecori
            </p>
          </div>

          {/* Totum Certificate */}
          <div className="bg-white/5 border border-white/15 rounded-xl p-7 flex flex-col items-center justify-center text-center">
            <div className="h-28 flex items-center justify-center w-full mb-4">
              <img
                src={certTotum}
                alt="Certificado Instituto Totum"
                loading="lazy"
                className="max-h-full max-w-full object-contain"
              />
            </div>
            <p className="text-white font-semibold text-sm">
              Instituto Totum Certificado
            </p>
          </div>

          {/* INMETRO */}
          <div className="bg-white/5 border border-white/15 rounded-xl p-7 flex flex-col items-center justify-center text-center">
            <div className="h-28 flex flex-col items-center justify-center w-full mb-4">
              <ShieldCheck className="w-12 h-12 text-primary mb-2" />
              <span className="text-white font-bold text-xl tracking-wide">
                INMETRO
              </span>
              <span className="text-white/60 text-xs mt-1">
                Equipamentos Homologados
              </span>
            </div>
            <p className="text-white font-semibold text-sm">
              Homologação INMETRO
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Certificacoes;
