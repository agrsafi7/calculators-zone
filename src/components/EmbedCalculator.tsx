import { useMemo, useState } from "react";
import type { ReactNode } from "react";
import SEO from "@/components/SEO";
import type { CalculatorConfig } from "@/components/CalculatorTemplate";
import type { ScienceCalculatorConfig } from "@/data/science/types";
import { calculatorPath } from "@/lib/embed";
import {
  bmiCategory,
  bmiFromImperial,
  bmiFromMetric,
  healthyWeightRangeKg,
  percentChange,
  percentDifference,
  percentOf,
  reversePercentage,
  simulateMortgage,
  whatPercent,
} from "@/lib/flagship-math";

// Compact calculator-only views for /embed/<category>/<slug>: no site nav,
// footer, related links or ads — just the tool and a visible attribution
// link to the full calculator page. Generic calculators reuse their
// config's own calculate() and the flagship embeds reuse flagship-math,
// so embedded numbers always match the main pages.

const inputCls =
  "w-full bg-transparent px-2 py-1.5 font-numeric text-[14px] text-right text-ink focus:outline-none";
const wrapCls =
  "flex items-center rounded-lg bg-surface-low overflow-hidden w-full sm:w-56 focus-within:bg-surface-lowest focus-within:ring-2 focus-within:ring-primary";
const affixCls = "px-2 font-numeric text-[14px] text-ink-soft bg-surface-container py-1.5";
const labelCls = "text-[13px] font-medium text-ink";
const rowCls = "flex flex-col sm:flex-row sm:items-center justify-between gap-1.5";

export const EmbedShell = ({
  name,
  categorySlug,
  slug,
  description,
  children,
}: {
  name: string;
  categorySlug: string;
  slug: string;
  description: string;
  children: ReactNode;
}) => (
  <div className="w-full bg-background min-h-screen px-3 py-4">
    <SEO
      title={name}
      description={description}
      canonical={calculatorPath(categorySlug, slug)}
      noindex
    />
    <div className="max-w-[720px] mx-auto bg-surface-lowest rounded-xl p-5 shadow-sm">
      <h1 className="font-display text-[20px] font-semibold text-ink tracking-tight mb-4">
        {name}
      </h1>
      {children}
      <p className="mt-5 pt-3 border-t border-surface-container text-[12px] text-ink-soft">
        <a
          href={calculatorPath(categorySlug, slug)}
          target="_top"
          className="text-link hover:underline font-medium"
        >
          Calculator by TheCalculator.us
        </a>{" "}
        — open the full {name} for the formula, examples and FAQs.
      </p>
    </div>
  </div>
);

const ResultBox = ({
  primaryLabel,
  primaryValue,
  rows,
}: {
  primaryLabel: string;
  primaryValue: string;
  rows: { label: string; value: string }[];
}) => (
  <div className="bg-surface-low rounded-lg p-4 mt-4" aria-live="polite">
    <span className="text-[11px] uppercase tracking-wider text-ink-soft">{primaryLabel}</span>
    <div className="font-numeric text-[28px] font-semibold text-primary tracking-tight">
      {primaryValue}
    </div>
    {rows.length > 0 && (
      <div className="flex flex-col divide-y divide-surface-container text-[12px] mt-2">
        {rows.map((r, i) => (
          <div key={i} className="flex justify-between gap-3 py-1.5">
            <span className="text-ink-soft">{r.label}</span>
            <span className="font-numeric text-[14px] text-ink text-right">{r.value}</span>
          </div>
        ))}
      </div>
    )}
  </div>
);

// ------------------------------------------------------- generic calculators

