/* Markets milestone: market engine v2. Past prices never change, the market moves together, news is fictional and
   never comes from the future, and long ranges stay fast. */
const test = require('node:test'), assert = require('node:assert');
const TQ = require('./core'), {createSim, simProvider, EPOCH, ANCHOR, COMPANY_EVENTS, MARKET_EVENTS} = require('./sim');
const golden = require('./fixtures/sim-v1-golden.json');
const DAY = TQ.DAY, MIN = 6e4;

test('prices before the v2 epoch are exactly what model v1 produced (golden values)', () => {
  const s = createSim(TQ.COMPANIES);
  for (const [k, pts] of Object.entries(golden.priceAt)) for (const [t, p] of pts) assert.equal(s.priceAt(k, t), p, `${k} at ${new Date(t).toISOString()}`);
  for (const [k, bars] of Object.entries(golden.candles)) assert.deepEqual(s.candles(k, '1M', EPOCH - MIN).points.slice(-5).map(b => b.c), bars.map(b => b.c));
});
test('v2 continues smoothly from v1, with no jump at the epoch', () => {
  const s = createSim(TQ.COMPANIES);
  for (const c of TQ.COMPANIES) { const a = s.priceAt(c.k, EPOCH - MIN), b = s.priceAt(c.k, EPOCH + MIN); assert.ok(Math.abs(b / a - 1) < 0.005, `${c.k} ${a} -> ${b}`); }
});
test('the same moment gives the same price in a fresh process (restart) and for every user', () => {
  const t = EPOCH + 45 * DAY + 123 * MIN, a = createSim(TQ.COMPANIES), b = createSim(TQ.COMPANIES);
  b.candles('BYTE.TQ', 'ALL', t); // a different cache history must not matter
  for (const c of TQ.COMPANIES) assert.equal(a.priceAt(c.k, t), b.priceAt(c.k, t));
});
test('companies share market moves (positive correlation) and keep different volatility', () => {
  const s = createSim(TQ.COMPANIES), R = {};
  for (const c of TQ.COMPANIES) R[c.k] = Array.from({length: 500}, (_, d) => Math.log(s.priceAt(c.k, EPOCH + (d + 1) * DAY) / s.priceAt(c.k, EPOCH + d * DAY)));
  const mean = x => x.reduce((a, b) => a + b) / x.length, sd = x => { const m = mean(x); return Math.sqrt(mean(x.map(v => (v - m) ** 2))); };
  const corr = (x, y) => { const mx = mean(x), my = mean(y); return mean(x.map((v, i) => (v - mx) * (y[i] - my))) / (sd(x) * sd(y)); };
  const ks = Object.keys(R); let sum = 0, n = 0;
  for (let i = 0; i < ks.length; i++) for (let j = i + 1; j < ks.length; j++) { sum += corr(R[ks[i]], R[ks[j]]); n++; }
  assert.ok(sum / n > 0.1, `average correlation ${(sum / n).toFixed(2)} shows a shared market`);
  const vol = k => sd(R[k]) * Math.sqrt(365);
  assert.ok(vol('BYTE.TQ') > vol('FARM.TQ') * 1.5, 'technology moves more than consumer staples');
  for (const k of ks) { assert.ok(vol(k) > 0.12 && vol(k) < 0.6, `${k} volatility ${vol(k).toFixed(2)}`); assert.ok(Math.max(...R[k].map(Math.abs)) < 0.2, `${k} has no absurd daily jump`); }
});
test('fictional news: from the epoch on, never in the future, labelled, and it moves the price at its minute', () => {
  const s = createSim(TQ.COMPANIES), now = EPOCH + 60 * DAY + 7 * 36e5;
  const all = s.news(ANCHOR, now + 30 * DAY, now);
  assert.ok(all.length > 10, 'news happens');
  assert.ok(all.every(e => e.t <= now && e.t >= EPOCH && e.fictional && e.why.length > 40), 'no future news, nothing before v2');
  assert.ok(all.every((e, i) => !i || all[i - 1].t >= e.t), 'newest first');
  const titles = [...COMPANY_EVENTS, ...MARKET_EVENTS].map(x => x[2]);
  assert.ok(all.every(e => titles.some(t => e.title === t.replace('{n}', e.name || ''))));
  const co = all.find(e => e.k);
  const jump = Math.log(s.priceAt(co.k, co.t) / s.priceAt(co.k, co.t - 5 * MIN));
  assert.ok(co.direction === 'up' ? jump > 0.01 : jump < -0.01, `${co.title}: ${(jump * 100).toFixed(1)}%`);
  assert.ok(s.news(EPOCH, now, now, 'FARM.TQ').every(e => e.k === null || e.k === 'FARM.TQ'));
});
test('candles never extend past now, and ALL covers the whole history quickly', () => {
  const s = createSim(TQ.COMPANIES), now = EPOCH + 3 * DAY + 999 * MIN;
  for (const r of Object.keys(s.RANGES)) { const p = s.candles('PLAY.TQ', r, now).points; assert.ok(p.every(x => x.t <= now), r); assert.equal(p.at(-1).c, s.priceAt('PLAY.TQ', now), r); }
  const practice = TQ.COMPANIES.filter(c => c.fictional);
  const t0 = Date.now(); for (const c of practice) s.candles(c.k, 'ALL', now);
  assert.ok(Date.now() - t0 < 5000, 'six ALL charts in under 5 s');
  const all = s.candles('PLAY.TQ', 'ALL', now).points; assert.ok(all[0].t <= ANCHOR + 14 * DAY && all.length < 120);
  assert.ok(all.every(p => p.v > 0), 'every bar has volume');
});
test('the provider serves news and a risk profile', async () => {
  const p = simProvider(TQ.COMPANIES, () => EPOCH + 40 * DAY);
  const n = await p.news(null, 40); assert.ok(n.length > 0 && n.every(e => e.t <= EPOCH + 40 * DAY));
  assert.deepEqual(Object.keys(p.profile('BYTE.TQ')).sort(), ['beta', 'volatility']);
});

