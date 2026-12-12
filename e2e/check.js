/* Knowledge check completion in a real browser: question markers and "answered / remaining", the lock-in button held
   until an answer is chosen, every question required, the next lesson locked until the check is passed, a check in
   progress shown in the Learn list, a fail that awards nothing, a pass that persists after a reload, a retake that
   awards no more XP, and a unit exam that marks unanswered questions without losing the answers already chosen.
   Run with: npm run e2e. Uses a throwaway database and port. */
const {chromium} = require('playwright');
const fs = require('fs'), os = require('os'), path = require('path'), assert = require('assert');
const {DatabaseSync} = require('node:sqlite');
const {createServer} = require('../server');
const {createMarket} = require('../market');
const {createMailer} = require('../mailer');
const TQ = require('../core');
const L = require('./lesson');
const SHOTS = process.env.SHOTS;

(async () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'tq-check-')), dbf = path.join(dir, 'c.db');
  const srv = createServer(dbf, createMarket(), createMailer({log: () => {}, production: false}));
  await new Promise(r => srv.listen(0, r));
  const B = `http://localhost:${srv.address().port}/`, b = await chromium.launch(), problems = [];
  const ok = what => console.log('  ✓ ' + what);
  try {
    const ctx = await b.newContext({viewport: {width: 390, height: 844}, hasTouch: true}), p = await ctx.newPage();
    p.on('pageerror', e => problems.push(e.message));
    p.on('console', m => m.type() === 'error' && !/40[01]/.test(m.text()) && problems.push(m.text()));
    const state = () => p.evaluate(() => fetch('/api/state', {method: 'POST', headers: {'Content-Type': 'application/json'}, body: '{}'}).then(r => r.json()).then(r => r.view));
    const track = async () => (await p.locator('.kc-track .row').innerText()).replace(/\s+/g, ' ');
    const answer = async (right) => {
      const qt = await p.locator('.kc-q h3').first().innerText(), x = TQ.LESSONS[0].quiz.find(y => y.q === qt);
      await p.locator('.kc-q label', {hasText: right ? x.o[0] : x.o[1]}).first().click();
      await p.click('[data-a=quizAnswer]'); await p.waitForSelector('[data-a=quizNext]'); await p.click('[data-a=quizNext]'); await p.waitForTimeout(80);
    };
    await p.goto(B); await p.fill('#email', 'check@example.test'); await p.fill('#pw', 'correct horse battery'); await p.fill('#birth', '2000-01-01');
    await p.click('#auth button.btn'); await p.waitForSelector('.hero');
    await p.click('[data-a=continue] >> nth=0'); await L.readLesson(p);
    await p.click('[data-a=quiz]'); await p.waitForSelector('[data-a=quizAnswer]');

    /* Markers and counts from the start; lock-in held until an answer is chosen. */
    assert.equal(await p.locator('.qdots li').count(), 5);
    assert.match(await track(), /Question 1 of 5 0 answered · 5 remaining/);
    assert.equal(await p.locator('.qdots li.cur').count(), 1); assert.equal(await p.locator('.qdots li.todo').count(), 4);
    assert.equal(await p.locator('[data-a=quizAnswer]').getAttribute('aria-disabled'), 'true');
    await p.locator('[data-a=quizAnswer]').evaluate(e => e.scrollIntoView({block: 'center'})); await p.click('[data-a=quizAnswer]', {force: true}); await p.waitForSelector('.note');
    assert.match(await p.locator('.note').innerText(), /Choose an answer first/);
    await p.locator('.kc-q label').first().click();
    assert.equal(await p.locator('[data-a=quizAnswer]').getAttribute('aria-disabled'), 'false');
    await p.locator('.kc-q label').first().click(); // keep the same choice; answer below picks properly
    ok('5 question markers, "0 answered · 5 remaining", and Lock in held until an answer is chosen');

    /* Answer three; the markers and counts follow. */
    await p.reload(); await p.waitForSelector('[data-a=quizAnswer]');
    await answer(true); await answer(false); await answer(true);
    assert.match(await track(), /Question 4 of 5 3 answered · 2 remaining · 2 correct so far/);
    assert.equal(await p.locator('.qdots li.right').count(), 2); assert.equal(await p.locator('.qdots li.wrong').count(), 1);
    if (SHOTS) { await p.waitForTimeout(600); await p.screenshot({path: path.join(SHOTS, 'check-phone.png')}); }
    ok('after three answers: 3 answered, 5 remaining, two ✓ markers and one ✗');

    /* Leaving: the Learn list shows the check in progress and lesson 2 stays locked. */
    await p.goto(B + '#learn'); await p.waitForSelector('.lesson-btn');
    assert.match(await p.locator('.lesson-btn[data-v="0"]').innerText(), /CHECK 3\/5/);
    assert.equal(await p.locator('.lesson-btn[data-v="1"]').isDisabled(), true);
    await p.goto(B + '#learn/lesson/1'); await p.waitForTimeout(400); assert.equal(await p.locator('.lstepper').count(), 0);
    ok('Learn list shows "CHECK 3/5"; lesson 2 stays locked, even by address');

    /* Finish by failing: nothing is awarded and there is no Next lesson. */
    await p.goto(B + '#learn/check/0'); await p.waitForSelector('[data-a=quizAnswer]');
    for (let k = 0; k < 2; k++) await answer(false);
    await p.waitForSelector('h1:has-text("Not passed yet")');
    assert.equal(await p.locator('[data-a=nextLesson]').count(), 0);
    let v = await state(); assert.deepEqual([v.xp, v.done, v.frontier], [0, [], 0]);
    ok('a failed check awards no XP and offers no Next lesson');

    /* Try again and pass: XP once, Next lesson, and "Passed" survives a reload. */
    await p.click('[data-a=quiz]'); await p.waitForSelector('[data-a=quizAnswer]');
    assert.match(await track(), /0 answered · 5 remaining/, 'a new attempt starts empty');
    for (let k = 0; k < 5; k++) await answer(true);
    await p.waitForSelector('h1:has-text("Lesson complete")'); assert.equal(await p.locator('[data-a=nextLesson]').count(), 1);
    v = await state(); assert.deepEqual([v.xp, v.done, v.frontier], [20, [0], 1]);
    /* The reward: +20 XP, the level bar, this unit's progress and the streak, shown once. */
    assert.equal(await p.locator('.reward .xp-pop').innerText(), '+20 XP');
    assert.match(await p.locator('.reward .xpbar').innerText(), /Level 1[\s\S]*20 \/ 100 XP · 80 to level 2/);
    assert.match(await p.locator('.reward .uprog').innerText(), /Unit 1: Introduction to Investing\s+1 of 10 lessons/); assert.equal(await p.locator('.reward .udots li.on').count(), 1);
    assert.match(await p.locator('.reward').innerText(), /1 learning day in your streak/);
    assert.match(await p.locator('[data-a=nextLesson]').innerText(), new RegExp('Next lesson: ' + TQ.LESSONS[1].title));
    if (SHOTS) { await p.waitForTimeout(900); await p.screenshot({path: path.join(SHOTS, 'reward-phone.png')}); }
    await p.reload(); await p.waitForSelector('.lstepper');
    assert.match(await p.locator('.eyebrow').first().innerText(), /Passed/i);
    assert.equal(await p.locator('.reward').count(), 0, 'a reload shows the lesson, not the reward again');
    ok('passing shows +20 XP, the level bar, unit progress and streak, offers the next lesson by name, and shows Passed after a reload');

    /* Retake a passed lesson: no more XP. */
    await p.locator('.ltopics button').last().click(); await L.takeCheck(p, 0);
    await p.waitForSelector('h1:has-text("Lesson complete")'); v = await state(); assert.equal(v.xp, 20);
    assert.equal(await p.locator('.reward .xp-pop').count(), 0); assert.match(await p.locator('.reward').innerText(), /already earned the XP/);
    ok('retaking a passed lesson awards no more XP and says so; no reward is shown again');

    /* Unit exam: unanswered questions are marked, answers already chosen are kept. */
    const db = new DatabaseSync(dbf), row = db.prepare('SELECT id, state FROM users').get(), st = JSON.parse(row.state);
    st.done = [...Array(10).keys()]; db.prepare('UPDATE users SET state=? WHERE id=?').run(JSON.stringify(st), row.id); db.close();
    await p.goto(B + '#learn'); await p.reload(); await p.waitForSelector('[data-a=exam][data-v="0"]:not([disabled])', {state: 'attached'}); await p.locator('[data-a=exam][data-v="0"]').evaluate(e => { for (let d = e.closest('details'); d; d = d.parentElement.closest('details')) d.open = true; }); await p.click('[data-a=exam][data-v="0"]'); await p.waitForSelector('[data-a=examSubmit]');
    const n = await p.locator('[data-q]').count(), pick = async j => { const c = p.locator(`[data-q="${j}"]`), qt = (await c.locator('h3').innerText()).replace(/^\d+\.\s*/, ''), x = TQ.EXAMS[0].find(y => y.q === qt); await c.locator('label', {hasText: x.o[0]}).first().click(); };
    for (let j = 0; j < n - 3; j++) await pick(j);
    assert.match(await p.locator('#examCount').innerText(), new RegExp(`${n - 3} of ${n} answered · 3 to go`));
    await p.click('[data-a=examSubmit]'); await p.waitForSelector('.card.missing');
    assert.equal(await p.locator('.card.missing').count(), 3); assert.match(await p.locator('.note').innerText(), /3 questions are still unanswered/);
    assert.equal(await p.locator('input[type=radio]:checked').count(), n - 3, 'answers already chosen are kept');
    if (SHOTS) await p.screenshot({path: path.join(SHOTS, 'exam-missing-phone.png')});
    for (let j = n - 3; j < n; j++) await pick(j);
    assert.equal(await p.locator('.card.missing').count(), 0);
    await p.click('[data-a=examSubmit]'); await p.waitForSelector('h1:has-text("Unit exam passed")');
    assert.equal(await p.locator('.reward .xp-pop').innerText(), '+50 XP');
    ok(`unit exam: 3 unanswered of ${n} marked on submit, earlier answers kept, then passed with +50 XP`);
    /* Profile: milestones not yet earned show progress. */
    await p.goto(B + '#profile'); await p.waitForSelector('#achSec summary');
    if (!(await p.locator('#achSec').getAttribute('open') !== null)) await p.click('#achSec summary');
    await p.waitForSelector('.ach');
    assert.match(await p.locator('.ach').innerText(), /25 lessons passed\s*10 of 25/);
    ok('Profile shows progress toward milestones not yet earned');
    assert.deepEqual(problems, [], 'no browser errors');
    console.log('check ok');
  } catch (e) { console.error(e); console.error(problems); process.exitCode = 1; }
  finally { await b.close(); srv.close(); fs.rmSync(dir, {recursive: true, force: true}); }
})();
