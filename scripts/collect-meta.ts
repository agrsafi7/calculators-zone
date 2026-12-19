// Builds a JSON manifest of every route + its SEO meta for the prerender step.
// Run via esbuild bundle (see scripts/prerender.mjs). Must stay side-effect free.
//
// The route list mirrors public/sitemap.xml exactly: both derive from
// uniqueCalculators (deduplicated by slug, pruned slugs excluded).
import { categories } from "../src/data/calculators";
import { categorySEOData } from "../src/lib/seo-keywords";
import { uniqueCalculators } from "../src/lib/calculator-utils";
import { healthCalculators } from "../src/data/health-calculators";
import { mathCalculators } from "../src/data/math-calculators";
import { mathCalculatorsExtended } from "../src/data/math-calculators-extended";
import { conversionCalculators } from "../src/data/conversion-calculators";
import { conversionCalculatorsExtended } from "../src/data/conversion-calculators-extended";
import { datetimeCalculators } from "../src/data/datetime-calculators";
import { datetimeCalculatorsExtended } from "../src/data/datetime-calculators-extended";
import { datetimeCalculatorsExtra } from "../src/data/datetime-calculators-extra";
import { scienceCalculators } from "../src/data/science-calculators";
import { scienceCalculatorsExtended } from "../src/data/science-calculators-extended";
import { scienceCalculatorsExtra } from "../src/data/science-calculators-extra";
import { lifestyleCalculators } from "../src/data/lifestyle-calculators";
import { lifestyleCalculatorsExtended } from "../src/data/lifestyle-calculators-extended";
import { lifestyleCalculatorsExtra } from "../src/data/lifestyle-calculators-extra";
import { financeCalculators } from "../src/data/finance-calculators";
import { financeCalculatorsExtended } from "../src/data/finance-calculators-extended";
import { healthCalculatorsExtended } from "../src/data/health-calculators-extended";
import { otherCalculators } from "../src/data/other-calculators";
import { otherCalculatorsExtended } from "../src/data/other-calculators-extended";
import { otherCalculatorsExtra } from "../src/data/other-calculators-extra";
import { otherCalculatorsBatch2 } from "../src/data/other-calculators-batch2";
import { otherCalculatorsBatch3 } from "../src/data/other-calculators-batch3";
import { expansionCalculators } from "../src/data/expansion-calculators";
import { scienceTemplateBySlug } from "../src/data/science";
import { blogPosts, isPublished } from "../src/data/blog-posts";
import { calculatorGuides } from "../src/data/calculator-guides";
import { DELETED_SLUGS } from "../src/data/deleted-slugs";

interface Entry {
  path: string;
  title: string;
  description: string;
  faqs?: { question: string; answer: string }[];
  breadcrumbs?: { name: string; url: string }[];
  articleLd?: Record<string, unknown>;
  // Set on calculator pages whose guide GuideSections renders — prerender.mjs
  // asserts the served HTML actually contains it (LazyGuideSections guard).
  hasGuide?: boolean;
  // HowTo structured data: steps derived from the config formula + the
  // guide's worked example. Absent when the page has no clean steps.
  howTo?: { name: string; description: string; steps: { name: string; text: string }[] };
}

const allConfigs = [
  ...financeCalculators,
  ...financeCalculatorsExtended,
  ...healthCalculators,
  ...healthCalculatorsExtended,
  ...mathCalculators,
  ...mathCalculatorsExtended,
  ...conversionCalculators,
  ...conversionCalculatorsExtended,
  ...datetimeCalculators,
  ...datetimeCalculatorsExtended,
  ...datetimeCalculatorsExtra,
  ...scienceCalculators,
  ...scienceCalculatorsExtended,
  ...scienceCalculatorsExtra,
  ...lifestyleCalculators,
  ...lifestyleCalculatorsExtended,
  ...lifestyleCalculatorsExtra,
  ...otherCalculators,
  ...otherCalculatorsExtended,
  ...otherCalculatorsExtra,
  ...otherCalculatorsBatch2,
  ...otherCalculatorsBatch3,
  ...expansionCalculators,
];

