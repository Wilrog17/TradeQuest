/* Simulated capital: $1,000 to start, more at level milestones, credited once, kept across resets,
   never counted as a gain, and existing accounts keep what they had. */
const test = require('node:test'), assert = require('node:assert');
const TQ = require('./core');
const xpFor = lv => (lv-1)*100;

test('a new account starts with $1,000 of simulated cash and the milestones are spread out', () => {
  const s = TQ.fresh(1);
  assert.equal(TQ.START_CASH, 1000); assert.equal(s.cash, 1000); assert.equal(TQ.capitalTotal(s), 1000); assert.equal(s.capital.legacy, 0);
  const tiers = TQ.capitalTiers();
  assert.ok(tiers.length >= 5 && tiers.every((t,k) => k===0 || t.level > tiers[k-1].level));
  assert.ok(tiers[0].level > 1, 'no reward for simply signing up');
  assert.ok(tiers.at(-1).level >= 40, 'the last milestone needs real progress');
});

test('reaching a milestone credits it once, with a celebration and a history entry', () => {
  const s = TQ.fresh(1); s.xp = xpFor(3) - 5;
  const r = TQ.act(s,'drillStart',{kind:Object.keys(TQ.DRILLS).find(k=>!TQ.DRILLS[k].prem)});
  assert.ok(!r.reward, 'no milestone yet');
  s.xp = xpFor(3); const r2 = TQ.act(s,'tipDismiss',{id:'market-sim'});
  assert.deepEqual(r2.reward.capital, {amount:1000, total:2000, levels:[3]});
  assert.equal(s.cash, 2000); assert.equal(s.capital.grants.length, 1);
  const r3 = TQ.act(s,'tipDismiss',{id:'chart-candles'});
  assert.ok(!r3.reward, 'the same milestone is never credited twice'); assert.equal(s.cash, 2000);
});

test('jumping past several milestones credits each one once', () => {
  const s = TQ.fresh(1); s.xp = xpFor(10);
  TQ.act(s,'tipDismiss',{id:'market-sim'});
  assert.deepEqual(s.capital.grants.map(g=>g.level), [3,5,10]);
  assert.equal(TQ.capitalTotal(s), TQ.capitalTiers().find(t=>t.level===10).total);
});

test('resetting the portfolio returns to the capital unlocked and never collects rewards again', () => {
  const s = TQ.fresh(1); s.xp = xpFor(5); TQ.act(s,'tipDismiss',{id:'market-sim'});
  const total = TQ.capitalTotal(s), ledger = JSON.stringify(s.capital);
  TQ.act(s,'buy',{k:'SOLR', qty:10},{price:50});
  for (let n=0;n<5;n++) { const r = TQ.act(s,'portfolioReset',{}); assert.ok(!r.reward); }
  assert.equal(s.cash, total); assert.equal(s.start.cash, total); assert.equal(JSON.stringify(s.capital), ledger); assert.equal(s.round, 5);
});

test('an account from before capital rewards keeps its $10,000 and gains only above it', () => {
  const old = {xp:xpFor(12), cash:7200, hold:{'SOLR.TQ':10}, basis:{'SOLR.TQ':500}, start:{t:1, cash:10000, hold:{}}, done:[], passed:[]};
  const s = TQ.migrate(JSON.parse(JSON.stringify(old)));
  assert.equal(s.capital.legacy, 10000); assert.equal(s.cash, 7200, 'nothing is taken away');
  TQ.grantCapital(s, 5);
  assert.equal(s.cash, 7200, 'milestones up to $10,000 were covered by the earlier start');
  assert.ok(s.capital.grants.every(g => g.amount===0 && g.covered));
  const again = TQ.migrate(JSON.parse(JSON.stringify(s)));
  assert.deepEqual(again.capital, s.capital, 'migrating again changes nothing');
  s.xp = xpFor(25); const r = TQ.act(s,'tipDismiss',{id:'market-sim'});
  assert.equal(r.reward.capital.amount, TQ.capitalTiers().find(t=>t.level===25).total - 10000);
  assert.equal(TQ.migrate({}).capital.legacy, 10000, 'any saved record without capital is treated as an earlier account');
  assert.equal(TQ.fresh().capital.legacy, 0);
});

test('performance replay adds capital at its time, and points carry the capital put in so far', () => {
  const start = {t:0, cash:1000, hold:{}}, price = () => 10;
  const trades = [{t:10, k:'SOLR.TQ', side:'buy', qty:50, cash:500}];
  const grants = [{level:3, amount:1000, t:20, round:0}];
  const pts = TQ.performance(start, trades, [5, 15, 25], price, grants);
  assert.deepEqual(pts.map(p=>p.value), [1000, 1000, 2000]);
  assert.deepEqual(pts.map(p=>p.capital), [1000, 1000, 2000]);
  const later = [...trades, {t:30, k:'SOLR.TQ', side:'buy', qty:10, cash:1400}];
  assert.equal(TQ.performance(start, later, [35], price, grants)[0].value, 2000, 'a later trade snapshot already includes the grant');
});

test('the view explains capital: milestones, next reward and progress, history, and capital put into this round', () => {
  const s = TQ.fresh(1); s.xp = xpFor(4) + 40; TQ.act(s,'tipDismiss',{id:'market-sim'});
  const c = TQ.view(s, Date.now(), 'UTC').capital;
  assert.equal(c.total, 2000); assert.equal(c.roundIn, 2000); assert.equal(c.start, 1000);
  assert.equal(c.next.level, 5); assert.equal(c.next.amount, 2000); assert.equal(c.next.xpNeeded, xpFor(5) - s.xp);
  assert.deepEqual(c.next.progress, [s.xp - xpFor(3), xpFor(5) - xpFor(3)]);
  assert.equal(c.history.length, 1); assert.ok(c.tiers.find(t=>t.level===3).reached);
  TQ.act(s,'portfolioReset',{});
  assert.equal(TQ.view(s, Date.now(), 'UTC').capital.roundIn, 2000, 'a new round starts with all unlocked capital');
});
