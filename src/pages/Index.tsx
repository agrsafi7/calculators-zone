import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { categories } from "@/data/calculators";
import { uniqueCalculators, searchCalculators } from "@/lib/calculator-utils";
import SEO from "@/components/SEO";
import ScientificEngine from "@/components/ScientificEngine";
import { useSearchAutocomplete, SearchSuggestions } from "@/components/SearchAutocomplete";
import { ArrowLeftRight, ArrowRight, BadgeCheck, Clock, FlaskConical, Home, LucideIcon, Play, Search, TrendingUp } from "lucide-react";

const totalCalcs = uniqueCalculators.length;

const CATEGORY_IMAGES: Record<string, string> = {
  finance: "/images/categories/finance.webp",
  health: "/images/categories/health.webp",
  math: "/images/categories/math.webp",
  other: "/images/categories/other.webp",
};

const CATEGORY_ICONS: Record<string, LucideIcon> = {
  conversions: ArrowLeftRight,
  datetime: Clock,
  science: FlaskConical,
  lifestyle: Home,
};
// Homepage FAQs — visible text below; the identical Q&As are emitted as
// static FAQPage JSON-LD by scripts/collect-meta.ts (prerender), so the
// structured data always matches what visitors see. Keep both in sync.
const HOME_FAQS = [
  {
    question: "Are the calculators on TheCalculator.us free to use?",
    answer:
      "Yes. Every calculator on TheCalculator.us is free to use, with no sign-up, no account, and no limit on how many calculations you run.",
  },
  {
    question: "How accurate are the calculators?",
    answer:
      "Results are checked against known reference values and worked examples before a calculator is published, and health and finance pages cite the source behind their formulas. Even so, a calculator gives an estimate based on the numbers you enter — for a major financial, tax or health decision, confirm the result with a qualified professional.",
  },
  {
    question: "Do I need to create an account or share personal information?",
    answer:
      "No. The calculators run in your browser and work without an account. The basic calculator's history is stored only on your own device, and you can clear it at any time.",
  },
  {
    question: "Which calculators are the most popular?",
    answer:
      "The most used tools are the Mortgage Calculator, BMI Calculator, Percentage Calculator, Loan Calculator, and Age Calculator. You can browse the full directory by category — finance, health & fitness, math & education, unit conversions, science, date & time, lifestyle, and more.",
  },
];

const POPULAR_TODAY = [
  { name: "Mortgage", to: "/finance/mortgage-calculator" },
  { name: "BMI Body Mass", to: "/health/bmi-calculator" },
  { name: "Personal Loan", to: "/finance/personal-loan-calculator" },
  { name: "Auto Financing", to: "/finance/auto-loan-calculator" },
  { name: "Calorie Target", to: "/health/calorie-calculator" },
];

const topForCategory = (slug: string, n: number) =>
  uniqueCalculators.filter((c) => c.categorySlug === slug).slice(0, n);

