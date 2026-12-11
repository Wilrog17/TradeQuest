/* Browser check for missions, the weekly challenge and Market of the Day on Home, at phone and desktop widths.
   Uses a throwaway database and port. Screenshots go to shots/ for review. */
const {chromium} = require('playwright');
const fs = require('fs'), os = require('os'), path = require('path'), assert = require('assert');
const {createServer} = require('../server');
const {createMarket} = require('../market');
const {createMailer} = require('../mailer');
const L = require('./lesson');

(async () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'tq-e2e-'));
  const srv = createServer(path.join(dir, 'e2e.db'), createMarket(), createMailer({log: () => {}, production: false}));
  await new Promise(r => srv.listen(0, r));
  const B = `http://localhost:${srv.address().port}/`, b = await chromium.launch(), problems = [];
  try {
    const ctx = await b.newContext({viewport: {width: 1440, height: 900}}), p = await ctx.newPage();
    p.on('pageerror', e => problems.push(e.message)); p.on('console', m => m.type() === 'error' && !/401/.test(m.text()) && problems.push(m.text()));
    await p.goto(B); await p.fill('#email', 'engage@example.test'); await p.fill('#pw', 'correct horse battery'); await p.fill('#birth', '2000-01-01');
    await p.click('#auth button'); await p.waitForSelector('.hero');
    assert.equal(await p.locator('.missions > .line').count(), 3, 'three daily missions');
    assert.equal(await p.locator('.missions .weekly').count(), 1, 'a weekly challenge row');
    assert.match(await p.locator('.motd').innerText(), /CONCEPT/, 'Market of the Day is labelled');
    await p.waitForFunction(() => /SIMULATED/.test(document.querySelector('.motd').innerText), null, {timeout: 10000});
    /* Answer the optional question: the right answer and explanation appear, and answering again is not offered. */
    await p.click('.motd summary'); await p.click('.motd [data-a=motd] >> nth=0');
    await p.waitForSelector('.motd .fb'); assert.equal(await p.locator('.motd [data-a=motd]').count(), 0);
    /* Pass lesson 1, then claim the learning mission once. */
    await p.click('[data-a=continue] >> nth=0'); await L.readLesson(p); await L.takeCheck(p, 0);
    await p.goto(B + '#home'); await p.waitForSelector('[data-a=claim][data-v=learn]');
    const xp = await p.locator('.hero').innerText();
    await p.click('[data-a=claim][data-v=learn]'); await p.waitForSelector('.missions >> text=+10 XP claimed');
    assert.notEqual(await p.locator('.hero').innerText(), xp, 'XP shown on Home changes after claiming');
    await p.reload(); await p.waitForSelector('.missions >> text=+10 XP claimed');
    assert.equal(await p.locator('[data-a=claim][data-v=learn]').count(), 0, 'a claimed mission stays claimed after a reload');
    fs.mkdirSync(path.join(__dirname, '..', 'shots'), {recursive: true});
    await p.screenshot({path: path.join(__dirname, '..', 'shots', 'home-engage-desktop.png'), fullPage: true});
    await p.setViewportSize({width: 390, height: 844}); await p.reload(); await p.waitForSelector('.motd');
    const over = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth); assert.ok(over <= 1, 'no sideways scroll on a phone');
    await p.screenshot({path: path.join(__dirname, '..', 'shots', 'home-engage-phone.png'), fullPage: true});
    assert.deepEqual(problems, []); console.log('engage: ok');
  } finally { await b.close(); srv.close(); }
})().catch(e => { console.error(e); process.exit(1); });