// Build-time assertion (item 48 follow-up): duplicate categorySlug/slug
// path keys are silent today — SSR (entry-server configByPath, last-wins)
// renders a different copy than the client (GenericCalculatorPage
// configs.find, first-wins), which caused the item 47 SSR/client mismatch
// (visible FAQs ≠ FAQPage schema). Fail the build loudly instead.
// The key matches entry-server's configByPath exactly, and pruned slugs are
// excluded: their configs are dead code (the route 301s), so a collision
// between two dead copies is not a live-route bug.
const pathCounts = new Map<string, number>();
for (const c of allConfigs) {
  if (DELETED_SLUGS.has(c.slug)) continue;
  const key = `${c.categorySlug}/${c.slug}`;
  pathCounts.set(key, (pathCounts.get(key) ?? 0) + 1);
}
const duplicatePaths = [...pathCounts.entries()].filter(([, n]) => n > 1);
if (duplicatePaths.length > 0) {
  console.error(
    `[collect-meta] FATAL: ${duplicatePaths.length} duplicate calculator path key(s) — ` +
      `delete the later copy of each (keep the FIRST, per item 47):`
  );
  for (const [key, n] of duplicatePaths.sort()) {
    console.error(`  ${key} (${n} configs)`);
  }
  process.exit(1);
}

// Full config lookup by slug (first occurrence wins, same as the router)
const configBySlug = new Map<string, (typeof allConfigs)[number]>();
for (const c of allConfigs) {
  if (!configBySlug.has(c.slug)) configBySlug.set(c.slug, c);
}

// Path-keyed config lookup (LAST occurrence wins), mirroring
// src/entry-server.tsx's configByPath — the SSR render that produces the
// visible breadcrumb trail in the served HTML. Slug-only lookup would pick
// the wrong category's config for the 67 slugs defined under multiple
// categories (e.g. inflation-calculator in finance AND other), and the
// first/last distinction matters: /other/road-trip-calculator visibly
// renders "Road Trip Cost Calculator" (last config wins in SSR) while its
// <title> comes from the first config ("Road Trip Calculator"). The
// BreadcrumbList must match the VISIBLE trail, so it resolves by path,
// last-wins — exactly what the SSR page renders.
const configByPath = new Map<string, (typeof allConfigs)[number]>();
for (const c of allConfigs) {
  configByPath.set(`${c.categorySlug}/${c.slug}`, c);
}