export const GenericEmbed = ({ config }: { config: CalculatorConfig }) => {
  const getDefaults = () => {
    const d: Record<string, any> = {};
    config.inputs.forEach((inp) => {
      d[inp.id] = inp.defaultValue;
    });
    return d;
  };
  const [values, setValues] = useState<Record<string, any>>(getDefaults);

  const results = useMemo(() => {
    try {
      return config.calculate(values).map((r) => {
        const v = String(r?.value ?? "");
        return /NaN|Infinity|undefined/.test(v) ? { ...r, value: "—" } : r;
      });
    } catch {
      return [{ label: "Error", value: "Check inputs", highlight: false }];
    }
  }, [values, config]);

  const handleChange = (id: string, val: number | string) => {
    const inp = config.inputs.find((i) => i.id === id);
    let clamped: number | string = val;
    if (typeof val === "number" && Number.isFinite(val) && inp) {
      let num = val;
      if (inp.min !== undefined && num < inp.min) num = inp.min;
      if (inp.max !== undefined && num > inp.max) num = inp.max;
      clamped = num;
    }
    setValues((prev) => ({ ...prev, [id]: clamped }));
  };

  const primary = results.find((r) => r.highlight) ?? results[0];
  const rest = results.filter((r) => r !== primary);

  return (
    <EmbedShell
      name={config.name}
      categorySlug={config.categorySlug}
      slug={config.slug}
      description={config.metaDescription}
    >
      <form className="space-y-3" onSubmit={(e) => e.preventDefault()}>
        {config.inputs.map((inp) =>
          inp.type === "textarea" ? (
            <div key={inp.id} className="flex flex-col gap-1.5">
              <label className={labelCls} htmlFor={`embed-inp-${inp.id}`}>
                {inp.label}
              </label>
              <textarea
                id={`embed-inp-${inp.id}`}
                rows={4}
                value={values[inp.id] ?? ""}
                onChange={(e) => handleChange(inp.id, e.target.value)}
                className="w-full px-3 py-2 rounded-lg bg-surface-low text-[14px] text-ink focus:outline-none focus:ring-2 focus:ring-primary resize-y"
              />
            </div>
          ) : (
            <div key={inp.id} className={rowCls}>
              <label className={labelCls} htmlFor={`embed-inp-${inp.id}`}>
                {inp.label}
              </label>
              {inp.type === "select" && inp.options ? (
                <select
                  id={`embed-inp-${inp.id}`}
                  value={values[inp.id]}
                  onChange={(e) => handleChange(inp.id, Number(e.target.value))}
                  className="w-full sm:w-56 px-3 py-1.5 rounded-lg bg-surface-low text-[14px] font-numeric text-ink focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  {inp.options.map((o) => (
                    <option key={o.value} value={o.value}>
                      {o.label}
                    </option>
                  ))}
                </select>
              ) : inp.type === "text" ? (
                <div className={wrapCls}>
                  <input
                    id={`embed-inp-${inp.id}`}
                    className={inputCls}
                    type="text"
                    value={values[inp.id] ?? ""}
                    onChange={(e) => handleChange(inp.id, e.target.value)}
                  />
                </div>
              ) : (
                <div className={wrapCls}>
                  {inp.prefix && <span className={affixCls}>{inp.prefix}</span>}
                  <input
                    id={`embed-inp-${inp.id}`}
                    className={inputCls}
                    type="number"
                    step={inp.step || 1}
                    min={inp.min}
                    max={inp.max}
                    value={values[inp.id]}
                    onChange={(e) => handleChange(inp.id, Number(e.target.value))}
                  />
                  {inp.suffix && <span className={affixCls}>{inp.suffix}</span>}
                </div>
              )}
            </div>
          )
        )}
      </form>
      {primary && (
        <ResultBox
          primaryLabel={primary.label}
          primaryValue={primary.value}
          rows={rest.map((r) => ({ label: r.label, value: r.value }))}
        />
      )}
    </EmbedShell>
  );
};

// ------------------------------------------------------- science calculators

const fmtSci = (n: number): string => {
  if (!isFinite(n)) return "—";
  const abs = Math.abs(n);
  if (abs !== 0 && (abs < 0.001 || abs >= 1e7)) return n.toExponential(4);
  return n.toLocaleString(undefined, { maximumFractionDigits: 6 });
};

