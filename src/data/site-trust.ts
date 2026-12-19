// Page-level trust signals (SEO Steps 1+2, 19 Dec 2026): who stands behind
// the content, when it was last updated, and the authoritative sources the
// formulas and reference ranges are checked against.
//
// Identity rule: the only named person is the publisher already named on
// the About page (Yousuf Safi). No credentials are claimed for him here or
// anywhere else on the site.
//
// Source rule: every URL below was verified to exist on 19 Dec 2026.
// Sources are matched to the topic they actually cover — a finance page
// cites the CFPB/IRS, a health page cites the CDC/WHO — never a generic
// authority list pasted onto unrelated tools.

export const SITE_AUTHOR = {
  name: "Yousuf Safi",
  role: "Publisher, TheCalculator.us",
  aboutPath: "/about",
};

// Date of the last site-wide content review (duplicate-page consolidation,
// guide linking, and source checks). Update this when the next review
// actually happens — do not bump it on unrelated deploys.
export const CONTENT_UPDATED_ISO = "2026-12-19";
export const CONTENT_UPDATED_LABEL = "December 19, 2026";

export interface TrustSource {
  label: string;
  url: string;
}

const CDC_BMI: TrustSource = {
  label: "CDC — Adult BMI Categories",
  url: "https://www.cdc.gov/bmi/adult-calculator/bmi-categories.html",
};
const WHO_BMI: TrustSource = {
  label: "WHO — Malnutrition fact sheet (BMI definitions)",
  url: "https://www.who.int/news-room/fact-sheets/detail/malnutrition",
};
const CDC_DRINK: TrustSource = {
  label: "CDC — About Standard Drink Sizes",
  url: "https://www.cdc.gov/alcohol/standard-drink-sizes/index.html",
};
const DIETARY_GUIDELINES: TrustSource = {
  label: "Dietary Guidelines for Americans (USDA/HHS)",
  url: "https://odphp.health.gov/our-work/nutrition-physical-activity/dietary-guidelines/current-dietary-guidelines",
};
const CFPB_PITI: TrustSource = {
  label: "Consumer Financial Protection Bureau — What is PITI?",
  url: "https://www.consumerfinance.gov/ask-cfpb/what-is-piti-en-152/",
};
const CFPB_DTI: TrustSource = {
  label: "Consumer Financial Protection Bureau — Debt-to-income ratio",
  url: "https://www.consumerfinance.gov/ask-cfpb/what-is-a-debt-to-income-ratio-en-1791/",
};
const CFPB_MORTGAGE_TERMS: TrustSource = {
  label: "Consumer Financial Protection Bureau — Mortgage key terms",
  url: "https://www.consumerfinance.gov/consumer-tools/mortgages/answers/key-terms/",
};
const NIST_UNITS: TrustSource = {
  label: "NIST — Unit Conversion (SI and U.S. customary factors)",
  url: "https://www.nist.gov/pml/owm/metric-si/unit-conversion",
};

// Sources by calculator category slug. Categories without a single
// authoritative reference body (math, datetime, lifestyle, other) get no
// source list rather than a decorative one; their pages still carry the
// author and updated date.
export const CATEGORY_SOURCES: Record<string, TrustSource[]> = {
  health: [CDC_BMI, WHO_BMI, DIETARY_GUIDELINES],
  finance: [CFPB_PITI, CFPB_DTI, CFPB_MORTGAGE_TERMS],
  conversions: [NIST_UNITS],
};

// Sources by blog category label (src/data/blog-posts.ts `category` field).
export const BLOG_CATEGORY_SOURCES: Record<string, TrustSource[]> = {
  Health: [CDC_BMI, WHO_BMI, DIETARY_GUIDELINES],
  Finance: [CFPB_PITI, CFPB_DTI],
  Conversions: [NIST_UNITS],
};

// Per-calculator source overrides where the category list would cite
// authorities that do not cover the tool (e.g. the BAC calculator should
// cite the CDC standard-drink definition, not BMI categories).
export const CALCULATOR_SOURCES: Record<string, TrustSource[]> = {
  "bmi-calculator": [CDC_BMI, WHO_BMI],
  "bac-calculator": [CDC_DRINK],
  "calorie-calculator": [DIETARY_GUIDELINES, CDC_BMI],
  "tdee-calculator": [DIETARY_GUIDELINES],
  "bmr-calculator": [DIETARY_GUIDELINES],
  "mortgage-calculator": [CFPB_PITI, CFPB_DTI, CFPB_MORTGAGE_TERMS],
  "house-affordability-calculator": [CFPB_DTI, CFPB_PITI],
  "currency-converter": [],
};

export const sourcesForCalculator = (
  slug: string,
  categorySlug: string
): TrustSource[] =>
  CALCULATOR_SOURCES[slug] ?? CATEGORY_SOURCES[categorySlug] ?? [];
