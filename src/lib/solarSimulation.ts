export interface SimulationRow {
  bill: number;
  power: number;
  savings: number;
  payback: string;
}

export const SIMULATION_TABLE: SimulationRow[] = [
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

export interface SolarSimulationResult {
  monthlyBill: number;
  yearlySavings: number;
  co2Reduction: string;
  systemSize: string;
  paybackYears: string;
}

export function calculateSolarSimulation(
  monthlyBill: number
): SolarSimulationResult {
  const data =
    SIMULATION_TABLE.find((item) => item.bill === monthlyBill) ??
    SIMULATION_TABLE[0];

  // Geração mensal estimada = Power * 4.85 * 30 * 0.75 (HSP e PR de Araraquara)
  const estimatedGeneration = data.power * 4.85 * 30 * 0.75;
  const co2Reduction = (estimatedGeneration * 12 * 0.1) / 1000;

  return {
    monthlyBill: data.bill,
    yearlySavings: data.savings,
    co2Reduction: co2Reduction.toFixed(2),
    systemSize: data.power.toFixed(2),
    paybackYears: data.payback,
  };
}
