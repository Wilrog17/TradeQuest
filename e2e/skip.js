/* Browser check for skipping a lesson: confirm first, no XP, marked Skipped on Learn, kept after reload, and reopenable. */
const {chromium} = require('playwright');
const fs = require('fs'), os = require('os'), path = require('path'), assert = require('assert');
const {createServer} = require('../server');
const {createMarket} = require('../market');
const {createMailer} = require('../mailer');

(async () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'tq-e2e-'));
  const srv = createServer(path.join(dir, 'e2e.db'), createMarket(), createMailer({log: () => {}, production: false}));
  await new Promise(r => srv.listen(0, r));
  const B = `http://localhost:${srv.address().port}/`, b = await chromium.launch(), problems = [];
  try {
    const p = await (await b.newContext({viewport: {width: 390, height: 844}})).newPage();
    p.on('pageerror', e => problems.push(e.message)); p.on('console', m => m.type() === 'error' && !/401/.test(m.text()) && problems.push(m.text()));
    await p.goto(B); await p.fill('#email', 'skip@example.test'); await p.fill('#pw', 'correct horse battery'); await p.fill('#birth', '2000-01-01');
    await p.click('#auth button.btn'); await p.waitForSelector('.hero');
    await p.goto(B + '#learn'); await p.click('.lesson-btn >> nth=0'); await p.waitForSelector('[data-a=skipLesson]');
    assert.ok(await p.locator('.lnav [data-lv=prev]').count() === 1 && await p.locator('.lnav [data-lv=next]').count() === 1, 'Back and Next navigation is still there');
    await p.click('[data-a=skipLesson]');
    const box = await p.locator('.skip-confirm').innerText();
    assert.match(box, /no XP/i); assert.match(box, /come back/i);
    await p.click('[data-a=skipLessonNo]'); assert.equal(await p.locator('.skip-confirm').count(), 0, 'Keep learning closes the confirmation');
    await p.click('[data-a=skipLesson]'); await p.waitForTimeout(700);
    fs.mkdirSync(path.join(__dirname, '..', 'shots'), {recursive: true});
    await p.screenshot({path: path.join(__dirname, '..', 'shots', 'skip-confirm-phone.png')});
    await p.click('[data-a=skipLessonYes]');
    await p.waitForFunction(() => /lesson 2/i.test(document.querySelector('.eyebrow')?.innerText || ''));
    assert.match(await p.locator('.note').first().innerText(), /no XP/);
    const xp = await p.evaluate(() => fetch('/api/state', {method:'POST', headers:{'content-type':'application/json'}, body:'{}'}).then(r => r.json()).then(j => j.view?.xp ?? j.xp));
    assert.ok(!xp, 'skipping gave no XP');
    await p.reload(); await p.waitForSelector('.eyebrow'); await p.evaluate(() => { location.hash = '#learn'; }); await p.waitForSelector('.lesson-btn.skipped');
    assert.match(await p.locator('.lesson-btn.skipped').first().innerText(), /SKIPPED/);
    assert.equal((await p.locator('.cs-skip .cs-n').innerText()).trim(), '1', 'the Skipped count on Learn is 1');
    assert.equal((await p.locator('.cs-pass .cs-n').innerText()).trim(), '0', 'a skip is not counted as passed');
    await p.click('.lesson-btn.skipped'); await p.waitForSelector('.eyebrow >> nth=0');
    assert.match(await p.locator('.eyebrow').first().innerText(), /lesson 1.*SKIPPED/si);
    assert.equal(await p.locator('[data-a=skipLesson]').count(), 0, 'a skipped lesson is not offered for skipping again');
    await p.waitForTimeout(700); await p.screenshot({path: path.join(__dirname, '..', 'shots', 'skip-phone.png')});
    assert.deepEqual(problems, []);
    console.log('skip: ok');
  } catch (e) { console.error(e); process.exitCode = 1; }
  finally { await b.close(); srv.close(); }
})();
