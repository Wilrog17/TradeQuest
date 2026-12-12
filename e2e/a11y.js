/* Automated accessibility checks in a real browser. This is automated testing only: it is not a professional
   accessibility review and does not replace testing with a screen reader (see docs/ACCESSIBILITY_REVIEW.md).
   1. axe-core (WCAG 2.0 A/AA and 2.1 AA rules) on every main screen, signed out and signed in, in Dark and Light
      appearance, at phone (390) and desktop (1280) widths.
   2. Keyboard only: sign up, open and finish lesson 1 including its knowledge check, search Markets and place a
      simulated trade, using only Tab, Shift+Tab, arrow keys, Space, Enter and typing. Every element that receives
      focus on the way must show a visible focus indicator.
   3. Reduced motion: with the system setting on, no animation or transition longer than 50 ms runs.
   Run with: npm run e2e. Uses a throwaway database and port. */
const {chromium} = require('playwright');
const fs = require('fs'), os = require('os'), path = require('path'), assert = require('assert');
const {createServer} = require('../server');
const {createMarket} = require('../market');
const {createMailer} = require('../mailer');
const TQ = require('../core');
const AXE = fs.readFileSync(require.resolve('axe-core/axe.min.js'), 'utf8');
const PW = 'correct horse battery', ADMIN = 'a11y-admin-token-0123456789abcdef';

