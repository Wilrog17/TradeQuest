/* Profile achievements in a real browser: a collapsible section, closed by default; opening it shows earned badges first
   and progress on locked ones; the choice is remembered after a reload and on another browser; it fits a phone.
   Run with: npm run e2e. Uses a throwaway database and port. */
const {chromium} = require('playwright');
const fs = require('fs'), os = require('os'), path = require('path'), assert = require('assert');
const {createServer} = require('../server');
const {createMarket} = require('../market');
const {createMailer} = require('../mailer');
const SHOTS = process.env.SHOTS;

(async () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'tq-prof-'));
  const srv = createServer(path.join(dir, 'p.db'), createMarket(), createMailer({log: () => {}, production: false}));
  await new Promise(r => srv.listen(0, r));
  const B = `http://localhost:${srv.address().port}/`, b = await chromium.launch(), problems = [];
  const ok = what => console.log('  ✓ ' + what);
  const watch = p => { p.on('pageerror', e => problems.push(e.message)); p.on('console', m => m.type() === 'error' && !/40[01]/.test(m.text()) && problems.push(m.text())); };
  try {
    const p = await (await b.newContext({viewport: {width: 390, height: 844}, hasTouch: true})).newPage(); watch(p);
    await p.goto(B); await p.fill('#email', 'prof@example.test'); await p.fill('#pw', 'correct horse battery'); await p.fill('#birth', '2000-01-01');
    await p.click('#auth button.btn'); await p.waitForSelector('.hero');
    await p.evaluate(() => fetch('/api/buy', {method: 'POST', headers: {'Content-Type': 'application/json'}, body: JSON.stringify({k: 'BYTE.TQ', qty: 1, oid: 'o-prof-00001'})}));
    await p.goto(B + '#profile'); await p.reload(); await p.waitForSelector('#achSec');
    assert.equal(await p.locator('#achSec').evaluate(d => d.open), false);
    assert.equal(await p.locator('#achSec .grid.ach').isVisible(), false);
    assert.match(await p.locator('#achSec summary').innerText(), /Achievements\s+1 of \d+ earned/);
    const tap = await p.locator('#achSec summary').boundingBox(); assert.ok(tap.height >= 44, 'a comfortable tap target');
    ok('Achievements is a collapsed section with a count of badges earned');

    await p.tap('#achSec summary'); await p.waitForSelector('#achSec .grid.ach', {state: 'visible'});
    const cards = await p.locator('#achSec .grid.ach .card').evaluateAll(cs => cs.map(c => c.classList.contains('best')));
    assert.equal(cards[0], true, 'earned first'); assert.ok(cards.includes(false));
    assert.ok(await p.locator('#achSec .card:not(.best) .bar').count() > 0, 'progress on locked badges');
    assert.ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), 'no sideways scroll');
    if (SHOTS) await p.screenshot({path: path.join(SHOTS, 'profile-ach-open.png'), fullPage: true});
    ok('opening it shows earned badges first and progress on locked ones, within a phone width');

    await p.waitForTimeout(300); await p.reload(); await p.waitForSelector('#achSec');
    assert.equal(await p.locator('#achSec').evaluate(d => d.open), true);
    const q = await (await b.newContext({viewport: {width: 1280, height: 900}})).newPage(); watch(q);
    await q.goto(B); await q.click('[data-a="switch"]'); await q.fill('#email', 'prof@example.test'); await q.fill('#pw', 'correct horse battery');
    await q.click('#auth button.btn'); await q.waitForSelector('nav a'); await q.goto(B + '#profile'); await q.waitForSelector('#achSec');
    assert.equal(await q.locator('#achSec').evaluate(d => d.open), true);
    await q.click('#achSec summary'); await q.waitForTimeout(300); await q.reload(); await q.waitForSelector('#achSec');
    assert.equal(await q.locator('#achSec').evaluate(d => d.open), false);
    const xp = await q.evaluate(() => fetch('/api/state', {method: 'POST', headers: {'Content-Type': 'application/json'}, body: '{}'}).then(r => r.json()).then(r => r.view.xp));
    assert.equal(typeof xp, 'number');
    ok('open or closed is remembered after a reload and on another browser');
    assert.deepEqual(problems, []);
  } finally { await b.close(); srv.close(); }
  console.log('profile: ok');
})().catch(e => { console.error(e); process.exit(1); });
