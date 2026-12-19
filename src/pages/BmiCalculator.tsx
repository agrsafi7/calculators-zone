import { useState, useEffect, useMemo } from "react";
import { Link } from "react-router-dom";
import SEO from "@/components/SEO";
import LazyGuideSections from "@/components/LazyGuideSections";
import TrustBlock from "@/components/TrustBlock";
import EmbedSnippet from "@/components/EmbedSnippet";
import {
  BMI_CATEGORIES,
  bmiCategory,
  bmiFromImperial,
  bmiFromMetric,
  bmiPrime,
  healthyWeightRangeKg,
  ponderalIndex,
} from "@/lib/flagship-math";
import { SITE_AUTHOR, CONTENT_UPDATED_ISO, CONTENT_UPDATED_LABEL, sourcesForCalculator } from "@/data/site-trust";
import { addRecentCalculator, uniqueCalculators } from "@/lib/calculator-utils";
import { Calculator, ChevronRight, LayoutGrid } from "lucide-react";

const RELATED = [
  { name: "Calorie Calculator", slug: "calorie-calculator" },
  { name: "Body Fat Calculator", slug: "body-fat-calculator" },
  { name: "Ideal Weight Calculator", slug: "ideal-weight-calculator" },
  { name: "Pregnancy Calculator", slug: "pregnancy-calculator" },
];

const FAQS = [
  {
    question: "How is BMI calculated?",
    answer: "BMI is calculated by dividing your weight in kilograms by the square of your height in meters. In imperial units: (weight in pounds ÷ height in inches²) × 703.",
  },
  {
    question: "What is a healthy BMI range?",
    answer: "A BMI between 18.5 and 24.9 is considered normal weight for most adults.",
  },
  {
    question: "Can I use this BMI calculator for a child or teen?",
    answer: "No. The adult categories on this page apply to people aged 20 and older. For children and teens aged 2 through 19, BMI is interpreted as a BMI-for-age percentile compared with others of the same sex and age — use the CDC Child and Teen BMI Calculator linked on this page instead.",
  },
  {
    question: "What are BMI Prime and the ponderal index?",
    answer: "BMI Prime is your BMI divided by 25, the top of the healthy range: below 1.00 is under the overweight threshold, 1.00 or above is over it. The ponderal (Rohrer) index is weight in kilograms divided by height in meters cubed; because it scales with height cubed rather than squared, it can be a useful cross-check for very tall or short adults. Neither replaces the CDC categories.",
  },
  {
    question: "Is BMI accurate for everyone?",
    answer: "BMI doesn't account for muscle mass, bone density, or body composition, so very muscular people may read as overweight. It remains a useful screening tool for most adults.",
  },
];

const RANGES = [
  { name: "Underweight", min: 15, max: 18.5, color: "#5bb8fe" },
  { name: "Healthy", min: 18.5, max: 25, color: "#16a34a" },
  { name: "Overweight", min: 25, max: 30, color: "#eab308" },
  { name: "Obese", min: 30, max: 40, color: "#dc2626" },
];

type Unit = "imperial" | "metric";

