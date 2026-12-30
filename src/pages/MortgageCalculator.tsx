import { useState, useMemo, useEffect } from "react";
import { Link } from "react-router-dom";
import SEO from "@/components/SEO";
import LazyGuideSections from "@/components/LazyGuideSections";
import TrustBlock from "@/components/TrustBlock";
import EmbedSnippet from "@/components/EmbedSnippet";
import { monthlyPrincipalAndInterest, simulateMortgage } from "@/lib/flagship-math";
import { SITE_AUTHOR, CONTENT_UPDATED_ISO, CONTENT_UPDATED_LABEL, sourcesForCalculator } from "@/data/site-trust";
import { addRecentCalculator, uniqueCalculators } from "@/lib/calculator-utils";
import { Calculator, ChevronRight, Info, Landmark, LayoutGrid, Table, X } from "lucide-react";

const RELATED = [
  { name: "Mortgage Refinance Calculator", slug: "mortgage-refinance-calculator" },
  { name: "Amortization Schedule Calculator", slug: "amortization-calculator" },
  { name: "Auto Loan Payment Calculator", slug: "auto-loan-calculator" },
  { name: "Rent vs Buy Calculator", slug: "rent-vs-buy-calculator" },
  { name: "Compound Interest Calculator", slug: "compound-interest-calculator" },
];

const FAQS = [{ question: "How do I calculate my monthly mortgage payment and total interest?", answer: "Enter home price, down payment, rate and term above: monthly principal and interest uses M = P × r(1+r)^n ÷ ((1+r)^n − 1), and total interest is all monthly payments minus the amount borrowed. Taxes, insurance, PMI and HOA are added separately for the full monthly cost." },{ question: "How to calculate a mortgage payment with PMI", answer: "Add PMI on top of principal, interest, taxes and insurance. PMI is typically required with under 20% down and often costs about 0.5%–1% of the loan per year, divided by 12 for the monthly amount." },
  {
    question: "What is included in PITI?",
    answer: "PITI stands for Principal, Interest, Taxes, and Insurance. Most lenders bundle local property taxes and hazard insurance into your monthly escrow payment.",
  },
  {
    question: "How can I avoid paying PMI?",
    answer: "Private Mortgage Insurance (PMI) is typically required on conventional mortgages when the down payment is less than 20% of the purchase price.",
  },
  {
    question: "How much can extra monthly payments save?",
    answer: "Extra payments go straight to principal, so the loan ends sooner and less interest builds up. For example, adding $200 a month to a $320,000 loan at 6.5% over 30 years pays it off 79 months early and saves about $105,429 in interest. Use the Extra Monthly Payment field to run your own numbers, and check with your lender that extra principal payments carry no prepayment penalty.",
  },
  {
    question: "Is a 15-year or 30-year loan better?",
    answer: "A 30-year loan keeps mandatory monthly payments lower, providing flexibility. A 15-year loan dramatically cuts total interest paid over the life of the loan.",
  },
  {
    question: "Do biweekly mortgage payments save money?",
    answer: "Yes. Paying half your monthly principal-and-interest amount every two weeks means 26 half-payments a year — the equivalent of 13 monthly payments instead of 12. On a $320,000 loan at 6.5% over 30 years, biweekly payments of about $1,011 pay the loan off roughly 5 years 10 months early and save about $94,000 in interest. The Biweekly Payments section under the calculator runs the numbers for your loan; check that your lender applies each payment when received.",
  },
];

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

const fmt = (n: number, d = 2) =>
  "$" + n.toLocaleString("en-US", { minimumFractionDigits: d, maximumFractionDigits: d });

