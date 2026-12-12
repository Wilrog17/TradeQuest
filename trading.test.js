/* Phase 1: simulated market, ticker safety, quantities, cost basis, trade history, performance and reset. */
const test = require('node:test'), assert = require('node:assert');
const fs = require('node:fs'), os = require('node:os'), path = require('node:path');
const {DatabaseSync} = require('node:sqlite');
const TQ = require('./core'), {createSim, simProvider, ANCHOR} = require('./sim');
const {createMarket} = require('./market'), {createServer} = require('./server');
const T0 = Date.parse('2026-12-10T15:30:00Z'), MIN = 6e4, DAY = TQ.DAY;
/* An account holding $10,000 of simulated capital (the same as an account from before capital rewards). New accounts
   start with TQ.START_CASH; these portfolio tests need room for larger trades. */
const funded = (now) => Object.assign(TQ.fresh(now), {cash:10000, capital:{legacy:10000, grants:[]}, start:{t:now??null, cash:10000, hold:{}}});

/* ---------- simulated prices ---------- */
test('simulated prices are deterministic, move minute to minute, and stay realistic', () => {
  const a = createSim(TQ.COMPANIES), b = createSim(TQ.COMPANIES);
  for (const c of TQ.COMPANIES) {
    assert.equal(a.priceAt(c.k, T0), b.priceAt(c.k, T0), 'same moment, same price on every server');
    const day = Array.from({length:60}, (_,m) => a.priceAt(c.k, T0+m*MIN));
    assert.ok(new Set(day).size >= 4, `${c.k} moves during the hour`);
    const year = a.candles(c.k, '1Y', T0).points.map(p => p.c);
    assert.ok(Math.min(...year) > c.p*0.3 && Math.max(...year) < c.p*4, `${c.k} stays within a believable range`);
    const r = year.slice(1).map((x,i) => Math.log(x/year[i])), m = r.reduce((x,y)=>x+y)/r.length;
    const vol = Math.sqrt(r.reduce((x,y)=>x+(y-m)**2,0)/r.length*52); // 1Y is weekly bars
    assert.ok(vol > 0.1 && vol < 0.7, `${c.k} yearly volatility ${vol.toFixed(2)} is realistic`);
  }
});
test('the day joins up: a day closes where the next opens, and prices are in cents', () => {
  const s = createSim(TQ.COMPANIES), d = s.dayOf(T0), k = 'BYTE.TQ';
  assert.equal(s.priceAt(k, ANCHOR + d*DAY), s.close(k, d-1));
  for (let m=0; m<30; m++) { const p = s.priceAt(k, T0+m*MIN); assert.equal(Math.round(p*100)/100, p); }
});
test('quotes: SIM status, change from the previous close, a 30-day spark line ending at the price', () => {
  const s = createSim(TQ.COMPANIES), q = s.quote('FARM.TQ', T0);
  assert.equal(q.status, 'SIM');
  assert.equal(q.change, Math.round((q.price-q.prevClose)*100)/100);
  assert.equal(q.spark.length, 30); assert.equal(q.spark.at(-1), q.price);
  assert.ok(q.low <= q.price && q.price <= q.high && q.volume > 0);
  assert.equal(q.asOf % MIN, 0);
  assert.ok(s.quote('NOPE', T0).error);
});
test('chart ranges: every range has points in time order, ending now, with consistent bars', () => {
  const s = createSim(TQ.COMPANIES), dayStart = ANCHOR + s.dayOf(T0)*DAY;
  /* Bars are capped near 100 so candles stay readable: 15-minute, 2-hour, daily, 2-day, weekly and 2-week bars. */
  const counts = {'1D':Math.ceil((T0-dayStart)/(15*MIN))+1, '1W':84, '1M':30, '3M':91, '6M':91, '1Y':52, 'ALL':Math.ceil((s.dayOf(T0)+1)/14)};
  for (const [range, n] of Object.entries(counts)) {
    const {points} = s.candles('MEDI.TQ', range, T0);
    assert.equal(points.length, n, range);
    assert.ok(points.every((p,i) => !i || p.t > points[i-1].t), range+' in order');
    assert.ok(points.every(p => p.l <= Math.min(p.o,p.c) && p.h >= Math.max(p.o,p.c)), range+' high and low contain open and close');
    assert.equal(points.at(-1).c, s.priceAt('MEDI.TQ', T0), range+' ends at the current price');
  }
  const today = s.candles('MEDI.TQ', '1D', T0).points;
  assert.equal(today[0].c, s.quote('MEDI.TQ', T0).prevClose, '1D starts at the previous close, matching the "today" change');
  assert.ok(s.candles('MEDI.TQ', '5Y', T0).error);
});
test('the provider uses the injected clock', async () => {
  let now = T0; const p = simProvider(TQ.COMPANIES, () => now);
  const first = (await p.quotes(['RAIL.TQ']))[0].price; now += 37*MIN;
  assert.notEqual((await p.quotes(['RAIL.TQ']))[0].price, first);
  assert.equal(p.priceAt('RAIL.TQ', T0), first);
});

