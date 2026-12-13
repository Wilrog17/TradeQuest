/* Walks a lesson the way a learner does: every screen in order, every required activity answered, then the
   knowledge check answered in full. Shared by the smoke and journey tests. Returns what it saw. */
const assert = require('assert');
const TQ = require('../core');

async function finishActivities(p) {
  const sec = p.locator('.lstep:not([hidden])');
  /* Quick checks: the right option is marked in the page for the two-try flow. */
  for (const box of await sec.locator('[data-check]:not([data-done])').all()) await box.locator('[data-ok="1"]').click();
  /* Re-read the list after each answer: answering can redraw the screen, so a list taken once can go stale. */
  for (let n = 0, items = sec.locator('.item[data-ans]:not([data-done])'); n < 50 && await items.count(); n++) { const item = items.first(), a = await item.getAttribute('data-ans'); await item.locator(`[data-i="${a}"]`).click(); await p.waitForTimeout(50); }
  for (const box of await sec.locator('[data-act="match"]:not([data-done])').all())
    for (const t of await box.locator('.mt').all()) { const k = await t.getAttribute('data-k'); await t.click(); await box.locator(`.md[data-k="${k}"]`).click(); }
  for (const box of await sec.locator('[data-act="order"]:not([data-done])').all())
    for (let k = 0; k < +(await box.getAttribute('data-n')); k++) await box.locator(`[data-lv="ord"][data-k="${k}"]`).click();
  for (const box of await sec.locator('[data-act="work"]:not([data-done])').all()) { await box.locator('input').fill(await box.getAttribute('data-ans')); await box.locator('[data-lv="work"]').click(); }
  assert.equal(await sec.locator('[data-req]:not([data-done])').count(), 0, 'every activity on the screen is finished');
}

/* From an open lesson: through every screen to the knowledge-check screen. */
async function readLesson(p) {
  await p.waitForSelector('.lstepper');
  const n = +(await p.locator('.lstepper').getAttribute('data-n')), seen = [];
  for (let k = +(await p.locator('.lstepper').getAttribute('data-at')); k < n - 1; k++) {
    seen.push(await p.locator('.lcount').innerText());
    await finishActivities(p);
    await p.click('[data-lv="next"]');
    await p.waitForSelector(`.lstep[data-s="${k + 1}"]:not([hidden])`);
  }
  return {n, seen};
}

/* From the knowledge-check screen: answer every question (wrong = how many to miss on purpose). */
async function takeCheck(p, i, wrong = 0) {
  await p.click('[data-a=quiz]'); await p.waitForSelector('[data-a=quizAnswer]');
  for (let n = 0; n < 20 && await p.locator('[data-a=quizAnswer]').count(); n++) {
    const qt = await p.locator('.card h3').first().innerText(), x = TQ.LESSONS[i].quiz.find(y => y.q === qt);
    const pick = n < wrong ? x.o[1] : x.o[0];
    await p.locator('label', {hasText: pick}).first().click(); await p.click('[data-a=quizAnswer]'); await p.click('[data-a=quizNext]'); await p.waitForTimeout(120);
  }
}
module.exports = {finishActivities, readLesson, takeCheck};
