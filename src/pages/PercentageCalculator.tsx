import { useState, useEffect, useMemo } from "react";
import { Link } from "react-router-dom";
import SEO from "@/components/SEO";
import LazyGuideSections from "@/components/LazyGuideSections";
import { addRecentCalculator, uniqueCalculators } from "@/lib/calculator-utils";
import EmbedSnippet from "@/components/EmbedSnippet";
import { percentageSentence } from "@/components/EmbedCalculator";
import type { PctMode } from "@/components/EmbedCalculator";
import { Calculator, ChevronRight, LayoutGrid } from "lucide-react";

const RELATED = [
  { name: "GPA Calculator", slug: "gpa-calculator" },
  { name: "Percent Off Calculator", slug: "percent-off-calculator" },
  { name: "Tip Calculator", slug: "tip-calculator" },
  { name: "Fraction Calculator", slug: "fraction-calculator" },
  { name: "Average Calculator", slug: "average-calculator" },
];

const FAQS = [
  {
    question: "How do I calculate what percent one number is of another?",
    answer: "Divide the part by the whole and multiply by 100. For example, 25 is (25 ÷ 200) × 100 = 12.5% of 200.",
  },
  {
    question: "How do I find X percent of a number?",
    answer: "Convert the percent to a decimal and multiply. For example, 25% of 200 = 0.25 × 200 = 50.",
  },
  {
    question: "What is the difference between percentage change and percentage difference?",
    answer: "Percentage change compares a new value with an old value: (new − old) ÷ old × 100, so direction matters — 80 to 100 is +25%, but 100 to 80 is −20%. Percentage difference compares two values with neither treated as the starting point: |a − b| divided by their average, times 100. The percentage difference between 80 and 100 is 22.22% either way round.",
  },
  {
    question: "How do I reverse a percentage increase or decrease?",
    answer: "Divide the final value by the multiplier. After a 20% decrease, divide by 0.80: 80 ÷ 0.80 = 100, the original value. After a 20% increase, divide by 1.20: 120 ÷ 1.20 = 100. Subtracting 20% from 80 would give 64, which is wrong — the percentage was taken from the larger original amount.",
  },
  {
    question: "How do I calculate percentage change?",
    answer: "Subtract the old value from the new value, divide by the old value, and multiply by 100. A positive result is an increase; negative is a decrease.",
  },
];

