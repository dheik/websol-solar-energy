import { useMemo, type ReactNode } from "react";
import { Calendar, MapPin, Gift, CheckCircle, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import eventoImage from "@/assets/evento.jpeg";
import { openExternalUrl } from "@/constants/company";

interface Giveaway {
  text: string;
  sponsor: string;
}

interface EventoItem {
  id: string;
  title: string;
  dateISO: string;
  date: string;
  locationTitle: string;
  locationDetails: string;
  description: ReactNode[];
  image: string;
  formLink: string;
  giveaways: Giveaway[];
}

const eventosData: EventoItem[] = [
  {
    id: "energia-solar-tudo-igual",
    title: "Energia Solar é tudo Igual?",
    dateISO: "2026-06-25T19:00:00-03:00",
    date: "25/06/2026 (Quinta-Feira) às 19:00h",
    locationTitle: "Openhouse - Rua Henrique Lupo, 1744",
    locationDetails: "V. Harmonia, Araraquara - SP",
    description: [
      <>
        A <strong className="text-deep-blue">Websol</strong>, em parceria com a{" "}
        <strong className="text-deep-blue">Openhouse</strong>, tem a honra de
        convidar você para um evento exclusivo sobre Energia Solar Fotovoltaica.
      </>,
      "Venha conhecer as principais novidades do mercado, tecnologias inovadoras, oportunidades de economia na conta de energia e soluções sustentáveis. Será um momento de muito aprendizado, networking e troca de experiências com especialistas do setor!",
      "Além de muito conteúdo, concorra a sorteios exclusivos preparados especialmente para quem estiver presente.",
    ],
    image: eventoImage,
    formLink: "https://forms.gle/4LkVVP4jojmdA6vCA",
    giveaways: [
      { text: "Bolo de 1kg", sponsor: "Panificadora Vitória" },
      { text: "Caixa de Heineken 350ml", sponsor: "Supermercado Belinelli" },
      { text: "Vale-compra de R$ 150,00", sponsor: "Açougue do Marquinho" },
      { text: "Kits com garrafa, agenda e mochila", sponsor: "Ecori/APsystems" },
      { text: "4 balanceamentos e 1 alinhamento 3D", sponsor: "Teciano Auto Center" },
    ],
  },
];

const Eventos = () => {
  const { upcomingEvents, pastEvents } = useMemo(() => {
    const now = new Date();
    return {
      upcomingEvents: eventosData.filter((e) => new Date(e.dateISO) > now),
      pastEvents: eventosData.filter((e) => new Date(e.dateISO) <= now),
    };
  }, []);

  return (
    <section
      id="eventos"
      className="py-20 md:py-24 bg-background border-t border-border"
    >
      <div className="container mx-auto px-4">
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary mb-3">
            Agenda Websol
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-deep-blue tracking-tight mb-3">
            Eventos e encontros técnicos
          </h2>
          <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
            Acompanhe nossas próximas palestras sobre energia fotovoltaica e
            confira os encontros já realizados.
          </p>
        </div>

        {/* Estado vazio compacto quando não há eventos futuros */}
        {upcomingEvents.length === 0 && (
          <div className="mb-14">
            <div className="bg-muted/50 border border-border rounded-xl p-6 md:p-8 flex flex-col sm:flex-row items-start sm:items-center gap-5">
              <div className="bg-card border border-border w-12 h-12 rounded-lg flex items-center justify-center shrink-0">
                <Calendar size={22} className="text-deep-blue" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-deep-blue mb-1">
                  Novas datas em breve
                </h3>
                <p className="text-muted-foreground text-sm md:text-base">
                  No momento não há palestras com inscrições abertas. Acompanhe
                  nossas redes sociais para saber primeiro sobre os próximos
                  encontros.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Próximos Eventos */}
        {upcomingEvents.length > 0 && (
          <div className="mb-16">
            <h3 className="text-xl font-bold text-deep-blue mb-6 border-l-4 border-primary pl-4">
              Próximo Evento
            </h3>

            {upcomingEvents.map((evento) => (
              <div
                key={evento.id}
                className="bg-card rounded-2xl shadow-sm overflow-hidden border border-border mb-10"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12">
                  {/* Imagem do Evento */}
                  <div className="relative h-72 sm:h-96 lg:h-auto lg:col-span-5 overflow-hidden bg-muted/50 border-b lg:border-b-0 lg:border-r border-border flex items-center justify-center p-6 lg:p-10">
                    <img
                      src={evento.image}
                      alt={evento.title}
                      loading="lazy"
                      className="w-full h-full object-contain"
                    />
                  </div>

                  {/* Detalhes do Evento */}
                  <div className="p-8 md:p-10 flex flex-col justify-center lg:col-span-7">
                    <h4 className="text-2xl font-bold text-deep-blue mb-4">
                      {evento.title}
                    </h4>

                    <div className="mb-6 space-y-3">
                      {evento.description.map((paragrafo, index) => (
                        <p
                          key={index}
                          className="text-muted-foreground text-base leading-relaxed"
                        >
                          {paragrafo}
                        </p>
                      ))}
                    </div>

                    <div className="space-y-4 mb-6">
                      <div className="flex items-start gap-3">
                        <div className="bg-primary/10 p-2.5 rounded-lg text-primary shrink-0">
                          <Calendar size={20} />
                        </div>
                        <div>
                          <h5 className="font-semibold text-deep-blue text-sm">
                            Data e Horário
                          </h5>
                          <p className="text-muted-foreground text-sm">
                            {evento.date}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-start gap-3">
                        <div className="bg-primary/10 p-2.5 rounded-lg text-primary shrink-0">
                          <MapPin size={20} />
                        </div>
                        <div>
                          <h5 className="font-semibold text-deep-blue text-sm">
                            Local
                          </h5>
                          <p className="text-muted-foreground text-sm">
                            {evento.locationTitle}
                          </p>
                          <p className="text-muted-foreground/80 text-xs">
                            {evento.locationDetails}
                          </p>
                        </div>
                      </div>
                    </div>

                    {evento.giveaways.length > 0 && (
                      <div className="mb-8">
                        <div className="flex items-center gap-2 mb-3">
                          <Gift className="text-primary" size={20} />
                          <h5 className="text-base font-bold text-deep-blue">
                            Sorteios Exclusivos
                          </h5>
                        </div>
                        <ul className="space-y-2">
                          {evento.giveaways.map((giveaway, idx) => (
                            <li
                              key={idx}
                              className="flex items-start gap-2.5 text-sm"
                            >
                              <CheckCircle
                                className="text-primary mt-0.5 shrink-0"
                                size={16}
                              />
                              <span className="text-muted-foreground">
                                <strong className="text-deep-blue">
                                  {giveaway.text}
                                </strong>{" "}
                                ({giveaway.sponsor})
                              </span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    <div className="mt-auto pt-6 border-t border-border flex flex-col sm:flex-row items-center gap-4">
                      <Button
                        variant="cta"
                        size="lg"
                        className="w-full sm:w-auto"
                        onClick={() => openExternalUrl(evento.formLink)}
                      >
                        Garantir Minha Vaga
                        <ExternalLink size={18} />
                      </Button>
                      <p className="text-xs text-muted-foreground">
                        Inscrição gratuita pelo formulário oficial.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Eventos Passados */}
        {pastEvents.length > 0 && (
          <div>
            <h3 className="text-xl font-bold text-deep-blue mb-6 border-l-4 border-border pl-4">
              Eventos Realizados
            </h3>
            <div className="relative sm:px-10">
              <Carousel opts={{ align: "start" }} className="w-full">
                <CarouselContent className="-ml-4 py-2">
                  {pastEvents.map((evento) => (
                    <CarouselItem
                      key={evento.id}
                      className="pl-4 md:basis-1/2 lg:basis-1/3"
                    >
                      <article className="bg-card rounded-xl shadow-sm border border-border overflow-hidden h-full flex flex-col">
                        <div className="h-60 bg-muted/50 overflow-hidden relative flex items-center justify-center p-3">
                          <img
                            src={evento.image}
                            alt={evento.title}
                            loading="lazy"
                            className="max-h-full max-w-full object-contain"
                          />
                          <span className="absolute top-3 right-3 bg-deep-blue/85 text-white text-xs font-medium px-2.5 py-1 rounded-md">
                            Realizado
                          </span>
                        </div>

                        <div className="p-5 flex-grow">
                          <h4
                            className="font-bold text-base text-deep-blue mb-3 line-clamp-1"
                            title={evento.title}
                          >
                            {evento.title}
                          </h4>

                          <div className="space-y-2">
                            <div className="flex items-center gap-2 text-sm text-muted-foreground">
                              <Calendar size={15} className="shrink-0" />
                              <span>{evento.date.split(" às ")[0]}</span>
                            </div>
                            <div className="flex items-center gap-2 text-sm text-muted-foreground">
                              <MapPin size={15} className="shrink-0" />
                              <span className="truncate">
                                {evento.locationTitle}
                              </span>
                            </div>
                          </div>
                        </div>
                      </article>
                    </CarouselItem>
                  ))}
                </CarouselContent>
                {pastEvents.length > 1 && (
                  <>
                    <CarouselPrevious className="hidden sm:flex -left-2 md:-left-10" />
                    <CarouselNext className="hidden sm:flex -right-2 md:-right-10" />
                  </>
                )}
              </Carousel>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default Eventos;
