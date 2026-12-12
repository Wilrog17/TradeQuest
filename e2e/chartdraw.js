/* Chart opening animation in a real browser: the first open of a stock's price chart draws its candles left to right;
   switching range or type, and coming back to the same stock, do not replay it; live ticks still update the chart while
   it draws; reduced motion turns it off. Run with: npm run e2e. Uses a throwaway database and port. */
const {chromium} = require('playwright');
const fs = require('fs'), os = require('os'), path = require('path'), assert = require('assert');
const {createServer} = require('../server');
const {createMarket} = require('../market');
const {createMailer} = require('../mailer');
const SHOTS = process.env.SHOTS;

(async () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'tq-draw-'));
  const srv = createServer(path.join(dir, 'd.db'), createMarket(), createMailer({log: () => {}, production: false}));
  await new Promise(r => srv.listen(0, r));
  const B = `http://localhost:${srv.address().port}/`, b = await chromium.launch(), problems = [];
  const ok = what => console.log('  ✓ ' + what);
  try {
    const ctx = await b.newContext({viewport: {width: 1280, height: 900}}), p = await ctx.newPage();
    p.on('pageerror', e => problems.push(e.message)); p.on('console', m => m.type() === 'error' && !/40[01]/.test(m.text()) && problems.push(m.text()));
    await p.goto(B); await p.fill('#email', 'draw@example.test'); await p.fill('#pw', 'correct horse battery'); await p.fill('#birth', '2000-01-01');
    await p.click('#auth button.btn'); await p.waitForSelector('.hero');
    const slot = '.slot.pricechart';
    await p.goto(B + '#market/BYTE.TQ'); await p.waitForSelector(`${slot} .pchart`);
    assert.ok(await p.locator(`${slot}.draw`).count() === 1, 'first open draws');
    const anim = await p.evaluate(s => getComputedStyle(document.querySelector(s + ' .pc-area svg')).animationName, slot);
    assert.equal(anim, 'wipe');
    const t0 = Date.now(); await p.locator(`${slot} .pc-focus`).focus(); await p.keyboard.press('ArrowLeft');
    assert.ok(Date.now() - t0 < 600, 'the chart answers keys while it draws');
    if (SHOTS) await p.screenshot({path: path.join(SHOTS, 'chart-drawing.png')});
    await p.waitForFunction(s => !document.querySelector(s).classList.contains('draw'), slot, {timeout: 3000});
    ok('first open of a price chart draws its candles left to right, and the chart responds while it draws');

    await p.click('button[data-a="range"][data-v="3M"]'); await p.waitForSelector(`${slot}[data-slot$=":3M"] .pchart`);
    assert.equal(await p.locator(`${slot}.draw`).count(), 0);
    await p.click('button[data-a="chartType"][data-v="line"]'); await p.waitForSelector(`${slot} .pchart[data-type="line"]`);
    assert.equal(await p.locator(`${slot}.draw`).count(), 0);
    await p.goto(B + '#market'); await p.goto(B + '#market/BYTE.TQ'); await p.waitForSelector(`${slot} .pchart`);
    assert.equal(await p.locator(`${slot}.draw`).count(), 0);
    ok('changing range or type, and returning to the same stock, do not replay the drawing');

    await p.goto(B + '#market/FARM.TQ'); await p.waitForSelector(`${slot} .pchart`);
    assert.equal(await p.locator(`${slot}.draw`).count(), 1, 'a different stock draws on its first open');
    const bars = await p.evaluate(s => { const f = document.querySelector(s + ' .pchart'), b = f.dataset.bars.split(' ').at(-1).split('_').map(Number);
      return Charts.live(f, {t: b[0], o: b[1], h: b[2], l: b[3], c: (b[2] + b[3]) / 2, v: b[5]}); }, slot);
    assert.equal(bars, true, 'a live tick updates the chart while it draws');
    ok('another stock draws on its first open, and live ticks update it mid-animation');

    const rp = await (await b.newContext({viewport: {width: 390, height: 844}, reducedMotion: 'reduce', storageState: await ctx.storageState()})).newPage();
    await rp.goto(B + '#market/BYTE.TQ'); await rp.waitForSelector(`${slot} .pchart`);
    assert.equal(await rp.evaluate(s => getComputedStyle(document.querySelector(s + ' .pc-area svg')).animationName, slot), 'none');
    ok('reduced motion shows the chart at once, with no drawing');
    assert.deepEqual(problems, []);
  } finally { await b.close(); srv.close(); }
  console.log('chart drawing: ok');
})().catch(e => { console.error(e); process.exit(1); });