// Custom pages override the data-file meta (their components pass their own SEO props)
// These three are custom pages, not template configs, so they have no data-file
// faqs — without the faqs below, the prerender step emits no FAQPage JSON-LD
// for them even though the pages themselves render the same FAQs visibly.
// The faqs here are copied verbatim from each page's FAQS array so the
// structured data always matches the visible content.
const customOverrides: Record<string, { title: string; description: string; faqs?: { question: string; answer: string }[] }> = {
  "mortgage-calculator": {
    title: "Mortgage Calculator",
    description: "Free mortgage calculator. Estimate monthly payments, total interest, and amortization for home loans.",
    faqs: [
      {
        question: "What is included in PITI?",
        answer: "PITI stands for Principal, Interest, Taxes, and Insurance. Most lenders bundle local property taxes and hazard insurance into your monthly escrow payment.",
      },
      {
        question: "How can I avoid paying PMI?",
        answer: "Private Mortgage Insurance (PMI) is typically required on conventional mortgages when the down payment is less than 20% of the purchase price.",
      },
      {
        question: "Is a 15-year or 30-year loan better?",
        answer: "A 30-year loan keeps mandatory monthly payments lower, providing flexibility. A 15-year loan dramatically cuts total interest paid over the life of the loan.",
      },
    ],
  },
  "bmi-calculator": {
    title: "BMI Calculator",
    description: "Free BMI calculator. Calculate your Body Mass Index with imperial or metric units. Understand healthy weight ranges.",
    faqs: [
      {
        question: "How is BMI calculated?",
        answer: "BMI is calculated by dividing your weight in kilograms by the square of your height in meters. In imperial units: (weight in pounds ÷ height in inches²) × 703.",
      },
      {
        question: "What is a healthy BMI range?",
        answer: "A BMI between 18.5 and 24.9 is considered normal weight for most adults.",
      },
      {
        question: "Is BMI accurate for everyone?",
        answer: "BMI doesn't account for muscle mass, bone density, or body composition, so very muscular people may read as overweight. It remains a useful screening tool for most adults.",
      },
    ],
  },
  "percentage-calculator": {
    title: "Percentage Calculator",
    description: "Free percentage calculator. Calculate percentages, percentage of a number, and percentage change. Quick and accurate.",
    faqs: [
      {
        question: "How do I calculate what percent one number is of another?",
        answer: "Divide the part by the whole and multiply by 100. For example, 25 is (25 ÷ 200) × 100 = 12.5% of 200.",
      },
      {
        question: "How do I find X percent of a number?",
        answer: "Convert the percent to a decimal and multiply. For example, 25% of 200 = 0.25 × 200 = 50.",
      },
      {
        question: "How do I calculate percentage change?",
        answer: "Subtract the old value from the new value, divide by the old value, and multiply by 100. A positive result is an increase; negative is a decrease.",
      },
    ],
  },
};

const entries: Entry[] = [];

// Strip the **bold** markers guide paragraphs use — JSON-LD step text is
// plain text (same transform the blog articleBody uses below).
const stripMd = (s: string) => s.replace(/\*\*(.+?)\*\*/g, "$1").trim();

// HowTo steps for a calculator page, derived from the config (inputs +
// formula) and the guide's own worked example. Returns undefined unless
// every step is clean — a page with no clear worked example gets no HowTo
// schema rather than a bad one.
const buildHowTo = (
  cfg: (typeof allConfigs)[number] | undefined,
  name: string,
  description: string,
  slug: string
): Entry["howTo"] => {
  if (!cfg) return undefined;
  const expression = cfg.formula?.expression?.trim();
  if (!expression || cfg.inputs.length === 0) return undefined;
  const guide = calculatorGuides[slug];
  const worked = guide?.find((s) => /worked examples?/i.test(s.heading));
  const exampleText = worked?.paragraphs.map(stripMd).find((p) => p.length > 0);
  if (!exampleText) return undefined;
  const labels = cfg.inputs.map((i) => i.label.trim()).filter(Boolean);
  if (labels.length === 0) return undefined;
  const listed =
    labels.length === 1
      ? labels[0]
      : `${labels.slice(0, -1).join(", ")} and ${labels[labels.length - 1]}`;
  const desc = (cfg.description || description).trim();
  if (!desc) return undefined;
  return {
    name: `How to use the ${name}`,
    description: desc,
    steps: [
      {
        name: "Enter your values",
        text: `Enter ${listed} into the calculator.`,
      },
      {
        name: "Apply the formula",
        text: `The calculator applies the formula ${expression}.`,
      },
      {
        name: "Worked example",
        text: `Worked example: ${exampleText}`,
      },
    ],
  };
};

