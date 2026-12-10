/* Phase 2: units without written content award nothing, and the legacy skip test cannot bypass written lessons. */
const test = require('node:test'), assert = require('node:assert');
const TQ = require('./core');
const correct = (i, id) => TQ.LESSONS[i].quiz.find(x=>x.id===id).o[0];
function pass(s, i) {
  const r = TQ.act(s,'quizStart',{i});
  return TQ.act(s,'quizSubmit',{i, answers:r.questions.map(q=>({id:q.id, answer:correct(i,q.id)}))});
}
const passUnit1 = s => { for (let i=0;i<10;i++) assert.equal(pass(s,i).passed, true); };
/* Units 1 and 2 have full lessons; Unit 3 (lessons 20-29) is the first unit that is not written yet. */
const WRITTEN = Object.keys(TQ.LESSONS).length;
const passWritten = s => { for (let i=0;i<WRITTEN;i++) assert.equal(pass(s,i).passed, true, 'lesson '+(i+1)); };
const legacyAnswers = c => TQ.Q.slice(c*10, c*10+10).map(q=>q[1]);
const passExam = (s, u) => { const r = TQ.act(s,'examStart',{u}); return TQ.act(s,'examSubmit',{u, answers:r.questions.map(q=>({id:q.id, answer:TQ.EXAMS[u].find(x=>x.id===q.id).o[0]}))}); };

test('regression: a placeholder unit exam gives no XP, no exam credit, no goal credit and no rank', () => {
  assert.equal(WRITTEN, 20);
  const s = TQ.fresh(); passWritten(s); assert.equal(passExam(s,0).passed, true); assert.equal(passExam(s,1).passed, true);
  for (let i=20;i<30;i++) assert.ok(!TQ.act(s,'passOver',{i}).error);
  const xp = s.xp, rank = TQ.career(s).level, start = TQ.act(s,'examStart',{u:2});
  assert.match(start.error, /not written yet/);
  assert.match(TQ.act(s,'examSubmit',{u:2, answer:TQ.Q[2][1]}).error, /not written yet/);
  assert.equal(s.xp, xp); assert.deepEqual(s.exams, [0,1]);
  assert.equal(TQ.career(s).level, rank, 'the placeholder exam does not change rank');
  const v = TQ.view(s, Date.now(), 0);
  assert.equal(v.goal.count, 22, '20 quizzes and 2 real exams today, nothing from the placeholder unit');
});
test('regression: the legacy skip test cannot skip the written Unit 1', () => {
  const s = TQ.fresh();
  assert.match(TQ.act(s,'skipStart',{}).error, /full lessons/);
  assert.match(TQ.act(s,'skipSubmit',{course:0, answers:legacyAnswers(0)}).error, /full lessons/);
  assert.deepEqual(s.skipped, []); assert.equal(TQ.frontier(s), 0);
  assert.match(TQ.act(s,'examStart',{u:0}).error, /all 10 lessons/);
});
test('after the written lessons, the skip test still skips the unwritten rest of the course, for no XP', () => {
  const s = TQ.fresh(); passUnit1(s);
  assert.match(TQ.act(s,'skipStart',{}).error, /full lessons/, 'Unit 2 is written too');
  for (let i=10;i<20;i++) assert.equal(pass(s,i).passed, true);
  const xp = s.xp;
  assert.ok(!TQ.act(s,'skipStart',{}).error);
  assert.equal(TQ.act(s,'skipSubmit',{course:0, answers:legacyAnswers(0)}).passed, true);
  assert.equal(TQ.frontier(s), 100); assert.equal(s.xp, xp);
});
test('a skipped course never clears written lessons, even in an old record', () => {
  const s = TQ.migrate({skipped:[0], done:[]});
  assert.equal(TQ.frontier(s), 0, 'Unit 1 must still be passed');
  passUnit1(s);
  assert.equal(TQ.frontier(s), 10, 'Unit 2 is written, so it must be passed too');
  for (let i=10;i<20;i++) assert.equal(pass(s,i).passed, true);
  assert.equal(TQ.frontier(s), 100, 'the rest of the skipped course stays skipped');
});
test('migration: placeholder exam credit stops counting but is kept, XP and earned badges are kept, and it is safe to repeat', () => {
  const old = {xp:330, done:[0,1,2,3,4,5,6,7,8,9,10,11], exams:[0,1,2,3,4], passed:[12], earned:{exam:'2026-11-01', exams5:'2026-11-20'}};
  const s = TQ.migrate(old);
  /* Unit 2's lessons and exam were placeholders when this record was saved, so they keep place but give no credit. */
  assert.deepEqual(s.exams, [0]); assert.deepEqual(s.legacyExams, [1,2,3,4]);
  assert.deepEqual(s.done, [0,1,2,3,4,5,6,7,8,9]); assert.deepEqual(s.passed.sort((a,b)=>a-b), [10,11,12]);
  assert.equal(TQ.frontier(s), 13); assert.equal(s.cv, TQ.CV);
  assert.equal(s.xp, 330, 'no learner loses XP');
  assert.equal(TQ.career(s).level, 0);
  const badges = Object.fromEntries(TQ.view(s,Date.now(),0).achievements.map(a=>[a.id,a.done]));
  assert.equal(badges.exams5, true, 'a badge already earned stays earned');
  assert.deepEqual(TQ.migrate(JSON.parse(JSON.stringify(s))), s);
  /* A new learner cannot earn the badge from placeholders. */
  const fresh = TQ.migrate({exams:[1,2,3,4,5]});
  assert.equal(TQ.view(fresh,Date.now(),0).achievements.find(a=>a.id==='exams5').done, false);
});

test('content version: a record saved after Unit 2 was published keeps its Unit 2 credit', () => {
  const s = TQ.migrate({cv:2, done:[0,1,2,3,4,5,6,7,8,9,10,11], exams:[0,1]});
  assert.deepEqual(s.done, [0,1,2,3,4,5,6,7,8,9,10,11]); assert.deepEqual(s.exams, [0,1]);
  assert.equal(TQ.fresh().cv, TQ.CV);
});
test('every unit with a written exam is listed in PUBLISHED_IN, and CV is the newest content version', () => {
  /* Publishing a unit without adding it here would let placeholder completions count as real credit. */
  for (const u of Object.keys(TQ.EXAMS)) assert.ok(u in TQ.PUBLISHED_IN, `unit ${+u+1} needs a PUBLISHED_IN entry`);
  for (const i of Object.keys(TQ.LESSONS)) assert.ok(Math.floor(i/10) in TQ.PUBLISHED_IN, `lesson ${+i+1}'s unit needs a PUBLISHED_IN entry`);
  assert.equal(TQ.CV, Math.max(...Object.values(TQ.PUBLISHED_IN)));
});