(async () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'tq-a11y-'));
  const before = process.env.ADMIN_TOKEN; process.env.ADMIN_TOKEN = ADMIN;
  const srv = createServer(path.join(dir, 'a.db'), createMarket({MARKET_PROVIDER: 'sim'}), createMailer({log: () => {}, production: false}));
  if (before === undefined) delete process.env.ADMIN_TOKEN; else process.env.ADMIN_TOKEN = before;
  await new Promise(r => srv.listen(0, r));
  const B = `http://localhost:${srv.address().port}/`, b = await chromium.launch(), problems = [], failures = [];
  const ok = what => console.log('  ✓ ' + what);
  const watch = (p, tag) => { p.on('pageerror', e => problems.push(`${tag}: ${e.message}`)); p.on('console', m => m.type() === 'error' && !/40[01]/.test(m.text()) && problems.push(`${tag}: ${m.text()}`)); };
  let n = 0;
  try {
    /* 1. axe on every main screen. The page's CSP blocks injected scripts, so axe needs bypassCSP. */
    const audit = async (p, label) => {
      await p.waitForTimeout(500); if (!(await p.evaluate(() => !!window.axe))) await p.addScriptTag({content: AXE});
      const r = await p.evaluate(() => axe.run(document, {runOnly: ['wcag2a', 'wcag2aa', 'wcag21aa']}));
      for (const v of r.violations) failures.push(`${label}: ${v.id} (${v.nodes.length}) ${v.nodes.slice(0, 2).map(x => x.target.join(' ')).join(' | ')}`);
      n++;
    };
    for (const theme of ['dark', 'light']) for (const [w, h] of [[390, 844], [1280, 900]]) {
      const ctx = await b.newContext({viewport: {width: w, height: h}, bypassCSP: true}), tag = `${theme} ${w}`;
      /* Dark is the default appearance; Light is the stored choice, set before any page loads (signed out too). */
      await ctx.addInitScript(t => { try { localStorage.setItem('tq-theme', t); } catch (e) {} }, theme);
      const p = await ctx.newPage();
      watch(p, tag);
      await p.goto(B); await p.waitForSelector('#auth');
      assert.equal(await p.evaluate(() => document.documentElement.dataset.theme), theme, 'the page is really in this appearance');
      await audit(p, `${tag} landing`);
      for (const k of ['terms', 'privacy', 'disclaimer', 'beta']) { await p.goto(B + '#' + k); await p.waitForSelector('h1'); await audit(p, `${tag} ${k} (signed out)`); }
      await p.goto(B); await p.waitForSelector('#auth');
      await p.fill('#email', `${theme}${w}@example.test`); await p.fill('#pw', PW); await p.fill('#birth', '2000-01-01'); await p.click('#auth button.btn'); await p.waitForSelector('.hero');
      assert.equal(await p.evaluate(() => document.documentElement.dataset.theme), theme, 'still in this appearance after signing in');
      await audit(p, `${tag} home + onboarding`);
      await p.click('[data-a=onboardStart]'); await p.waitForSelector('.lstepper'); await audit(p, `${tag} lesson`);
      await p.goto(B + '#learn'); await p.waitForSelector('.lesson-btn'); await audit(p, `${tag} learn`);
      await p.goto(B + '#market'); await p.waitForSelector('.mrow'); await audit(p, `${tag} markets`);
      await p.goto(B + '#market/FARM.TQ'); await p.waitForSelector('.pchart'); await audit(p, `${tag} company`);
      await p.fill('#qty', '1'); await p.click('[data-a=reviewOrder]'); await p.waitForSelector('[data-a=confirmOrder]'); await audit(p, `${tag} order review`);
      await p.click('[data-a=confirmOrder]'); await p.waitForSelector('.note.ok');
      for (const [r, sel] of [['portfolio', 'a.hrow'], ['profile', '#achSec'], ['plans', 'table.compare'], ['feedback', '#feedbackForm']]) { await p.goto(B + '#' + r); await p.waitForSelector(sel); await audit(p, `${tag} ${r}`); }
      const q = await ctx.newPage(); watch(q, tag + ' admin');
      await q.goto(B + 'admin'); await q.waitForSelector('input'); await audit(q, `${tag} admin sign-in`);
      await q.fill('input', ADMIN); await q.click('button'); await q.waitForSelector('table'); await audit(q, `${tag} admin dashboard`);
      await ctx.close();
    }
    assert.deepEqual(failures, [], 'axe violations:\n' + failures.join('\n'));
    ok(`axe-core: no WCAG A/AA violations on ${n} screen checks (16 screens × Dark/Light × 390/1280)`);

    /* 2. Keyboard only. */
    const ctx = await b.newContext({viewport: {width: 1280, height: 900}}), p = await ctx.newPage(); watch(p, 'keyboard');
    const noFocusRing = [];
    const focusInfo = () => p.evaluate(() => { const el = document.activeElement; if (!el || el === document.body) return null;
      /* Focus inside a browser-drawn part (the date field's own picker) can't be styled or measured from the page. */
      if (!el.matches(':focus')) return null;
      const cs = getComputedStyle(el), r = el.getBoundingClientRect();
      return {desc: el.tagName.toLowerCase() + (el.id ? '#' + el.id : '') + (el.dataset.a ? `[data-a=${el.dataset.a}]` : '') + (el.dataset.lv ? `[data-lv=${el.dataset.lv}]` : ''),
        ring: (cs.outlineStyle !== 'none' && parseFloat(cs.outlineWidth) > 0) || (cs.boxShadow && cs.boxShadow !== 'none'), shown: r.width > 0 && r.height > 0}; });
    /* Press Tab until the focused element matches, checking every stop on the way has a visible focus indicator. */
    const tabTo = async (sel, max = 400) => {
      for (let k = 0; k < max; k++) {
        await p.keyboard.press('Tab');
        const f = await focusInfo(); if (f && f.shown && !f.ring) noFocusRing.push(f.desc);
        if (await p.evaluate(s => !!document.activeElement?.matches(s), sel)) return;
      }
      throw new Error(`could not reach ${sel} with the Tab key`);
    };
    const press = async (sel, key = 'Enter') => { await tabTo(sel); await p.keyboard.press(key); };
    const pressEl = async (loc, key = 'Enter') => {
      await loc.evaluate(e => e.setAttribute('data-kbd', '1'));
      try { await tabTo('[data-kbd="1"]'); if (key) await p.keyboard.press(key); }
      finally { await p.evaluate(() => document.querySelectorAll('[data-kbd]').forEach(e => e.removeAttribute('data-kbd'))); }
    };

    await p.goto(B); await p.waitForSelector('#auth');
    await p.keyboard.press('Tab'); assert.ok(await p.evaluate(() => document.activeElement.classList.contains('skip-link')), 'the first Tab stop is the skip link');
    await p.keyboard.press('Enter'); assert.ok(await p.evaluate(() => document.activeElement !== document.body && document.getElementById('main').contains(document.activeElement)), 'the skip link moves focus into the main content (its first heading)');
    await tabTo('#email'); await p.keyboard.type('keys@example.test');
    await tabTo('#pw'); await p.keyboard.type(PW);
    await tabTo('#birth'); await p.keyboard.type('01012000');
    await press('#auth button.btn'); await p.waitForSelector('.hero');
    ok('keyboard: skip link works; signed up with Tab, typing and Enter');

    await press('[data-a=onboardStart]'); await p.waitForSelector('.lstepper');
    const steps = +(await p.locator('.lstepper').getAttribute('data-n'));
    for (let k = 0; k < steps - 1; k++) {
      const sec = p.locator('.lstep:not([hidden])');
      /* The same activities as e2e/lesson.js finishActivities, done with the keyboard. pressEl marks the target with
         a test-only attribute so Tab can stop on that exact control. */
      for (const box of await sec.locator('[data-check]:not([data-done])').all()) await pressEl(box.locator('[data-ok="1"]'));
      for (const item of await sec.locator('.item[data-ans]:not([data-done])').all()) await pressEl(item.locator(`[data-i="${await item.getAttribute('data-ans')}"]`));
      for (const box of await sec.locator('[data-act="match"]:not([data-done])').all())
        for (const t of await box.locator('.mt').all()) { const key = await t.getAttribute('data-k'); await pressEl(t); await pressEl(box.locator(`.md[data-k="${key}"]`)); }
      for (const box of await sec.locator('[data-act="order"]:not([data-done])').all())
        for (let k = 0; k < +(await box.getAttribute('data-n')); k++) await pressEl(box.locator(`[data-lv="ord"][data-k="${k}"]`));
      for (const box of await sec.locator('[data-act="work"]:not([data-done])').all()) {
        await pressEl(box.locator('input'), null); await p.keyboard.type(await box.getAttribute('data-ans')); await pressEl(box.locator('[data-lv="work"]'));
      }
      assert.equal(await sec.locator("[data-req]:not([data-done])").count(), 0, 'every activity on the screen finished by keyboard');
      await press(`[data-lv="next"]`); await p.waitForSelector(`.lstep[data-s="${k + 1}"]:not([hidden])`);
    }
    await press('[data-a=quiz]'); await p.waitForSelector('[data-a=quizAnswer]');
    for (let qn = 0; qn < 10 && await p.locator('[data-a=quizAnswer]').count(); qn++) {
      const qt = await p.locator('.card h3').first().innerText(), right = TQ.LESSONS[0].quiz.find(y => y.q === qt).o[0];
      await tabTo('input[type=radio]'); await p.keyboard.press('Space');
      for (let k = 0; k < 4 && await p.evaluate(() => document.activeElement.value) !== right; k++) await p.keyboard.press('ArrowDown');
      assert.equal(await p.evaluate(() => document.querySelector('input[type=radio]:checked')?.value), right, 'arrow keys choose the answer');
      await press('[data-a=quizAnswer]'); await press('[data-a=quizNext]'); await p.waitForTimeout(150);
    }
    await p.waitForSelector('h1:has-text("Lesson complete")');
    assert.equal((await p.evaluate(() => fetch('/api/state', {method: 'POST', headers: {'Content-Type': 'application/json'}, body: '{}'}).then(r => r.json()))).view.xp, 20);
    ok(`keyboard: finished lesson 1 (${steps} screens, every activity) and passed its check with radios and arrow keys`);

    for (const x of await p.locator('.ach-x').all()) await x.click().catch(() => {});
    await p.goto(B + '#market'); await p.waitForSelector('.mrow');
    await tabTo('#mq'); await p.keyboard.type('FARM'); await p.waitForFunction(() => document.querySelectorAll('.mrow').length < 10);
    await press('a.mr-main[href="#market/FARM.TQ"]'); await p.waitForSelector('.pchart');
    await tabTo('#qty'); await p.keyboard.press('ControlOrMeta+A'); await p.keyboard.type('3');
    await press('[data-a=reviewOrder]'); await p.waitForSelector('[data-a=confirmOrder]');
    await press('[data-a=confirmOrder]'); await p.waitForSelector('.note.ok');
    assert.equal((await p.evaluate(() => fetch('/api/state', {method: 'POST', headers: {'Content-Type': 'application/json'}, body: '{}'}).then(r => r.json()))).view.hold['FARM.TQ'], 3);
    await p.keyboard.press('Shift+Tab'); assert.ok(await focusInfo(), 'Shift+Tab moves focus backwards');
    assert.deepEqual([...new Set(noFocusRing)], [], 'every focused element shows a focus indicator; missing on: ' + [...new Set(noFocusRing)].join(', '));
    ok('keyboard: searched Markets and bought 3 simulated shares; every focus stop had a visible focus indicator');
    await ctx.close();

    /* 3. Reduced motion. */
    const running = q => q.evaluate(() => document.getAnimations().filter(a => a.playState === 'running' && (a.effect?.getTiming().duration || 0) > 50).map(a => a.animationName || a.transitionProperty || 'animation'));
    const calm = await (await b.newContext({viewport: {width: 390, height: 844}, reducedMotion: 'reduce'})).newPage(); watch(calm, 'reduced motion');
    await calm.goto(B); await calm.fill('#email', 'calm@example.test'); await calm.fill('#pw', PW); await calm.fill('#birth', '2000-01-01');
    await calm.click('#auth button.btn'); await calm.waitForSelector('.hero');
    const longCalm = [...await running(calm)];
    await calm.goto(B + '#market/FARM.TQ'); await calm.waitForSelector('.pchart'); longCalm.push(...await running(calm));
    assert.deepEqual(longCalm, [], 'no animation longer than 50 ms with reduced motion');
    const lively = await (await b.newContext({viewport: {width: 390, height: 844}})).newPage();
    await lively.goto(B); await lively.fill('#email', 'lively@example.test'); await lively.fill('#pw', PW); await lively.fill('#birth', '2000-01-01');
    await lively.click('#auth button.btn'); await lively.waitForSelector('.hero');
    assert.ok((await running(lively)).length > 0, 'the check can see animations when motion is allowed, so the empty result above is meaningful');
    ok('reduced motion: no animation over 50 ms on Home or a company page (animations do run when motion is allowed)');

    assert.deepEqual(problems, [], 'no browser errors');
  } finally { await b.close(); srv.close(); fs.rmSync(dir, {recursive: true, force: true}); }
  console.log('a11y: ok');
})().catch(e => { console.error(e); process.exit(1); });
