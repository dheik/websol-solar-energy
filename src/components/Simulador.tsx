import { useState, useMemo } from "react";
import { Slider } from "@/components/ui/slider";
import { Button } from "@/components/ui/button";
import { Calculator, TrendingDown, Leaf, Zap, ArrowRight } from "lucide-react";
import { buildWhatsAppUrl, openExternalUrl } from "@/constants/company";
import { calculateSolarSimulation } from "@/lib/solarSimulation";

const formatCurrency = (value: number): string => {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
    minimumFractionDigits: 0,
  }).format(value);
};

const Simulador = () => {
  const [billValue, setBillValue] = useState<number[]>([400]);

  const calculations = useMemo(
    () => calculateSolarSimulation(billValue[0]),
    [billValue]
  );

  const openWhatsApp = () => {
    const message = `Olá Websol! Minha conta de luz é de aproximadamente ${formatCurrency(
      calculations.monthlyBill
    )} por mês. Gostaria de um orçamento personalizado!`;
    openExternalUrl(buildWhatsAppUrl(message));
  };

  return (
    <section
      id="simulador"
      className="py-20 md:py-24 bg-muted/50 border-t border-border"
    >
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary mb-3">
            Simulador de Economia
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-deep-blue tracking-tight mb-4">
            Calcule quanto você pode economizar
          </h2>
          <p className="text-muted-foreground text-base md:text-lg leading-relaxed">
            Ajuste o valor médio da sua conta de energia e veja a potência
            estimada, a economia anual e o tempo médio de retorno.
          </p>
        </div>

        {/* Simulator Card */}
        <div className="max-w-5xl mx-auto">
          <div className="bg-card rounded-2xl shadow-sm border border-border overflow-hidden">
            <div className="grid lg:grid-cols-2">
              {/* Slider Section */}
              <div className="p-6 sm:p-8 md:p-12 bg-deep-blue flex flex-col justify-between min-w-0">
                <div>
                  <h3 className="text-xl md:text-2xl font-bold text-white mb-2">
                    Valor médio da conta de luz
                  </h3>
                  <p className="text-white/70 text-sm md:text-base mb-10">
                    Arraste o controle abaixo para informar seu gasto mensal
                  </p>

                  {/* Bill Display */}
                  <div className="mb-8">
                    <div className="text-4xl md:text-5xl font-bold text-accent tracking-tight tabular-nums">
                      {formatCurrency(billValue[0])}
                    </div>
                    <span className="text-white/60 text-sm">por mês</span>
                  </div>

                  {/* Slider */}
                  <div className="mb-8">
                    <Slider
                      value={billValue}
                      onValueChange={setBillValue}
                      min={100}
                      max={5000}
                      step={50}
                      aria-label="Valor médio mensal da conta de luz"
                      className="[&_[role=slider]]:bg-accent [&_[role=slider]]:border-accent [&_[role=slider]]:w-6 [&_[role=slider]]:h-6 [&>.bg-primary]:bg-accent"
                    />
                    <div className="flex justify-between mt-3 text-white/50 text-xs md:text-sm tabular-nums">
                      <span>R$ 100</span>
                      <span>R$ 5.000</span>
                    </div>
                  </div>
                </div>

                {/* Quick Info */}
                <div className="pt-6 border-t border-white/15 flex items-center gap-2.5 text-white/80 text-sm">
                  <Zap className="w-4 h-4 text-accent shrink-0" />
                  <span>
                    Potência estimada do sistema:{" "}
                    <strong className="text-white tabular-nums">
                      {calculations.systemSize} kWp
                    </strong>
                  </span>
                </div>
              </div>

              {/* Results Section */}
              <div className="p-6 sm:p-8 md:p-12 flex flex-col justify-between min-w-0">
                <div>
                  <h3 className="text-lg md:text-xl font-bold text-deep-blue mb-6">
                    Resultado estimado
                  </h3>

                  <div className="space-y-4 mb-8">
                    {/* Yearly Savings */}
                    <div className="flex items-center gap-4 p-4 bg-muted/60 border border-border/70 rounded-xl">
                      <div className="w-11 h-11 bg-primary/10 rounded-lg flex items-center justify-center shrink-0">
                        <TrendingDown className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <div className="text-xs md:text-sm text-muted-foreground">
                          Economia anual estimada
                        </div>
                        <div className="text-xl md:text-2xl font-bold text-primary tabular-nums">
                          {formatCurrency(calculations.yearlySavings)}
                        </div>
                      </div>
                    </div>

                    {/* Payback */}
                    <div className="flex items-center gap-4 p-4 bg-muted/60 border border-border/70 rounded-xl">
                      <div className="w-11 h-11 bg-deep-blue/10 rounded-lg flex items-center justify-center shrink-0">
                        <Calculator className="w-5 h-5 text-deep-blue" />
                      </div>
                      <div>
                        <div className="text-xs md:text-sm text-muted-foreground">
                          Retorno do investimento
                        </div>
                        <div className="text-xl md:text-2xl font-bold text-deep-blue tabular-nums">
                          ~{calculations.paybackYears} anos
                        </div>
                      </div>
                    </div>

                    {/* CO2 Reduction */}
                    <div className="flex items-center gap-4 p-4 bg-muted/60 border border-border/70 rounded-xl">
                      <div className="w-11 h-11 bg-accent/10 rounded-lg flex items-center justify-center shrink-0">
                        <Leaf className="w-5 h-5 text-accent" />
                      </div>
                      <div>
                        <div className="text-xs md:text-sm text-muted-foreground">
                          Redução estimada de CO₂
                        </div>
                        <div className="text-xl md:text-2xl font-bold text-deep-blue tabular-nums">
                          {calculations.co2Reduction} ton/ano
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div>
                  <Button
                    variant="cta"
                    size="lg"
                    className="w-full group text-sm md:text-base py-4 h-auto whitespace-normal"
                    onClick={openWhatsApp}
                  >
                    <span>Solicitar Orçamento Personalizado</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform shrink-0" />
                  </Button>

                  <p className="text-xs text-muted-foreground text-center mt-3">
                    *Valores estimados. O dimensionamento final depende do perfil
                    de consumo e das condições do telhado.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Simulador;
