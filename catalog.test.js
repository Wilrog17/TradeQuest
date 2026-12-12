/* The real-company catalog: every ticker and name is checked against Nasdaq Trader's symbol directory (the matching
   lines are in fixtures/nasdaq-listed.txt), prices stay simulated and labelled, no news is invented about real
   companies, and the practice companies' prices and news are exactly as before. */
const test = require('node:test'), assert = require('node:assert'), fs = require('node:fs');
const TQ = require('./core'), CAT = require('./catalog'), {createSim, EPOCH} = require('./sim');
const rows = fs.readFileSync(__dirname + '/fixtures/nasdaq-listed.txt', 'utf8').trim().split('\n');
const head = rows[0].split('|'), dir = new Map(rows.slice(1, -1).map(l => { const f = l.split('|'); return [f[0], Object.fromEntries(head.map((h,i)=>[h,f[i]]))]; }));

test('the fixture is the official directory format and dated', () => {
  assert.equal(rows[0], 'Symbol|Security Name|Market Category|Test Issue|Financial Status|Round Lot Size|ETF|NextShares');
  assert.match(rows.at(-1), /^File Creation Time: 1211202618:01/);
  assert.equal(CAT.LISTED, '2026-12-11');
});

test('every real ticker is listed on Nasdaq under the same name, as a normal common or depositary share', () => {
  assert.ok(CAT.REAL.length >= 80, `${CAT.REAL.length} real companies`);
  for (const [k,,legal] of CAT.REAL) {
    const d = dir.get(k); assert.ok(d, `${k} is in the Nasdaq directory`);
    assert.equal(d['Security Name'], legal, `${k} name matches`);
    assert.equal(d['Test Issue'], 'N', `${k} is not a test issue`); assert.equal(d.ETF, 'N', `${k} is not an ETF`);
    assert.equal(d['Financial Status'], 'N', `${k} is in normal standing`);
  }
});

test('tickers are unique, never .TQ, never an old practice ticker, and one share class per company', () => {
  const ks = CAT.REAL.map(r => r[0]); assert.equal(new Set(ks).size, ks.length);
  const old = TQ.COMPANIES.filter(c => c.fictional).map(c => c.k.replace('.TQ', ''));
  for (const k of ks) { assert.ok(!k.endsWith('.TQ')); assert.ok(!old.includes(k), `${k} would be renamed by canon()`); assert.equal(TQ.canon(k), k); }
  assert.ok(!(ks.includes('GOOG') && ks.includes('GOOGL')));
  assert.equal(new Set(TQ.COMPANIES.map(c => c.k)).size, TQ.COMPANIES.length);
});

test('sectors, themes and descriptions are present, with no figures or rankings', () => {
  for (const [k, n,, sec, themes, about] of CAT.REAL) {
    assert.ok(Object.hasOwn(CAT.SIM_SECTOR, sec), `${k} sector ${sec}`); assert.ok(Array.isArray(themes) && themes.every(t => t === 'AI'));
    assert.ok(n && about.length > 30 && about.length < 200, k);
    assert.ok(!/\d/.test(about.replace(/\b(2K|365)\b/g, '')), `${k}: no numbers in the description`);
    assert.ok(!/\b(largest|biggest|leading|best|top|#1|number one)\b/i.test(about), `${k}: no ranking claims`);
  }
  const secs = new Set(CAT.REAL.map(r => r[3])); for (const s of ['Technology','Semiconductors','Health','Consumer','Financials']) assert.ok(secs.has(s), s);
});

test('real companies get simulated prices from a synthetic level, and no company news', () => {
  const sim = createSim(TQ.COMPANIES), real = TQ.COMPANIES.filter(c => c.real), end = EPOCH + 365 * TQ.DAY;
  for (const c of real) {
    assert.ok(Math.abs(sim.priceAt(c.k, EPOCH) - TQ.anchorLevel(c.k)) <= 0.02, `${c.k} starts at its synthetic level`);
    assert.ok(TQ.anchorLevel(c.k) >= 12 && TQ.anchorLevel(c.k) < 240);
    assert.equal(sim.quote(c.k, EPOCH + 1e6).status, 'SIM');
  }
  const news = sim.news(EPOCH, end, end);
  assert.ok(news.every(e => e.k === null || TQ.COMPANIES.find(c => c.k === e.k).fictional), 'company news only for fictional companies');
});

test('adding the catalog changed nothing for the practice companies: prices, news and risk profiles', () => {
  const snap = require('./fixtures/sim-snapshot.json'), sim = createSim(TQ.COMPANIES), end = EPOCH + 365 * TQ.DAY;
  for (const [k, ps] of Object.entries(snap.prices)) snap.times.forEach((t, j) => assert.equal(sim.priceAt(k, t), ps[j], `${k} at ${new Date(t).toISOString()}`));
  assert.deepEqual(sim.news(EPOCH, end, end).map(n => [n.id, n.k, n.title]), snap.news);
  for (const [k, p] of Object.entries(snap.profiles)) assert.deepEqual(sim.profile(k), p);
});