// Calculator pages — same canonical list as the sitemap
for (const u of uniqueCalculators) {
  const path = `/${u.categorySlug}/${u.slug}`;
  const cfg = configBySlug.get(u.slug);
  const pathCfg = configByPath.get(`${u.categorySlug}/${u.slug}`);
  const override = customOverrides[u.slug];
  // Breadcrumbs mirror the VISIBLE trail exactly: CalculatorTemplate
  // renders Home / config.category / config.name, the three custom pages
  // hardcode Home / Health|Finance|Math / Name (matched here via the
  // manifest's u.category + override title), and the five science-template
  // pages render a 4-level trail with their subCategory
  // (src/components/science/ScienceCalculator.tsx). The category label
  // comes from the path-resolved config, so subcategory-labelled configs
  // (e.g. "Geometry") match what the page visibly shows.
  const sci = u.categorySlug === "science" ? scienceTemplateBySlug[u.slug] : undefined;
  // Guide presence: GuideSections renders for this slug (generic template +
  // the three custom pages). Science-template pages never render guides.
  const hasGuide = !sci && (calculatorGuides[u.slug]?.length ?? 0) > 0;
  const calcName = override?.title ?? pathCfg?.name ?? u.name;
  const catName = pathCfg?.category ?? u.category;
  const breadcrumbs: { name: string; url: string }[] = sci
    ? [
        { name: "Home", url: "/" },
        { name: "Science", url: "/category/science" },
        { name: sci.subCategory, url: "/category/science" },
        { name: sci.title, url: path },
      ]
    : [
        { name: "Home", url: "/" },
        { name: catName, url: `/category/${u.categorySlug}` },
        { name: calcName, url: path },
      ];
  entries.push({
    path,
    title: `${override?.title ?? cfg?.seoTitle ?? cfg?.name ?? u.name} | TheCalculator.us`,
    description: override?.description ?? cfg?.metaDescription ?? u.description,
    // Cap 12 (was 6): the FAQPage schema must list the same questions the page
    // visibly shows. The five science-template pages carry 8–9 visible FAQs
    // (and scientific-notation / law-of-cosines 8 each); a cap of 6 truncated
    // their schema. No other page has more than 4 FAQs, so only those seven
    // pages change.
    faqs: (override?.faqs ?? cfg?.faqs)?.slice(0, 12),
    breadcrumbs,
    hasGuide: hasGuide || undefined,
    // No HowTo for science-template pages: ScienceCalculator renders no
    // guide, so there is no visible worked example to ground the steps in.
    // The three custom pages are skipped inside buildHowTo (no data-file
    // config, so no formula/inputs to derive steps from).
    howTo: sci
      ? undefined
      : buildHowTo(
          cfg,
          override?.title ?? cfg?.name ?? u.name,
          override?.description ?? cfg?.metaDescription ?? u.description,
          u.slug
        ),
  });
}

// Category pages — visible trail is Home / {category name}
// (src/pages/CategoryPage.tsx passes the same pair to SEO).
for (const cat of categories) {
  const seo = categorySEOData[cat.slug];
  entries.push({
    path: `/category/${cat.slug}`,
    title: `${cat.name.endsWith("Calculators") ? cat.name : `${cat.name} Calculators`} | TheCalculator.us`,
    description: seo?.contentIntro
      ? seo.contentIntro.split(". ")[0] + "."
      : `Free ${cat.name.toLowerCase()} calculators. ${cat.description}`,
    breadcrumbs: [
      { name: "Home", url: "/" },
      { name: cat.name, url: `/category/${cat.slug}` },
    ],
  });
}

