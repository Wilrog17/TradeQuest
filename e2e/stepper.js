/* Lesson screens in a real browser: one screen at a time with Next and Back, "Section 2 of 6", activities that must be
   finished before moving on, the knowledge check as the last step, progress kept across a refresh and the back button,
   and no way round the check by typing an address. Checked at phone, tablet and desktop widths, on a full-tier lesson
   (Unit 1) and a compact one (Unit 20). Run with: npm run e2e. Uses a throwaway database and port. */
const {chromium} = require('playwright');
const fs = require('fs'), os = require('os'), path = require('path'), assert = require('assert');
const {DatabaseSync} = require('node:sqlite');
const {createServer} = require('../server');
const {createMarket} = require('../market');
const {createMailer} = require('../mailer');
const TQ = require('../core');
const L = require('./lesson');
const WIDTHS = [['phone', 390, 844], ['tablet', 820, 1180], ['tablet-landscape', 1024, 768], ['desktop', 1440, 900]];
const SHOTS = process.env.SHOTS;

(async () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'tq-stepper-')), dbf = path.join(dir, 's.db');
  const srv = createServer(dbf, createMarket(), createMailer({log: () => {}, production: false}));
  await new Promise(r => srv.listen(0, r));
  const B = `http://localhost:${srv.address().port}/`, b = await chromium.launch(), problems = [];
  const ok = what => console.log('  ✓ ' + what);
  try {
    const ctx = await b.newContext({viewport: {width: 390, height: 844}, hasTouch: true}), p = await ctx.newPage();
    p.on('pageerror', e => problems.push(e.message));
    p.on('console', m => m.type() === 'error' && !/40[01]|ERR_FAILED/.test(m.text()) && problems.push(m.text()));
    await p.goto(B); await p.fill('#email', 'stepper@example.test'); await p.fill('#pw', 'correct horse battery'); await p.fill('#birth', '2000-01-01');
    await p.click('#auth button.btn'); await p.waitForSelector('.hero');

    /* Opening a lesson puts it in the address and shows the first screen only. */
    await p.click('[data-a=continue] >> nth=0'); await p.waitForSelector('.lstepper');
    assert.equal(new URL(p.url()).hash, '#learn/lesson/0');
    const n = TQ.lessonSteps(TQ.LESSONS[0]);
    assert.equal(await p.locator('.lstep:not([hidden])').count(), 1);
    assert.match(await p.locator('.lcount').innerText(), new RegExp(`Section 1 of ${n}`));
    assert.equal(await p.locator('.ltopics button').count(), n); assert.equal(await p.locator('.ltopics button:disabled').count(), n - 1, 'later topics are locked');
    assert.equal(await p.locator('[data-lv=prev]').isVisible(), false);
    ok(`lesson 1 opens on screen 1 of ${n} with ${n} topics listed and later ones locked`);

    /* Next moves on; a screen with an unfinished activity holds the learner and says why. */
    await p.click('[data-lv=next]'); await p.waitForSelector('.lstep[data-s="1"]:not([hidden])');
    assert.match(await p.locator('.lcount').innerText(), new RegExp(`Section 2 of ${n}`));
    let gated = false;
    for (let k = 1; k < n - 1; k++) {
      const sec = p.locator('.lstep:not([hidden])');
      if (await sec.locator('[data-req]').count()) {
        assert.equal(await p.locator('[data-lv=next]').getAttribute('aria-disabled'), 'true');
        await p.click('[data-lv=next]', {force: true}); await p.waitForTimeout(150); // a held button still explains itself when tapped
        assert.equal(await p.locator(`.lstep[data-s="${k}"]`).isVisible(), true, 'held on the screen');
        assert.match(await p.locator('.lgate').innerText(), /Finish/); gated = true;
        if (SHOTS) await p.waitForTimeout(350), await p.screenshot({path: path.join(SHOTS, 'gate-phone.png')});
      }
      if (k === 2) {
        /* Refresh in the middle: same lesson, same screen. Back returns, and forward progress is not lost. */
        await p.reload(); await p.waitForSelector('.lstepper');
        assert.equal(await p.locator('.lstepper').getAttribute('data-at'), String(k), 'refresh keeps the screen');
        await p.click('[data-lv=prev]'); await p.waitForSelector(`.lstep[data-s="${k - 1}"]:not([hidden])`);
        await p.locator(`.ltopics button[data-s="${k}"]`).click(); await p.waitForSelector(`.lstep[data-s="${k}"]:not([hidden])`);
      }
      await L.finishActivities(p);
      if (k === 3) {
        /* Finished activities stay finished after a refresh in the same tab. */
        const req = await p.locator(`.lstep[data-s="${k}"] [data-req]`).count();
        await p.reload(); await p.waitForSelector('.lstepper');
        assert.equal(await p.locator(`.lstep[data-s="${k}"] [data-req][data-done]`).count(), req, 'activities remembered');
        assert.equal(await p.locator('[data-lv=next]').getAttribute('aria-disabled'), 'false');
        /* ...and in a new browser with empty storage: they are saved with the account. */
        await p.waitForTimeout(400);
        const other = await b.newContext({viewport: {width: 1280, height: 900}}), q = await other.newPage();
        await q.goto(B); await q.click('[data-a="switch"]'); await q.waitForSelector('#email');
        await q.fill('#email', 'stepper@example.test'); await q.fill('#pw', 'correct horse battery'); await q.click('#auth button.btn'); await q.waitForSelector('nav a');
        await q.goto(B + '#learn/lesson/0'); await q.waitForSelector('.lstepper');
        assert.equal(await q.locator(`.lstep[data-s="${k}"] [data-req][data-done]`).count(), req, 'activities remembered on another device');
        await other.close();
        ok('finished activities stay finished after a refresh and in another browser');
      }
      if (k === 4) {
        /* A step save lost on the way (a dropped connection) must not trap the learner before the knowledge check. */
        await p.route('**/api/lessonStep', r => r.abort(), {times: 1});
      }
      await p.click('[data-lv=next]'); await p.waitForSelector(`.lstep[data-s="${k + 1}"]:not([hidden])`);
    }
    assert.ok(gated, 'at least one screen had an activity that held the learner');
    assert.match(await p.locator('.lcount').innerText(), /Knowledge check/);
    assert.equal(await p.locator('[data-lv=next]').isVisible(), false);
    assert.match(await p.locator('.kc-intro').innerText(), /5 questions[\s\S]*every question[\s\S]*4 of 5/);
    ok('Next is held until activities are done; refresh keeps the screen and finished activities; a lost save does not block the check');

    /* Knowledge check: answer three, refresh, and the same check resumes at question 4. */
    await p.click('[data-a=quiz]'); await p.waitForSelector('[data-a=quizAnswer]');
    assert.equal(new URL(p.url()).hash, '#learn/check/0');
    const asked = [];
    for (let q = 0; q < 3; q++) {
      const qt = await p.locator('.card h3').first().innerText(); asked.push(qt);
      await p.locator('label', {hasText: TQ.LESSONS[0].quiz.find(x => x.q === qt).o[0]}).first().click();
      await p.click('[data-a=quizAnswer]'); await p.click('[data-a=quizNext]'); await p.waitForTimeout(100);
    }
    await p.reload(); await p.waitForSelector('[data-a=quizAnswer]');
    assert.match(await p.locator('main').innerText(), /Question 4 of 5/);
    assert.ok(!asked.includes(await p.locator('.card h3').first().innerText()), 'resumes at an unanswered question');
    /* Leaving for the lesson list and returning shows how far the check got. */
    await p.goto(B + '#learn/lesson/0'); await p.waitForSelector('.kc-resume');
    assert.match(await p.locator('.kc-resume').innerText(), /3 of 5/);
    await L.takeCheck(p, 0);
    assert.match(await p.locator('h1').first().innerText(), /^Lesson complete/);
    ok('a refresh mid-check resumes the same questions at question 4; the lesson shows 3 of 5 answered');

    /* No way round: lesson 2's check cannot be opened by address before its screens are read. */
    await p.goto(B + '#learn/check/1'); await p.waitForSelector('.lstepper');
    assert.equal(await p.locator('[data-a=quizAnswer]').count(), 0);
    assert.equal(await p.locator('.lstepper').getAttribute('data-at'), '0');
    await p.goto(B + '#learn/lesson/5'); await p.waitForTimeout(400);
    assert.equal(await p.locator('.lstepper').count(), 0, 'a locked lesson does not open');
    ok('typing the knowledge-check address for an unread lesson opens the lesson instead; locked lessons stay closed');

    /* A passed lesson opens with every screen available. */
    await p.goto(B + '#learn/lesson/0'); await p.waitForSelector('.lstepper');
    assert.equal(await p.locator('.ltopics button:disabled').count(), 0);
    ok('a passed lesson opens with every topic available');

    /* A compact lesson (Unit 20, lesson 3): give this test account the earlier lessons, then walk it at each width. */
    const db = new DatabaseSync(dbf), row = db.prepare('SELECT id, state FROM users').get(), st = JSON.parse(row.state);
    st.done = [...Array(192).keys()]; db.prepare('UPDATE users SET state=? WHERE id=?').run(JSON.stringify(st), row.id); db.close();
    for (const [name, w, h] of WIDTHS) {
      const c = await b.newContext({viewport: {width: w, height: h}, hasTouch: w < 1100}); await c.addCookies(await ctx.cookies());
      const q = await c.newPage(); q.on('pageerror', e => problems.push(`${name}: ${e.message}`));
      await q.goto(B + '#learn/lesson/192'); await q.waitForSelector('.lstepper');
      const {n: m} = await L.readLesson(q);
      const small = async () => q.evaluate(() => [...document.querySelectorAll('main button, main a, main input')].filter(e => e.offsetParent && !e.closest('.lstep[hidden]')).map(e => [e.textContent.trim().slice(0, 30) || e.outerHTML.slice(0, 40), Math.round(e.getBoundingClientRect().height)]).filter(([, hh]) => hh < 44));
      if (w < 1100) { const sm = await small(); if (sm.length) console.log(sm); assert.deepEqual(sm, [], `${name}: knowledge-check screen touch targets are at least 44px`); }
      const over = await q.evaluate(() => document.documentElement.scrollWidth - innerWidth);
      assert.ok(over <= 1, `${name}: no sideways scroll (${over}px)`);
      if (SHOTS) await q.waitForTimeout(350), await q.screenshot({path: path.join(SHOTS, `kc-${name}.png`), fullPage: false});
      await q.click('[data-lv=prev]'); await q.waitForSelector('.lstep[data-s="' + (m - 2) + '"]:not([hidden])');
      if (SHOTS) await q.waitForTimeout(350), await q.screenshot({path: path.join(SHOTS, `recap-${name}.png`), fullPage: true});
      await q.locator('.ltopics button[data-s="' + (m - 3) + '"]').click();
      await q.waitForTimeout(250); if (w < 1100) assert.deepEqual(await small(), [], `${name}: practice screen touch targets are at least 44px`);
      if (SHOTS) await q.waitForTimeout(350), await q.screenshot({path: path.join(SHOTS, `practice-${name}.png`), fullPage: true});
      await c.close();
    }
    ok(`compact lesson 193 walked screen by screen at ${WIDTHS.map(x => x[0]).join(', ')} with no sideways scroll`);
    assert.deepEqual(problems, [], 'no browser errors');
    console.log('stepper ok');
  } catch (e) { console.error(e); console.error(problems); process.exitCode = 1; }
  finally { await b.close(); srv.close(); fs.rmSync(dir, {recursive: true, force: true}); }
})();