/* ---------- ticker safety ---------- */
test('practice tickers cannot be mistaken for real symbols, and the licensed provider refuses them', () => {
  const practice = TQ.COMPANIES.filter(c => c.fictional), real = TQ.COMPANIES.filter(c => !c.fictional);
  assert.equal(practice.length, 6); assert.ok(practice.every(c => /^[A-Z]{4}\.TQ$/.test(c.k)));
  assert.ok(real.length >= 50 && real.every(c => c.real && /^[A-Z]{1,5}$/.test(c.k)), 'real companies use their Nasdaq tickers, never .TQ');
  const env = {MARKET_PROVIDER:'marketdata', MARKETDATA_TOKEN:'t', MARKET_LICENSE_CONFIRMED:'yes'};
  assert.throws(() => createMarket(env), /fictional/);
  assert.throws(() => createMarket({MARKET_PROVIDER:'nasdaq'}), /Unknown/);
});
test('migration renames old tickers in holdings and watchlist, backfills cost basis, and is safe to repeat', () => {
  const old = {xp:40, cash:9800, hold:{SOLR:2, BYTE:1}, watch:['PLAY','SOLR','PLAY.TQ'], trades:3};
  const s = TQ.migrate(old);
  assert.deepEqual(s.hold, {'SOLR.TQ':2, 'BYTE.TQ':1});
  assert.deepEqual(s.watch, ['PLAY.TQ','SOLR.TQ']);
  /* Every earlier trade used the fixed DEMO sample price. */
  assert.deepEqual(s.basis, {'SOLR.TQ':85, 'BYTE.TQ':128.4});
  assert.deepEqual(s.start, {t:null, cash:9800, hold:{'SOLR.TQ':2, 'BYTE.TQ':1}});
  assert.equal(s.xp, 40); assert.equal(s.trades, 3);
  const again = TQ.migrate(JSON.parse(JSON.stringify(s)));
  assert.deepEqual(again, s);
});
test('old tickers still work in actions, so an old browser tab does not break', () => {
  const s = funded();
  assert.ok(!TQ.act(s,'buy',{k:'SOLR',qty:2},{price:10}).error);
  assert.equal(s.hold['SOLR.TQ'], 2);
  TQ.act(s,'watch',{k:'PLAY'}); assert.deepEqual(s.watch, ['PLAY.TQ']);
});

