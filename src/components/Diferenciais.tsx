import { MapPin, Globe, Cpu, Smartphone, Award, Clock } from "lucide-react";

const diferenciais = [
  {
    number: "01",
    icon: MapPin,
    title: "Atendimento Regional",
    description:
      "Base em Araraquara e atuação próxima nas cidades vizinhas, com suporte ágil e acompanhamento presencial.",
  },
  {
    number: "02",
    icon: Globe,
    title: "Cobertura Nacional",
    description:
      "Estrutura técnica e engenharia capacitada para executar projetos fotovoltaicos em todo o Brasil.",
  },
  {
    number: "03",
    icon: Cpu,
    title: "Tecnologia Homologada",
    description:
      "Equipamentos certificados pelo INMETRO e microinversores de alta eficiência e confiabilidade.",
  },
  {
    number: "04",
    icon: Smartphone,
    title: "Monitoramento em Tempo Real",
    description:
      "Acompanhe a geração e o desempenho do seu sistema diretamente pelo aplicativo no celular.",
  },
  {
    number: "05",
    icon: Award,
    title: "Instaladores Certificados",
    description:
      "Equipe técnica credenciada por instituições reconhecidas nacionalmente no setor solar.",
  },
  {
    number: "06",
    icon: Clock,
    title: "Entrega em Até 30 Dias",
    description:
      "Processo estruturado do projeto à homologação, com instalação rápida após aprovação.",
  },
];

const Diferenciais = () => {
  return (
    <section
      id="diferenciais"
      className="py-20 md:py-24 bg-muted/50 border-t border-border"
    >
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="max-w-2xl mb-14">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary mb-3">
            Por que escolher a Websol
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-deep-blue tracking-tight mb-4">
            Engenharia séria do projeto ao pós-venda
          </h2>
          <p className="text-muted-foreground text-base md:text-lg leading-relaxed">
            Combinamos experiência regional com tecnologia homologada para
            entregar segurança, previsibilidade e retorno financeiro real.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {diferenciais.map((item) => (
            <div
              key={item.title}
              className="group bg-card rounded-xl p-7 border border-border hover:border-primary/40 hover:shadow-md transition-all duration-200"
            >
              <div className="flex items-center justify-between mb-6">
                <div className="inline-flex items-center justify-center w-11 h-11 rounded-lg bg-primary/10 text-primary">
                  <item.icon className="w-5 h-5" />
                </div>
                <span className="text-xs font-semibold tracking-widest text-muted-foreground/60">
                  {item.number}
                </span>
              </div>

              <h3 className="text-lg font-bold text-deep-blue mb-2">
                {item.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Diferenciais;
