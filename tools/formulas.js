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
  dividendYield: (dps, price) => dps / price * 100
};
const group = x => x.toLocaleString('en-US', {minimumFractionDigits: 0, maximumFractionDigits: 0});
const FORMATS = {
  usd:  x => (x < 0 ? '−$' : '$') + group(Math.abs(Math.round(x))),
  usd2: x => (x < 0 ? '−$' : '$') + Math.abs(x).toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2}),
  pct1: x => x.toFixed(1) + '%',
  pct2: x => x.toFixed(2) + '%',
  num1: x => x.toFixed(1),
  int:  x => String(Math.round(x))
};
function compute(calc) {
  const f = FORMULAS[calc.fn]; if (!f) throw new Error('unknown formula ' + calc.fn);
  const fmt = FORMATS[calc.fmt]; if (!fmt) throw new Error('unknown format ' + calc.fmt);
  return fmt(f(...calc.args));
}
module.exports = {FORMULAS, FORMATS, compute};
