/* Independent formulas used to recompute the answer of any question marked with calc:{fn, args, fmt}.
   Question generators (curriculum/gen.js) and the validator both use these, so an answer key cannot drift from its arithmetic. */
const FORMULAS = {
  fv:          (p, r, n) => p * (1 + r) ** n,                    // compound growth
  simple:      (p, r, n) => p * (1 + r * n),                     // simple interest total
  pctChange:   (from, to) => (to - from) / from * 100,           // percent change
  pe:          (price, eps) => price / eps,
  eps:         (income, shares) => income / shares,
  realReturn:  (nominalPct, inflationPct) => ((1 + nominalPct / 100) / (1 + inflationPct / 100) - 1) * 100,
  feeCost:     (balance, ratioPct) => balance * ratioPct / 100,
  margin:      (profit, revenue) => profit / revenue * 100,
  doubling:    (ratePct) => Math.log(2) / Math.log(1 + ratePct / 100),
  expected:    (pairs) => pairs.reduce((a, [prob, val]) => a + prob * val, 0),
  cashFlow:    (income, expenses) => income - expenses,
  savingsRate: (income, expenses) => (income - expenses) / income * 100,
  netWorth:    (assets, liabilities) => assets - liabilities,
  dividendYield: (dps, price) => dps / price * 100,
  /* Unit 2: income, taxes and everyday costs. brackets: [[upper limit, rate %], ...] in rising order. */
  pay:         (rate, hours) => rate * hours,
  fica:        (gross) => gross * 0.0765,                        // 6.2% Social Security + 1.45% Medicare, below the wage base
  netPay:      (gross, deductions) => gross - deductions.reduce((a, b) => a + b, 0),
  tax:         (income, brackets) => { let t = 0, low = 0; for (const [up, r] of brackets) { if (income > low) t += (Math.min(income, up) - low) * r / 100; low = up; } return t; },
  avgTaxRate:  (income, brackets) => FORMULAS.tax(income, brackets) / income * 100,
  unitPrice:   (price, qty) => price / qty,
  perYear:     (amount, timesPerYear) => amount * timesPerYear,
  costPerUse:  (cost, uses) => cost / uses,
  perMonth:    (goal, months) => goal / months,                  // saving needed each month to reach a goal
  monthsToGoal:(goal, perMonth) => Math.ceil(goal / perMonth),   // whole months, since a part month still has to be saved
  target:      (monthly, months) => monthly * months,            // emergency fund target from monthly essentials
  interest:    (balance, ratePct) => balance * ratePct / 100,    // one year of interest at a yearly rate (APY)
  pctOf:       (part, total) => part / total * 100,
  share:       (income, pct) => income * pct / 100,             // a percentage of income, e.g. the 20 in 50/30/20
  sum:         (...xs) => xs.reduce((a, b) => a + b, 0),         // a total, e.g. of several costs or variances
  simpleInt:   (p, ratePct, years) => p * ratePct / 100 * years,  // simple interest earned (not the total)
  compoundInt: (p, ratePct, n, years) => p * (1 + ratePct / 100 / n) ** (n * years) - p, // interest earned, compounded n times a year
  apy:         (ratePct, n) => ((1 + ratePct / 100 / n) ** n - 1) * 100,  // APY from a stated rate compounded n times a year
  dailyRate:   (aprPct, days) => aprPct / days,                 // daily periodic rate in percent (APR ÷ 365, or 360 for some issuers)
  cycleInterest: (balance, aprPct, days) => balance * aprPct / 100 / 365 * days, // card interest for a cycle from the daily rate
  feeApr:      (fee, amount, days) => fee / amount * 365 / days * 100, // APR equivalent of a flat fee on a short loan
  capped:      (index, margin, cap) => Math.min(index + margin, cap), // adjustable rate: index + margin, limited by a cap
  pv:          (fv, ratePct, years) => fv / (1 + ratePct / 100) ** years, // present value of one future payment
  bondPrice:   (face, couponPct, ratePct, years) => { let p = 0; for (let t = 1; t <= years; t++) p += face * couponPct / 100 / (1 + ratePct / 100) ** t; return p + face / (1 + ratePct / 100) ** years; }, // annual coupons
  rule72:      (ratePct) => 72 / ratePct,                        // rough years to double
  /* Added for the compact units (6-80). New formulas only; the ones above are unchanged. */
  payment:     (p, aprPct, months) => { const r = aprPct / 1200; return r ? p * r / (1 - (1 + r) ** -months) : p / months; }, // level monthly loan payment
  loanInterest:(p, aprPct, months) => FORMULAS.payment(p, aprPct, months) * months - p, // total interest over a fully repaid loan
  ratio:       (a, b) => a / b,
  diff:        (a, b) => a - b,                                  // a plain difference, e.g. ask − bid                                  // a plain ratio, e.g. a P/E or a current ratio
  product:     (...xs) => xs.reduce((a, b) => a * b, 1),          // a plain product, e.g. shares × price
  fvSeries:    (pmt, ratePct, years) => { const r = ratePct / 100; return r ? pmt * ((1 + r) ** years - 1) / r : pmt * years; }, // value of equal yearly deposits made at each year end
  weighted:    (pairs) => pairs.reduce((a, [w, v]) => a + w * v, 0) / pairs.reduce((a, [w]) => a + w, 0), // weighted average
  cagr:        (from, to, years) => ((to / from) ** (1 / years) - 1) * 100 // compound annual growth rate, in percent
};
const group = x => x.toLocaleString('en-US', {minimumFractionDigits: 0, maximumFractionDigits: 0});
const FORMATS = {
  usd:  x => (x < 0 ? '−$' : '$') + group(Math.abs(Math.round(x))),
  usd2: x => (x < 0 ? '−$' : '$') + Math.abs(x).toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2}),
  pct1: x => x.toFixed(1) + '%',
  pct2: x => x.toFixed(2) + '%',
  pct3: x => x.toFixed(3) + '%',
  num1: x => x.toFixed(1),
  int:  x => String(Math.round(x))
};
function compute(calc) {
  const f = FORMULAS[calc.fn]; if (!f) throw new Error('unknown formula ' + calc.fn);
  const fmt = FORMATS[calc.fmt]; if (!fmt) throw new Error('unknown format ' + calc.fmt);
  return fmt(f(...calc.args));
}
module.exports = {FORMULAS, FORMATS, compute};
