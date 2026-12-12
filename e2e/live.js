/* Live simulated prices in a real browser: prices tick every 5 seconds with a light prices-only request, the page is
   patched in place (no redraw, no flicker), the newest candle follows the price, the stock page, the market list and
   the portfolio agree, and no price requests are made on screens without prices. Run with: npm run e2e. */
const {chromium} = require('playwright');
const fs = require('fs'), os = require('os'), path = require('path'), assert = require('assert');
const {createServer} = require('../server');
const {createMarket} = require('../market');
const {createMailer} = require('../mailer');
const SHOTS = process.env.SHOTS;
const num = s => Number(String(s).replace(/[^0-9.\-]/g, ''));

(async () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'tq-live-'));
  const srv = createServer(path.join(dir, 'l.db'), createMarket(), createMailer({log: () => {}, production: false}));
  await new Promise(r => srv.listen(0, r));
  const B = `http://localhost:${srv.address().port}/`, b = await chromium.launch(), problems = [];
  const ok = what => console.log('  ✓ ' + what);
  try {
    const p = await (await b.newContext({viewport: {width: 1280, height: 900}})).newPage();
    p.on('pageerror', e => problems.push(e.message)); p.on('console', m => m.type() === 'error' && !/401/.test(m.text()) && problems.push(m.text()));
    const calls = []; p.on('request', r => { if (r.url().includes('/api/')) calls.push([Date.now(), r.url().split('/api/')[1]]); });
    await p.goto(B); await p.fill('#email', 'live@example.test'); await p.fill('#pw', 'correct horse battery'); await p.fill('#birth', '2000-01-01');
    await p.click('#auth button.btn'); await p.waitForSelector('.hero');
    const buy = await p.evaluate(() => fetch('/api/buy', {method: 'POST', headers: {'Content-Type': 'application/json'}, body: JSON.stringify({k: 'BYTE.TQ', qty: 3, oid: 'o-live-1'})}).then(r => r.json()));
    assert.ok(buy.result.trade, 'bought 3 shares');

    /* Stock page: the price changes within a few ticks, by a prices-only request, without redrawing the page. */
    await p.goto(B + '#market/BYTE.TQ'); await p.reload(); await p.waitForSelector('.pchart');
    await p.click('[data-a=range][data-v="1D"]'); await p.waitForSelector('.pchart .pc-focus[aria-label*=", 1D."]');
    await p.evaluate(() => { document.querySelector('.stock-head').dataset.keep = '1'; document.querySelector('.pchart').dataset.keep = '1'; });
    const px = () => p.locator('[data-live="px:BYTE.TQ"]').first().innerText();
    const first = await px(), t0 = Date.now(); let changed = null;
    while (Date.now() - t0 < 40000) { await p.waitForTimeout(1000); const now = await px(); if (now !== first) { changed = now; break; } }
    assert.ok(changed, `the price moved within 40 s (stayed ${first})`);
    ok(`price moved ${first} → ${changed} after ${Math.round((Date.now() - t0) / 1000)} s`);
    await p.waitForTimeout(11000);
    assert.equal(await p.evaluate(() => document.querySelector('.stock-head').dataset.keep), '1', 'the page was patched, not redrawn');
    assert.equal(await p.evaluate(() => document.querySelector('.pchart')?.dataset.keep), '1', 'the chart was updated in place, not redrawn');
    /* The newest candle closes at the price shown. */
    const lastC = await p.evaluate(() => +document.querySelector('.pchart').dataset.bars.split(' ').at(-1).split('_')[4]);
    assert.equal(lastC, num(await px()), 'newest candle close equals the displayed price');
    assert.match(await p.locator('.pc-read').innerText(), new RegExp('C \\$' + (await px()).replace(/[$]/g, '').replace('.', '\\.')));
    if (SHOTS) await p.screenshot({path: path.join(SHOTS, 'stock-live.png')});
    ok('the page and the chart were patched in place; the newest candle closes at the displayed price');

    /* Requests: prices only, about one every 5 seconds, never the account record. */
    const w0 = Date.now(); calls.length = 0; await p.waitForTimeout(20500);
    const q = calls.filter(c => c[1] === 'quotes').length, st = calls.filter(c => c[1] === 'state').length;
    assert.ok(q >= 3 && q <= 5, `about 4 price requests in 20 s (got ${q})`); assert.ok(st <= 1, `at most one account refresh in 20 s (got ${st})`);
    ok(`${q} prices-only requests and ${st} account refresh in 20 s`);
    void w0;

    /* A practice trade executes at the price on screen (same 5-second tick) or the very next tick. */
    const shown = num(await px());
    const sell = await p.evaluate(() => fetch('/api/sell', {method: 'POST', headers: {'Content-Type': 'application/json'}, body: JSON.stringify({k: 'BYTE.TQ', qty: 1, oid: 'o-live-2'})}).then(r => r.json()));
    assert.ok(Math.abs(sell.result.trade.price - shown) / shown < 0.004, `sold at ${sell.result.trade.price}, shown ${shown}`);
    ok(`a sale executed at ${sell.result.trade.price} with ${shown} on screen`);

    /* Portfolio: total value is cash plus shares at the live price, after ticks. */
    await p.goto(B + '#portfolio'); await p.reload(); await p.waitForSelector('[data-live="pstats"]'); await p.waitForTimeout(12000);
    const v = await p.evaluate(() => fetch('/api/state', {method: 'POST', headers: {'Content-Type': 'application/json'}, body: '{}'}).then(r => r.json()).then(r => r.view));
    const shownTotal = num((await p.locator('[data-live="pstats"] > div').first().innerText()).split('\n').at(-1));
    const rowPrice = num((await p.locator('[data-live="hlist"] .hrow:not(.head) span').nth(3).innerText()).split('\n').at(-1));
    assert.ok(Math.abs(shownTotal - (v.cash + v.hold['BYTE.TQ'] * rowPrice)) < 0.011, `total ${shownTotal} = cash ${v.cash} + ${v.hold['BYTE.TQ']} × ${rowPrice}`);
    if (SHOTS) await p.screenshot({path: path.join(SHOTS, 'portfolio-live.png')});
    ok('Portfolio total equals cash plus shares at the price shown in Holdings');

    /* No price requests on Learn. */
    await p.goto(B + '#learn'); await p.waitForSelector('.journey'); calls.length = 0; await p.waitForTimeout(11000);
    assert.equal(calls.filter(c => c[1] === 'quotes').length, 0, 'no price requests on Learn');
    ok('no price requests while on Learn');
    assert.deepEqual(problems, [], 'no browser errors');
    console.log('live ok');
  } catch (e) { console.error(e); console.error(problems); process.exitCode = 1; }
  finally { await b.close(); srv.close(); fs.rmSync(dir, {recursive: true, force: true}); }
})();
