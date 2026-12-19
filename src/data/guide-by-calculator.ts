// Calculator path -> blog guide(s) that explain it. This is the reverse of
// each post's `related` list in src/data/blog-posts.ts, kept as a small
// standalone map so calculator pages can link back to their guide without
// importing the full blog-post data into the calculator bundle.
// Regenerate by hand when a post's related calculators change
// (last synced 19 Dec 2026, 18 posts).

export interface GuideLink {
  slug: string;
  title: string;
}

export const GUIDES_BY_CALCULATOR: Record<string, GuideLink[]> = {
  "/lifestyle/roman-numeral-converter": [
    {
      "slug": "roman-numerals-chart-conversion-guide",
      "title": "Roman Numerals Chart & Conversion Guide: How to Read and Write Them"
    }
  ],
  "/math/statistics-calculator": [
    {
      "slug": "statistics-mean-median-mode-standard-deviation-explained",
      "title": "Statistics Basics Explained: Mean, Median, Mode & Standard Deviation"
    }
  ],
  "/math/standard-deviation-calculator": [
    {
      "slug": "statistics-mean-median-mode-standard-deviation-explained",
      "title": "Statistics Basics Explained: Mean, Median, Mode & Standard Deviation"
    }
  ],
  "/math/mean-median-mode-calculator": [
    {
      "slug": "statistics-mean-median-mode-standard-deviation-explained",
      "title": "Statistics Basics Explained: Mean, Median, Mode & Standard Deviation"
    }
  ],
  "/math/gcf-calculator": [
    {
      "slug": "greatest-common-factor-gcf-explained",
      "title": "GCF Explained: How to Find the Greatest Common Factor (3 Methods)"
    }
  ],
  "/health/weight-loss-percentage-calculator": [
    {
      "slug": "weight-loss-percentage-calculation-guide",
      "title": "Weight Loss Math: Percentages, Calories & Realistic Rates"
    }
  ],
  "/health/lean-body-mass-calculator": [
    {
      "slug": "weight-loss-percentage-calculation-guide",
      "title": "Weight Loss Math: Percentages, Calories & Realistic Rates"
    },
    {
      "slug": "how-to-calculate-lean-body-mass",
      "title": "How to Calculate Lean Body Mass (Boer Formula, Worked Examples)"
    }
  ],
  "/conversions/celsius-to-fahrenheit-converter": [
    {
      "slug": "celsius-to-fahrenheit-conversion-guide",
      "title": "Celsius to Fahrenheit: The Only Formulas You'll Ever Need"
    }
  ],
  "/conversions/temperature-converter": [
    {
      "slug": "celsius-to-fahrenheit-conversion-guide",
      "title": "Celsius to Fahrenheit: The Only Formulas You'll Ever Need"
    }
  ],
  "/datetime/date-calculator": [
    {
      "slug": "days-between-dates-explained",
      "title": "How Many Days Between Two Dates? Date Difference, Explained"
    }
  ],
  "/datetime/time-duration-calculator": [
    {
      "slug": "time-duration-hours-between-times-guide",
      "title": "Time Duration Guide: Hours Between Times, Overnight Shifts & Time Math"
    }
  ],
  "/finance/tax-calculator": [
    {
      "slug": "how-to-calculate-sales-tax",
      "title": "How to Calculate Sales Tax: The Formula, Examples & State Differences"
    }
  ],
  "/finance/investment-calculator": [
    {
      "slug": "compound-interest-wealth-math",
      "title": "Compound Interest: The Math Behind Wealth (With Real Numbers)"
    }
  ],
  "/math/grade-calculator": [
    {
      "slug": "how-to-calculate-your-grade-weighted-average",
      "title": "How to Calculate Your Grade: Weighted Averages, Explained"
    }
  ],
  "/finance/inflation-calculator": [
    {
      "slug": "inflation-explained-what-money-will-be-worth",
      "title": "Inflation Explained: What Your Money Will Actually Be Worth"
    }
  ],
  "/math/percentage-calculator": [
    {
      "slug": "how-to-calculate-percentage-complete-guide",
      "title": "How to Calculate Percentage: The Complete Guide (With Shortcuts)"
    }
  ],
  "/finance/mortgage-calculator": [
    {
      "slug": "mortgage-amortization-explained-where-payment-goes",
      "title": "Mortgage Amortization Explained: Where Every Dollar of Your Payment Goes"
    }
  ],
  "/health/bmi-calculator": [
    {
      "slug": "bmi-explained-what-number-means",
      "title": "BMI Explained: What the Number Means (and What It Doesn't)"
    }
  ],
  "/datetime/age-calculator": [
    {
      "slug": "how-age-is-calculated-birthdays-leap-years",
      "title": "How Age Is Actually Calculated: Birthdays, Leap Years & Exact Age"
    }
  ],
  "/finance/loan-calculator": [
    {
      "slug": "how-loan-interest-really-works",
      "title": "How Loan Interest Really Works: APR, Amortization & the True Cost"
    }
  ],
  "/finance/tip-calculator": [
    {
      "slug": "how-much-to-tip-guide-every-situation",
      "title": "How Much to Tip in Every Situation: The Complete Guide"
    }
  ]
};
