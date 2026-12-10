/* Browser smoke test: signs up, learns, trades and checks every main page at phone, tablet and desktop widths.
   Run with: npm run e2e   (needs Playwright and Chromium; it is not part of npm test).
   Uses a throwaway database and port, and never touches tradequest.db. */
const {chromium} = require('playwright');
const fs = require('fs'), os = require('os'), path = require('path'), assert = require('assert');
const {createServer} = require('../server');
const {createMarket} = require('../market');
const {createMailer} = require('../mailer');
const TQ = require('../core');

const WIDTHS = [['phone', 390, 844], ['tablet', 820, 1180], ['tablet-landscape', 1024, 768], ['desktop', 1440, 900]];
const PAGES = ['home', 'learn', 'market', 'market/BYTE.TQ', 'portfolio', 'profile', 'plans'];

(async () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'tq-e2e-'));
  const mailer = createMailer({log: () => {}, production: false});
  const srv = createServer(path.join(dir, 'e2e.db'), createMarket(), mailer); await new Promise(r => srv.listen(0, r));
  const link = kind => mailer.outbox.at(-1).text.match(new RegExp(`#${kind}/[0-9a-f]{64}`))[0];
  const B = `http://localhost:${srv.address().port}/`;
  const b = await chromium.launch(); const problems = [];
  const watch = (p, tag) => { p.on('pageerror', e => problems.push(`${tag}: ${e.message}`)); p.on('console', m => m.type() === 'error' && !/401/.test(m.text()) && problems.push(`${tag}: ${m.text()}`)); };
  try {
    const ctx = await b.newContext({viewport: {width: 1440, height: 900}}); const p = await ctx.newPage(); watch(p, 'flow');
    await p.goto(B); await p.fill('#email', 'smoke@example.test'); await p.fill('#pw', 'correct horse battery'); await p.fill('#birth', '2000-01-01');
    await p.click('#auth button'); await p.waitForSelector('.hero');
    assert.match(await p.locator('h1').first().innerText(), /Welcome to TradeQuest/, 'first visit shows the welcome');
    assert.equal(await p.locator('nav svg.ico').count(), 5, 'nav uses SVG icons');

    /* Pass lesson 1's quiz. */
    await p.click('[data-a=continue] >> nth=0'); await p.waitForSelector('[data-a=quiz]'); await p.click('[data-a=quiz]'); await p.waitForSelector('[data-a=quizAnswer]');
    for (let n = 0; n < 20 && await p.locator('[data-a=quizAnswer]').count(); n++) {
      const qt = await p.locator('.card h3').first().innerText(), ok = TQ.LESSONS[0].quiz.find(x => x.q === qt).o[0];
      await p.locator('label', {hasText: ok}).first().click(); await p.click('[data-a=quizAnswer]'); await p.click('[data-a=quizNext]'); await p.waitForTimeout(150);
    }
    assert.match(await p.locator('h1').first().innerText(), /^Passed/, 'lesson 1 quiz passes');

    /* Buy and sell on a company page. */
    await p.goto(B + '#market/BYTE.TQ'); await p.waitForSelector('.pchart');
    await p.fill('#qty', '5'); await p.click('[data-a=reviewOrder]'); await p.click('[data-a=confirmOrder]'); await p.waitForSelector('.note.ok');
    await p.click('[data-a=side][data-v=sell]'); await p.fill('#qty', '2'); await p.click('[data-a=reviewOrder]'); await p.click('[data-a=confirmOrder]');
    await p.waitForFunction(() => document.querySelectorAll('.trow').length >= 2, null, {timeout: 10000});
    /* Both trades show as chart markers, distinct for buy and sell, with details on tap; they survive a reload. */
    await p.click('[data-a=range][data-v="1D"]'); await p.waitForFunction(() => document.querySelectorAll('.pc-mk').length >= 2, null, {timeout: 10000});
    assert.equal(await p.locator('.pc-mk.buy').count(), 1); assert.equal(await p.locator('.pc-mk.sell').count(), 1);
    await p.locator('.pc-mk.sell').click(); assert.match(await p.locator('.pc-pop').innerText(), /^Sold 2 shares at \$[\d,.]+ · .+ · total/);
    await p.click('.pc-go'); await p.waitForSelector('.trow.hl'); assert.match(await p.locator('.trow.hl').textContent(), /Sold 2 shares/, 'the marker links to its row in the trade history');
    await p.reload(); await p.waitForFunction(() => document.querySelectorAll('.pc-mk').length >= 2, null, {timeout: 10000});
    await p.click('[data-a=chartType][data-v=line]'); await p.waitForSelector('.pchart polyline');
    await p.focus('.pc-focus'); await p.keyboard.press('Home'); assert.match(await p.locator('.pc-read').innerText(), /O \$/);
    /* A dismissed tip stays dismissed after a reload. */
    await p.click('[data-a=chartType][data-v=candle]'); const tips = await p.locator('.tip').count(); assert.ok(tips >= 1, 'market tips show');
    await p.locator('.tip [data-a=tipDismiss]').first().click(); await p.waitForFunction(n => document.querySelectorAll('.tip').length === n - 1, tips);
    await p.reload(); await p.waitForSelector('.pchart'); assert.equal(await p.locator('.tip').count(), tips - 1);
    await p.goto(B + '#portfolio'); await p.waitForSelector('a.hrow'); assert.match(await p.locator('a.hrow').first().innerText(), /BYTE\.TQ/);
    await p.goto(B + '#home'); await p.waitForSelector('.hero'); assert.match(await p.locator('h1').first().innerText(), /Welcome back/);

    /* Account: confirm email from the link, change password, download data. */
    await p.goto(B + link('verify')); await p.waitForSelector('.note.ok'); assert.match(await p.locator('.note').innerText(), /confirmed/);
    await p.click('[data-a=acct][data-v=password]'); await p.fill('#curPw', 'correct horse battery'); await p.fill('#newPw', 'an even better passphrase');
    await p.click('#pwForm button'); await p.waitForSelector('.note.ok'); assert.match(await p.locator('.note').innerText(), /password is changed/);
    await p.click('[data-a=acct][data-v=data]');
    const [dl] = await Promise.all([p.waitForEvent('download'), p.click('[data-a=export]')]);
    const data = JSON.parse(fs.readFileSync(await dl.path(), 'utf8')); assert.equal(data.account.email, 'smoke@example.test'); assert.ok(data.trades.length >= 2);
    /* Forgot password from the login screen, then the reset link. */
    await p.click('[data-a=logout]'); await p.waitForSelector('#auth');
    await p.click('[data-a=authMode][data-v=forgot]'); await p.fill('#email', 'smoke@example.test'); await p.click('#forgotForm button'); await p.waitForSelector('.note.ok');
    await p.goto(B + link('reset')); await p.fill('#newpw', 'correct horse battery'); await p.click('#resetForm button'); await p.waitForSelector('.hero');

    /* Every page at every width: no horizontal scroll, touch targets under 44px on touch widths. */
    const cookies = await ctx.cookies();
    for (const [name, w, h] of WIDTHS) {
      const c = await b.newContext({viewport: {width: w, height: h}, hasTouch: w < 1100}); await c.addCookies(cookies);
      const pg = await c.newPage(); watch(pg, name);
      for (const r of PAGES) {
        await pg.goto(B + '#' + r); await pg.waitForSelector('main h1'); await pg.waitForTimeout(300);
        if (process.env.SHOTS) await pg.screenshot({path: path.join(process.env.SHOTS, `${name}-${r.replace('/', '-')}.png`), fullPage: true});
        const over = await pg.evaluate(() => document.documentElement.scrollWidth - innerWidth);
        if (over > 0) problems.push(`${name} #${r}: page scrolls sideways by ${over}px`);
        const small = await pg.evaluate(() => [...document.querySelectorAll('main .btn, nav a')].filter(e => e.offsetParent && e.getBoundingClientRect().height < 43).map(e => e.textContent.trim().slice(0, 20)));
        if (small.length && w < 1100) problems.push(`${name} #${r}: touch targets under 44px: ${small.slice(0, 4).join(', ')}`);
      }
      await c.close();
    }
  } finally { await b.close(); srv.close(); fs.rmSync(dir, {recursive: true, force: true}); }
  if (problems.length) { console.error(problems.join('\n')); process.exit(1); }
  console.log(`smoke ok: ${PAGES.length} pages at ${WIDTHS.length} widths`);
})().catch(e => { console.error(e); process.exit(1); });
