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
    await p.click('#auth button.btn'); await p.waitForSelector('.hero');
    assert.equal(await p.locator('.missions > .line').count(), 3, 'three daily missions');
    assert.equal(await p.locator('.missions .weekly').count(), 1, 'a weekly challenge row');
    /* Market of the Day is not on Home any more; Home links to it on Markets. */
    assert.equal(await p.locator('.motd').count(), 0, 'Market of the Day is not on Home');
    await p.click('a[data-v="#motd"]'); await p.waitForSelector('.motd'); assert.match(await p.evaluate(() => location.hash), /^#market/);
    const motd = await p.locator('.motd').innerText();
    assert.match(motd, /EDUCATIONAL/, 'Market of the Day is labelled educational'); assert.match(motd, /Why it matters/i);
    const links = await p.locator('.motd-src a').evaluateAll(as => as.map(a => [a.href, a.target, a.rel]));
    assert.ok(links.length >= 1 && links.every(([h,t,r]) => /^https:\/\//.test(h) && t === '_blank' && /noopener/.test(r)), 'further-reading links open safely in a new tab');
    await p.waitForFunction(() => /SIMULATED/.test(document.querySelector('.motd-sim').innerText), null, {timeout: 10000});
    /* Answer the optional question: the right answer and explanation appear, and answering again is not offered. */
    /* Following the Home link opens the question for you. */
    await p.waitForSelector('.motd details[open]'); await p.click('.motd [data-a=motd] >> nth=0');
    await p.waitForSelector('.motd .fb'); assert.equal(await p.locator('.motd [data-a=motd]').count(), 0);
    /* Pass lesson 1, then claim the learning mission once. */
    await p.evaluate(() => { location.hash = '#home'; }); await p.waitForSelector('.hero');
    await p.click('[data-a=continue] >> nth=0'); await L.readLesson(p); await L.takeCheck(p, 0);
    await p.goto(B + '#home'); await p.waitForSelector('[data-a=claim][data-v=learn]');
    const xp = await p.locator('.hero').innerText();
    await p.click('[data-a=claim][data-v=learn]'); await p.waitForSelector('.missions >> text=+10 XP claimed');
    assert.notEqual(await p.locator('.hero').innerText(), xp, 'XP shown on Home changes after claiming');
    await p.reload(); await p.waitForSelector('.missions >> text=+10 XP claimed');
    assert.equal(await p.locator('[data-a=claim][data-v=learn]').count(), 0, 'a claimed mission stays claimed after a reload');
    fs.mkdirSync(path.join(__dirname, '..', 'shots'), {recursive: true});
    await p.screenshot({path: path.join(__dirname, '..', 'shots', 'home-engage-desktop.png'), fullPage: true});
    await p.setViewportSize({width: 390, height: 844}); await p.reload(); await p.waitForSelector('.missions');
    const over = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth); assert.ok(over <= 1, 'no sideways scroll on a phone');
    await p.screenshot({path: path.join(__dirname, '..', 'shots', 'home-engage-phone.png'), fullPage: true});
    assert.deepEqual(problems, []); console.log('engage: ok');
  } finally { await b.close(); srv.close(); }
})().catch(e => { console.error(e); process.exit(1); });
