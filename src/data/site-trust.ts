// Page-level trust signals (SEO Steps 1+2, 19 Dec 2026): who stands behind
// the content, when it was last updated, and the authoritative sources the
// formulas and reference ranges are checked against.
//
// Identity rule: the only named person is the publisher already named on
// the About page (Yousuf Safi). No credentials are claimed for him here or
// anywhere else on the site.
//
// Source rule: every URL below was fetched and verified to cover its
// topic on 19 Dec 2026. Sources are matched per topic, not per category:
// a profit-margin page cites the SBA glossary, not CFPB mortgage pages.
// Where no genuinely relevant authoritative source was verified, the page
// shows no source list rather than a mismatched one.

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
const CDC_CHILD_BMI: TrustSource = {
  label: "CDC — Child and Teen BMI Calculator (BMI-for-age percentiles)",
  url: "https://www.cdc.gov/bmi/child-teen-calculator/index.html",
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
const CFPB_AMORTIZATION: TrustSource = {
  label: "Consumer Financial Protection Bureau — What is amortization?",
  url: "https://www.consumerfinance.gov/ask-cfpb/what-is-amortization-and-how-could-it-affect-my-auto-loan-en-771/",
};
const CFPB_CREDIT_CARD_INTEREST: TrustSource = {
  label: "Consumer Financial Protection Bureau — How credit card interest is calculated",
  url: "https://www.consumerfinance.gov/ask-cfpb/how-does-my-credit-card-company-calculate-the-amount-of-interest-i-owe-en-51/",
};
const CFPB_AUTO_FINANCING: TrustSource = {
  label: "Consumer Financial Protection Bureau — Ways to buy or finance a car",
  url: "https://www.consumerfinance.gov/ask-cfpb/what-is-the-difference-between-dealer-arranged-and-bank-financing-en-759/",
};
const IRS_TAX_BRACKETS: TrustSource = {
  label: "IRS — Federal income tax rates and brackets",
  url: "https://www.irs.gov/filing/federal-income-tax-rates-and-brackets",
};
const IRS_WITHHOLDING: TrustSource = {
  label: "IRS — Tax withholding",
  url: "https://www.irs.gov/individuals/employees/tax-withholding",
};
const IRS_401K_LIMITS: TrustSource = {
  label: "IRS — 401(k) and profit-sharing plan contribution limits",
  url: "https://www.irs.gov/retirement-plans/plan-participant-employee/retirement-topics-401k-and-profit-sharing-plan-contribution-limits",
};
const IRS_IRA_LIMITS: TrustSource = {
  label: "IRS — IRA contribution limits",
  url: "https://www.irs.gov/retirement-plans/plan-participant-employee/retirement-topics-ira-contribution-limits",
};
const INVESTOR_GOV_COMPOUND: TrustSource = {
  label: "Investor.gov (SEC) — Small Savings Add Up to Big Money (compound interest)",
  url: "https://www.investor.gov/introduction-investing/investing-basics/save-and-invest/small-savings-add-big-money",
};
const SBA_FINANCIAL_TERMS: TrustSource = {
  label: "SBA — Glossary of Business Financial Terms",
  url: "https://www.sba.gov/document/support-glossary-business-financial-terms/",
};
const BLS_PURCHASING_POWER: TrustSource = {
  label: "BLS — Purchasing power and constant dollars (CPI)",
  url: "https://www.bls.gov/cpi/factsheets/purchasing-power-constant-dollars.htm",
};
const FED_FX_RATES: TrustSource = {
  label: "Federal Reserve — Foreign Exchange Rates (H.10)",
  url: "https://www.federalreserve.gov/releases/h10/current/default.htm",
};
const STATPEARLS_EDD: TrustSource = {
  label: "StatPearls — Estimated Date of Delivery",
  url: "https://www.statpearls.com/articlelibrary/viewarticle/21375/",
};
const MEDLINEPLUS_FERTILE_DAYS: TrustSource = {
  label: "MedlinePlus — Pregnancy: identifying fertile days",
  url: "https://medlineplus.gov/ency/article/007015.htm",
};
const MEDLINEPLUS_OBESITY: TrustSource = {
  label: "MedlinePlus — Obesity (body composition measures)",
  url: "https://medlineplus.gov/ency/article/007297.htm",
};
const PUBMED_NAVY_BODY_FAT: TrustSource = {
  label: "PubMed — Predicting percent body fat from circumference measurements (U.S. Navy equations)",
  url: "https://pubmed.ncbi.nlm.nih.gov/8437737/",
};
const AHA_TARGET_HEART_RATES: TrustSource = {
  label: "American Heart Association — Target Heart Rates Chart",
  url: "https://www.heart.org/en/healthy-living/exercise-and-physical-activity/fitness-basics/target-heart-rates",
};
const CDC_WATER: TrustSource = {
  label: "CDC — About Water and Healthier Drinks",
  url: "https://www.cdc.gov/healthy-weight-growth/water-healthy-drinks/index.html",
};
const MEDLINEPLUS_PROTEIN: TrustSource = {
  label: "MedlinePlus — Dietary Proteins",
  url: "https://medlineplus.gov/dietaryproteins.html",
};
const WHO_WAIST: TrustSource = {
  label: "WHO — Waist circumference and waist-hip ratio (expert consultation)",
  url: "https://www.who.int/publications/i/item/9789241501491",
};
const CDC_SLEEP: TrustSource = {
  label: "CDC — About Sleep",
  url: "https://www.cdc.gov/sleep/about/",
};
const CDC_RADIATION: TrustSource = {
  label: "CDC — Radiation and Your Health (radioactive decay and half-life)",
  url: "https://www.cdc.gov/radiation-health/about/index.html",
};
const CDC_RADIATION_DICTIONARY: TrustSource = {
  label: "CDC — Radiation Dictionary",
  url: "https://www.cdc.gov/radiation-emergencies/glossary/",
};
const USGS_RADIOMETRIC: TrustSource = {
  label: "USGS — Geologic Time: Radiometric Time Scale (carbon-14 half-life)",
  url: "https://pubs.usgs.gov/gip/geotime/radiometric.html",
};
const OSU_WATER_UNITS: TrustSource = {
  label: "Oklahoma State University Extension — Water Measurement Units and Conversion Factors",
  url: "https://extension.okstate.edu/fact-sheets/water-measurement-units-and-conversion-factors",
};
const NIST_UNITS: TrustSource = {
  label: "NIST — Unit Conversion (SI and U.S. customary factors)",
  url: "https://www.nist.gov/pml/owm/metric-si/unit-conversion",
};

// Category defaults are now empty for finance/health: their topics are too
// varied for one list, so each calculator below is matched to its own
// topic and unmapped pages show no sources. Conversions keep NIST, which
// genuinely covers every unit-conversion tool.
export const CATEGORY_SOURCES: Record<string, TrustSource[]> = {
  conversions: [NIST_UNITS],
};

const MORTGAGE_SOURCES = [CFPB_PITI, CFPB_DTI, CFPB_MORTGAGE_TERMS];
const BMI_SOURCES = [CDC_BMI, CDC_CHILD_BMI, WHO_BMI];
const NUTRITION_SOURCES = [DIETARY_GUIDELINES];
const HEART_RATE_SOURCES = [AHA_TARGET_HEART_RATES];

// Per-calculator sources matched to the tool's actual topic. Slugs absent
// here (and outside conversions) intentionally show no source list.
export 
const USDA_FSIS_TEMPS: TrustSource = {
  label: "USDA FSIS — Safe Minimum Internal Temperature Chart",
  url: "https://www.fsis.usda.gov/food-safety/safe-food-handling-and-preparation/food-safety-basics/safe-temperature-chart",
};
const USDA_FSIS_TURKEY: TrustSource = {
  label: "USDA FSIS — Let's Talk Turkey: safely roasting a turkey",
  url: "https://www.fsis.usda.gov/food-safety/safe-food-handling-and-preparation/poultry/lets-talk-turkey-roasting",
};
const USDA_FSIS_CHICKEN: TrustSource = {
  label: "USDA FSIS — Chicken from Farm to Table",
  url: "https://www.fsis.usda.gov/food-safety/safe-food-handling-and-preparation/poultry/chicken-farm-table",
};
const FUELECONOMY_MPG: TrustSource = {
  label: "FuelEconomy.gov (DOE/EPA) — Calculating Your MPG",
  url: "https://www.fueleconomy.gov/mpg/MPG.do?action=calcMPG",
};
const USPS_DIM_WEIGHT: TrustSource = {
  label: "USPS — Mail & Shipping Services (dimensional weight)",
  url: "https://www.usps.com/ship/mail-shipping-services.htm",
};
const UPS_DIM_WEIGHT: TrustSource = {
  label: "UPS — Shipping Package Dimensions and Weight Limits",
  url: "https://ua.ups.com/us/en/support/shipping-support/shipping-dimensions-weight",
};
const NIST_BINARY_PREFIXES: TrustSource = {
  label: "NIST — Definitions of the SI units: the binary prefixes",
  url: "https://pml.nist.gov/cuu/Units/binary.html",
};

const CALCULATOR_SOURCES: Record<string, TrustSource[]> = {
  // Finance — housing and mortgages (U.S. sources; UK/Canadian mortgage
  // pages are deliberately unmapped rather than citing the CFPB)
  "mortgage-calculator": MORTGAGE_SOURCES,
  "mortgage-refinance-calculator": MORTGAGE_SOURCES,
  "mortgage-payoff-calculator": MORTGAGE_SOURCES,
  "down-payment-calculator": MORTGAGE_SOURCES,
  "heloc-calculator": MORTGAGE_SOURCES,
  "home-equity-loan-calculator": MORTGAGE_SOURCES,
  "house-affordability-calculator": [CFPB_DTI, CFPB_PITI],
  "debt-to-income-ratio-calculator": [CFPB_DTI],
  "amortization-calculator": [CFPB_AMORTIZATION],
  "mortgage-amortization-schedule-calculator": [CFPB_AMORTIZATION, CFPB_PITI],
  "loan-calculator": [CFPB_AMORTIZATION],
  "personal-loan-calculator": [CFPB_AMORTIZATION],
  // Finance — vehicles
  "auto-loan-calculator": [CFPB_AUTO_FINANCING, CFPB_AMORTIZATION],
  "auto-lease-calculator": [CFPB_AUTO_FINANCING],
  "lease-calculator": [CFPB_AUTO_FINANCING],
  "cash-back-vs-low-interest-calculator": [CFPB_AUTO_FINANCING],
  // Finance — cards and debt
  "credit-card-payment-calculator": [CFPB_CREDIT_CARD_INTEREST],
  "credit-cards-payoff-calculator": [CFPB_CREDIT_CARD_INTEREST],
  "apr-calculator": [CFPB_CREDIT_CARD_INTEREST],
  "debt-payoff-calculator": [CFPB_CREDIT_CARD_INTEREST],
  "debt-consolidation-calculator": [CFPB_CREDIT_CARD_INTEREST],
  "debt-snowball-calculator": [CFPB_CREDIT_CARD_INTEREST],
  "debt-avalanche-calculator": [CFPB_CREDIT_CARD_INTEREST],
  // Finance — tax and pay
  "income-tax-calculator": [IRS_TAX_BRACKETS],
  "tax-calculator": [IRS_TAX_BRACKETS],
  "tax-bracket-calculator": [IRS_TAX_BRACKETS],
  "tax-refund-calculator": [IRS_TAX_BRACKETS, IRS_WITHHOLDING],
  "salary-calculator": [IRS_WITHHOLDING],
  "take-home-pay-calculator": [IRS_WITHHOLDING],
  // Finance — saving, investing, retirement
  "compound-interest-calculator": [INVESTOR_GOV_COMPOUND],
  "simple-interest-calculator": [INVESTOR_GOV_COMPOUND],
  "interest-rate-calculator": [INVESTOR_GOV_COMPOUND],
  "savings-calculator": [INVESTOR_GOV_COMPOUND],
  "investment-calculator": [INVESTOR_GOV_COMPOUND],
  "roi-calculator": [INVESTOR_GOV_COMPOUND],
  "present-value-calculator": [INVESTOR_GOV_COMPOUND],
  "future-value-calculator": [INVESTOR_GOV_COMPOUND],
  "annuity-calculator": [INVESTOR_GOV_COMPOUND],
  "annuity-payout-calculator": [INVESTOR_GOV_COMPOUND],
  "cd-calculator": [INVESTOR_GOV_COMPOUND],
  "emergency-fund-calculator": [INVESTOR_GOV_COMPOUND],
  "financial-calculator": [INVESTOR_GOV_COMPOUND],
  "retirement-calculator": [IRS_401K_LIMITS, IRS_IRA_LIMITS],
  "401k-calculator": [IRS_401K_LIMITS],
  "ira-calculator": [IRS_IRA_LIMITS],
  "roth-ira-calculator": [IRS_IRA_LIMITS],
  // Finance — business and prices
  "profit-margin-calculator": [SBA_FINANCIAL_TERMS],
  "break-even-calculator": [SBA_FINANCIAL_TERMS],
  "markup-calculator": [SBA_FINANCIAL_TERMS],
  "business-loan-calculator": [SBA_FINANCIAL_TERMS],
  "inflation-calculator": [BLS_PURCHASING_POWER],
  "currency-converter": [FED_FX_RATES, NIST_UNITS],
  // Health — weight and body composition
  "bmi-calculator": BMI_SOURCES,
  "healthy-weight-calculator": BMI_SOURCES,
  "overweight-calculator": BMI_SOURCES,
  "ideal-weight-calculator": [CDC_BMI],
  "body-fat-calculator": [PUBMED_NAVY_BODY_FAT, MEDLINEPLUS_OBESITY],
  "army-body-fat-calculator": [PUBMED_NAVY_BODY_FAT],
  "lean-body-mass-calculator": [MEDLINEPLUS_OBESITY],
  "waist-to-hip-ratio-calculator": [WHO_WAIST],
  "waist-to-height-ratio-calculator": [WHO_WAIST],
  // Health — nutrition and calories
  "calorie-calculator": [DIETARY_GUIDELINES, CDC_BMI],
  "tdee-calculator": NUTRITION_SOURCES,
  "bmr-calculator": NUTRITION_SOURCES,
  "macro-calculator": NUTRITION_SOURCES,
  "carbohydrate-calculator": NUTRITION_SOURCES,
  "fat-intake-calculator": NUTRITION_SOURCES,
  "daily-calorie-deficit-calculator": NUTRITION_SOURCES,
  "calories-burned-calculator": NUTRITION_SOURCES,
  "weight-loss-target-calculator": NUTRITION_SOURCES,
  "weight-gain-calculator": NUTRITION_SOURCES,
  "weight-loss-percentage-calculator": NUTRITION_SOURCES,
  "weekly-weight-loss-calculator": NUTRITION_SOURCES,
  "protein-intake-calculator": [MEDLINEPLUS_PROTEIN, DIETARY_GUIDELINES],
  "water-intake-calculator": [CDC_WATER],
  "bac-calculator": [CDC_DRINK],
  // Health — pregnancy and fertility
  "pregnancy-calculator": [STATPEARLS_EDD],
  "conception-calculator": [STATPEARLS_EDD, MEDLINEPLUS_FERTILE_DAYS],
  "ovulation-calculator": [MEDLINEPLUS_FERTILE_DAYS],
  "fertility-window-calculator": [MEDLINEPLUS_FERTILE_DAYS],
  "period-calculator": [MEDLINEPLUS_FERTILE_DAYS],
  // Health — heart rate and sleep
  "heart-rate-calculator": HEART_RATE_SOURCES,
  "target-heart-rate-calculator": HEART_RATE_SOURCES,
  "maximum-heart-rate-calculator": HEART_RATE_SOURCES,
  "heart-rate-zone-calculator": HEART_RATE_SOURCES,
  "resting-heart-rate-calculator": HEART_RATE_SOURCES,
  "sleep-debt-calculator": [CDC_SLEEP],
  "sleep-cycle-calculator": [CDC_SLEEP],
  // Science / other — explicit sources also switch on the trust block
  "half-life-calculator": [CDC_RADIATION, CDC_RADIATION_DICTIONARY, USGS_RADIOMETRIC],
  "pool-volume-calculator": [OSU_WATER_UNITS],
  // Near-page-1 batch (19 Dec 2026): sources fetched and verified same day
  "cooking-time-calculator": [USDA_FSIS_TEMPS, USDA_FSIS_TURKEY, USDA_FSIS_CHICKEN],
  "gas-mileage-calculator": [FUELECONOMY_MPG],
  "shipping-cost-calculator": [USPS_DIM_WEIGHT, UPS_DIM_WEIGHT],
  "data-storage-converter": [NIST_BINARY_PREFIXES],
};

export const sourcesForCalculator = (
  slug: string,
  categorySlug: string
): TrustSource[] =>
  CALCULATOR_SOURCES[slug] ?? CATEGORY_SOURCES[categorySlug] ?? [];

// Per-post blog sources matched to each post's topic; unmapped posts show
// no source list.
export const BLOG_SOURCES: Record<string, TrustSource[]> = {
  "weight-loss-percentage-calculation-guide": NUTRITION_SOURCES,
  "how-to-calculate-lean-body-mass": [MEDLINEPLUS_OBESITY],
  "celsius-to-fahrenheit-conversion-guide": [NIST_UNITS],
  "compound-interest-wealth-math": [INVESTOR_GOV_COMPOUND],
  "inflation-explained-what-money-will-be-worth": [BLS_PURCHASING_POWER],
  "mortgage-amortization-explained-where-payment-goes": [CFPB_AMORTIZATION, CFPB_PITI],
  "bmi-explained-what-number-means": BMI_SOURCES,
  "how-loan-interest-really-works": [CFPB_AMORTIZATION, CFPB_CREDIT_CARD_INTEREST],
};
