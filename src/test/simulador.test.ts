import { describe, it, expect } from "vitest";
import { calculateSolarSimulation } from "@/lib/solarSimulation";

describe("calculateSolarSimulation", () => {
  it("retorna valores corretos para conta mensal de R$ 400", () => {
    const result = calculateSolarSimulation(400);

    expect(result.monthlyBill).toBe(400);
    expect(result.yearlySavings).toBe(4814);
    expect(result.systemSize).toBe("3.27");
    expect(result.paybackYears).toBe("2,21");
  });

  it("faz fallback para o primeiro item quando o valor não está na tabela", () => {
    const result = calculateSolarSimulation(99999);

    expect(result.monthlyBill).toBe(100);
    expect(result.yearlySavings).toBe(1200);
    expect(result.systemSize).toBe("0.95");
  });
});