const Index = () => {
  const navigate = useNavigate();
  const heroSearch = useSearchAutocomplete((calc) =>
    navigate(`/${calc.categorySlug}/${calc.slug}`)
  );

  const submitQuickSearch = (e?: React.FormEvent) => {
    e?.preventDefault();
    const q = heroSearch.query.trim();
    if (!q) return;
    const hits = searchCalculators(q);
    if (hits.length > 0) navigate(`/${hits[0].categorySlug}/${hits[0].slug}`);
    heroSearch.setQuery("");
    heroSearch.setOpen(false);
  };

  return (
    <div className="w-full bg-background min-h-[calc(100vh-144px)]">
      <SEO
        title="Free Online Calculators — Finance, Health, Math & More"
        description={`TheCalculator.us offers ${totalCalcs} free online calculators for finance, health, math, conversions, date & time, science, lifestyle and everyday utilities. Fast, accurate, no sign-up.`}
        canonical="https://thecalculator.us/"
        jsonLd={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Organization",
              "@id": "https://thecalculator.us/#organization",
              name: "TheCalculator.us",
              url: "https://thecalculator.us/",
              logo: "https://thecalculator.us/favicon.png",
            },
            {
              "@type": "WebSite",
              "@id": "https://thecalculator.us/#website",
              name: "TheCalculator.us",
              url: "https://thecalculator.us/",
              publisher: { "@id": "https://thecalculator.us/#organization" },
            },
          ],
        }}
      />
      <div className="max-w-[1200px] mx-auto px-4 md:px-6 lg:px-10 py-5">
        <div className="flex flex-col w-full">
          {/* Hero: Scientific Engine + intro rail */}
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-5 mb-8">
            <div className="lg:col-span-8">
              <ScientificEngine />
            </div>
            <div className="lg:col-span-4 flex flex-col gap-4">
              <div className="bg-surface-lowest rounded-xl p-6 shadow-sm">
                <h1 className="font-display text-[18px] font-semibold text-ink mb-1">Free Online Calculators</h1>
                <p className="text-[12px] text-ink-soft mb-4">
                  Instant, precise mathematical engines for finance, everyday health, academics, and practical engineering.
                </p>
                <form className="flex flex-col gap-2 mb-4" onSubmit={submitQuickSearch}>
                  <div className="relative w-full" ref={heroSearch.ref}>
                    <Search size={18} className="absolute left-3 top-2.5 text-ink-soft" />
                    <input
                      className="w-full bg-surface-low focus:bg-surface-lowest text-ink pl-9 pr-3 py-2 rounded-lg text-[12px] focus:outline-none focus:ring-2 focus:ring-primary placeholder:text-ink-soft"
                      placeholder={`Search ${totalCalcs}+ utilities...`}
                      type="text"
                      value={heroSearch.query}
                      onChange={(e) => heroSearch.setQuery(e.target.value)}
                      onKeyDown={heroSearch.handleKeyDown}
                      onFocus={() => heroSearch.query.trim() && heroSearch.setOpen(true)}
                      aria-label="Search calculators"
                      autoComplete="off"
                    />
                    {heroSearch.open && heroSearch.suggestions.length > 0 && (
                      <SearchSuggestions
                        suggestions={heroSearch.suggestions}
                        activeIndex={heroSearch.activeIndex}
                        onSelect={heroSearch.pick}
                        onHover={heroSearch.setActiveIndex}
                        idPrefix="hero"
                      />
                    )}
                  </div>
                  <button
                    className="bg-link text-white hover:opacity-90 text-[13px] font-medium py-2 px-4 rounded-lg flex items-center justify-center gap-1 transition-opacity"
                    type="submit"
                  >
                    <span>Find Calculator</span>
                    <ArrowRight size={16} />
                  </button>
                </form>
                <div className="bg-surface-low rounded-lg p-4">
                  <div className="flex items-center gap-1.5 text-[11px] text-ink-soft uppercase tracking-wider mb-2 font-medium">
                    <TrendingUp size={14} className="text-primary" />
                    <span>Popular Calculators</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {POPULAR_TODAY.map((p) => (
                      <Link
                        key={p.to}
                        to={p.to}
                        className="text-[12px] text-link hover:text-link-dark bg-surface-lowest px-2 py-1 rounded hover:shadow-sm transition-all"
                      >
                        {p.name}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
              <div className="bg-primary text-white rounded-xl p-4 shadow-sm flex items-center justify-between">
                <div className="flex flex-col">
                  <span className="font-display text-[15px] font-semibold">Universal Accuracy</span>
                  <span className="text-[12px] opacity-90">Tested against known reference values</span>
                </div>
                <BadgeCheck size={32} className="opacity-80" />
              </div>
            </div>
          </section>

          {/* Category directory cards */}
          <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 mb-8" aria-label="Calculator categories">
            {categories.map((cat, i) => {
              const list = topForCategory(cat.slug, 12);
              return (
                <div key={cat.slug} className="bg-surface-lowest rounded-xl p-6 shadow-sm flex flex-col">
                  <div className="flex items-center gap-4 pb-3 mb-4 bg-surface-low -mx-6 -mt-6 p-6 rounded-t-xl">
                    {CATEGORY_IMAGES[cat.slug] ? (
                      <img
                        className="w-14 h-14 rounded-full object-cover shrink-0 shadow-sm"
                        src={CATEGORY_IMAGES[cat.slug]}
                        alt={`${cat.name} calculators`}
                        loading="lazy"
                        width={56}
                        height={56}
                      />
                    ) : (
                      <span className="w-14 h-14 rounded-full bg-primary flex items-center justify-center shrink-0 shadow-sm">
                        {(() => { const DynIcon = CATEGORY_ICONS[cat.slug]; return <DynIcon size={28} className="text-white" />; })()}
                      </span>
                    )}
                    <div>
                      <h2 className="font-display text-[18px] font-semibold text-ink">
                        <Link to={`/category/${cat.slug}`} className="hover:text-primary transition-colors">
                          {cat.name}{cat.name.endsWith("Calculators") ? "" : " Calculators"}
                        </Link>
                      </h2>
                    </div>
                  </div>
                  <ul className="flex flex-col gap-1.5 flex-1">
                    {list.map((c) => (
                      <li key={c.slug}>
                        <Link
                          to={`/${c.categorySlug}/${c.slug}`}
                          className="text-[12px] text-link hover:text-link-dark hover:underline block py-0.5"
                        >
                          {c.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                  <Link
                    to={`/category/${cat.slug}`}
                    className="mt-3 text-[12px] font-medium text-primary hover:underline"
                  >
                    View all →
                  </Link>
                </div>
              );
            })}
          </section>

          <div className="flex justify-center items-center mb-8">
            <Link
              to="/categories"
              className="inline-flex items-center gap-2 bg-primary text-white hover:bg-tealbright px-8 py-3 rounded-lg font-display text-[15px] font-semibold shadow-md transition-all"
            >
              <span>All Calculators Directory</span>
              <Play size={20} className="bg-[#9cf2e8] text-[#00201d] rounded-full p-0.5" />
            </Link>
          </div>

          {/* About — expanded 2026-11-25: how the calculators work + link to the full About page */}
          <section className="bg-surface-low rounded-xl p-6 text-ink-soft max-w-4xl mx-auto mb-6">
            <h2 className="font-display text-[18px] font-semibold text-ink mb-3">About TheCalculator.us</h2>
            <div className="space-y-3">
              <p className="text-[14px] leading-relaxed">
                TheCalculator.us is a free library of {totalCalcs} calculators for money, health, maths, science, dates and everyday jobs — from a
                mortgage payment or a BMI check to a percentage change or a pool volume. Every tool opens straight in your browser: no account, no
                sign-up, and your numbers are worked out on your own device.
              </p>
              <p className="text-[14px] leading-relaxed">
                A calculator is only useful if you can trust the answer, so our tools show their working. Pages explain the formula behind the
                result, walk through a worked example, and — on health and finance topics — name the source the formula comes from, such as the CDC,
                WHO or CFPB. Where a tool is built for one country's rules, for example United States income tax, the page says so.
              </p>
              <p className="text-[14px] leading-relaxed">
                The site is published by Yousuf Safi and is being improved in the open: duplicate tools are merged into one stronger page, guides are
                linked to the calculators they explain, and errors readers report get fixed. If a result ever looks wrong, tell us — a correction
                from a reader is worth more than a claim on a homepage.
              </p>
              <p className="text-[14px] leading-relaxed">
                You can read more about who runs the site, how the calculators are built and tested, and how the site stays free on our{" "}
                <Link to="/about" className="text-primary hover:underline font-medium">
                  About page
                </Link>.
              </p>
            </div>
          </section>

          {/* FAQ */}
          <section className="bg-surface-lowest rounded-xl p-6 shadow-sm max-w-4xl mx-auto mb-6 w-full">
            <h2 className="font-display text-[18px] font-semibold text-ink mb-4">Frequently Asked Questions</h2>
            <div className="space-y-5">
              {HOME_FAQS.map((f) => (
                <div key={f.question}>
                  <h3 className="font-display text-[15px] font-semibold text-ink mb-1">{f.question}</h3>
                  <p className="text-[14px] leading-relaxed text-ink-soft">{f.answer}</p>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default Index;
