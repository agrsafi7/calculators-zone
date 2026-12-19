import type { CalculatorConfig } from "@/components/CalculatorTemplate";

// On-demand category data loaders, shared by GenericCalculatorPage and the
// embed page. The full calculator configs (~1.8MB source) are NOT in the
// main bundle — each category's data loads only when a page in that
// category is visited. This is the single biggest mobile speed win.
export const categoryLoaders: Record<string, () => Promise<CalculatorConfig[]>> = {
  finance: async () => {
    const [a, b, c] = await Promise.all([
      import("@/data/finance-calculators"),
      import("@/data/finance-calculators-extended"),
      import("@/data/expansion-calculators"),
    ]);
    return [...a.financeCalculators, ...b.financeCalculatorsExtended, ...c.expansionFinanceCalculators];
  },
  health: async () => {
    const [a, b, c] = await Promise.all([
      import("@/data/health-calculators"),
      import("@/data/health-calculators-extended"),
      import("@/data/expansion-calculators"),
    ]);
    return [...a.healthCalculators, ...b.healthCalculatorsExtended, ...c.expansionHealthCalculators];
  },
  math: async () => {
    const [a, b, c] = await Promise.all([
      import("@/data/math-calculators"),
      import("@/data/math-calculators-extended"),
      import("@/data/expansion-calculators"),
    ]);
    return [...a.mathCalculators, ...b.mathCalculatorsExtended, ...c.expansionMathCalculators];
  },
  conversions: async () => {
    const [a, b] = await Promise.all([
      import("@/data/conversion-calculators"),
      import("@/data/conversion-calculators-extended"),
    ]);
    return [...a.conversionCalculators, ...b.conversionCalculatorsExtended];
  },
  datetime: async () => {
    const [a, b, c] = await Promise.all([
      import("@/data/datetime-calculators"),
      import("@/data/datetime-calculators-extended"),
      import("@/data/datetime-calculators-extra"),
    ]);
    return [...a.datetimeCalculators, ...b.datetimeCalculatorsExtended, ...c.datetimeCalculatorsExtra];
  },
  science: async () => {
    const [a, b, c] = await Promise.all([
      import("@/data/science-calculators"),
      import("@/data/science-calculators-extended"),
      import("@/data/science-calculators-extra"),
    ]);
    return [...a.scienceCalculators, ...b.scienceCalculatorsExtended, ...c.scienceCalculatorsExtra];
  },
  lifestyle: async () => {
    const [a, b, c] = await Promise.all([
      import("@/data/lifestyle-calculators"),
      import("@/data/lifestyle-calculators-extended"),
      import("@/data/lifestyle-calculators-extra"),
    ]);
    return [...a.lifestyleCalculators, ...b.lifestyleCalculatorsExtended, ...c.lifestyleCalculatorsExtra];
  },
  other: async () => {
    const [a, b, c, d, e] = await Promise.all([
      import("@/data/other-calculators"),
      import("@/data/other-calculators-extended"),
      import("@/data/other-calculators-extra"),
      import("@/data/other-calculators-batch2"),
      import("@/data/other-calculators-batch3"),
    ]);
    return [...a.otherCalculators, ...b.otherCalculatorsExtended, ...c.otherCalculatorsExtra, ...d.otherCalculatorsBatch2, ...e.otherCalculatorsBatch3];
  },
};
