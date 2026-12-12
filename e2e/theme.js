/* Appearance in a real browser: dark by default; Profile → Appearance switches to light or system; the choice is applied
   before the page paints after a reload (no dark flash), follows the account to a new browser, and System follows the
   device. Run with: npm run e2e. Uses a throwaway database and port. SHOTS=dir saves light-theme screenshots. */
const {chromium} = require('playwright');
const fs = require('fs'), os = require('os'), path = require('path'), assert = require('assert');
const {createServer} = require('../server');
const {createMarket} = require('../market');
const {createMailer} = require('../mailer');
const SHOTS = process.env.SHOTS;

(async () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'tq-theme-'));
  const srv = createServer(path.join(dir, 't.db'), createMarket(), createMailer({log: () => {}, production: false}));
  await new Promise(r => srv.listen(0, r));
  const B = `http://localhost:${srv.address().port}/`, b = await chromium.launch(), problems = [];
  const ok = what => console.log('  ✓ ' + what);
  const watch = p => { p.on('pageerror', e => problems.push(e.message)); p.on('console', m => m.type() === 'error' && !/40[01]/.test(m.text()) && problems.push(m.text())); };
  const theme = p => p.evaluate(() => document.documentElement.dataset.theme);
  const bg = p => p.evaluate(() => getComputedStyle(document.body).backgroundColor);
  try {
    const ctx = await b.newContext({viewport: {width: 1280, height: 900}, colorScheme: 'dark'}), p = await ctx.newPage(); watch(p);
    await p.goto(B); await p.fill('#email', 'theme@example.test'); await p.fill('#pw', 'correct horse battery'); await p.fill('#birth', '2000-01-01');
    await p.click('#auth button.btn'); await p.waitForSelector('.hero');
    assert.equal(await theme(p), 'dark'); assert.equal(await bg(p), 'rgb(10, 18, 36)');
    ok('dark navy is the default');

    await p.goto(B + '#profile'); await p.waitForSelector('[data-a="theme"]');
    await p.click('[data-a="theme"][data-v="light"]'); await p.waitForFunction(() => document.documentElement.dataset.theme === 'light');
    assert.equal(await bg(p), 'rgb(238, 243, 249)');
    assert.equal(await p.locator('[data-a="theme"][data-v="light"]').getAttribute('aria-pressed'), 'true');
    const fg = await p.evaluate(() => getComputedStyle(document.querySelector('h1')).color); assert.equal(fg, 'rgb(13, 27, 51)');
    ok('Profile → Appearance switches to a light theme with dark text');

    /* After a reload the theme is set while <head> is parsed, before <body> exists: nothing paints dark first. */
    await p.addInitScript(() => { window.__firstTheme = null; new MutationObserver((ms, o) => { const t = document.documentElement && document.documentElement.dataset.theme;
      if (t && window.__firstTheme === null) { window.__firstTheme = {t, body: !!document.body}; o.disconnect(); } }).observe(document, {attributes: true, subtree: true, attributeFilter: ['data-theme']}); });
    await p.reload(); await p.waitForSelector('h1');
    assert.deepEqual(await p.evaluate(() => window.__firstTheme), {t: 'light', body: false});
    ok('a reload applies light before the body exists (no flash)');

    if (SHOTS) {
      for (const [h, name, sel] of [['#home', 'light-home', '.hero'], ['#market/BYTE.TQ', 'light-chart', '.slot.pricechart .pchart'], ['#learn', 'light-learn', 'h1'], ['#portfolio', 'light-portfolio', 'h1'], ['#profile', 'light-profile', 'h1']]) {
        await p.goto(B + h); await p.waitForSelector(sel); await p.waitForTimeout(1300); await p.screenshot({path: path.join(SHOTS, name + '.png'), fullPage: true});
      }
    }

    const other = await b.newContext({viewport: {width: 390, height: 844}, colorScheme: 'dark'}), q = await other.newPage(); watch(q);
    await q.goto(B); assert.equal(await theme(q), 'dark', 'a new browser starts dark before sign-in');
    await q.click('[data-a="switch"]');
    await q.waitForSelector('#email'); await q.fill('#email', 'theme@example.test'); await q.fill('#pw', 'correct horse battery');
    await q.click('#auth button.btn'); await q.waitForSelector('nav a');
    await q.waitForFunction(() => document.documentElement.dataset.theme === 'light');
    assert.equal(await q.evaluate(() => localStorage.getItem('tq-theme')), 'light');
    ok('the choice follows the account to another browser and is kept there too');

    await q.goto(B + '#profile'); await q.click('[data-a="theme"][data-v="system"]');
    await q.waitForFunction(() => document.documentElement.dataset.theme === 'dark');
    await q.emulateMedia({colorScheme: 'light'}); await q.waitForFunction(() => document.documentElement.dataset.theme === 'light');
    await q.emulateMedia({colorScheme: 'dark'}); await q.waitForFunction(() => document.documentElement.dataset.theme === 'dark');
    assert.ok(await q.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), 'no sideways scroll on a phone');
    ok('System follows the device setting as it changes');

    await p.goto(B + '#profile'); await p.reload(); await p.waitForFunction(() => document.documentElement.dataset.theme === 'dark');
    ok('the other browser picks up the account’s new choice on its next load');
    assert.deepEqual(problems, []);
  } finally { await b.close(); srv.close(); }
  console.log('theme: ok');
})().catch(e => { console.error(e); process.exit(1); });
