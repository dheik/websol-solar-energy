import { MapPin, Globe, Cpu, Smartphone, Award, Clock } from "lucide-react";

const diferenciais = [
  {
    icon: MapPin,
    title: "Atendimento Regional",
    description: "Foco em Araraquara e cidades vizinhas com suporte rápido e atendimento personalizado.",
    color: "primary",
  },
  {
    icon: Globe,
    title: "Cobertura Estadual",
    description: "Capacidade técnica para projetos em todo o Estado de São Paulo.",
    color: "accent",
  },
  {
    icon: Cpu,
    title: "Tecnologia de Ponta",
    description: "Equipamentos homologados pelo INMETRO e inversor de alta performance.",
    color: "primary",
  },
  {
    icon: Smartphone,
    title: "Monitoramento via App",
    description: "Acompanhe sua geração de energia em tempo real pelo celular.",
    color: "accent",
  },
  {
    icon: Award,
    title: "Instaladores Certificados",
    description: "Equipe técnica com certificações reconhecidas nacionalmente.",
    color: "primary",
  },
  {
    icon: Clock,
    title: "Instalação Rápida",
    description: "Projetos executados em até 30 dias após a aprovação.",
    color: "accent",
  },
];

const Diferenciais = () => {
  return (
    <section className="py-24 bg-background relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-accent/5 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block bg-primary/10 text-primary font-semibold text-sm px-4 py-2 rounded-full mb-4">
            Por que escolher a Websol?
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-deep-blue mb-4">
            Nossos Diferenciais
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Combinamos experiência regional com tecnologia de ponta para entregar 
            a melhor solução em energia solar.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {diferenciais.map((item, index) => (
            <div
              key={item.title}
              className="group bg-card rounded-2xl p-8 shadow-md hover:shadow-xl transition-all duration-300 border border-border hover:border-primary/30 hover:-translate-y-1"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Icon */}
              <div
                className={`inline-flex items-center justify-center w-14 h-14 rounded-xl mb-6 transition-transform duration-300 group-hover:scale-110 ${
                  item.color === "primary"
                    ? "bg-primary/10 text-primary"
                    : "bg-accent/10 text-accent"
                }`}
              >
                <item.icon className="w-7 h-7" />
              </div>

              {/* Content */}
              <h3 className="text-xl font-bold text-deep-blue mb-3">
                {item.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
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