/* ---------- 5-second prices (Improvement 4) ---------- */
test('from FINE prices move every 5 seconds; whole minutes and everything before FINE are unchanged', () => {
  const Sim = require('./sim'), TQ2 = require('./core'), a = Sim.createSim(TQ2.COMPANIES), k = 'BYTE.TQ';
  const m = Math.floor((Sim.FINE + 3 * 864e5 + 1234567) / 6e4) * 6e4, ticks = [...Array(13)].map((_, j) => a.priceAt(k, m + j * 5e3));
  assert.ok(new Set(ticks).size > 3, 'the price moves within the minute');
  assert.equal(a.priceAt(k, m + 4999), a.priceAt(k, m), 'one price per 5-second tick');
  /* At a whole minute the wiggle is zero: the price is the one-minute model's price (linear between 5-minute nodes). */
  const n0 = Math.floor(m / 3e5) * 3e5, n1 = n0 + 3e5, f = (m - n0) / 3e5;
  const lin = Math.exp(Math.log(a.priceAt(k, n0)) * (1 - f) + Math.log(a.priceAt(k, n1)) * f);
  assert.ok(Math.abs(a.priceAt(k, m) - lin) <= 0.011, 'whole-minute prices follow the minute model');
  /* Before FINE: one price per minute, as before, so earlier trades stay on their price line. */
  const old = Math.floor((Sim.FINE - 7200e3) / 6e4) * 6e4;
  assert.equal(a.priceAt(k, old + 55e3), a.priceAt(k, old));
  /* Quote, last candle and trade price agree at any moment. */
  const now = m + 23e3, q = a.quote(k, now), c = a.candles(k, '1D', now).points.at(-1);
  assert.equal(q.price, a.priceAt(k, now)); assert.equal(c.c, q.price); assert.equal(q.asOf, m + 20e3);
  /* Movement is realistic: within a minute it stays within a fraction of a percent. */
  for (const s of TQ2.COMPANIES.map(x => x.k)) { const p = [...Array(13)].map((_, j) => a.priceAt(s, m + j * 5e3)); assert.ok((Math.max(...p) - Math.min(...p)) / p[0] < 0.006, s); }
});
