import { useState, useMemo, useEffect, useCallback, type MouseEvent } from "react";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import {
  MapPin,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { buildWhatsAppUrl, openExternalUrl } from "@/constants/company";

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

type ProjectCategory = "Todos" | "Comercial" | "Residencial" | "Institucional";

interface Projeto {
  image: string;
  title: string;
  location: string;
  type: Exclude<ProjectCategory, "Todos">;
  power: string;
}

const projetos: Projeto[] = [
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
    title: "Residencial Tipuanas",
    location: "Araraquara",
    type: "Residencial",
    power: "6,20 kWp",
  },
  {
    image: projetoPqAtlanta,
    title: "Residencial Pq Atlanta",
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

const CATEGORIES: ProjectCategory[] = [
  "Todos",
  "Comercial",
  "Residencial",
  "Institucional",
];

interface VisibleProjectEntry {
  projeto: Projeto;
  realIndex: number;
}

const Projetos = () => {
  const [selectedCategory, setSelectedCategory] =
    useState<ProjectCategory>("Todos");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [isZoomed, setIsZoomed] = useState(false);
  const [zoomOrigin, setZoomOrigin] = useState({ x: 50, y: 50 });

  const filteredProjects = useMemo(() => {
    if (selectedCategory === "Todos") {
      return projetos;
    }
    return projetos.filter((projeto) => projeto.type === selectedCategory);
  }, [selectedCategory]);

  const handleSelectCategory = (category: ProjectCategory) => {
    setSelectedCategory(category);
    setCurrentIndex(0);
    setLightboxIndex(null);
    setIsZoomed(false);
  };

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % filteredProjects.length);
  };

  const prevSlide = () => {
    setCurrentIndex(
      (prev) => (prev - 1 + filteredProjects.length) % filteredProjects.length
    );
  };

  const openLightbox = (realIndex: number) => {
    setLightboxIndex(realIndex);
    setIsZoomed(false);
    setZoomOrigin({ x: 50, y: 50 });
  };

  const closeLightbox = () => {
    setLightboxIndex(null);
    setIsZoomed(false);
    setZoomOrigin({ x: 50, y: 50 });
  };

  const nextLightbox = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev + 1) % filteredProjects.length
    );
    setIsZoomed(false);
    setZoomOrigin({ x: 50, y: 50 });
  }, [filteredProjects.length]);

  const prevLightbox = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null
        ? null
        : (prev - 1 + filteredProjects.length) % filteredProjects.length
    );
    setIsZoomed(false);
    setZoomOrigin({ x: 50, y: 50 });
  }, [filteredProjects.length]);

  const updateZoomOrigin = (event: MouseEvent<HTMLImageElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;
    const x = Math.min(100, Math.max(0, ((event.clientX - rect.left) / rect.width) * 100));
    const y = Math.min(100, Math.max(0, ((event.clientY - rect.top) / rect.height) * 100));
    setZoomOrigin({ x, y });
  };

  const handleImageClick = (event: MouseEvent<HTMLImageElement>) => {
    if (!isZoomed) {
      updateZoomOrigin(event);
      setIsZoomed(true);
    } else {
      setIsZoomed(false);
      setZoomOrigin({ x: 50, y: 50 });
    }
  };

  const handleImageMouseMove = (event: MouseEvent<HTMLImageElement>) => {
    if (!isZoomed) return;
    updateZoomOrigin(event);
  };

  // Atalhos de teclado (setas esquerda/direita) quando o modal está aberto
  useEffect(() => {
    if (lightboxIndex === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight") {
        event.preventDefault();
        nextLightbox();
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        prevLightbox();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [lightboxIndex, nextLightbox, prevLightbox]);

  const handleSimulateWhatsApp = (projectTitle?: string) => {
    const message = projectTitle
      ? `Olá Websol! Vi o projeto "${projectTitle}" no site e gostaria de simular meu projeto de energia solar.`
      : "Olá Websol! Vi os projetos realizados no site e gostaria de simular meu projeto de energia solar.";
    openExternalUrl(buildWhatsAppUrl(message));
  };

  const visibleProjects = useMemo((): VisibleProjectEntry[] => {
    const count = Math.min(3, filteredProjects.length);
    const visible: VisibleProjectEntry[] = [];
    for (let i = 0; i < count; i++) {
      const realIndex = (currentIndex + i) % filteredProjects.length;
      visible.push({
        projeto: filteredProjects[realIndex],
        realIndex,
      });
    }
    return visible;
  }, [filteredProjects, currentIndex]);

  const getVisibilityClass = (index: number): string => {
    if (index === 1) return "hidden sm:flex";
    if (index === 2) return "hidden lg:flex";
    return "flex";
  };

  const hasNavigation = filteredProjects.length > 1;
  const activeLightboxProject =
    lightboxIndex !== null ? filteredProjects[lightboxIndex] ?? null : null;

  return (
    <section
      id="projetos"
      className="py-20 md:py-24 bg-background border-t border-border"
    >
      <div className="container mx-auto px-4 sm:px-6">
        {/* Section Header + Category Filters */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary mb-3">
              Portfólio
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-deep-blue tracking-tight mb-3">
              Projetos realizados
            </h2>
            <p className="text-muted-foreground text-base md:text-lg leading-relaxed">
              Instalações entregues pela Websol em residências, comércios e
              instituições de Araraquara e região. Toque em qualquer foto para
              ampliar.
            </p>
          </div>

          <div
            className="flex flex-wrap gap-2"
            role="group"
            aria-label="Filtrar projetos por categoria"
          >
            {CATEGORIES.map((category) => {
              const isActive = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => handleSelectCategory(category)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors border ${
                    isActive
                      ? "bg-deep-blue text-white border-deep-blue"
                      : "bg-card text-muted-foreground border-border hover:border-deep-blue/40 hover:text-deep-blue"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Carrossel com setas nas laterais */}
        <div className="relative sm:px-7">
          {hasNavigation && (
            <button
              type="button"
              onClick={prevSlide}
              aria-label="Projeto anterior"
              className="absolute left-2 sm:left-0 top-[38%] sm:top-1/2 -translate-y-1/2 z-10 w-11 h-11 sm:w-12 sm:h-12 bg-white/95 backdrop-blur-sm border border-border shadow-lg rounded-full flex items-center justify-center text-deep-blue hover:bg-primary hover:text-white hover:border-primary transition-colors"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {visibleProjects.map(({ projeto, realIndex }, index) => (
              <article
                key={`${projeto.title}-${projeto.location}-${realIndex}`}
                className={`${getVisibilityClass(
                  index
                )} group bg-card rounded-xl overflow-hidden border border-border shadow-sm hover:shadow-md hover:border-primary/40 transition-all duration-200 flex-col min-w-0`}
              >
                <button
                  type="button"
                  onClick={() => openLightbox(realIndex)}
                  aria-label={`Ampliar foto do projeto ${projeto.title} em ${projeto.location}`}
                  className="text-left flex flex-col flex-grow w-full cursor-zoom-in focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary"
                >
                  <div className="aspect-[4/3] w-full overflow-hidden bg-muted relative">
                    <img
                      src={projeto.image}
                      alt={`${projeto.title} em ${projeto.location}`}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <span className="absolute top-3 left-3 bg-deep-blue/90 text-white text-xs font-semibold px-3 py-1 rounded-md">
                      {projeto.power}
                    </span>
                    <span
                      aria-hidden="true"
                      className="absolute top-3 right-3 w-8 h-8 rounded-md bg-black/55 text-white flex items-center justify-center opacity-85 group-hover:opacity-100 group-hover:bg-primary transition-all"
                    >
                      <Maximize2 className="w-4 h-4" />
                    </span>
                  </div>

                  <div className="p-5 flex flex-col flex-grow w-full">
                    <span className="text-xs font-semibold uppercase tracking-wider text-primary mb-1">
                      {projeto.type}
                    </span>
                    <h3 className="text-lg font-bold text-deep-blue mb-2">
                      {projeto.title}
                    </h3>
                    <div className="mt-auto flex items-center gap-1.5 text-muted-foreground text-sm">
                      <MapPin className="w-4 h-4 shrink-0 text-muted-foreground/70" />
                      <span>{projeto.location}</span>
                    </div>
                  </div>
                </button>
              </article>
            ))}
          </div>

          {hasNavigation && (
            <button
              type="button"
              onClick={nextSlide}
              aria-label="Próximo projeto"
              className="absolute right-2 sm:right-0 top-[38%] sm:top-1/2 -translate-y-1/2 z-10 w-11 h-11 sm:w-12 sm:h-12 bg-white/95 backdrop-blur-sm border border-border shadow-lg rounded-full flex items-center justify-center text-deep-blue hover:bg-primary hover:text-white hover:border-primary transition-colors"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          )}
        </div>

        {/* Indicador discreto de posição */}
        {hasNavigation && (
          <div className="text-center mt-5">
            <span className="text-xs font-medium text-muted-foreground tabular-nums bg-muted px-3 py-1 rounded-full">
              {currentIndex + 1} / {filteredProjects.length}
            </span>
          </div>
        )}

        {/* CTA -> Direto para o WhatsApp */}
        <div className="mt-12 pt-8 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-muted-foreground text-sm md:text-base text-center sm:text-left">
            Quer dimensionar um sistema solar para sua casa, empresa ou
            propriedade rural?
          </p>
          <Button
            variant="cta"
            size="lg"
            className="w-full sm:w-auto shrink-0"
            onClick={() => handleSimulateWhatsApp()}
          >
            Simular meu projeto
          </Button>
        </div>
      </div>

      {/* Modal / Lightbox de Visualização Ampliada */}
      <DialogPrimitive.Root
        open={lightboxIndex !== null}
        onOpenChange={(open) => {
          if (!open) closeLightbox();
        }}
      >
        <DialogPrimitive.Portal>
          <DialogPrimitive.Overlay className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0" />
          <DialogPrimitive.Content
            className="fixed inset-0 z-50 flex flex-col justify-between p-3 sm:p-6 focus:outline-none"
            onClick={(e) => {
              if (e.target === e.currentTarget) {
                closeLightbox();
              }
            }}
          >
            {activeLightboxProject && lightboxIndex !== null && (
              <>
                {/* Barra Superior: Contador e Fechar */}
                <div className="flex items-center justify-between gap-3 max-w-6xl w-full mx-auto z-10">
                  <span className="text-white/85 text-xs sm:text-sm font-medium tabular-nums bg-white/10 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/15">
                    Foto {lightboxIndex + 1} de {filteredProjects.length}
                  </span>

                  <DialogPrimitive.Close
                    aria-label="Fechar visualização ampliada"
                    className="w-10 h-10 rounded-full bg-white/15 hover:bg-white/25 text-white border border-white/20 backdrop-blur-md flex items-center justify-center transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </DialogPrimitive.Close>
                </div>

                {/* Área Central da Foto + Setas Laterais */}
                <div
                  className="relative flex-1 min-h-0 w-full max-w-6xl mx-auto my-3 flex items-center justify-center"
                  onClick={(e) => {
                    if (e.target === e.currentTarget) {
                      closeLightbox();
                    }
                  }}
                >
                  {hasNavigation && (
                    <button
                      type="button"
                      onClick={prevLightbox}
                      aria-label="Foto anterior"
                      className="absolute left-1 sm:left-3 top-1/2 -translate-y-1/2 z-20 w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-black/60 hover:bg-primary text-white border border-white/20 backdrop-blur-md flex items-center justify-center transition-colors shadow-lg"
                    >
                      <ChevronLeft className="w-6 h-6" />
                    </button>
                  )}

                  <div className="max-h-full max-w-full overflow-hidden rounded-lg flex items-center justify-center">
                    <img
                      src={activeLightboxProject.image}
                      alt={`${activeLightboxProject.title} em ${activeLightboxProject.location}`}
                      onClick={handleImageClick}
                      onMouseMove={handleImageMouseMove}
                      style={{
                        transformOrigin: `${zoomOrigin.x}% ${zoomOrigin.y}%`,
                        transform: isZoomed ? "scale(1.85)" : "scale(1)",
                      }}
                      className={`max-h-[68vh] sm:max-h-[76vh] w-auto max-w-full object-contain rounded-lg shadow-2xl select-none transition-transform duration-200 ease-out ${
                        isZoomed ? "cursor-zoom-out" : "cursor-zoom-in"
                      }`}
                    />
                  </div>

                  {hasNavigation && (
                    <button
                      type="button"
                      onClick={nextLightbox}
                      aria-label="Próxima foto"
                      className="absolute right-1 sm:right-3 top-1/2 -translate-y-1/2 z-20 w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-black/60 hover:bg-primary text-white border border-white/20 backdrop-blur-md flex items-center justify-center transition-colors shadow-lg"
                    >
                      <ChevronRight className="w-6 h-6" />
                    </button>
                  )}
                </div>

                {/* Barra Inferior: Detalhes do Projeto + CTA */}
                <div className="max-w-4xl w-full mx-auto bg-white/10 backdrop-blur-md border border-white/15 rounded-xl p-4 sm:px-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 z-10">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <span className="text-xs font-semibold uppercase tracking-wider text-accent">
                        {activeLightboxProject.type}
                      </span>
                      <span className="text-white/40" aria-hidden="true">
                        ·
                      </span>
                      <span className="text-xs font-semibold bg-primary/90 text-white px-2.5 py-0.5 rounded">
                        {activeLightboxProject.power}
                      </span>
                    </div>
                    <DialogPrimitive.Title className="text-base sm:text-xl font-bold text-white truncate">
                      {activeLightboxProject.title}
                    </DialogPrimitive.Title>
                    <DialogPrimitive.Description className="flex items-center gap-1.5 text-white/75 text-xs sm:text-sm mt-0.5">
                      <MapPin className="w-3.5 h-3.5 shrink-0" />
                      <span>{activeLightboxProject.location}</span>
                    </DialogPrimitive.Description>
                  </div>

                  <Button
                    variant="cta"
                    size="default"
                    className="w-full sm:w-auto shrink-0"
                    onClick={() =>
                      handleSimulateWhatsApp(activeLightboxProject.title)
                    }
                  >
                    Quero um projeto assim
                  </Button>
                </div>
              </>
            )}
          </DialogPrimitive.Content>
        </DialogPrimitive.Portal>
      </DialogPrimitive.Root>
    </section>
  );
};

export default Projetos;
