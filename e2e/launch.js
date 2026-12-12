/* Pre-launch journey: the 15 scenarios from the beta readiness plan, run in a real browser at phone (390), tablet (820)
   and desktop (1440) widths, each with its own new account. Every page visited is checked for sideways scrolling, and
   any console error other than the expected signed-out 401 fails the run. Also covers a few error cases: a wrong
   password, an invalid order quantity and a feedback message. Run with: npm run e2e. Uses a throwaway database and port. */
const {chromium} = require('playwright');
const fs = require('fs'), os = require('os'), path = require('path'), assert = require('assert');
const {createServer} = require('../server');
const {createMarket} = require('../market');
const {createMailer} = require('../mailer');
const TQ = require('../core');
const L = require('./lesson');

const WIDTHS = [[390, 844], [820, 1180], [1440, 900]];
const PW = 'correct horse battery';

(async () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'tq-launch-'));
  const srv = createServer(path.join(dir, 'l.db'), createMarket({MARKET_PROVIDER: 'sim'}), createMailer({log: () => {}, production: false}));
  await new Promise(r => srv.listen(0, r));
  const B = `http://localhost:${srv.address().port}/`, b = await chromium.launch(), problems = [];
  try {
    for (const [w, h] of WIDTHS) {
      const ctx = await b.newContext({viewport: {width: w, height: h}, hasTouch: w < 1000}), p = await ctx.newPage();
      p.on('pageerror', e => problems.push(`${w}: ${e.message}`));
      p.on('console', m => m.type() === 'error' && !/401/.test(m.text()) && problems.push(`${w}: ${m.text()}`));
      const email = `launch${w}@example.test`, step = (n, what) => console.log(`  ${w} ${String(n).padStart(2)}. ${what}`);
      const state = () => p.evaluate(() => fetch('/api/state', {method: 'POST', headers: {'Content-Type': 'application/json'}, body: '{}'}).then(r => r.json()).then(r => r.view));
      const flat = async where => { const o = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth); assert.ok(o <= 0, `${where} scrolls sideways by ${o}px at ${w}`); };
      const toastsGone = async () => { for (const x of await p.locator('.ach-x').all()) await x.click().catch(() => {}); await p.waitForSelector('.ach-toast', {state: 'detached'}).catch(() => {}); };

      /* 1. Sign up from the landing page. */
      await p.goto(B); await p.waitForSelector('.landing #auth'); await flat('landing');
      assert.match(await p.locator('.landing').innerText(), /not investment, tax or legal advice/);
      await p.fill('#email', email); await p.fill('#pw', PW); await p.fill('#birth', '2000-01-01');
      await p.click('#auth button.btn'); await p.waitForSelector('.hero');
      let v = await state(); assert.equal(v.xp, 0); assert.equal(v.cash, TQ.START_CASH);
      step(1, 'signed up from the landing page; 0 XP and $1,000.00 simulated cash');

      /* 2. Onboarding: the welcome card shows once and opens lesson 1. */
      await p.waitForSelector('[data-a=onboardStart]'); await flat('home');
      await p.click('[data-a=onboardStart]'); await p.waitForSelector('.lstepper');
      v = await state(); assert.equal(v.prefs.onboarded, true);
      step(2, 'onboarding card shown; "Start lesson 1" opened the first lesson and was remembered');

      /* 3. Start and read the lesson. */
      const {n} = await L.readLesson(p); await flat('lesson');
      step(3, `read lesson 1 screen by screen (${n} screens), finishing every activity`);

      /* 4. Knowledge check. */
      await L.takeCheck(p, 0); await p.waitForSelector('h1:has-text("Lesson complete")');
      step(4, 'passed the 5-question knowledge check');

      /* 5. XP received, shown once. */
      assert.equal(await p.locator('.reward .xp-pop').innerText(), '+20 XP');
      v = await state(); assert.equal(v.xp, 20); assert.deepEqual(v.done, [0]);
      await toastsGone();
      step(5, '+20 XP shown and stored; lesson 1 marked done');

      /* 6. Progress persists after logging out and back in (with one wrong password first). */
      await p.goto(B + '#profile'); await p.click('[data-a=logout]'); await p.waitForSelector('#auth');
      if (await p.locator('#birth').count()) await p.click('[data-a="switch"]');
      await p.waitForSelector('#birth', {state: 'detached'}); await p.fill('#email', email); await p.fill('#pw', 'not the password');
      await p.click('#auth button.btn'); await p.waitForSelector('.note.err');
      await p.fill('#pw', PW); await p.click('#auth button.btn'); await p.waitForSelector('#nav a'); await p.goto(B + '#home'); await p.waitForSelector('.hero');
      v = await state(); assert.deepEqual([v.xp, v.done, v.frontier], [20, [0], 1]);
      assert.equal(await p.locator('[data-a=onboardStart]').count(), 0, 'onboarding does not come back');
      step(6, 'wrong password refused; after logging back in: 20 XP, lesson 1 done, lesson 2 next');

      /* 7. Markets, with simulated prices labelled. */
      await p.goto(B + '#market'); await p.waitForSelector('.mrow'); await flat('markets');
      assert.equal(await p.locator('.mrow').count(), TQ.COMPANIES.length); assert.match(await p.locator('main').innerText(), /SIMULATED/);
      step(7, `Markets lists ${TQ.COMPANIES.length} companies, labelled as simulated`);

      /* 8. Search: companies and lessons. */
      await p.fill('#mq', 'farm'); await p.waitForFunction(() => document.querySelectorAll('.mrow').length >= 1 && document.querySelectorAll('.mrow').length < 20);
      assert.ok(await p.locator('a.mr-main[href="#market/FARM.TQ"]').count());
      await p.fill('#mq', 'zzzz-nothing'); await p.waitForSelector('[data-a=marketClear]'); await p.click('[data-a=marketClear]'); await p.waitForSelector('.mrow');
      await p.goto(B + '#learn'); await p.waitForSelector('#lq'); await p.fill('#lq', 'dividend');
      await p.waitForFunction(() => /dividend/i.test(document.getElementById('lres').textContent)); await flat('learn');
      step(8, 'company search finds FARM.TQ, an empty search offers a reset, lesson search finds "dividend" lessons');

      /* 9. A simulated trade, after an invalid quantity is refused. */
      await p.goto(B + '#market/FARM.TQ'); await p.waitForSelector('.pchart'); await flat('stock');
      await p.fill('#qty', '0'); await p.click('[data-a=reviewOrder]');
      assert.equal(await p.locator('[data-a=confirmOrder]').count(), 0, 'a zero quantity cannot be confirmed');
      await p.fill('#qty', '2'); await p.click('[data-a=reviewOrder]'); await p.waitForSelector('[data-a=confirmOrder]');
      await p.click('[data-a=confirmOrder]'); await p.waitForSelector('.note.ok');
      v = await state(); assert.equal(v.hold['FARM.TQ'], 2); assert.ok(v.cash < TQ.START_CASH);
      const cash = v.cash;
      step(9, `zero quantity refused; bought 2 FARM.TQ; cash now $${cash.toFixed(2)}`);

      /* 10. Portfolio updates. */
      await p.goto(B + '#portfolio'); await p.waitForSelector('a.hrow'); await flat('portfolio');
      const row = await p.locator('a.hrow').first().innerText(); assert.match(row, /FARM\.TQ/); assert.match(row, /(^|\n|Shares\s*)2(\n|$)/, "2 shares in the row");
      step(10, 'portfolio shows 2 shares of FARM.TQ');

      /* 11. Transaction history. */
      const hist = p.locator('.card:has(h3:text-is("Trade history"))');
      await p.waitForFunction(() => /FARM\.TQ/.test([...document.querySelectorAll('.card')].find(c => c.querySelector('h3')?.textContent === 'Trade history')?.textContent || ''));
      assert.match(await hist.innerText(), /FARM\.TQ/);
      step(11, 'trade history lists the FARM.TQ purchase');

      /* 12. Settings: appearance is saved to the account and survives a reload. */
      await p.goto(B + '#profile'); await p.waitForSelector('[data-a="theme"]'); await flat('profile');
      await p.click('[data-a="theme"][data-v="light"]'); await p.waitForFunction(() => document.documentElement.dataset.theme === 'light');
      await p.reload(); await p.waitForSelector('[data-a="theme"]'); assert.equal(await p.evaluate(() => document.documentElement.dataset.theme), 'light');
      await p.click('[data-a="theme"][data-v="dark"]'); await p.waitForFunction(() => document.documentElement.dataset.theme === 'dark');
      step(12, 'Light appearance saved and kept after a reload, then set back to Dark');

      /* 13. Achievements. */
      const ach = await p.locator('#achSec summary').innerText(); const got = +(/(\d+) of \d+ earned/.exec(ach) || [])[1];
      assert.ok(got >= 1, 'at least the first-lesson achievement is earned'); assert.ok((await state()).achievements.find(a => a.name === 'First lesson passed').done);
      step(13, `Profile shows ${got} achievement(s) earned, including "First lesson passed"`);

      /* 14. Premium information. */
      await p.goto(B + '#plans'); await p.waitForSelector('table.compare'); await flat('plans');
      const plans = await p.locator('main').innerText(); assert.match(plans, /\$4\.99/); assert.match(plans, /You are on Free/);
      step(14, 'Plans compares Free and Premium at $4.99/month; account is on Free');

      /* 15. A Premium feature is attempted on Free: explained, not shown, nothing charged. */
      await p.goto(B + '#market/FARM.TQ'); await p.waitForSelector('.pchart'); await p.click('[data-a=ma]');
      await p.waitForFunction(() => /part of Premium/.test(document.querySelector('.note')?.textContent || ''));
      assert.equal(await p.locator('.pc-ma').count(), 0); v = await state(); assert.notEqual(v.plan, 'premium');
      step(15, 'the MA 20 overlay is refused on Free with an explanation; no overlay drawn');

      /* Error path: the feedback form validates, then sends. */
      await p.goto(B + '#feedback'); await p.waitForSelector('#feedbackForm'); await flat('feedback');
      await p.fill('#feedbackForm textarea', 'Launch journey check at ' + w + 'px.'); await p.click('#feedbackForm button.btn');
      await p.waitForSelector('.note.ok:has-text("Thanks")');
      step(16, 'feedback form sent');
      await ctx.close();
    }
    /* What the beta counts: the onboarding and Premium-interest events were recorded, without anything personal. */
    const db = srv.db, cols = db.prepare('PRAGMA table_info(seen)').all().map(c => c.name);
    assert.deepEqual(cols.sort(), ['day', 'name', 'user_id'].sort());
    const names = new Set(db.prepare('SELECT DISTINCT name FROM seen').all().map(r => r.name));
    for (const e of ['signup', 'onboarding_done', 'lesson_pass', 'trade', 'premium_locked', 'view_plans']) assert.ok(names.has(e), 'event recorded: ' + e);
    assert.equal(db.prepare('SELECT COUNT(*) n FROM feedback').get().n, WIDTHS.length);
    console.log('  ✓ events recorded per account and day only (no IP, device or address); 3 feedback messages stored');
  } finally { await b.close(); srv.close(); fs.rmSync(dir, {recursive: true, force: true}); }
  if (problems.length) { console.error(problems.join('\n')); process.exit(1); }
  console.log(`launch ok: 15 scenarios at ${WIDTHS.map(x => x[0]).join(', ')}`);
})().catch(e => { console.error(e); process.exit(1); });
