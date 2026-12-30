// Blog post data for TheCalculator.us — /blog.
// Each post targets a real query cluster seen in Google Search Console and
// links into the matching calculator(s) to funnel readers to the tool.
// Content renderer: src/components/BlogBody.tsx supports **bold**,
// "- " bullet lines, and markdown pipe tables.

export interface BlogSection {
  heading: string;
  body: string[];
}

export interface BlogRelatedTool {
  name: string;
  path: string;
}

export interface BlogPost {
  slug: string;
  title: string;
  description: string; // meta description
  date: string; // ISO date published (kept for schema compat)
  publishDate: string; // ISO date the post becomes visible on /blog
  category: string;
  readMinutes: number;
  image?: string; // featured image path under /images/blog/
  related: BlogRelatedTool[];
  sections: BlogSection[];
}

export const blogPosts: BlogPost[] = [
{
    slug: "how-much-house-can-i-afford",
    title: "How Much House Can I Afford? The 28/36 Rule Explained",
    description: "Learn how much house you can afford with the 28/36 rule, debt-to-income ratio, PITI, down payment, and a worked mortgage example.",
    date: "2026-12-30",
    publishDate: "2026-12-30",
    category: "Finance",
    readMinutes: 6,
    image: "/images/blog/how-much-house-can-i-afford.svg",
    related: [{ name: "Mortgage Calculator", path: "/finance/mortgage-calculator" }],
    sections: [
      {
        heading: "How much house can I afford?",
        body: [
          "A useful starting point is the **28/36 rule**: keep your total monthly housing payment at or below 28% of your gross monthly income, and keep housing plus other recurring debts at or below 36%. The lower of those two limits is your initial monthly housing budget.",
          "That budget must cover more than principal and interest. Property taxes, homeowners insurance, private mortgage insurance, and homeowners association dues can add hundreds of dollars per month, so convert the monthly budget into a home price only after estimating the full payment.",
          "This article is educational and is not financial advice. A lender will also review credit, employment, assets, reserves, and the property itself before approving a home loan.",
        ],
      },
      {
        heading: "What is the 28/36 rule for a home loan calculator?",
        body: [
          "The first number is the **housing ratio**. Divide the proposed monthly housing payment by your gross monthly income, meaning income before taxes and payroll deductions. A result of 28% or less is the traditional guideline.",
          "The second number is the **debt-to-income ratio**, often shortened to DTI. Add the housing payment to recurring monthly debts, such as car loans, student loans, minimum credit-card payments, and child support, then divide by gross monthly income. The traditional guideline is 36% or less.",
          "- **Housing ratio:** monthly housing payment ÷ gross monthly income",
          "- **Total DTI:** housing payment plus recurring debts ÷ gross monthly income",
          "- **Monthly housing cap:** the lower amount produced by the 28% and 36% tests",
          "These percentages are guidelines, not universal approval limits. Some loan programs and lenders allow higher ratios when a borrower has strong credit, cash reserves, or other compensating factors. A higher approval amount does not automatically mean the payment will feel comfortable.",
        ],
      },
      {
        heading: "What counts in PITI and the monthly mortgage payment?",
        body: [
          "Lenders often describe the main housing costs as **PITI**: principal, interest, taxes, and insurance. Principal reduces the loan balance. Interest is the cost of borrowing. Property taxes and homeowners insurance are commonly collected monthly in an escrow account and paid by the loan servicer when due.",
          "| Cost | What it covers | Why it matters |",
          "|---|---|---|",
          "| Principal | Repayment of the amount borrowed | Builds equity over time |",
          "| Interest | Cost charged on the remaining balance | Depends on rate, balance, and term |",
          "| Property taxes | Local tax on the home | Can vary sharply by location |",
          "| Homeowners insurance | Protection for the property | Required by most lenders |",
          "| PMI | Insurance protecting the lender | Often applies below 20% down |",
          "| HOA dues | Association fees, if any | Counted in the housing ratio |",
          "A home loan calculator that only shows principal and interest can make a house look more affordable than it really is. Use our Mortgage Calculator with taxes, insurance, PMI, and HOA dues included whenever those costs apply.",
        ],
      },
      {
        heading: "Worked example: how much house can I afford on $108,000?",
        body: [
          "Suppose a household earns **$108,000 per year**, or $9,000 in gross monthly income, and already pays $600 per month toward a car loan and student loan. The 28% housing limit is $9,000 × 0.28 = **$2,520 per month**.",
          "The 36% total-debt limit is $9,000 × 0.36 = **$3,240**. After subtracting the existing $600 in monthly debts, $2,640 remains for housing. Because $2,520 is lower, the starting housing budget is **$2,520 per month**.",
          "Now consider a $400,000 home with 20% down. The down payment is $80,000 and the loan amount is $320,000. At an example interest rate of 6.5% for 30 years, principal and interest are about **$2,022.62 per month**. Add estimated property taxes of $350 and homeowners insurance of $125, with no PMI or HOA dues, and the full payment is **$2,497.62**.",
          "That payment is just inside the $2,520 guideline. Its housing ratio is about 27.8%, and total DTI including the other $600 of debts is about 34.4%. The example works on paper, although the household still needs enough cash for closing costs, moving expenses, repairs, and an emergency fund.",
          "Change only the down payment to 10%, and the picture changes. The loan rises to $360,000, principal and interest become about $2,275.44, and PMI might add an illustrative $210 per month. With the same taxes and insurance, the payment reaches **$2,960.44**, well above the $2,520 budget. A smaller down payment preserves cash, but it creates a larger loan and may add PMI.",
        ],
      },
      {
        heading: "How does the down payment change what you can afford?",
        body: [
          "The down payment affects affordability in three ways. First, it determines the starting loan balance. Second, putting down at least 20% on a conventional loan usually avoids PMI. Third, every dollar used for the down payment is a dollar no longer available for closing costs or reserves.",
          "Closing costs can include lender fees, appraisal charges, title services, recording fees, prepaid insurance, and escrow deposits. The exact amount varies by lender, location, loan type, and negotiated credits. Ask for a written estimate rather than assuming the down payment is the only cash needed.",
          "- **Larger down payment:** smaller loan, lower payment, and possibly no PMI",
          "- **Smaller down payment:** more cash retained, but a larger payment and more interest",
          "- **Cash reserves:** money left after closing for job loss, repairs, and other surprises",
          "Do not drain every account simply to reach a round down-payment percentage. A slightly higher monthly payment may be safer than owning a home with no emergency savings.",
        ],
      },
      {
        heading: "Why can a lender approve more than you should spend?",
        body: [
          "Lender approval answers a narrow question: does the application meet that lender and loan program’s rules? It does not measure childcare, groceries, travel, retirement saving, home maintenance, or how much financial stress you are willing to carry.",
          "Gross income can also be misleading. The 28/36 rule uses income before taxes, while your household budget uses take-home pay. A payment equal to 28% of gross income may consume a much larger share of the money that actually reaches your bank account.",
          "Before shopping, test the full payment against your real monthly budget. Include utilities, maintenance, commuting changes, insurance deductibles, and future expenses. If the payment leaves no room to save, the house is probably too expensive even if a lender would approve it.",
          "Use the Mortgage Calculator to change the home price, down payment, interest rate, loan term, taxes, insurance, and PMI. The best target is not the maximum approval amount; it is a payment that still works after normal life is included.",
        ],
      },
      {
        heading: "Frequently asked questions",
        body: [
          "**Is the 28/36 rule a lender requirement?** No. It is a traditional affordability guideline. Actual DTI limits depend on the loan program, lender, credit profile, reserves, and other factors.",
          "**Should I use gross or net income?** The 28/36 rule uses gross monthly income. For your personal budget, also check the payment against take-home pay.",
          "**Does a 20% down payment always make a home affordable?** No. It may remove PMI and reduce the loan, but taxes, insurance, HOA dues, closing costs, and maintenance still matter.",
          "**What should I enter in a mortgage calculator first?** Start with the home price, down payment, interest rate, and term, then add property taxes, insurance, PMI, and HOA dues for a realistic monthly payment.",
        ],
      },
    ],
  },
{
    slug: "what-is-pmi-private-mortgage-insurance",
    title: "What Is PMI? Private Mortgage Insurance Explained",
    description: "Learn what PMI is, how private mortgage insurance is priced, when you can remove it at 80% loan-to-value, and how automatic cancellation works.",
    date: "2026-12-30",
    publishDate: "2026-12-30",
    category: "Finance",
    readMinutes: 6,
    image: "/images/blog/what-is-pmi-private-mortgage-insurance.svg",
    related: [{ name: "Mortgage Calculator", path: "/finance/mortgage-calculator" }],
    sections: [
      {
        heading: "What is PMI on a mortgage?",
        body: [
          "**PMI**, or private mortgage insurance, is insurance that protects the lender if a borrower defaults on a conventional mortgage. It is commonly required when the down payment is less than 20% of the home price, and the borrower usually pays the premium even though the lender is the protected party.",
          "PMI is not homeowners insurance. It does not repair your roof, replace your belongings, or pay your mortgage if you lose your job. Its purpose is to reduce the lender’s risk so the loan can be approved with a smaller down payment.",
          "This article is educational and is not financial advice. Your loan documents and servicer determine the exact cancellation rules for your mortgage.",
        ],
      },
      {
        heading: "When is private mortgage insurance required?",
        body: [
          "On a conventional home loan, PMI is commonly required when the initial **loan-to-value ratio**, or LTV, is above 80%. LTV is the loan amount divided by the home value. A buyer who puts 10% down starts with a loan equal to 90% of the price, so the LTV is 90%.",
          "A 20% down payment produces an 80% LTV and usually avoids PMI on a conventional loan. Some programs and lender offers have different rules, and some loans use lender-paid mortgage insurance, where the cost is built into a higher interest rate instead of appearing as a separate monthly charge.",
          "Government-backed loans work differently. FHA loans generally use mortgage insurance premiums, often called MIP, under FHA rules. VA loans do not use PMI, although a VA funding fee may apply unless the borrower is exempt. Do not assume conventional PMI cancellation rules apply to every loan type.",
        ],
      },
      {
        heading: "How much does PMI cost each month?",
        body: [
          "PMI pricing depends mainly on the loan amount, LTV, credit score, loan term, property type, and insurer. A commonly quoted range is about **0.3% to 1.5% of the loan amount per year**, but an individual quote can fall outside a simple range and should be checked in the lender’s Loan Estimate.",
          "The basic monthly estimate is loan amount × annual PMI rate ÷ 12. On a $360,000 loan, the illustrative range looks like this:",
          "| Annual PMI rate | Annual cost | Monthly cost |",
          "|---|---|---|",
          "| 0.30% | $1,080 | $90 |",
          "| 0.70% | $2,520 | $210 |",
          "| 1.50% | $5,400 | $450 |",
          "Monthly PMI is the most familiar structure, but premiums can also be paid upfront as a single premium or combined with monthly payments. Lender-paid mortgage insurance removes the separate line item but usually leaves the borrower with a higher interest rate for the life of that loan unless it is refinanced.",
          "When comparing loan offers, compare the full monthly payment and the expected time until PMI can be removed. A slightly higher rate without monthly PMI is not automatically cheaper, especially if you expect to reach 80% LTV quickly.",
        ],
      },
      {
        heading: "Worked example: PMI on a $400,000 home",
        body: [
          "Suppose you buy a home for **$400,000** and put 10% down. Your down payment is $40,000 and the starting loan balance is $360,000. The initial LTV is $360,000 ÷ $400,000 = **90%**, so PMI would commonly be required on a conventional loan.",
          "If the annual PMI rate is an illustrative 0.70%, the annual premium is $360,000 × 0.007 = **$2,520**, or **$210 per month**. That amount is added to principal, interest, property taxes, homeowners insurance, and any HOA dues.",
          "Eighty percent of the original $400,000 value is **$320,000**. Once the balance reaches that level, the borrower may be able to request PMI cancellation, subject to the applicable rules and payment-history requirements. Seventy-eight percent of the original value is **$312,000**, which is important for automatic termination when the loan reaches that point under its original amortization schedule.",
          "Use our Mortgage Calculator to see how PMI changes the monthly payment and how extra principal payments can move the balance toward the removal threshold sooner.",
        ],
      },
      {
        heading: "When can you remove PMI?",
        body: [
          "For many conventional mortgages covered by the federal Homeowners Protection Act, a borrower may request cancellation when the principal balance reaches **80% of the home’s original value**, provided the borrower has a good payment history and meets other requirements. The request is not always automatic at 80%, so contact the servicer and ask for its process in writing.",
          "Automatic termination generally occurs when the balance is scheduled to reach **78% of the original value**, if the borrower is current on payments. If payments are not current, termination may be delayed until the borrower becomes current, subject to the law and loan terms.",
          "The original value is generally the lower of the purchase price or appraised value at origination for a purchase loan. Home-price appreciation does not always change the statutory 80% and 78% calculations, although some investors and servicers allow cancellation based on current value after conditions are met, sometimes with a new appraisal.",
          "- **80% LTV:** borrower may request cancellation when eligible",
          "- **78% LTV:** automatic termination point under the original schedule for covered loans",
          "- **Midpoint of the loan term:** another possible termination point for certain covered loans if payments are current",
          "- **Current-value removal:** may be allowed by the loan investor or servicer, but it is not guaranteed",
          "Keep records of the original value, current balance, payment history, and servicer responses. If a request is denied, ask which specific requirement was not met and what date or balance would make the loan eligible.",
        ],
      },
      {
        heading: "How can you avoid or end PMI sooner?",
        body: [
          "The simplest way to avoid monthly PMI on a conventional loan is to make a down payment of at least 20%, if doing so still leaves enough cash for closing costs and reserves. That is not possible or sensible for every buyer, and waiting to save 20% also has tradeoffs if home prices or rents rise.",
          "After buying, extra principal payments reduce the balance faster and can bring the 80% threshold closer. Before sending extra money, confirm that the servicer will apply it to principal and check whether a prepayment penalty applies, although many modern mortgages do not have one.",
          "Home improvements or market appreciation may increase current value, but a servicer may require an appraisal and a minimum period since origination. Refinancing can also remove PMI if the new loan is at or below 80% LTV, but closing costs and the new interest rate must be compared with the PMI savings.",
          "Improving credit before applying can reduce the PMI rate. Comparing lenders matters too, because the same borrower can receive different combinations of interest rate, lender credits, and mortgage-insurance pricing.",
        ],
      },
      {
        heading: "Frequently asked questions",
        body: [
          "**Does PMI protect the homeowner?** No. Private mortgage insurance protects the lender or investor against loss if the borrower defaults.",
          "**Can PMI be removed before 20% equity?** Sometimes, if the servicer or investor allows current-value cancellation or the loan is refinanced, but the standard borrower-request point is 80% of original value for covered conventional loans.",
          "**Is PMI tax deductible?** Tax treatment has changed over time and depends on current law and the borrower’s situation. Check current IRS guidance or ask a tax professional.",
          "**What is the difference between PMI and MIP?** PMI is associated mainly with conventional loans. MIP is the mortgage insurance premium used for FHA loans and follows different rules.",
        ],
      },
    ],
  },
{
    slug: "15-year-vs-30-year-mortgage",
    title: "15-Year vs 30-Year Mortgage: Which Costs Less?",
    description: "Compare a 15-year vs 30-year mortgage with monthly payments, total interest, equity growth, flexibility, and a worked $360,000 loan example.",
    date: "2026-12-30",
    publishDate: "2026-12-30",
    category: "Finance",
    readMinutes: 6,
    image: "/images/blog/15-year-vs-30-year-mortgage.svg",
    related: [{ name: "Mortgage Calculator", path: "/finance/mortgage-calculator" }],
    sections: [
      {
        heading: "15-year vs 30-year mortgage: which is better?",
        body: [
          "A **15-year mortgage** usually has a higher monthly payment but much lower total interest and faster equity growth. A **30-year mortgage** has a lower required payment and more monthly flexibility, but the balance remains outstanding longer and total interest is usually far higher.",
          "The better choice depends on whether the higher payment still leaves room for emergency savings, retirement contributions, insurance, and normal household expenses. Saving interest is valuable, but a payment that creates constant cash-flow pressure can be risky.",
          "This article is educational and is not financial advice. Compare actual lender quotes, including rates, points, fees, taxes, insurance, and PMI.",
        ],
      },
      {
        heading: "Worked example: $360,000 loan over 15 years vs 30 years",
        body: [
          "Assume the same **$360,000** loan amount for both options. For illustration, the 30-year fixed rate is 6.5% and the 15-year fixed rate is 5.75%. These are example assumptions, not rate quotes. Taxes, insurance, PMI, and HOA dues are excluded so the loan terms can be compared clearly.",
          "| Loan term | Example rate | Monthly principal and interest | Total interest | Total of payments |",
          "|---|---|---|---|---|",
          "| 30 years | 6.50% | $2,275.44 | $459,160 | $819,160 |",
          "| 15 years | 5.75% | $2,989.48 | $178,106 | $538,106 |",
          "The 15-year payment is **$714.04 more per month**, but total interest is about **$281,054 lower**. Two forces create the savings: the balance is repaid in half the time, and the example 15-year interest rate is lower.",
          "The monthly payment formula is loan amount × monthly rate ÷ [1 − (1 + monthly rate) raised to the power of negative number of payments]. You do not need to calculate it by hand; our Mortgage Calculator applies the amortization formula and shows how each payment is split between principal and interest.",
        ],
      },
      {
        heading: "How much equity do you build after five years?",
        body: [
          "The difference is not only total interest. A 15-year loan reduces principal much faster because a larger share of each payment goes toward the balance, especially as time passes.",
          "In the example above, after 60 monthly payments the 30-year balance is about **$337,000**, meaning roughly $23,000 of principal has been repaid. The 15-year balance is about **$272,342**, meaning roughly $87,658 of principal has been repaid.",
          "Faster equity growth can help if you sell, refinance, or need to remove PMI. It also means more of your wealth is tied up in the house. Home equity is not the same as cash in a savings account, and accessing it may require selling, refinancing, or borrowing.",
          "A 30-year borrower who invests or saves the payment difference could offset some of the interest cost, but investment returns are not guaranteed. The comparison should include risk, taxes, employer retirement matching, and high-interest debts rather than assuming the difference will automatically be invested.",
        ],
      },
      {
        heading: "What are the advantages of a 30-year mortgage?",
        body: [
          "The main advantage is **flexibility**. The required payment is lower, which can make it easier to qualify, keep an emergency fund, handle irregular income, or direct money toward other goals. If income falls, the borrower is only required to make the lower payment.",
          "- Lower required monthly payment",
          "- Easier cash-flow management during job or family changes",
          "- More money available for reserves, retirement, or expensive debts",
          "- Option to make voluntary extra principal payments",
          "The tradeoff is cost and time. If only the required payments are made, interest accumulates for three decades and equity builds slowly in the early years. A borrower who chooses a 30-year loan for flexibility should decide in advance how the freed-up cash will be used.",
        ],
      },
      {
        heading: "What are the advantages of a 15-year mortgage?",
        body: [
          "The main advantage is **forced progress**. The loan is scheduled to disappear in 15 years, total interest is much lower, and equity grows quickly. For a household with stable income and adequate reserves, that structure can simplify long-term planning.",
          "- Much lower total interest in most comparisons",
          "- Debt-free date arrives 15 years sooner",
          "- Faster principal reduction and equity growth",
          "- Often a lower interest rate than a comparable 30-year loan",
          "The risk is the required payment. It must be made in good months and bad months. If the payment prevents retirement saving, leaves no emergency fund, or forces credit-card borrowing during a setback, the interest savings may not be worth the strain.",
        ],
      },
      {
        heading: "Can you take a 30-year mortgage and pay it like a 15-year?",
        body: [
          "Yes. A common hybrid strategy is to choose the 30-year loan for its lower required payment, then voluntarily pay extra principal each month. In the example, paying the 15-year amount of $2,989.48 on the 30-year loan at 6.5% would retire the debt in about **196 months**, or a little over 16 years, if the extra amount is applied to principal every month.",
          "Total interest under that hybrid approach would be about **$224,598**. That is roughly $234,562 less than making only the required 30-year payments, but about $46,492 more than the true 15-year loan in the example because the interest rate is higher.",
          "The hybrid strategy trades some interest savings for the ability to stop extra payments during a difficult period. It only works if the extra payments actually happen. Confirm with the servicer how to designate extra money for principal, and check the loan documents for any prepayment penalty.",
        ],
      },
      {
        heading: "How should you choose between 15 and 30 years?",
        body: [
          "Start with the full housing payment, including taxes, insurance, PMI, and HOA dues. Then ask whether the 15-year payment still allows you to maintain reserves and meet other goals. If it does, the interest and equity advantages are substantial.",
          "- Choose **15 years** if income is stable, reserves are healthy, and the payment fits comfortably.",
          "- Choose **30 years** if cash flow is tight, income varies, or other debts and savings goals need attention.",
          "- Choose **30 years plus extra principal** if you want flexibility but will reliably make additional payments.",
          "Also compare the actual rate difference. A small rate gap makes the hybrid strategy more attractive, while a large rate gap increases the value of the true 15-year loan. Use the Mortgage Calculator with your own quotes before deciding.",
        ],
      },
      {
        heading: "Frequently asked questions",
        body: [
          "**Is a 15-year mortgage always cheaper?** It usually produces much less total interest, but fees, rate differences, and how long you keep the loan affect the full comparison.",
          "**Can I refinance from 30 years to 15 years later?** Possibly, if you qualify and the new rate and closing costs make sense. Refinancing is not guaranteed.",
          "**Does a 15-year loan help remove PMI faster?** Yes, because principal falls faster, although PMI removal still depends on LTV and servicer rules.",
          "**What if I might move in five years?** Compare payments, closing costs, remaining balance, and equity after five years rather than focusing only on lifetime interest.",
        ],
      },
    ],
  },
{
    slug: "student-loan-repayment-plans-explained",
    title: "Student Loan Repayment Plans Explained",
    description: "Compare student loan repayment plans, including the standard 10-year plan, income-driven repayment, grace periods, capitalization, and payment examples.",
    date: "2026-12-30",
    publishDate: "2026-12-30",
    category: "Finance",
    readMinutes: 6,
    image: "/images/blog/student-loan-repayment-plans-explained.svg",
    related: [{ name: "Student Loan Calculator", path: "/finance/student-loan-calculator" }],
    sections: [
      {
        heading: "How do student loan repayment plans work?",
        body: [
          "A student loan repayment plan determines how much you pay each month and how long repayment lasts. The **standard plan** for many federal loans uses fixed payments over 10 years, while **income-driven repayment** ties the payment mainly to income and family size and can extend repayment much longer.",
          "A lower monthly payment usually means more interest over time because the balance remains outstanding longer. The right plan is therefore a balance between a payment you can sustain now and the total cost of the loan.",
          "This article is educational and is not financial advice. Federal and private loans have different rules, and program details can change, so confirm your options with your loan servicer and official loan documents.",
        ],
      },
      {
        heading: "What is the standard 10-year student loan repayment plan?",
        body: [
          "Under a standard repayment plan, the borrower makes fixed monthly payments calculated to repay the loan over a set period, commonly 10 years for federal Direct Loans. Because the payment is designed to cover monthly interest and reduce principal, the balance falls steadily if payments are made on time.",
          "The standard plan often produces a higher monthly payment than income-driven options, but it generally limits total interest because the loan is repaid sooner. It is also the baseline used to understand whether another plan is truly saving money or mainly postponing repayment.",
          "Graduated plans start with lower payments that rise over time. Extended plans stretch repayment over a longer period and reduce the monthly payment, but they increase total interest. Availability and eligibility depend on loan type and balance.",
        ],
      },
      {
        heading: "Worked example: student loan payment on $30,000",
        body: [
          "Suppose you owe **$30,000** at a fixed interest rate of 5.5% and repay over 10 years, or 120 monthly payments. The standard amortizing payment is about **$325.58 per month**.",
          "Over 120 payments, you would pay about **$39,069** in total, including roughly **$9,069 of interest**. Early payments contain more interest because the balance is highest at the beginning; later payments contain more principal.",
          "If you paid **$400 per month** instead and the extra amount were applied to principal, the loan would be repaid in about 92 months, or roughly 7 years and 8 months. Total interest would fall to about $6,845, saving roughly $2,224 compared with the standard schedule.",
          "Use our Student Loan Calculator to test your balance, interest rate, repayment term, and extra monthly payment. A student loan payment calculator is especially useful for seeing how a modest extra amount changes the payoff date.",
        ],
      },
      {
        heading: "How does income-driven repayment work?",
        body: [
          "Income-driven repayment, or IDR, generally sets the monthly payment using discretionary income and family size rather than only the loan balance and interest rate. Borrowers normally must provide income information and update it periodically to remain in the plan.",
          "IDR can make payments manageable when income is low relative to debt. However, the payment may be smaller than the interest that accrues each month, so the balance can grow even while required payments are being made. Any remaining balance may be forgiven after a long repayment period under the applicable plan rules, but tax and eligibility details depend on the program and current law.",
          "| Plan type | Payment based mainly on | Typical tradeoff |",
          "|---|---|---|",
          "| Standard | Balance, rate, and 10-year term | Higher payment, less total interest |",
          "| Graduated | Balance and scheduled increases | Lower at first, more interest than standard |",
          "| Extended | Balance over a longer term | Lower payment, more total interest |",
          "| Income-driven | Income and family size | Payment fits income, balance may grow |",
          "Do not choose IDR only because the first payment is lowest. Estimate how payments may change as income rises, how much interest will accrue, and whether forgiveness is realistically part of your plan.",
        ],
      },
      {
        heading: "What is a student loan grace period?",
        body: [
          "A **grace period** is the time after leaving school or dropping below half-time enrollment before required payments begin. Many federal Direct Loans have a six-month grace period, but loan types differ and PLUS loans can have different timing.",
          "Interest treatment also differs. On subsidized federal loans, the government generally pays interest during certain periods, including the grace period. On unsubsidized loans, interest generally accrues while you are in school and during the grace period.",
          "The grace period is not a reason to ignore the loan. Use it to identify your servicer, confirm contact information, compare repayment plans, set up payment methods, and decide whether making interest payments early makes sense.",
        ],
      },
      {
        heading: "What is interest capitalization on student loans?",
        body: [
          "**Capitalization** happens when unpaid accrued interest is added to the principal balance. After capitalization, future interest is charged on the larger balance, so the loan can grow faster.",
          "For example, if $10,000 of unsubsidized loan balance accrues interest at 5.5% for four years with no payments, the accrued interest is roughly **$2,200** before capitalization, using a simple approximation. If that interest is capitalized, the new principal becomes about **$12,200**, and later interest is calculated on $12,200 rather than the original $10,000.",
          "Capitalization can occur at points defined by the loan type and repayment status, such as after a grace period, deferment, or forbearance, or when leaving certain repayment arrangements. Rules have changed over time, so ask the servicer when capitalization will occur on your specific loans.",
          "Paying accruing interest before it capitalizes can reduce total cost, but only if doing so does not leave you without cash for essentials. Compare that benefit with building a small emergency fund and paying higher-interest debts.",
        ],
      },
      {
        heading: "How should you choose a student loan repayment plan?",
        body: [
          "List each loan separately with its balance, interest rate, loan type, servicer, and status. Federal loans and private loans should not be treated as identical: private lenders set their own repayment, deferment, and hardship options, and refinancing federal loans into a private loan can remove federal protections.",
          "- **Choose standard repayment** if the payment fits and minimizing interest is the priority.",
          "- **Consider income-driven repayment** if the standard payment is not sustainable or forgiveness is a realistic part of the plan.",
          "- **Consider extra principal payments** when you have stable cash flow and no more urgent high-interest debt.",
          "- **Contact the servicer early** if you may miss a payment; options are usually better before delinquency.",
          "Recheck the plan when income, family size, employment, or loan balances change. A plan that fits a first job may be unnecessarily expensive after several raises, while a standard payment that once fit may become difficult after a job loss.",
        ],
      },
      {
        heading: "Frequently asked questions",
        body: [
          "**Does a lower student loan payment always save money?** No. It improves monthly cash flow, but a longer repayment period usually increases total interest unless forgiveness applies.",
          "**Can I pay extra on student loans?** Generally yes, but tell the servicer how to apply the extra amount and confirm it goes to principal after any accrued interest and fees.",
          "**What happens if my income-driven payment is less than monthly interest?** The unpaid interest can cause the balance to grow, subject to the plan’s interest and capitalization rules.",
          "**Are private student loans eligible for federal income-driven repayment?** No. Income-driven repayment is a federal loan feature; private lenders may offer separate hardship options.",
        ],
      },
    ],
  },
{
  slug: "scientific-notation-explained",
  title: "Scientific Notation Explained: Convert, Multiply, Divide",
  description: "Learn scientific notation with worked examples: convert large and small numbers both ways, multiply, divide and add, and read E notation on a calculator.",
  date: "2026-12-30",
  publishDate: "2026-12-30",
  category: "Math",
  readMinutes: 6,
    image: "/images/blog/scientific-notation-explained.svg",
  related: [{ name: "Scientific Notation Calculator", path: "/math/scientific-notation-calculator" }],
  sections: [
    {
      heading: "What is scientific notation?",
      body: [
        "Scientific notation is a way of writing very large or very small numbers as a short decimal multiplied by a power of ten, such as 4.5 × 10⁶ instead of 4,500,000. The first part, called the coefficient, is always at least 1 and less than 10, and the exponent tells you how many places the decimal point moves.",
        "For example, the mass of the Earth is about 5.97 × 10²⁴ kilograms, and the speed of light is 299,792,458 meters per second, which is written as approximately 3.00 × 10⁸ m/s. Writing out all those zeros invites mistakes, so scientists compress them into the exponent. Our Scientific Notation Calculator converts any number into this format, and back into ordinary decimal form, instantly.",
      ],
    },
    {
      heading: "How do you convert a large number to scientific notation?",
      body: [
        "Move the decimal point left until only one non-zero digit sits in front of it, then count how many places you moved. That count becomes the positive exponent. Take 4,500,000: moving the decimal point six places left gives 4.5, so the number is **4.5 × 10⁶**. You can check it by reversing the process — 10⁶ is 1,000,000, and 4.5 × 1,000,000 = 4,500,000.",
        "The same method works for any large number:",
        "- 72,000 → move the decimal 4 places → **7.2 × 10⁴**",
        "- 915,000,000 → move the decimal 8 places → **9.15 × 10⁸**",
        "- 300 → move the decimal 2 places → **3 × 10²**",
        "A quick sanity check: the exponent should equal the number of digits after the first digit. In 4,500,000 there are six digits after the 4, so the exponent is 6. If your exponent does not match that count, you have moved the decimal point the wrong number of places.",
      ],
    },
    {
      heading: "How do you convert a small number to scientific notation?",
      body: [
        "For numbers smaller than 1, move the decimal point right until one non-zero digit is in front of it. The number of places moved becomes a **negative** exponent. For example, 0.000000032 becomes **3.2 × 10⁻⁸**, because the decimal point moves eight places to the right. The negative sign is essential: 10⁻⁸ means 0.00000001, one hundred-millionth, not one hundred million.",
        "More examples of small numbers:",
        "- 0.005 → move the decimal 3 places → **5 × 10⁻³**",
        "- 0.00042 → move the decimal 4 places → **4.2 × 10⁻⁴**",
        "- 0.7 → move the decimal 1 place → **7 × 10⁻¹**",
        "Small numbers in scientific notation appear constantly in chemistry and physics, where quantities like the mass of an electron or the wavelength of light are far below one. The negative exponent tells you immediately how tiny the number is: the more negative the exponent, the smaller the value.",
      ],
    },
    {
      heading: "How do you convert scientific notation back to a normal number?",
      body: [
        "Reverse the process: a positive exponent means move the decimal point right that many places, adding zeros as needed, while a negative exponent means move it left. So 9.15 × 10⁸ becomes 915,000,000, and 4.2 × 10⁻⁴ becomes 0.00042. If the coefficient runs out of digits while you are moving the point, pad with zeros — 3 × 10⁵ is 300,000, not 3,000.",
        "Here is a small reference table showing both directions:",
        "| Normal number | Scientific notation |",
        "|---|---|",
        "| 4,500,000 | 4.5 × 10⁶ |",
        "| 72,000 | 7.2 × 10⁴ |",
        "| 300 | 3 × 10² |",
        "| 0.005 | 5 × 10⁻³ |",
        "| 0.00042 | 4.2 × 10⁻⁴ |",
        "| 0.000000032 | 3.2 × 10⁻⁸ |",
        "Notice that every coefficient sits between 1 and 10. If you ever end up with a coefficient like 45 × 10⁵, it is not wrong in value, but it is not proper scientific notation — shift the decimal once more to get 4.5 × 10⁶.",
      ],
    },
    {
      heading: "How do you multiply and divide in scientific notation?",
      body: [
        "Multiplication is where scientific notation really earns its keep: multiply the coefficients, then add the exponents. For example, (3 × 10⁴) × (2 × 10⁵) = 6 × 10⁹, because 3 × 2 = 6 and 4 + 5 = 9. In ordinary numbers that is 30,000 × 200,000 = 6,000,000,000, and the scientific form gets you there without counting nine zeros.",
        "Division works the opposite way: divide the coefficients and subtract the exponents. So (8 × 10⁷) ÷ (2 × 10³) = 4 × 10⁴, because 8 ÷ 2 = 4 and 7 − 3 = 4. That equals 40,000, which matches 80,000,000 ÷ 2,000.",
        "One adjustment is sometimes needed. If multiplying gives a coefficient of 10 or more, such as (6 × 10³) × (5 × 10²) = 30 × 10⁵, rewrite it as 3 × 10⁶ by moving the decimal one place and raising the exponent by one. The same fix applies in reverse if a division leaves a coefficient below 1.",
      ],
    },
    {
      heading: "How do you add and subtract in scientific notation?",
      body: [
        "Addition and subtraction need one extra step: the exponents must match before you can combine the coefficients. To add 3.2 × 10⁵ and 4.5 × 10⁴, first rewrite the second number with the same exponent: 4.5 × 10⁴ = 0.45 × 10⁵. Now add the coefficients: 3.2 + 0.45 = 3.65, giving **3.65 × 10⁵**, which is 365,000. Checking in ordinary numbers: 320,000 + 45,000 = 365,000. Correct.",
        "The most common mistake is adding the exponents during addition, as you would in multiplication. Exponents only add when multiplying and subtract when dividing. For adding and subtracting, the exponent stays the same and only the coefficients change. If the exponents differ by a lot — say 10⁸ and 10² — the smaller number barely affects the sum, which is exactly why scientists use this format to judge which quantities matter.",
      ],
    },
    {
      heading: "What does E notation mean on a calculator?",
      body: [
        "Calculators and computers often display scientific notation with the letter E instead of × 10. The display 4.5E6 means 4.5 × 10⁶, and 3.2E-8 means 3.2 × 10⁻⁸. The number after the E is the exponent, including its sign. You will see this on scientific calculators, in spreadsheets, and in programming languages when a result is too large or too small to show in full.",
        "When typing a number in E notation, use the EXP or EE key rather than typing × 10 yourself. Entering 4.5 EXP 6 tells the calculator the whole value is one number, which keeps the order of operations correct in longer calculations. Our Scientific Notation Calculator accepts ordinary numbers and shows the result in standard scientific form, so you can compare it with whatever your calculator displays.",
      ],
    },
    {
      heading: "Frequently asked questions",
      body: [
        "**What is 0.000000032 in scientific notation?** It is 3.2 × 10⁻⁸. Move the decimal point eight places to the right so that 3.2 remains, and use a negative exponent because the original number is smaller than 1.",
        "**Why must the coefficient be between 1 and 10?** So that every number has exactly one correct form. Without that rule, 4,500,000 could be written as 45 × 10⁵, 450 × 10⁴, or 4.5 × 10⁶, and comparing sizes would be confusing. With the rule, you compare exponents first, then coefficients.",
        "**What is the difference between 10⁶ and 10⁻⁶?** 10⁶ is 1,000,000, a large number, while 10⁻⁶ is 0.000001, a tiny one. The sign of the exponent is the single most important detail to get right.",
        "**Where is scientific notation used in real life?** Astronomy distances, chemistry quantities, computer storage sizes, and national budgets all use it. Anywhere numbers have many zeros, scientific notation keeps them short, comparable, and harder to misread.",
      ],
    },
  ],
},
{
  slug: "midpoint-formula-explained",
  title: "Midpoint Formula Explained: How to Find the Midpoint",
  description: "Use the midpoint formula to find the point exactly halfway between two coordinates, with worked examples, negative values, fractions, and the 3D version.",
  date: "2026-12-30",
  publishDate: "2026-12-30",
  category: "Math",
  readMinutes: 6,
    image: "/images/blog/midpoint-formula-explained.svg",
  related: [{ name: "Midpoint Calculator", path: "/math/midpoint-calculator" }],
  sections: [
    {
      heading: "What is the midpoint formula?",
      body: [
        "The midpoint formula finds the point that lies exactly halfway between two points on a coordinate plane. For points (x₁, y₁) and (x₂, y₂), the midpoint is **((x₁ + x₂) ÷ 2, (y₁ + y₂) ÷ 2)** — in other words, average the x-coordinates and average the y-coordinates. That is the whole method: the midpoint is simply the average position of the two endpoints.",
        "For example, the midpoint of (2, 3) and (8, 7) is ((2 + 8) ÷ 2, (3 + 7) ÷ 2) = (5, 5). The point (5, 5) sits exactly halfway along the line segment joining the two points, the same distance from each end. Our Midpoint Calculator does this instantly for any pair of points, including negative and decimal coordinates.",
      ],
    },
    {
      heading: "How do you find the midpoint step by step?",
      body: [
        "The process is always the same three steps, whatever the numbers look like:",
        "- **Step 1:** Add the two x-coordinates together and divide by 2. This is the x-coordinate of the midpoint.",
        "- **Step 2:** Add the two y-coordinates together and divide by 2. This is the y-coordinate of the midpoint.",
        "- **Step 3:** Write the result as an ordered pair (x, y).",
        "Worked example: find the midpoint of (1, 2) and (4, 5). The x-coordinate is (1 + 4) ÷ 2 = 2.5, and the y-coordinate is (2 + 5) ÷ 2 = 3.5, so the midpoint is **(2.5, 3.5)**. Notice that midpoints do not have to be whole numbers — when the coordinates add up to an odd number, the midpoint lands on a half value, which is perfectly normal. You can also write it as a fraction, (5/2, 7/2), if your class prefers exact values.",
        "A useful check: the midpoint should lie between the two points in both directions. Here 2.5 is between 1 and 4, and 3.5 is between 2 and 5, so the answer is in the right region. If either coordinate falls outside the range of the endpoints, you have made an arithmetic slip.",
      ],
    },
    {
      heading: "How does the midpoint formula work with negative coordinates?",
      body: [
        "Negative coordinates follow exactly the same rule — just be careful with the signs when adding. Take the points (−4, −1) and (6, 5). The x-coordinate is (−4 + 6) ÷ 2 = 2 ÷ 2 = 1, and the y-coordinate is (−1 + 5) ÷ 2 = 4 ÷ 2 = 2, so the midpoint is **(1, 2)**. Even though one endpoint is in the third quadrant, the midpoint lands in the first quadrant because the segment crosses the axes.",
        "Another example with both points partly negative: the midpoint of (−6, 4) and (−2, −8) is ((−6 + −2) ÷ 2, (4 + −8) ÷ 2) = (−8 ÷ 2, −4 ÷ 2) = **(−4, −2)**. Adding two negatives gives a more negative number, and dividing by 2 keeps the sign. Writing the brackets out in full, as here, prevents the most common sign errors.",
        "Here is a summary of the examples so far:",
        "| Point A | Point B | Midpoint |",
        "|---|---|---|",
        "| (2, 3) | (8, 7) | (5, 5) |",
        "| (1, 2) | (4, 5) | (2.5, 3.5) |",
        "| (−4, −1) | (6, 5) | (1, 2) |",
        "| (−6, 4) | (−2, −8) | (−4, −2) |",
      ],
    },
    {
      heading: "What is the midpoint formula in 3D?",
      body: [
        "In three dimensions each point has a z-coordinate as well, and the formula simply averages all three coordinates: **((x₁ + x₂) ÷ 2, (y₁ + y₂) ÷ 2, (z₁ + z₂) ÷ 2)**. For example, the midpoint of (1, 2, 3) and (7, 4, 9) is ((1 + 7) ÷ 2, (2 + 4) ÷ 2, (3 + 9) ÷ 2) = **(4, 3, 6)**. The idea is identical to 2D — average each coordinate separately.",
        "The 3D version is used in computer graphics, game development, and engineering, anywhere a point halfway between two positions in space is needed. The pattern even extends to more dimensions in data science, where averaging coordinates is how the center of a cluster of points is found.",
      ],
    },
    {
      heading: "What is the difference between the midpoint and distance formulas?",
      body: [
        "These two formulas are often confused because they use the same two points, but they answer different questions. The **midpoint formula** gives a point — the location halfway between the endpoints. The **distance formula** gives a length — how far apart the endpoints are, calculated with the Pythagorean theorem: √((x₂ − x₁)² + (y₂ − y₁)²).",
        "Using our first example, (2, 3) and (8, 7): the midpoint is the point (5, 5), while the distance is √((8 − 2)² + (7 − 3)²) = √(36 + 16) = √52 ≈ 7.21 units. One answer is a location you could plot; the other is a measurement. A quick way to remember: midpoint adds and averages, distance subtracts and squares. If your answer is a single number, you used the distance formula; if it is an ordered pair, you used the midpoint formula.",
      ],
    },
    {
      heading: "Where is the midpoint used in real life?",
      body: [
        "Midpoints show up anywhere a fair halfway point is needed. On a map, the midpoint between two towns is a natural meeting place or delivery boundary. In construction and design, the midpoint of a wall or beam is where a support, window, or fixture is centered. In computer graphics, averaging points is how shapes are subdivided and smoothed, and in sports analytics the midpoint between two players describes the center of a defensive formation.",
        "The formula also works in reverse. If you know one endpoint and the midpoint, you can find the other endpoint by doubling the midpoint and subtracting the known point. For example, if the midpoint is (5, 5) and one endpoint is (2, 3), the other endpoint is (2 × 5 − 2, 2 × 5 − 3) = (8, 7). This reverse trick appears often in geometry problems about bisected segments and parallelograms, where the diagonals share the same midpoint.",
      ],
    },
    {
      heading: "Frequently asked questions",
      body: [
        "**What is the midpoint of (2, 3) and (8, 7)?** Average each coordinate: (2 + 8) ÷ 2 = 5 and (3 + 7) ÷ 2 = 5, so the midpoint is (5, 5).",
        "**Can a midpoint be a fraction or decimal?** Yes. Whenever the two coordinates add up to an odd number, the midpoint falls on a half value such as 2.5 or 5/2. That is a correct and complete answer.",
        "**Does the order of the points matter?** No. Addition gives the same result either way round, so swapping point A and point B produces the same midpoint.",
        "**How do I find an endpoint if I know the midpoint?** Double each midpoint coordinate and subtract the known endpoint. If the midpoint is (5, 5) and one endpoint is (2, 3), the other is (8, 7).",
      ],
    },
  ],
},
{
  slug: "how-to-count-business-days",
  title: "How to Count Business Days (Weekends & Holidays Excluded)",
  description: "Count business days correctly: what counts as a business day, inclusive vs exclusive counting, the 11 US federal holidays, and a worked example.",
  date: "2026-12-30",
  publishDate: "2026-12-30",
  category: "Datetime",
  readMinutes: 6,
    image: "/images/blog/how-to-count-business-days.svg",
  related: [{ name: "Business Days Calculator", path: "/datetime/business-days-calculator" }, { name: "Date Calculator", path: "/datetime/date-calculator" }],
  sections: [
    {
      heading: "What counts as a business day?",
      body: [
        "A business day is a day when businesses, banks, and government offices are normally open: Monday through Friday, excluding public holidays. Saturdays and Sundays are never business days, and a weekday that falls on a recognized holiday does not count either. Deadlines in contracts, shipping estimates, loan processing times, and payroll schedules are all commonly measured in business days, which is why a five-business-day wait can stretch across a full calendar week or more.",
        "The definition sounds simple, but two details cause most of the confusion: whether the start and end dates themselves are counted, and which holidays apply. Getting either one wrong shifts a deadline by a day or two. Our Business Days Calculator handles both automatically — enter a start and end date and it counts only the working days between them.",
      ],
    },
    {
      heading: "Do you count the start and end dates? Inclusive vs exclusive counting",
      body: [
        "This is the most common source of off-by-one errors. When someone says a package arrives in **5 business days**, the day you order usually does not count — counting starts on the next business day. So an order placed on a Monday with five-business-day delivery arrives the following Monday: Tuesday is day 1, Wednesday day 2, Thursday day 3, Friday day 4, and Monday day 5. The weekend in between is skipped entirely.",
        "When counting the business days **between** two dates, people often include both endpoints. From Monday, January 4, 2027 to Friday, January 15, 2027 there are 10 business days if you count both the first and last day: January 4, 5, 6, 7, 8, then 11, 12, 13, 14, 15. If a contract says something is due within 10 business days **of** January 4, the start date is normally excluded and the deadline lands on January 18 — but January 18, 2027 is Martin Luther King Jr. Day, a federal holiday, so the deadline moves to Tuesday, January 19.",
        "The safe habit is to ask which convention applies before relying on a date. For deliveries, assume counting starts the next business day. For legal and financial deadlines, the document usually states the rule, and many agreements add that if the final day falls on a weekend or holiday, the deadline rolls to the next business day.",
      ],
    },
    {
      heading: "Which holidays are excluded from business days?",
      body: [
        "In the United States, the standard reference is the list of **11 federal holidays** observed by the federal government and most banks:",
        "| Federal holiday | When it falls |",
        "|---|---|",
        "| New Year's Day | January 1 |",
        "| Martin Luther King Jr. Day | Third Monday in January |",
        "| Presidents' Day (Washington's Birthday) | Third Monday in February |",
        "| Memorial Day | Last Monday in May |",
        "| Juneteenth National Independence Day | June 19 |",
        "| Independence Day | July 4 |",
        "| Labor Day | First Monday in September |",
        "| Columbus Day | Second Monday in October |",
        "| Veterans Day | November 11 |",
        "| Thanksgiving Day | Fourth Thursday in November |",
        "| Christmas Day | December 25 |",
        "When a fixed-date holiday such as July 4 or December 25 falls on a weekend, it is usually **observed** on the nearest weekday — the Friday before if it falls on Saturday, or the Monday after if it falls on Sunday — and that observed day is the non-business day. Private companies do not all close for every federal holiday, and state holidays vary, so for a specific deadline always check which calendar the other party uses. Banks follow the federal list closely, which is why bank transfers pause on those days.",
      ],
    },
    {
      heading: "Worked example: counting business days across a month boundary",
      body: [
        "Suppose a document is signed on Monday, December 28, 2026, and a payment is due 5 business days later, not counting the signing day. Walk forward one day at a time: Tuesday, December 29 is day 1; Wednesday, December 30 is day 2; Thursday, December 31 is day 3; Friday, January 1, 2027 is New Year's Day, so it is skipped; Saturday and Sunday are skipped; Monday, January 4 is day 4; and Tuesday, January 5 is day 5. The payment is due on **Tuesday, January 5, 2027** — eight calendar days after signing, even though only five business days passed.",
        "Notice how the holiday and the weekend stack together around New Year to stretch the wait. The same thing happens around Christmas and Thanksgiving, when several non-business days cluster. If instead you counted both endpoints inclusively, December 28 through January 5 contains 6 business days: December 28, 29, 30, 31, January 4, and January 5. Same dates, different answer — which is why stating the convention matters.",
        "For longer spans, counting by hand gets tedious and error-prone. A reliable shortcut for a quick estimate is that every full week contributes 5 business days, then adjust for the leftover days and subtract any holidays in the range. For exact deadlines, use the Business Days Calculator, and use the Date Calculator when you need plain calendar-day differences instead.",
      ],
    },
    {
      heading: "Where business-day counting matters most",
      body: [
        "Shipping and delivery estimates are the everyday case: a two-business-day delivery ordered on Friday typically arrives on Tuesday, not Sunday, because the weekend does not count and Monday is day 1. Returns windows, warranty claims, and refund processing times are also usually quoted in business days, so a refund promised in 7 business days can legitimately take ten calendar days.",
        "In finance and law the stakes are higher. Mortgage closings, check-clearing times, loan rescission periods, court filing deadlines, and payroll cut-offs all run on business days, and missing one can mean fees or a lost right. Employers also use business days for vacation accrual and notice periods. In every case the method is the same: skip Saturdays, Sundays, and the holidays on the relevant calendar, and be explicit about whether the first and last days count.",
      ],
    },
    {
      heading: "Frequently asked questions",
      body: [
        "**Is Saturday a business day?** No. Business days are Monday to Friday excluding holidays. Some retailers deliver on Saturdays, but that does not make Saturday a business day for banking, legal, or contractual deadlines.",
        "**How many business days are in a year?** A typical year has about 260 weekdays, minus the 11 federal holidays, leaving roughly 249 business days. The exact number varies slightly depending on how weekends and observed holidays fall.",
        "**If a deadline falls on a holiday, what happens?** In most contracts it rolls forward to the next business day. For example, a deadline landing on Friday, January 1, 2027 would move to Monday, January 4. Always check the wording of your agreement, as a few specify rolling backward instead.",
        "**What is the fastest way to count business days between two dates?** Use a business days calculator and choose whether to include the end date. Counting by hand works for short spans, but holidays and observed dates are easy to miss over longer periods.",
      ],
    },
  ],
},
{
  slug: "pounds-to-kilograms-conversion-chart",
  title: "Pounds to Kilograms Conversion Chart (lbs to kg)",
  description: "Convert pounds to kilograms with the exact factor 1 lb = 0.45359237 kg, a quick divide-by-2.2 method, and a full lbs to kg chart up to 300 lb.",
  date: "2026-12-30",
  publishDate: "2026-12-30",
  category: "Conversions",
  readMinutes: 5,
    image: "/images/blog/pounds-to-kilograms-conversion-chart.svg",
  related: [{ name: "Weight Converter", path: "/conversions/weight-converter" }],
  sections: [
    {
      heading: "How do you convert pounds to kilograms?",
      body: [
        "To convert pounds to kilograms, multiply the number of pounds by **0.45359237**. That figure is exact: since 1959 the international pound has been defined as precisely 0.45359237 kilograms, so the conversion involves no approximation. For example, 150 lb × 0.45359237 = 68.04 kg, so a person who weighs 150 pounds weighs about 68 kilograms.",
        "For everyday use you rarely need all eight decimal places. Multiplying by 0.454 gives an answer accurate to within a few hundredths of a kilogram for body-weight-sized numbers, and our Weight Converter applies the exact factor instantly for any value, in either direction.",
      ],
    },
    {
      heading: "What is the quick mental method for lbs to kg?",
      body: [
        "The fastest mental shortcut is to **divide by 2.2**, because one kilogram is about 2.2 pounds. For 150 lb, that gives 150 ÷ 2.2 ≈ 68.18 kg, compared with the exact 68.04 kg — a difference of only 0.14 kg, or about 5 ounces. For luggage, body weight, and cooking, that accuracy is more than enough.",
        "An even rougher method is to halve the pounds and subtract a tenth of the result. Half of 150 is 75, a tenth of 75 is 7.5, and 75 − 7.5 = 67.5 kg. That lands within about half a kilogram of the true value and needs no division at all. Use the divide-by-2.2 method when you want a closer answer, and the exact factor when precision matters, such as for medication dosing or shipping charges billed by weight.",
      ],
    },
    {
      heading: "Pounds to kilograms conversion chart",
      body: [
        "The chart below covers common body weights and package weights, calculated with the exact factor and rounded to two decimal places:",
        "| Pounds (lb) | Kilograms (kg) | Pounds (lb) | Kilograms (kg) |",
        "|---|---|---|---|",
        "| 1 | 0.45 | 125 | 56.70 |",
        "| 5 | 2.27 | 150 | 68.04 |",
        "| 10 | 4.54 | 175 | 79.38 |",
        "| 50 | 22.68 | 200 | 90.72 |",
        "| 75 | 34.02 | 225 | 102.06 |",
        "| 100 | 45.36 | 250 | 113.40 |",
        "| 275 | 124.74 | 300 | 136.08 |",
        "A few anchor points are worth memorizing: 100 lb is about 45.4 kg, 150 lb is about 68 kg, and 200 lb is about 90.7 kg. With those three reference points you can estimate any nearby weight in your head. For example, 160 lb is 10 lb more than 150 lb, and 10 lb is 4.54 kg, so 160 lb ≈ 68.04 + 4.54 = 72.58 kg.",
      ],
    },
    {
      heading: "How do you convert kilograms back to pounds?",
      body: [
        "Reverse the operation: divide the kilograms by 0.45359237, or equivalently multiply by about **2.20462**. For example, 70 kg × 2.20462 ≈ 154.3 lb. The mental shortcut is to multiply by 2.2, which gives 70 × 2.2 = 154 lb — close enough for most purposes.",
        "Here are common kilogram values converted to pounds, rounded to one decimal place:",
        "| Kilograms (kg) | Pounds (lb) |",
        "|---|---|",
        "| 50 | 110.2 |",
        "| 60 | 132.3 |",
        "| 70 | 154.3 |",
        "| 80 | 176.4 |",
        "| 90 | 198.4 |",
        "| 100 | 220.5 |",
        "Notice that the numbers grow faster in pounds because a pound is the smaller unit. That is also a handy error check: converting pounds to kilograms should always give a smaller number, and converting kilograms to pounds should always give a larger one. If your result goes the wrong way, you have multiplied when you should have divided.",
      ],
    },
    {
      heading: "Pounds, kilograms, and body weight",
      body: [
        "Body weight is where most people meet this conversion. The United States records weight in pounds, while most of the rest of the world, plus medicine and science everywhere, uses kilograms. A doctor's chart, a gym machine imported from Europe, or a BMI calculation may all ask for kilograms even if your bathroom scale shows pounds. Converting first and then calculating avoids the common error of feeding pounds into a formula that expects kilograms, which would badly distort the result.",
        "The same applies to luggage limits, which airlines often state in kilograms — a 23 kg checked-bag limit is about 50.7 lb — and to recipes and shipping, where small differences add up. When a limit is strict, convert with the exact factor and round in the safe direction: round your bag's weight up, not down, so you are not caught out at the counter. Our Weight Converter handles pounds, kilograms, ounces, grams, and stones if you need any of those as well.",
      ],
    },
    {
      heading: "Frequently asked questions",
      body: [
        "**How many kilograms is 150 pounds?** 150 × 0.45359237 = 68.04 kg, so about 68 kilograms. Dividing by 2.2 gives 68.18 kg, close enough for everyday use.",
        "**What is 1 pound in kilograms exactly?** One international pound is exactly 0.45359237 kg by definition. Every conversion in this chart is built on that exact value.",
        "**How many pounds is 70 kg?** 70 ÷ 0.45359237 ≈ 154.3 lb. Multiplying by 2.2 gives 154 lb, a good mental estimate.",
        "**Why does the US still use pounds?** The United States kept the imperial system for everyday measurements while science and medicine adopted metric units. That is why conversions like lbs to kg remain a daily necessity for travel, health, and shipping.",
      ],
    },
  ],
},
{
    slug: "car-loan-payment-explained",
    title: "Car Loan Payment Explained: APR, Term and Down Payment",
    description:
      "How a car payment is calculated from price, down payment, APR and term, with a worked 48 vs 72 month example and the true cost of longer loans.",
    date: "2026-12-30",
    publishDate: "2026-12-30",
    category: "Finance",
    readMinutes: 5,
    image: "/images/blog/car-loan-payment-explained.svg",
    related: [{ name: "Auto Loan Calculator", path: "/finance/auto-loan-calculator" }],
    sections: [
      {
        heading: "How is a car loan payment calculated?",
        body: [
          "A car loan payment is worked out from three numbers: the **amount you borrow** (the principal), the **APR** (annual percentage rate), and the **term** (how many monthly payments you make). The lender spreads the principal plus interest evenly across the term, so every monthly payment is the same size, even though the share going to interest shrinks over time.",
          "That is exactly what a car payment calculator does in the background. If you understand the three inputs, you can tell whether a dealer's quote is fair, and you can see which lever — a bigger down payment, a lower rate, or a shorter term — actually saves you money instead of just shrinking the monthly number.",
        ],
      },
      {
        heading: "What goes into the amount you borrow?",
        body: [
          "The principal is rarely just the sticker price. It is built up like this:",
          "- **Vehicle price** — the negotiated price of the car, not necessarily the asking price.",
          "- **Sales tax** — charged on the price in most states, and often added to the loan.",
          "- **Fees** — title, registration, documentation and similar charges.",
          "- **Minus your down payment** — cash you pay up front reduces the principal dollar for dollar.",
          "- **Minus your trade-in** — the value of your old car works like extra down payment. If you still owe more on the trade-in than it is worth, that negative equity is usually added to the new loan instead.",
          "This is why two buyers can purchase the same car and end up with very different payments. Rolling tax, fees and negative equity into the loan raises the principal, and every extra dollar borrowed also earns interest for the lender.",
        ],
      },
      {
        heading: "What does APR mean on a car loan?",
        body: [
          "APR is the yearly cost of borrowing, expressed as a percentage of the amount owed. On a car loan the APR and the interest rate are usually very close, because there are rarely large upfront finance charges of the kind mortgages have. A lower APR means less of each payment is consumed by interest.",
          "Your APR depends mainly on your credit history, the age of the car, and the length of the term. Longer terms often carry slightly higher rates, which is another reason a stretched-out loan costs more than the payment suggests. When you use an auto loan payment calculator, try your realistic APR rather than an advertised best-case rate, so the estimate matches what you will actually be offered.",
        ],
      },
      {
        heading: "Worked example: 48 months vs 72 months",
        body: [
          "Suppose you buy a car for $30,000 and put $5,000 down, so you borrow **$25,000**. Assume an APR of **7%** purely as an example. Here is what the term does to the payment and the total cost:",
          "| Term | Monthly payment | Total paid | Total interest |",
          "|---|---|---|---|",
          "| 48 months | $598.66 | $28,735 | $3,735 |",
          "| 72 months | $426.23 | $30,688 | $5,688 |",
          "Stretching the loan from four years to six cuts the payment by about $172 a month, which feels like a big saving. But you pay for two extra years, and the total interest rises by about **$1,953**. The car itself is identical — the extra money buys nothing except time.",
          "Longer terms also keep you owing more than the car is worth for longer, because cars lose value fastest in their first years. If you need to sell or the car is written off while you are underwater, you must cover the gap yourself unless you bought gap insurance.",
        ],
      },
      {
        heading: "How much down payment should you put on a car?",
        body: [
          "A common guideline is the **20/4/10 rule**: put at least 20% down, finance for no more than four years, and keep total car costs — payment, insurance and running costs — under 10% of your gross monthly income. It is a guideline, not a law, and many buyers cannot meet all three parts, but it shows the shape of a loan that stays comfortable.",
          "The down payment is powerful because it reduces both the payment and the interest. Borrowing $25,000 instead of $30,000 at 7% over 60 months drops the payment from about $594 to about $495 and saves roughly $940 in interest. A trade-in counts toward the down payment, so the 20% target is cash plus trade-in value combined.",
          "- A bigger down payment lowers the monthly payment without extending the term.",
          "- It reduces the chance of owing more than the car is worth.",
          "- Lenders may offer a better APR when you borrow a smaller share of the car's value.",
          "- Keep some cash back for insurance, tax and repairs rather than emptying savings into the deposit.",
        ],
      },
      {
        heading: "How can you lower your car payment the smart way?",
        body: [
          "There are only three levers, and they are not equal. Increasing the down payment and qualifying for a lower APR both reduce the total cost of the car. Extending the term reduces the monthly payment while increasing the total cost. Dealers naturally emphasise the monthly figure, so always ask for the total amount payable over the full term before agreeing.",
          "Before visiting a dealer, run your numbers through our Auto Loan Calculator with a few combinations of down payment, APR and term. Knowing your target payment and total cost in advance makes it much harder to be sold a longer loan than you intended.",
        ],
      },
      {
        heading: "Frequently asked questions",
        body: [
          "**What credit score do I need for a good car loan APR?** There is no single cut-off, but borrowers with strong credit histories generally qualify for the lowest advertised rates, while weaker credit means a higher APR or a larger required down payment. Getting pre-approved by your own bank or credit union before shopping gives you a rate to compare against the dealer's offer.",
          "**Is a 72-month car loan a bad idea?** Not automatically, but it costs more interest and keeps you in negative equity longer. It can make sense if the rate is low and you genuinely keep cars for many years, as long as you understand the extra total cost shown in the example above.",
          "**Does a trade-in count as a down payment?** Yes. The trade-in's value, minus anything you still owe on it, reduces the amount you borrow in exactly the same way as cash down.",
          "**Should sales tax be included in the loan?** It often is, but paying tax and fees in cash keeps the principal smaller and saves interest. If you roll them in, remember the amount borrowed is higher than the car's price.",
        ],
      },
    ],
  },
{
    slug: "population-vs-sample-standard-deviation",
    title: "Population vs Sample Standard Deviation: Which to Use?",
    description:
      "Population standard deviation divides by N, sample divides by N-1. Learn why, when to use each, and see both calculated on the same dataset.",
    date: "2026-12-30",
    publishDate: "2026-12-30",
    category: "Math",
    readMinutes: 5,
    image: "/images/blog/population-vs-sample-standard-deviation.svg",
    related: [{ name: "Standard Deviation Calculator", path: "/math/standard-deviation-calculator" }],
    sections: [
      {
        heading: "What is the difference between population and sample standard deviation?",
        body: [
          "Population standard deviation is used when your data includes **every member** of the group you care about, and it divides by **N**, the number of values. Sample standard deviation is used when your data is only a **subset** of a larger group, and it divides by **N − 1** instead. That one small change makes the sample version slightly larger, which corrects for the fact that a sample usually looks less spread out than the full population it came from.",
          "Choosing the wrong one is one of the most common mistakes people make with a standard deviation calculator. The good news is that the decision is simple once you ask one question: do I have all the data, or only part of it?",
        ],
      },
      {
        heading: "When should you divide by N?",
        body: [
          "Divide by N when the dataset **is** the whole population — there is nothing beyond it that you are trying to estimate. In that case the spread you calculate is the exact spread, with no guessing involved.",
          "- The heights of every student in one specific class, if that class is all you care about.",
          "- Every monthly sales figure for a shop during a finished year.",
          "- All the scores in a completed game or exam cohort.",
          "- Every measurement from a machine during one fully recorded production run.",
          "The population formula is often written with the Greek letter sigma (σ). You find the mean, subtract it from each value, square those differences, average the squares by dividing by N, then take the square root.",
        ],
      },
      {
        heading: "When should you divide by N − 1?",
        body: [
          "Divide by N − 1 when your data is a **sample** and your real goal is to estimate the spread of the larger population it was drawn from. This is the usual situation in surveys, experiments and quality control, where measuring everything is impossible or too expensive.",
          "- Thirty voters surveyed to estimate opinion across a whole city.",
          "- A handful of parts measured to judge an entire production line.",
          "- Heights of 50 students used to estimate spread across a whole school.",
          "- Daily temperatures from one month used to describe a climate.",
          "The sample formula is usually written with the letter s. Everything else is identical — only the divisor changes from N to N − 1.",
        ],
      },
      {
        heading: "Why N − 1? Bessel's correction explained",
        body: [
          "Dividing by N − 1 is called **Bessel's correction**, and the reason is subtle but intuitive. When you calculate deviations, you measure them from the **sample mean**, not the true population mean. The sample mean is, by construction, the point closest to your sample values, so distances from it are systematically a little smaller than distances from the true mean would be.",
          "That means dividing by N would underestimate the population spread on average. Dividing by the smaller number N − 1 inflates the result just enough to remove that bias. The correction matters most for small samples: with 5 values it changes the divisor by 25%, while with 500 values the difference between dividing by 500 and 499 is negligible.",
        ],
      },
      {
        heading: "Worked example: the same data calculated both ways",
        body: [
          "Take the dataset **2, 4, 4, 4, 5, 5, 7, 9**. The mean is 40 ÷ 8 = **5**. The squared deviations from the mean are 9, 1, 1, 1, 0, 0, 4 and 16, which add up to **32**.",
          "| Method | Divisor | Variance | Standard deviation |",
          "|---|---|---|---|",
          "| Population | 8 | 32 ÷ 8 = 4.00 | √4.00 = 2.00 |",
          "| Sample | 7 | 32 ÷ 7 ≈ 4.57 | √4.57 ≈ 2.14 |",
          "Same numbers, two answers: **2.00** if these eight values are the entire population, about **2.14** if they are a sample from something bigger. Neither is wrong — they answer different questions. Our Standard Deviation Calculator lets you pick which one you need, so check that setting before copying a result into coursework or a report.",
        ],
      },
      {
        heading: "Variance vs standard deviation: what is the difference?",
        body: [
          "Variance is the average of the squared deviations — the number before you take the square root. Standard deviation is the square root of the variance. The squaring step is needed so that positive and negative deviations do not cancel each other out, but it leaves variance in squared units, which are hard to interpret.",
          "Taking the square root brings the answer back into the original units. If your data are heights in centimetres, the standard deviation is also in centimetres and can be read as a typical distance from the mean, while the variance is in square centimetres. That is why standard deviation is reported far more often, even though variance is the quantity the formulas naturally produce.",
        ],
      },
      {
        heading: "How to choose the right one every time",
        body: [
          "Ask whether you will ever care about values outside your dataset. If the dataset is complete and final, use the population version. If it is a sample standing in for something larger — which is true in most research, business forecasting and science — use the sample version with N − 1.",
          "- **Complete group, exact answer wanted:** divide by N.",
          "- **Subset, estimating a bigger group:** divide by N − 1.",
          "- **Spreadsheet functions:** STDEV.P is population, STDEV.S is sample.",
          "- **Very large datasets:** the two answers are almost identical, so the choice barely matters.",
        ],
      },
      {
        heading: "Frequently asked questions",
        body: [
          "**Which standard deviation does Excel use by default?** Older STDEV functions calculate the sample version. Modern Excel separates them clearly: STDEV.S for sample and STDEV.P for population, so pick based on whether your data is complete.",
          "**Can sample standard deviation be smaller than population?** For the same dataset, no. Dividing by N − 1 instead of N always gives a variance and standard deviation that are the same or larger.",
          "**What if my sample has only one value?** Sample standard deviation is undefined, because dividing by N − 1 means dividing by zero. One observation tells you nothing about spread, which is exactly what the maths is saying.",
          "**Does the choice affect the mean?** No. The mean is calculated the same way in both cases; only the divisor in the variance step changes.",
        ],
      },
    ],
  },
{
    slug: "cooking-time-per-pound-roasting-chart",
    title: "Cooking Time per Pound: Roasting Chart for Meat & Poultry",
    description:
      "Minutes-per-pound roasting chart for beef, pork, chicken and turkey, safe internal temperatures, resting times and a worked example.",
    date: "2026-12-30",
    publishDate: "2026-12-30",
    category: "Lifestyle",
    readMinutes: 5,
    image: "/images/blog/cooking-time-per-pound-roasting-chart.svg",
    related: [{ name: "Cooking Time Calculator", path: "/other/cooking-time-calculator" }],
    sections: [
      {
        heading: "How do you calculate cooking time per pound?",
        body: [
          "Multiply the weight of the meat in pounds by the recommended minutes per pound for that cut and oven temperature. For example, a 4.5 lb chicken at 20 minutes per pound needs about **90 minutes** in the oven. The result is a planning estimate — the meat is done when a food thermometer shows it has reached a safe internal temperature, not when the timer rings.",
          "That is the same method our Cooking Time Calculator uses. The chart below gives the per-pound times for the most common roasts, plus the internal temperatures that actually decide doneness.",
        ],
      },
      {
        heading: "Roasting chart: minutes per pound and safe temperatures",
        body: [
          "Use these times as a guide for planning when to start cooking, and always confirm with a thermometer in the thickest part of the meat, away from bone:",
          "| Meat | Oven temp | Minutes per pound | Safe internal temp |",
          "|---|---|---|---|",
          "| Beef roast (rib or loin) | 325°F | 15–20 | 145°F, then rest |",
          "| Pork loin roast | 350°F | 20–25 | 145°F, then rest |",
          "| Whole chicken | 375°F | 20–25 | 165°F |",
          "| Whole turkey (unstuffed) | 325°F | 13–15 | 165°F |",
          "The internal temperatures are the USDA-safe minimums: **165°F for all poultry**, **145°F with a rest for beef and pork roasts**, and 160°F for ground meats such as burgers and meatloaf. Colour is not a reliable guide — poultry can look done before it is safe, and beef can stay pink after it is safe — so a thermometer is the only certain test.",
        ],
      },
      {
        heading: "Worked example: roasting a 5 lb pork loin",
        body: [
          "A pork loin roast cooks at roughly 20–25 minutes per pound at 350°F. Using the middle of the range, 22 minutes per pound: 5 × 22 = **110 minutes**, or about **1 hour 50 minutes**. Plan to start checking the temperature around 1 hour 30 minutes, because ovens and roasts vary.",
          "When the centre reaches 145°F, take it out and let it rest for at least 3 minutes — 10 to 15 minutes is better for slicing. During the rest the temperature holds or rises slightly, and the juices redistribute instead of running out onto the board, so the meat stays moist.",
        ],
      },
      {
        heading: "Why does weight alone not decide cooking time?",
        body: [
          "Minutes per pound is a useful rule of thumb, but several things move the real time up or down:",
          "- **Thickness matters more than weight.** A flat 4 lb roast cooks faster than a compact, tall 4 lb roast, because heat has less distance to travel to the centre.",
          "- **Starting temperature.** Meat straight from the fridge takes longer than meat that has stood at room temperature for 30 minutes.",
          "- **Oven accuracy.** Many home ovens run 10–25°F hotter or cooler than the dial says, which shifts times noticeably on a long roast.",
          "- **Bone and fat.** Bone-in cuts cook a little slower near the bone; a thick fat cap insulates the meat beneath it.",
          "- **Opening the door.** Every peek drops the oven temperature and adds minutes, especially early in cooking.",
          "This is why per-pound charts give ranges rather than exact times. Use the estimate to plan your schedule, start checking early, and let the thermometer make the final call.",
        ],
      },
      {
        heading: "How long should meat rest after roasting?",
        body: [
          "Resting is part of cooking, not an optional extra. For beef and pork roasts, the USDA minimum rest at 145°F is **3 minutes**, and 10 to 20 minutes suits a large roast. A whole chicken benefits from 10 to 15 minutes, and a turkey from 20 to 30 minutes, tented loosely with foil to keep warm.",
          "While meat rests, the temperature in the centre often climbs a few degrees — called carryover cooking — so you can remove a roast slightly before its target if you know your oven well. More importantly, juices that were driven toward the centre during roasting spread back through the meat. Slice too early and those juices end up on the board instead of in each bite.",
        ],
      },
      {
        heading: "Tips for timing a roast dinner",
        body: [
          "Work backwards from the time you want to eat. Add the estimated cooking time, the resting time, and a 15-minute buffer for surprises, then count back to find when the meat must go in. Side dishes that need the oven can usually share it during the rest, when the temperature is free.",
          "- Weigh the meat after trimming, since that is the weight that actually cooks.",
          "- Use the middle of the per-pound range for planning, and check temperature before the earliest finish time.",
          "- Keep a thermometer in the thickest part, not touching bone or the pan.",
          "- If the outside browns too fast, tent loosely with foil and keep cooking to temperature.",
          "For a quick estimate for any weight, our Cooking Time Calculator applies the per-pound method for you — then let your thermometer confirm the result.",
        ],
      },
      {
        heading: "Frequently asked questions",
        body: [
          "**How long does a 12 lb turkey take to roast?** At 13–15 minutes per pound at 325°F, an unstuffed 12 lb turkey needs roughly 2 hours 36 minutes to 3 hours, plus 20 to 30 minutes resting. Check that the thickest part of the thigh and breast reach 165°F.",
          "**Is it safe if chicken is still slightly pink?** Colour does not decide safety. If every part of the chicken has reached 165°F on a thermometer, it is safe even with a hint of pink near the bone; if it has not reached 165°F, keep cooking regardless of colour.",
          "**Can I cook a roast from frozen?** It is safer and more even to thaw first. Cooking from frozen takes roughly half as long again and risks the outside overcooking before the centre is safe, especially with poultry.",
          "**Why did my roast take longer than the chart said?** The usual causes are a cold start from the fridge, an oven running cooler than its setting, a thick compact shape, or frequent door opening. The chart is an estimate; the thermometer reading is the answer.",
        ],
      },
    ],
  },
{
    slug: "how-to-calculate-mpg-gas-mileage",
    title: "How to Calculate MPG: Gas Mileage Formula and Examples",
    description:
      "The MPG formula, the fill-up method step by step, a worked example, cost per mile, and why real gas mileage differs from EPA ratings.",
    date: "2026-12-30",
    publishDate: "2026-12-30",
    category: "Lifestyle",
    readMinutes: 5,
    image: "/images/blog/how-to-calculate-mpg-gas-mileage.svg",
    related: [{ name: "Gas Mileage Calculator", path: "/lifestyle/gas-mileage-calculator" }],
    sections: [
      {
        heading: "How do you calculate MPG?",
        body: [
          "Miles per gallon (MPG) is simply the **miles you drove divided by the gallons of fuel you used**. Drive 342 miles on 11.4 gallons and your gas mileage is 342 ÷ 11.4 = **30 MPG**. The only tricky part is measuring the fuel used accurately, which is what the fill-up method below does.",
          "Knowing your real MPG matters because it decides what every trip actually costs. Our Gas Mileage Calculator does the division for you, but you still need honest inputs — and the dashboard display in many cars is optimistic, so measuring it yourself is worthwhile.",
        ],
      },
      {
        heading: "The fill-up method, step by step",
        body: [
          "This is the reliable way to measure gas mileage without any special equipment:",
          "- **Fill the tank completely** and note the odometer reading, or reset the trip meter to zero.",
          "- **Drive as you normally would** until the tank is at least a quarter empty — the more miles, the more accurate the result.",
          "- **Fill the tank completely again**, ideally at the same pump, and note exactly how many gallons went in.",
          "- **Note the new odometer reading** and subtract the first one to get the miles driven.",
          "- **Divide miles by gallons.** That is your MPG for that tank.",
          "The gallons you put in at the second fill equal the gallons you burned since the first fill, because the tank started and ended full. Repeat over three or four tanks and average the results to smooth out differences in driving, weather and pump shut-off points.",
        ],
      },
      {
        heading: "Worked example: MPG and cost per mile",
        body: [
          "Suppose your trip meter shows **342 miles** and the pump says you added **11.4 gallons**. Your mileage is 342 ÷ 11.4 = **30 MPG**. If fuel costs $3.60 a gallon, your cost per mile is $3.60 ÷ 30 = **$0.12**, or 12 cents a mile for fuel alone.",
          "That figure makes trip planning easy. A 450-mile drive at 30 MPG needs 450 ÷ 30 = **15 gallons**, costing 15 × $3.60 = **$54** in fuel. Comparing two cars the same way — cost per mile rather than MPG alone — shows the real saving, because the jump from 20 to 25 MPG saves more fuel than the jump from 40 to 45 MPG over the same distance.",
        ],
      },
      {
        heading: "Why is my real MPG lower than the EPA rating?",
        body: [
          "The fuel economy figures on a new car's window sticker come from standardised laboratory tests. They are useful for comparing cars with each other, but your everyday driving is not a laboratory. Common reasons real mileage falls short include:",
          "- **Speed.** Air resistance rises sharply at highway speeds, so cruising faster than the test cycle burns noticeably more fuel.",
          "- **Short trips.** A cold engine uses extra fuel, so lots of short journeys drag the average down.",
          "- **Air conditioning and heating** draw power that ultimately comes from fuel.",
          "- **Load and roof racks** add weight and drag; a roof box at highway speed is especially costly.",
          "- **Tire pressure.** Under-inflated tires increase rolling resistance. Checking pressure monthly is the cheapest MPG improvement there is.",
          "- **Driving style.** Hard acceleration and late braking waste fuel that gentle, anticipatory driving keeps.",
          "None of this means the rating is dishonest — it means the rating describes a test, not your commute. Your own fill-up measurements describe your car as you actually use it.",
        ],
      },
      {
        heading: "How do you convert MPG to litres per 100 km?",
        body: [
          "Most of the world measures fuel consumption in litres per 100 kilometres (L/100km), where lower is better — the opposite direction from MPG. To convert US MPG to L/100km, divide **235.215** by the MPG figure. A car doing 30 MPG uses 235.215 ÷ 30 ≈ **7.8 L/100km**.",
          "Be careful with UK figures: a British gallon is larger than a US gallon, so UK MPG numbers look better for the same car. When comparing cars or reading reviews from another country, check which gallon and which unit is being used before drawing conclusions.",
        ],
      },
      {
        heading: "How can you improve your gas mileage?",
        body: [
          "The biggest wins are free. Keep tires at the pressure on the driver's door sticker, remove roof racks and heavy clutter when you do not need them, combine short trips so the engine stays warm, and drive smoothly — accelerating gently and lifting off early instead of braking late. On the highway, easing off by even a few miles per hour can recover a noticeable share of the fuel that speed was costing.",
          "Track your MPG each tank, even roughly. A sudden drop with no change in driving can be an early warning of a mechanical problem such as a dragging brake, a clogged air filter or a failing sensor, and catching it early is cheaper than the fuel it wastes. Our Gas Mileage Calculator makes the per-tank maths a ten-second job.",
        ],
      },
      {
        heading: "Frequently asked questions",
        body: [
          "**Is the MPG display in my car accurate?** It is an estimate from the car's computer and often reads a few percent optimistic. The fill-up method over several tanks is the trustworthy measure.",
          "**What is a good MPG?** It depends on the vehicle type — small cars commonly achieve well above 30 MPG, while large trucks and SUVs often sit in the teens or low twenties. Compare against similar vehicles rather than a single universal number.",
          "**Does premium fuel improve MPG?** Only if your engine is designed for it. In a car built for regular fuel, premium generally gives no mileage benefit; follow the fuel grade in the owner's manual.",
          "**Why does MPG drop in winter?** Cold engines take longer to warm up, winter fuel blends contain slightly less energy, and heating, lights and defrosters add load. A seasonal dip is normal.",
        ],
      },
    ],
  },
  {
    slug: "roman-numerals-chart-conversion-guide",
    title: "Roman Numerals Chart & Conversion Guide (1 to 1000)",
    description:
      "Roman numerals chart from 1 to 1000: the seven symbols, subtraction rules, and worked examples for converting numbers and back.",
    date: "2026-10-17",
    publishDate: "2026-10-17",
    category: "Math",
    readMinutes: 8,
    image: "/images/blog/roman-numerals-chart-conversion-guide.svg",
    related: [{ name: "Roman Numeral Converter", path: "/lifestyle/roman-numeral-converter" }],
    sections: [
      {
        heading: "What are roman numerals?",
        body: [
          "Roman numerals are a number system that originated in ancient Rome and is still used today on clock faces, book chapters, movie sequel titles, and Super Bowl numbers. Instead of the digits 0–9, it uses **seven letters**: I, V, X, L, C, D, and M. Because there is no symbol for zero, every value is built by combining letters.",
          "Once you learn the seven symbols and three simple rules, you can read any roman numeral you encounter — and write any number in roman form without a chart.",
        ],
      },
      {
        heading: "The seven symbols and their values",
        body: [
          "The entire system is built from these seven letters:",
          "| Symbol | Value | Symbol | Value |",
          "|---|---|---|---|",
          "| I | 1 | V | 5 |",
          "| X | 10 | L | 50 |",
          "| C | 100 | D | 500 |",
          "| M | 1,000 | | |",
          "Notice the pattern: the symbols alternate between 1-based and 5-based values (1, 5, 10, 50, 100, 500, 1000), each ten times the one two rows earlier. This pattern is what makes the system work.",
        ],
      },
      {
        heading: "The three rules of roman numerals",
        body: [
          "**Rule 1 — Addition:** When a symbol of smaller (or equal) value follows a larger one, add the values. VI = 5 + 1 = **6**. LXX = 50 + 10 + 10 = **70**.",
          "**Rule 2 — Subtraction:** When a smaller symbol comes *before* a larger one, subtract it. IV = 5 − 1 = **4**. IX = 10 − 1 = **9**. XL = 50 − 10 = **40**. This shortcut is only allowed for specific pairs: I before V or X, X before L or C, and C before D or M.",
          "**Rule 3 — Repetition:** A symbol can repeat at most three times. III = 3, but 4 is written IV, never IIII. XXX = 30, but 40 is XL. Repeating a symbol multiplies its value, so XXX = 3 × 10 = 30.",
        ],
      },
      {
        heading: "How to convert numbers to roman numerals (worked examples)",
        body: [
          "**Example 1: 27 → XXVII.** Break 27 into 20 + 7. Twenty is XX (10 + 10), seven is VII (5 + 1 + 1). Together: **XXVII**.",
          "**Example 2: 94 → XCIV.** Break 94 into 90 + 4. Ninety uses subtraction: 100 − 10 = XC. Four is IV (5 − 1). Together: **XCIV**.",
          "**Example 3: 2026 → MMXXVI.** Two thousand is MM (1,000 + 1,000), twenty is XX, six is VI. Together: **MMXXVI**.",
          "A reliable method for any number: write down the largest-value symbol that fits, subtract its value, and repeat with the remainder. For 94: largest symbol under 94 is XC (90) → remainder 4 → largest under 4 is IV → remainder 0. Done: **XCIV**.",
        ],
      },
      {
        heading: "How to read roman numerals back into numbers",
        body: [
          "Scan the symbols left to right. If a symbol is followed by a *larger* symbol, subtract the smaller one (that pair is a subtraction pair). Otherwise, add it. Then move on.",
          "**Example: MCMXCIV.** Start: M (1,000), then C before M → subtract: 1,000 − 100 → running total 900… wait, careful. Correct pass: M = 1,000. CM = 1,000 − 100 = 900. XC = 100 − 10 = 90. IV = 5 − 1 = 4. Total: 1,000 + 900 + 90 + 4 = **1994**.",
          "Common trap: **IL** is not 49. Only the allowed subtraction pairs (I before V or X, X before L or C, C before D or M) are valid, so 49 is **XLIX** (40 + 9), never IL.",
        ],
      },
      {
        heading: "Roman numerals 1–100 quick chart",
        body: [
          "The units 1–10: I, II, III, IV, V, VI, VII, VIII, IX, X.",
          "The tens 10–100: X, XX, XXX, XL, L, LX, LXX, LXXX, XC, C.",
          "Combine a ten with a unit: 23 = XXIII, 47 = XLVII, 86 = LXXXVI, 99 = XCIX.",
          "Hundreds follow the same tens pattern one level up: 100 = C, 200 = CC, 400 = CD, 500 = D, 900 = CM, 1000 = M. So 847 = DCCCXLVII (800 + 40 + 7).",
        ],
      },
      {
        heading: "Where you'll still see roman numerals",
        body: [
          "Roman numerals survive in formal and decorative contexts: copyright years on films, clock and watch faces (which traditionally use **IIII** for 4 instead of IV), book chapter numbers, monarch names like Elizabeth II, the Super Bowl, and outline numbering in legal documents. Knowing the rules above lets you read all of them on sight.",
        ],
      },
    ],
  },
  {
    slug: "statistics-mean-median-mode-standard-deviation-explained",
    title: "Mean, Median, Mode & Standard Deviation Explained",
    description:
      "Mean, median, mode, range, variance and standard deviation explained in plain English, with worked examples and when to use each.",
    date: "2026-10-17",
    publishDate: "2026-10-17",
    category: "Math",
    readMinutes: 10,
    image: "/images/blog/statistics-mean-median-mode-standard-deviation-explained.svg",
    related: [
      { name: "Statistics Calculator", path: "/math/statistics-calculator" },
      { name: "Standard Deviation Calculator", path: "/math/standard-deviation-calculator" },
      { name: "Mean, Median & Mode Calculator", path: "/math/mean-median-mode-calculator" },
    ],
    sections: [
      {
        heading: "What statistics actually tell you",
        body: [
          "Descriptive statistics answer one question: **what does this data look like?** A raw list of numbers — test scores, house prices, race times — is hard to grasp. A handful of summary numbers captures its center, its spread, and its shape.",
          "The four most useful summaries are the **mean** (average), **median** (middle), **mode** (most common), and **standard deviation** (spread). This guide explains what each one means, how to compute it, and — most importantly — which one to trust in different situations.",
        ],
      },
      {
        heading: "Mean: the average, and when it misleads",
        body: [
          "The **mean** is the sum of all values divided by how many there are. For the data set 2, 4, 6, 8, 10: sum = 30, count = 5, mean = **6**.",
          "The mean uses every value, which is both its strength and its weakness. One extreme value drags it along: for 2, 4, 6, 8, **100**, the mean jumps to **24** — a number that represents none of the typical values well. When data has outliers (a billionaire in a salary survey, one disastrous exam score), the mean can be misleading.",
        ],
      },
      {
        heading: "Median: the middle value",
        body: [
          "The **median** is the value in the middle when data is sorted. For 2, 4, 6, 8, 100, the median is **6** — completely unaffected by the outlier. For an even number of values, take the average of the two middle ones: for 2, 4, 6, 8 the median is (4 + 6) ÷ 2 = **5**.",
          "Use the median when outliers matter: **house prices** (a few mansions skew the mean), **incomes**, and **response times**. This is why news reports usually quote the *median* house price, not the average.",
        ],
      },
      {
        heading: "Mode: the most common value",
        body: [
          "The **mode** is the value that appears most often. For 3, 5, 5, 7, 9 the mode is **5**. A data set can have two modes (bimodal) or none at all.",
          "The mode is the only center measure that works for non-numbers: the most common **shirt size**, the most popular **ice-cream flavor**, the most frequent **error message**. In business, the mode answers 'what's typical for our customers?'",
        ],
      },
      {
        heading: "Range, variance, and standard deviation: measuring spread",
        body: [
          "Two data sets can share a mean but look nothing alike. Consider {0, 50, 100} and {49, 50, 51} — both have mean 50, but the first is wildly spread and the second tightly clustered. Spread measures capture that difference.",
          "The **range** is simply max minus min: 100 for the first set, 2 for the second. Quick, but it only sees the two extremes.",
          "The **standard deviation** (σ) measures the *typical* distance of values from the mean. For {49, 50, 51}: each value is about 1 away from 50, so σ ≈ **0.82**. For {0, 50, 100}: σ ≈ **40.8**. Same mean, completely different spread — and now one number says so.",
        ],
      },
      {
        heading: "How standard deviation is calculated (worked example)",
        body: [
          "For the data set 2, 4, 6, 8, 10 (mean = 6), the population standard deviation is computed in four steps:",
          "- Step 1: subtract the mean from each value: −4, −2, 0, 2, 4",
          "- Step 2: square each difference: 16, 4, 0, 4, 16",
          "- Step 3: average the squares (the **variance**): (16 + 4 + 0 + 4 + 16) ÷ 5 = **8**",
          "- Step 4: take the square root: √8 ≈ **2.83**",
          "That 2.83 is the standard deviation. Note: when your data is a *sample* of a larger population (e.g., 50 voters surveyed), divide by n − 1 instead of n in step 3 — this is the sample standard deviation, and most statistics calculators offer both.",
        ],
      },
      {
        heading: "The 68-95-99.7 rule: reading a standard deviation",
        body: [
          "For roughly bell-shaped (normal) data, the standard deviation has a concrete meaning: about **68%** of values fall within 1 standard deviation of the mean, **95%** within 2, and **99.7%** within 3.",
          "Example: exam scores with mean 70 and standard deviation 10. About 68% of students scored between 60 and 80, and 95% between 50 and 90. A score of 95 is 2.5 standard deviations above the mean — genuinely exceptional, top ~1%.",
        ],
      },
      {
        heading: "Which measure should you use? A quick decision guide",
        body: [
          "- Typical value, no outliers → **mean** (e.g., average daily steps)",
          "- Typical value, with outliers → **median** (e.g., home prices, salaries)",
          "- Most common category → **mode** (e.g., best-selling size, popular choice)",
          "- How consistent the data is → **standard deviation** (e.g., manufacturing quality, test reliability)",
          "- Quick sense of the extremes → **range**",
        ],
      },
    ],
  },
  {
    slug: "greatest-common-factor-gcf-explained",
    title: "GCF Explained: Find the Greatest Common Factor",
    description:
      "What is the greatest common factor? Three ways to find the GCF — listing factors, prime factorization, Euclidean algorithm — with examples.",
    date: "2026-10-17",
    publishDate: "2026-10-17",
    category: "Math",
    readMinutes: 8,
    image: "/images/blog/greatest-common-factor-gcf-explained.svg",
    related: [{ name: "Greatest Common Factor (GCF) Calculator", path: "/math/gcf-calculator" }],
    sections: [
      {
        heading: "What is the greatest common factor?",
        body: [
          "The **greatest common factor (GCF)** — also called the greatest common divisor (GCD) — of two numbers is the largest number that divides both of them exactly. For 12 and 18, the common factors are 1, 2, 3, and 6, so the GCF is **6**.",
          "You use the GCF whenever something must be divided evenly: simplifying fractions, splitting items into equal groups, or finding the largest square tile that fits a rectangle without cutting.",
        ],
      },
      {
        heading: "Method 1: list the factors",
        body: [
          "Write out all factors of each number and pick the largest shared one. For 24 and 36:",
          "- Factors of 24: 1, 2, 3, 4, 6, 8, 12, 24",
          "- Factors of 36: 1, 2, 3, 4, 6, 9, 12, 18, 36",
          "Common factors: 1, 2, 3, 4, 6, 12. The greatest is **12**.",
          "This method is intuitive and perfect for small numbers, but it gets tedious fast with large ones.",
        ],
      },
      {
        heading: "Method 2: prime factorization",
        body: [
          "Break each number into primes, then multiply the primes they share (using the lowest exponent each). For 48 and 180:",
          "- 48 = 2⁴ × 3¹",
          "- 180 = 2² × 3² × 5¹",
          "Shared primes: 2 (lowest exponent 2) and 3 (lowest exponent 1). GCF = 2² × 3¹ = 4 × 3 = **12**.",
          "This method reveals *why* the GCF works: the common factor is exactly the prime building blocks the two numbers share.",
        ],
      },
      {
        heading: "Method 3: the Euclidean algorithm (best for big numbers)",
        body: [
          "For large numbers, repeated division is fastest. To find GCF(1071, 462):",
          "- Step 1: 1071 ÷ 462 = 2 remainder **147**",
          "- Step 2: 462 ÷ 147 = 3 remainder **21**",
          "- Step 3: 147 ÷ 21 = 7 remainder **0**",
          "When the remainder hits zero, the last divisor is the GCF: **21**. No factoring needed — this works for numbers of any size, which is why computers use it.",
        ],
      },
      {
        heading: "GCF vs LCM: don't mix them up",
        body: [
          "The **GCF** is the largest number that divides both (it can only get *smaller* than the inputs). The **LCM** (least common multiple) is the smallest number both divide into (it can only get *larger*). For 12 and 18: GCF = 6, LCM = 36.",
          "Handy relationship: GCF(a, b) × LCM(a, b) = a × b. Check: 6 × 36 = 216 = 12 × 18. ✓",
        ],
      },
      {
        heading: "Real-world uses of the GCF",
        body: [
          "- **Simplifying fractions:** 24/36 reduces by dividing top and bottom by GCF(24,36) = 12 → **2/3**.",
          "- **Tiling a floor:** a 12 ft × 18 ft room tiles perfectly with 6 ft squares (GCF = 6).",
          "- **Splitting supplies:** 48 pencils and 60 erasers split into identical packs of at most 12 each (GCF = 12) → 4 packs, 12 pencils + 15 erasers per pack.",
          "- **Scheduling:** two buses every 20 and 30 minutes align every LCM(20,30) = 60 minutes; the GCF (10) is the largest interval that divides both schedules.",
        ],
      },
    ],
  },
  {
    slug: "weight-loss-percentage-calculation-guide",
    title: "Weight Loss Math: Percentages, Calories & Realistic Rates",
    description:
      "How to calculate weight loss percentage, the calorie math behind a pound of fat, and what a healthy rate of weight loss looks like.",
    date: "2026-10-17",
    publishDate: "2026-10-17",
    category: "Health",
    readMinutes: 9,
    image: "/images/blog/weight-loss-percentage-calculation-guide.svg",
    related: [
      { name: "Weight Loss Percentage Calculator", path: "/health/weight-loss-percentage-calculator" },
      { name: "Lean Body Mass Calculator", path: "/health/lean-body-mass-calculator" },
    ],
    sections: [
      {
        heading: "How to calculate weight loss percentage",
        body: [
          "Weight loss percentage tells you how much of your starting weight you've lost — a fairer measure than pounds alone, since 10 lbs means something different at 150 lbs than at 300 lbs. The formula:",
          "**Weight loss % = (starting weight − current weight) ÷ starting weight × 100**",
          "**Example:** starting at 220 lbs, now 198 lbs. Lost: 220 − 198 = 22 lbs. Percentage: 22 ÷ 220 × 100 = **10%**. A 10% weight loss is the threshold doctors consider clinically meaningful — it's linked to real improvements in blood pressure, blood sugar, and joint load.",
        ],
      },
      {
        heading: "The calorie math: what does a pound of fat actually cost?",
        body: [
          "A pound of body fat stores roughly **3,500 calories**. To lose one pound, you need a cumulative deficit of about 3,500 calories — through eating less, moving more, or both.",
          "**Example:** a 500-calorie daily deficit (say, 300 fewer eaten + 200 burned walking) × 7 days = 3,500 calories ≈ **1 lb per week**. That's the classic rule of thumb, and it's still the most reliable planning number there is.",
          "Caveat: the 3,500 rule is an average. As you lose weight your body needs fewer calories (a lighter body burns less), so real loss often slows after the first month. Plan for it rather than fighting it.",
        ],
      },
      {
        heading: "What is a realistic rate of weight loss?",
        body: [
          "Health authorities generally consider **0.5–1% of body weight per week** a safe, sustainable rate. For a 200-lb person, that's 1–2 lbs per week — about 4–8 lbs per month.",
          "- Faster than that usually means water, glycogen, and muscle — not fat — and rebounds hard.",
          "- Slower than that is still progress: 0.5 lb/week is 26 lbs in a year.",
          "The first week often looks faster (water loss from reduced carbs/sodium), then settles. Judge your trend over **4-week averages**, not day-to-day scale noise.",
        ],
      },
      {
        heading: "Why the scale lies (and what to track instead)",
        body: [
          "Daily weight swings of 1–3 lbs are normal — water, food in transit, sodium, hormones, even a hard workout. The scale measures *everything*, not fat.",
          "Better progress markers alongside weight loss percentage:",
          "- **Waist measurement** at the navel — shrinking waist with stable weight means fat loss + muscle gain.",
          "- **Progress photos** monthly in the same lighting and pose.",
          "- **How clothes fit** and belt notches.",
          "- **Strength and energy** — training performance that holds or improves while losing means you're keeping muscle.",
        ],
      },
      {
        heading: "Setting your calorie target: a worked example",
        body: [
          "Take a 35-year-old woman, 165 lbs, lightly active, aiming to lose 1 lb/week:",
          "- Step 1: estimate maintenance calories — roughly 13 × body weight ≈ **2,145/day** (a rough starting point; activity varies).",
          "- Step 2: subtract 500 → target ≈ **1,645 calories/day**.",
          "- Step 3: protein target — about 0.7–1 g per lb of *goal* body weight to protect muscle: ~**115–150 g/day**.",
          "- Step 4: reassess every 2–3 weeks; when loss stalls for 3+ weeks, shave another 100–150 calories or add a walk.",
          "Never drop below ~1,200/day (women) or ~1,500/day (men) without medical supervision — extreme deficits cost muscle, hormones, and adherence.",
        ],
      },
      {
        heading: "The plateau: why weight loss stalls and what to do",
        body: [
          "Almost everyone stalls around weeks 6–10. Three usual causes:",
          "- **Metabolic adaptation:** a smaller body burns fewer calories; your original deficit shrank.",
          "- **Calorie creep:** portions drift up, 'bites' stop being counted, weekends erase weekday deficits.",
          "- **Water retention masking fat loss:** new training, salty meals, or stress hold water for days.",
          "The fix: tighten tracking for two weeks (weigh food, log everything), hold the course — and only then adjust calories down slightly or add 2,000 daily steps. Most 'plateaus' are measurement problems, not metabolic ones.",
        ],
      },
    ],
  },
  {
    slug: "how-to-calculate-lean-body-mass",
    title: "How to Calculate Lean Body Mass (Boer Formula)",
    description:
      "What lean body mass is, how to calculate it with the Boer formula for men and women, and how LBM differs from fat-free mass.",
    date: "2026-10-17",
    publishDate: "2026-10-17",
    category: "Health",
    readMinutes: 8,
    image: "/images/blog/how-to-calculate-lean-body-mass.svg",
    related: [{ name: "Lean Body Mass Calculator", path: "/health/lean-body-mass-calculator" }],
    sections: [
      {
        heading: "What is lean body mass?",
        body: [
          "**Lean body mass (LBM)** is the weight of everything in your body *except* fat: muscle, bones, organs, water, and connective tissue. If you weigh 180 lbs with 20% body fat, your lean body mass is 180 × 0.80 = **144 lbs**.",
          "LBM matters more than total weight for most goals. Two people can weigh the same while one carries 30 lbs more muscle — their metabolisms, strength, and health profiles are completely different. Protein targets, calorie needs, and even medication doses are often set from LBM rather than total weight.",
        ],
      },
      {
        heading: "The Boer formula: how to calculate lean body mass",
        body: [
          "The most widely used estimation is the **Boer formula**, based on height and weight:",
          "- **Men:** LBM = 0.407 × weight(kg) + 0.267 × height(cm) − 19.2",
          "- **Women:** LBM = 0.252 × weight(kg) + 0.473 × height(cm) − 48.3",
          "It estimates LBM without needing a body-fat measurement, which makes it practical — you only need a scale and a tape measure.",
        ],
      },
      {
        heading: "Worked examples (metric and imperial)",
        body: [
          "**Example 1 — man, 85 kg, 180 cm:** LBM = 0.407 × 85 + 0.267 × 180 − 19.2 = 34.60 + 48.06 − 19.2 = **63.5 kg**. That's 140 lbs of lean mass on an 187-lb frame — roughly 25% body fat implied.",
          "**Example 2 — woman, 65 kg, 165 cm:** LBM = 0.252 × 65 + 0.473 × 165 − 48.3 = 16.38 + 78.05 − 48.3 = **46.1 kg**. About 101.6 lbs of lean mass on a 143-lb frame.",
          "**Imperial users:** convert first — divide pounds by 2.205 to get kg, multiply inches by 2.54 to get cm. A 6'0\" (183 cm), 200 lb (90.7 kg) man: LBM = 0.407 × 90.7 + 0.267 × 183 − 19.2 = 36.91 + 48.86 − 19.2 = **66.6 kg (146.8 lbs)**.",
        ],
      },
      {
        heading: "Lean body mass vs fat-free mass: the difference",
        body: [
          "The terms are often used interchangeably, but technically **fat-free mass (FFM)** includes the small amount of essential fat in organs and bone marrow (~2–3%), while **lean body mass** excludes all fat. In practice the difference is 1–2% and irrelevant for training or diet planning — either number serves the same purpose.",
        ],
      },
      {
        heading: "How to use your LBM number",
        body: [
          "- **Protein target:** 1.6–2.2 g per kg of LBM per day when building muscle; 1.2–1.6 g/kg of LBM when maintaining in a deficit. For the 63.5 kg LBM man above: ~**102–140 g/day**.",
          "- **Calorie baseline:** LBM drives your resting metabolic rate far more than fat does. Two people at the same weight but different LBM can differ by 200+ calories/day in maintenance needs.",
          "- **Tracking recomposition:** if total weight stays flat but LBM rises over months, you're gaining muscle while losing fat — the scale alone would call it 'no progress'.",
        ],
      },
      {
        heading: "Limitations of the Boer formula",
        body: [
          "The Boer formula was validated on typical adult builds. It loses accuracy for very muscular athletes (underestimates), very tall or short people, and children. It also can't distinguish *where* lean mass sits — a DEXA scan remains the gold standard if you need precision. For everyone else, it's a solid, free estimate that's consistent enough to track trends over time.",
        ],
      },
    ],
  },
  {
    slug: "celsius-to-fahrenheit-conversion-guide",
    title: "Celsius to Fahrenheit: The Only Formulas You'll Ever Need",
    description:
      "Convert Celsius to Fahrenheit and back with the exact formulas, quick mental-math tricks, and key reference temperatures to memorize.",
    date: "2026-10-17",
    publishDate: "2026-10-17",
    category: "Conversions",
    readMinutes: 6,
    image: "/images/blog/celsius-to-fahrenheit-conversion-guide.svg",
    related: [
      { name: "Celsius to Fahrenheit Converter", path: "/conversions/celsius-to-fahrenheit-converter" },
      { name: "Temperature Converter", path: "/conversions/temperature-converter" },
    ],
    sections: [
      {
        heading: "The two formulas",
        body: [
          "**Celsius → Fahrenheit:** °F = (°C × 9/5) + 32",
          "**Fahrenheit → Celsius:** °C = (°F − 32) × 5/9",
          "That's the whole system. Memorize the first one and the second is just its mirror: subtract 32 first, then multiply by 5/9.",
        ],
      },
      {
        heading: "Worked examples",
        body: [
          "**20°C to Fahrenheit:** (20 × 9/5) + 32 = 36 + 32 = **68°F** — pleasant room temperature.",
          "**100°C to Fahrenheit:** (100 × 9/5) + 32 = 180 + 32 = **212°F** — the boiling point of water.",
          "**98.6°F to Celsius:** (98.6 − 32) × 5/9 = 66.6 × 5/9 = **37°C** — normal body temperature.",
          "**−40°:** (−40 × 9/5) + 32 = −72 + 32 = **−40°F**. The one temperature where both scales agree — a handy check that your math is right.",
        ],
      },
      {
        heading: "The quick mental-math trick",
        body: [
          "For everyday estimates, double the Celsius and add 30: 20°C → ~70°F (actual 68°F). It's within a few degrees across normal weather ranges — good enough to decide whether you need a jacket.",
          "Going the other way: subtract 30 from Fahrenheit and halve it. 86°F → (86 − 30) ÷ 2 = ~28°C (actual 30°C). Close enough for travel weather.",
        ],
      },
      {
        heading: "Reference temperatures worth memorizing",
        body: [
          "| What | °C | °F |",
          "|---|---|---|",
          "| Water freezes | 0 | 32 |",
          "| Room temperature | 20 | 68 |",
          "| Body temperature | 37 | 98.6 |",
          "| Hot day | 30 | 86 |",
          "| Water boils | 100 | 212 |",
          "| Oven, moderate | 180 | 350 |",
          "With freezing (0/32), body (37/98.6), and boiling (100/212) anchored, you can sanity-check any conversion instantly.",
        ],
      },
      {
        heading: "Why two scales exist",
        body: [
          "Fahrenheit (1724) was built around human-scale references — 0°F was the coldest temperature Daniel Fahrenheit could reliably produce, 96°F was roughly body temperature. Celsius (1742) anchored to water's freezing and boiling points, which made it the natural choice for science and, eventually, most of the world. The US, Liberia, and Myanmar are the main holdouts on Fahrenheit — which is why travelers convert most.",
        ],
      },
    ],
  },
  {
    slug: "days-between-dates-explained",
    title: "How Many Days Between Two Dates? Date Difference, Explained",
    description:
      "How to calculate the days between two dates by hand, why leap years make it tricky, and common uses from age to project planning.",
    date: "2026-10-19",
    publishDate: "2026-10-19",
    category: "Date & Time",
    readMinutes: 7,
    image: "/images/blog/days-between-dates-explained.svg",
    related: [{ name: "Date Calculator", path: "/datetime/date-calculator" }],
    sections: [
      {
        heading: "Why counting days between dates is harder than it looks",
        body: [
          "Ask 'how many days between March 3 and November 18?' and your brain stalls — months have different lengths, February changes every four years, and year boundaries complicate everything. This is exactly why a date calculator exists: it handles the calendar's irregularities instantly.",
          "But understanding the manual method helps you sanity-check results and handle the edge cases (like whether to count the start day) that trip people up.",
        ],
      },
      {
        heading: "The manual method: count month by month",
        body: [
          "To find the days between two dates by hand, walk through the months:",
          "- Step 1: days remaining in the start month (month length minus start day).",
          "- Step 2: full months in between — add each month's length.",
          "- Step 3: days elapsed in the end month.",
          "**Example: March 3 → November 18, 2026.** March has 31 days: 31 − 3 = 28 remaining. Full months April–October: 30 + 31 + 30 + 31 + 31 + 30 + 31 = 214. November: 18. Total: 28 + 214 + 18 = **260 days**.",
        ],
      },
      {
        heading: "Leap years: the February trap",
        body: [
          "A year is a leap year if it's divisible by 4 — **except** century years, which must be divisible by 400. So 2024 was a leap year, 2000 was, but **1900 was not** and 2100 won't be.",
          "This matters whenever your range crosses February 29. Days between Jan 15, 2024 and Jan 15, 2025 = **366** (includes Feb 29, 2024). Days between Jan 15, 2025 and Jan 15, 2026 = **365**. Forgetting the leap day is the #1 manual counting error.",
        ],
      },
      {
        heading: "Do you count the start day? (inclusive vs exclusive)",
        body: [
          "There are two conventions and they differ by exactly one day. **Exclusive** (the standard): days *between* the dates, not counting the start — March 3 → March 4 is 1 day. **Inclusive**: counting both endpoints — March 3 → March 4 is 2 days.",
          "Most calculators use exclusive. But contracts, warranties, and 'day 1 of your trial' often mean inclusive. When a date range matters legally or financially, **confirm which convention applies** — a one-day difference has decided court cases.",
        ],
      },
      {
        heading: "Everyday uses for date differences",
        body: [
          "- **Pregnancy & age:** gestational age is counted in days/weeks from the last menstrual period.",
          "- **Project planning:** 'we have 47 working days until launch' — subtract weekends and holidays from the raw count.",
          "- **Finance:** loan interest accrues daily; a 3-day difference in payoff dates changes the interest owed.",
          "- **Travel:** visa '90 days in any 180-day period' rules (Schengen) require exact day counts.",
          "- **Habits:** streak counters and 'days since' trackers run on this exact math.",
        ],
      },
      {
        heading: "Quick reference: month lengths",
        body: [
          "| Month | Days | Month | Days |",
          "|---|---|---|---|",
          "| January | 31 | July | 31 |",
          "| February | 28 (29 leap) | August | 31 |",
          "| March | 31 | September | 30 |",
          "| April | 30 | October | 31 |",
          "| May | 31 | November | 30 |",
          "| June | 30 | December | 31 |",
          "Memory trick: the **knuckle method** — make a fist; knuckle months have 31 days, valleys have 30 (except February).",
        ],
      },
    ],
  },
  {
    slug: "time-duration-hours-between-times-guide",
    title: "Time Duration: Hours Between Times & Overnight Shifts",
    description:
      "Calculate the hours and minutes between two times by hand, handle overnight spans past midnight, and convert time formats easily.",
    date: "2026-10-21",
    publishDate: "2026-10-21",
    category: "Date & Time",
    readMinutes: 7,
    image: "/images/blog/time-duration-hours-between-times-guide.svg",
    related: [{ name: "Time Duration Calculator", path: "/datetime/time-duration-calculator" }],
    sections: [
      {
        heading: "The core trick: convert everything to minutes",
        body: [
          "Time math is hard because hours and minutes use base 60, not base 100. The universal trick: **convert both times to total minutes since midnight**, subtract, then convert back.",
          "**Example: 9:15 AM → 2:45 PM.** 9:15 AM = 9 × 60 + 15 = 555 minutes. 2:45 PM = 14 × 60 + 45 = 885 minutes. Difference: 885 − 555 = 330 minutes = **5 hours 30 minutes**.",
        ],
      },
      {
        heading: "Crossing midnight: overnight durations",
        body: [
          "When the end time is *earlier* than the start time, you've crossed midnight — add 24 hours (1,440 minutes) to the end time first.",
          "**Example: night shift 10:00 PM → 6:30 AM.** Start: 22 × 60 = 1,320. End: 6 × 60 + 30 = 390; since 390 < 1,320, add 1,440 → 1,830. Difference: 1,830 − 1,320 = 510 minutes = **8 hours 30 minutes**.",
          "This is the step people forget most. Any time calculator handles it automatically, but knowing the rule lets you verify shift pay by hand.",
        ],
      },
      {
        heading: "AM/PM vs 24-hour time",
        body: [
          "The 24-hour clock eliminates the AM/PM ambiguity that causes most time-math errors: 2:45 PM = **14:45**, 12:00 AM (midnight) = **00:00**, 12:00 PM (noon) = **12:00**.",
          "Conversion rules: for PM times (except 12 PM), **add 12** to the hour. 12 AM → 0, 12 PM stays 12. Hospitals, airlines, and militaries use 24-hour time precisely because 'meet at 8' should never need a follow-up question.",
        ],
      },
      {
        heading: "Adding and subtracting durations",
        body: [
          "To add durations, add minutes and hours separately, then carry: **2h 45m + 1h 30m** = 3h 75m = **4h 15m** (75 minutes = 1h 15m).",
          "To subtract, borrow like regular subtraction: **5h 10m − 2h 45m** → borrow 1 hour: 4h 70m − 2h 45m = **2h 25m**.",
          "**Worked timesheet example:** Mon 8:30–17:00 (8.5h), Tue 8:45–17:15 (8.5h), Wed 9:00–18:00 with 1h lunch (8h), Thu 8:30–16:30 (8h), Fri 8:30–15:00 (6.5h). Total: **39.5 hours**.",
        ],
      },
      {
        heading: "Decimal hours vs hours:minutes",
        body: [
          "Payroll often uses decimal hours: **7h 30m = 7.5 hours**, **8h 45m = 8.75 hours**. Convert minutes to decimal by dividing by 60: 15m = 0.25, 30m = 0.5, 45m = 0.75.",
          "At **$22/hour**, 7.5 hours = **$165.00**. Mixing up 7:30 (7.5h) with 7.30 hours (7h 18m) is a classic payroll error — always convert explicitly.",
        ],
      },
    ],
  },
  {
    slug: "how-to-calculate-sales-tax",
    title: "How to Calculate Sales Tax: Formula & Examples",
    description:
      "How to calculate sales tax on any purchase, work backwards from a tax-inclusive price, and why US rates vary by state and city.",
    date: "2026-10-23",
    publishDate: "2026-10-23",
    category: "Finance",
    readMinutes: 7,
    image: "/images/blog/how-to-calculate-sales-tax.svg",
    related: [{ name: "Tax Calculator", path: "/finance/tax-calculator" }],
    sections: [
      {
        heading: "The sales tax formula",
        body: [
          "**Tax = price × tax rate** (as a decimal), and **total = price + tax**.",
          "**Example:** a **$1,200** laptop in a city with **8.875%** sales tax. Tax = 1,200 × 0.08875 = **$106.50**. Total at checkout: **$1,306.50**.",
          "For quick mental math, round the rate: at ~9%, just compute 10% ($120) and shave a bit off (~$106). Close enough to avoid checkout sticker shock.",
        ],
      },
      {
        heading: "Working backwards: finding the pre-tax price",
        body: [
          "See a tax-inclusive price and want the original? **Pre-tax price = total ÷ (1 + tax rate)**.",
          "**Example:** you paid **$54.37** total with 8% tax. Pre-tax = 54.37 ÷ 1.08 = **$50.34**. The tax was $4.03.",
          "This is useful for expense reports (many companies reimburse pre-tax amounts) and for checking whether a 'tax-free weekend' deal actually saved you money.",
        ],
      },
      {
        heading: "Why US sales tax is so complicated",
        body: [
          "The US has no national sales tax — instead, **45 states** plus thousands of counties and cities each set their own rates, which **stack**. A purchase in Chicago can face Illinois state tax (6.25%) + Cook County (1.75%) + Chicago city (1.25%) + transit authority taxes = **over 10%** combined.",
          "Five states have **no statewide sales tax at all**: Alaska, Delaware, Montana, New Hampshire, and Oregon (though Alaska allows local taxes). Meanwhile, groceries, clothing, and medicine are taxed, exempt, or reduced depending on the state — the same $100 grocery run is taxed in some states and not others.",
        ],
      },
      {
        heading: "Sales tax vs VAT: the key difference",
        body: [
          "Most of the world uses **VAT (Value Added Tax)** instead: typically **15–25%**, but it's **built into the displayed price** — the tag says €120 and you pay €120. US sales tax is added at checkout, which is why Americans do this math constantly and Europeans rarely think about it.",
          "If you're a traveler: the US price tag is *never* the final price. Mentally add ~7–10% everywhere except the five no-tax states.",
        ],
      },
      {
        heading: "Common sales tax mistakes",
        body: [
          "- **Tipping on the taxed total:** etiquette says tip on the pre-tax subtotal, not the after-tax total.",
          "- **Forgetting local add-ons:** the state rate on a tourism site isn't the whole story — cities and counties pile on.",
          "- **Online purchases:** most states now require online retailers to collect sales tax based on *your* delivery address, not the seller's location.",
          "- **Tax holidays:** states run tax-free weekends (usually August, for school supplies/clothing) — real savings if you time big purchases.",
        ],
      },
    ],
  },
  {
    slug: "compound-interest-wealth-math",
    title: "Compound Interest: The Math Behind Wealth",
    description:
      "How compound interest really works, the Rule of 72, and worked examples showing why starting early beats investing more later.",
    date: "2026-10-26",
    publishDate: "2026-10-26",
    category: "Finance",
    readMinutes: 9,
    image: "/images/blog/compound-interest-wealth-math.svg",
    related: [{ name: "Investment Calculator", path: "/finance/investment-calculator" }],
    sections: [
      {
        heading: "What compound interest actually is",
        body: [
          "Simple interest pays you on your original deposit only. **Compound interest pays you on your deposit *plus* all previously earned interest** — your money earns money, which earns more money. The formula: **A = P(1 + r)ⁿ**, where P is principal, r the rate per period, n the number of periods.",
          "**Example:** $10,000 at 8% annual, compounded yearly, for 30 years: 10,000 × (1.08)³⁰ = 10,000 × 10.0627 = **$100,627**. The interest ($90,627) dwarfs the original deposit — that's compounding.",
        ],
      },
      {
        heading: "The Rule of 72: doubling time in your head",
        body: [
          "**Years to double ≈ 72 ÷ interest rate.** At 8%, money doubles every 9 years (72 ÷ 8). At 6%, every 12 years. At 12%, every 6.",
          "This one rule answers most real questions: 'How long until my $50k is $100k at 7%?' → 72 ÷ 7 ≈ **10.3 years**. It's accurate within a few percent for rates between 4% and 15%.",
        ],
      },
      {
        heading: "Why starting early beats investing more",
        body: [
          "Compare: **Asha** invests $5,000/year from age 25 to 35 (10 years, $50,000 total), then stops. **Ben** invests $5,000/year from 35 to 65 (30 years, $150,000 total). Both earn 8%.",
          "At 65: Asha's early money compounded for decades → **$787,000**. Ben's larger total contributions → **$611,000**. Asha invested **one-third** the money and ended with **$176,000 more** — because her dollars had 10 extra years to compound.",
          "The math is brutal and clear: **time in the market beats timing the market**, and it beats contributing more later.",
        ],
      },
      {
        heading: "Compounding frequency: daily vs monthly vs yearly",
        body: [
          "More frequent compounding grows money slightly faster: $10,000 at 8% for 10 years → yearly: **$21,589**; monthly: **$22,196**; daily: **$22,253**. The jump from yearly to monthly matters ($607); monthly to daily barely does ($57).",
          "What matters far more than frequency: the **rate** and the **time**. Don't chase daily-compounding accounts; chase an extra 1% of return or an extra 5 years.",
        ],
      },
      {
        heading: "The dark side: compound interest on debt",
        body: [
          "Compounding works against you on debt. A **$5,000** credit card balance at **24% APR** with minimum payments (~$125/month) takes **over 7 years** to clear and costs **~$5,700 in interest** — more than the original balance.",
          "Rule of thumb: **any guaranteed return beats investing math when it's debt payoff**. Paying off 24% debt is a risk-free 24% return — no investment reliably offers that.",
        ],
      },
      {
        heading: "Putting it to work: a realistic plan",
        body: [
          "**Example:** invest **$500/month** at 7% average return for 30 years. Future value = 500 × [((1 + 0.07/12)³⁶⁰ − 1) ÷ (0.07/12)] ≈ **$609,000**, of which you contributed $180,000 — compounding created the other **$429,000**.",
          "Three levers, in order of power: **1. Start now** (time is the biggest factor). **2. Automate contributions** (consistency beats amount-timing). **3. Keep fees low** (a 1% fee over 30 years eats roughly a quarter of your gains).",
        ],
      },
    ],
  },
  {
    slug: "how-to-calculate-your-grade-weighted-average",
    title: "How to Calculate Your Grade: Weighted Averages, Explained",
    description:
      "How weighted grades actually work, how to calculate what you need on the final exam, and why a 0 hurts more than you think.",
    date: "2026-10-28",
    publishDate: "2026-10-28",
    category: "Education",
    readMinutes: 7,
    image: "/images/blog/how-to-calculate-your-grade-weighted-average.svg",
    related: [{ name: "Grade Calculator", path: "/math/grade-calculator" }],
    sections: [
      {
        heading: "How weighted grades work",
        body: [
          "Most courses don't average your scores equally — each category has a **weight**. The formula: **grade = Σ(score × weight) ÷ Σ(weights)**.",
          "**Example:** homework 20% (avg 92), quizzes 30% (avg 85), final exam 50% (score 78). Grade = (92 × 0.20) + (85 × 0.30) + (78 × 0.50) = 18.4 + 25.5 + 39 = **82.9 → B**.",
          "Notice: the final exam (50% weight) pulled the grade down far more than the strong homework could lift it. **Weight is leverage** — a category worth half your grade deserves half your study time.",
        ],
      },
      {
        heading: "What do I need on the final? (worked examples)",
        body: [
          "Rearrange the formula: **needed = (target − current weighted) ÷ final weight**.",
          "**Example:** you want an A (90%). Current: homework 20% at 88 (contributes 17.6), midterm 30% at 84 (contributes 25.2). So far: 42.8 of 50 possible. Final is worth 50%. Needed: (90 − 42.8) ÷ 0.50 = **94.4%** on the final.",
          "If the needed score exceeds 100%, the target is mathematically impossible — time to negotiate extra credit or recalibrate expectations early, not after the exam.",
        ],
      },
      {
        heading: "Why a zero hurts more than you think",
        body: [
          "A **0 on a 20%-weight assignment** with otherwise 90s: (90 × 0.80) + (0 × 0.20) = **72** — one missed assignment drops you two letter grades. This is why teachers beg students to turn in *something*: even a 50% on that assignment gives (90 × 0.80) + (50 × 0.20) = **82**.",
          "The math also shows why **dropping the lowest score** policies are so valuable — they delete your worst data point entirely.",
        ],
      },
      {
        heading: "GPA: the average of averages",
        body: [
          "Convert each course grade to points (A = 4.0, B = 3.0, C = 2.0, D = 1.0, F = 0), multiply by credit hours, sum, and divide by total credits: **GPA = Σ(grade points × credits) ÷ Σ(credits)**.",
          "**Example:** A in 3-credit chemistry (12 pts), B in 4-credit calculus (12 pts), A in 3-credit history (12 pts): 36 ÷ 10 = **3.6 GPA**. A 4-credit B drags exactly as much as a 4-credit A lifts — credits are weights, just like assignment categories.",
        ],
      },
    ],
  },
  {
    slug: "inflation-explained-what-money-will-be-worth",
    title: "Inflation Explained: What Your Money Will Actually Be Worth",
    description:
      "What inflation really measures, how to calculate future purchasing power, and why 'safe' cash quietly loses value every year.",
    date: "2026-10-30",
    publishDate: "2026-10-30",
    category: "Finance",
    readMinutes: 8,
    image: "/images/blog/inflation-explained-what-money-will-be-worth.svg",
    related: [{ name: "Inflation Calculator", path: "/finance/inflation-calculator" }],
    sections: [
      {
        heading: "What inflation actually measures",
        body: [
          "Inflation is the **rate at which prices rise** — equivalently, the rate at which each dollar **loses purchasing power**. It's measured by tracking a basket of goods (the Consumer Price Index): if the basket cost $100 last year and $103 this year, inflation was **3%**.",
          "At 3% annual inflation, something costing $100 today costs **$134** in 10 years (100 × 1.03¹⁰) and **$181** in 20 years. Your money doesn't sit still — it melts.",
        ],
      },
      {
        heading: "The purchasing power formula (worked example)",
        body: [
          "**Future value = present value × (1 + inflation)ⁿ**. Or in reverse: **what $100,000 buys in 20 years at 3% inflation = 100,000 ÷ (1.03)²⁰ = $55,368**.",
          "Read that again: twenty years of 3% inflation nearly **halves** your money's buying power. This is the single most important number in retirement planning — a $1M nest egg in 2046 buys what ~$550k buys today.",
        ],
      },
      {
        heading: "Why cash in a savings account still loses",
        body: [
          "If your savings earn **4%** while inflation runs **3%**, your **real return is ~1%** (4 − 3). The precise formula: real = (1 + nominal) ÷ (1 + inflation) − 1 = 1.04 ÷ 1.03 − 1 = **0.97%**.",
          "When savings rates (say 0.5%) sit *below* inflation (3%), you're **guaranteed to lose ~2.5% of purchasing power yearly**. Cash feels safe because the number never drops — but what the number *buys* drops every single year. Safety of principal ≠ safety of purchasing power.",
        ],
      },
      {
        heading: "A brief history of US inflation",
        body: [
          "| Era | What happened |",
          "|---|---|",
          "| 1970s | Oil shocks drove inflation above **13%**; mortgages hit 18% |",
          "| 1990s–2019 | The 'Great Moderation': mostly **2–3%**, the Fed's target zone |",
          "| 2021–2022 | Post-pandemic spike to **9.1%** (June 2022), a 40-year high |",
          "| Long-run average | Roughly **3%** per year over the last century |",
          "The 2% target isn't arbitrary: mild inflation encourages spending over hoarding, while staying low enough not to distort decisions. Deflation (falling prices) sounds nice but historically triggers recessions — which is why central banks fear it more.",
        ],
      },
      {
        heading: "How to protect yourself",
        body: [
          "- **Invest in productive assets:** stocks, real estate, and businesses tend to rise *with* inflation over long periods.",
          "- **I Bonds / TIPS:** US government bonds whose payouts adjust with CPI — direct inflation insurance.",
          "- **Negotiate raises against inflation:** a 2% raise in a 4% inflation year is a **pay cut**. Know your real number.",
          "- **Fixed-rate debt gets cheaper:** inflation erodes what you owe — a 30-year mortgage at 6% during 3% inflation costs ~3% in real terms.",
        ],
      },
    ],
  },
  {
    slug: "how-to-calculate-percentage-complete-guide",
    title: "How to Calculate Percentage: Complete Guide",
    description:
      "Every percentage calculation you need: percent of a number, percent change, reverse percentages, and instant mental-math tricks.",
    date: "2026-11-02",
    publishDate: "2026-11-02",
    category: "Math",
    readMinutes: 8,
    image: "/images/blog/how-to-calculate-percentage-complete-guide.svg",
    related: [{ name: "Percentage Calculator", path: "/math/percentage-calculator" }],
    sections: [
      {
        heading: "The three percentage questions",
        body: [
          "Every percentage problem is one of three types:",
          "**1. What is X% of Y?** → (X ÷ 100) × Y. What is 20% of 85? 0.20 × 85 = **17**.",
          "**2. X is what percent of Y?** → (X ÷ Y) × 100. 17 is what percent of 85? (17 ÷ 85) × 100 = **20%**.",
          "**3. What number is X, which is Y% of it?** → X ÷ (Y ÷ 100). 17 is 20% of what number? 17 ÷ 0.20 = **85**.",
          "Master these three templates and no percentage problem can surprise you.",
        ],
      },
      {
        heading: "Percent change: increase and decrease",
        body: [
          "**Percent change = (new − old) ÷ old × 100**.",
          "**Increase:** price $40 → $50. (50 − 40) ÷ 40 × 100 = **25% increase**.",
          "**Decrease:** price $50 → $40. (40 − 50) ÷ 50 × 100 = **−20%** — a 20% decrease.",
          "Note the asymmetry: +25% then −25% does NOT return to start. $40 + 25% = $50; $50 − 25% = **$37.50**. Percentages compound against different bases — the classic retail 'discount then tax' trap.",
        ],
      },
      {
        heading: "Reverse percentages: finding the original",
        body: [
          "After a 20% discount you paid $80 — what was the original price? **Original = paid ÷ (1 − discount)** = 80 ÷ 0.80 = **$100**.",
          "After adding 15% tip the bill was $92 — pre-tip amount? 92 ÷ 1.15 = **$80**.",
          "The pattern: divide by (1 ± rate). Discount → divide by (1 − rate); markup/tax/tip → divide by (1 + rate).",
        ],
      },
      {
        heading: "Mental-math shortcuts",
        body: [
          "- **10%:** move the decimal one place. 10% of 85 = 8.5.",
          "- **1%:** move it two places. 1% of 85 = 0.85.",
          "- **Build anything from 10% and 1%:** 15% = 10% + half of 10% (8.5 + 4.25 = 12.75). 23% = 2×10% + 3×1% (17 + 2.55 = 19.55).",
          "- **Flip it:** 18% of 50 = 50% of 18 = **9**. (X% of Y = Y% of X — always true, often easier.)",
          "- **25% = quarter, 50% = half, 75% = three-quarters, 33% ≈ third.** Use fractions when they're cleaner.",
        ],
      },
      {
        heading: "Percentage points vs percent: don't mix them up",
        body: [
          "If an interest rate rises from **4% to 6%**, that's a **2 percentage point** increase — but a **50%** relative increase ((6−4) ÷ 4). Politicians and advertisers exploit this confusion constantly: 'grew 200%' sounds enormous, but from a base of 1% it's just 3%.",
          "Always ask: percent **of what**? The base determines everything.",
        ],
      },
    ],
  },
  {
    slug: "mortgage-amortization-explained-where-payment-goes",
    title: "Mortgage Amortization Explained: Where Payments Go",
    description:
      "How mortgage amortization works, why early payments are mostly interest, and how extra payments save large amounts, with an example.",
    date: "2026-11-04",
    publishDate: "2026-11-04",
    category: "Finance",
    readMinutes: 9,
    image: "/images/blog/mortgage-amortization-explained-where-payment-goes.svg",
    related: [{ name: "Mortgage Calculator", path: "/finance/mortgage-calculator" }],
    sections: [
      {
        heading: "What amortization means",
        body: [
          "A fixed-rate mortgage is an **amortizing loan**: you pay the same amount every month, but the *split* between interest and principal shifts continuously. Early on, you're mostly paying the bank for the privilege of borrowing; near the end, you're mostly paying yourself (building equity).",
          "The monthly payment formula: **M = P × r(1+r)ⁿ ÷ ((1+r)ⁿ − 1)**, where P = loan amount, r = monthly rate, n = number of payments.",
        ],
      },
      {
        heading: "Worked example: $400,000 at 6.5% for 30 years",
        body: [
          "Monthly rate: 0.065 ÷ 12 = 0.005417. Payments: 360. Monthly payment = **$2,528.27**.",
          "**Payment #1:** interest = 400,000 × 0.005417 = **$2,166.67**; principal = only **$361.60**. Your balance drops to $399,638.40.",
          "**Payment #180 (year 15):** balance ≈ $283,000; interest ≈ $1,533; principal ≈ $995 — finally more principal than interest.",
          "**Payment #360:** interest ≈ **$13.63**; principal ≈ **$2,514.64**. Total interest paid over 30 years: **$510,177** — more than the loan itself.",
        ],
      },
      {
        heading: "The extra-payment superpower",
        body: [
          "Because early payments are interest-heavy, **extra principal paid early destroys future interest**. Add just **$200/month** extra to the example above: the loan ends in **~24 years instead of 30**, and total interest falls to **~$381,000** — a saving of roughly **$129,000** for $200/month.",
          "One extra payment per year (divide one monthly payment by 12 and add it monthly) cuts a 30-year loan to about **25 years**. Biweekly payments (26 half-payments = 13 full payments/year) do the same automatically.",
        ],
      },
      {
        heading: "15-year vs 30-year: the real comparison",
        body: [
          "Same $400,000 at 6.5%: **30-year** → $2,528/month, $510,177 total interest. **15-year** → $3,484/month, **$227,197** total interest.",
          "The 15-year costs **$956/month more** but saves **~$283,000** in interest and builds equity dramatically faster — after 5 years you owe ~$343k on the 15-year vs ~$372k on the 30-year. The tradeoff is purely cash flow: the higher payment leaves less room for emergencies and investing.",
        ],
      },
      {
        heading: "What ' PITI' means (your true monthly cost)",
        body: [
          "The mortgage payment is only **P&I** (principal & interest). Your real housing cost is **PITI**: + **Property Tax** (often 1–2% of home value/year) + **Insurance** (~$100–200/month) + sometimes **PMI** (if down payment < 20%) and **HOA**.",
          "On a $500,000 home: P&I $2,528 + tax ~$520 + insurance ~$150 = **~$3,200/month** true cost. Budget on PITI, not P&I — lenders qualify you on PITI for exactly this reason.",
        ],
      },
    ],
  },
  {
    slug: "bmi-explained-what-number-means",
    title: "BMI Explained: What the Number Means (and What It Doesn't)",
    description:
      "How BMI is calculated, what the categories mean, and the important limitations athletes, older adults, and muscular builds should know.",
    date: "2026-11-06",
    publishDate: "2026-11-06",
    category: "Health",
    readMinutes: 8,
    image: "/images/blog/bmi-explained-what-number-means.svg",
    related: [{ name: "BMI Calculator", path: "/health/bmi-calculator" }],
    sections: [
      {
        heading: "How BMI is calculated",
        body: [
          "**BMI = weight (kg) ÷ height (m)²**. In imperial: **BMI = 703 × weight (lbs) ÷ height (in)²**.",
          "**Example:** 180 lbs at 5'10\" (70 in). BMI = 703 × 180 ÷ 70² = 126,540 ÷ 4,900 = **25.8** — just into 'overweight'.",
          "**Metric example:** 82 kg at 1.78 m. BMI = 82 ÷ (1.78 × 1.78) = 82 ÷ 3.1684 = **25.9**. Same person, same answer — the formulas are equivalent.",
        ],
      },
      {
        heading: "The categories and what they signal",
        body: [
          "| BMI | Category |",
          "|---|---|",
          "| Below 18.5 | Underweight |",
          "| 18.5 – 24.9 | Healthy weight |",
          "| 25 – 29.9 | Overweight |",
          "| 30 and above | Obesity |",
          "These cutoffs come from population studies linking BMI ranges to disease risk. At a population level, the correlation is strong: higher BMI ranges associate with higher rates of diabetes, heart disease, and joint problems. **Population-level** is the key phrase — see the next section.",
        ],
      },
      {
        heading: "What BMI gets wrong (the limitations)",
        body: [
          "BMI can't tell muscle from fat. A **5'10\", 210-lb linebacker** (BMI 30.1, 'obese') may carry 12% body fat; a **5'10\", 170-lb sedentary adult** (BMI 23.8, 'healthy') may carry 30% body fat with low muscle — the latter is often the unhealthier of the two ('skinny fat').",
          "Other blind spots: **older adults** (muscle loss masks fat gain), **very tall/short people** (the square law distorts), **pregnancy**, and **different ethnicities** (some Asian health authorities use lower cutoffs, e.g., 23/27.5, because risk rises earlier).",
          "Better companions to BMI: **waist circumference** (men > 40 in / women > 35 in signals risk regardless of BMI), **waist-to-height ratio** (keep under 0.5), and **body fat percentage** if you can measure it.",
        ],
      },
      {
        heading: "Why doctors still use it",
        body: [
          "Because it's **free, instant, and directionally right for most people**. It takes 10 seconds and no equipment, and for the average non-athletic adult it correlates well with body fat. Think of BMI as a **smoke detector, not a diagnosis**: a high reading means 'look closer' (check waist, blood pressure, blood sugar), not 'you are unhealthy'.",
        ],
      },
      {
        heading: "Moving your BMI: the math",
        body: [
          "To go from BMI 25.8 to 24.0 at 5'10\": target weight = 24 × 70² ÷ 703 = 24 × 4,900 ÷ 703 = **167.3 lbs** — about **13 lbs** to lose from 180.",
          "A sustainable deficit of 500 cal/day ≈ 1 lb/week → ~**3 months**. But remember the better targets: waist under half your height, strength trending up, and habits you can keep — the BMI number is just the scoreboard.",
        ],
      },
    ],
  },
  {
    slug: "how-age-is-calculated-birthdays-leap-years",
    title: "How Age Is Calculated: Birthdays & Leap Years",
    description:
      "How exact age in years, months, and days is computed, why leap-day babies are special, and the off-by-one errors everyone makes.",
    date: "2026-11-09",
    publishDate: "2026-11-09",
    category: "Date & Time",
    readMinutes: 6,
    image: "/images/blog/how-age-is-calculated-birthdays-leap-years.svg",
    related: [{ name: "Age Calculator", path: "/datetime/age-calculator" }],
    sections: [
      {
        heading: "The definition of age (it's not what you think)",
        body: [
          "Your age in completed years = **current date minus birth date, counting only fully completed years**. Born **June 15, 1990**, today **October 17, 2026**: 2026 − 1990 = 36, but your birthday hasn't... wait, it has (June < October) → **36 years old**.",
          "If today were **March 1, 2026** instead: 2026 − 1990 = 36, but June 15 hasn't occurred yet this year → subtract one → **35**. The rule: **subtract a year if this year's birthday hasn't happened yet**.",
        ],
      },
      {
        heading: "Exact age: years, months, days",
        body: [
          "For the full breakdown, work largest unit to smallest with borrowing:",
          "**Example: born March 10, 2000; today October 17, 2026.** Years: 2026 − 2000 = 26, birthday passed (March < October) → **26 years**. Months: October − March = **7 months**. Days: 17 − 10 = **7 days**. Exact age: **26 years, 7 months, 7 days**.",
          "When the day borrows (e.g., born March 25, today October 17): months drop by one (6), days = 17 + 30 (days in September) − 25 = **22** → 26 years, 6 months, 22 days. The borrow uses the *previous* month's length — the fiddly part calculators handle for you.",
        ],
      },
      {
        heading: "Leap-day babies (February 29)",
        body: [
          "Born **Feb 29, 2000**: in non-leap years, when do you turn a year older — Feb 28 or Mar 1? Legally it varies by jurisdiction (most US states: **March 1**; UK: **Feb 28** in common law tradition... actually it's genuinely disputed). Practically, almost everyone celebrates on **Feb 28 or Mar 1** in off years.",
          "Fun math: by their 24th birthday (2024), a leap-day baby has only had **6 actual Feb-29 birthdays** — the joke 'I'm 6 years old!' is arithmetically defensible.",
        ],
      },
      {
        heading: "Age in other units",
        body: [
          "A 30-year-old has lived roughly: **30 years** = 360 months = ~1,560 weeks = **~10,950 days** (including ~7–8 leap days) = ~262,800 hours = **~15.8 million minutes**.",
          "These conversions matter for: insurance underwriting (age in days for infants), legal thresholds (18 years to the day), and retirement eligibility (often 'age 65' means the exact birthday, not the calendar year).",
        ],
      },
      {
        heading: "Common off-by-one errors",
        body: [
          "- **'Turning 30 in 2026' ≠ 30 all year:** you're 29 until the birthday itself.",
          "- **East Asian age reckoning:** traditionally you're 1 at birth and gain a year each Lunar New Year — a newborn in December could be '2' within weeks. (South Korea standardized to international age in 2023.)",
          "- **'In your 30th year'** means age 29 — ordinal years count the year you're completing, not completed.",
        ],
      },
    ],
  },
  {
    slug: "how-loan-interest-really-works",
    title: "How Loan Interest Works: APR & the True Cost",
    description:
      "APR vs interest rate, how amortization front-loads interest, and worked examples showing what a loan truly costs you.",
    date: "2026-11-11",
    publishDate: "2026-11-11",
    category: "Finance",
    readMinutes: 8,
    image: "/images/blog/how-loan-interest-really-works.svg",
    related: [{ name: "Loan Calculator", path: "/finance/loan-calculator" }],
    sections: [
      {
        heading: "Interest rate vs APR: the difference that costs you",
        body: [
          "The **interest rate** is what the lender charges on the balance. The **APR** (Annual Percentage Rate) folds in **fees and points**, spread over the loan term — it's the true yearly cost.",
          "**Example:** a $300,000 mortgage at 6.5% with $6,000 in fees. The rate is 6.5%, but the APR is ~**6.65%** — the fees' cost annualized. When comparing loans, **compare APRs, not rates**: a 6.4% rate with heavy fees can cost more than a 6.6% rate with none.",
        ],
      },
      {
        heading: "How amortization front-loads interest",
        body: [
          "Every payment = interest on the *current* balance + the rest to principal. Since the balance is biggest at the start, **early payments are mostly interest**.",
          "**Example: $25,000 car loan, 7% APR, 5 years (60 payments).** Monthly payment = **$495.03**. Payment #1: interest = 25,000 × (0.07/12) = **$145.83**; principal = $349.20. Payment #60: interest = **$2.87**; principal = $492.16. Total interest: **$4,701.80** — nearly 19% on top of the car's price.",
        ],
      },
      {
        heading: "Shorter term vs lower rate: which saves more?",
        body: [
          "Same $25,000 car loan: **7% for 5 years** → $495/mo, $4,702 total interest. **7% for 3 years** → $772/mo, **$2,786** total interest (saves $1,916). **5% for 5 years** → $472/mo, **$3,307** total interest (saves $1,395).",
          "Shortening the term usually beats lowering the rate by a point or two — less time for interest to compound. The constraint is always monthly cash flow: never stretch the term just to afford the payment; that's how a $25,000 car costs $32,000.",
        ],
      },
      {
        heading: "The Rule of 78s and prepayment penalties (watch out)",
        body: [
          "Some lenders (mostly subprime/auto) use the **Rule of 78s**, which front-loads interest even more aggressively than standard amortization — paying early saves you less. Others charge **prepayment penalties** (often 1–2% of balance) for escaping early.",
          "Before signing: ask two questions — **'Is interest calculated with standard amortization?'** and **'Is there a prepayment penalty?'** Get both answers in writing. A loan you can't exit cheaply isn't a loan, it's a lease on your future income.",
        ],
      },
      {
        heading: "Total cost: the only number that matters",
        body: [
          "Monthly payment is a cash-flow number; **total of payments** is the cost number. Always compute: monthly × months.",
          "$495 × 60 = **$29,700** for that $25,000 car. $2,528 × 360 = **$910,188** for a $400,000 mortgage. Seeing the total reframes every borrowing decision — and makes the case for bigger down payments and shorter terms better than any lecture.",
        ],
      },
    ],
  },
  {
    slug: "how-much-to-tip-guide-every-situation",
    title: "How Much to Tip in Every Situation: The Complete Guide",
    description:
      "Exact tipping percentages for restaurants, bars, delivery, travel, and services — US norms plus how tipping works around the world.",
    date: "2026-11-13",
    publishDate: "2026-11-13",
    category: "Lifestyle",
    readMinutes: 8,
    image: "/images/blog/how-much-to-tip-guide-every-situation.svg",
    related: [{ name: "Tip Calculator", path: "/finance/tip-calculator" }],
    sections: [
      {
        heading: "The quick-reference chart",
        body: [
          "| Situation | Standard tip |",
          "|---|---|",
          "| Sit-down restaurant (US) | **18–20%** (15% minimum) |",
          "| Bar (per drink) | **$1–2** |",
          "| Food delivery | **10–15%** (min $3–5) |",
          "| Takeout / counter pickup | **5–10%** (optional) |",
          "| Rideshare (Uber/Lyft) | **15–20%** |",
          "| Haircut / salon | **15–20%** |",
          "| Hotel housekeeping | **$3–5 per night** |",
          "| Valet | **$2–5** on return |",
          "| Coffee shop tip jar | **$1** or spare change (optional) |",
          "Tip on the **pre-tax** subtotal — tax isn't service.",
        ],
      },
      {
        heading: "Why America tips so much (the economics)",
        body: [
          "US tipping isn't just custom — it's **wage structure**. The federal tipped minimum wage is **$2.13/hour** (unchanged since 1991); tips are legally expected to bring workers to the regular minimum, and in practice they're most of a server's income. That's why 18–20% became the default: you're not adding a bonus, you're paying the wage.",
          "Seven states (CA, OR, WA, NV, MN, MT, AK) require the **full** minimum wage before tips — tipping there is genuinely extra, though 18–20% remains the norm.",
        ],
      },
      {
        heading: "Tipping around the world",
        body: [
          "- **Japan & South Korea:** tipping can **offend** — excellent service is the standard, included in the price. Don't tip.",
          "- **Most of Europe:** service is often included ('service compris'); rounding up or 5–10% for great service suffices.",
          "- **UK:** 10–12.5% at restaurants if service isn't included; pubs — no tip expected (offering the bartender a drink is the tradition).",
          "- **Middle East:** 10–15% is common in tourist areas; check if a service charge is already added.",
          "- **Australia/NZ:** tipping is rare and entirely optional — workers earn full wages.",
          "Rule for travelers: **when in doubt, ask a local** — and never tip where it's insulting.",
        ],
      },
      {
        heading: "The math: tipping without a calculator",
        body: [
          "**20%:** move the decimal (10%), double it. $64 bill → $6.40 → **$12.80**.",
          "**15%:** 10% + half of 10%. $64 → $6.40 + $3.20 = **$9.60**.",
          "**18%:** 20% minus a little. $64 → $12.80 − ~$1.30 = **~$11.50**.",
          "**Splitting:** total with tip ÷ people. $143.20 among 4 = **$35.80 each**. Round up to whole dollars when the change is silly — nobody misses 20 cents.",
        ],
      },
      {
        heading: "Tipping debates worth knowing",
        body: [
          "**Tip fatigue** is real: tablets prompting 25–30% at self-serve counters have pushed back — you're allowed to hit 'custom' or $0 where no service occurred. **Tipflation** (suggested percentages creeping from 15% → 20% → 25%) is driven by point-of-sale software defaults, not consensus.",
          "The honest framework: tip for **personal service rendered** (someone served, carried, cleaned, or drove for you), proportional to effort. A percentage of the bill is just a convenient proxy for that — when the proxy feels wrong (a $200 bottle of wine vs a $40 one, same pouring effort), tipping a flat generous amount is perfectly defensible.",
        ],
      },
    ],
  },
];

// Publishing schedule: a post becomes visible on /blog (and its article
// page) once its publishDate arrives. Because the check runs client-side,
// scheduled posts go live automatically — no rebuild or deploy needed.
export const isPublished = (publishDate: string): boolean =>
  publishDate <= new Date().toISOString().slice(0, 10);

export const getPublishedPosts = (): BlogPost[] =>
  blogPosts
    .filter((p) => isPublished(p.publishDate))
    .sort((a, b) => (a.publishDate < b.publishDate ? 1 : -1));
