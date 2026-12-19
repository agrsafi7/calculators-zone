// Pure math for the three flagship calculators (mortgage, BMI, percentage).
// Shared by the full pages and the compact /embed/ views so both always
// show the same numbers, and unit-tested in src/test/flagship-math.test.ts.

// ---------------------------------------------------------------- mortgage

export interface MortgageSimInput {
  principal: number;
  annualRatePct: number;
  termMonths: number;
  extraMonthly?: number;
}

export interface MortgageSimResult {
  /** Contractual monthly principal & interest payment (without extra). */
  monthlyPI: number;
  /** Months until the balance reaches zero. */
  months: number;
  /** Total interest paid over the life of the loan. */
  totalInterest: number;
}

/** Standard fixed-rate amortization payment: M = P·i(1+i)^n / ((1+i)^n − 1). */
export function monthlyPrincipalAndInterest(
  principal: number,
  annualRatePct: number,
  termMonths: number
): number {
  if (principal <= 0 || termMonths <= 0) return 0;
  const i = annualRatePct / 100 / 12;
  if (i <= 0) return principal / termMonths;
  const f = Math.pow(1 + i, termMonths);
  return (principal * i * f) / (f - 1);
}

/**
 * Simulate the loan month by month. `extraMonthly` is applied to principal
 * every month on top of the contractual payment, so the loan can pay off
 * before the end of its term. Taxes, insurance, HOA and PMI are not part of
 * this simulation — they do not change the interest math.
 */
export function simulateMortgage({
  principal,
  annualRatePct,
  termMonths,
  extraMonthly = 0,
}: MortgageSimInput): MortgageSimResult {
  const monthlyPI = monthlyPrincipalAndInterest(principal, annualRatePct, termMonths);
  if (principal <= 0 || termMonths <= 0 || monthlyPI <= 0) {
    return { monthlyPI, months: 0, totalInterest: 0 };
  }
  const i = annualRatePct / 100 / 12;
  const extra = Math.max(0, extraMonthly);
  let balance = principal;
  let months = 0;
  let totalInterest = 0;
  // Hard cap well past any real term so a degenerate input can never loop.
  while (balance > 0.005 && months < termMonths + 1200) {
    const interest = balance * i;
    const principalPaid = Math.min(balance, monthlyPI + extra - interest);
    if (principalPaid <= 0) break;
    balance -= principalPaid;
    totalInterest += interest;
    months++;
  }
  return { monthlyPI, months, totalInterest };
}

// --------------------------------------------------------------------- BMI

/** BMI from metric units: kg ÷ m². */
export function bmiFromMetric(weightKg: number, heightM: number): number {
  return heightM > 0 ? weightKg / (heightM * heightM) : 0;
}

/** BMI from imperial units: (lb ÷ in²) × 703, the CDC's customary formula. */
export function bmiFromImperial(weightLb: number, heightIn: number): number {
  return heightIn > 0 ? (weightLb / (heightIn * heightIn)) * 703 : 0;
}

export interface BmiCategory {
  name: string;
  /** Inclusive lower bound, exclusive upper bound (Infinity for class 3). */
  min: number;
  max: number;
  rangeLabel: string;
}

/**
 * Adult BMI categories (CDC): underweight below 18.5, healthy weight
 * 18.5 to below 25, overweight 25 to below 30, then obesity classes
 * 1 (30–<35), 2 (35–<40) and 3 (40+). Adults only — children and teens
 * are assessed with CDC BMI-for-age percentiles, not these cut-offs.
 */
export const BMI_CATEGORIES: BmiCategory[] = [
  { name: "Underweight", min: 0, max: 18.5, rangeLabel: "Below 18.5" },
  { name: "Healthy weight", min: 18.5, max: 25, rangeLabel: "18.5 – 24.9" },
  { name: "Overweight", min: 25, max: 30, rangeLabel: "25.0 – 29.9" },
  { name: "Obesity class 1", min: 30, max: 35, rangeLabel: "30.0 – 34.9" },
  { name: "Obesity class 2", min: 35, max: 40, rangeLabel: "35.0 – 39.9" },
  { name: "Obesity class 3", min: 40, max: Infinity, rangeLabel: "40.0 or above" },
];

export function bmiCategory(bmi: number): BmiCategory {
  return (
    BMI_CATEGORIES.find((c) => bmi >= c.min && bmi < c.max) ??
    BMI_CATEGORIES[BMI_CATEGORIES.length - 1]
  );
}

/** Healthy weight range (BMI 18.5–24.9) for a height, in kilograms. */
export function healthyWeightRangeKg(heightM: number): { minKg: number; maxKg: number } {
  const h2 = heightM * heightM;
  return { minKg: 18.5 * h2, maxKg: 24.9 * h2 };
}

/** BMI Prime: BMI ÷ 25. Below 1.00 is under the overweight threshold. */
export function bmiPrime(bmi: number): number {
  return bmi / 25;
}

/** Ponderal (Rohrer) index: kg ÷ m³. Scales with height cubed, unlike BMI. */
export function ponderalIndex(weightKg: number, heightM: number): number {
  return heightM > 0 ? weightKg / Math.pow(heightM, 3) : 0;
}

// --------------------------------------------------------------- percentage

/** X% of Y. */
export function percentOf(x: number, y: number): number {
  return (x / 100) * y;
}

/** X is what percent of Y? Null when Y is 0 (undefined). */
export function whatPercent(x: number, y: number): number | null {
  return y !== 0 ? (x / y) * 100 : null;
}

/** Percentage change from old to new. Null when old is 0 (undefined). */
export function percentChange(oldValue: number, newValue: number): number | null {
  return oldValue !== 0 ? ((newValue - oldValue) / oldValue) * 100 : null;
}

/**
 * Percentage difference between two values: |a − b| ÷ average(a, b) × 100.
 * Unlike percentage change it has no "old" value, so swapping a and b
 * gives the same answer. Null when the average is 0.
 */
export function percentDifference(a: number, b: number): number | null {
  const avg = (a + b) / 2;
  return avg !== 0 ? (Math.abs(a - b) / Math.abs(avg)) * 100 : null;
}

/**
 * Reverse percentage: the original value before a percentage increase or
 * decrease produced `finalValue`. E.g. 80 after a 20% decrease came from
 * 80 ÷ (1 − 0.20) = 100. Null when the divisor is 0 (a 100% decrease).
 */
export function reversePercentage(
  finalValue: number,
  pct: number,
  direction: "increase" | "decrease"
): number | null {
  const factor = direction === "increase" ? 1 + pct / 100 : 1 - pct / 100;
  return factor !== 0 ? finalValue / factor : null;
}
