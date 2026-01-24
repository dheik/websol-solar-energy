import { MapPin, CheckCircle2 } from "lucide-react";

const cidades = [
  // Highlighted cities (requested by user)
  { name: "Américo Brasiliense", highlight: true },
  { name: "Araçoiaba da Serra", highlight: true },
  { name: "Araraquara", highlight: true },
  { name: "Barra Bonita", highlight: true },
  { name: "Bofete", highlight: true },
  { name: "Guariba", highlight: true },
  { name: "Matão", highlight: true },
  { name: "Mineiros do Tietê", highlight: true },
  { name: "Mirassol", highlight: true },
  { name: "Santa Lúcia", highlight: true },
  { name: "São Carlos", highlight: true },
  { name: "São José do Rio Preto", highlight: true },
  { name: "Sorocaba", highlight: true },
  { name: "Taquaritinga", highlight: true },
  { name: "Votorantim", highlight: true },

  // Nearby cities (standard)
  { name: "Ibaté", highlight: false },
  { name: "Rincão", highlight: false },
  { name: "Gavião Peixoto", highlight: false },
  { name: "Motuca", highlight: false },
  { name: "Ribeirão Preto", highlight: false },
];

const AreasAtendimento = () => {
  return (
    <section id="areas" className="py-24 bg-muted/50 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-flex items-center gap-2 bg-primary/10 text-primary font-semibold text-sm px-4 py-2 rounded-full mb-4">
            <MapPin className="w-4 h-4" />
            Cobertura Regional
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-deep-blue mb-4">
            Áreas de <span className="text-primary">Atendimento</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Atendemos Araraquara, região central do Estado de São Paulo e expandimos
            para todo o território nacional.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
          {/* Map Visualization */}
          <div className="relative">
            <div className="aspect-square bg-card rounded-3xl shadow-xl border border-border p-8 relative overflow-hidden">
              {/* Stylized Map Background */}
              <div className="absolute inset-0 opacity-10">
                <svg className="w-full h-full" viewBox="0 0 400 400">
                  <defs>
                    <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                      <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="0.5" className="text-deep-blue" />
                    </pattern>
                  </defs>
                  <rect width="100%" height="100%" fill="url(#grid)" />
                </svg>
              </div>

              {/* Circular representation */}
              <div className="absolute inset-8 flex items-center justify-center">
                {/* Outer ring - State coverage */}
                <div className="absolute w-full h-full rounded-full border-2 border-dashed border-primary/30" />

                {/* Middle ring - Regional */}
                <div className="absolute w-3/4 h-3/4 rounded-full border-2 border-primary/50 bg-primary/5" />

                {/* Inner ring - Core cities */}
                <div className="absolute w-1/2 h-1/2 rounded-full border-2 border-accent bg-accent/10" />

                {/* Center - Araraquara */}
                <div className="absolute w-20 h-20 rounded-full bg-accent flex items-center justify-center shadow-accent">
                  <div className="text-center">
                    <MapPin className="w-6 h-6 text-accent-foreground mx-auto" />
                    <span className="text-[10px] font-bold text-accent-foreground">AQA</span>
                  </div>
                </div>

                {/* City dots */}
                <div className="absolute w-3 h-3 rounded-full bg-primary top-1/4 left-1/3 shadow-glow" />
                <div className="absolute w-3 h-3 rounded-full bg-primary top-1/3 right-1/4 shadow-glow" />
                <div className="absolute w-2 h-2 rounded-full bg-primary/70 bottom-1/3 left-1/4" />
                <div className="absolute w-2 h-2 rounded-full bg-primary/70 bottom-1/4 right-1/3" />
              </div>

              {/* Legend */}
              <div className="absolute bottom-4 left-4 right-4 flex flex-wrap gap-4 justify-center text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-accent" />
                  <span className="text-muted-foreground">Sede</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-primary" />
                  <span className="text-muted-foreground">Região</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full border-2 border-dashed border-primary/50" />
                  <span className="text-muted-foreground">Estado SP</span>
                </div>
              </div>
            </div>
          </div>

          {/* Cities List */}
          <div>
            <h3 className="text-2xl font-bold text-deep-blue mb-6">
              Cidades Atendidas
            </h3>
            <div className="grid grid-cols-2 gap-3">
              {cidades.map((cidade) => (
                <div
                  key={cidade.name}
                  className={`flex items-center gap-3 p-3 rounded-xl transition-colors ${cidade.highlight
                    ? "bg-primary/10 text-primary font-semibold"
                    : "bg-card text-muted-foreground"
                    }`}
                >
                  <CheckCircle2 className={`w-5 h-5 ${cidade.highlight ? "text-primary" : "text-muted-foreground/50"}`} />
                  <span>{cidade.name}</span>
                </div>
              ))}
            </div>
            <p className="text-muted-foreground text-sm mt-6">
              E mais de 100 cidades no interior paulista! Entre em contato para verificar
              disponibilidade na sua região.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AreasAtendimento;
