import { useState, useMemo, useEffect, useRef } from "react";
import {
  MapPin,
  ExternalLink,
  Phone,
  Globe,
  ArrowRight,
  Search,
  X,
  CheckCircle2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { COMPANY, buildWhatsAppUrl, openExternalUrl } from "@/constants/company";
import {
  SP_MUNICIPALITY_NAMES,
  BRAZILIAN_STATES,
} from "@/data/spAllCities";

const QUICK_SP_CITIES = [
  "Araraquara",
  "Américo Brasiliense",
  "São Carlos",
  "Matão",
  "Ribeirão Preto",
  "São José do Rio Preto",
  "Sorocaba",
  "Barra Bonita",
];

function normalizeText(value: string): string {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

const stateCitiesCache = new Map<string, string[]>([
  ["SP", SP_MUNICIPALITY_NAMES],
]);

const AreasAtendimento = () => {
  const [selectedUf, setSelectedUf] = useState("SP");
  const [cityInput, setCityInput] = useState("Araraquara");
  const [availableCities, setAvailableCities] = useState<string[]>(
    SP_MUNICIPALITY_NAMES
  );
  const [isLoadingCities, setIsLoadingCities] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const searchContainerRef = useRef<HTMLDivElement>(null);

  // Fecha o dropdown ao clicar fora
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        searchContainerRef.current &&
        !searchContainerRef.current.contains(event.target as Node)
      ) {
        setIsDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Carrega municípios da UF selecionada (SP instantâneo; demais estados via IBGE com cache)
  useEffect(() => {
    const cached = stateCitiesCache.get(selectedUf);
    if (cached) {
      setAvailableCities(cached);
      setIsLoadingCities(false);
      return;
    }

    const controller = new AbortController();
    setAvailableCities([]);
    setIsLoadingCities(true);

    fetch(
      `https://servicodados.ibge.gov.br/api/v1/localidades/estados/${selectedUf}/municipios?orderBy=nome`,
      { signal: controller.signal }
    )
      .then((res) => {
        if (!res.ok) throw new Error("Falha ao carregar municípios");
        return res.json() as Promise<Array<{ nome: string }>>;
      })
      .then((list) => {
        const names = list.map((item) => item.nome);
        stateCitiesCache.set(selectedUf, names);
        setAvailableCities(names);
      })
      .catch(() => {
        // Fallback seguro: o campo aceita digitação livre mesmo offline
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setIsLoadingCities(false);
        }
      });

    return () => controller.abort();
  }, [selectedUf]);

  const selectedStateObj = useMemo(
    () =>
      BRAZILIAN_STATES.find((st) => st.uf === selectedUf) ??
      BRAZILIAN_STATES[0],
    [selectedUf]
  );

  const filteredCities = useMemo(() => {
    if (availableCities.length === 0) return [];
    const q = normalizeText(cityInput);
    if (!q) return availableCities.slice(0, 40);

    const startsWith: string[] = [];
    const contains: string[] = [];
    for (const name of availableCities) {
      const normName = normalizeText(name);
      if (normName.startsWith(q)) {
        startsWith.push(name);
      } else if (normName.includes(q)) {
        contains.push(name);
      }
    }
    return [...startsWith, ...contains].slice(0, 40);
  }, [availableCities, cityInput]);

  const handleStateChange = (newUf: string) => {
    setSelectedUf(newUf);
    setCityInput(newUf === "SP" ? "Araraquara" : "");
    setIsDropdownOpen(false);
  };

  const handleSelectCity = (cityName: string) => {
    setCityInput(cityName);
    setIsDropdownOpen(false);
  };

  const trimmedCity = cityInput.trim();
  const isHeadquarters =
    selectedUf === "SP" && normalizeText(trimmedCity) === "araraquara";

  const locationSummary = trimmedCity
    ? `${trimmedCity} — ${selectedUf}`
    : `${selectedStateObj.name} (${selectedUf})`;

  const ctaLabel = trimmedCity
    ? `Orçamento para ${trimmedCity} - ${selectedUf}`
    : `Orçamento para ${selectedStateObj.name} (${selectedUf})`;

  const handleRequestQuote = () => {
    const targetLocation = trimmedCity
      ? `${trimmedCity} - ${selectedUf}`
      : `${selectedStateObj.name} (${selectedUf})`;

    openExternalUrl(
      buildWhatsAppUrl(
        `Olá Websol! Sou de ${targetLocation} e gostaria de solicitar um orçamento de energia solar.`
      )
    );
  };

  return (
    <section
      id="areas"
      className="py-20 md:py-24 bg-background border-t border-border"
    >
      <div className="container mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary mb-3">
            Cobertura Regional e Nacional
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-deep-blue tracking-tight mb-4">
            Áreas de atendimento
          </h2>
          <p className="text-muted-foreground text-base md:text-lg leading-relaxed">
            Com sede em Araraquara, atendemos todos os municípios do Estado de
            São Paulo e realizamos projetos fotovoltaicos em todo o Brasil.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 items-stretch">
          {/* Coluna Esquerda: Sede Administrativa e Técnica */}
          <div className="lg:col-span-5 bg-card rounded-2xl border border-border shadow-sm p-6 sm:p-8 flex flex-col justify-between min-w-0">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-accent mb-4">
                <MapPin className="w-4 h-4" />
                <span>Sede Administrativa e Técnica</span>
              </div>

              <h3 className="text-2xl font-bold text-deep-blue mb-2">
                Araraquara — SP
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                {COMPANY.address}
              </p>

              <div className="space-y-4 py-6 border-y border-border mb-6">
                <div className="flex items-start gap-3">
                  <Globe className="w-5 h-5 text-primary mt-0.5 shrink-0" />
                  <div>
                    <div className="font-semibold text-deep-blue text-sm">
                      Interior Paulista e Todo o Brasil
                    </div>
                    <p className="text-xs text-muted-foreground mt-0.5 leading-relaxed">
                      Atuação próxima em Araraquara e região central de SP, além
                      de capacidade técnica para projetos residenciais,
                      comerciais, industriais e rurais em qualquer estado.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-primary mt-0.5 shrink-0" />
                  <div>
                    <div className="font-semibold text-deep-blue text-sm">
                      Atendimento Direto
                    </div>
                    <a
                      href={COMPANY.phoneHref}
                      className="text-xs text-primary hover:underline mt-0.5 inline-block"
                    >
                      {COMPANY.phoneDisplay}
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <a
              href={COMPANY.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-semibold text-deep-blue hover:text-primary transition-colors"
            >
              Ver localização no Google Maps
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>

          {/* Coluna Direita: Pesquisa de Cidades de Todo o Brasil + Orçamento */}
          <div className="lg:col-span-7 bg-card rounded-2xl border border-border shadow-sm p-6 sm:p-8 flex flex-col justify-between min-w-0">
            <div>
              <h3 className="text-xl sm:text-2xl font-bold text-deep-blue mb-2">
                Solicite um orçamento para sua cidade
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                Selecione seu estado e pesquise sua cidade para falar
                diretamente com nossa equipe técnica pelo WhatsApp.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 mb-5">
                {/* Estado (UF) */}
                <div className="sm:col-span-5">
                  <label
                    htmlFor="coverage-state-select"
                    className="block text-xs font-semibold text-deep-blue mb-1.5"
                  >
                    Estado (UF)
                  </label>
                  <select
                    id="coverage-state-select"
                    value={selectedUf}
                    onChange={(e) => handleStateChange(e.target.value)}
                    className="w-full h-11 px-3 rounded-lg border border-border bg-background text-sm text-deep-blue focus:outline-none focus:ring-2 focus:ring-primary"
                  >
                    {BRAZILIAN_STATES.map((st) => (
                      <option key={st.uf} value={st.uf}>
                        {st.name} ({st.uf})
                      </option>
                    ))}
                  </select>
                </div>

                {/* Cidade com Autocompletar */}
                <div
                  ref={searchContainerRef}
                  className="sm:col-span-7 relative"
                >
                  <label
                    htmlFor="coverage-city-search"
                    className="block text-xs font-semibold text-deep-blue mb-1.5"
                  >
                    Cidade
                  </label>
                  <div className="relative">
                    <Search
                      className="w-4 h-4 text-muted-foreground absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                      aria-hidden="true"
                    />
                    <input
                      id="coverage-city-search"
                      type="text"
                      value={cityInput}
                      onFocus={() => setIsDropdownOpen(true)}
                      onChange={(e) => {
                        setCityInput(e.target.value);
                        setIsDropdownOpen(true);
                      }}
                      placeholder={
                        isLoadingCities
                          ? "Carregando cidades..."
                          : `Digite sua cidade em ${selectedUf}...`
                      }
                      autoComplete="off"
                      className="w-full h-11 pl-10 pr-9 rounded-lg border border-border bg-background text-sm text-deep-blue placeholder:text-muted-foreground/70 focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                    {cityInput && (
                      <button
                        type="button"
                        aria-label="Limpar cidade"
                        onClick={() => {
                          setCityInput("");
                          setIsDropdownOpen(true);
                        }}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-deep-blue"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    )}
                  </div>

                  {isDropdownOpen && filteredCities.length > 0 && (
                    <ul
                      role="listbox"
                      aria-label={`Cidades de ${selectedStateObj.name}`}
                      className="absolute left-0 right-0 top-full mt-1.5 max-h-56 overflow-y-auto bg-white border border-border rounded-xl shadow-lg z-30 py-1"
                    >
                      {filteredCities.map((cityName) => {
                        const isSelected =
                          normalizeText(cityInput) === normalizeText(cityName);
                        return (
                          <li key={cityName}>
                            <button
                              type="button"
                              role="option"
                              aria-selected={isSelected}
                              onClick={() => handleSelectCity(cityName)}
                              className={`w-full text-left px-3.5 py-2 text-sm hover:bg-muted transition-colors truncate ${
                                isSelected
                                  ? "bg-primary/10 text-deep-blue font-semibold"
                                  : "text-deep-blue"
                              }`}
                            >
                              {cityName}
                            </button>
                          </li>
                        );
                      })}
                    </ul>
                  )}
                </div>
              </div>

              {/* Atalhos rápidos quando o estado selecionado é SP */}
              {selectedUf === "SP" && (
                <div className="mb-6">
                  <span className="block text-xs text-muted-foreground mb-2">
                    Acesso rápido — polos regionais em SP:
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {QUICK_SP_CITIES.map((quickCity) => {
                      const isCurrent =
                        normalizeText(cityInput) === normalizeText(quickCity);
                      return (
                        <button
                          key={quickCity}
                          type="button"
                          onClick={() => handleSelectCity(quickCity)}
                          className={`px-2.5 py-1 rounded-md text-xs font-medium border transition-colors ${
                            isCurrent
                              ? "bg-primary/15 border-primary/40 text-deep-blue font-semibold"
                              : "bg-muted/50 border-border text-muted-foreground hover:text-deep-blue hover:border-deep-blue/30"
                          }`}
                        >
                          {quickCity}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* Resumo da Localidade + CTA Direto para o WhatsApp */}
            <div className="pt-5 border-t border-border flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-start gap-2.5 min-w-0">
                <CheckCircle2 className="w-5 h-5 text-primary mt-0.5 shrink-0" />
                <div className="min-w-0">
                  <div className="font-bold text-deep-blue text-sm sm:text-base truncate">
                    {locationSummary}
                  </div>
                  <div className="text-xs text-muted-foreground">
                    {isHeadquarters
                      ? "Sede Websol — atendimento presencial e instalação rápida"
                      : selectedUf === "SP"
                        ? "Atendimento em todo o Estado de São Paulo"
                        : "Cobertura nacional Websol com engenharia especializada"}
                  </div>
                </div>
              </div>

              <Button
                variant="cta"
                size="lg"
                className="w-full sm:w-auto shrink-0"
                onClick={handleRequestQuote}
              >
                {ctaLabel}
                <ArrowRight className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AreasAtendimento;
