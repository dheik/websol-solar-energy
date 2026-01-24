import { useState, useMemo } from "react";
import { Slider } from "@/components/ui/slider";
import { Button } from "@/components/ui/button";
import { Calculator, TrendingDown, Leaf, Zap, ArrowRight } from "lucide-react";

const Simulador = () => {
  const [billValue, setBillValue] = useState([400]);

  // Tabela de dados fornecida
  const SIMULATION_TABLE = [
    { bill: 100, power: 0.95, savings: 1200, payback: "2,60" },
    { bill: 150, power: 1.38, savings: 1800, payback: "2,54" },
    { bill: 200, power: 1.80, savings: 2400, payback: "2,48" },
    { bill: 250, power: 2.23, savings: 3000, payback: "2,41" },
    { bill: 300, power: 2.80, savings: 3600, payback: "2,35" },
    { bill: 350, power: 2.96, savings: 4207, payback: "2,28" },
    { bill: 400, power: 3.27, savings: 4814, payback: "2,21" },
    { bill: 450, power: 3.58, savings: 5421, payback: "2,13" },
    { bill: 500, power: 3.89, savings: 6028, payback: "2,06" },
    { bill: 550, power: 4.20, savings: 6635, payback: "1,99" },
    { bill: 600, power: 4.49, savings: 7228, payback: "1,95" },
    { bill: 650, power: 4.78, savings: 7821, payback: "1,91" },
    { bill: 700, power: 5.07, savings: 8414, payback: "1,88" },
    { bill: 750, power: 5.36, savings: 9007, payback: "1,84" },
    { bill: 800, power: 5.65, savings: 9600, payback: "1,80" },
    { bill: 850, power: 5.95, savings: 10200, payback: "1,79" },
    { bill: 900, power: 6.25, savings: 10800, payback: "1,78" },
    { bill: 950, power: 6.55, savings: 11400, payback: "1,76" },
    { bill: 1000, power: 6.85, savings: 12000, payback: "1,75" },
    { bill: 1050, power: 7.15, savings: 12600, payback: "1,74" },
    { bill: 1100, power: 7.45, savings: 13200, payback: "1,73" },
    { bill: 1150, power: 7.75, savings: 13800, payback: "1,71" },
    { bill: 1200, power: 8.05, savings: 14400, payback: "1,70" },
    { bill: 1250, power: 8.35, savings: 15000, payback: "1,69" },
    { bill: 1300, power: 8.65, savings: 15600, payback: "1,68" },
    { bill: 1350, power: 8.95, savings: 16200, payback: "1,66" },
    { bill: 1400, power: 9.25, savings: 16800, payback: "1,65" },
    { bill: 1450, power: 9.55, savings: 17400, payback: "1,64" },
    { bill: 1500, power: 9.85, savings: 18000, payback: "1,62" },
    { bill: 1550, power: 10.15, savings: 18600, payback: "1,61" },
    { bill: 1600, power: 10.45, savings: 19200, payback: "1,60" },
    { bill: 1650, power: 10.75, savings: 19800, payback: "1,59" },
    { bill: 1700, power: 11.05, savings: 20400, payback: "1,57" },
    { bill: 1750, power: 11.35, savings: 21000, payback: "1,56" },
    { bill: 1800, power: 11.65, savings: 21600, payback: "1,55" },
    { bill: 1850, power: 11.95, savings: 22200, payback: "1,54" },
    { bill: 1900, power: 12.25, savings: 22800, payback: "1,52" },
    { bill: 1950, power: 12.55, savings: 23400, payback: "1,51" },
    { bill: 2000, power: 12.85, savings: 24000, payback: "1,50" },
    { bill: 2050, power: 13.15, savings: 24600, payback: "1,50" },
    { bill: 2100, power: 13.45, savings: 25200, payback: "1,49" },
    { bill: 2150, power: 13.75, savings: 25800, payback: "1,49" },
    { bill: 2200, power: 14.05, savings: 26400, payback: "1,48" },
    { bill: 2250, power: 14.35, savings: 27000, payback: "1,48" },
    { bill: 2300, power: 14.65, savings: 27600, payback: "1,47" },
    { bill: 2350, power: 14.95, savings: 28200, payback: "1,47" },
    { bill: 2400, power: 15.25, savings: 28800, payback: "1,46" },
    { bill: 2450, power: 15.55, savings: 29400, payback: "1,46" },
    { bill: 2500, power: 15.85, savings: 30000, payback: "1,45" },
    { bill: 2550, power: 16.15, savings: 30600, payback: "1,45" },
    { bill: 2600, power: 16.45, savings: 31200, payback: "1,44" },
    { bill: 2650, power: 16.75, savings: 31800, payback: "1,44" },
    { bill: 2700, power: 17.05, savings: 32400, payback: "1,43" },
    { bill: 2750, power: 17.35, savings: 33000, payback: "1,43" },
    { bill: 2800, power: 17.65, savings: 33600, payback: "1,42" },
    { bill: 2850, power: 17.95, savings: 34200, payback: "1,42" },
    { bill: 2900, power: 18.25, savings: 34800, payback: "1,41" },
    { bill: 2950, power: 18.55, savings: 35400, payback: "1,41" },
    { bill: 3000, power: 18.85, savings: 36000, payback: "1,40" },
    { bill: 3050, power: 19.15, savings: 36600, payback: "1,40" },
    { bill: 3100, power: 19.45, savings: 37200, payback: "1,39" },
    { bill: 3150, power: 19.75, savings: 37800, payback: "1,39" },
    { bill: 3200, power: 20.05, savings: 38400, payback: "1,38" },
    { bill: 3250, power: 20.35, savings: 39000, payback: "1,38" },
    { bill: 3300, power: 20.65, savings: 39600, payback: "1,37" },
    { bill: 3350, power: 20.95, savings: 40200, payback: "1,36" },
    { bill: 3400, power: 21.25, savings: 40800, payback: "1,36" },
    { bill: 3450, power: 21.55, savings: 41400, payback: "1,35" },
    { bill: 3500, power: 21.85, savings: 42000, payback: "1,35" },
    { bill: 3550, power: 22.15, savings: 42600, payback: "1,34" },
    { bill: 3600, power: 22.45, savings: 43200, payback: "1,34" },
    { bill: 3650, power: 22.75, savings: 43800, payback: "1,33" },
    { bill: 3700, power: 23.05, savings: 44400, payback: "1,33" },
    { bill: 3750, power: 23.35, savings: 45000, payback: "1,32" },
    { bill: 3800, power: 23.65, savings: 45600, payback: "1,32" },
    { bill: 3850, power: 23.95, savings: 46200, payback: "1,31" },
    { bill: 3900, power: 24.25, savings: 46800, payback: "1,31" },
    { bill: 3950, power: 24.55, savings: 47400, payback: "1,30" },
    { bill: 4000, power: 24.85, savings: 48000, payback: "1,30" },
    { bill: 4050, power: 25.15, savings: 48600, payback: "1,29" },
    { bill: 4100, power: 25.45, savings: 49200, payback: "1,29" },
    { bill: 4150, power: 25.75, savings: 49800, payback: "1,28" },
    { bill: 4200, power: 26.05, savings: 50400, payback: "1,28" },
    { bill: 4250, power: 26.35, savings: 51000, payback: "1,27" },
    { bill: 4300, power: 26.65, savings: 51600, payback: "1,27" },
    { bill: 4350, power: 26.95, savings: 52200, payback: "1,26" },
    { bill: 4400, power: 27.25, savings: 52800, payback: "1,26" },
    { bill: 4450, power: 27.55, savings: 53400, payback: "1,25" },
    { bill: 4500, power: 27.85, savings: 54000, payback: "1,25" },
    { bill: 4550, power: 28.15, savings: 54600, payback: "1,24" },
    { bill: 4600, power: 28.45, savings: 55200, payback: "1,24" },
    { bill: 4650, power: 28.75, savings: 55800, payback: "1,23" },
    { bill: 4700, power: 29.05, savings: 56400, payback: "1,23" },
    { bill: 4750, power: 29.35, savings: 57000, payback: "1,22" },
    { bill: 4800, power: 29.65, savings: 57600, payback: "1,22" },
    { bill: 4850, power: 29.95, savings: 58200, payback: "1,21" },
    { bill: 4900, power: 30.25, savings: 58800, payback: "1,21" },
    { bill: 4950, power: 30.55, savings: 59400, payback: "1,21" },
    { bill: 5000, power: 30.85, savings: 60000, payback: "1,20" },
  ];

  const calculations = useMemo(() => {
    const monthlyBill = billValue[0];

    // Encontrar o valor mais próximo na tabela
    // Como o slider vai de 50 em 50 e a tabela também, podemos buscar direto
    const data = SIMULATION_TABLE.find(item => item.bill === monthlyBill) || SIMULATION_TABLE[0];

    // Mantendo uma estimativa de CO2 apenas para não quebrar o layout,
    // usando o kWp da tabela para calcular uma estimativa baseada na geração média
    // Geração mensal estimada = Power * 4.85 * 30 * 0.75 (HSP e PR de Araraquara)
    const estimatedGeneration = data.power * 4.85 * 30 * 0.75;
    const co2Reduction = (estimatedGeneration * 12 * 0.1) / 1000;

    return {
      monthlyBill: data.bill,
      yearlySavings: data.savings,
      co2Reduction: co2Reduction.toFixed(2),
      systemSize: data.power.toFixed(2),
      paybackYears: data.payback, // Já vem formatado da tabela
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
    const url = `https://wa.me/5516991016887?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank");
  };

  return (
    <section id="simulador" className="py-24 bg-muted/50 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-1/2 -translate-y-1/2 -right-40 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute top-1/2 -translate-y-1/2 -left-40 w-80 h-80 bg-accent/5 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-10 md:mb-16">
          <span className="inline-flex items-center gap-2 bg-accent/10 text-accent font-semibold text-sm px-4 py-2 rounded-full mb-4">
            <Calculator className="w-4 h-4" />
            Simulador Interativo
          </span>
          <h2 className="text-2xl md:text-4xl lg:text-5xl font-bold text-deep-blue mb-4">
            Calcule Sua <span className="text-primary">Economia</span>
          </h2>
          <p className="text-muted-foreground text-base md:text-lg max-w-2xl mx-auto">
            Descubra quanto você pode economizar investindo em energia solar.
            Ajuste o valor da sua conta e veja o resultado instantaneamente.
          </p>
        </div>

        {/* Simulator Card */}
        <div className="max-w-4xl mx-auto">
          <div className="bg-card rounded-2xl md:rounded-3xl shadow-xl border border-border overflow-hidden">
            <div className="grid lg:grid-cols-2">
              {/* Slider Section */}
              <div className="p-6 md:p-8 lg:p-12 bg-gradient-to-br from-deep-blue to-deep-blue/90">
                <h3 className="text-xl md:text-2xl font-bold text-white mb-2">
                  Valor da sua conta de luz
                </h3>
                <p className="text-white/70 mb-6 md:mb-8 text-sm md:text-base">
                  Arraste o slider para ajustar o valor médio mensal
                </p>

                {/* Bill Display */}
                <div className="text-center mb-6 md:mb-8">
                  <div className="text-4xl md:text-6xl font-bold text-accent mb-2">
                    {formatCurrency(billValue[0])}
                  </div>
                  <span className="text-white/60">por mês</span>
                </div>

                {/* Slider */}
                <div className="mb-6 md:mb-8 px-2">
                  <Slider
                    value={billValue}
                    onValueChange={setBillValue}
                    min={100}
                    max={5000}
                    step={50}
                    className="[&_[role=slider]]:bg-accent [&_[role=slider]]:border-accent [&_[role=slider]]:w-6 [&_[role=slider]]:h-6 [&_[role=slider]]:shadow-accent [&>.bg-primary]:bg-accent"
                  />
                  <div className="flex justify-between mt-3 text-white/50 text-xs md:text-sm">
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
              <div className="p-6 md:p-8 lg:p-12">
                <h3 className="text-lg md:text-xl font-bold text-deep-blue mb-6">
                  Resultados da Simulação
                </h3>

                {/* Results Grid */}
                <div className="space-y-4 md:space-y-6 mb-8">
                  {/* Yearly Savings */}
                  <div className="flex items-center gap-4 p-3 md:p-4 bg-primary/5 rounded-xl">
                    <div className="w-10 h-10 md:w-12 md:h-12 bg-primary/10 rounded-xl flex items-center justify-center shrink-0">
                      <TrendingDown className="w-5 h-5 md:w-6 md:h-6 text-primary" />
                    </div>
                    <div>
                      <div className="text-xs md:text-sm text-muted-foreground">Economia anual estimada</div>
                      <div className="text-xl md:text-2xl font-bold text-primary">
                        {formatCurrency(calculations.yearlySavings)}
                      </div>
                    </div>
                  </div>

                  {/* CO2 Reduction */}
                  <div className="flex items-center gap-4 p-3 md:p-4 bg-accent/5 rounded-xl">
                    <div className="w-10 h-10 md:w-12 md:h-12 bg-accent/10 rounded-xl flex items-center justify-center shrink-0">
                      <Leaf className="w-5 h-5 md:w-6 md:h-6 text-accent" />
                    </div>
                    <div>
                      <div className="text-xs md:text-sm text-muted-foreground">Redução de CO₂</div>
                      <div className="text-xl md:text-2xl font-bold text-accent">
                        {calculations.co2Reduction} ton/ano
                      </div>
                    </div>
                  </div>

                  {/* Payback */}
                  <div className="flex items-center gap-4 p-3 md:p-4 bg-muted rounded-xl">
                    <div className="w-10 h-10 md:w-12 md:h-12 bg-deep-blue/10 rounded-xl flex items-center justify-center shrink-0">
                      <Calculator className="w-5 h-5 md:w-6 md:h-6 text-deep-blue" />
                    </div>
                    <div>
                      <div className="text-xs md:text-sm text-muted-foreground">Retorno do investimento</div>
                      <div className="text-xl md:text-2xl font-bold text-deep-blue">
                        ~{calculations.paybackYears} anos
                      </div>
                    </div>
                  </div>
                </div>

                {/* CTA */}
                <Button
                  variant="cta"
                  size="lg"
                  className="w-full group text-sm md:text-base py-6 md:py-4 h-auto whitespace-normal"
                  onClick={openWhatsApp}
                >
                  <span className="flex-1">Quero um Orçamento Personalizado</span>
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform shrink-0 ml-2" />
                </Button>

                <p className="text-[10px] md:text-xs text-muted-foreground text-center mt-4">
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
