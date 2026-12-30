import { CalculatorConfig } from "@/components/CalculatorTemplate";

const dtSubcategoryMap: Record<string, string> = {
  "age-calculator": "Age Calculators",
  "chronological-age-calculator": "Age Calculators",
  "date-difference-calculator": "Date Calculators",
  "date-calculator": "Date Calculators",
  "days-between-dates-calculator": "Date Calculators",
  "add-subtract-days-calculator": "Date Calculators",
  "due-date-calculator": "Date Calculators",
  "time-duration-calculator": "Time Calculators",
  "business-days-calculator": "Work & Business",
  "work-hours-calculator": "Work & Business",
  "retirement-date-calculator": "Work & Business",
  "time-zone-converter": "Time Zones",
  "countdown-calculator": "Countdown & Tracking",
  "week-number-calculator": "Date Calculators",
};


const dtRelated = (exclude: string) => [
  { name: "Age Calculator", slug: "age-calculator", icon: "clock", category: "datetime" },
  { name: "Date Difference", slug: "date-difference-calculator", icon: "clock", category: "datetime" },
  { name: "Business Days", slug: "business-days-calculator", icon: "clock", category: "datetime" },
  { name: "Countdown", slug: "countdown-calculator", icon: "clock", category: "datetime" },
].filter((c) => c.slug !== exclude);


// --- UTC calendar helpers (DST-proof: all maths on whole day numbers) ---
const DAY_MS = 86400000;
const MONTH_NAMES = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const DAY_NAMES = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const isLeapYear = (y: number) => (y % 4 === 0 && y % 100 !== 0) || y % 400 === 0;
const daysInMonth = (y: number, m: number) =>
  [31, isLeapYear(y) ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31][m - 1];
const isValidYMD = (y: number, m: number, d: number) =>
  Number.isInteger(y) && Number.isInteger(m) && Number.isInteger(d) &&
  y >= 1 && y <= 9999 && m >= 1 && m <= 12 && d >= 1 && d <= daysInMonth(y, m);
const dayNum = (y: number, m: number, d: number) => Math.round(Date.UTC(y, m - 1, d) / DAY_MS);
const fromDayNum = (n: number) => {
  const dt = new Date(n * DAY_MS);
  return { y: dt.getUTCFullYear(), m: dt.getUTCMonth() + 1, d: dt.getUTCDate(), dow: dt.getUTCDay() };
};
const fmtDayNum = (n: number) => {
  const p = fromDayNum(n);
  return `${DAY_NAMES[p.dow]}, ${MONTH_NAMES[p.m - 1]} ${p.d}, ${p.y}`;
};
const invalidDateResult = [
  { label: "Error", value: "Invalid date \u2014 please check the day, month and year", highlight: true },
];
const nthWeekdayOfMonth = (y: number, m: number, dow: number, nth: number) => {
  const first = dayNum(y, m, 1);
  return first + ((dow - fromDayNum(first).dow + 7) % 7) + (nth - 1) * 7;
};
const lastWeekdayOfMonth = (y: number, m: number, dow: number) => {
  const last = dayNum(y, m, daysInMonth(y, m));
  return last - ((fromDayNum(last).dow - dow + 7) % 7);
};
// US federal holidays as observed day numbers (fixed-date holidays falling
// on a weekend shift to the nearest weekday: Saturday -> Friday before,
// Sunday -> Monday after).
const federalHolidaySet = (fromYear: number, toYear: number) => {
  const set = new Set<number>();
  for (let y = fromYear; y <= toYear; y++) {
    const fixed: [number, number][] = [[1, 1], [7, 4], [11, 11], [12, 25]];
    if (y >= 2021) fixed.push([6, 19]); // Juneteenth, federal since 2021
    for (const [m, d] of fixed) {
      let n = dayNum(y, m, d);
      const dow = fromDayNum(n).dow;
      if (dow === 6) n -= 1;
      else if (dow === 0) n += 1;
      set.add(n);
    }
    set.add(nthWeekdayOfMonth(y, 1, 1, 3)); // Martin Luther King Jr. Day
    set.add(nthWeekdayOfMonth(y, 2, 1, 3)); // Presidents Day
    set.add(lastWeekdayOfMonth(y, 5, 1)); // Memorial Day
    set.add(nthWeekdayOfMonth(y, 9, 1, 1)); // Labor Day
    set.add(nthWeekdayOfMonth(y, 10, 1, 2)); // Columbus Day
    set.add(nthWeekdayOfMonth(y, 11, 4, 4)); // Thanksgiving
  }
  return set;
};
// Add calendar months to a day number, clamping the day to the target
// month's length (Jan 31 + 1 month = Feb 28/29).
const addMonthsToDayNum = (n: number, months: number) => {
  const p = fromDayNum(n);
  const total = p.y * 12 + (p.m - 1) + months;
  const y = Math.floor(total / 12);
  const m = (total % 12) + 1;
  return dayNum(y, m, Math.min(p.d, daysInMonth(y, m)));
};