/* ---------- quantities and cost basis ---------- */
test('buying and selling several shares tracks cost basis, average price and realized gains', () => {
  const s = funded(), k = 'BYTE.TQ';
  const b1 = TQ.act(s,'buy',{k,qty:10},{price:100,now:T0});
  assert.deepEqual(b1.trade, {t:T0, round:0, k, side:'buy', qty:10, price:100, total:1000, realized:null, cash:9000});
  TQ.act(s,'buy',{k,qty:10},{price:110,now:T0+1});
  assert.equal(s.hold[k], 20); assert.equal(s.basis[k], 2100);                 // average 105
  const sell = TQ.act(s,'sell',{k,qty:5},{price:120,now:T0+2}).trade;
  assert.equal(sell.realized, 75);                                             // (120-105)*5
  assert.equal(s.basis[k], 1575); assert.equal(s.basis[k]/s.hold[k], 105);    // average unchanged by a sale
  TQ.act(s,'sell',{k,qty:15},{price:90,now:T0+3});
  assert.equal(s.hold[k], undefined); assert.equal(s.basis[k], undefined);
  assert.equal(s.realized, 75 - 225); assert.equal(s.cash, 10000 - 1000 - 1100 + 600 + 1350);
  assert.equal(s.trades, 4); assert.equal(s.xp, 0);
});
test('quantities are validated and trades that cannot be paid for or covered are refused', () => {
  const s = funded(), k = 'FARM.TQ';
  for (const qty of [0, -1, 1.5, '5', null, 1e6, NaN]) assert.match(TQ.act(s,'buy',{k,qty},{price:10}).error, /whole number/, String(qty));
  assert.match(TQ.act(s,'buy',{k,qty:101},{price:100}).error, /Not enough virtual cash/);
  TQ.act(s,'buy',{k,qty:3},{price:10});
  assert.match(TQ.act(s,'sell',{k,qty:4},{price:10}).error, /own 3 shares/);
  assert.equal(TQ.act(s,'buy',{k},{price:10}).trade.qty, 1, 'no quantity means one share');
  assert.equal(s.cash, 10000 - 40);
});
test('portfolio reset starts a new round and keeps learning progress, XP and achievements', () => {
  const s = funded(); s.xp = 120; s.done = [0,1];
  TQ.act(s,'buy',{k:'MEDI.TQ',qty:5},{price:50,now:T0});
  assert.equal(s.earned.trade, TQ.view(s,T0,0).achievements.find(a=>a.id==='trade').date);
  const r = TQ.act(s,'portfolioReset',{},{now:T0+DAY});
  assert.equal(r.round, 1);
  assert.deepEqual([s.cash, s.hold, s.basis, s.realized, s.round], [10000, {}, {}, 0, 1]);
  assert.deepEqual(s.start, {t:T0+DAY, cash:10000, hold:{}});
  assert.equal(s.xp, 120); assert.deepEqual(s.done, [0,1]); assert.equal(s.trades, 1);
  assert.ok(TQ.view(s,T0+DAY,0).achievements.find(a=>a.id==='trade').done);
});
test('performance replays trades from the starting position', () => {
  const start = {t:null, cash:10000, hold:{}}, price = (k,t) => t < 100 ? 10 : 20;
  const trades = [{t:50, k:'SOLR.TQ', side:'buy', qty:100, cash:9000}, {t:150, k:'SOLR.TQ', side:'sell', qty:50, cash:10000}];
  assert.deepEqual(TQ.performance(start, trades, [0, 60, 120, 200], price).map(p=>p.value), [10000, 10000, 11000, 11000]);
  const legacy = {t:null, cash:500, hold:{'SOLR.TQ':2}};
  assert.deepEqual(TQ.performance(legacy, [], [0], ()=>NaN)[0].value, null, 'an unknown price is never filled in');
});

