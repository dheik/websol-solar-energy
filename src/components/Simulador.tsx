import { useState, useMemo } from "react";
import { Slider } from "@/components/ui/slider";
import { Button } from "@/components/ui/button";
import { Calculator, TrendingDown, Leaf, Zap, ArrowRight } from "lucide-react";

const Simulador = () => {
  const [billValue, setBillValue] = useState([400]);

  const calculations = useMemo(() => {
    const monthlyBill = billValue[0];

    // 1. Defina as "Constantes da Realidade" (Araraquara/SP)
    const TARIFF = 0.95; // R$/kWh (CPFL Paulista)
    const HSP = 4.85; // kWh/m².dia (Araraquara)
    const PR = 0.75; // Performance Ratio (75%)

    // 2. Descobrir o Consumo em kWh
    const monthlyConsumptionKWh = monthlyBill / TARIFF;

    // 3. Dimensionamento do Sistema (kWp)
    // Formula: Potência = Consumo / (HSP * 30 * PR)
    // Denominator = 4.85 * 30 * 0.75 = 109.125
    const systemSize = monthlyConsumptionKWh / (HSP * 30 * PR);

    // 4. Custo Estimado (CAPEX)
    let pricePerKwp;
    if (systemSize < 4) {
      pricePerKwp = 3800;
    } else if (systemSize < 8) {
      pricePerKwp = 3200;
    } else {
      pricePerKwp = 2900;
    }

    const investmentCost = systemSize * pricePerKwp;

    // Calculate estimated generation and savings
    // Generation = Potência * HSP * 30 * PR (Should match monthlyConsumptionKWh roughly)
    const monthlyGeneration = systemSize * HSP * 30 * PR;
    const monthlySavings = monthlyGeneration * TARIFF;

    const yearlySavings = monthlySavings * 12;

    // Payback
    const paybackYears = investmentCost / yearlySavings;

    // CO2 Reduction (factor ~0.4kg/kWh is common in Brazil, old code used bill value which was wrong)
    // Let's use 0.084 tons/MWh or something standard, or just keep it simple.
    // 1 kWh = ~0.1kg CO2 (conservative for clean grid) to ~0.4kg.
    // Let's use 0.1kg per kWh for a conservative estimate or stick to a simple proxy.
    // Old code: (monthly * 12 * 0.5) / 1000. monthly was Reais.
    // New: monthlyConsumptionKWh * 12 * 0.1 / 1000 (tons).
    const co2Reduction = (monthlyConsumptionKWh * 12 * 0.1) / 1000;

    return {
      monthlyBill,
      yearlySavings: Math.round(yearlySavings),
      co2Reduction: co2Reduction.toFixed(2),
      systemSize: systemSize.toFixed(2),
      paybackYears: paybackYears.toFixed(1),
      investmentCost: Math.round(investmentCost)
    };
  }, [billValue]);

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat("pt-BR", {
      style: "currency",
      currency: "BRL",
      minimumFractionDigits: 0,
    }).format(value);
  };

  const openWhatsApp = () => {
    const message = `Olá Websol! Minha conta de luz é de aproximadamente ${formatCurrency(calculations.monthlyBill)} por mês. Gostaria de um orçamento personalizado!`;
    const url = `https://wa.me/5516999999999?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank");
  };

  return (
    <section id="simulador" className="py-24 bg-muted/50 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-1/2 -translate-y-1/2 -right-40 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute top-1/2 -translate-y-1/2 -left-40 w-80 h-80 bg-accent/5 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-flex items-center gap-2 bg-accent/10 text-accent font-semibold text-sm px-4 py-2 rounded-full mb-4">
            <Calculator className="w-4 h-4" />
            Simulador Interativo
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-deep-blue mb-4">
            Calcule Sua <span className="text-primary">Economia</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Descubra quanto você pode economizar investindo em energia solar.
            Ajuste o valor da sua conta e veja o resultado instantaneamente.
          </p>
        </div>

        {/* Simulator Card */}
        <div className="max-w-4xl mx-auto">
          <div className="bg-card rounded-3xl shadow-xl border border-border overflow-hidden">
            <div className="grid lg:grid-cols-2">
              {/* Slider Section */}
              <div className="p-8 lg:p-12 bg-gradient-to-br from-deep-blue to-deep-blue/90">
                <h3 className="text-2xl font-bold text-white mb-2">
                  Valor da sua conta de luz
                </h3>
                <p className="text-white/70 mb-8">
                  Arraste o slider para ajustar o valor médio mensal
                </p>

                {/* Bill Display */}
                <div className="text-center mb-8">
                  <div className="text-5xl md:text-6xl font-bold text-accent mb-2">
                    {formatCurrency(billValue[0])}
                  </div>
                  <span className="text-white/60">por mês</span>
                </div>

                {/* Slider */}
                <div className="mb-8">
                  <Slider
                    value={billValue}
                    onValueChange={setBillValue}
                    min={100}
                    max={5000}
                    step={50}
                    className="[&_[role=slider]]:bg-accent [&_[role=slider]]:border-accent [&_[role=slider]]:w-6 [&_[role=slider]]:h-6 [&_[role=slider]]:shadow-accent [&>.bg-primary]:bg-accent"
                  />
                  <div className="flex justify-between mt-3 text-white/50 text-sm">
                    <span>R$ 100</span>
                    <span>R$ 5.000</span>
                  </div>
                </div>

                {/* Quick Info */}
                <div className="flex items-center justify-center gap-2 text-white/70 text-sm">
                  <Zap className="w-4 h-4 text-accent" />
                  Sistema estimado: {calculations.systemSize} kWp
                </div>
              </div>

              {/* Results Section */}
              <div className="p-8 lg:p-12">
                <h3 className="text-xl font-bold text-deep-blue mb-6">
                  Resultados da Simulação
                </h3>

                {/* Results Grid */}
                <div className="space-y-6 mb-8">
                  {/* Yearly Savings */}
                  <div className="flex items-center gap-4 p-4 bg-primary/5 rounded-xl">
                    <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
                      <TrendingDown className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <div className="text-sm text-muted-foreground">Economia anual estimada</div>
                      <div className="text-2xl font-bold text-primary">
                        {formatCurrency(calculations.yearlySavings)}
                      </div>
                    </div>
                  </div>

                  {/* CO2 Reduction */}
                  <div className="flex items-center gap-4 p-4 bg-accent/5 rounded-xl">
                    <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center">
                      <Leaf className="w-6 h-6 text-accent" />
                    </div>
                    <div>
                      <div className="text-sm text-muted-foreground">Redução de CO₂</div>
                      <div className="text-2xl font-bold text-accent">
                        {calculations.co2Reduction} ton/ano
                      </div>
                    </div>
                  </div>

                  {/* Payback */}
                  <div className="flex items-center gap-4 p-4 bg-muted rounded-xl">
                    <div className="w-12 h-12 bg-deep-blue/10 rounded-xl flex items-center justify-center">
                      <Calculator className="w-6 h-6 text-deep-blue" />
                    </div>
                    <div>
                      <div className="text-sm text-muted-foreground">Retorno do investimento</div>
                      <div className="text-2xl font-bold text-deep-blue">
                        ~{calculations.paybackYears} anos
                      </div>
                    </div>
                  </div>
                </div>

                {/* CTA */}
                <Button
                  variant="cta"
                  size="lg"
                  className="w-full group"
                  onClick={openWhatsApp}
                >
                  Quero um Orçamento Personalizado
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Button>

                <p className="text-xs text-muted-foreground text-center mt-4">
                  *Valores estimados. A economia real depende do consumo e condições do local.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Simulador;
