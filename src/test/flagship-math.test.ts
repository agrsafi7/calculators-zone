import { describe, expect, it } from "vitest";
import {
  bmiCategory,
  bmiFromImperial,
  bmiFromMetric,
  bmiPrime,
  healthyWeightRangeKg,
  monthlyPrincipalAndInterest,
  percentChange,
  percentDifference,
  percentOf,
  ponderalIndex,
  reversePercentage,
  simulateMortgage,
  whatPercent,
} from "@/lib/flagship-math";
import { embedPath, embedSnippet } from "@/lib/embed";

// Reference values computed independently of the implementation
// (standard amortization / BMI / percentage formulas).

describe("mortgage math", () => {
  it("monthly P&I for $320,000 at 6.5% over 30 years", () => {
    expect(monthlyPrincipalAndInterest(320000, 6.5, 360)).toBeCloseTo(2022.62, 2);
  });

  it("zero-rate loan divides evenly", () => {
    expect(monthlyPrincipalAndInterest(120000, 0, 120)).toBe(1000);
    const sim = simulateMortgage({ principal: 120000, annualRatePct: 0, termMonths: 120 });
    expect(sim.months).toBe(120);
    expect(sim.totalInterest).toBe(0);
  });

  it("baseline total interest, $320,000 at 6.5% over 30 years", () => {
    const sim = simulateMortgage({ principal: 320000, annualRatePct: 6.5, termMonths: 360 });
    expect(sim.months).toBe(360);
    expect(sim.totalInterest).toBeCloseTo(408142.36, 0);
  });

  it("extra $200/month pays off 79 months early and saves ~$105,429", () => {
    const base = simulateMortgage({ principal: 320000, annualRatePct: 6.5, termMonths: 360 });
    const extra = simulateMortgage({
      principal: 320000,
      annualRatePct: 6.5,
      termMonths: 360,
      extraMonthly: 200,
    });
    expect(extra.months).toBe(281);
    expect(base.months - extra.months).toBe(79);
    expect(extra.totalInterest).toBeCloseTo(302713.69, 0);
    expect(base.totalInterest - extra.totalInterest).toBeCloseTo(105428.67, 0);
  });

  it("extra $500/month on $300,000 at 6% over 30 years", () => {
    const extra = simulateMortgage({
      principal: 300000,
      annualRatePct: 6,
      termMonths: 360,
      extraMonthly: 500,
    });
    expect(extra.months).toBe(212);
    expect(extra.totalInterest).toBeCloseTo(187219.6, 0);
  });
});

describe("BMI math", () => {
  it("metric BMI: 70 kg at 1.75 m", () => {
    expect(bmiFromMetric(70, 1.75)).toBeCloseTo(22.857, 3);
  });

  it("imperial BMI: 154 lb at 5 ft 9 in (703 formula)", () => {
    expect(bmiFromImperial(154, 69)).toBeCloseTo(22.74, 2);
  });

  it("CDC adult categories including obesity classes", () => {
    expect(bmiCategory(17).name).toBe("Underweight");
    expect(bmiCategory(18.5).name).toBe("Healthy weight");
    expect(bmiCategory(24.9).name).toBe("Healthy weight");
    expect(bmiCategory(25).name).toBe("Overweight");
    expect(bmiCategory(30).name).toBe("Obesity class 1");
    expect(bmiCategory(35).name).toBe("Obesity class 2");
    expect(bmiCategory(40).name).toBe("Obesity class 3");
    expect(bmiCategory(55).name).toBe("Obesity class 3");
  });

  it("healthy weight range at 1.75 m", () => {
    const { minKg, maxKg } = healthyWeightRangeKg(1.75);
    expect(minKg).toBeCloseTo(56.66, 2);
    expect(maxKg).toBeCloseTo(76.26, 2);
  });

  it("BMI Prime and ponderal index", () => {
    expect(bmiPrime(22.857)).toBeCloseTo(0.914, 3);
    expect(bmiPrime(25)).toBe(1);
    expect(ponderalIndex(70, 1.75)).toBeCloseTo(13.06, 2);
  });
});

describe("percentage math", () => {
  it("X% of Y and X is what % of Y", () => {
    expect(percentOf(15, 240)).toBe(36);
    expect(whatPercent(45, 180)).toBe(25);
    expect(whatPercent(25, 200)).toBe(12.5);
    expect(whatPercent(5, 0)).toBeNull();
  });

  it("percentage change is directional", () => {
    expect(percentChange(80, 100)).toBe(25);
    expect(percentChange(100, 80)).toBe(-20);
    expect(percentChange(0, 100)).toBeNull();
  });

  it("percentage difference is symmetric", () => {
    expect(percentDifference(80, 100)).toBeCloseTo(22.222, 3);
    expect(percentDifference(100, 80)).toBeCloseTo(22.222, 3);
    expect(percentDifference(100, 150)).toBe(40);
    expect(percentDifference(0, 0)).toBeNull();
  });

  it("reverse percentage finds the original value", () => {
    expect(reversePercentage(80, 20, "decrease")).toBeCloseTo(100, 10);
    expect(reversePercentage(120, 20, "increase")).toBeCloseTo(100, 10);
    expect(reversePercentage(90, 10, "decrease")).toBeCloseTo(100, 10);
    expect(reversePercentage(50, 100, "decrease")).toBeNull();
  });
});

describe("embed snippet", () => {
  it("builds the iframe + attribution snippet", () => {
    expect(embedPath("finance", "mortgage-calculator")).toBe(
      "/embed/finance/mortgage-calculator"
    );
    expect(embedSnippet("Mortgage Calculator", "finance", "mortgage-calculator", 760)).toBe(
      '<iframe src="https://thecalculator.us/embed/finance/mortgage-calculator" ' +
        'title="Mortgage Calculator" width="100%" height="760" ' +
        'style="border:0;max-width:720px" loading="lazy"></iframe>\n' +
        '<p><a href="https://thecalculator.us/finance/mortgage-calculator">Mortgage Calculator</a> ' +
        'by <a href="https://thecalculator.us/">TheCalculator.us</a></p>'
    );
  });
});
