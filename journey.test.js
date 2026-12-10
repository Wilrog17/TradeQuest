/* Phase 3: streaks with rest days. */
const test = require('node:test'), assert = require('node:assert');
const TQ = require('./core');
const at = day => Date.parse(day+'T12:00:00Z');
const drill = (s, day) => { TQ.act(s,'drillStart',{kind:'pe'},{now:at(day)}); return TQ.act(s,'drillSubmit',{answer:String(s.drill.answer), tz:0},{now:at(day)}); };

test('a streak counts learning days, and up to two rest days in a row do not break it', () => {
  const s = TQ.migrate({});
  for (const day of ['2026-12-01','2026-12-02','2026-12-04','2026-12-07']) drill(s, day);
  assert.equal(s.streak.count, 4, 'one rest day, then two rest days: still one streak');
  const v = TQ.view(s, at('2026-12-09'), 0).streak;
  assert.deepEqual([v.count, v.restLeft, v.learnedToday], [4, 1, false], 'resting on the 8th and 9th: one more rest day is allowed today');
  const last = TQ.view(s, at('2026-12-10'), 0).streak;
  assert.deepEqual([last.count, last.restLeft], [4, 0], 'after two rest days, learning today keeps it');
  assert.equal(TQ.view(s, at('2026-12-11'), 0).streak.count, 0, 'a third day off in a row ends it');
  drill(s, '2026-12-11');
  assert.deepEqual([s.streak.count, s.streak.best], [1, 4], 'a new streak starts; the best is kept');
});
test('learning twice in a day counts once, and the streak never changes XP', () => {
  const s = TQ.migrate({});
  drill(s,'2026-12-01'); drill(s,'2026-12-01');
  assert.equal(s.streak.count, 1); assert.equal(s.xp, 10, 'only the drills earned XP');
  assert.equal(TQ.view(s, at('2026-12-01'), 0).streak.learnedToday, true);
});
test('old records get a streak from their recent learning days, and migration is safe to repeat', () => {
  const s = TQ.migrate({days:{'2026-12-05':{lessons:1}, '2026-12-06':{lessons:1}, '2026-12-08':{drills:{pe:1}}}});
  assert.deepEqual(s.streak, {count:3, best:3, last:'2026-12-08'});
  assert.deepEqual(TQ.migrate(JSON.parse(JSON.stringify(s))).streak, s.streak);
});
