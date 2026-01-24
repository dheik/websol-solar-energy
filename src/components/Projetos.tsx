import { useState } from "react";
import { MapPin, Building2, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";

import projetoBelinelli from "@/assets/projeto-belinelli.jpg";
import projetoClinica from "@/assets/projeto-clinica.jpeg";
import projetoUfefa from "@/assets/projeto-ufefa.jpg";
import projetoPanificadora from "@/assets/projeto-panificadora.jpg";
import projetoAcougue from "@/assets/projeto-acougue.webp";
import projetoBarraBonita from "@/assets/projeto-barra-bonita.jpg";
import projetoResidencialTipuanas from "@/assets/projeto-residencial-aqa.jpeg";
import projetoPqAtlanta from "@/assets/projeto-residencial-pq-atlanta.jpeg";
import projetoComercialLoterica from "@/assets/projeto-loterica-americo.jpeg";
import projetoComercialIndustria from "@/assets/projeto-industria-americo.jpeg";
import projetoAquarelaComercial from "@/assets/projeto-aquarela-araraquara.jpeg";
import projetoPaoDeQueijo from "@/assets/projeto-paodequeijo-americo.jpeg";

const projetos = [
  {
    image: projetoBelinelli,
    title: "Supermercado Belinelli",
    location: "Américo Brasiliense",
    type: "Comercial",
    power: "143,64 kWp",
  },
  {
    image: projetoClinica,
    title: "Clínica Margonar",
    location: "Araraquara",
    type: "Comercial",
    power: "7,98 kWp",
  },
  {
    image: projetoUfefa,
    title: "UDEFA",
    location: "Araraquara",
    type: "Institucional",
    power: "25,2 kWp",
  },
  {
    image: projetoPanificadora,
    title: "Panificadora Vitória",
    location: "Américo Brasiliense",
    type: "Comercial",
    power: "66 kWp",
  },
  {
    image: projetoAcougue,
    title: "Açougue do Marquinho",
    location: "Américo Brasiliense",
    type: "Comercial",
    power: "23,76 kWp",
  },
  {
    image: projetoBarraBonita,
    title: "Residência",
    location: "Barra Bonita",
    type: "Residencial",
    power: "2,34 kWp",
  },

  {
    image: projetoResidencialTipuanas,
    title: "Residêncial Tipuanas",
    location: "Araraquara",
    type: "Residencial",
    power: "6,20 kWp",
  },
  {
    image: projetoPqAtlanta,
    title: "Residêncial Pq Atlanta",
    location: "Araraquara",
    type: "Residencial",
    power: "3,72 kWp",
  },
  {
    image: projetoComercialLoterica,
    title: "Lotérica",
    location: "Américo Brasiliense",
    type: "Comercial",
    power: "5,58 kWp",
  },
  {
    image: projetoComercialIndustria,
    title: "Indústria",
    location: "Américo Brasiliense",
    type: "Comercial",
    power: "27,72 kWp",
  },
  {
    image: projetoAquarelaComercial,
    title: "Aquarela",
    location: "Araraquara",
    type: "Comercial",
    power: "39,90 kWp",
  },
  {
    image: projetoPaoDeQueijo,
    title: "Pão de Queijo",
    location: "Américo Brasiliense",
    type: "Comercial",
    power: "39,24 kWp",
  },
];

const Projetos = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % projetos.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + projetos.length) % projetos.length);
  };

  const getVisibleProjects = () => {
    const visible = [];
    for (let i = 0; i < 3; i++) {
      visible.push(projetos[(currentIndex + i) % projetos.length]);
    }
    return visible;
  };

  return (
    <section id="projetos" className="py-24 bg-background relative overflow-hidden">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-flex items-center gap-2 bg-primary/10 text-primary font-semibold text-sm px-4 py-2 rounded-full mb-4">
            <Building2 className="w-4 h-4" />
            Portfólio
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-deep-blue mb-4">
            Projetos <span className="text-primary">Realizados</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Conheça alguns dos projetos que a Websol já realizou na região de
            Araraquara e interior paulista.
          </p>
        </div>

        {/* Desktop Carousel */}
        <div className="hidden md:block relative">
          <div className="grid grid-cols-3 gap-6">
            {getVisibleProjects().map((projeto, index) => (
              <div
                key={`${projeto.title}-${index}`}
                className="group relative rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300"
              >
                {/* Image */}
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={projeto.image}
                    alt={projeto.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>

                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-deep-blue/90 via-deep-blue/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-300" />

                {/* Content */}
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="bg-accent/90 text-accent-foreground text-xs font-semibold px-3 py-1 rounded-full">
                      {projeto.type}
                    </span>
                    <span className="bg-primary/90 text-primary-foreground text-xs font-semibold px-3 py-1 rounded-full">
                      {projeto.power}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-white mb-1">
                    {projeto.title}
                  </h3>
                  <div className="flex items-center gap-1 text-white/80 text-sm">
                    <MapPin className="w-4 h-4" />
                    {projeto.location}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Navigation Buttons */}
          <button
            onClick={prevSlide}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 w-12 h-12 bg-card shadow-lg rounded-full flex items-center justify-center text-deep-blue hover:bg-primary hover:text-primary-foreground transition-colors"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <button
            onClick={nextSlide}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 w-12 h-12 bg-card shadow-lg rounded-full flex items-center justify-center text-deep-blue hover:bg-primary hover:text-primary-foreground transition-colors"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>

        {/* Mobile View */}
        <div className="md:hidden">
          <div className="relative rounded-2xl overflow-hidden shadow-lg">
            <div className="aspect-[4/3] overflow-hidden">
              <img
                src={projetos[currentIndex].image}
                alt={projetos[currentIndex].title}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-deep-blue/90 via-deep-blue/20 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-5">
              <div className="flex items-center gap-2 mb-2">
                <span className="bg-accent/90 text-accent-foreground text-xs font-semibold px-3 py-1 rounded-full">
                  {projetos[currentIndex].type}
                </span>
                <span className="bg-primary/90 text-primary-foreground text-xs font-semibold px-3 py-1 rounded-full">
                  {projetos[currentIndex].power}
                </span>
              </div>
              <h3 className="text-lg font-bold text-white mb-1">
                {projetos[currentIndex].title}
              </h3>
              <div className="flex items-center gap-1 text-white/80 text-sm">
                <MapPin className="w-4 h-4" />
                {projetos[currentIndex].location}
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between mt-6 px-4">
            <button
              onClick={prevSlide}
              className="w-12 h-12 bg-white shadow-md rounded-full flex items-center justify-center text-deep-blue hover:bg-primary hover:text-white transition-colors active:scale-95"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <span className="text-sm font-medium text-muted-foreground bg-accent/10 px-4 py-1 rounded-full">
              {currentIndex + 1} / {projetos.length}
            </span>
            <button
              onClick={nextSlide}
              className="w-12 h-12 bg-white shadow-md rounded-full flex items-center justify-center text-deep-blue hover:bg-primary hover:text-white transition-colors active:scale-95"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <Button
            variant="outline"
            size="lg"
            onClick={() => document.querySelector("#simulador")?.scrollIntoView({ behavior: "smooth" })}
          >
            Quero um projeto como esses
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Projetos;