// Static pages
const statics: Entry[] = [
  {
    path: "/",
    title: "Free Online Calculators | TheCalculator.us",
    description:
      "Free online calculators for finance, health, math, science, unit conversions, and everyday life. Fast, accurate, and mobile-friendly — no sign-up required.",
    // Homepage FAQPage JSON-LD — copied verbatim from HOME_FAQS in
    // src/pages/Index.tsx so the structured data matches the visible FAQ
    // section on the homepage. Keep both in sync.
    faqs: [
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
    ],
  },
  // No breadcrumbs for /categories, /popular, or /blog: their visible
  // trail is a single label ("All Categories", "Popular Tools", "Blog"),
  // and a one-item BreadcrumbList carries no navigation value.
  { path: "/categories", title: "All Calculator Categories | TheCalculator.us", description: "Browse all calculator categories: finance, health, math, conversions, science, lifestyle, date & time, and more." },
  { path: "/popular", title: "Popular Calculators | TheCalculator.us", description: "The most popular free online calculators: mortgage, BMI, percentage, age, loan, and more." },
  // Visible trail on each of these is Home / {title}
  // (AboutPage.tsx, LegalPages.tsx).
  { path: "/about", title: "About Us | TheCalculator.us", description: "About TheCalculator.us — who we are, how our free calculators are built and tested, and our commitment to accuracy and privacy.", breadcrumbs: [{ name: "Home", url: "/" }, { name: "About Us", url: "/about" }] },
  { path: "/privacy-policy", title: "Privacy Policy | TheCalculator.us", description: "Privacy Policy for TheCalculator.us — what data we collect, how cookies work, and your choices.", breadcrumbs: [{ name: "Home", url: "/" }, { name: "Privacy Policy", url: "/privacy-policy" }] },
  { path: "/terms-of-service", title: "Terms of Service | TheCalculator.us", description: "Terms of Service for TheCalculator.us — the rules for using our free online calculators.", breadcrumbs: [{ name: "Home", url: "/" }, { name: "Terms of Service", url: "/terms-of-service" }] },
  { path: "/disclaimer", title: "Disclaimer | TheCalculator.us", description: "Disclaimer for TheCalculator.us — the limitations of our calculators for financial, health, and general decisions.", breadcrumbs: [{ name: "Home", url: "/" }, { name: "Disclaimer", url: "/disclaimer" }] },
  { path: "/contact", title: "Contact Us | TheCalculator.us", description: "Contact TheCalculator.us — questions, feedback, error reports, and partnership inquiries.", breadcrumbs: [{ name: "Home", url: "/" }, { name: "Contact Us", url: "/contact" }] },
];
entries.push(...statics);

// Blog index + posts
entries.push({
  path: "/blog",
  title: "Blog — Guides & Explainers | TheCalculator.us",
  description:
    "In-depth guides and plain-English explainers from TheCalculator.us: roman numerals, statistics, weight-loss math, unit conversions, and more.",
});
// Build-time publish gating (SEO audit F3): posts whose publishDate is in
// the future get NO prerendered page and NO Article JSON-LD, so crawlers
// cannot index or extract them early. They still go live automatically on
// their date via the client-side isPublished check + /blog links — no
// rebuild needed. Their sitemap entries must be re-added (public/sitemap.xml)
// at the next deploy after each publish date.
for (const p of blogPosts) {
  if (!isPublished(p.publishDate)) continue;
  const plain = (s: string) =>
    s
      .replace(/\*\*(.+?)\*\*/g, "$1")
      .replace(/^\|/, "")
      .replace(/\|$/, "")
      .trim();
  const articleBody = p.sections
    .map((s) => `${s.heading}. ${s.body.map(plain).join(" ")}`)
    .join("\n\n")
    .slice(0, 8000);
  entries.push({
    path: `/blog/${p.slug}`,
    title: `${p.title} | TheCalculator.us`,
    description: p.description,
    // Visible trail on a post is Blog / {title} (BlogPost.tsx) — no Home
    // crumb — so the schema matches the visible trail exactly.
    breadcrumbs: [
      { name: "Blog", url: "/blog" },
      { name: p.title, url: `/blog/${p.slug}` },
    ],
    articleLd: {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: p.title,
      description: p.description,
      datePublished: p.publishDate,
      // Keep in sync with src/data/site-trust.ts CONTENT_UPDATED_ISO and
      // the visible byline in src/pages/BlogPost.tsx.
      dateModified: "2026-12-19",
      author: { "@type": "Person", name: "Yousuf Safi" },
      publisher: { "@type": "Organization", name: "TheCalculator.us" },
      mainEntityOfPage: `https://thecalculator.us/blog/${p.slug}`,
      articleBody,
    },
  });
}

console.log(JSON.stringify(entries));
