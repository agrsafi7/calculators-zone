import { useState, useEffect, useMemo, lazy, Suspense } from "react";
import { Link } from "react-router-dom";
import LazyGuideSections from "@/components/LazyGuideSections";
import SEO from "@/components/SEO";
import { addRecentCalculator, uniqueCalculators } from "@/lib/calculator-utils";
import { DELETED_SLUGS } from "@/data/deleted-slugs";
import { getMetaKeywords } from "@/lib/seo-keywords";
import ScientificNotationExplanation from "@/components/calculator-explanations/ScientificNotationExplanation";
import TrustBlock from "@/components/TrustBlock";
import EmbedSnippet from "@/components/EmbedSnippet";
import { GUIDES_BY_CALCULATOR } from "@/data/guide-by-calculator";
import { SITE_AUTHOR, CONTENT_UPDATED_ISO, CONTENT_UPDATED_LABEL, sourcesForCalculator } from "@/data/site-trust";
import { Calculator, ChevronRight, LayoutGrid } from "lucide-react";

// recharts (~400KB) loads on demand — only when a results chart renders.
const CalculatorChart = lazy(() => import("@/components/CalculatorChart"));

export interface InputConfig {
  id: string;
  label: string;
  type: "number" | "select" | "text" | "textarea";
  defaultValue: number | string;
  prefix?: string;
  suffix?: string;
  step?: number;
  min?: number;
  max?: number;
  options?: { value: number; label: string }[];
}

export interface ResultItem {
  label: string;
  value: string;
  highlight?: boolean;
  sanitized?: boolean; // set when a non-finite value was replaced with an em dash
}

export interface CalculatorConfig {
  slug: string;
  name: string;
  category: string;
  categorySlug: string;
  subcategory?: string;
  description: string;
  metaDescription: string;
  // Optional richer <title> for near-page-1 pages (CTR): H1/breadcrumb
  // keep `name`; only the title tag uses this. Keep honest, no clickbait.
  seoTitle?: string;
  icon: string;
  inputs: InputConfig[];
  // Values are `any` so text/textarea inputs can pass strings through
  // alongside the numbers every existing config uses.
  calculate: (values: Record<string, any>) => ResultItem[];
  formula: { expression: string; variables: string[] };
  howToUse: string;
  longExplanation?: string;
  faqs: { question: string; answer: string }[];
  relatedCalcs: { name: string; slug: string; icon: string; category: string }[];
}

// Category framing for the "About" block at the foot of every template
// page (SEO audit F13) — describes what each collection actually covers.
const CATEGORY_BLURBS: Record<string, string> = {
  finance: "loans, mortgages, interest, taxes, and everyday money decisions",
  health: "body measurements, fitness, nutrition, and wellness tracking",
  math: "algebra, percentages, grades, statistics, and everyday arithmetic",
  conversions: "length, weight, temperature, volume, and other unit conversions",
  science: "physics, chemistry, and engineering calculations",
  datetime: "dates, times, durations, and age calculations",
  lifestyle: "home projects, travel, cooking, and everyday planning",
  other: "specialized tools that do not fit a single topic",
};

// Group same-category calculators by subcategory for the directory grid.
const getDirectoryGroups = (categorySlug: string, currentSlug: string) => {
  const calcs = uniqueCalculators.filter(
    (c) => c.categorySlug === categorySlug && c.slug !== currentSlug
  );
  const groups = new Map<string, typeof calcs>();
  for (const c of calcs) {
    const key = c.subcategory || "General";
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key)!.push(c);
  }
  return [...groups.entries()]
    .sort((a, b) => b[1].length - a[1].length)
    .slice(0, 4)
    .map(([name, items]) => ({ name, items: items.slice(0, 5) }));
};

