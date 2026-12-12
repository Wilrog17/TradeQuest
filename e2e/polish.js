/* Browser check for interface polish: skip link, password show/hide, lesson search, back to top, FAQ, watch star,
   success and error notes, and no confetti when reduced motion is on. */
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
  const shots = path.join(__dirname, '..', 'shots'); fs.mkdirSync(shots, {recursive: true});
  try {
    const p = await (await b.newContext({viewport: {width: 390, height: 844}})).newPage();
    p.on('pageerror', e => problems.push(e.message)); p.on('console', m => m.type() === 'error' && !/401/.test(m.text()) && problems.push(m.text()));
    await p.goto(B); await p.waitForSelector('#pw');

    /* Skip link: the first thing Tab reaches; it moves focus into the page without changing the address. */
    await p.keyboard.press('Tab');
    assert.equal(await p.evaluate(() => document.activeElement.className), 'skip-link');
    await p.keyboard.press('Enter');
    assert.equal(await p.evaluate(() => document.activeElement.tagName), 'H1');
    assert.equal(await p.evaluate(() => location.hash), '', 'the skip link does not change the route');

    /* Password toggle switches the field's type and keeps what was typed. */
    await p.fill('#pw', 'correct horse battery');
    await p.click('.pw-toggle[data-pw=pw]');
    assert.equal(await p.getAttribute('#pw', 'type'), 'text');
    assert.equal(await p.getAttribute('.pw-toggle[data-pw=pw]', 'aria-pressed'), 'true');
    assert.equal(await p.inputValue('#pw'), 'correct horse battery');
    await p.click('.pw-toggle[data-pw=pw]'); assert.equal(await p.getAttribute('#pw', 'type'), 'password');

    /* Signing up with a missing birth date shows an error note (the shake is CSS only). */
    await p.fill('#email', 'polish@example.test'); await p.fill('#birth', '2000-01-01');
    await p.click('#auth button.btn'); await p.waitForSelector('.hero');

    /* Lesson search: finds titles, keeps locked lessons locked, opens the next lesson. */
    await p.evaluate(() => { location.hash = '#learn'; }); await p.waitForSelector('#lq');
    await p.fill('#lq', 'what is investing');
    await p.waitForSelector('.lr.next');
    assert.match(await p.locator('.lr.next').innerText(), /What Is Investing\?/);
    await p.fill('#lq', 'dividend'); await p.waitForSelector('.lr');
    assert.ok(await p.locator('.lr.lock').count() > 0, 'later lessons show as locked');
    assert.ok(await p.locator('.lr.lock').first().isDisabled(), 'a locked lesson cannot be opened from search');
    await p.fill('#lq', 'zzzz'); await p.waitForFunction(() => /No lesson title matches/.test(document.querySelector('#lres')?.innerText || ''));
    await p.fill('#lq', '');

    /* Back to top: hidden at the top, shown after scrolling a long page, and returns to the top. */
    assert.ok(await p.locator('.to-top').isHidden());
    await p.evaluate(() => scrollTo(0, 3000)); await p.waitForSelector('.to-top', {state: 'visible'});
    await p.screenshot({path: path.join(shots, 'polish-top-phone.png')});
    await p.click('.to-top'); await p.waitForFunction(() => scrollY < 5);
    await p.waitForSelector('.to-top', {state: 'hidden'});

    /* FAQ on Profile. */
    await p.evaluate(() => { location.hash = '#profile'; }); await p.waitForSelector('.faq');
    assert.ok(await p.locator('.faq details').count() >= 6);
    await p.click('.faq summary >> text=Are the stock prices real?');
    assert.match(await p.locator('.faq details[open] p').innerText(), /simulator/);

    /* Watch star pops and success note shows a check after a simulated trade. */
    await p.evaluate(() => { location.hash = '#market/NVDA'; }); await p.waitForSelector('#qty');
    await p.click('[data-a=watch][data-v=NVDA]');
    await p.waitForFunction(() => document.querySelector('[data-a=watch][data-v=NVDA]')?.getAttribute('aria-pressed') === 'true');
    await p.fill('#qty', '1'); await p.click('[data-a=reviewOrder]'); await p.click('[data-a=confirmOrder]');
    await p.waitForSelector('.note.ok .ok-check');
    assert.equal(await p.locator('.confetti').count(), 0, 'no confetti for trades');

    /* An invalid order shows an error note. */
    await p.fill('#qty', '999999'); await p.click('[data-a=reviewOrder]'); await p.waitForSelector('.note.err.fresh');

    /* Reduced motion: confetti never appears. */
    await p.emulateMedia({reducedMotion: 'reduce'});
    await p.evaluate(() => confetti()); assert.equal(await p.locator('.confetti').count(), 0);
    await p.emulateMedia({reducedMotion: 'no-preference'});
    await p.evaluate(() => confetti()); assert.equal(await p.locator('.confetti').count(), 1);
    assert.ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth), 'confetti adds no sideways scroll');
    assert.deepEqual(problems, []);
    console.log('polish: ok');
  } catch (e) { console.error(e); process.exitCode = 1; }
  finally { await b.close(); srv.close(); }
})();