const MortgageCalculator = () => {
  const [homePrice, setHomePrice] = useState(400000);
  const [downPayment, setDownPayment] = useState(80000);
  const [downPaymentPct, setDownPaymentPct] = useState(20);
  const [loanTerm, setLoanTerm] = useState(30);
  const [interestRate, setInterestRate] = useState(6.5);
  const [propertyTax, setPropertyTax] = useState(4200);
  const [homeInsurance, setHomeInsurance] = useState(1200);
  const [hoaFee, setHoaFee] = useState(0);
  const [pmiRate, setPmiRate] = useState(0.5);
  const [startMonth, setStartMonth] = useState(() => new Date().getMonth());
  const [startYear, setStartYear] = useState(() => new Date().getFullYear());
  const [extraPayment, setExtraPayment] = useState(200);
  const [showAmort, setShowAmort] = useState(true);
  const [amortView, setAmortView] = useState<"annual" | "monthly">("annual");

  useEffect(() => {
    addRecentCalculator({
      slug: "mortgage-calculator",
      categorySlug: "finance",
      name: "Mortgage Calculator",
      category: "Finance",
    });
  }, []);

  const calc = useMemo(() => {
    const principal = Math.max(0, homePrice - downPayment);
    const monthlyRate = interestRate / 100 / 12;
    const n = loanTerm * 12;
    const monthlyPI = monthlyPrincipalAndInterest(principal, interestRate, n);
    const monthlyTax = propertyTax / 12;
    const monthlyIns = homeInsurance / 12;
    const downPctExact = homePrice > 0 ? Math.min(100, (downPayment / homePrice) * 100) : 0;
    const pmiApplies = homePrice > 0 && downPayment < homePrice * 0.2;
    const monthlyPmi = pmiApplies ? (principal * pmiRate) / 100 / 12 : 0;
    const totalMonthly = monthlyPI + monthlyTax + monthlyIns + hoaFee + monthlyPmi;
    const totalInterest = Math.max(0, monthlyPI * n - principal);
    const totalTax = propertyTax * loanTerm;
    const totalIns = homeInsurance * loanTerm;
    const totalHoa = hoaFee * n;
    const annualPayment = totalMonthly * 12;
    const startY = startYear > 1900 ? startYear : new Date().getFullYear();
    const payoffIdx = startMonth + Math.max(0, n - 1);
    const payoff = `${MONTHS[payoffIdx % 12]} ${startY + Math.floor(payoffIdx / 12)}`;
    return {
      principal, monthlyPI, monthlyTax, monthlyIns, hoaFee, monthlyPmi, pmiApplies,
      downPctExact, totalMonthly, totalInterest, totalTax, totalIns, totalHoa,
      annualPayment, payoff, monthlyRate, n, startY,
    };
  }, [homePrice, downPayment, loanTerm, interestRate, propertyTax, homeInsurance, hoaFee, pmiRate, startMonth, startYear]);

  const schedule = useMemo(() => {
    const monthlyRows: { label: string; year: number; interest: number; principal: number; balance: number }[] = [];
    let balance = calc.principal;
    let pmiMonths = 0;
    let totalPmi = 0;
    const eightyPct = homePrice * 0.8;
    for (let m = 0; m < calc.n; m++) {
      if (balance <= 0) break;
      const im = balance * calc.monthlyRate;
      const pm = Math.min(balance, calc.monthlyPI - im);
      balance -= pm;
      const idx = startMonth + m;
      const y = calc.startY + Math.floor(idx / 12);
      const mo = idx % 12;
      monthlyRows.push({ label: `${MONTHS[mo]} ${y}`, year: y, interest: im, principal: pm, balance: Math.max(0, balance) });
      // PMI is charged for a month when the balance is still above 80% of the
      // home value after that month's payment; it stops in the month the
      // balance reaches 80%.
      if (calc.pmiApplies && balance > eightyPct) {
        pmiMonths++;
        totalPmi += calc.monthlyPmi;
      }
    }
    const yearlyMap = new Map<number, { label: string; interest: number; principal: number; balance: number }>();
    monthlyRows.forEach((r) => {
      const ex = yearlyMap.get(r.year);
      if (ex) {
        ex.interest += r.interest;
        ex.principal += r.principal;
        ex.balance = r.balance;
      } else {
        yearlyMap.set(r.year, { label: String(r.year), interest: r.interest, principal: r.principal, balance: r.balance });
      }
    });
    const yearlyRows = [...yearlyMap.values()];
    const pmiEndIdx = startMonth + pmiMonths;
    const pmiEnd =
      calc.pmiApplies && pmiMonths > 0
        ? `${MONTHS[pmiEndIdx % 12]} ${calc.startY + Math.floor(pmiEndIdx / 12)}`
        : null;
    return { monthlyRows, yearlyRows, pmiMonths, totalPmi, pmiEnd };
  }, [calc, homePrice, startMonth]);

  const totalCost =
    calc.principal + calc.totalInterest + calc.totalTax + calc.totalIns + calc.totalHoa + schedule.totalPmi;

  // Extra-payment comparison: same loan, with `extraPayment` added to
  // principal every month. Interest saved and the earlier payoff date are
  // the headline numbers; taxes/insurance/HOA/PMI are unchanged.
  const extraSim = useMemo(
    () =>
      simulateMortgage({
        principal: calc.principal,
        annualRatePct: interestRate,
        termMonths: calc.n,
        extraMonthly: extraPayment,
      }),
    [calc.principal, calc.n, interestRate, extraPayment]
  );
  const monthLabel = (offsetMonths: number) => {
    const idx = startMonth + Math.max(0, offsetMonths);
    return `${MONTHS[idx % 12]} ${calc.startY + Math.floor(idx / 12)}`;
  };
  const monthsSaved = Math.max(0, calc.n - extraSim.months);
  const interestSaved = Math.max(0, calc.totalInterest - extraSim.totalInterest);

  // Biweekly comparison: half the monthly principal-and-interest payment
  // every two weeks (26 half-payments a year = 13 monthly payments).
  const biweekly = useMemo(() => {
    const payment = calc.monthlyPI / 2;
    const periodRate = interestRate / 100 / 26;
    let balance = calc.principal;
    let periods = 0;
    let totalInterest = 0;
    while (balance > 0 && periods < 26 * 50) {
      const interest = balance * periodRate;
      totalInterest += interest;
      balance -= Math.min(balance, payment - interest);
      periods++;
    }
    const months = Math.round((periods * 12) / 26);
    return {
      payment,
      periods,
      months,
      totalInterest,
      monthsSaved: Math.max(0, calc.n - months),
      interestSaved: Math.max(0, calc.totalInterest - totalInterest),
    };
  }, [calc.monthlyPI, calc.principal, calc.n, calc.totalInterest, interestRate]);

  const syncDownFromPrice = (price: number) => {
    setHomePrice(price);
    setDownPayment(Math.round(price * (downPaymentPct / 100)));
  };
  const syncDownFromAmount = (amt: number) => {
    setDownPayment(amt);
    if (homePrice > 0) setDownPaymentPct(Math.min(100, Math.round((amt / homePrice) * 100)));
  };
  const syncDownFromPct = (pct: number) => {
    setDownPaymentPct(pct);
    setDownPayment(Math.round(homePrice * (pct / 100)));
  };
  const reset = () => {
    setHomePrice(400000); setDownPayment(80000); setDownPaymentPct(20);
    setLoanTerm(30); setInterestRate(6.5); setPropertyTax(4200);
    setHomeInsurance(1200); setHoaFee(0); setPmiRate(0.5); setExtraPayment(200);
    setStartMonth(new Date().getMonth()); setStartYear(new Date().getFullYear());
  };

  const pct = (v: number) => (calc.totalMonthly > 0 ? ((v / calc.totalMonthly) * 100).toFixed(1) + "%" : "0%");

  const finCalcs = uniqueCalculators.filter((c) => c.categorySlug === "finance" && c.slug !== "mortgage-calculator");
  const dirGroups = (() => {
    const map = new Map<string, typeof finCalcs>();
    for (const c of finCalcs) {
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
        title="Mortgage Calculator with Taxes & Insurance"
        description="Free mortgage calculator with taxes, insurance, PMI and HOA. See your monthly PITI payment, full amortization schedule, and how extra or biweekly payments save interest."
        canonical="/finance/mortgage-calculator"
        breadcrumbs={[
          { name: "Home", url: "/" },
          { name: "Finance", url: "/category/finance" },
          { name: "Mortgage Calculator", url: "/finance/mortgage-calculator" },
        ]}
        faqs={FAQS}
      />

      <div className="max-w-[1200px] mx-auto px-4 md:px-6 lg:px-10 py-5">
        <div className="flex flex-col w-full">
          {/* Breadcrumbs & header */}
          <div className="flex flex-col mb-4">
            <div className="flex items-center gap-1.5 text-[11px] text-ink-soft">
              <Link className="hover:text-primary transition-colors" to="/">Home</Link>
              <span className="opacity-50">/</span>
              <Link className="hover:text-primary transition-colors" to="/category/finance">Financial</Link>
              <span className="opacity-50">/</span>
              <span className="text-ink font-medium">Mortgage Calculator</span>
            </div>
            <h1 className="font-display text-[24px] font-semibold text-ink tracking-tight mt-1">Mortgage Calculator</h1>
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
                <strong className="text-ink">Quick answer:</strong> Estimate your total monthly
                mortgage payment including principal, interest, taxes, and insurance (PITI), PMI
                when it applies, total interest and total cost, the full amortization schedule
                (yearly or monthly), and how much an extra monthly payment saves.
              </p>
              <p className="text-[13px] mt-1.5">
                <Link to="/blog/mortgage-amortization-explained-where-payment-goes" className="text-link hover:underline font-medium">
                  Read the guide: Mortgage Amortization Explained: Where Every Dollar of Your Payment Goes
                </Link>
              </p>
            </div>
          </div>

          {/* Workspace */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-7 flex flex-col gap-4">
              <div className="bg-surface-lowest rounded-xl p-6 shadow-sm">
                <form className="space-y-3" onSubmit={(e) => e.preventDefault()}>
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1.5">
                    <label className="text-[13px] font-medium text-ink flex items-center gap-1.5" htmlFor="mc-price">
                      Home Price
                      <Info size={16} className="text-ink-soft opacity-50" />
                    </label>
                    <div className={wrap}>
                      <span className={affix}>$</span>
                      <input id="mc-price" type="number" min={0} step={1000} value={homePrice}
                        onChange={(e) => syncDownFromPrice(Number(e.target.value))} className={numInput} />
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1.5">
                    <label className="text-[13px] font-medium text-ink flex items-center gap-1.5" htmlFor="mc-down">
                      Down Payment
                      <Info size={16} className="text-ink-soft opacity-50" />
                    </label>
                    <div className="flex items-center gap-2 w-full sm:w-64">
                      <div className={`${wrap} flex-1`}>
                        <span className="px-2 font-numeric text-[14px] text-ink-soft bg-surface-container py-1.5">$</span>
                        <input id="mc-down" type="number" min={0} step={500} value={downPayment}
                          onChange={(e) => syncDownFromAmount(Number(e.target.value))} className={numInput} />
                      </div>
                      <div className={`${wrap} w-20`}>
                        <input type="number" min={0} max={100} step={1} value={downPaymentPct}
                          onChange={(e) => syncDownFromPct(Number(e.target.value))} className={numInput} aria-label="Down payment percent" />
                        <span className="px-1.5 font-numeric text-[14px] text-ink-soft bg-surface-container py-1.5">%</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1.5">
                    <label className="text-[13px] font-medium text-ink" htmlFor="mc-loan">
                      Loan Amount
                    </label>
                    <div className={wrap}>
                      <span className={affix}>$</span>
                      <input id="mc-loan" type="number" value={Math.round(calc.principal)} readOnly tabIndex={-1}
                        className={`${numInput} opacity-70`} aria-label="Loan amount (home price minus down payment)" />
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1.5">
                    <label className="text-[13px] font-medium text-ink">Loan Term</label>
                    <div className="grid grid-cols-4 gap-1 bg-surface-low p-1 rounded-lg w-full sm:w-64">
                      {[30, 20, 15, 10].map((t) => (
                        <button
                          key={t} type="button" onClick={() => setLoanTerm(t)}
                          className={`py-1.5 text-center rounded text-[13px] font-medium transition-colors ${
                            loanTerm === t ? "bg-surface-lowest text-primary font-semibold shadow-sm" : "text-ink-soft hover:text-ink"
                          }`}
                        >
                          {t} yr
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1.5">
                    <label className="text-[13px] font-medium text-ink" htmlFor="mc-start-month">
                      Start Date
                    </label>
                    <div className="flex items-center gap-2 w-full sm:w-64">
                      <select id="mc-start-month" value={startMonth}
                        onChange={(e) => setStartMonth(Number(e.target.value))}
                        className="flex-1 bg-surface-low rounded-lg px-2 py-1.5 font-numeric text-[14px] text-ink focus:outline-none focus:ring-2 focus:ring-primary">
                        {MONTHS.map((m, i) => (
                          <option key={m} value={i}>{m}</option>
                        ))}
                      </select>
                      <div className={`${wrap} w-28`}>
                        <input type="number" min={2026} max={2100} step={1} value={startYear}
                          onChange={(e) => setStartYear(Number(e.target.value))}
                          className={numInput} aria-label="Start year" />
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1.5">
                    <label className="text-[13px] font-medium text-ink flex items-center gap-1.5" htmlFor="mc-rate">
                      Interest Rate (APR)
                      <Info size={16} className="text-ink-soft opacity-50" />
                    </label>
                    <div className={wrap}>
                      <input id="mc-rate" type="number" min={0.1} max={25} step={0.05} value={interestRate}
                        onChange={(e) => setInterestRate(Number(e.target.value))} className={numInput} />
                      <span className={affix}>%</span>
                    </div>
                  </div>

                  <div className="h-px bg-surface-container my-1"></div>

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1.5">
                    <label className="text-[13px] font-medium text-ink" htmlFor="mc-tax">Property Taxes (Annual)</label>
                    <div className={wrap}>
                      <span className={affix}>$</span>
                      <input id="mc-tax" type="number" min={0} step={50} value={propertyTax}
                        onChange={(e) => setPropertyTax(Number(e.target.value))} className={numInput} />
                      <span className="px-2 text-[11px] text-ink-soft bg-surface-container py-1.5">/yr</span>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1.5">
                    <label className="text-[13px] font-medium text-ink flex items-center gap-1.5" htmlFor="mc-pmi">
                      PMI Rate
                      <Info size={16} className="text-ink-soft opacity-50" />
                    </label>
                    <div className={wrap}>
                      <input id="mc-pmi" type="number" min={0} max={5} step={0.05} value={pmiRate}
                        onChange={(e) => setPmiRate(Number(e.target.value))} className={numInput} />
                      <span className={affix}>%</span>
                    </div>
                  </div>
                  {!calc.pmiApplies && (
                    <p className="text-[11px] text-ink-soft text-right -mt-1">PMI not required — your down payment is 20% or more.</p>
                  )}

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1.5">
                    <label className="text-[13px] font-medium text-ink" htmlFor="mc-ins">Homeowners Insurance</label>
                    <div className={wrap}>
                      <span className={affix}>$</span>
                      <input id="mc-ins" type="number" min={0} step={50} value={homeInsurance}
                        onChange={(e) => setHomeInsurance(Number(e.target.value))} className={numInput} />
                      <span className="px-2 text-[11px] text-ink-soft bg-surface-container py-1.5">/yr</span>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1.5">
                    <label className="text-[13px] font-medium text-ink" htmlFor="mc-hoa">HOA Dues</label>
                    <div className={wrap}>
                      <span className={affix}>$</span>
                      <input id="mc-hoa" type="number" min={0} step={10} value={hoaFee}
                        onChange={(e) => setHoaFee(Number(e.target.value))} className={numInput} />
                      <span className="px-2 text-[11px] text-ink-soft bg-surface-container py-1.5">/mo</span>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1.5">
                    <label className="text-[13px] font-medium text-ink" htmlFor="mc-extra">Extra Monthly Payment</label>
                    <div className={wrap}>
                      <span className={affix}>$</span>
                      <input id="mc-extra" type="number" min={0} step={25} value={extraPayment}
                        onChange={(e) => setExtraPayment(Math.max(0, Number(e.target.value)))} className={numInput} />
                      <span className="px-2 text-[11px] text-ink-soft bg-surface-container py-1.5">/mo</span>
                    </div>
                  </div>
                  <p className="text-[11px] text-ink-soft text-right -mt-1">Optional — applied to principal. See the comparison below the results.</p>

                  <div className="flex items-center gap-3 pt-1">
                    <button type="submit"
                      className="flex-1 bg-primary text-white font-display text-[15px] font-semibold py-1.5 px-6 rounded-lg hover:bg-tealbright transition-all flex items-center justify-center gap-1.5 shadow-sm">
                      <Calculator size={18} />
                      Calculate
                    </button>
                    <button type="button" onClick={reset}
                      className="bg-surface-low text-ink-soft hover:text-ink hover:bg-surface-container text-[13px] font-medium py-1.5 px-4 rounded-lg transition-colors">
                      Reset
                    </button>
                  </div>
                </form>
              </div>

              <div className="bg-surface-low rounded-xl p-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-surface-lowest flex items-center justify-center text-primary shrink-0">
                    <Landmark size={20} />
                  </div>
                  <div>
                    <div className="font-display text-[15px] font-semibold text-ink">Conforming Loan Limit</div>
                    <div className="text-[12px] text-ink-soft">Baseline limit is $832,750 for single-family homes in 2026.</div>
                  </div>
                </div>
                <a className="text-[13px] font-medium text-primary hover:underline whitespace-nowrap hidden sm:inline-block" href="#formula-section">View Formula</a>
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-col gap-4">
              <div className="bg-surface-lowest rounded-xl p-6 shadow-sm flex flex-col gap-4" aria-live="polite">
                <div className="flex items-center justify-between border-b border-surface-container pb-2">
                  <span className="text-[13px] font-medium uppercase tracking-wider text-ink-soft">Estimated Payment</span>
                  <span className="text-[11px] text-primary px-1.5 py-0.5 rounded bg-surface-low font-medium">Monthly PITI</span>
                </div>
                <div className="flex flex-col">
                  <div className="flex items-baseline gap-1.5">
                    <span className="font-numeric text-[32px] font-semibold text-primary tracking-tight">{fmt(calc.totalMonthly)}</span>
                    <span className="text-[12px] text-ink-soft">/ month</span>
                  </div>
                  <span className="text-[11px] text-ink-soft mt-1">Includes Principal, Interest, Taxes, and Insurance.</span>
                </div>
                <div className="w-full flex flex-col gap-1.5 pt-1">
                  <div className="w-full h-3 rounded-full bg-surface-container flex overflow-hidden">
                    <div className="bg-primary transition-all duration-300" style={{ width: pct(calc.monthlyPI) }} title="Principal & Interest"></div>
                    <div className="bg-link transition-all duration-300" style={{ width: pct(calc.monthlyTax) }} title="Property Tax"></div>
                    <div className="bg-[#5bb8fe] transition-all duration-300" style={{ width: pct(calc.monthlyIns) }} title="Home Insurance"></div>
                    <div className="bg-[#e8a838] transition-all duration-300" style={{ width: pct(calc.monthlyPmi) }} title="PMI"></div>
                    <div className="bg-[#495167] transition-all duration-300" style={{ width: pct(calc.hoaFee) }} title="HOA Dues"></div>
                  </div>
                  <div className="flex items-center justify-between text-[11px] text-ink-soft">
                    <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-primary inline-block"></span> P&I</span>
                    <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-link inline-block"></span> Tax</span>
                    <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-[#5bb8fe] inline-block"></span> Ins</span>
                    <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-[#e8a838] inline-block"></span> PMI</span>
                    <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-[#495167] inline-block"></span> HOA</span>
                  </div>
                </div>
                <div className="flex flex-col divide-y divide-surface-container text-[12px]">
                  <div className="flex justify-between py-1.5"><span className="text-ink-soft">Principal & Interest</span><span className="font-numeric text-[14px] text-ink">{fmt(calc.monthlyPI)}</span></div>
                  <div className="flex justify-between py-1.5"><span className="text-ink-soft">Property Taxes (Monthly)</span><span className="font-numeric text-[14px] text-ink">{fmt(calc.monthlyTax)}</span></div>
                  <div className="flex justify-between py-1.5"><span className="text-ink-soft">Homeowners Insurance</span><span className="font-numeric text-[14px] text-ink">{fmt(calc.monthlyIns)}</span></div>
                  <div className="flex justify-between py-1.5">
                    <span className="text-ink-soft">PMI</span>
                    {calc.pmiApplies ? (
                      <span className="text-right">
                        <span className="font-numeric text-[14px] text-ink block">{fmt(calc.monthlyPmi)}</span>
                        <span className="text-[11px] text-ink-soft">ends {schedule.pmiEnd} · {schedule.pmiMonths} payments</span>
                      </span>
                    ) : (
                      <span className="font-numeric text-[14px] text-ink">Not required</span>
                    )}
                  </div>
                  <div className="flex justify-between py-1.5"><span className="text-ink-soft">HOA Dues</span><span className="font-numeric text-[14px] text-ink">{fmt(calc.hoaFee)}</span></div>
                </div>
                <div className="bg-surface-low rounded-lg p-4 flex flex-col gap-1.5 text-[12px]">
                  <div className="flex justify-between"><span className="text-ink-soft">Total Loan Amount</span><span className="font-numeric text-ink font-semibold">{fmt(calc.principal, 0)}</span></div>
                  <div className="flex justify-between"><span className="text-ink-soft">Down Payment</span><span className="font-numeric text-ink font-semibold">{fmt(downPayment, 0)}</span></div>
                  <div className="flex justify-between"><span className="text-ink-soft">Down Payment %</span><span className="font-numeric text-ink font-semibold">{calc.downPctExact.toFixed(2)}%</span></div>
                  <div className="flex justify-between"><span className="text-ink-soft">Total Interest Paid</span><span className="font-numeric text-ink font-semibold">{fmt(calc.totalInterest, 0)}</span></div>
                  <div className="flex justify-between"><span className="text-ink-soft">Total Tax Paid</span><span className="font-numeric text-ink font-semibold">{fmt(calc.totalTax, 0)}</span></div>
                  <div className="flex justify-between"><span className="text-ink-soft">Total Home Insurance</span><span className="font-numeric text-ink font-semibold">{fmt(calc.totalIns, 0)}</span></div>
                  <div className="flex justify-between"><span className="text-ink-soft">Total PMI Paid</span><span className="font-numeric text-ink font-semibold">{calc.pmiApplies ? fmt(schedule.totalPmi, 0) : "Not required"}</span></div>
                  <div className="flex justify-between"><span className="text-ink-soft">Annual Payment Amount</span><span className="font-numeric text-ink font-semibold">{fmt(calc.annualPayment, 0)}</span></div>
                  <div className="flex justify-between"><span className="text-ink-soft">Total Cost of Loan</span><span className="font-numeric text-ink font-semibold">{fmt(totalCost, 0)}</span></div>
                  <div className="flex justify-between"><span className="text-ink-soft">Estimated Payoff</span><span className="font-numeric text-ink font-semibold">{calc.payoff}</span></div>
                </div>
                <button
                  type="button" onClick={() => setShowAmort((v) => !v)}
                  className="w-full bg-surface-container hover:bg-surface-high text-ink text-[13px] font-medium py-1.5 rounded-lg transition-colors flex items-center justify-center gap-1.5"
                >
                  <Table size={18} />
                  <span>{showAmort ? "Hide Amortization Schedule" : "View Amortization Schedule"}</span>
                </button>
              </div>

              <div className="bg-surface-lowest rounded-xl p-4 shadow-sm">
                <div className="font-display text-[15px] font-semibold text-ink mb-1 flex items-center gap-1.5">
                  <LayoutGrid size={18} className="text-primary" />
                  Related Financial Tools
                </div>
                <ul className="flex flex-col text-[12px]">
                  {RELATED.map((r) => (
                    <li key={r.slug}>
                      <Link to={`/finance/${r.slug}`} className="text-link hover:text-link-dark hover:underline flex items-center justify-between py-1">
                        <span>{r.name}</span>
                        <ChevronRight size={16} className="opacity-40" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Extra-payment comparison + total cost breakdown */}
          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
            <div className="bg-surface-lowest rounded-xl p-6 shadow-sm">
              <h2 className="font-display text-[18px] font-semibold text-ink mb-1">Extra Payment Comparison</h2>
              <p className="text-[14px] text-ink-soft mb-4">
                Paying an extra {fmt(extraPayment, 0)} a month toward principal, on top of the
                required payment:
              </p>
              <div className="flex flex-col divide-y divide-surface-container text-[12px]">
                <div className="flex justify-between py-1.5"><span className="text-ink-soft">Payoff without extra payments</span><span className="font-numeric text-[14px] text-ink font-semibold">{calc.payoff}</span></div>
                <div className="flex justify-between py-1.5"><span className="text-ink-soft">Payoff with extra {fmt(extraPayment, 0)}/month</span><span className="font-numeric text-[14px] text-ink font-semibold">{extraPayment > 0 ? monthLabel(extraSim.months - 1) : calc.payoff}</span></div>
                <div className="flex justify-between py-1.5"><span className="text-ink-soft">Time saved</span><span className="font-numeric text-[14px] text-ink font-semibold">{monthsSaved > 0 ? `${Math.floor(monthsSaved / 12)} years ${monthsSaved % 12} months (${monthsSaved} payments)` : "—"}</span></div>
                <div className="flex justify-between py-1.5"><span className="text-ink-soft">Total interest without extra payments</span><span className="font-numeric text-[14px] text-ink font-semibold">{fmt(calc.totalInterest, 0)}</span></div>
                <div className="flex justify-between py-1.5"><span className="text-ink-soft">Total interest with extra payments</span><span className="font-numeric text-[14px] text-ink font-semibold">{fmt(extraSim.totalInterest, 0)}</span></div>
                <div className="flex justify-between py-1.5"><span className="text-ink-soft">Interest saved</span><span className="font-numeric text-[14px] text-primary font-semibold">{fmt(interestSaved, 0)}</span></div>
              </div>
              <p className="text-[12px] text-ink-soft mt-3">
                Assumes the extra amount is applied to principal every month from the first
                payment, with no prepayment penalty. Property taxes, insurance and HOA dues
                continue after payoff and are not counted as saved.
              </p>
              <h3 className="font-display text-[15px] font-semibold text-ink mt-5 mb-1">Biweekly Payments</h3>
              <p className="text-[14px] text-ink-soft mb-3">
                Paying half the monthly principal-and-interest amount every two weeks adds up
                to 26 half-payments a year — one full extra payment annually:
              </p>
              <div className="flex flex-col divide-y divide-surface-container text-[12px]">
                <div className="flex justify-between py-1.5"><span className="text-ink-soft">Biweekly payment (principal &amp; interest)</span><span className="font-numeric text-[14px] text-ink font-semibold">{fmt(biweekly.payment)}</span></div>
                <div className="flex justify-between py-1.5"><span className="text-ink-soft">Payoff with biweekly payments</span><span className="font-numeric text-[14px] text-ink font-semibold">{monthLabel(biweekly.months - 1)}</span></div>
                <div className="flex justify-between py-1.5"><span className="text-ink-soft">Time saved vs monthly</span><span className="font-numeric text-[14px] text-ink font-semibold">{biweekly.monthsSaved > 0 ? `${Math.floor(biweekly.monthsSaved / 12)} years ${biweekly.monthsSaved % 12} months` : "—"}</span></div>
                <div className="flex justify-between py-1.5"><span className="text-ink-soft">Interest saved vs monthly</span><span className="font-numeric text-[14px] text-primary font-semibold">{fmt(biweekly.interestSaved, 0)}</span></div>
              </div>
              <p className="text-[12px] text-ink-soft mt-3">
                Taxes, insurance, PMI and HOA are still billed monthly; the biweekly figure
                covers principal and interest only. Confirm your lender credits biweekly
                payments as they arrive rather than holding them until month-end.
              </p>
            </div>
            <div className="bg-surface-lowest rounded-xl p-6 shadow-sm">
              <h2 className="font-display text-[18px] font-semibold text-ink mb-1">Total Cost Breakdown</h2>
              <p className="text-[14px] text-ink-soft mb-4">
                What the loan costs over the full {loanTerm}-year term, without extra payments.
                Taxes and insurance are held at today&apos;s amounts.
              </p>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-[12px]">
                  <thead className="bg-surface-container text-[13px] font-medium text-ink">
                    <tr>
                      <th className="py-1.5 px-4 rounded-l">Item</th>
                      <th className="py-1.5 px-4 text-right">Total</th>
                      <th className="py-1.5 px-4 text-right rounded-r">Share</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-surface-container font-numeric text-[14px]">
                    {[
                      ["Principal (loan amount)", calc.principal],
                      ["Interest", calc.totalInterest],
                      ["Property taxes", calc.totalTax],
                      ["Homeowners insurance", calc.totalIns],
                      ...(calc.pmiApplies ? [["PMI", schedule.totalPmi] as [string, number]] : []),
                      ...(calc.totalHoa > 0 ? [["HOA dues", calc.totalHoa] as [string, number]] : []),
                    ].map(([label, value]) => (
                      <tr key={label as string}>
                        <td className="py-1.5 px-4 font-medium text-ink">{label}</td>
                        <td className="py-1.5 px-4 text-right text-ink-soft">{fmt(value as number, 0)}</td>
                        <td className="py-1.5 px-4 text-right text-ink-soft">{totalCost > 0 ? (((value as number) / totalCost) * 100).toFixed(1) + "%" : "—"}</td>
                      </tr>
                    ))}
                    <tr className="bg-surface-low font-semibold">
                      <td className="py-1.5 px-4 text-ink">Total cost of loan</td>
                      <td className="py-1.5 px-4 text-right text-ink">{fmt(totalCost, 0)}</td>
                      <td className="py-1.5 px-4 text-right text-ink">100%</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p className="text-[12px] text-ink-soft mt-3">
                The down payment ({fmt(downPayment, 0)}) is not included — this is the cost of
                borrowing, not the price of the home.
              </p>
            </div>
          </div>

          {showAmort && (
            <div className="mt-6 bg-surface-lowest rounded-xl p-6 shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                <div>
                  <h2 className="font-display text-[18px] font-semibold text-ink">Amortization Schedule</h2>
                  <p className="text-[12px] text-ink-soft">Full loan term from your start date — yearly or month by month.</p>
                </div>
                <div className="flex items-center gap-2">
                  <div className="grid grid-cols-2 gap-1 bg-surface-low p-1 rounded-lg">
                    {(["annual", "monthly"] as const).map((v) => (
                      <button
                        key={v} type="button" onClick={() => setAmortView(v)}
                        className={`py-1 px-3 text-center rounded text-[13px] font-medium transition-colors capitalize ${
                          amortView === v ? "bg-surface-lowest text-primary font-semibold shadow-sm" : "text-ink-soft hover:text-ink"
                        }`}
                      >
                        {v}
                      </button>
                    ))}
                  </div>
                  <button type="button" className="text-ink-soft hover:text-ink" onClick={() => setShowAmort(false)} aria-label="Close">
                    <X size={20} />
                  </button>
                </div>
              </div>
              <div className={amortView === "monthly" ? "overflow-auto max-h-[480px]" : "overflow-x-auto"}>
                <table className="w-full text-left text-[12px]">
                  <thead className="bg-surface-container text-[13px] font-medium text-ink sticky top-0">
                    <tr>
                      <th className="py-1.5 px-4 rounded-l">{amortView === "annual" ? "Year" : "Month"}</th>
                      <th className="py-1.5 px-4 text-right">Interest Paid</th>
                      <th className="py-1.5 px-4 text-right">Principal Paid</th>
                      <th className="py-1.5 px-4 text-right rounded-r">Ending Balance</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-surface-container font-numeric text-[14px]">
                    {(amortView === "annual" ? schedule.yearlyRows : schedule.monthlyRows).map((r, i) => (
                      <tr key={r.label} className={i % 2 === 1 ? "bg-surface-low" : ""}>
                        <td className="py-1.5 px-4 font-medium text-ink">{r.label}</td>
                        <td className="py-1.5 px-4 text-right text-ink-soft">{fmt(r.interest, 0)}</td>
                        <td className="py-1.5 px-4 text-right text-ink-soft">{fmt(r.principal, 0)}</td>
                        <td className="py-1.5 px-4 text-right font-semibold text-ink">{fmt(r.balance, 0)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          <EmbedSnippet name="Mortgage Calculator" categorySlug="finance" slug="mortgage-calculator" defaultHeight={760} />

          <div className="mt-8 grid grid-cols-1 md:grid-cols-12 gap-6 items-start" id="formula-section">
            <div className="md:col-span-7 bg-surface-lowest rounded-xl p-6 shadow-sm">
              <h2 className="font-display text-[18px] font-semibold text-ink mb-1">Mortgage Formula Mechanics</h2>
              <p className="text-[14px] text-ink-soft mb-4">
                Standard fixed-rate mortgages use the standard amortization formula to determine the fixed monthly principal and interest:
              </p>
              <div className="bg-surface-low p-4 rounded-lg font-numeric text-[14px] text-ink text-center mb-4">
                M = P × [ i(1 + i)<sup>n</sup> ] ÷ [ (1 + i)<sup>n</sup> − 1 ]
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[12px]">
                <div className="flex gap-1.5"><strong className="font-numeric text-primary">M:</strong><span className="text-ink-soft">Total monthly mortgage payment</span></div>
                <div className="flex gap-1.5"><strong className="font-numeric text-primary">P:</strong><span className="text-ink-soft">Principal loan amount (Price minus Down payment)</span></div>
                <div className="flex gap-1.5"><strong className="font-numeric text-primary">i:</strong><span className="text-ink-soft">Monthly interest rate (Annual rate ÷ 12)</span></div>
                <div className="flex gap-1.5"><strong className="font-numeric text-primary">n:</strong><span className="text-ink-soft">Total count of monthly payments (Years × 12)</span></div>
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
          <LazyGuideSections slug="mortgage-calculator" />

          <TrustBlock
            sources={sourcesForCalculator("mortgage-calculator", "finance")}
            disclaimer="This calculator is an educational estimate, not a loan offer or financial advice. Confirm rates, taxes, insurance, and PMI with your lender before borrowing."
          />

          <div className="mt-8 pt-6 border-t border-surface-container">
            <h3 className="font-display text-[18px] font-semibold text-ink mb-4">More Financial Tools on TheCalculator.us</h3>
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

export default MortgageCalculator;