/* ---------- server ---------- */
async function boot(t, market) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'tq-')), file = path.join(dir, 'test.db');
  const server = createServer(file, market); await new Promise(r=>server.listen(0,r));
  t.after(() => { server.close(); fs.rmSync(dir, {recursive:true, force:true}); });
  const call = async (name, body={}, cookie='') => {
    const r = await fetch(`http://localhost:${server.address().port}/api/${name}`, {method:'POST', headers:{'Content-Type':'application/json', cookie}, body:JSON.stringify(body)});
    return {status:r.status, cookie:(r.headers.get('set-cookie')||'').split(';')[0], ...await r.json()};
  };
  const {cookie} = await call('signup', {email:'t@example.com', password:'long-enough-pw', birth:'2000-01-01'});
  return {call, cookie, file};
}
test('server: trades are logged with the record, listed newest first, and deleted with the account', async t => {
  const {call, cookie, file} = await boot(t);
  assert.equal((await call('buy', {k:'BYTE.TQ', qty:3}, cookie)).status, 200);
  const sold = await call('sell', {k:'BYTE.TQ', qty:1}, cookie);
  assert.equal(sold.view.hold['BYTE.TQ'], 2);
  assert.equal(typeof sold.result.trade.realized, 'number');
  assert.equal((await call('buy', {k:'BYTE.TQ', qty:2.5}, cookie)).status, 400);
  const list = (await call('trades', {}, cookie)).result;
  assert.deepEqual(list.trades.map(x=>[x.side,x.qty]), [['sell',1],['buy',3]]);
  assert.equal((await call('trades', {k:'FARM.TQ'}, cookie)).result.trades.length, 0);
  assert.equal((await call('trades', {k:'NOPE'}, cookie)).status, 400);
  assert.equal(JSON.stringify(sold.view).includes('"side"'), false, 'the log is not sent with every response');
  await call('delete', {password:'long-enough-pw'}, cookie);
  const db = new DatabaseSync(file);
  assert.equal(db.prepare('SELECT COUNT(*) n FROM trades').get().n, 0, 'account deletion removes trade history');
  assert.equal(db.prepare('SELECT COUNT(*) n FROM users').get().n, 0);
  db.close();
});
test('server: simultaneous trades each get one log row', async t => {
  const slow = {async quotes(ks) { await new Promise(r=>setTimeout(r,5)); return ks.map(symbol=>({symbol,price:10,status:'DEMO'})); }};
  const {call, cookie} = await boot(t, slow);
  await Promise.all(Array.from({length:5}, () => call('buy', {k:'SOLR.TQ', qty:2}, cookie)));
  assert.equal((await call('state', {}, cookie)).view.cash, TQ.START_CASH - 100);
  assert.equal((await call('trades', {}, cookie)).result.trades.length, 5);
});
test('server: performance history, chart ranges and reset', async t => {
  const {call, cookie} = await boot(t);
  await call('buy', {k:'PLAY.TQ', qty:10}, cookie);
  const perf = (await call('performance', {range:'1M'}, cookie)).result;
  assert.ok(perf.points.length >= 2 && perf.points.every(p => typeof p.value==='number'));
  assert.equal(perf.estimated, false);
  for (const range of ['1D','1W','1M','3M','6M','1Y']) assert.ok((await call('candles', {k:'PLAY.TQ', range}, cookie)).result.points.length > 0, range);
  const reset = await call('portfolioReset', {}, cookie);
  assert.equal(reset.view.cash, TQ.START_CASH, 'a reset returns to the capital unlocked so far'); assert.deepEqual(reset.view.hold, {}); assert.equal(reset.view.round, 1);
  assert.equal((await call('trades', {}, cookie)).result.trades.length, 0, 'the new round starts with an empty log');
  assert.equal((await call('trades', {round:0}, cookie)).result.trades.length, 1, 'the old round is kept');
});
test('performance never starts before the portfolio did, and a young portfolio still gets a shaped chart', () => {
  const start = T0 - 3*60*MIN, times = TQ.perfTimes('1M', T0, start);
  assert.equal(times[0], start); assert.equal(times.at(-1), T0);
  assert.ok(times.length >= 30 && times.length <= 400);
  const old = TQ.perfTimes('1M', T0, null);
  assert.equal(old[0], T0 - 30*DAY); assert.equal(old.length, 121); // 6-hour points over a month
  assert.equal(TQ.fresh(T0).start.t, T0);
});
test('server: a new account starts its performance history at sign-up', async t => {
  const before = Date.now(), {call, cookie} = await boot(t);
  const pts = (await call('performance', {range:'1Y'}, cookie)).result.points;
  assert.ok(pts[0].t >= before - 1000, 'no history from before the account existed');
  assert.ok(pts.every(p => p.value === TQ.START_CASH && p.capital === TQ.START_CASH));
});
test('server: a repeated order id (double tap, retry) trades once and writes one log row', async t => {
  const {call, cookie} = await boot(t);
  const a = await call('buy', {k:'FARM.TQ', qty:4, oid:'order-0001-aaaa'}, cookie);
  const b = await call('buy', {k:'FARM.TQ', qty:4, oid:'order-0001-aaaa'}, cookie);
  const [c] = await Promise.all([call('buy', {k:'FARM.TQ', qty:1, oid:'order-0002-bbbb'}, cookie), call('buy', {k:'FARM.TQ', qty:1, oid:'order-0002-bbbb'}, cookie)]);
  assert.equal(a.status, 200); assert.equal(b.status, 200); assert.equal(c.status, 200);
  assert.equal(b.result.duplicate, true); assert.deepEqual(b.result.trade, a.result.trade);
  assert.equal(b.view.hold['FARM.TQ'], 4);
  assert.equal((await call('state', {}, cookie)).view.hold['FARM.TQ'], 5, 'the parallel pair bought one share, not two');
  assert.equal((await call('trades', {}, cookie)).result.trades.length, 2, 'exactly one row per order id');
  assert.equal((await call('buy', {k:'FARM.TQ', qty:1, oid:'bad id!'}, cookie)).status, 400);
});
test('server: chart markers ask for one company since a time; news and company risk endpoints', async t => {
  const {call, cookie} = await boot(t);
  await call('buy', {k:'MEDI.TQ', qty:2}, cookie); await call('buy', {k:'FARM.TQ', qty:1}, cookie);
  const all = (await call('trades', {k:'MEDI.TQ', limit:500, since:0}, cookie)).result.trades;
  assert.equal(all.length, 1); assert.equal(all[0].k, 'MEDI.TQ');
  assert.equal((await call('trades', {k:'MEDI.TQ', limit:500, since:Date.now()+DAY}, cookie)).result.trades.length, 0);
  const n = await call('news', {k:'MEDI.TQ', days:90}, cookie);
  assert.equal(n.status, 200); assert.equal(n.result.fictional, true);
  assert.ok(n.result.news.every(e => e.fictional && (e.k===null || e.k==='MEDI.TQ') && e.t <= Date.now()));
  assert.equal((await call('news', {k:'NOPE'}, cookie)).status, 400);
  const co = (await call('company', {k:'BYTE.TQ'}, cookie)).result.risk;
  assert.ok(co.beta > 1 && co.volatility > 0.3, 'technology is the high-beta, high-volatility sector');
  assert.equal((await call('company', {k:'NOPE'}, cookie)).status, 400);
});
test('cost basis with awkward prices: partial sales leave the basis at exactly zero and realized equals proceeds minus cost', () => {
  const s = funded(), k = 'MEDI.TQ';
  TQ.act(s,'buy',{k,qty:3},{price:33.33,now:T0}); TQ.act(s,'buy',{k,qty:4},{price:41.17,now:T0+1});
  const cost = 99.99 + 164.68; assert.equal(s.basis[k], cost);
  const a = TQ.act(s,'sell',{k,qty:2},{price:40.01,now:T0+2}).trade, b = TQ.act(s,'sell',{k,qty:5},{price:38.77,now:T0+3}).trade;
  assert.equal(s.hold[k], undefined); assert.equal(s.basis[k], undefined, 'no stray cents of basis are left behind');
  const proceeds = a.total + b.total;
  assert.equal(Math.round((a.realized + b.realized)*100), Math.round((proceeds - cost)*100));
  assert.equal(Math.round(s.cash*100), Math.round((10000 - cost + proceeds)*100));
});
test('tips: dismissing is remembered, unknown tips are refused, and they can all come back', () => {
  const s = funded();
  assert.deepEqual(TQ.act(s,'tipDismiss',{id:'chart-candles'}), {});
  TQ.act(s,'tipDismiss',{id:'chart-candles'});
  assert.deepEqual(s.tips, ['chart-candles']);
  assert.ok(TQ.act(s,'tipDismiss',{id:'nope'}).error);
  assert.deepEqual(TQ.view(s, T0).tips, ['chart-candles']);
  for (const id of TQ.TIPS) assert.deepEqual(TQ.act(s,'tipDismiss',{id}), {}, `${id} is an allowed tip`);
  assert.ok(['chart-candles','risk-volatility','portfolio-diversify','profile-ratios','order-review'].every(id => TQ.TIPS.includes(id)), 'candlesticks, risk, diversification, fundamentals and costs each have a tip');
  TQ.act(s,'tipsReset',{}); assert.deepEqual(s.tips, []);
  assert.equal('orders' in TQ.view(s, T0), false, 'order ids stay on the server');
});
test('server: watchlist and dismissed tips persist across sign-out and sign-in', async t => {
  const {call, cookie} = await boot(t);
  await call('watch', {k:'RAIL.TQ'}, cookie); await call('watch', {k:'PLAY.TQ'}, cookie); await call('watch', {k:'RAIL.TQ'}, cookie);
  assert.equal((await call('tipDismiss', {id:'market-sim'}, cookie)).status, 200);
  await call('logout', {}, cookie);
  const again = await call('login', {email:'t@example.com', password:'long-enough-pw'});
  const v = (await call('state', {}, again.cookie)).view;
  assert.deepEqual(v.watch, ['PLAY.TQ']); assert.deepEqual(v.tips, ['market-sim']);
});
