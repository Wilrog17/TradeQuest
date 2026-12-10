/* The 12-step learner journey from the Markets & Complete Curriculum milestone, in a real browser at phone size:
   sign up, complete a lesson, earn XP, open Markets, open a chart, buy several shares, see the chart marker, see the
   portfolio update, sell some, check cash / holdings / cost basis / realized gain exactly, reload, and confirm that
   Learn progress did not change. Run with: npm run e2e (needs Playwright and Chromium; not part of npm test).
   Uses a throwaway database and port, and never touches tradequest.db. */
const {chromium} = require('playwright');
const fs = require('fs'), os = require('os'), path = require('path'), assert = require('assert');
const {createServer} = require('../server');
const {createMarket} = require('../market');
const {createMailer} = require('../mailer');
const TQ = require('../core');

const cents = x => Math.round(x * 100) / 100;
const money = x => '$' + x.toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2});

(async () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'tq-journey-'));
  /* The simulated market's clock can be moved forward, so the sale happens at a different price from the purchase. */
  let ahead = 0;
  const srv = createServer(path.join(dir, 'j.db'), createMarket({MARKET_PROVIDER: 'sim'}, {now: () => Date.now() + ahead}), createMailer({log: () => {}, production: false}));
  await new Promise(r => srv.listen(0, r));
  const B = `http://localhost:${srv.address().port}/`, b = await chromium.launch(), problems = [];
  const step = (n, what) => console.log(`  ${String(n).padStart(2)}. ${what}`);
  try {
    const ctx = await b.newContext({viewport: {width: 390, height: 844}, hasTouch: true}), p = await ctx.newPage();
    p.on('pageerror', e => problems.push(e.message));
    p.on('console', m => m.type() === 'error' && !/401/.test(m.text()) && problems.push(m.text()));
    const state = () => p.evaluate(() => fetch('/api/state', {method: 'POST', headers: {'Content-Type': 'application/json'}, body: '{}'}).then(r => r.json()).then(r => r.view));
    const trades = () => p.evaluate(() => fetch('/api/trades', {method: 'POST', headers: {'Content-Type': 'application/json'}, body: '{"k":"BYTE.TQ"}'}).then(r => r.json()).then(r => r.result.trades));

    /* 1. Sign up. */
    await p.goto(B); await p.fill('#email', 'journey@example.test'); await p.fill('#pw', 'correct horse battery'); await p.fill('#birth', '2000-01-01');
    await p.click('#auth button'); await p.waitForSelector('.hero');
    let v = await state(); assert.equal(v.xp, 0); assert.equal(v.cash, 10000); step(1, 'signed up with $10,000.00 virtual cash and 0 XP');

    /* 2-3. Complete lesson 1 and earn XP. */
    await p.click('[data-a=continue] >> nth=0'); await p.waitForSelector('[data-a=quiz]'); await p.click('[data-a=quiz]'); await p.waitForSelector('[data-a=quizAnswer]');
    for (let n = 0; n < 20 && await p.locator('[data-a=quizAnswer]').count(); n++) {
      const qt = await p.locator('.card h3').first().innerText(), ok = TQ.LESSONS[0].quiz.find(x => x.q === qt).o[0];
      await p.locator('label', {hasText: ok}).first().click(); await p.click('[data-a=quizAnswer]'); await p.click('[data-a=quizNext]'); await p.waitForTimeout(120);
    }
    assert.match(await p.locator('h1').first().innerText(), /^Passed/);
    /* The first pass earns an achievement: it is celebrated once in a dismissable toast. */
    await p.waitForSelector('.ach-toast'); assert.equal(await p.locator('.ach-toast b').innerText(), 'First lesson passed');
    await p.click('.ach-x'); await p.waitForSelector('.ach-toast', {state: 'detached'});
    v = await state(); const learned = {xp: v.xp, frontier: v.frontier, done: [...v.done]};
    assert.ok(learned.xp > 0); assert.deepEqual(learned.done, [0]); assert.equal(learned.frontier, 1);
    step(2, 'completed lesson 1 (quiz passed)'); step(3, `earned ${learned.xp} XP; next lesson is lesson 2`);

    /* 4. Markets. */
    await p.goto(B + '#market'); await p.waitForSelector('.card.stock');
    assert.equal(await p.locator('.card.stock').count(), TQ.COMPANIES.length); assert.match(await p.locator('main').innerText(), /SIMULATED/);
    step(4, `opened Markets: ${TQ.COMPANIES.length} fictional companies, labelled simulated`);

    /* 5. Chart. */
    await p.click('a.btn[href="#market/BYTE.TQ"]'); await p.waitForSelector('.pchart');
    await p.click('[data-a=range][data-v="1D"]'); await p.waitForSelector('.pchart .pc-focus[aria-label*=", 1D."]');
    step(5, 'opened the BYTE.TQ chart (1D candles with volume)');

    /* 6. Buy several shares. */
    await p.fill('#qty', '7'); await p.click('[data-a=reviewOrder]'); await p.waitForSelector('[data-a=confirmOrder]');
    await p.click('[data-a=confirmOrder]'); await p.waitForSelector('.note.ok');
    let t = await trades(); assert.equal(t.length, 1); const buy = t[0];
    assert.equal(buy.side, 'buy'); assert.equal(buy.qty, 7); assert.equal(buy.total, cents(buy.price * 7));
    v = await state(); assert.equal(v.hold['BYTE.TQ'], 7); assert.equal(v.cash, cents(10000 - buy.total));
    step(6, `bought 7 shares at ${money(buy.price)} = ${money(buy.total)}; cash ${money(v.cash)}`);

    /* 7. Chart marker. */
    await p.waitForSelector('.pc-mk.buy'); assert.match(await p.locator('.pc-mk.buy').getAttribute('aria-label'), new RegExp(`^Bought 7 shares at \\${money(buy.price)}`));
    step(7, 'BUY marker shows on the chart with quantity, price and time');

    /* 8. Portfolio. */
    await p.goto(B + '#portfolio'); await p.waitForSelector('a.hrow');
    let row = await p.locator('a.hrow').first().innerText();
    assert.match(row, /BYTE\.TQ/); assert.match(row, /Shares\s*7/); assert.ok(row.includes(money(cents(buy.total / 7))), 'average cost = total ÷ 7');
    assert.ok((await p.locator('.stats4').innerText()).includes(money(cents(10000 - buy.total))), 'virtual cash on the page');
    step(8, `portfolio shows 7 shares at an average cost of ${money(cents(buy.total / 7))}`);

    /* 9. Sell some, three simulated hours later. */
    ahead = 3 * 3600e3;
    await p.goto(B + '#market/BYTE.TQ'); await p.waitForSelector('.pchart');
    await p.click('[data-a=side][data-v=sell]'); await p.fill('#qty', '3'); await p.click('[data-a=reviewOrder]'); await p.click('[data-a=confirmOrder]');
    await p.waitForFunction(() => /Sold 3 shares/.test(document.querySelector('.note.ok')?.textContent || ''));
    t = await trades(); const sell = t[0]; assert.equal(sell.side, 'sell'); assert.equal(sell.qty, 3);
    assert.notEqual(sell.price, buy.price, 'the price moved between the trades, so the realized gain is not trivially zero');
    step(9, `sold 3 shares at ${money(sell.price)} = ${money(sell.total)}`);

    /* 10. Exact checks: cash, holdings, cost basis, realized gain. */
    const soldCost = cents(buy.total * 3 / 7), basis = cents(buy.total - soldCost), realized = cents(sell.total - soldCost), cash = cents(10000 - buy.total + sell.total);
    v = await state();
    assert.equal(v.hold['BYTE.TQ'], 4); assert.equal(v.basis['BYTE.TQ'], basis); assert.equal(v.realized, realized); assert.equal(v.cash, cash);
    assert.equal(sell.realized, realized);
    await p.goto(B + '#portfolio'); await p.waitForSelector('a.hrow');
    row = await p.locator('a.hrow').first().innerText(); assert.match(row, /Shares\s*4/); assert.ok(row.includes(money(cents(basis / 4))));
    const page = await p.locator('main').innerText(); assert.ok(page.includes(money(cash))); assert.ok(page.includes(money(Math.abs(realized))), 'realized gain on the page');
    step(10, `cash ${money(cash)}, 4 shares, basis ${money(basis)} (${money(cents(basis / 4))} each), realized ${realized < 0 ? '−' : '+'}${money(Math.abs(realized))}`);

    /* 11. Reload: everything persists, including markers. */
    await p.reload(); await p.waitForSelector('a.hrow'); assert.match(await p.locator('a.hrow').first().innerText(), /Shares\s*4/);
    v = await state(); assert.deepEqual([v.cash, v.hold['BYTE.TQ'], v.basis['BYTE.TQ'], v.realized], [cash, 4, basis, realized]);
    /* 1W, because the clock moved forward and may have crossed into a new simulated day. */
    await p.goto(B + '#market/BYTE.TQ'); await p.waitForSelector('.pchart'); await p.click('[data-a=range][data-v="1W"]');
    await p.waitForFunction(() => document.querySelectorAll('.pc-mk.buy').length === 1 && document.querySelectorAll('.pc-mk.sell').length === 1);
    step(11, 'after a reload: same cash, holdings, basis and realized gain; both markers persist');

    /* 12. Learn progress is unchanged by trading. */
    assert.deepEqual({xp: v.xp, frontier: v.frontier, done: v.done}, learned, 'trading never changes XP or progress');
    await p.goto(B + '#learn'); await p.waitForSelector('.lesson-btn');
    assert.match(await p.locator('.lesson-btn.done').first().innerText(), /What Is Investing\?/);
    step(12, `Learn progress unchanged: ${learned.xp} XP, lesson 1 done, lesson 2 next`);
  } finally { await b.close(); srv.close(); fs.rmSync(dir, {recursive: true, force: true}); }
  if (problems.length) { console.error(problems.join('\n')); process.exit(1); }
  console.log('journey ok: 12 steps');
})().catch(e => { console.error(e); process.exit(1); });