const PercentageCalculator = () => {
  const [mode, setMode] = useState<PctMode>("whatPercent");
  const [direction, setDirection] = useState<"increase" | "decrease">("decrease");
  const [val1, setVal1] = useState(25);
  const [val2, setVal2] = useState(200);

  useEffect(() => {
    addRecentCalculator({
      slug: "percentage-calculator",
      categorySlug: "math",
      name: "Percentage Calculator",
      category: "Math",
    });
  }, []);

  const computed = useMemo(
    () => percentageSentence(mode, val1, val2, direction),
    [mode, val1, val2, direction]
  );

  const handleReset = () => {
    setVal1(25);
    setVal2(200);
  };

  const modeLabels: Record<PctMode, { label: string; input1: string; input2: string }> = {
    percentOf: { label: "X% of Y", input1: "Percentage (X)", input2: "Value (Y)" },
    whatPercent: { label: "X is what % of Y?", input1: "Value (X)", input2: "Total (Y)" },
    change: { label: "% Change", input1: "From Value", input2: "To Value" },
    difference: { label: "% Difference", input1: "First Value", input2: "Second Value" },
    reverse: { label: "Reverse %", input1: "Final Value", input2: "Percentage (%)" },
  };
  const current = modeLabels[mode];

  const mathCalcs = uniqueCalculators.filter((c) => c.categorySlug === "math" && c.slug !== "percentage-calculator");
  const dirGroups = (() => {
    const map = new Map<string, typeof mathCalcs>();
    for (const c of mathCalcs) {
      const k = (c as any).subcategory || "General";
      if (!map.has(k)) map.set(k, []);
      map.get(k)!.push(c);
    }
    return [...map.entries()].sort((a, b) => b[1].length - a[1].length).slice(0, 4)
      .map(([name, items]) => ({ name, items: items.slice(0, 4) }));
  })();

  const numInput = "w-full bg-transparent px-2 py-1.5 font-numeric text-[14px] text-right text-ink focus:outline-none";
  const wrap = "flex items-center rounded-lg bg-surface-low overflow-hidden w-full sm:w-64 focus-within:bg-surface-lowest focus-within:ring-2 focus-within:ring-primary";

  return (
    <div className="w-full bg-background min-h-[calc(100vh-144px)]">
      <SEO
        title="Percentage Calculator"
        description="Free percentage calculator with five modes: X% of Y, X is what percent of Y, percentage change, percentage difference, and reverse percentage — with worked examples."
        canonical="/math/percentage-calculator"
        breadcrumbs={[
          { name: "Home", url: "/" },
          { name: "Math", url: "/category/math" },
          { name: "Percentage Calculator", url: "/math/percentage-calculator" },
        ]}
        faqs={FAQS}
      />

      <div className="max-w-[1200px] mx-auto px-4 md:px-6 lg:px-10 py-5">
        <div className="flex flex-col w-full">
          <div className="flex flex-col mb-4">
            <div className="flex items-center gap-1.5 text-[11px] text-ink-soft">
              <Link className="hover:text-primary transition-colors" to="/">Home</Link>
              <span className="opacity-50">/</span>
              <Link className="hover:text-primary transition-colors" to="/category/math">Math</Link>
              <span className="opacity-50">/</span>
              <span className="text-ink font-medium">Percentage Calculator</span>
            </div>
            <h1 className="font-display text-[24px] font-semibold text-ink tracking-tight mt-1">Percentage Calculator</h1>
            <div className="mt-2 bg-surface-lowest rounded-xl px-4 py-3 shadow-sm">
              <p className="text-[14px] text-ink-soft">
                <strong className="text-ink">Quick answer:</strong> Calculate percentages five
                ways in one tool: X percent of Y, X is what percent of Y, percentage change,
                percentage difference, and reverse percentage (find the original value before
                an increase or decrease).
              </p>
              <p className="text-[13px] mt-1.5">
                <Link to="/blog/how-to-calculate-percentage-complete-guide" className="text-link hover:underline font-medium">
                  Read the guide: How to Calculate Percentage: The Complete Guide (With Shortcuts)
                </Link>
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-7">
              <div className="bg-surface-lowest rounded-xl p-6 shadow-sm">
                <form className="space-y-3" onSubmit={(e) => e.preventDefault()}>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[13px] font-medium text-ink">Calculation Type</label>
                    <div className="grid grid-cols-2 sm:grid-cols-5 gap-1 bg-surface-low p-1 rounded-lg w-full">
                      {(Object.keys(modeLabels) as PctMode[]).map((m) => (
                        <button
                          key={m} type="button" onClick={() => setMode(m)}
                          className={`py-1.5 px-1 text-center rounded text-[12px] font-medium transition-colors ${
                            mode === m ? "bg-surface-lowest text-primary font-semibold shadow-sm" : "text-ink-soft hover:text-ink"
                          }`}
                        >
                          {modeLabels[m].label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1.5">
                    <label className="text-[13px] font-medium text-ink" htmlFor="pct-v1">{current.input1}</label>
                    <div className={wrap}>
                      <input id="pct-v1" type="number" value={val1}
                        onChange={(e) => setVal1(Number(e.target.value))} className={numInput} />
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1.5">
                    <label className="text-[13px] font-medium text-ink" htmlFor="pct-v2">{current.input2}</label>
                    <div className={wrap}>
                      <input id="pct-v2" type="number" value={val2}
                        onChange={(e) => setVal2(Number(e.target.value))} className={numInput} />
                    </div>
                  </div>

                  {mode === "reverse" && (
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1.5">
                      <label className="text-[13px] font-medium text-ink">The final value is after a</label>
                      <div className="grid grid-cols-2 gap-1 bg-surface-low p-1 rounded-lg w-full sm:w-64">
                        {(["increase", "decrease"] as const).map((d) => (
                          <button
                            key={d} type="button" onClick={() => setDirection(d)}
                            className={`py-1.5 text-center rounded text-[13px] font-medium capitalize transition-colors ${
                              direction === d ? "bg-surface-lowest text-primary font-semibold shadow-sm" : "text-ink-soft hover:text-ink"
                            }`}
                          >
                            {d}
                          </button>
                        ))}
                      </div>
                    </div>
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
                  <span className="text-[13px] font-medium uppercase tracking-wider text-ink-soft">Percentage Result</span>
                  <span className="text-[11px] text-primary px-1.5 py-0.5 rounded bg-surface-low font-medium">{current.label}</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-[11px] uppercase tracking-wider text-ink-soft mb-1">{current.label}</span>
                  <div className="flex items-baseline gap-1.5">
                    <span className="font-numeric text-[32px] font-semibold text-primary tracking-tight">{computed.center}</span>
                  </div>
                </div>
                <div className="bg-surface-low rounded-lg p-4 text-[12px]">
                  <div className="flex justify-between">
                    <span className="text-ink-soft">In words</span>
                    <span className="font-numeric text-ink font-semibold text-right">{computed.sentence}</span>
                  </div>
                </div>
              </div>

              <div className="bg-surface-lowest rounded-xl p-4 shadow-sm">
                <div className="font-display text-[15px] font-semibold text-ink mb-1 flex items-center gap-1.5">
                  <LayoutGrid size={18} className="text-primary" />
                  Related Math Tools
                </div>
                <ul className="flex flex-col text-[12px]">
                  {/* Slugs resolve through the manifest so each link uses
                      the calculator's canonical category — two entries
                      here (Tip, Percent Off) are finance, not math, and
                      the old hardcoded /math/ prefix 404d. */}
                  {RELATED.map((r) => {
                    const live = uniqueCalculators.find((u) => u.slug === r.slug);
                    if (!live) return null;
                    return (
                      <li key={r.slug}>
                        <Link to={`/${live.categorySlug}/${r.slug}`} className="text-link hover:text-link-dark hover:underline flex items-center justify-between py-1">
                          <span>{r.name}</span>
                          <ChevronRight size={16} className="opacity-40" />
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>
          </div>

          {/* Worked examples for all five modes */}
          <div className="mt-6 bg-surface-lowest rounded-xl p-6 shadow-sm">
            <h2 className="font-display text-[18px] font-semibold text-ink mb-1">Worked Examples</h2>
            <p className="text-[14px] text-ink-soft mb-4">
              One checked example for each mode — try the same numbers in the calculator above.
            </p>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-[12px]">
                <thead className="bg-surface-container text-[13px] font-medium text-ink">
                  <tr>
                    <th className="py-1.5 px-4 rounded-l">Mode</th>
                    <th className="py-1.5 px-4">Question</th>
                    <th className="py-1.5 px-4">Working</th>
                    <th className="py-1.5 px-4 text-right rounded-r">Answer</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-surface-container font-numeric text-[14px]">
                  {[
                    ["X% of Y", "What is 15% of 240?", "0.15 × 240", "36"],
                    ["X is what % of Y?", "45 is what percent of 180?", "(45 ÷ 180) × 100", "25%"],
                    ["% Change", "A price rises from 80 to 100", "((100 − 80) ÷ 80) × 100", "+25%"],
                    ["% Difference", "Difference between 80 and 100", "|80 − 100| ÷ 90 × 100", "22.22%"],
                    ["Reverse %", "90 after a 10% decrease — original?", "90 ÷ (1 − 0.10)", "100"],
                  ].map(([modeName, q, working, answer]) => (
                    <tr key={modeName}>
                      <td className="py-1.5 px-4 font-medium text-ink">{modeName}</td>
                      <td className="py-1.5 px-4 text-ink-soft">{q}</td>
                      <td className="py-1.5 px-4 text-ink-soft">{working}</td>
                      <td className="py-1.5 px-4 text-right font-semibold text-ink">{answer}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-[12px] text-ink-soft mt-3">
              Notice the change and difference rows use the same two numbers but answer
              different questions: change is measured from the starting value (80), difference
              from the average of the two (90).
            </p>
          </div>

          <EmbedSnippet name="Percentage Calculator" categorySlug="math" slug="percentage-calculator" defaultHeight={560} />

          <div className="mt-8 grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
            <div className="md:col-span-7 bg-surface-lowest rounded-xl p-6 shadow-sm">
              <h2 className="font-display text-[18px] font-semibold text-ink mb-1">Percentage Formula Mechanics</h2>
              <p className="text-[14px] text-ink-soft mb-4">
                Percentages express a ratio as parts per hundred. The five formulas this tool uses:
              </p>
              <div className="bg-surface-low p-4 rounded-lg font-numeric text-[14px] text-ink text-center mb-4 space-y-1">
                <div>X% of Y = (X ÷ 100) × Y</div>
                <div>P = (X ÷ Y) × 100</div>
                <div>Change % = ((New − Old) ÷ Old) × 100</div>
                <div>Difference % = |A − B| ÷ ((A + B) ÷ 2) × 100</div>
                <div>Original = Final ÷ (1 ± P ÷ 100)</div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[12px]">
                <div className="flex gap-1.5"><strong className="font-numeric text-primary">P:</strong><span className="text-ink-soft">Resulting percentage</span></div>
                <div className="flex gap-1.5"><strong className="font-numeric text-primary">X:</strong><span className="text-ink-soft">The part or the rate</span></div>
                <div className="flex gap-1.5"><strong className="font-numeric text-primary">Y:</strong><span className="text-ink-soft">The whole or base value</span></div>
                <div className="flex gap-1.5"><strong className="font-numeric text-primary">100:</strong><span className="text-ink-soft">"Per hundred" scaling factor</span></div>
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
          <LazyGuideSections slug="percentage-calculator" />

          <div className="mt-8 pt-6 border-t border-surface-container">
            <h3 className="font-display text-[18px] font-semibold text-ink mb-4">More Math Tools on TheCalculator.us</h3>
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

export default PercentageCalculator;
