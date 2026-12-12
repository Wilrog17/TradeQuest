/* TradeQuest simulated market. Prices for the fictional practice companies, generated deterministically from
   (symbol, time): every server and every browser computes the same price for the same minute, a restart changes
   nothing, and nothing here is real market data.

   Two model versions share one history:
   - v1 (before EPOCH): a daily log-price walk with gentle mean reversion toward a slowly rising trend and occasional
     larger moves, then a Brownian bridge between daily closes (5-minute nodes, interpolated to the minute).
     Its formula must never change: trades made under it must stay on the price line.
   - v2 (from EPOCH): continues from the last v1 close. Each company's daily move is a shared market move times the
     company's beta, plus its own move, plus the effect of fictional news events. Inside the day an event moves the
     price at the minute it is announced.
   From FINE (v2.1) prices also move between minutes, every TICK (5 seconds): a small wiggle inside each minute that is
   exactly zero on every whole minute, so every per-minute price, candle and close from before is unchanged. Prices
   before FINE stay at one-minute resolution, so every earlier trade stays on its price line.
   The simulated market is open around the clock; a "day" runs from midnight to midnight US Eastern standard time
   (05:00 UTC). Works in Node and in the browser. */
(function (root) {
const MIN = 6e4, HOUR = 36e5, DAY = 864e5, STEP = 5 * MIN, NODES = DAY / STEP; // 288 five-minute steps per day
const ANCHOR = Date.UTC(2023, 0, 1, 5); // history starts here
const EPOCH = Date.UTC(2026, 11, 10, 5); // model v2 starts with this simulated day
const TICK = 5e3, FINE = Date.UTC(2026, 11, 10, 20); // 5-second prices from this moment on (see above)
const TICKS = MIN / TICK;
/* Chart ranges: span of time shown and the length of one bar. Bars are capped near 100 so candles stay readable. */
const RANGES = {'1D': {span: DAY, step: 15 * MIN}, '1W': {span: 7 * DAY, step: 2 * HOUR}, '1M': {span: 30 * DAY, step: DAY},
  '3M': {span: 91 * DAY, step: DAY}, '6M': {span: 182 * DAY, step: 2 * DAY}, '1Y': {span: 364 * DAY, step: 7 * DAY}, 'ALL': {span: null, step: 14 * DAY}};
/* Yearly drift, total volatility and sensitivity to the whole market (beta) by sector. A company can override them. */
const SECTOR = {Energy: [0.06, 0.36, 1.1], Technology: [0.09, 0.42, 1.3], Consumer: [0.05, 0.2, 0.6], Health: [0.07, 0.28, 0.8], Industrial: [0.06, 0.25, 1.0]};
const MARKET = {mu: 0.06, sigma: 0.16};
/* Event frequency and size. Their yearly variance is taken out of each company's own volatility, so news makes prices
   jumpier without making them more volatile overall than the sector setting. E[size^2] for size uniform on [a, b]. */
const EV = {market: [0.12, 0.008, 0.022], company: [0.04, 0.02, 0.06]};
const meanSq = (a, b) => (b ** 3 - a ** 3) / (3 * (b - a));
const MARKET_EVENT_VAR = 365 * EV.market[0] * meanSq(EV.market[1], EV.market[2]);
const COMPANY_EVENT_VAR = 365 * EV.company[0] * meanSq(EV.company[1], EV.company[2]);

/* Fictional, educational news. {n} is the company name. Each says why such news tends to move a price. */
const COMPANY_EVENTS = [
  [1, 'earnings', '{n} reports quarterly profit above expectations', 'Prices move on surprises, not on results alone: profit above what investors expected suggests future earnings may be higher too.'],
  [-1, 'earnings', '{n} reports quarterly profit below expectations', 'When profit falls short of expectations, investors lower their estimates of future earnings, and the price usually adjusts quickly.'],
  [1, 'guidance', '{n} raises its forecast for next year', 'Company guidance shapes what investors expect. A higher forecast can lift the price even before the results arrive.'],
  [-1, 'guidance', '{n} cuts its sales forecast', 'A lower forecast means less expected profit, so investors are willing to pay less for each share.'],
  [1, 'contract', '{n} wins a large multi-year contract', 'Long contracts make future revenue more predictable, which investors often value.'],
  [-1, 'recall', '{n} recalls a product after a safety review', 'A recall brings direct costs and can hurt a brand, so the price often falls on the news.'],
  [1, 'product', '{n} launches a well-reviewed new product', 'A strong launch can grow future sales. How much the price moves depends on how big the product could become.'],
  [-1, 'legal', '{n} faces a fictional regulatory investigation', 'Investigations add uncertainty about fines and future business, and investors usually demand a lower price for extra uncertainty.'],
  [-1, 'leadership', '{n} announces the sudden exit of its chief executive', 'Unexpected leadership changes raise questions about strategy, which adds uncertainty.'],
  [1, 'dividend', '{n} raises its dividend', 'A higher dividend can signal management’s confidence in steady future cash flow.']
];
const MARKET_EVENTS = [
  [-1, 'rates', 'Fictional central bank raises its practice interest rate', 'Higher rates make borrowing costlier and make bonds and savings more attractive, which tends to weigh on stock prices across the market.'],
  [1, 'rates', 'Fictional central bank cuts its practice interest rate', 'Lower rates make borrowing cheaper and future profits worth more today, which tends to lift stock prices broadly.'],
  [1, 'jobs', 'Simulated jobs report shows strong hiring', 'Strong hiring points to a healthy economy and steady consumer spending, which can lift expected company profits.'],
  [-1, 'inflation', 'Simulated inflation report comes in hotter than expected', 'Higher inflation can lead to higher interest rates and squeezes costs, which often pressures stock prices.'],
  [-1, 'growth', 'Simulated economic data shows a slowdown', 'Slower growth can mean lower sales and profits ahead, so most stocks tend to fall together on the news.'],
  [1, 'growth', 'Simulated consumer spending beats expectations', 'When consumers spend more than expected, many companies’ sales forecasts improve at once.']
];

function hash(str) { let h = 2166136261; for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
function rng(seed) { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
function gauss(r) { let u = 0; while (u === 0) u = r(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * r()); }
const cents = x => Math.round(x * 100) / 100;
const MSEED = hash('TQ-MARKET');

function createSim(companies) {
  const book = new Map();
  for (const c of companies) {
    const [mu, sigma, beta] = c.sim || SECTOR[c.sec] || [0.06, 0.3, 1];
    /* Own (idiosyncratic) volatility: what is left of total volatility after the market part. */
    const idio = Math.sqrt(Math.max(sigma ** 2 - beta ** 2 * (MARKET.sigma ** 2 + MARKET_EVENT_VAR) - COMPANY_EVENT_VAR, 0.06 ** 2));
    book.set(c.k, {c, mu, sigma, beta, idio, seed: hash(c.k), logs: [Math.log(c.p)], vol: c.vol || 2e5 + hash(c.k + 'v') % 8e5, days: new Map(), bars: new Map(), mins: new Map()});
  }
  const dayOf = t => Math.floor((t - ANCHOR) / DAY);
  const dayStart = d => ANCHOR + d * DAY;
  const E = dayOf(EPOCH);

  /* ---------- the shared market (v2 days only) ---------- */
  const mDaily = new Map(), mBridge = new Map();
  const marketZ = d => { if (!mDaily.has(d)) mDaily.set(d, gauss(rng(MSEED ^ Math.imul(d + 11, 2246822519)))); return mDaily.get(d); };
  /* Intraday wiggle shared by every company (scaled by each company's beta), a bridge that starts and ends at 0. */
  function marketBridge(d) {
    let w = mBridge.get(d); if (w) return w;
    const r = rng(MSEED ^ Math.imul(d + 5, 3266489917)), s = MARKET.sigma / Math.sqrt(365 * NODES), x = [0];
    for (let i = 1; i <= NODES; i++) x.push(x[i - 1] + gauss(r) * s);
    w = x.map((v, i) => v - x[NODES] * i / NODES);
    if (mBridge.size > 400) mBridge.delete(mBridge.keys().next().value);
    mBridge.set(d, w); return w;
  }
  /* Fictional events on day d (v2 only), each at a five-minute node between 01:00 and 22:00 of the simulated day. */
  const evCache = new Map();
  function eventsOn(d) {
    if (d < E) return [];
    let out = evCache.get(d); if (out) return out;
    out = [];
    const rm = rng(MSEED ^ Math.imul(d + 3, 668265263));
    if (rm() < EV.market[0]) {
      const [sign, kind, title, why] = MARKET_EVENTS[Math.floor(rm() * MARKET_EVENTS.length)];
      out.push({k: null, kind, title, why, node: 12 + Math.floor(rm() * 252), size: sign * (EV.market[1] + rm() * (EV.market[2] - EV.market[1]))});
    }
    for (const b of book.values()) {
      /* Company news is invented, so only the fictional practice companies get it. Real companies get none. */
      if (!b.c.fictional) continue;
      const r = rng(b.seed ^ Math.imul(d + 17, 374761393));
      if (r() < EV.company[0]) {
        const [sign, kind, title, why] = COMPANY_EVENTS[Math.floor(r() * COMPANY_EVENTS.length)];
        out.push({k: b.c.k, kind, title: title.replace('{n}', b.c.n), why, node: 12 + Math.floor(r() * 252), size: sign * (EV.company[1] + r() * (EV.company[2] - EV.company[1]))});
      }
    }
    for (const e of out) { e.t = dayStart(d) + e.node * STEP; e.id = `${d}-${e.k || 'MKT'}`; }
    if (evCache.size > 2000) evCache.delete(evCache.keys().next().value);
    evCache.set(d, out); return out;
  }
  /* What the day's events do to one company's log price: market events scaled by beta, its own events in full. */
  const jumpsFor = (b, d) => eventsOn(d).filter(e => e.k === null || e.k === b.c.k).map(e => ({node: e.node, size: e.k === null ? e.size * b.beta : e.size}));

  /* Log of the closing price of day d (d >= 0). Day -1 closes at the starting price. logs[n] is the close of day n-1. */
  function logClose(b, d) {
    if (d < 0) return b.logs[0];
    const dt = 1 / 365, k = 0.012, base = b.logs[0];
    while (b.logs.length <= d + 1) {
      const n = b.logs.length, day = n - 1, r = rng(b.seed ^ Math.imul(n, 2654435761)), z = gauss(r);
      const trend = base + b.mu * n * dt, prev = b.logs[n - 1];
      if (day < E) { // v1: unchanged
        const big = r() < 0.025 ? 2.8 : 1;
        b.logs.push(prev + (b.mu - b.sigma ** 2 / 2) * dt + b.sigma * Math.sqrt(dt) * z * big - k * (prev - trend));
      } else { // v2: market move times beta, own move, events
        const jump = jumpsFor(b, day).reduce((a, j) => a + j.size, 0);
        b.logs.push(prev + (b.mu - b.sigma ** 2 / 2) * dt + b.beta * MARKET.sigma * Math.sqrt(dt) * marketZ(day) + b.idio * Math.sqrt(dt) * z + jump - k * (prev - trend));
      }
    }
    return b.logs[d + 1];
  }
  /* Log prices at the 289 five-minute nodes of day d: node 0 is the previous close, node 288 the close. */
  function nodes(b, d) {
    let v = b.days.get(d);
    if (v) return v;
    const a = logClose(b, d - 1), z = logClose(b, d), r = rng(b.seed ^ Math.imul(d + 7, 40503) ^ 0x9e3779b9);
    if (d < E) {
      const s = b.sigma / Math.sqrt(365 * NODES), w = [0]; for (let i = 1; i <= NODES; i++) w.push(w[i - 1] + gauss(r) * s);
      v = w.map((x, i) => a + (z - a) * i / NODES + x - w[NODES] * i / NODES);
    } else {
      const s = b.idio / Math.sqrt(365 * NODES), w = [0]; for (let i = 1; i <= NODES; i++) w.push(w[i - 1] + gauss(r) * s);
      const m = marketBridge(d), jumps = jumpsFor(b, d), J = jumps.reduce((acc, j) => acc + j.size, 0);
      v = w.map((x, i) => a + (z - a - J) * i / NODES + jumps.reduce((acc, j) => acc + (i >= j.node ? j.size : 0), 0)
        + x - w[NODES] * i / NODES + b.beta * m[i]);
    }
    if (b.days.size > 400) b.days.delete(b.days.keys().next().value);
    b.days.set(d, v);
    return v;
  }
  const book_ = k => { const b = book.get(k); if (!b) throw new Error('Unknown symbol.'); return b; };
  /* Within-minute movement: a Brownian bridge over the minute's 12 ticks, zero at both ends, a little over half the size
     of a typical five-minute move. Deterministic from (symbol, minute), like everything else here. */
  function wiggle(b, m, j) {
    if (!j) return 0;
    const r = rng(b.seed ^ Math.imul(m % 2147483647, 2654435761) ^ 0x5bd1e995), w = [0];
    for (let n = 1; n <= TICKS; n++) w.push(w[n - 1] + gauss(r));
    /* At least a few cents on a low-priced share, so movement can be seen; about 0.04% at mid-minute. */
    return (w[j] - w[TICKS] * j / TICKS) * Math.max(b.idio / Math.sqrt(365 * NODES), 6e-4) * 0.6 / Math.sqrt(TICKS / 4);
  }
  /* Price at any moment: to the minute before FINE, to the 5-second tick from FINE. Before the history starts, the starting price. */
  const stamp = t => t >= FINE ? Math.floor(t / TICK) * TICK : Math.floor(t / MIN) * MIN;
  function priceAt(k, t) {
    const b = book_(k);
    if (t < ANCHOR) return cents(Math.exp(b.logs[0]));
    t = stamp(t);
    const d = dayOf(t), v = nodes(b, d), x = (t - dayStart(d)) / STEP, i = Math.floor(x), f = x - i, m = Math.floor(t / MIN);
    return cents(Math.exp((i >= NODES ? v[NODES] : v[i] + (v[i + 1] - v[i]) * f) + wiggle(b, m, (t - m * MIN) / TICK)));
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
    /* From FINE the price also moves within each minute, so the high and low include every 5-second tick: the same
       prices the quote shows, so a live candle drawn from quotes matches this bar when it is fetched again. */
    if (to > FINE) for (let m = Math.floor(Math.max(from, FINE) / MIN); m * MIN <= to; m++) {
      const [mh, ml] = m * MIN >= from && (m + 1) * MIN <= to ? minuteRange(b, m) : tickRange(b, Math.max(m * MIN, from), Math.min((m + 1) * MIN, to));
      h = Math.max(h, mh); l = Math.min(l, ml);
    }
    return {o, h, l, c, v: vol};
  }
  function tickRange(b, from, to) {
    let h = -Infinity, l = Infinity;
    for (let t = Math.ceil(from / TICK) * TICK; t <= to; t += TICK) { const p = priceAt(b.c.k, t); h = Math.max(h, p); l = Math.min(l, p); }
    return [h, l];
  }
  /* A whole minute's high and low never change, so they are kept (about two days' worth per company). */
  function minuteRange(b, m) {
    let x = b.mins.get(m); if (x) return x;
    x = tickRange(b, m * MIN, (m + 1) * MIN); b.mins.set(m, x);
    if (b.mins.size > 3000) b.mins.delete(b.mins.keys().next().value);
    return x;
  }
  /* A whole finished day never changes, so its bar is computed once. */
  function dayBar(b, d, now) {
    const from = Math.max(dayStart(d), ANCHOR), to = dayStart(d) + DAY;
    if (to > now) return bar(b, from, stamp(now));
    let x = b.bars.get(d); if (!x) { x = bar(b, from, to); b.bars.set(d, x); }
    return x;
  }
  function quote(k, now) {
    const b = book.get(k);
    if (!b) return {symbol: k, error: 'Unknown symbol.'};
    const d = dayOf(now), price = priceAt(k, now), prev = close(k, d - 1), day = bar(b, dayStart(d), now);
    const spark = []; for (let j = 29; j >= 1; j--) spark.push(close(k, d - j)); spark.push(price);
    return {symbol: k, price, change: cents(price - prev), changePct: +((price - prev) / prev * 100).toFixed(2), volume: day.v,
      open: prev, high: day.h, low: day.l, prevClose: prev, currency: 'USD', asOf: stamp(now),
      provider: 'TradeQuest simulated market', status: 'SIM', spark};
  }
  /* OHLCV bars for a range, ending now. Each point's t is the end of its bar. Nothing after now is ever returned. */
  function candles(k, range = '1M', now) {
    const b = book.get(k), R = RANGES[range];
    if (!b || !R) return {symbol: k, error: 'Unknown symbol or range.'};
    const points = [], end = stamp(now), d = dayOf(end);
    if (R.step < DAY) {
      const from0 = range === '1D' ? dayStart(d) : end - R.span; // 1D starts at the day's open so it agrees with "today"
      if (range === '1D') { const p = close(k, d - 1); points.push({t: dayStart(d), o: p, h: p, l: p, c: p, v: 0}); }
      for (let from = Math.max(from0, ANCHOR); from < end; from += R.step) { const to = Math.min(from + R.step, end); points.push({t: to, ...bar(b, from, to)}); }
    } else {
      const k_ = R.step / DAY, first = R.span ? d - R.span / DAY + 1 : 0;
      for (let s = d - Math.floor((d - first) / k_) * k_; s <= d; s += k_) {
        const days = []; for (let x = Math.max(s, 0); x < s + k_ && x <= d; x++) days.push(dayBar(b, x, end));
        if (!days.length) continue;
        points.push({t: Math.min(dayStart(s + k_), end), o: days[0].o, c: days.at(-1).c, h: Math.max(...days.map(x => x.h)), l: Math.min(...days.map(x => x.l)), v: days.reduce((a, x) => a + x.v, 0)});
      }
    }
    return {symbol: k, provider: 'TradeQuest simulated market', status: 'SIM', range, points};
  }
  /* Fictional news between two moments (newest first), never after now. k narrows to one company plus market-wide news. */
  function news(from, to, now, k = null) {
    const out = [], last = Math.min(to, now);
    for (let d = Math.max(dayOf(from), E); d <= dayOf(last); d++)
      for (const e of eventsOn(d)) if (e.t >= from && e.t <= last && (k === null || e.k === null || e.k === k)) {
        const c = e.k ? book.get(e.k).c : null;
        out.push({id: e.id, t: e.t, k: e.k, name: c ? c.n : null, kind: e.kind, title: e.title, why: e.why, direction: e.size > 0 ? 'up' : 'down', fictional: true});
      }
    return out.sort((a, b) => b.t - a.t);
  }
  const profile = k => { const b = book_(k); return {beta: b.beta, volatility: b.sigma}; };
  return {quote, candles, priceAt, close, dayOf, news, profile, RANGES, EPOCH, TICK, FINE};
}
/* A market provider (same interface as market.js providers) over the simulated market. now() is injectable for tests. */
function simProvider(companies, now = Date.now) {
  const sim = createSim(companies);
  return {
    async quotes(symbols) { const t = now(); return symbols.map(k => sim.quote(k, t)); },
    async candles(symbol, range) { return sim.candles(symbol, range || '1M', now()); },
    async news(k = null, days = 30) { const t = now(); return sim.news(t - days * DAY, t, t, k); },
    priceAt: (k, t) => sim.priceAt(k, t),
    profile: k => sim.profile(k),
    marketVol: MARKET.sigma, // the simulated market's typical yearly swing, shared by every company
    now,
    sim
  };
}
const Sim = {createSim, simProvider, RANGES, ANCHOR, EPOCH, TICK, FINE, COMPANY_EVENTS, MARKET_EVENTS};
if (typeof module !== 'undefined') module.exports = Sim; else root.TQSim = Sim;
})(this);