export const ScienceEmbed = ({ config }: { config: ScienceCalculatorConfig }) => {
  const [target, setTarget] = useState(config.defaultTarget);
  const [values, setValues] = useState<Record<string, string>>(() => {
    const out: Record<string, string> = {};
    config.variables.forEach((v) => {
      out[v.key] = v.defaultValue !== undefined ? String(v.defaultValue) : "";
    });
    return out;
  });
  const [units, setUnits] = useState<Record<string, string>>(() => {
    const out: Record<string, string> = {};
    config.variables.forEach((v) => {
      out[v.key] = v.defaultUnit ?? v.units[0].label;
    });
    return out;
  });

  const inputVars = config.variables.filter((v) => v.key !== target);
  const targetVar = config.variables.find((v) => v.key === target)!;

  const { result, error } = useMemo(() => {
    try {
      const base: Record<string, number> = {};
      for (const v of inputVars) {
        const raw = values[v.key];
        if (raw === "" || raw === undefined) {
          return { result: null, error: `Enter a value for ${v.label}.` };
        }
        const num = Number(raw);
        if (!isFinite(num)) return { result: null, error: `${v.label} must be a number.` };
        const unit = v.units.find((u) => u.label === units[v.key]) ?? v.units[0];
        base[v.key] = num * unit.toBase;
      }
      const res = config.solve(target, base, units);
      if (!isFinite(res.value)) {
        return { result: null, error: "Result is undefined. Check your inputs." };
      }
      return { result: res, error: null as string | null };
    } catch (e) {
      return { result: null, error: (e as Error).message };
    }
    // inputVars is derived from config + target each render
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [config, target, values, units]);

  return (
    <EmbedShell
      name={config.title}
      categorySlug={config.categorySlug}
      slug={config.slug}
      description={config.metaDescription}
    >
      <form className="space-y-3" onSubmit={(e) => e.preventDefault()}>
        <div className={rowCls}>
          <label className={labelCls} htmlFor="embed-solve-for">
            Solve for
          </label>
          <select
            id="embed-solve-for"
            value={target}
            onChange={(e) => setTarget(e.target.value)}
            className="w-full sm:w-56 px-3 py-1.5 rounded-lg bg-surface-low text-[14px] text-ink focus:outline-none focus:ring-2 focus:ring-primary"
          >
            {config.solveFor.map((key) => {
              const v = config.variables.find((x) => x.key === key)!;
              return (
                <option key={key} value={key}>
                  {v.label} ({v.symbol})
                </option>
              );
            })}
          </select>
        </div>
        {inputVars.map((v) => (
          <div key={v.key} className={rowCls}>
            <label className={labelCls} htmlFor={`embed-sci-${v.key}`}>
              {v.label} ({v.symbol})
            </label>
            <div className="flex items-center gap-2 w-full sm:w-56">
              <div className={`${wrapCls} flex-1`}>
                <input
                  id={`embed-sci-${v.key}`}
                  className={inputCls}
                  type="number"
                  value={values[v.key] ?? ""}
                  onChange={(e) => setValues((s) => ({ ...s, [v.key]: e.target.value }))}
                />
              </div>
              <select
                aria-label={`${v.label} unit`}
                value={units[v.key]}
                onChange={(e) => setUnits((s) => ({ ...s, [v.key]: e.target.value }))}
                className="px-2 py-1.5 rounded-lg bg-surface-low text-[13px] font-numeric text-ink focus:outline-none focus:ring-2 focus:ring-primary"
              >
                {v.units.map((u) => (
                  <option key={u.label} value={u.label}>
                    {u.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        ))}
      </form>
      {error ? (
        <p className="text-[13px] text-ink-soft bg-surface-low rounded-lg px-3 py-2 mt-4">{error}</p>
      ) : result ? (
        <ResultBox
          primaryLabel={`${targetVar.label} (${targetVar.symbol})`}
          primaryValue={`${fmtSci(result.value)} ${result.unit}`}
          rows={[{ label: "Formula", value: result.formula }]}
        />
      ) : null}
    </EmbedShell>
  );
};

// ------------------------------------------------------ flagship: mortgage

const fmtMoney = (n: number, d = 2) =>
  "$" + n.toLocaleString("en-US", { minimumFractionDigits: d, maximumFractionDigits: d });

const NumRow = ({
  id,
  label,
  value,
  onChange,
  prefix,
  suffix,
  step = 1,
  min = 0,
}: {
  id: string;
  label: string;
  value: number;
  onChange: (n: number) => void;
  prefix?: string;
  suffix?: string;
  step?: number;
  min?: number;
}) => (
  <div className={rowCls}>
    <label className={labelCls} htmlFor={id}>
      {label}
    </label>
    <div className={wrapCls}>
      {prefix && <span className={affixCls}>{prefix}</span>}
      <input
        id={id}
        className={inputCls}
        type="number"
        min={min}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
      />
      {suffix && <span className={affixCls}>{suffix}</span>}
    </div>
  </div>
);

export const MortgageEmbed = () => {
  const [homePrice, setHomePrice] = useState(400000);
  const [downPayment, setDownPayment] = useState(80000);
  const [loanTerm, setLoanTerm] = useState(30);
  const [interestRate, setInterestRate] = useState(6.5);
  const [propertyTax, setPropertyTax] = useState(4200);
  const [homeInsurance, setHomeInsurance] = useState(1200);

  const principal = Math.max(0, homePrice - downPayment);
  const sim = simulateMortgage({
    principal,
    annualRatePct: interestRate,
    termMonths: loanTerm * 12,
  });
  const monthlyTax = propertyTax / 12;
  const monthlyIns = homeInsurance / 12;
  const totalMonthly = sim.monthlyPI + monthlyTax + monthlyIns;

  return (
    <EmbedShell
      name="Mortgage Calculator"
      categorySlug="finance"
      slug="mortgage-calculator"
      description="Free mortgage calculator. Estimate monthly PITI payments, total interest, and view the full amortization schedule."
    >
      <form className="space-y-3" onSubmit={(e) => e.preventDefault()}>
        <NumRow id="embed-mc-price" label="Home Price" value={homePrice} onChange={setHomePrice} prefix="$" step={1000} />
        <NumRow id="embed-mc-down" label="Down Payment" value={downPayment} onChange={setDownPayment} prefix="$" step={500} />
        <div className={rowCls}>
          <label className={labelCls} htmlFor="embed-mc-term">
            Loan Term
          </label>
          <select
            id="embed-mc-term"
            value={loanTerm}
            onChange={(e) => setLoanTerm(Number(e.target.value))}
            className="w-full sm:w-56 px-3 py-1.5 rounded-lg bg-surface-low text-[14px] font-numeric text-ink focus:outline-none focus:ring-2 focus:ring-primary"
          >
            {[30, 20, 15, 10].map((t) => (
              <option key={t} value={t}>
                {t} years
              </option>
            ))}
          </select>
        </div>
        <NumRow id="embed-mc-rate" label="Interest Rate (APR)" value={interestRate} onChange={setInterestRate} suffix="%" step={0.05} />
        <NumRow id="embed-mc-tax" label="Property Taxes (Annual)" value={propertyTax} onChange={setPropertyTax} prefix="$" step={50} />
        <NumRow id="embed-mc-ins" label="Homeowners Insurance (Annual)" value={homeInsurance} onChange={setHomeInsurance} prefix="$" step={50} />
      </form>
      <ResultBox
        primaryLabel="Monthly payment (PITI)"
        primaryValue={`${fmtMoney(totalMonthly)} / month`}
        rows={[
          { label: "Principal & Interest", value: fmtMoney(sim.monthlyPI) },
          { label: "Property Taxes (Monthly)", value: fmtMoney(monthlyTax) },
          { label: "Homeowners Insurance (Monthly)", value: fmtMoney(monthlyIns) },
          { label: "Loan Amount", value: fmtMoney(principal, 0) },
          { label: "Total Interest Paid", value: fmtMoney(sim.totalInterest, 0) },
        ]}
      />
    </EmbedShell>
  );
};

// ----------------------------------------------------------- flagship: BMI

export const BmiEmbed = () => {
  const [unit, setUnit] = useState<"imperial" | "metric">("imperial");
  const [weight, setWeight] = useState(154);
  const [heightFt, setHeightFt] = useState(5);
  const [heightIn, setHeightIn] = useState(9);
  const [weightKg, setWeightKg] = useState(70);
  const [heightCm, setHeightCm] = useState(175);

  const bmi =
    unit === "imperial"
      ? bmiFromImperial(weight, heightFt * 12 + heightIn)
      : bmiFromMetric(weightKg, heightCm / 100);
  const rounded = Math.round(bmi * 10) / 10;
  const heightM = unit === "imperial" ? (heightFt * 12 + heightIn) * 0.0254 : heightCm / 100;
  const range = healthyWeightRangeKg(heightM);
  const rangeLabel =
    unit === "imperial"
      ? `${Math.round(range.minKg * 2.20462)} – ${Math.round(range.maxKg * 2.20462)} lbs`
      : `${Math.round(range.minKg)} – ${Math.round(range.maxKg)} kg`;

  return (
    <EmbedShell
      name="BMI Calculator"
      categorySlug="health"
      slug="bmi-calculator"
      description="Free BMI calculator. Calculate your Body Mass Index with imperial or metric units and see the healthy weight range for your height."
    >
      <form className="space-y-3" onSubmit={(e) => e.preventDefault()}>
        <div className={rowCls}>
          <label className={labelCls}>Units</label>
          <div className="grid grid-cols-2 gap-1 bg-surface-low p-1 rounded-lg w-full sm:w-56">
            {(["imperial", "metric"] as const).map((u) => (
              <button
                key={u}
                type="button"
                onClick={() => setUnit(u)}
                className={`py-1.5 text-center rounded text-[13px] font-medium capitalize transition-colors ${
                  unit === u
                    ? "bg-surface-lowest text-primary font-semibold shadow-sm"
                    : "text-ink-soft hover:text-ink"
                }`}
              >
                {u === "imperial" ? "Imperial (lb/in)" : "Metric (kg/cm)"}
              </button>
            ))}
          </div>
        </div>
        {unit === "imperial" ? (
          <>
            <NumRow id="embed-bmi-w" label="Weight" value={weight} onChange={setWeight} suffix="lbs" min={1} />
            <div className={rowCls}>
              <label className={labelCls}>Height</label>
              <div className="flex items-center gap-2 w-full sm:w-56">
                <div className={`${wrapCls} flex-1`}>
                  <input
                    className={inputCls}
                    type="number"
                    min={0}
                    value={heightFt}
                    aria-label="Height feet"
                    onChange={(e) => setHeightFt(Number(e.target.value))}
                  />
                  <span className={affixCls}>ft</span>
                </div>
                <div className={`${wrapCls} flex-1`}>
                  <input
                    className={inputCls}
                    type="number"
                    min={0}
                    max={11}
                    value={heightIn}
                    aria-label="Height inches"
                    onChange={(e) => setHeightIn(Number(e.target.value))}
                  />
                  <span className={affixCls}>in</span>
                </div>
              </div>
            </div>
          </>
        ) : (
          <>
            <NumRow id="embed-bmi-kg" label="Weight" value={weightKg} onChange={setWeightKg} suffix="kg" min={1} />
            <NumRow id="embed-bmi-cm" label="Height" value={heightCm} onChange={setHeightCm} suffix="cm" min={1} />
          </>
        )}
      </form>
      <ResultBox
        primaryLabel="Body Mass Index"
        primaryValue={`${rounded} kg/m²`}
        rows={[
          { label: "Category (adults)", value: bmiCategory(rounded).name },
          { label: "Healthy weight range", value: rangeLabel },
          { label: "Healthy BMI range", value: "18.5 – 24.9" },
        ]}
      />
    </EmbedShell>
  );
};

// ---------------------------------------------------- flagship: percentage

export type PctMode = "percentOf" | "whatPercent" | "change" | "difference" | "reverse";

const PCT_LABELS: Record<PctMode, { label: string; input1: string; input2: string }> = {
  percentOf: { label: "X% of Y", input1: "Percentage (X)", input2: "Value (Y)" },
  whatPercent: { label: "X is what % of Y?", input1: "Value (X)", input2: "Total (Y)" },
  change: { label: "% Change", input1: "From Value", input2: "To Value" },
  difference: { label: "% Difference", input1: "First Value", input2: "Second Value" },
  reverse: { label: "Reverse %", input1: "Final Value", input2: "Percentage (%)" },
};

export const percentageSentence = (
  mode: PctMode,
  val1: number,
  val2: number,
  direction: "increase" | "decrease"
): { center: string; sentence: string } => {
  const fmt = (n: number) => n.toFixed(2);
  switch (mode) {
    case "percentOf": {
      const r = percentOf(val1, val2);
      return { center: fmt(r), sentence: `${val1}% of ${val2} = ${fmt(r)}` };
    }
    case "whatPercent": {
      const r = whatPercent(val1, val2);
      return r === null
        ? { center: "—", sentence: "Undefined: the total (Y) cannot be 0." }
        : { center: `${fmt(r)}%`, sentence: `${val1} is ${fmt(r)}% of ${val2}` };
    }
    case "change": {
      const r = percentChange(val1, val2);
      return r === null
        ? { center: "—", sentence: "Undefined: the starting value cannot be 0." }
        : {
            center: `${r >= 0 ? "+" : ""}${fmt(r)}%`,
            sentence: `Change from ${val1} to ${val2} = ${r >= 0 ? "+" : ""}${fmt(r)}%`,
          };
    }
    case "difference": {
      const r = percentDifference(val1, val2);
      return r === null
        ? { center: "—", sentence: "Undefined: the average of the two values is 0." }
        : {
            center: `${fmt(r)}%`,
            sentence: `Percentage difference between ${val1} and ${val2} = ${fmt(r)}%`,
          };
    }
    case "reverse": {
      const r = reversePercentage(val1, val2, direction);
      return r === null
        ? { center: "—", sentence: "Undefined: a 100% decrease leaves nothing to reverse." }
        : {
            center: fmt(r),
            sentence: `${val1} after a ${val2}% ${direction} came from ${fmt(r)}`,
          };
    }
  }
};

export const PercentageEmbed = () => {
  const [mode, setMode] = useState<PctMode>("whatPercent");
  const [val1, setVal1] = useState(25);
  const [val2, setVal2] = useState(200);
  const [direction, setDirection] = useState<"increase" | "decrease">("decrease");
  const computed = percentageSentence(mode, val1, val2, direction);
  const current = PCT_LABELS[mode];

  return (
    <EmbedShell
      name="Percentage Calculator"
      categorySlug="math"
      slug="percentage-calculator"
      description="Free percentage calculator: X% of Y, X is what percent of Y, percentage change, percentage difference, and reverse percentage."
    >
      <form className="space-y-3" onSubmit={(e) => e.preventDefault()}>
        <div className={rowCls}>
          <label className={labelCls} htmlFor="embed-pct-mode">
            Calculation Type
          </label>
          <select
            id="embed-pct-mode"
            value={mode}
            onChange={(e) => setMode(e.target.value as PctMode)}
            className="w-full sm:w-56 px-3 py-1.5 rounded-lg bg-surface-low text-[14px] text-ink focus:outline-none focus:ring-2 focus:ring-primary"
          >
            {(Object.keys(PCT_LABELS) as PctMode[]).map((m) => (
              <option key={m} value={m}>
                {PCT_LABELS[m].label}
              </option>
            ))}
          </select>
        </div>
        <NumRow id="embed-pct-v1" label={current.input1} value={val1} onChange={setVal1} step={0.01} min={-1e12} />
        <NumRow id="embed-pct-v2" label={current.input2} value={val2} onChange={setVal2} step={0.01} min={-1e12} />
        {mode === "reverse" && (
          <div className={rowCls}>
            <label className={labelCls}>The final value is after a</label>
            <div className="grid grid-cols-2 gap-1 bg-surface-low p-1 rounded-lg w-full sm:w-56">
              {(["increase", "decrease"] as const).map((d) => (
                <button
                  key={d}
                  type="button"
                  onClick={() => setDirection(d)}
                  className={`py-1.5 text-center rounded text-[13px] font-medium capitalize transition-colors ${
                    direction === d
                      ? "bg-surface-lowest text-primary font-semibold shadow-sm"
                      : "text-ink-soft hover:text-ink"
                  }`}
                >
                  {d}
                </button>
              ))}
            </div>
          </div>
        )}
      </form>
      <ResultBox
        primaryLabel={current.label}
        primaryValue={computed.center}
        rows={[{ label: "In words", value: computed.sentence }]}
      />
    </EmbedShell>
  );
};
