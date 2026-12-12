/* Plans in a real browser: the comparison, Premium features marked and locked on Free, the no-payment 7-day preview
   unlocking them (insights, scenarios, statistics, moving average), ending it, and the layout at phone width.
   No payment is ever requested. Run with: npm run e2e. Uses a throwaway database and port. */
const {chromium} = require('playwright');
const fs = require('fs'), os = require('os'), path = require('path'), assert = require('assert');
const {createServer} = require('../server');
const {createMarket} = require('../market');
const {createMailer} = require('../mailer');
const TQ = require('../core');
const SHOTS = process.env.SHOTS;
const num = s => Number(String(s).replace(/[^0-9.\-]/g, ''));

(async () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'tq-prem-'));
  const srv = createServer(path.join(dir, 'p.db'), createMarket(), createMailer({log: () => {}, production: false}));
  await new Promise(r => srv.listen(0, r));
  const B = `http://localhost:${srv.address().port}/`, b = await chromium.launch(), problems = [];
  const ok = what => console.log('  ✓ ' + what);
  try {
    const p = await (await b.newContext({viewport: {width: 390, height: 844}, hasTouch: true})).newPage();
    p.on('pageerror', e => problems.push(e.message)); p.on('console', m => m.type() === 'error' && !/40[01]/.test(m.text()) && problems.push(m.text()));
    const api = (name, body = {}) => p.evaluate(([n, x]) => fetch('/api/' + n, {method: 'POST', headers: {'Content-Type': 'application/json'}, body: JSON.stringify(x)}).then(r => r.json()), [name, body]);
    await p.goto(B); await p.fill('#email', 'prem@example.test'); await p.fill('#pw', 'correct horse battery'); await p.fill('#birth', '2000-01-01');
    await p.click('#auth button.btn'); await p.waitForSelector('.hero');
    await api('buy', {k: 'BYTE.TQ', qty: 2, oid: 'o-premium-0001'}); await api('buy', {k: 'FARM.TQ', qty: 12, oid: 'o-premium-0002'}); // fits the $1,000 starting capital

    /* Plans: status, comparison, preview offer, no way to pay. */
    await p.goto(B + '#plans'); await p.reload(); await p.waitForSelector('table.compare');
    assert.match(await p.locator('.plan-now').innerText(), /You are on Free/);
    assert.equal(await p.locator('table.compare tr').count(), TQ.FEATURES.length + 1);
    assert.match(await p.locator('table.compare').innerText(), /Investment challenges\s+—\s+Planned(, not built yet)?/);
    assert.equal(await p.locator('button:has-text("Subscribe")').isDisabled(), true);
    assert.equal(await p.locator('.prem-plan .price').innerText(), '$4.99/month', 'the one price, shown the same way');
    assert.equal(await p.locator('input').count(), 0, 'no payment fields anywhere');
    assert.ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), 'no sideways scroll on a phone');
    if (SHOTS) { await p.waitForTimeout(500); await p.screenshot({path: path.join(SHOTS, 'plans-phone.png'), fullPage: true}); }
    ok(`Plans shows Free, a ${TQ.FEATURES.length}-row comparison with planned items marked, and no way to pay`);

    /* Free: Premium features are marked and locked; everything essential works. */
    await p.goto(B + '#portfolio'); await p.waitForSelector('.prem-card');
    assert.equal(await p.locator('.prem-card .locked-prem').count(), 2); assert.equal(await p.locator('.prem-card .tag.prem').count(), 2);
    assert.equal(await p.locator('.prem-card .kv').count(), 0, 'no Premium numbers on Free');
    await p.goto(B + '#market/BYTE.TQ'); await p.waitForSelector('.pchart'); await p.click('[data-a=ma]'); await p.waitForSelector('.note');
    assert.match(await p.locator('.note').innerText(), /part of Premium/); assert.equal(await p.locator('.pc-ma').count(), 0);
    await p.goto(B + '#learn'); await p.waitForSelector('.locked-prem:has-text("Extra practice drills")');
    assert.match(await p.locator('.locked-prem:has-text("Extra practice drills")').innerText(), /\$4\.99\/month/);
    assert.equal(await p.locator('[data-a=drill][data-v=dy]').count(), 0, 'Premium drills are not offered on Free');
    ok('on Free, Portfolio shows two locked Premium cards, MA 20 explains it is Premium, and extra drills are locked at $4.99/month');

    /* Preview: no payment, unlocks the tools. */
    await p.goto(B + '#plans'); await p.click('[data-a=previewStart]'); await p.waitForSelector('.plan-now:has-text("Premium preview")');
    assert.match(await p.locator('.note').innerText(), /Nothing was charged/);
    await p.goto(B + '#learn'); await p.waitForSelector('[data-a=drill][data-v=dy]'); await p.click('[data-a=drill][data-v=dy]'); await p.waitForSelector('#drillForm');
    assert.match(await p.locator('#drillForm').innerText(), /dividend yield/);
    await p.goto(B + '#portfolio'); await p.waitForSelector('.prem-card .kv');
    await p.waitForSelector('.prem-card:has-text("Portfolio beta")');
    const ins = await p.locator('.prem-card:has-text("Portfolio beta")').innerText();
    const beta = num(ins.match(/Portfolio beta\s+([\d.]+)/)[1]), total = num((await p.locator('[data-live="pstats"] > div').first().innerText()).split('\n').at(-1));
    const fall10 = num(ins.match(/10\.0%\s+([−\-+$\d,.]+)/)[1].replace('−', '-'));
    assert.ok(Math.abs(fall10 - (-0.1 * beta * total)) < Math.max(2, total * 0.002), `10% fall: ${fall10} ≈ −0.1 × ${beta} × ${total}`);
    assert.match(await p.locator('.prem-card').first().innerText(), /Largest fall from a peak|Not enough history yet/);
    if (SHOTS) { await p.waitForTimeout(500); await p.locator('.prem-grid').screenshot({path: path.join(SHOTS, 'premium-portfolio.png')}); }
    ok(`preview unlocks insights (beta ${beta}) and scenarios that match beta × fall × value, and statistics`);
    await p.goto(B + '#market/BYTE.TQ'); await p.waitForSelector('.pchart'); await p.click('[data-a=ma]'); await p.waitForSelector('.pc-ma');
    await p.evaluate(() => { document.querySelector('.pchart').dataset.keep = '1'; }); await p.waitForTimeout(11000);
    assert.equal(await p.evaluate(() => document.querySelector('.pchart')?.dataset.keep), '1', 'live candle still updates in place with the overlay');
    /* The overlay's newest point is the average of the last 20 closes, including the live one, as the price moves. */
    const maGap = await p.evaluate(() => { const f = document.querySelector('.pchart'), lo = +f.dataset.lo, hi = +f.dataset.hi;
      const closes = () => f.dataset.bars.split(' ').map(x => +x.split('_')[4]), last = f.dataset.bars.split(' ').at(-1).split('_').map(Number);
      const c = lo + (hi - lo) * 0.85; if (!Charts.live(f, {t: last[0], o: last[1], h: Math.max(last[2], c), l: Math.min(last[3], c), c, v: last[5]})) return 'redrawn';
      const avg = closes().slice(-20).reduce((a, x) => a + x, 0) / 20, y = +document.querySelector('.pc-ma').getAttribute('points').trim().split(' ').at(-1).split(',')[1];
      return Math.abs(y - (hi - avg) / (hi - lo) * 300); });
    assert.ok(typeof maGap === 'number' && maGap < 0.2, `MA 20 newest point follows the live close (${maGap})`);
    ok('MA 20 draws a moving average, and the live candle keeps updating in place with it');

    /* End the preview: back to Free, nothing lost. */
    await p.goto(B + '#plans'); await p.click('[data-a=previewEnd]'); await p.waitForSelector('.plan-now:has-text("You are on Free")');
    assert.match(await p.locator('.prem-plan').innerText(), /preview has ended/);
    await p.goto(B + '#portfolio'); await p.waitForSelector('.prem-card'); assert.equal(await p.locator('.prem-card .locked-prem').count(), 2);
    const v = (await api('state')).view; assert.deepEqual([v.hold['BYTE.TQ'], v.hold['FARM.TQ'], v.sub], [2, 12, null]);
    ok('ending the preview locks the tools again; holdings untouched; no paid subscription written');
    assert.deepEqual(problems, [], 'no browser errors');
    console.log('premium ok');
  } catch (e) { console.error(e); console.error(problems); process.exitCode = 1; }
  finally { await b.close(); srv.close(); fs.rmSync(dir, {recursive: true, force: true}); }
})();
