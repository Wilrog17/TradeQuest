/* Public portfolio demo (DEMO_MODE=1): every visitor gets a private, temporary sandbox account.
   The sandbox starts with demonstration data so the portfolio, charts and progress screens have something to show.
   All of it is made through the app's own rules (TQ.act), never written by hand: three lessons read and passed with
   their real knowledge checks, a watchlist, and a few simulated trades at the simulator's own historical prices.
   Nothing here is real money, real market data or a real brokerage. */
const TQ = require('./core');

const DAY = TQ.DAY;
/* Two real Nasdaq-listed names (at simulated prices) and one fictional practice company. */
const PICKS = [['AAPL', 5], ['MSFT', 4], ['SOLR.TQ', 3]];

const read = (s, i, now) => { for (let k = 0; k < TQ.lessonSteps(TQ.LESSONS[i]); k++) TQ.act(s, 'lessonStep', {i, at: k}, {now}); };
function pass(s, i, now) {
  read(s, i, now);
  const r = TQ.act(s, 'quizStart', {i}, {now});
  if (r.error) throw new Error('demo seed: ' + r.error);
  const answers = r.questions.map(q => ({id: q.id, answer: TQ.LESSONS[i].quiz.find(x => x.id === q.id).o[0]}));
  const out = TQ.act(s, 'quizSubmit', {i, answers}, {now});
  if (!out.passed) throw new Error('demo seed: lesson ' + i + ' did not pass');
}

/* Returns the starting state and the trade rows to store with it.
   priceAt(k, t) gives the simulated price of k at time t; without it (a live-data provider), trades use current prices. */
function seedDemo(now, {priceAt = null, current = () => null} = {}) {
  const start = now - 6 * DAY;
  const s = TQ.fresh(start), trades = [];
  pass(s, 0, start + 1 * 3600e3);
  pass(s, 1, start + 1 * DAY);
  pass(s, 2, start + 2 * DAY);
  for (const [k] of PICKS.slice(0, 2)) TQ.act(s, 'watch', {k}, {now: start + DAY});
  const trade = (name, k, qty, t) => {
    const price = priceAt ? priceAt(k, t) : current(k);
    if (!(price > 0)) return;
    const r = TQ.act(s, name, {k, qty}, {now: priceAt ? t : now, price});
    if (r.trade) trades.push(r.trade);
  };
  /* Spend about a quarter of the cash on each pick, so the portfolio is varied and some cash is left. */
  PICKS.forEach(([k, daysAgo]) => {
    const t = now - daysAgo * DAY, price = priceAt ? priceAt(k, t) : current(k);
    if (price > 0) trade('buy', k, Math.max(1, Math.floor(s.cash / 4 / price)), t);
  });
  /* One sale a day ago, so the history and the realized result have something to show. */
  const sell = PICKS.map(([k]) => k).find(k => s.hold[k] > 1);
  if (sell) trade('sell', sell, 1, now - DAY);
  return {state: s, trades};
}
module.exports = {seedDemo, PICKS};