const BmiCalculator = () => {
  const [unit, setUnit] = useState<Unit>("imperial");
  const [weight, setWeight] = useState(154);
  const [heightFt, setHeightFt] = useState(5);
  const [heightIn, setHeightIn] = useState(9);
  const [heightCm, setHeightCm] = useState(175);
  const [weightKg, setWeightKg] = useState(70);

  useEffect(() => {
    addRecentCalculator({
      slug: "bmi-calculator",
      categorySlug: "health",
      name: "BMI Calculator",
      category: "Health",
    });
  }, []);

  const heightM = unit === "imperial" ? (heightFt * 12 + heightIn) * 0.0254 : heightCm / 100;
  const weightKgExact = unit === "imperial" ? weight * 0.45359237 : weightKg;

  const result = useMemo(() => {
    const bmi =
      unit === "imperial"
        ? bmiFromImperial(weight, heightFt * 12 + heightIn)
        : bmiFromMetric(weightKg, heightCm / 100);
    return Math.round(bmi * 10) / 10;
  }, [unit, weight, heightFt, heightIn, heightCm, weightKg]);

  const category = bmiCategory(result);
  const categoryColor =
    result < 18.5 ? "#5bb8fe" : result < 25 ? "#16a34a" : result < 30 ? "#eab308" : "#dc2626";
  const prime = bmiPrime(result);
  const ponderal = ponderalIndex(weightKgExact, heightM);

  const healthyRange = useMemo(() => {
    const { minKg, maxKg } = healthyWeightRangeKg(heightM);
    return unit === "imperial"
      ? { min: Math.round(minKg * 2.20462), max: Math.round(maxKg * 2.20462), unit: "lbs" }
      : { min: Math.round(minKg), max: Math.round(maxKg), unit: "kg" };
  }, [unit, heightM]);

  // Weight range for each CDC band at the entered height, for the table.
  const bandWeight = (bmiBound: number) => {
    const kg = bmiBound * heightM * heightM;
    return unit === "imperial"
      ? `${Math.round(kg * 2.20462)} lbs`
      : `${Math.round(kg)} kg`;
  };

  const handleReset = () => {
    setWeight(154); setHeightFt(5); setHeightIn(9);
    setHeightCm(175); setWeightKg(70);
  };

  const markerPct = Math.min(100, Math.max(0, ((result - 15) / (40 - 15)) * 100));

  const healthCalcs = uniqueCalculators.filter((c) => c.categorySlug === "health" && c.slug !== "bmi-calculator");
  const dirGroups = (() => {
    const map = new Map<string, typeof healthCalcs>();
    for (const c of healthCalcs) {
      const k = (c as any).subcategory || "General";
      if (!map.has(k)) map.set(k, []);
      map.get(k)!.push(c);
    }
    return [...map.entries()].sort((a, b) => b[1].length - a[1].length).slice(0, 4)
      .map(([name, items]) => ({ name, items: items.slice(0, 4) }));
  })();

  const numInput = "w-full bg-transparent px-2 py-1.5 font-numeric text-[14px] text-right text-ink focus:outline-none";
  const wrap = "flex items-center rounded-lg bg-surface-low overflow-hidden w-full sm:w-64 focus-within:bg-surface-lowest focus-within:ring-2 focus-within:ring-primary";
  const affix = "px-3 font-numeric text-[14px] text-ink-soft bg-surface-container py-1.5";

  return (
    <div className="w-full bg-background min-h-[calc(100vh-144px)]">
      <SEO
        title="BMI Calculator"
        description="Free BMI calculator for adults. Calculate your Body Mass Index, CDC weight category, healthy weight range for your height, BMI Prime and ponderal index — imperial or metric."
        canonical="/health/bmi-calculator"
        breadcrumbs={[
          { name: "Home", url: "/" },
          { name: "Health", url: "/category/health" },
          { name: "BMI Calculator", url: "/health/bmi-calculator" },
        ]}
        faqs={FAQS}
      />

      <div className="max-w-[1200px] mx-auto px-4 md:px-6 lg:px-10 py-5">
        <div className="flex flex-col w-full">
          <div className="flex flex-col mb-4">
            <div className="flex items-center gap-1.5 text-[11px] text-ink-soft">
              <Link className="hover:text-primary transition-colors" to="/">Home</Link>
              <span className="opacity-50">/</span>
              <Link className="hover:text-primary transition-colors" to="/category/health">Health</Link>
              <span className="opacity-50">/</span>
              <span className="text-ink font-medium">BMI Calculator</span>
            </div>
            <h1 className="font-display text-[24px] font-semibold text-ink tracking-tight mt-1">BMI Calculator</h1>
            <p className="text-[12px] text-ink-soft mt-1">
              By{" "}
              <Link to={SITE_AUTHOR.aboutPath} className="text-link hover:underline font-medium">
                {SITE_AUTHOR.name}
              </Link>
              , {SITE_AUTHOR.role} · Updated{" "}
              <time dateTime={CONTENT_UPDATED_ISO}>{CONTENT_UPDATED_LABEL}</time>
            </p>
            <div className="mt-2 bg-surface-lowest rounded-xl px-4 py-3 shadow-sm">
              <p className="text-[14px] text-ink-soft">
                <strong className="text-ink">Quick answer:</strong> BMI is your weight in
                kilograms divided by the square of your height in meters. For adults aged 20
                and older, 18.5–24.9 is the healthy range, 25–29.9 is overweight, and 30 or
                above is obesity (CDC categories). This calculator also shows the healthy
                weight range for your height, BMI Prime, and the ponderal index.
              </p>
              <p className="text-[13px] mt-1.5">
                <Link to="/blog/bmi-explained-what-number-means" className="text-link hover:underline font-medium">
                  Read the guide: BMI Explained: What the Number Means (and What It Doesn't)
                </Link>
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-7">
              <div className="bg-surface-lowest rounded-xl p-6 shadow-sm">
                <form className="space-y-3" onSubmit={(e) => e.preventDefault()}>
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1.5">
                    <label className="text-[13px] font-medium text-ink">Units</label>
                    <div className="grid grid-cols-2 gap-1 bg-surface-low p-1 rounded-lg w-full sm:w-64">
                      {(["imperial", "metric"] as Unit[]).map((u) => (
                        <button
                          key={u} type="button" onClick={() => setUnit(u)}
                          className={`py-1.5 text-center rounded text-[13px] font-medium capitalize transition-colors ${
                            unit === u ? "bg-surface-lowest text-primary font-semibold shadow-sm" : "text-ink-soft hover:text-ink"
                          }`}
                        >
                          {u === "imperial" ? "Imperial (lb/in)" : "Metric (kg/cm)"}
                        </button>
                      ))}
                    </div>
                  </div>

                  {unit === "imperial" ? (
                    <>
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1.5">
                        <label className="text-[13px] font-medium text-ink" htmlFor="bmi-w">Weight</label>
                        <div className={wrap}>
                          <input id="bmi-w" type="number" min={1} value={weight}
                            onChange={(e) => setWeight(Number(e.target.value))} className={numInput} />
                          <span className={affix}>lbs</span>
                        </div>
                      </div>
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1.5">
                        <label className="text-[13px] font-medium text-ink">Height</label>
                        <div className="flex items-center gap-2 w-full sm:w-64">
                          <div className={`${wrap} flex-1`}>
                            <input type="number" min={0} value={heightFt} aria-label="Height feet"
                              onChange={(e) => setHeightFt(Number(e.target.value))} className={numInput} />
                            <span className="px-2 font-numeric text-[14px] text-ink-soft bg-surface-container py-1.5">ft</span>
                          </div>
                          <div className={`${wrap} flex-1`}>
                            <input type="number" min={0} max={11} value={heightIn} aria-label="Height inches"
                              onChange={(e) => setHeightIn(Number(e.target.value))} className={numInput} />
                            <span className="px-2 font-numeric text-[14px] text-ink-soft bg-surface-container py-1.5">in</span>
                          </div>
                        </div>
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1.5">
                        <label className="text-[13px] font-medium text-ink" htmlFor="bmi-kg">Weight</label>
                        <div className={wrap}>
                          <input id="bmi-kg" type="number" min={1} value={weightKg}
                            onChange={(e) => setWeightKg(Number(e.target.value))} className={numInput} />
                          <span className={affix}>kg</span>
                        </div>
                      </div>
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1.5">
                        <label className="text-[13px] font-medium text-ink" htmlFor="bmi-cm">Height</label>
                        <div className={wrap}>
                          <input id="bmi-cm" type="number" min={1} value={heightCm}
                            onChange={(e) => setHeightCm(Number(e.target.value))} className={numInput} />
                          <span className={affix}>cm</span>
                        </div>
                      </div>
                    </>
                  )}

                  <div className="flex items-center gap-3 pt-1">
                    <button type="submit"
                      className="flex-1 bg-primary text-white font-display text-[15px] font-semibold py-1.5 px-6 rounded-lg hover:bg-tealbright transition-all flex items-center justify-center gap-1.5 shadow-sm">
                      <Calculator size={18} />
                      Calculate
                    </button>
                    <button type="button" onClick={handleReset}
                      className="bg-surface-low text-ink-soft hover:text-ink hover:bg-surface-container text-[13px] font-medium py-1.5 px-4 rounded-lg transition-colors">
                      Reset
                    </button>
                  </div>
                </form>
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-col gap-4">
              <div className="bg-surface-lowest rounded-xl p-6 shadow-sm flex flex-col gap-4" aria-live="polite">
                <div className="flex items-center justify-between border-b border-surface-container pb-2">
                  <span className="text-[13px] font-medium uppercase tracking-wider text-ink-soft">Body Mass Index</span>
                  <span className="text-[11px] text-primary px-1.5 py-0.5 rounded bg-surface-low font-medium">BMI Score</span>
                </div>
                <div className="flex flex-col">
                  <div className="flex items-baseline gap-1.5">
                    <span className="font-numeric text-[32px] font-semibold text-primary tracking-tight">{result}</span>
                    <span className="text-[12px] text-ink-soft">kg/m²</span>
                  </div>
                  <span className="text-[11px] text-ink-soft mt-1">
                    Category: <strong style={{ color: categoryColor }}>{category.name}</strong>
                  </span>
                </div>
                <div className="w-full flex flex-col gap-1.5 pt-1">
                  <div className="relative w-full h-3 rounded-full flex overflow-hidden">
                    {RANGES.map((r) => (
                      <div key={r.name} style={{ width: `${((r.max - r.min) / 25) * 100}%`, backgroundColor: r.color }} title={r.name} />
                    ))}
                    <div
                      className="absolute top-[-3px] w-1 h-[18px] bg-ink rounded"
                      style={{ left: `calc(${markerPct}% - 2px)` }}
                      title={`Your BMI: ${result}`}
                    />
                  </div>
                  <div className="flex items-center justify-between text-[11px] text-ink-soft">
                    {RANGES.map((r) => (
                      <span key={r.name} className="flex items-center gap-1">
                        <span className="w-2 h-2 rounded-full inline-block" style={{ backgroundColor: r.color }}></span> {r.name}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="bg-surface-low rounded-lg p-4 flex flex-col gap-1.5 text-[12px]">
                  <div className="flex justify-between">
                    <span className="text-ink-soft">Healthy weight range</span>
                    <span className="font-numeric text-ink font-semibold">{healthyRange.min} – {healthyRange.max} {healthyRange.unit}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-ink-soft">Healthy BMI range</span>
                    <span className="font-numeric text-ink font-semibold">18.5 – 24.9</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-ink-soft">BMI Prime (BMI ÷ 25)</span>
                    <span className="font-numeric text-ink font-semibold">{prime.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-ink-soft">Ponderal index (kg/m³)</span>
                    <span className="font-numeric text-ink font-semibold">{ponderal.toFixed(1)}</span>
                  </div>
                </div>
              </div>

              <div className="bg-surface-lowest rounded-xl p-4 shadow-sm">
                <div className="font-display text-[15px] font-semibold text-ink mb-1 flex items-center gap-1.5">
                  <LayoutGrid size={18} className="text-primary" />
                  Related Health Tools
                </div>
                <ul className="flex flex-col text-[12px]">
                  {RELATED.map((r) => (
                    <li key={r.slug}>
                      <Link to={`/health/${r.slug}`} className="text-link hover:text-link-dark hover:underline flex items-center justify-between py-1">
                        <span>{r.name}</span>
                        <ChevronRight size={16} className="opacity-40" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* CDC adult category table + child/teen note */}
          <div className="mt-6 grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
            <div className="md:col-span-7 bg-surface-lowest rounded-xl p-6 shadow-sm">
              <h2 className="font-display text-[18px] font-semibold text-ink mb-1">Adult BMI Categories (CDC)</h2>
              <p className="text-[14px] text-ink-soft mb-4">
                The CDC categories for adults aged 20 and older, with the weight range each one
                means at your height. Your row is highlighted.
              </p>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-[12px]">
                  <thead className="bg-surface-container text-[13px] font-medium text-ink">
                    <tr>
                      <th className="py-1.5 px-4 rounded-l">Category</th>
                      <th className="py-1.5 px-4 text-right">BMI (kg/m²)</th>
                      <th className="py-1.5 px-4 text-right rounded-r">Weight at your height</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-surface-container font-numeric text-[14px]">
                    {BMI_CATEGORIES.map((c) => (
                      <tr key={c.name} className={c.name === category.name ? "bg-surface-low font-semibold" : ""}>
                        <td className="py-1.5 px-4 font-medium text-ink">{c.name}</td>
                        <td className="py-1.5 px-4 text-right text-ink-soft">{c.rangeLabel}</td>
                        <td className="py-1.5 px-4 text-right text-ink-soft">
                          {c.min === 0
                            ? `Below ${bandWeight(c.max)}`
                            : c.max === Infinity
                              ? `${bandWeight(c.min)} or above`
                              : `${bandWeight(c.min)} – ${bandWeight(c.max - 0.1)}`}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="text-[12px] text-ink-soft mt-3">
                BMI Prime puts the same bands on a ratio scale: healthy weight is 0.74–0.99,
                overweight starts at 1.00, and obesity at 1.20.
              </p>
            </div>
            <div className="md:col-span-5 bg-surface-lowest rounded-xl p-6 shadow-sm">
              <h2 className="font-display text-[18px] font-semibold text-ink mb-1">Children &amp; Teens (Ages 2–19)</h2>
              <p className="text-[14px] text-ink-soft">
                Do not use the adult categories above for a child or teen. Their BMI is read as
                a <strong className="text-ink">BMI-for-age percentile</strong> — how it compares
                with others of the same sex and age on CDC growth charts (below the 5th
                percentile is underweight, 5th to below the 85th is healthy weight, 85th to
                below the 95th is overweight, and the 95th or above is obesity).
              </p>
              <p className="text-[14px] mt-3">
                <a
                  href="https://www.cdc.gov/bmi/child-teen-calculator/index.html"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-link hover:underline font-medium"
                >
                  Use the CDC Child and Teen BMI Calculator
                </a>{" "}
                <span className="text-ink-soft">for the percentile and category.</span>
              </p>
            </div>
          </div>

          <EmbedSnippet name="BMI Calculator" categorySlug="health" slug="bmi-calculator" defaultHeight={620} />

          <div className="mt-8 grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
            <div className="md:col-span-7 bg-surface-lowest rounded-xl p-6 shadow-sm">
              <h2 className="font-display text-[18px] font-semibold text-ink mb-1">BMI Formula Mechanics</h2>
              <p className="text-[14px] text-ink-soft mb-4">
                Body Mass Index estimates body fat from height and weight using a simple ratio:
              </p>
              <div className="bg-surface-low p-4 rounded-lg font-numeric text-[14px] text-ink text-center mb-4 space-y-1">
                <div>BMI = weight (kg) ÷ height (m)<sup>2</sup></div>
                <div>BMI Prime = BMI ÷ 25 &nbsp;·&nbsp; Ponderal index = weight (kg) ÷ height (m)<sup>3</sup></div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[12px]">
                <div className="flex gap-1.5"><strong className="font-numeric text-primary">18.5–24.9:</strong><span className="text-ink-soft">Normal, healthy weight range</span></div>
                <div className="flex gap-1.5"><strong className="font-numeric text-primary">&lt; 18.5:</strong><span className="text-ink-soft">Underweight — consider gaining weight</span></div>
                <div className="flex gap-1.5"><strong className="font-numeric text-primary">25–29.9:</strong><span className="text-ink-soft">Overweight — lifestyle review advised</span></div>
                <div className="flex gap-1.5"><strong className="font-numeric text-primary">≥ 30:</strong><span className="text-ink-soft">Obese — consult a health professional</span></div>
              </div>
            </div>
            <div className="md:col-span-5 bg-surface-lowest rounded-xl p-6 shadow-sm">
              <h2 className="font-display text-[18px] font-semibold text-ink mb-3">Frequently Asked Questions</h2>
              <div className="space-y-4 text-[12px]">
                {FAQS.map((f, i) => (
                  <div key={i}>
                    <h3 className="font-display text-[15px] font-semibold text-ink mb-1">{f.question}</h3>
                    <p className="text-ink-soft">{f.answer}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* In-depth guide (same position as in CalculatorTemplate) */}
          <LazyGuideSections slug="bmi-calculator" />

          <TrustBlock
            sources={sourcesForCalculator("bmi-calculator", "health")}
            disclaimer="BMI is a screening measure, not a diagnosis. This calculator is an educational estimate, not medical advice."
          />

          <div className="mt-8 pt-6 border-t border-surface-container">
            <h3 className="font-display text-[18px] font-semibold text-ink mb-4">More Health Tools on TheCalculator.us</h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-[12px]">
              {dirGroups.map((g) => (
                <div key={g.name} className="flex flex-col gap-1">
                  <span className="font-display text-[15px] font-semibold text-ink mb-1">{g.name}</span>
                  {g.items.map((c) => (
                    <Link key={c.slug} to={`/${c.categorySlug}/${c.slug}`} className="text-link hover:underline">
                      {c.name}
                    </Link>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BmiCalculator;