const _datetimeCalculators: CalculatorConfig[] = [
  {
    slug: "age-calculator", name: "Age Calculator", category: "Date & Time", categorySlug: "datetime",
    description: "Calculate your exact age in years, months, days, hours, and minutes from your date of birth.",
    metaDescription: "Free age calculator. Find your exact age in years, months, days from your birthday.",
    icon: "clock",
    inputs: [
      { id: "birthYear", label: "Birth Year", type: "number", defaultValue: 1990, min: 1900, max: 2030 },
      { id: "birthMonth", label: "Birth Month (1-12)", type: "number", defaultValue: 6, min: 1, max: 12 },
      { id: "birthDay", label: "Birth Day (1-31)", type: "number", defaultValue: 15, min: 1, max: 31 },
    ],
    calculate: (v) => {
      const bd = new Date(v.birthYear, v.birthMonth - 1, v.birthDay);
      const now = new Date();
      let years = now.getFullYear() - bd.getFullYear();
      let months = now.getMonth() - bd.getMonth();
      let days = now.getDate() - bd.getDate();
      if (days < 0) { months--; days += new Date(now.getFullYear(), now.getMonth(), 0).getDate(); }
      if (months < 0) { years--; months += 12; }
      const totalDays = Math.floor((now.getTime() - bd.getTime()) / 86400000);
      const totalWeeks = Math.floor(totalDays / 7);
      const nextBd = new Date(now.getFullYear(), v.birthMonth - 1, v.birthDay);
      if (nextBd <= now) nextBd.setFullYear(nextBd.getFullYear() + 1);
      const daysUntil = Math.ceil((nextBd.getTime() - now.getTime()) / 86400000);
      return [
        { label: "Age", value: `${years} years, ${months} months, ${days} days`, highlight: true },
        { label: "Total Days", value: totalDays.toLocaleString() },
        { label: "Total Weeks", value: totalWeeks.toLocaleString() },
        { label: "Next Birthday In", value: `${daysUntil} days` },
      ];
    },
    formula: { expression: "Age = Current Date − Birth Date", variables: ["Accounts for month/day differences"] },
    howToUse: "Enter your birth date to find your exact age and time until your next birthday.",
    faqs: [{ question: "Is this exact?", answer: "Yes, it accounts for varying month lengths and leap years." }],
    relatedCalcs: dtRelated("age-calculator"),
  },
  {
    slug: "date-difference-calculator", name: "Date Difference Calculator", category: "Date & Time", categorySlug: "datetime",
    description: "Calculate the exact number of days, weeks, and months between any two dates.",
    metaDescription: "Free date difference calculator. Find days, weeks, and months between two dates.",
    icon: "clock",
    inputs: [
      { id: "y1", label: "Start Year", type: "number", defaultValue: 2024, min: 1900 },
      { id: "m1", label: "Start Month", type: "number", defaultValue: 1, min: 1, max: 12 },
      { id: "d1", label: "Start Day", type: "number", defaultValue: 1, min: 1, max: 31 },
      { id: "y2", label: "End Year", type: "number", defaultValue: 2025, min: 1900 },
      { id: "m2", label: "End Month", type: "number", defaultValue: 1, min: 1, max: 12 },
      { id: "d2", label: "End Day", type: "number", defaultValue: 1, min: 1, max: 31 },
    ],
    calculate: (v) => {
      const d1 = new Date(v.y1, v.m1 - 1, v.d1);
      const d2 = new Date(v.y2, v.m2 - 1, v.d2);
      const diff = Math.abs(d2.getTime() - d1.getTime());
      const days = Math.floor(diff / 86400000);
      const weeks = Math.floor(days / 7);
      const months = Math.round(days / 30.44);
      const hours = days * 24;
      return [
        { label: "Days", value: days.toLocaleString(), highlight: true },
        { label: "Weeks", value: `${weeks} weeks, ${days % 7} days` },
        { label: "Months (approx)", value: `${months}` },
        { label: "Hours", value: hours.toLocaleString() },
      ];
    },
    formula: { expression: "Difference = |Date2 − Date1|", variables: ["Absolute difference in milliseconds, converted"] },
    howToUse: "Enter two dates to find the exact difference between them.",
    faqs: [{ question: "Does it include the end date?", answer: "No, it counts the days between the two dates, not including the end date." },
      { question: "Why does a one-year span sometimes show 366 days?", answer: "Leap years. If February 29 falls inside your date range, the span gains a day — January 1, 2024 to January 1, 2025 is 366 days, while the same span in 2025-2026 is 365." },
      { question: "Does the order of the dates matter?", answer: "No. The calculator uses the absolute difference, so entering the later date first gives the same result." }],
    relatedCalcs: dtRelated("date-difference-calculator"),
  },
  {
    slug: "days-between-dates-calculator", name: "Days Between Dates Calculator", category: "Date & Time", categorySlug: "datetime",
    description: "Find the exact number of calendar days between two dates.",
    metaDescription: "Calculate days between two dates. Free days between dates calculator.",
    icon: "clock",
    inputs: [
      { id: "y1", label: "From Year", type: "number", defaultValue: 2025, min: 1900 },
      { id: "m1", label: "From Month", type: "number", defaultValue: 1, min: 1, max: 12 },
      { id: "d1", label: "From Day", type: "number", defaultValue: 1, min: 1, max: 31 },
      { id: "y2", label: "To Year", type: "number", defaultValue: 2025, min: 1900 },
      { id: "m2", label: "To Month", type: "number", defaultValue: 12, min: 1, max: 12 },
      { id: "d2", label: "To Day", type: "number", defaultValue: 31, min: 1, max: 31 },
    ],
    calculate: (v) => {
      const d1 = new Date(v.y1, v.m1 - 1, v.d1);
      const d2 = new Date(v.y2, v.m2 - 1, v.d2);
      const days = Math.round((d2.getTime() - d1.getTime()) / 86400000);
      return [
        { label: "Days Between", value: `${Math.abs(days)}`, highlight: true },
        { label: "Weeks", value: `${Math.floor(Math.abs(days) / 7)}` },
        { label: "Direction", value: days >= 0 ? "Forward" : "Backward" },
      ];
    },
    formula: { expression: "Days = (Date2 − Date1) / 86400000", variables: ["Difference in milliseconds ÷ ms per day"] },
    howToUse: "Enter two dates to find the number of days between them.",
    faqs: [{ question: "Is this the same as date difference?", answer: "Yes, this is a simplified version focused on day count." },
      { question: "Does the count include both the start and end dates?", answer: "No. The result is the difference between the dates: 1 January to 2 January is 1 day. If you need an inclusive count that includes both endpoints, add 1 to the result." },
      { question: "How are leap years handled?", answer: "The calculator uses real calendar dates, so 29 February is counted automatically. From 1 January 2024 to 1 January 2025 is 366 days because 2024 was a leap year." }],
    relatedCalcs: dtRelated("days-between-dates-calculator"),
  },
  {
    slug: "time-duration-calculator", name: "Time Duration Calculator", category: "Date & Time", categorySlug: "datetime",
    description: "Calculate the duration between two times in hours, minutes, and seconds.",
    metaDescription: "Free time duration calculator. Find hours and minutes between two times.",
    icon: "clock",
    inputs: [
      { id: "h1", label: "Start Hour (0-23)", type: "number", defaultValue: 9, min: 0, max: 23 },
      { id: "min1", label: "Start Minute", type: "number", defaultValue: 0, min: 0, max: 59 },
      { id: "h2", label: "End Hour (0-23)", type: "number", defaultValue: 17, min: 0, max: 23 },
      { id: "min2", label: "End Minute", type: "number", defaultValue: 30, min: 0, max: 59 },
    ],
    calculate: (v) => {
      let totalMin = (v.h2 * 60 + v.min2) - (v.h1 * 60 + v.min1);
      if (totalMin < 0) totalMin += 1440;
      const hours = Math.floor(totalMin / 60);
      const mins = totalMin % 60;
      return [
        { label: "Duration", value: `${hours}h ${mins}m`, highlight: true },
        { label: "Total Minutes", value: `${totalMin}` },
        { label: "Decimal Hours", value: (totalMin / 60).toFixed(2) },
      ];
    },
    formula: { expression: "Duration = End Time − Start Time", variables: ["Wraps around midnight if needed"] },
    howToUse: "Enter start and end times in 24-hour format to calculate the duration.",
    faqs: [{ question: "What about overnight?", answer: "If end is before start, it assumes overnight and adds 24 hours." },
      { question: "How do I convert the result to decimal hours?", answer: "Divide total minutes by 60. A duration of 510 minutes is 510 ÷ 60 = 8.50 decimal hours — not 8.30, which is a common payroll mistake." },
      { question: "What if my time span is longer than 24 hours?", answer: "This calculator assumes at most one midnight crossing. For multi-day spans, use the days between dates calculator instead." }],
    relatedCalcs: dtRelated("time-duration-calculator"),
  },
  {
    slug: "business-days-calculator", name: "Business Days Calculator", category: "Date & Time", categorySlug: "datetime",
    description: "Count business days between two dates excluding weekends and optionally US federal holidays, or add and subtract business days from a start date.",
    metaDescription: "Free business days calculator. Count weekdays between two dates, exclude US federal holidays, or add and subtract business days from any start date.",
    seoTitle: "Business Days Calculator \u2014 Add Days & Holidays",
    icon: "clock",
    inputs: [
      { id: "mode", label: "Mode", type: "select", defaultValue: 0, options: [
        { value: 0, label: "Count business days between two dates" },
        { value: 1, label: "Add / subtract business days" },
      ]},
      { id: "y1", label: "Start Year", type: "number", defaultValue: 2025, min: 1900, max: 2100 },
      { id: "m1", label: "Start Month", type: "number", defaultValue: 1, min: 1, max: 12 },
      { id: "d1", label: "Start Day", type: "number", defaultValue: 6, min: 1, max: 31 },
      { id: "y2", label: "End Year (count mode)", type: "number", defaultValue: 2025, min: 1900, max: 2100 },
      { id: "m2", label: "End Month (count mode)", type: "number", defaultValue: 1, min: 1, max: 12 },
      { id: "d2", label: "End Day (count mode)", type: "number", defaultValue: 31, min: 1, max: 31 },
      { id: "excludeHolidays", label: "Exclude US federal holidays?", type: "select", defaultValue: 0, options: [
        { value: 0, label: "No \u2014 weekends only" },
        { value: 1, label: "Yes \u2014 weekends + federal holidays" },
      ]},
      { id: "direction", label: "Direction (add mode)", type: "select", defaultValue: 0, options: [
        { value: 0, label: "Add business days" },
        { value: 1, label: "Subtract business days" },
      ]},
      { id: "n", label: "Business days to add/subtract (add mode)", type: "number", defaultValue: 10, min: 0, max: 26000 },
    ],
    calculate: (v) => {
      const y1 = Math.round(v.y1), m1 = Math.round(v.m1), d1 = Math.round(v.d1);
      if (!isValidYMD(y1, m1, d1)) return invalidDateResult;
      const start = dayNum(y1, m1, d1);
      const excludeHolidays = v.excludeHolidays === 1;
      const isBusinessDay = (n: number, holidays: Set<number> | null) => {
        const dow = fromDayNum(n).dow;
        return dow !== 0 && dow !== 6 && !(holidays && holidays.has(n));
      };
      if (v.mode === 1) {
        const count = Math.round(Math.abs(v.n));
        if (count > 26000) {
          return [{ label: "Error", value: "Range too large \u2014 keep it under 26,000 business days (about 100 years)", highlight: true }];
        }
        const dir = v.direction === 1 ? -1 : 1;
        const yearSpan = Math.ceil(count / 260) + 2;
        const holidays = excludeHolidays ? federalHolidaySet(y1 - yearSpan, y1 + yearSpan) : null;
        let cur = start;
        let remaining = count;
        while (remaining > 0) {
          cur += dir;
          if (isBusinessDay(cur, holidays)) remaining--;
        }
        return [
          { label: "Result Date", value: fmtDayNum(cur), highlight: true },
          { label: "Day of Week", value: DAY_NAMES[fromDayNum(cur).dow] },
          { label: dir > 0 ? "Business Days Added" : "Business Days Subtracted", value: `${count}` },
          { label: "Calendar Days Moved", value: `${Math.abs(cur - start)}` },
        ];
      }
      const y2 = Math.round(v.y2), m2 = Math.round(v.m2), d2 = Math.round(v.d2);
      if (!isValidYMD(y2, m2, d2)) return invalidDateResult;
      const end = dayNum(y2, m2, d2);
      const lo = Math.min(start, end);
      const hi = Math.max(start, end);
      const total = hi - lo + 1; // inclusive of both endpoints
      if (total > 36600) {
        return [{ label: "Error", value: "Range too large \u2014 keep it under 100 years", highlight: true }];
      }
      const holidays = excludeHolidays
        ? federalHolidaySet(fromDayNum(lo).y - 1, fromDayNum(hi).y + 1)
        : null;
      let bizDays = 0;
      let weekendDays = 0;
      let holidayDays = 0;
      const loDow = fromDayNum(lo).dow;
      for (let i = 0; i < total; i++) {
        const dow = (loDow + i) % 7;
        if (dow === 0 || dow === 6) weekendDays++;
        else if (holidays && holidays.has(lo + i)) holidayDays++;
        else bizDays++;
      }
      const rows = [
        { label: "Business Days", value: `${bizDays}`, highlight: true },
        { label: "Weekend Days", value: `${weekendDays}`, highlight: false },
      ];
      if (excludeHolidays) {
        rows.push({ label: "US Federal Holidays Excluded", value: `${holidayDays}`, highlight: false });
      }
      rows.push(
        { label: "Total Calendar Days (inclusive)", value: `${total}`, highlight: false },
        { label: "Work Weeks", value: `${(bizDays / 5).toFixed(1)}`, highlight: false },
      );
      return rows;
    },
    formula: { expression: "Count Mon-Fri days, optionally minus US federal holidays", variables: ["Both endpoints counted (inclusive)", "Observed-date rule applied to fixed-date holidays"] },
    howToUse: "Count mode: enter start and end dates (order does not matter) and choose whether to exclude US federal holidays. Add mode: enter a start date, direction, and how many business days to move.",
    faqs: [{ question: "How many days until June 6th without weekends?", answer: "Count only Monday to Friday between today and June 6, excluding Saturdays and Sundays. Enter today as the start date and June 6 as the end date above; the result is the weekday count, and you can also exclude US federal holidays." },
      { question: "Does it exclude holidays?", answer: "Only if you choose \u2018Yes \u2014 weekends + federal holidays\u2019. It then excludes the 11 US federal holidays, using the observed date when a fixed-date holiday falls on a weekend (for example, Independence Day on a Saturday is observed on Friday July 3). State and company holidays are not included." },
      { question: "Does the count include the start and end dates?", answer: "Yes \u2014 both endpoints count if they are business days, and the total calendar days figure is inclusive too, so business + weekend + excluded holidays always adds up to the total. From Monday January 6 to Friday January 31, 2025, that is 20 business days, 6 weekend days, and 26 calendar days in total. Entering the dates in reverse order gives the same result." },
      { question: "How does add/subtract mode work?", answer: "It steps forward or backward from the start date counting only business days, so adding 10 business days to Monday January 6, 2025 lands on Monday January 20, 2025 \u2014 or Tuesday January 21 if federal holidays are excluded, because January 20 is Martin Luther King Jr. Day. The start date itself is not counted." },
      { question: "How are work weeks calculated?", answer: "Work weeks are business days divided by 5. Twenty business days equals 4.0 work weeks. It is a simple conversion, not a count of calendar weeks, so a span starting mid-week still converts cleanly." },
    ],
    relatedCalcs: dtRelated("business-days-calculator"),
  },
  {
    slug: "work-hours-calculator", name: "Work Hours Calculator", category: "Date & Time", categorySlug: "datetime",
    description: "Calculate total work hours and pay for a given period based on daily hours and hourly rate.",
    metaDescription: "Free work hours calculator. Track weekly work hours and calculate pay.",
    icon: "clock",
    inputs: [
      { id: "hoursPerDay", label: "Hours per Day", type: "number", defaultValue: 8, step: 0.5 },
      { id: "daysPerWeek", label: "Days per Week", type: "number", defaultValue: 5, min: 1, max: 7 },
      { id: "weeks", label: "Number of Weeks", type: "number", defaultValue: 4, min: 1 },
      { id: "rate", label: "Hourly Rate ($)", type: "number", defaultValue: 25, step: 0.5 },
    ],
    calculate: (v) => {
      const weeklyHours = v.hoursPerDay * v.daysPerWeek;
      const totalHours = weeklyHours * v.weeks;
      const totalPay = totalHours * v.rate;
      return [
        { label: "Total Hours", value: `${totalHours}`, highlight: true },
        { label: "Weekly Hours", value: `${weeklyHours}` },
        { label: "Total Pay", value: `$${totalPay.toLocaleString()}` },
        { label: "Weekly Pay", value: `$${(weeklyHours * v.rate).toLocaleString()}` },
      ];
    },
    formula: { expression: "Total = Hours/Day × Days/Week × Weeks", variables: ["Pay = Total Hours × Rate"] },
    howToUse: "Enter your daily hours, workdays per week, number of weeks, and hourly rate.",
    faqs: [{ question: "Does this include overtime?", answer: "No. For overtime, use a separate overtime calculator." },
      { question: "Are unpaid breaks deducted?", answer: "No. Enter your net hours worked, after unpaid breaks — a 9-hour shift with a 1-hour unpaid lunch should be entered as 8 hours per day." },
      { question: "Is the pay figure gross or net?", answer: "Gross. It is total hours × hourly rate, before tax and other deductions." }],
    relatedCalcs: dtRelated("work-hours-calculator"),
  },
  {
    slug: "time-zone-converter", name: "Time Zone Converter", category: "Date & Time", categorySlug: "datetime",
    description: "Convert time between different UTC offset time zones.",
    metaDescription: "Free time zone converter. Convert times between UTC offset zones.",
    icon: "clock",
    inputs: [
      { id: "hour", label: "Hour (0-23)", type: "number", defaultValue: 12, min: 0, max: 23 },
      { id: "minute", label: "Minute", type: "number", defaultValue: 0, min: 0, max: 59 },
      { id: "fromOffset", label: "From UTC Offset", type: "number", defaultValue: -5, min: -12, max: 14 },
      { id: "toOffset", label: "To UTC Offset", type: "number", defaultValue: 1, min: -12, max: 14 },
    ],
    calculate: (v) => {
      const diff = v.toOffset - v.fromOffset;
      let newHour = v.hour + diff;
      let dayShift = 0;
      if (newHour >= 24) { newHour -= 24; dayShift = 1; }
      if (newHour < 0) { newHour += 24; dayShift = -1; }
      const pad = (n: number) => String(Math.floor(n)).padStart(2, "0");
      return [
        { label: "Converted Time", value: `${pad(newHour)}:${pad(v.minute)}`, highlight: true },
        { label: "UTC Difference", value: `${diff >= 0 ? "+" : ""}${diff} hours` },
        { label: "Day Change", value: dayShift === 0 ? "Same day" : dayShift > 0 ? "Next day" : "Previous day" },
      ];
    },
    formula: { expression: "New Time = Original ± (To Offset − From Offset)", variables: ["UTC-based conversion"] },
    howToUse: "Enter the time, source UTC offset, and target UTC offset.",
    faqs: [{ question: "What about DST?", answer: "This uses fixed UTC offsets. Check whether your region observes DST and adjust accordingly." },
      { question: "How do I find a city's UTC offset?", answer: "Check a world clock or time-zone reference for the specific date you need, since offsets change when daylight saving time starts or ends. Then enter those offsets here." },
      { question: "Why did my converted time land on a different day?", answer: "When the offset difference pushes the time past midnight or before 00:00, the date shifts. The converter shows 'Next day' or 'Previous day' so you can see the change." }],
    relatedCalcs: dtRelated("time-zone-converter"),
  },
  {
    slug: "countdown-calculator", name: "Countdown Calculator", category: "Date & Time", categorySlug: "datetime",
    description: "Calculate how many days, hours, and minutes remain until a specific date.",
    metaDescription: "Free countdown calculator. Find days remaining until any future date.",
    icon: "clock",
    inputs: [
      { id: "year", label: "Target Year", type: "number", defaultValue: 2026, min: 2024 },
      { id: "month", label: "Target Month (1-12)", type: "number", defaultValue: 1, min: 1, max: 12 },
      { id: "day", label: "Target Day (1-31)", type: "number", defaultValue: 1, min: 1, max: 31 },
    ],
    calculate: (v) => {
      const target = new Date(v.year, v.month - 1, v.day);
      const now = new Date();
      const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
      const days = Math.round((target.getTime() - today.getTime()) / 86400000);
      const weeks = Math.floor(days / 7);
      const months = Math.round(days / 30.44);
      return [
        { label: "Days Remaining", value: `${Math.max(0, days)}`, highlight: true },
        { label: "Hours", value: `${Math.max(0, days * 24)}` },
        { label: "Weeks", value: `${Math.max(0, weeks)}` },
        { label: "Months (approx)", value: `${Math.max(0, months)}` },
      ];
    },
    formula: { expression: "Remaining = Target Date − Today (calendar days)", variables: ["Counts whole calendar dates, not 24-hour periods"] },
    howToUse: "Enter a target date to see how much time remains until it arrives.",
    faqs: [
      { question: "Does it update in real time?", answer: "The value is calculated when you change inputs. Refresh to get the current countdown." },
      { question: "Why does the months figure say 'approx'?", answer: "Months are 28-31 days long, so the calculator divides by the average month of 30.44 days (365.25 ÷ 12) and rounds. It is a useful rough scale, but for exact planning use the days figure." },
      { question: "What happens if the target date is in the past?", answer: "All results show 0. The calculator clamps negative values rather than showing a negative countdown — it measures time remaining, not time elapsed." },
    ],
    relatedCalcs: dtRelated("countdown-calculator"),
  },
  {
    slug: "week-number-calculator", name: "Week Number Calculator", category: "Date & Time", categorySlug: "datetime",
    description: "Find the ISO week number and day of year for any date.",
    metaDescription: "Free week number calculator. Find the ISO week number for any date.",
    icon: "clock",
    inputs: [
      { id: "year", label: "Year", type: "number", defaultValue: 2025, min: 1900 },
      { id: "month", label: "Month (1-12)", type: "number", defaultValue: 6, min: 1, max: 12 },
      { id: "day", label: "Day (1-31)", type: "number", defaultValue: 15, min: 1, max: 31 },
    ],
    calculate: (v) => {
      const year = Math.round(v.year), month = Math.round(v.month), day = Math.round(v.day);
      const d = new Date(year, month - 1, day);
      if (d.getFullYear() !== year || d.getMonth() !== month - 1 || d.getDate() !== day) {
        return [{ label: "Error", value: "Invalid date — please check the day and month", highlight: true }];
      }
      const dayOfYear = Math.floor((d.getTime() - new Date(year, 0, 0).getTime()) / 86400000);
      // ISO 8601: the Thursday of the current week determines the ISO week-year,
      // so early-January dates can belong to the previous year and late-December
      // dates to the next year.
      const thursday = new Date(d);
      thursday.setDate(d.getDate() - ((d.getDay() + 6) % 7) + 3);
      const weekYear = thursday.getFullYear();
      const jan4 = new Date(weekYear, 0, 4);
      const startOfWeek1 = new Date(jan4);
      startOfWeek1.setDate(jan4.getDate() - ((jan4.getDay() + 6) % 7));
      const weekNum = Math.round((thursday.getTime() - startOfWeek1.getTime()) / 86400000 / 7) + 1;
      const dayNames = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
      return [
        { label: "Week Number", value: `Week ${weekNum} of ${weekYear}`, highlight: true },
        { label: "Day of Year", value: `${dayOfYear}` },
        { label: "Day of Week", value: dayNames[d.getDay()] },
        { label: "Quarter", value: `Q${Math.ceil(month / 3)}` },
      ];
    },
    formula: { expression: "ISO 8601 week numbering", variables: ["Week 1 contains January 4th", "The ISO week-year can differ from the calendar year"] },
    howToUse: "Enter a date to find its ISO week number, day of year, and more.",
    faqs: [
      { question: "What is ISO week numbering?", answer: "ISO 8601 defines week 1 as the week containing the first Thursday of January. Weeks start on Monday." },
      { question: "Can a year have 53 weeks?", answer: "Yes. Most years have 52 ISO weeks, but a year has 53 when January 1st falls on a Thursday, or in a leap year starting on a Wednesday. 2020 had 53 ISO weeks." },
      { question: "Why do some December dates show as week 1 of the next year?", answer: "ISO week-years do not line up exactly with calendar years: 29–31 December 2025 belong to ISO week 1 of 2026, and 1 January 2023 belongs to ISO week 52 of 2022. The calculator shows the ISO week-year alongside the week number so the year is never ambiguous." },
      { question: "What if I enter a date that does not exist?", answer: "The calculator shows an error instead of silently rolling over — 30 February, for example, is not a real date, so it is rejected rather than treated as 2 March." },
    ],
    relatedCalcs: dtRelated("week-number-calculator"),
  },
  {
    slug: "date-calculator", name: "Date Calculator", category: "Date & Time", categorySlug: "datetime",
    description: "Calculate the days between two dates with a years-months-days breakdown, or add and subtract days, weeks, months and years from any date.",
    metaDescription: "Free date calculator. Count days between two dates with a years-months-days breakdown, or add and subtract days, weeks, months and years from any date.",
    seoTitle: "Date Calculator \u2014 Days Between & Add Days",
    icon: "calendar",
    inputs: [
      { id: "mode", label: "Mode", type: "select", defaultValue: 0, options: [
        { value: 0, label: "Days between two dates" },
        { value: 1, label: "Add / subtract from a date" },
      ]},
      { id: "sy", label: "Start Year", type: "number", defaultValue: 2026, min: 1900, max: 2100 },
      { id: "sm", label: "Start Month", type: "select", defaultValue: 1, options: [
        { value: 1, label: "January" }, { value: 2, label: "February" }, { value: 3, label: "March" },
        { value: 4, label: "April" }, { value: 5, label: "May" }, { value: 6, label: "June" },
        { value: 7, label: "July" }, { value: 8, label: "August" }, { value: 9, label: "September" },
        { value: 10, label: "October" }, { value: 11, label: "November" }, { value: 12, label: "December" },
      ]},
      { id: "sd", label: "Start Day", type: "number", defaultValue: 19, min: 1, max: 31 },
      { id: "ey", label: "End Year (between mode)", type: "number", defaultValue: 2026, min: 1900, max: 2100 },
      { id: "em", label: "End Month (between mode)", type: "select", defaultValue: 12, options: [
        { value: 1, label: "January" }, { value: 2, label: "February" }, { value: 3, label: "March" },
        { value: 4, label: "April" }, { value: 5, label: "May" }, { value: 6, label: "June" },
        { value: 7, label: "July" }, { value: 8, label: "August" }, { value: 9, label: "September" },
        { value: 10, label: "October" }, { value: 11, label: "November" }, { value: 12, label: "December" },
      ]},
      { id: "ed", label: "End Day (between mode)", type: "number", defaultValue: 31, min: 1, max: 31 },
      { id: "op", label: "Operation (add mode)", type: "select", defaultValue: 0, options: [
        { value: 0, label: "Add" },
        { value: 1, label: "Subtract" },
      ]},
      { id: "unit", label: "Unit (add mode)", type: "select", defaultValue: 0, options: [
        { value: 0, label: "Days" },
        { value: 1, label: "Weeks" },
        { value: 2, label: "Months" },
        { value: 3, label: "Years" },
      ]},
      { id: "n", label: "Number to add/subtract (add mode)", type: "number", defaultValue: 30, min: 0, max: 36500 },
    ],
    calculate: (v) => {
      const sy = Math.round(v.sy), sm = Math.round(v.sm), sd = Math.round(v.sd);
      if (!isValidYMD(sy, sm, sd)) return invalidDateResult;
      const start = dayNum(sy, sm, sd);
      if (v.mode === 0) {
        const ey = Math.round(v.ey), em = Math.round(v.em), ed = Math.round(v.ed);
        if (!isValidYMD(ey, em, ed)) return invalidDateResult;
        const end = dayNum(ey, em, ed);
        const days = end - start;
        const a = Math.abs(days);
        // Calendar duration breakdown (earlier -> later), using clamped
        // month addition so month-end dates behave sensibly.
        const lo = Math.min(start, end);
        const hi = Math.max(start, end);
        const p = fromDayNum(lo);
        const q = fromDayNum(hi);
        let totalMonths = (q.y - p.y) * 12 + (q.m - p.m);
        if (addMonthsToDayNum(lo, totalMonths) > hi) totalMonths--;
        const anchor = addMonthsToDayNum(lo, totalMonths);
        const durYears = Math.floor(totalMonths / 12);
        const durMonths = totalMonths % 12;
        const durDays = hi - anchor;
        const rows = [
          { label: "Days Between", value: `${a}`, highlight: true },
          { label: "Duration", value: `${durYears} years, ${durMonths} months, ${durDays} days`, highlight: false },
          { label: "Weeks", value: `${(a / 7).toFixed(1)}`, highlight: false },
          { label: "Start Day of Week", value: DAY_NAMES[fromDayNum(start).dow], highlight: false },
          { label: "End Day of Week", value: DAY_NAMES[fromDayNum(end).dow], highlight: false },
        ];
        if (days < 0) {
          rows.push({ label: "Note", value: "End date is before the start date", highlight: false });
        }
        return rows;
      }
      const count = Math.round(Math.abs(v.n));
      const sign = v.op === 1 ? -1 : 1;
      let result: number;
      if (v.unit === 1) result = start + sign * count * 7;
      else if (v.unit === 2) result = addMonthsToDayNum(start, sign * count);
      else if (v.unit === 3) result = addMonthsToDayNum(start, sign * count * 12);
      else result = start + sign * count;
      const rp = fromDayNum(result);
      if (rp.y < 1 || rp.y > 9999) {
        return [{ label: "Error", value: "Result date is out of range \u2014 use a smaller number", highlight: true }];
      }
      const dayOfYear = result - dayNum(rp.y, 1, 1) + 1;
      return [
        { label: "Result Date", value: fmtDayNum(result), highlight: true },
        { label: "Day of Week", value: DAY_NAMES[rp.dow] },
        { label: "Day of Year", value: `${dayOfYear}` },
        { label: "Days from Start Date", value: `${result - start}` },
      ];
    },
    formula: { expression: "Days = End Date \u2212 Start Date (whole calendar days, UTC)", variables: ["Duration broken into calendar years, months and days", "Month/year addition clamps to month-end (Jan 31 + 1 month = Feb 28)"] },
    howToUse: "Pick a mode: count the days between two dates (with a years-months-days duration and both weekdays), or add/subtract days, weeks, months or years from a start date. Enter today's date as the start date for 'N days from today' questions.",
    faqs: [
      { question: "Does it count the end date?", answer: "No \u2014 it counts the days between the two dates, not including the end date. January 1 to January 2 is 1 day. The duration row restates the same span in calendar years, months and days." },
      { question: "Does it handle leap years?", answer: "Yes. The calculation uses real calendar dates in UTC, so leap years like 2024 and 2028 are counted correctly and daylight saving time never shifts the result by a day." },
      { question: "What happens when adding months lands on a shorter month?", answer: "The day clamps to the end of the target month: January 31 plus 1 month is February 28 (February 29 in a leap year), not March 3. The same rule applies when adding years to February 29." },
      { question: "What if I enter a date that does not exist?", answer: "The calculator shows an error instead of silently rolling over \u2014 31 February is rejected rather than treated as 3 March." },
    ],
    relatedCalcs: dtRelated("date-calculator"),
  },
  {
    slug: "add-subtract-days-calculator", name: "Add/Subtract Days Calculator", category: "Date & Time", categorySlug: "datetime",
    description: "Add or subtract a number of days from a date to find the resulting date.",
    metaDescription: "Free add/subtract days calculator. Find a date X days before or after a given date.",
    icon: "clock",
    inputs: [
      { id: "year", label: "Start Year", type: "number", defaultValue: 2025, min: 1900 },
      { id: "month", label: "Start Month (1-12)", type: "number", defaultValue: 1, min: 1, max: 12 },
      { id: "day", label: "Start Day (1-31)", type: "number", defaultValue: 1, min: 1, max: 31 },
      { id: "addDays", label: "Days to Add (negative to subtract)", type: "number", defaultValue: 90 },
    ],
    calculate: (v) => {
      const start = new Date(v.year, v.month - 1, v.day);
      const result = new Date(start);
      result.setDate(result.getDate() + v.addDays);
      const dayNames = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
      const absDays = Math.abs(v.addDays);
      return [
        { label: "Result Date", value: result.toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" }), highlight: true },
        { label: "Day of Week", value: dayNames[result.getDay()] },
        { label: "Weeks", value: `${Math.floor(absDays / 7)} weeks, ${absDays % 7} days` },
      ];
    },
    formula: { expression: "Result = Start Date + Days", variables: ["Negative days subtracts"] },
    howToUse: "Enter a starting date and number of days to add (or subtract with negative values).",
    faqs: [
      { question: "Does it handle leap years?", answer: "Yes, JavaScript's Date object handles leap years automatically." },
      { question: "How do I subtract days from a date?", answer: "Enter a negative number of days. For example, January 1, 2025 minus 90 days is October 3, 2024. The result date and day of the week are shown the same way as for adding days." },
      { question: "What does the weeks breakdown mean?", answer: "It restates the day count in whole weeks plus leftover days. Adding 90 days is 12 weeks and 6 days (12 x 7 = 84, plus 6). It is the same span, just easier to picture." },
    ],
    relatedCalcs: dtRelated("add-subtract-days-calculator"),
  },
  {
    slug: "retirement-date-calculator", name: "Retirement Date Calculator", category: "Date & Time", categorySlug: "datetime",
    description: "Estimate your retirement date based on your current age and planned retirement age.",
    metaDescription: "Free retirement date calculator. Find your retirement date and remaining working years.",
    icon: "clock",
    inputs: [
      { id: "birthYear", label: "Birth Year", type: "number", defaultValue: 1985, min: 1940 },
      { id: "birthMonth", label: "Birth Month (1-12)", type: "number", defaultValue: 6, min: 1, max: 12 },
      { id: "retireAge", label: "Retirement Age", type: "number", defaultValue: 65, min: 40, max: 100 },
    ],
    calculate: (v) => {
      const retireYear = v.birthYear + v.retireAge;
      const retireDate = new Date(retireYear, v.birthMonth - 1, 1);
      const now = new Date();
      const daysLeft = Math.max(0, Math.round((retireDate.getTime() - now.getTime()) / 86400000));
      const yearsLeft = (daysLeft / 365.25).toFixed(1);
      return [
        { label: "Retirement Date", value: retireDate.toLocaleDateString("en-US", { month: "long", year: "numeric" }), highlight: true },
        { label: "Years Remaining", value: `${yearsLeft} years` },
        { label: "Days Remaining", value: daysLeft.toLocaleString() },
        { label: "Work Weeks Left", value: `≈ ${Math.round(daysLeft / 7 * 5 / 7).toLocaleString()}` },
      ];
    },
    formula: { expression: "Retirement Date = Birth Date + Retirement Age", variables: ["Simple age addition"] },
    howToUse: "Enter your birth year/month and desired retirement age to see your retirement timeline.",
    faqs: [{ question: "What is the average retirement age?", answer: "In the US, the average retirement age is around 62-65. Social Security full retirement age is 66-67 depending on birth year." }],
    relatedCalcs: dtRelated("retirement-date-calculator"),
  },
  {
    slug: "due-date-calculator", name: "Due Date Calculator", category: "Date & Time", categorySlug: "datetime",
    description: "Calculate a due date by adding a number of days or weeks to a start date.",
    metaDescription: "Free due date calculator. Find a deadline date from a start date plus duration.",
    icon: "clock",
    inputs: [
      { id: "year", label: "Start Year", type: "number", defaultValue: 2025, min: 1900 },
      { id: "month", label: "Start Month (1-12)", type: "number", defaultValue: 2, min: 1, max: 12 },
      { id: "day", label: "Start Day (1-31)", type: "number", defaultValue: 1, min: 1, max: 31 },
      { id: "duration", label: "Duration (days)", type: "number", defaultValue: 30, min: 0 },
    ],
    calculate: (v) => {
      const start = new Date(v.year, v.month - 1, v.day);
      const due = new Date(start);
      due.setDate(due.getDate() + v.duration);
      const now = new Date();
      const daysLeft = Math.round((due.getTime() - now.getTime()) / 86400000);
      return [
        { label: "Due Date", value: due.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric", year: "numeric" }), highlight: true },
        { label: "Days from Now", value: `${daysLeft}` },
        { label: "Weeks", value: `${Math.floor(v.duration / 7)} weeks, ${v.duration % 7} days` },
      ];
    },
    formula: { expression: "Due = Start + Duration", variables: ["Duration in days"] },
    howToUse: "Enter a start date and duration in days to calculate the due date.",
    faqs: [
      { question: "Can I use weeks?", answer: "Multiply weeks by 7 and enter as days." },
      { question: "Does it count business days or calendar days?", answer: "Calendar days — weekends and holidays are included. A 30-day deadline starting on a Friday includes four weekends. If your deadline is defined in business days, convert it to calendar days first." },
      { question: "Is this the same as a pregnancy due date calculator?", answer: "No. This tool adds any number of days to any start date — for invoices, assignments, and deadlines. Pregnancy due dates use a different method (280 days from the last menstrual period); use the Pregnancy Due Date Calculator for that." },
    ],
    relatedCalcs: dtRelated("due-date-calculator"),
  },
  {
    slug: "chronological-age-calculator", name: "Chronological Age Calculator", category: "Date & Time", categorySlug: "datetime",
    description: "Calculate exact chronological age in years, months, and days — often used for educational assessments.",
    metaDescription: "Free chronological age calculator. Precise age in years, months, days for assessments.",
    icon: "clock",
    inputs: [
      { id: "birthYear", label: "Birth Year", type: "number", defaultValue: 2015, min: 1900 },
      { id: "birthMonth", label: "Birth Month (1-12)", type: "number", defaultValue: 3, min: 1, max: 12 },
      { id: "birthDay", label: "Birth Day (1-31)", type: "number", defaultValue: 10, min: 1, max: 31 },
      { id: "testYear", label: "Test Year", type: "number", defaultValue: 2025, min: 1900 },
      { id: "testMonth", label: "Test Month (1-12)", type: "number", defaultValue: 2, min: 1, max: 12 },
      { id: "testDay", label: "Test Day (1-31)", type: "number", defaultValue: 19, min: 1, max: 31 },
    ],
    calculate: (v) => {
      let years = v.testYear - v.birthYear;
      let months = v.testMonth - v.birthMonth;
      let days = v.testDay - v.birthDay;
      if (days < 0) { months--; days += new Date(v.testYear, v.testMonth - 1, 0).getDate(); }
      if (months < 0) { years--; months += 12; }
      const totalMonths = years * 12 + months;
      return [
        { label: "Chronological Age", value: `${years} years, ${months} months, ${days} days`, highlight: true },
        { label: "Total Months", value: `${totalMonths}` },
        { label: "Years (decimal)", value: `${(totalMonths / 12).toFixed(2)}` },
      ];
    },
    formula: { expression: "Age = Test Date − Birth Date", variables: ["Used in educational/psychological assessments"] },
    howToUse: "Enter the birth date and test/reference date to get the exact chronological age.",
    faqs: [{ question: "Why is this different from a regular age calculator?", answer: "Chronological age calculators allow specifying a reference date other than today — useful for test scoring and assessments." }],
    relatedCalcs: dtRelated("chronological-age-calculator"),
  },
];

export const datetimeCalculators = _datetimeCalculators.map(c => ({
  ...c,
  subcategory: dtSubcategoryMap[c.slug] || "General",
}));
