/* Browser test of the public portfolio demo (DEMO_MODE=1), at phone, tablet and desktop widths.
   Local (default): starts its own demo server on a throwaway database.
   Live:  BASE_URL=https://<your-service>.onrender.com node e2e/demo.js   checks the deployed demo the same way.
   Checks: the demo bar and simulated-money labels, one-click sandbox with demonstration data, curriculum navigation
   and a passed knowledge check, a simulated trade, every main page without sideways scrolling or console errors,
   axe WCAG A/AA on the demo screens, two visitors kept apart, ending the demo, and a stale session after a restart. */
const {chromium} = require('playwright');
const fs = require('fs'), os = require('os'), path = require('path'), assert = require('assert');
const L = require('./lesson');

const WIDTHS = [['phone', 390, 844], ['tablet', 820, 1180], ['desktop', 1440, 900]];
const PAGES = ['home', 'learn', 'market', 'market/AAPL', 'portfolio', 'profile', 'plans'];
const AXE = fs.readFileSync(require.resolve('axe-core/axe.min.js'), 'utf8');
const ok = m => console.log('  ok  ' + m);

(async () => {
  let srv = null, B = process.env.BASE_URL;
  if (B) B = B.replace(/\/*$/, '/');
  else {
    process.env.DEMO_MODE = '1';
    const {createServer} = require('../server'), {createMarket} = require('../market'), {createMailer} = require('../mailer');
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'tq-demo-e2e-'));
    srv = createServer(path.join(dir, 'demo.db'), createMarket(), createMailer({log: () => {}, production: false}));
    await new Promise(r => srv.listen(0, r)); B = `http://localhost:${srv.address().port}/`;
  }
  console.log('Demo e2e against ' + (process.env.BASE_URL ? B : 'a local demo server'));
  /* A free Render service sleeps after 15 idle minutes and takes about a minute to wake: wait up to 3 minutes. */
  if (process.env.BASE_URL) {
    const until = Date.now() + 180000; let up = false;
    while (!up && Date.now() < until) { try { up = (await fetch(B + 'health', {signal: AbortSignal.timeout(20000)})).status === 200; } catch {} if (!up) await new Promise(r => setTimeout(r, 5000)); }
    assert.ok(up, B + 'health did not answer within 3 minutes');
  }
  /* Behind an HTTPS proxy (as in a locked-down CI or cloud shell), the browser must use it too. TLS stays verified. */
  const b = await chromium.launch(process.env.BASE_URL && B.startsWith('https:') && process.env.HTTPS_PROXY ? {proxy: {server: process.env.HTTPS_PROXY, bypass: 'localhost,127.0.0.1'}} : {}); const problems = [];
  const watch = (p, tag) => { p.on('pageerror', e => problems.push(`${tag}: ${e.message}`)); p.on('console', m => m.type() === 'error' && !/401/.test(m.text()) && problems.push(`${tag}: ${m.text()}`)); };
  const axe = async (p, where) => {
    await p.waitForTimeout(400); if (!(await p.evaluate(() => !!window.axe))) await p.addScriptTag({content: AXE});
    const r = await p.evaluate(() => axe.run(document, {runOnly: ['wcag2a', 'wcag2aa', 'wcag21aa']}));
    assert.deepEqual(r.violations.map(v => `${where}: ${v.id} (${v.nodes.length})`), [], 'axe violations');
  };
  try {
    /* A first visit: health, the landing page in demo form, then one click into a sandbox. */
    const health = await fetch(B + 'health'); assert.equal(health.status, 200, '/health'); assert.deepEqual(await health.json(), {ok: true});
    const cfg = await (await fetch(B + 'api/config', {method: 'POST', headers: {'Content-Type': 'application/json'}, body: '{}'})).json();
    assert.equal(cfg.result.demo, true, 'the server is in demo mode');
    ok('/health answers and the server reports demo mode');

    const ctx = await b.newContext({viewport: {width: 1440, height: 900}, bypassCSP: true}); const p = await ctx.newPage(); watch(p, 'flow');
    await p.goto(B); await p.waitForSelector('[data-a=demoStart]');
    const bar = await p.locator('.demo-bar').innerText();
    assert.match(bar, /Portfolio demo/); assert.match(bar, /Simulated money and prices/); assert.match(bar, /No real trading/);
    assert.equal(await p.locator('#email').count(), 0, 'no email or password form in the demo');
    await axe(p, 'demo landing');
    ok('landing shows the demo bar, no account form, and passes axe');

    await p.click('[data-a=demoStart]'); await p.waitForSelector('.hero');
    assert.equal(await p.locator('.demo-bar').count(), 1, 'the demo bar stays on every screen');
    await axe(p, 'demo home');
    await p.goto(B + '#portfolio'); await p.waitForFunction(() => /AAPL/.test(document.querySelector('main').innerText), null, {timeout: 10000});
    const pf = await p.locator('main').innerText();
    assert.match(pf, /Simulated/i, 'portfolio is labelled simulated');
    assert.match(pf, /AAPL|Apple/, 'demonstration holdings are shown');
    ok('a sandbox opens with one click, with demonstration holdings labelled simulated');

    /* Curriculum: the seeded lessons are done, and the next one can be read and passed. */
    await p.goto(B + '#learn/lesson/3'); await L.readLesson(p); await L.takeCheck(p, 3);
    assert.match(await p.locator('h1').first().innerText(), /^Lesson complete/, 'lesson 4 knowledge check passes');
    ok('curriculum navigation: lesson 4 read and its knowledge check passed');

    /* A simulated trade on a company page. */
    await p.goto(B + '#market/BYTE.TQ'); await p.waitForSelector('.pchart');
    await p.fill('#qty', '2'); await p.click('[data-a=reviewOrder]'); await p.click('[data-a=confirmOrder]'); await p.waitForSelector('.note.ok');
    ok('simulated buy of BYTE.TQ placed');

    /* Every main page at every width: content renders, no sideways scrolling, the demo bar is there. */
    for (const [tag, w, h] of WIDTHS) {
      await p.setViewportSize({width: w, height: h});
      for (const pg of PAGES) {
        await p.goto(B + '#' + pg); await p.waitForTimeout(250); await p.waitForSelector('main h1, main h2, main .hero');
        const over = await p.evaluate(() => document.scrollingElement.scrollWidth - innerWidth);
        assert.ok(over <= 1, `${tag} #${pg} scrolls sideways by ${over}px`);
        assert.ok(await p.locator('.demo-bar').isVisible(), `${tag} #${pg} demo bar visible`);
      }
      await axe(p, `${tag} portfolio`);
    }
    ok(`${PAGES.length} pages × ${WIDTHS.length} widths: no sideways scrolling, demo bar visible, axe clean on portfolio`);

    /* A second visitor gets a separate sandbox and does not see the first visitor's trade. */
    const ctx2 = await b.newContext({viewport: {width: 390, height: 844}}); const p2 = await ctx2.newPage(); watch(p2, 'visitor2');
    await p2.goto(B); await p2.click('[data-a=demoStart]'); await p2.waitForSelector('.hero');
    const t1 = await p.evaluate(async () => (await (await fetch('/api/trades', {method: 'POST', headers: {'Content-Type': 'application/json'}, body: '{"limit":50}'})).json()).result.trades);
    const t2 = await p2.evaluate(async () => (await (await fetch('/api/trades', {method: 'POST', headers: {'Content-Type': 'application/json'}, body: '{"limit":50}'})).json()).result.trades);
    assert.ok(t1.some(x => x.k === 'BYTE.TQ') && !t2.some(x => x.k === 'BYTE.TQ'), 'visitor 2 does not see visitor 1’s trade');
    ok('two visitors have separate sandboxes');

    /* Account routes are off; errors come back as friendly JSON. */
    const expected = problems.length; // the two refused requests below log 403 and 400 in the console on purpose
    const off = await p2.evaluate(async () => { const r = await fetch('/api/signup', {method: 'POST', headers: {'Content-Type': 'application/json'}, body: '{"email":"a@b.co","password":"correct horse battery","birth":"2000-01-01"}'}); return [r.status, (await r.json()).error]; });
    assert.equal(off[0], 403); assert.match(off[1], /demo/);
    const bad = await p2.evaluate(async () => { const r = await fetch('/api/buy', {method: 'POST', headers: {'Content-Type': 'application/json'}, body: '{"k":"NOPE","qty":1}'}); return [r.status, (await r.json()).error]; });
    assert.equal(bad[0], 400); assert.ok(bad[1]);
    const nf = await fetch(B + 'api/nothing'); assert.equal(nf.status, 404);
    const logged = problems.splice(expected);
    assert.ok(logged.length <= 2 && logged.every(m => /status of (403|400)/.test(m)), 'only the two deliberate refusals were logged: ' + logged.join(' | '));
    ok('sign-up refused in the demo; bad input and unknown routes return clear errors');

    /* The sandbox disappears mid-visit (as when the free server restarts): the next action explains it and offers a
       new sandbox, with no mention of logging in. Removing the sandbox through the API works locally and live. */
    await p2.goto(B + '#home'); await p2.waitForSelector('[data-a=continue]');
    assert.equal(await p2.evaluate(async () => (await fetch('/api/delete', {method: 'POST', headers: {'Content-Type': 'application/json'}, body: '{}'})).status), 200);
    await p2.click('[data-a=continue] >> nth=0'); await p2.waitForSelector('[data-a=demoStart]');
    const resetText = await p2.locator('main').innerText();
    assert.match(resetText, /sandbox was reset/); assert.doesNotMatch(resetText, /log in/i);
    await ctx2.clearCookies(); await p2.goto(B); await p2.waitForSelector('[data-a=demoStart]');
    ok('a sandbox lost mid-visit says it was reset and offers a new one; a fresh visit starts at Start the demo');

    /* Ending the demo deletes the sandbox. */
    await p.goto(B + '#profile'); await p.click('text=End demo and delete sandbox'); await p.waitForSelector('[data-a=demoStart]');
    assert.match(await p.locator('main').innerText(), /sandbox was deleted/);
    ok('End demo deletes the sandbox and returns to the start');

    assert.deepEqual(problems, [], 'no page errors or console errors:\n' + problems.join('\n'));
    ok('no page or console errors');
    await ctx.close(); await ctx2.close();
    console.log('Demo e2e passed.');
  } catch (e) { console.error(e); process.exitCode = 1; }
  finally { await b.close(); if (srv) await new Promise(r => srv.close(r)); }
})();