const CalculatorTemplate = ({ config }: { config: CalculatorConfig }) => {
  const getDefaults = () => {
    const d: Record<string, any> = {};
    config.inputs.forEach((inp) => { d[inp.id] = inp.defaultValue; });
    return d;
  };

  const [values, setValues] = useState<Record<string, any>>(getDefaults);

  useEffect(() => {
    addRecentCalculator({
      slug: config.slug,
      categorySlug: config.categorySlug,
      name: config.name,
      category: config.category,
    });
  }, [config.slug, config.categorySlug, config.name, config.category]);

  const results = useMemo(() => {
    try {
      const raw = config.calculate(values);
      // Sanitize: never display NaN/Infinity/undefined to users. Degenerate
      // inputs (e.g. 0-year loan) show an em dash plus a guidance notice.
      return raw.map((r) => {
        const v = String(r?.value ?? "");
        if (/NaN|Infinity|undefined/.test(v)) {
          return { ...r, value: "—", sanitized: true };
        }
        return r;
      });
    } catch {
      return [{ label: "Error", value: "Check inputs", highlight: false }];
    }
  }, [values, config]);

  const hasSanitized = results.some((r) => r.sanitized);

  // About-block text: guarantee the config description reads as a complete
  // sentence before the category framing follows it.
  const descText = config.description.trim().endsWith(".")
    ? config.description.trim()
    : `${config.description.trim()}.`;

  const handleChange = (id: string, val: number | string) => {
    // Clamp numeric inputs to the input's declared range so degenerate values
    // (negative loan terms, etc.) can't be entered in the first place.
    // Text inputs pass through unclamped.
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

  const handleReset = () => setValues(getDefaults());

  const breadcrumbs = [
    { name: "Home", url: "/" },
    { name: config.category, url: `/category/${config.categorySlug}` },
    { name: config.name, url: `/${config.categorySlug}/${config.slug}` },
  ];

  const categoryKeywords = getMetaKeywords(config.categorySlug);
  const primaryResult = results.find((r) => r.highlight) ?? results[0];
  const breakdown = results.filter((r) => r !== primaryResult);
  const directoryGroups = useMemo(
    () => getDirectoryGroups(config.categorySlug, config.slug),
    [config.categorySlug, config.slug]
  );
  // Related links: the config's curated list first, resolved through the
  // manifest so each URL uses the calculator's CANONICAL category — some
  // relatedCalcs entries carry stale categories from before migrations
  // (e.g. /lifestyle/age-calculator, which 404s; /other/fuel-cost- and
  // discount-calculator, which are non-canonical duplicates). Entries with
  // no live manifest page are dropped, never linked. Topped up to 5 with
  // same-category calculators (same subcategory first, rotated by a hash
  // of this page's slug so the extras differ from page to page).
  const related = useMemo(() => {
    const seen = new Set<string>([config.slug]);
    const out: { name: string; slug: string; categorySlug: string }[] = [];
    for (const c of config.relatedCalcs ?? []) {
      if (DELETED_SLUGS.has(c.slug) || seen.has(c.slug)) continue;
      const live = uniqueCalculators.find((u) => u.slug === c.slug);
      if (!live) continue;
      seen.add(c.slug);
      out.push({ name: c.name, slug: c.slug, categorySlug: live.categorySlug });
    }
    // Housing/loan finance pages link to the mortgage calculator with a
    // descriptive anchor (it is the flagship finance tool and was
    // crawled-but-not-indexed in Search Console, Dec 2026).
    const MORTGAGE_RELATED = new Set([
      "house-affordability-calculator", "mortgage-refinance-calculator",
      "down-payment-calculator", "property-tax-calculator",
      "rent-vs-buy-calculator", "loan-calculator", "amortization-calculator",
      "closing-cost-calculator", "mortgage-payoff-calculator",
      "mortgage-amortization-schedule-calculator", "debt-to-income-ratio-calculator",
      "auto-loan-calculator", "home-equity-loan-calculator",
    ]);
    if (MORTGAGE_RELATED.has(config.slug)) {
      const existing = out.findIndex((c) => c.slug === "mortgage-calculator");
      if (existing >= 0) out.splice(existing, 1);
      seen.add("mortgage-calculator");
      out.unshift({
        name: "Mortgage Calculator — monthly PITI payment",
        slug: "mortgage-calculator",
        categorySlug: "finance",
      });
    }
    if (out.length < 5) {
      const pool = uniqueCalculators.filter(
        (u) => u.categorySlug === config.categorySlug && !seen.has(u.slug)
      );
      const sameSub = pool.filter(
        (u) => config.subcategory !== undefined && u.subcategory === config.subcategory
      );
      const rest = pool.filter((u) => !sameSub.includes(u));
      const ordered = [...sameSub, ...rest];
      let hash = 0;
      for (let i = 0; i < config.slug.length; i++) hash = (hash * 31 + config.slug.charCodeAt(i)) >>> 0;
      const start = ordered.length > 0 ? hash % ordered.length : 0;
      for (let k = 0; k < ordered.length && out.length < 5; k++) {
        const u = ordered[(start + k) % ordered.length];
        seen.add(u.slug);
        out.push({ name: u.name, slug: u.slug, categorySlug: u.categorySlug });
      }
    }
    return out;
  }, [config]);

  return (
    <div className="w-full bg-background min-h-[calc(100vh-144px)]">
      <SEO
        title={config.seoTitle ?? config.name}
        description={config.metaDescription}
        canonical={`/${config.categorySlug}/${config.slug}`}
        breadcrumbs={breadcrumbs}
        faqs={config.faqs}
        keywords={categoryKeywords}
        jsonLd={{
          "@context": "https://schema.org",
          "@type": "WebApplication",
          name: config.name,
          description: config.metaDescription,
          applicationCategory: "UtilityApplication",
          operatingSystem: "All",
          offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
          applicationSubCategory: config.category,
        }}
      />

      <div className="max-w-[1200px] mx-auto px-4 md:px-6 lg:px-10 py-5">
        <div className="flex flex-col w-full">
          {/* Breadcrumbs & header */}
          <div className="flex flex-col mb-4">
            <div className="flex items-center gap-1.5 text-[11px] text-ink-soft">
              <Link className="hover:text-primary transition-colors" to="/">Home</Link>
              <span className="opacity-50">/</span>
              <Link className="hover:text-primary transition-colors" to={`/category/${config.categorySlug}`}>{config.category}</Link>
              <span className="opacity-50">/</span>
              <span className="text-ink font-medium">{config.name}</span>
            </div>
            <h1 className="font-display text-[24px] font-semibold text-ink tracking-tight mt-1">{config.name}</h1>
            {(config.categorySlug === "health" || config.categorySlug === "finance") && (
              <p className="text-[12px] text-ink-soft mt-1">
                By{" "}
                <Link to={SITE_AUTHOR.aboutPath} className="text-link hover:underline font-medium">
                  {SITE_AUTHOR.name}
                </Link>
                , {SITE_AUTHOR.role} · Updated{" "}
                <time dateTime={CONTENT_UPDATED_ISO}>{CONTENT_UPDATED_LABEL}</time>
              </p>
            )}
            {/* Direct-answer block: what the tool does and the formula it
                uses, before the inputs — no templated filler. */}
            <div className="mt-2 bg-surface-lowest rounded-xl px-4 py-3 shadow-sm">
              <p className="text-[14px] text-ink-soft">
                <strong className="text-ink">Quick answer:</strong> {descText}{" "}
                It uses the formula{" "}
                <span className="font-numeric text-ink">{config.formula.expression}</span>.
              </p>
              {(GUIDES_BY_CALCULATOR[`/${config.categorySlug}/${config.slug}`] ?? []).map((g) => (
                <p key={g.slug} className="text-[13px] mt-1.5">
                  <Link to={`/blog/${g.slug}`} className="text-link hover:underline font-medium">
                    Read the guide: {g.title}
                  </Link>
                </p>
              ))}
            </div>
          </div>

          {/* Primary workspace: 7 / 5 split */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Left: input form */}
            <div className="lg:col-span-7">
              <div className="bg-surface-lowest rounded-xl p-6 shadow-sm">
                <form className="space-y-3" onSubmit={(e) => e.preventDefault()}>
                  {config.inputs.map((inp) => (
                    inp.type === "textarea" ? (
                      <div key={inp.id} className="flex flex-col gap-1.5">
                        <label className="text-[13px] font-medium text-ink" htmlFor={`inp-${inp.id}`}>
                          {inp.label}
                        </label>
                        <textarea
                          id={`inp-${inp.id}`}
                          rows={6}
                          value={values[inp.id] ?? ""}
                          onChange={(e) => handleChange(inp.id, e.target.value)}
                          className="w-full px-3 py-2 rounded-lg bg-surface-low text-[14px] text-ink focus:outline-none focus:ring-2 focus:ring-primary resize-y"
                        />
                      </div>
                    ) : (
                    <div key={inp.id} className="flex flex-col sm:flex-row sm:items-center justify-between gap-1.5">
                      <label className="text-[13px] font-medium text-ink" htmlFor={`inp-${inp.id}`}>
                        {inp.label}
                      </label>
                      {inp.type === "select" && inp.options ? (
                        <select
                          id={`inp-${inp.id}`}
                          value={values[inp.id]}
                          onChange={(e) => handleChange(inp.id, Number(e.target.value))}
                          className="w-full sm:w-64 px-3 py-1.5 rounded-lg bg-surface-low text-[14px] font-numeric text-ink focus:outline-none focus:ring-2 focus:ring-primary"
                        >
                          {inp.options.map((o) => (
                            <option key={o.value} value={o.value}>{o.label}</option>
                          ))}
                        </select>
                      ) : inp.type === "text" ? (
                        <div className="flex items-center rounded-lg bg-surface-low overflow-hidden w-full sm:w-64 focus-within:bg-surface-lowest focus-within:ring-2 focus-within:ring-primary">
                          <input
                            id={`inp-${inp.id}`}
                            className="w-full bg-transparent px-2 py-1.5 font-numeric text-[14px] text-right text-ink focus:outline-none"
                            type="text"
                            value={values[inp.id] ?? ""}
                            onChange={(e) => handleChange(inp.id, e.target.value)}
                          />
                        </div>
                      ) : (
                        <div className="flex items-center rounded-lg bg-surface-low overflow-hidden w-full sm:w-64 focus-within:bg-surface-lowest focus-within:ring-2 focus-within:ring-primary">
                          {inp.prefix && (
                            <span className="px-3 font-numeric text-[14px] text-ink-soft bg-surface-container py-1.5">{inp.prefix}</span>
                          )}
                          <input
                            id={`inp-${inp.id}`}
                            className="w-full bg-transparent px-2 py-1.5 font-numeric text-[14px] text-right text-ink focus:outline-none"
                            type="number"
                            step={inp.step || 1}
                            min={inp.min}
                            max={inp.max}
                            value={values[inp.id]}
                            onChange={(e) => handleChange(inp.id, Number(e.target.value))}
                          />
                          {inp.suffix && (
                            <span className="px-2 font-numeric text-[14px] text-ink-soft bg-surface-container py-1.5">{inp.suffix}</span>
                          )}
                        </div>
                      )}
                    </div>
                    )
                  ))}
                  <div className="flex items-center gap-3 pt-1">
                    <button
                      className="flex-1 bg-primary text-white font-display text-[15px] font-semibold py-1.5 px-6 rounded-lg hover:bg-tealbright transition-all flex items-center justify-center gap-1.5 shadow-sm"
                      type="submit"
                    >
                      <Calculator size={18} />
                      Calculate
                    </button>
                    <button
                      className="bg-surface-low text-ink-soft hover:text-ink hover:bg-surface-container text-[13px] font-medium py-1.5 px-4 rounded-lg transition-colors"
                      onClick={handleReset}
                      type="button"
                    >
                      Reset
                    </button>
                  </div>
                </form>
              </div>
            </div>

            {/* Right: results + related */}
            <div className="lg:col-span-5 flex flex-col gap-4">
              <div className="bg-surface-lowest rounded-xl p-6 shadow-sm flex flex-col gap-4" aria-live="polite">
                <div className="flex items-center justify-between border-b border-surface-container pb-2">
                  <span className="text-[13px] font-medium uppercase tracking-wider text-ink-soft">Result</span>
                  <span className="text-[11px] text-primary px-1.5 py-0.5 rounded bg-surface-low font-medium">{config.category}</span>
                </div>
                {primaryResult && (
                  <div className="flex flex-col">
                    <span className="text-[11px] uppercase tracking-wider text-ink-soft mb-1">{primaryResult.label}</span>
                    <div className="flex items-baseline gap-1.5">
                      <span className="font-numeric text-[32px] font-semibold text-primary tracking-tight">{primaryResult.value}</span>
                    </div>
                  </div>
                )}
                {breakdown.length > 0 && (
                  <div className="flex flex-col divide-y divide-surface-container text-[12px]">
                    {breakdown.map((r, i) => (
                      <div key={i} className="flex justify-between py-1.5">
                        <span className="text-ink-soft">{r.label}</span>
                        <span className="font-numeric text-[14px] text-ink">{r.value}</span>
                      </div>
                    ))}
                  </div>
                )}
                {hasSanitized && (
                  <p className="text-[12px] text-ink-soft bg-surface-low rounded-lg px-3 py-2">
                    Some inputs need attention — values must be within their allowed ranges for a valid result.
                  </p>
                )}
              </div>

              {related.length > 0 && (
                <div className="bg-surface-lowest rounded-xl p-4 shadow-sm">
                  <div className="font-display text-[15px] font-semibold text-ink mb-1 flex items-center gap-1.5">
                    <LayoutGrid size={18} className="text-primary" />
                    Related {config.category} Tools
                  </div>
                  <ul className="flex flex-col text-[12px]">
                    {related.map((calc) => (
                      <li key={calc.slug}>
                        <Link
                          to={`/${calc.categorySlug}/${calc.slug}`}
                          className="text-link hover:text-link-dark hover:underline flex items-center justify-between py-1"
                        >
                          <span>{calc.name}</span>
                          <ChevronRight size={16} className="opacity-40" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>

          <Suspense fallback={null}>
            <CalculatorChart results={results} />
          </Suspense>

          {config.longExplanation === "scientific-notation" && <ScientificNotationExplanation />}

          <EmbedSnippet
            name={config.name}
            categorySlug={config.categorySlug}
            slug={config.slug}
          />

          {/* Formula + FAQ */}
          <div className="mt-8 grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
            <div className="md:col-span-7 bg-surface-lowest rounded-xl p-6 shadow-sm">
              <h2 className="font-display text-[18px] font-semibold text-ink mb-1">{config.name} Formula Mechanics</h2>
              <p className="text-[14px] text-ink-soft mb-4">{config.howToUse}</p>
              <div className="bg-surface-low p-4 rounded-lg font-numeric text-[14px] text-ink text-center mb-4">
                {config.formula.expression}
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[12px]">
                {config.formula.variables.map((v, i) => {
                  const idx = v.indexOf(":");
                  const sym = idx > -1 ? v.slice(0, idx + 1) : "";
                  const rest = idx > -1 ? v.slice(idx + 1) : v;
                  return (
                    <div key={i} className="flex gap-1.5">
                      <strong className="font-numeric text-primary">{sym}</strong>
                      <span className="text-ink-soft">{rest}</span>
                    </div>
                  );
                })}
              </div>
            </div>
            <div className="md:col-span-5 bg-surface-lowest rounded-xl p-6 shadow-sm">
              <h2 className="font-display text-[18px] font-semibold text-ink mb-3">Frequently Asked Questions</h2>
              <div className="space-y-4 text-[12px]">
                {config.faqs.map((faq, i) => (
                  <div key={i}>
                    <h3 className="font-display text-[15px] font-semibold text-ink mb-1">{faq.question}</h3>
                    <p className="text-ink-soft">{faq.answer}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* In-depth guide (only for calculators that have one) */}
          <LazyGuideSections slug={config.slug} />

          {/* Category directory grid */}
          {directoryGroups.length > 0 && (
            <div className="mt-8 pt-6 border-t border-surface-container">
              <h3 className="font-display text-[18px] font-semibold text-ink mb-4">
                More {config.category} Tools on TheCalculator.us
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-[12px]">
                {directoryGroups.map((g) => (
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
          )}

          {/* SEO content block — page-specific description + category framing.
              No audience/trust claims: none are evidenced (SEO audit F13). */}
          <section className="mt-8 border-t border-surface-container pt-6">
            <h2 className="font-display text-[18px] font-semibold text-ink mb-3">About the {config.name}</h2>
            <div className="text-[12px] text-ink-soft space-y-3 leading-relaxed">
              <p>
                The <strong>{config.name}</strong> is a free online calculator from TheCalculator.us. {descText}{" "}
                It is part of our <Link to={`/category/${config.categorySlug}`} className="text-link hover:underline font-medium">{config.category.endsWith("Calculators") ? config.category : `${config.category} calculators`}</Link> collection,
                which covers {CATEGORY_BLURBS[config.categorySlug] ?? "a wide range of everyday calculations"}.
              </p>
              <p>
                Enter your values above and the result updates instantly — no sign-up is required, and every calculation
                runs directly in your browser, so the numbers you enter stay on your device.
              </p>
            </div>
          </section>

          {(config.categorySlug === "health" ||
            config.categorySlug === "finance" ||
            sourcesForCalculator(config.slug, config.categorySlug).length > 0) && (
            <TrustBlock
              sources={sourcesForCalculator(config.slug, config.categorySlug)}
              disclaimer={
                config.categorySlug === "health"
                  ? "This calculator is an educational estimate, not medical advice. For personal health decisions, talk to a qualified clinician."
                  : config.categorySlug === "finance"
                    ? "This calculator is an educational estimate, not financial advice. Confirm major borrowing, tax, or investment decisions with a qualified professional."
                    : "This calculator is an educational estimate. Confirm important decisions with a qualified professional."
              }
            />
          )}
        </div>
      </div>
    </div>
  );
};

export default CalculatorTemplate;
