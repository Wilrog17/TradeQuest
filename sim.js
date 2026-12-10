/* TradeQuest simulated market. Prices for the fictional practice companies, generated deterministically from
   (symbol, time): every server and every browser computes the same price for the same minute, nothing is stored,
   and nothing here is real market data.
   Model: a daily log-price walk with gentle mean reversion toward a slowly rising trend and occasional larger moves,
   then a Brownian bridge between consecutive daily closes for prices inside the day (5-minute nodes, interpolated
   to the minute). The simulated market is open around the clock; a "day" runs from midnight to midnight US Eastern
   standard time (05:00 UTC). Works in Node and in the browser. */
(function (root) {
const MIN = 6e4, DAY = 864e5, STEP = 5 * MIN, NODES = DAY / STEP; // 288 five-minute steps per day
const ANCHOR = Date.UTC(2023, 0, 1, 5); // history starts here
const RANGES = {'1D': {span: DAY, step: STEP}, '1W': {span: 7 * DAY, step: 60 * MIN}, '1M': {span: 30 * DAY, step: DAY},
  '3M': {span: 91 * DAY, step: DAY}, '6M': {span: 182 * DAY, step: DAY}, '1Y': {span: 365 * DAY, step: DAY}};
/* Yearly drift and volatility by sector. A company can override them. */
const SECTOR = {Energy: [0.06, 0.36], Technology: [0.09, 0.42], Consumer: [0.05, 0.2], Health: [0.07, 0.28], Industrial: [0.06, 0.25]};

function hash(str) { let h = 2166136261; for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
function rng(seed) { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
function gauss(r) { let u = 0; while (u === 0) u = r(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * r()); }
const cents = x => Math.round(x * 100) / 100;

function createSim(companies) {
  const book = new Map();
  for (const c of companies) {
    const [mu, sigma] = c.sim || SECTOR[c.sec] || [0.06, 0.3];
    book.set(c.k, {c, mu, sigma, seed: hash(c.k), logs: [Math.log(c.p)], vol: c.vol || 2e5 + hash(c.k + 'v') % 8e5, days: new Map()});
  }
  const dayOf = t => Math.floor((t - ANCHOR) / DAY);
  const dayStart = d => ANCHOR + d * DAY;
  /* Log of the closing price of day d (d >= 0). Day -1 closes at the starting price. */
  function logClose(b, d) {
    if (d < 0) return b.logs[0];
    const dt = 1 / 365, k = 0.012, base = b.logs[0];
    while (b.logs.length <= d + 1) {
      const n = b.logs.length, r = rng(b.seed ^ Math.imul(n, 2654435761)), z = gauss(r);
      const big = r() < 0.025 ? 2.8 : 1; // an occasional news-sized move
      const trend = base + b.mu * n * dt, prev = b.logs[n - 1];
      b.logs.push(prev + (b.mu - b.sigma ** 2 / 2) * dt + b.sigma * Math.sqrt(dt) * z * big - k * (prev - trend));
    }
    return b.logs[d + 1];
  }
  /* Log prices at the 289 five-minute nodes of day d: node 0 is the previous close, node 288 the close. */
  function nodes(b, d) {
    let v = b.days.get(d);
    if (v) return v;
    const a = logClose(b, d - 1), z = logClose(b, d), r = rng(b.seed ^ Math.imul(d + 7, 40503) ^ 0x9e3779b9), s = b.sigma / Math.sqrt(365 * NODES);
    const w = [0]; for (let i = 1; i <= NODES; i++) w.push(w[i - 1] + gauss(r) * s);
    v = w.map((x, i) => a + (z - a) * i / NODES + x - w[NODES] * i / NODES);
    if (b.days.size > 400) b.days.delete(b.days.keys().next().value);
    b.days.set(d, v);
    return v;
  }
  const book_ = k => { const b = book.get(k); if (!b) throw new Error('Unknown symbol.'); return b; };
  /* Price at any moment, to the minute. Before the history starts, the starting price. */
  function priceAt(k, t) {
    const b = book_(k);
    if (t < ANCHOR) return cents(Math.exp(b.logs[0]));
    t = Math.floor(t / MIN) * MIN;
    const d = dayOf(t), v = nodes(b, d), x = (t - dayStart(d)) / STEP, i = Math.floor(x), f = x - i;
    return cents(Math.exp(i >= NODES ? v[NODES] : v[i] + (v[i + 1] - v[i]) * f));
  }
  const close = (k, d) => cents(Math.exp(logClose(book_(k), d)));
  /* Simulated volume: shares traded in a five-minute step, larger when the price moves more. */
  function stepVolume(b, d, i) { const v = nodes(b, d), mv = i ? Math.abs(v[i] - v[i - 1]) : 0; return Math.round(b.vol / NODES * (0.4 + rng(b.seed ^ (d * NODES + i))() * 1.2) * (1 + mv * 400)); }
  /* Open, high, low, close and volume between two moments, read from the five-minute nodes. */
  function bar(b, from, to) {
    const o = priceAt(b.c.k, from), c = priceAt(b.c.k, to);
    let h = Math.max(o, c), l = Math.min(o, c), vol = 0;
    for (let t = Math.ceil(from / STEP) * STEP; t < to; t += STEP) {
      const d = dayOf(t), i = Math.round((t - dayStart(d)) / STEP), p = cents(Math.exp(nodes(b, d)[i]));
      h = Math.max(h, p); l = Math.min(l, p); vol += stepVolume(b, d, i);
    }
    return {o, h, l, c, v: vol};
  }
  function quote(k, now) {
    const b = book.get(k);
    if (!b) return {symbol: k, error: 'Unknown symbol.'};
    const d = dayOf(now), price = priceAt(k, now), prev = close(k, d - 1), day = bar(b, dayStart(d), now);
    const spark = []; for (let j = 29; j >= 1; j--) spark.push(close(k, d - j)); spark.push(price);
    return {symbol: k, price, change: cents(price - prev), changePct: +((price - prev) / prev * 100).toFixed(2), volume: day.v,
      open: prev, high: day.h, low: day.l, prevClose: prev, currency: 'USD', asOf: Math.floor(now / MIN) * MIN,
      provider: 'TradeQuest simulated market', status: 'SIM', spark};
  }
  function candles(k, range = '1M', now) {
    const b = book.get(k), R = RANGES[range];
    if (!b || !R) return {symbol: k, error: 'Unknown symbol or range.'};
    const points = [];
    if (R.step === DAY) {
      const d = dayOf(now);
      for (let j = Math.round(R.span / DAY) - 1; j >= 0; j--) {
        const from = dayStart(d - j), to = j ? from + DAY : now;
        if (to > ANCHOR) points.push({t: to, ...bar(b, Math.max(from, ANCHOR), to)});
      }
    } else if (range === '1D') {
      /* Today since the open (the previous close), so the chart agrees with the "today" change. */
      const d = dayOf(now), open = dayStart(d), end = Math.floor(now / MIN) * MIN;
      points.push({t: open, o: close(k, d - 1), h: close(k, d - 1), l: close(k, d - 1), c: close(k, d - 1), v: 0});
      for (let to = open + R.step; to <= end; to += R.step) points.push({t: to, ...bar(b, to - R.step, to)});
      if (points.at(-1).t < end) points.push({t: end, ...bar(b, points.at(-1).t, end)});
    } else {
      const end = Math.floor(now / MIN) * MIN, n = R.span / R.step;
      for (let j = n - 1; j >= 0; j--) { const to = end - j * R.step; if (to - R.step >= ANCHOR) points.push({t: to, ...bar(b, to - R.step, to)}); }
    }
    return {symbol: k, provider: 'TradeQuest simulated market', status: 'SIM', range, points};
  }
  return {quote, candles, priceAt, close, dayOf, RANGES};
}
/* A market provider (same interface as market.js providers) over the simulated market. now() is injectable for tests. */
function simProvider(companies, now = Date.now) {
  const sim = createSim(companies);
  return {
    async quotes(symbols) { const t = now(); return symbols.map(k => sim.quote(k, t)); },
    async candles(symbol, range) { return sim.candles(symbol, range || '1M', now()); },
    priceAt: (k, t) => sim.priceAt(k, t),
    sim
  };
}
const Sim = {createSim, simProvider, RANGES, ANCHOR};
if (typeof module !== 'undefined') module.exports = Sim; else root.TQSim = Sim;
})(this);
