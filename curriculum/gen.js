/* Question generators for numeric (calc) questions. Each returns a normal question whose correct answer is computed from
   tools/formulas.js, with wrong answers built from the mistakes learners really make. The calc field lets the validator
   recompute the answer key later. Use them for the arithmetic questions of a unit; write conceptual questions by hand. */
const {FORMULAS, FORMATS} = require('../tools/formulas');
function build(level, text, calc, wrongValues, why) {
  const f = FORMATS[calc.fmt], ok = f(FORMULAS[calc.fn](...calc.args));
  const bad = [...new Set(wrongValues.map(f))].filter(x => x !== ok);
  if (bad.length < 3) throw new Error('need three distinct wrong answers for: ' + text);
  return {level, type: 'calc', q: text, o: [ok, ...bad.slice(0, 3)], why: why(ok), calc};
}
const usd = x => FORMATS.usd(x);
module.exports = {
  /* Any numeric question: the answer is computed from tools/formulas.js, wrong answers are the given mistaken values. */
  custom(level, text, calc, wrongValues, why) { return build(level, text, calc, wrongValues, typeof why === 'function' ? why : () => why); },
  /* Compound growth of a lump sum. Wrong answers: simple interest, one year too few, one year too many. */
  growth(level, p, r, n) {
    const calc = {fn: 'fv', args: [p, r, n], fmt: 'usd'};
    return build(level, `${usd(p)} earns ${(r * 100).toFixed(r * 100 % 1 ? 1 : 0)}% a year, compounded annually, with nothing added. What is it worth after ${n} years?`, calc,
      [FORMULAS.simple(p, r, n), FORMULAS.fv(p, r, n - 1), FORMULAS.fv(p, r, n + 1)],
      ok => `${usd(p)} × ${(1 + r).toFixed(r * 100 % 1 ? 3 : 2)}^${n} = ${ok}. Simple interest would give ${usd(FORMULAS.simple(p, r, n))}, which leaves out interest earned on earlier interest.`);
  },
  /* Price-to-earnings. Wrong answers: inverted ratio, price minus earnings, earnings yield as a percent. */
  pe(level, price, eps) {
    const calc = {fn: 'pe', args: [price, eps], fmt: 'num1'};
    return build(level, `A stock trades at ${FORMATS.usd2(price)} and the company earned ${FORMATS.usd2(eps)} per share. What is its P/E ratio?`, calc,
      [(price - eps) / eps, price / (eps / 4), eps / price * 100, price / (eps * 4)],
      ok => `P/E = price ÷ earnings per share = ${FORMATS.usd2(price)} ÷ ${FORMATS.usd2(eps)} = ${ok}. Dividing the other way gives the earnings yield, not the P/E.`);
  },
  /* Monthly cash flow. Wrong answers: the sum, the expenses alone, the sign reversed. */
  cashFlow(level, income, expenses) {
    const total = expenses.reduce((a, b) => a + b, 0), calc = {fn: 'cashFlow', args: [income, total], fmt: 'usd'};
    return build(level, `Sam takes home ${usd(income)} a month and spends ${usd(total)}. What is Sam’s monthly cash flow?`, calc,
      [income + total, total, -(income - total), income - total + expenses[0]],
      ok => `Cash flow = net income − expenses = ${usd(income)} − ${usd(total)} = ${ok}. A positive result means money is left over; a negative one means spending exceeds income.`);
  },
  /* Savings rate. Wrong answers: expenses as a share of income, rate on expenses, leftover in dollars. */
  savingsRate(level, income, total) {
    const calc = {fn: 'savingsRate', args: [income, total], fmt: 'pct1'};
    return build(level, `Maya’s take-home pay is ${usd(income)} a month and her spending is ${usd(total)}. What share of her income is left to save?`, calc,
      [total / income * 100, (income - total) / total * 100, (income - total) / 100, 100 - (income - total) / income * 50],
      ok => `(${usd(income)} − ${usd(total)}) ÷ ${usd(income)} = ${ok}. Dividing by spending instead of income, or reporting the share spent, answers a different question.`);
  },
  /* Net worth. Wrong answers: assets alone, liabilities alone, assets plus liabilities. */
  netWorth(level, assets, liabilities) {
    const calc = {fn: 'netWorth', args: [assets, liabilities], fmt: 'usd'};
    return build(level, `Lee owns assets worth ${usd(assets)} and owes ${usd(liabilities)} in total. What is Lee’s net worth?`, calc,
      [assets, liabilities, assets + liabilities, liabilities - assets],
      ok => `Net worth = assets − liabilities = ${usd(assets)} − ${usd(liabilities)} = ${ok}. Assets alone show what Lee owns, not what remains after debts.`);
  },
  /* Real return. Wrong answers: simple subtraction rounded the wrong way, nominal return, sum. */
  real(level, nominal, inflation) {
    const calc = {fn: 'realReturn', args: [nominal, inflation], fmt: 'pct2'};
    return build(level, `An investment returns ${nominal}% in a year when prices rise ${inflation}%. What is the real return, to two decimals?`, calc,
      [nominal - inflation, nominal, nominal + inflation, FORMULAS.realReturn(nominal, inflation) + 0.5],
      ok => `Real return = (1 + ${nominal}%) ÷ (1 + ${inflation}%) − 1 = ${ok}. Plain subtraction is only an approximation, and the nominal figure ignores what the money buys.`);
  },
  /* Yearly fund cost. Wrong answers: expense ratio treated as dollars, ten times too large, one-tenth. */
  feeCost(level, balance, ratioPct) {
    const calc = {fn: 'feeCost', args: [balance, ratioPct], fmt: 'usd'};
    return build(level, `A fund charges an expense ratio of ${ratioPct}% a year. About how much does it cost on a ${usd(balance)} balance in one year?`, calc,
      [balance * ratioPct / 10, balance * ratioPct / 100 * 12, balance * ratioPct / 100 / 12, balance * ratioPct / 1000],
      ok => `${ratioPct}% × ${usd(balance)} = ${ok} a year, taken from the fund’s assets without a separate bill.`);
  }
};
