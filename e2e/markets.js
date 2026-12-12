/* Browser check for the Markets catalog: search by name and ticker, sector filter, a real company's page with its simulated-price labels, the watchlist, and a simulated trade, at phone, tablet and desktop widths. */
const {chromium} = require('playwright');
const fs = require('fs'), os = require('os'), path = require('path'), assert = require('assert');
const {createServer} = require('../server');
const {createMarket} = require('../market');
const {createMailer} = require('../mailer');
const TQ = require('../core');

(async () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'tq-e2e-'));
  const srv = createServer(path.join(dir, 'e2e.db'), createMarket(), createMailer({log: () => {}, production: false}));
  await new Promise(r => srv.listen(0, r));
  const B = `http://localhost:${srv.address().port}/`, b = await chromium.launch(), problems = [];
  const shots = path.join(__dirname, '..', 'shots'); fs.mkdirSync(shots, {recursive: true});
  const all = TQ.COMPANIES.length, real = TQ.COMPANIES.filter(c => c.real).length;
  const count = async p => Number((await p.locator('.mkt-count').innerText()).match(/Showing (\d+)/)[1]);
  try {
    const ctx = await b.newContext({viewport: {width: 390, height: 844}}), p = await ctx.newPage();
    p.on('pageerror', e => problems.push(e.message)); p.on('console', m => m.type() === 'error' && !/401/.test(m.text()) && problems.push(m.text()));
    await p.goto(B); await p.fill('#email', 'markets@example.test'); await p.fill('#pw', 'correct horse battery'); await p.fill('#birth', '2000-01-01');
    await p.click('#auth button.btn'); await p.waitForSelector('.hero');
    await p.evaluate(() => { location.hash = '#market'; }); await p.waitForSelector('#mq');
    assert.ok(real >= 90, `at least 90 real companies (${real})`);
    assert.equal(await count(p), all, 'every company is listed');
    assert.match(await p.locator('h1 + * , .badge, .tag').allInnerTexts().then(t => t.join(' ')), /SIMULATED/i, 'the page says prices are simulated');

    await p.fill('#mq', 'nvidia'); await p.waitForFunction(() => /Showing 1 of/.test(document.querySelector('.mkt-count')?.innerText || ''));
    assert.match(await p.locator('.mrow').first().innerText(), /NVDA/);
    await p.fill('#mq', 'aapl'); await p.waitForFunction(() => /Showing 1 of/.test(document.querySelector('.mkt-count')?.innerText || ''));
    assert.match(await p.locator('.mrow').first().innerText(), /Apple/);
    await p.fill('#mq', 'zzzz-none'); await p.waitForSelector('[data-a=marketClear]'); await p.click('[data-a=marketClear]');
    await p.waitForFunction(n => new RegExp(`Showing ${n} of`).test(document.querySelector('.mkt-count')?.innerText || ''), all);

    await p.selectOption('#msec', 'Semiconductors'); await p.waitForTimeout(100);
    const semis = TQ.COMPANIES.filter(c => c.real && c.sec === 'Semiconductors').length;
    assert.equal(await count(p), semis, 'the sector filter shows only that sector');
    assert.ok((await p.locator('.mr-s').allInnerTexts()).every(t => /Semiconductors/.test(t)));
    await p.selectOption('#msec', 'practice'); await p.waitForTimeout(100);
    assert.equal(await count(p), all - real, 'the practice filter shows the fictional companies');
    await p.selectOption('#msec', 'all');
    await p.screenshot({path: path.join(shots, 'markets-phone.png')});

    /* Watch NVDA from the list, then check the Watchlist view. */
    await p.fill('#mq', 'NVDA'); await p.waitForFunction(() => /Showing 1 of/.test(document.querySelector('.mkt-count')?.innerText || ''));
    await p.click('.mrow [data-a=watch][data-v=NVDA]');
    await p.waitForFunction(() => document.querySelector('[data-a=watch][data-v=NVDA]')?.getAttribute('aria-pressed') === 'true');
    await p.fill('#mq', ''); await p.click('[data-a=marketFilter][data-v=watch]');
    await p.waitForFunction(() => /Showing 1 of/.test(document.querySelector('.mkt-count')?.innerText || ''));
    assert.match(await p.locator('.mrow').first().innerText(), /NVDA/);
    await p.click('[data-a=marketFilter][data-v=all]');

    /* A real company's page: Nasdaq tag, simulated-price labels, listing facts, chart, and a trade with the $1,000 start. */
    await p.evaluate(() => { location.hash = '#market/NVDA'; }); await p.waitForSelector('#qty');
    const page = await p.locator('main').innerText();
    assert.match(page, /NASDAQ/); assert.match(page, /SIMULATED PRICE/i); assert.match(page, /not NVIDIA’s actual share price|not .*actual share price/i);
    assert.match(page, /NVIDIA Corporation - Common Stock/);
    assert.ok(await p.locator('svg').count() > 0, 'a chart is drawn');
    await p.fill('#qty', '1'); await p.click('[data-a=reviewOrder]'); await p.click('[data-a=confirmOrder]'); await p.waitForSelector('.note.ok');
    assert.match(await p.locator('.note.ok').innerText(), /Bought 1 share of NVDA/);
    const st = await p.evaluate(() => fetch('/api/state', {method:'POST', headers:{'content-type':'application/json'}, body:'{}'}).then(r => r.json()));
    const v = st.view || st; assert.equal(v.hold.NVDA, 1); assert.ok(v.cash < TQ.START_CASH && v.cash > 0, 'cash went down by the simulated cost');
    await p.waitForTimeout(600); await p.screenshot({path: path.join(shots, 'market-nvda-phone.png')});

    for (const [w, h, name] of [[820, 1180, 'tablet'], [1366, 900, 'desktop']]) {
      await p.setViewportSize({width: w, height: h});
      await p.evaluate(() => { location.hash = '#market'; }); await p.waitForSelector('#mq'); await p.waitForTimeout(400);
      const over = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth);
      assert.ok(over <= 0, `no sideways scroll on ${name} (${over}px)`);
      await p.screenshot({path: path.join(shots, `markets-${name}.png`)});
    }
    await p.setViewportSize({width: 390, height: 844}); await p.waitForTimeout(200);
    assert.ok(await p.evaluate(() => document.documentElement.scrollWidth - innerWidth) <= 0, 'no sideways scroll on phone');
    assert.deepEqual(problems, []);
    console.log('markets: ok');
  } catch (e) { console.error(e); process.exitCode = 1; }
  finally { await b.close(); srv.close(); }
})();
