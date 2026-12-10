/* Phase 2: units without written content award nothing, and the legacy skip test cannot bypass written lessons. */
const test = require('node:test'), assert = require('node:assert');
const TQ = require('./core');
const correct = (i, id) => TQ.LESSONS[i].quiz.find(x=>x.id===id).o[0];
function pass(s, i) {
  const r = TQ.act(s,'quizStart',{i});
  return TQ.act(s,'quizSubmit',{i, answers:r.questions.map(q=>({id:q.id, answer:correct(i,q.id)}))});
}
const passUnit1 = s => { for (let i=0;i<10;i++) assert.equal(pass(s,i).passed, true); };
const legacyAnswers = c => TQ.Q.slice(c*10, c*10+10).map(q=>q[1]);
const passExam1 = s => { const r = TQ.act(s,'examStart',{u:0}); return TQ.act(s,'examSubmit',{u:0, answers:r.questions.map(q=>({id:q.id, answer:TQ.EXAMS[0].find(x=>x.id===q.id).o[0]}))}); };

test('regression: a placeholder unit exam gives no XP, no exam credit, no goal credit and no rank', () => {
  const s = TQ.fresh(); passUnit1(s); assert.equal(passExam1(s).passed, true);
  for (let i=10;i<20;i++) assert.ok(!TQ.act(s,'passOver',{i}).error);
  const xp = s.xp, start = TQ.act(s,'examStart',{u:1});
  assert.match(start.error, /not written yet/);
  assert.match(TQ.act(s,'examSubmit',{u:1, answer:TQ.Q[1][1]}).error, /not written yet/);
  assert.equal(s.xp, xp); assert.deepEqual(s.exams, [0]);
  assert.equal(TQ.career(s).level, 0, 'rank needs two real exams');
  const v = TQ.view(s, Date.now(), 0);
  assert.equal(v.goal.count, 11, '10 quizzes and 1 real exam today, nothing from the placeholder unit');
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
  const xp = s.xp;
  assert.ok(!TQ.act(s,'skipStart',{}).error);
  assert.equal(TQ.act(s,'skipSubmit',{course:0, answers:legacyAnswers(0)}).passed, true);
  assert.equal(TQ.frontier(s), 100); assert.equal(s.xp, xp);
});
test('a skipped course never clears written lessons, even in an old record', () => {
  const s = TQ.migrate({skipped:[0], done:[]});
  assert.equal(TQ.frontier(s), 0, 'Unit 1 must still be passed');
  for (let i=10;i<100;i++) assert.ok(TQ.frontier(s)===0);
  passUnit1(s);
  assert.equal(TQ.frontier(s), 100, 'the rest of the skipped course stays skipped');
});
test('migration: placeholder exam credit stops counting but is kept, XP and earned badges are kept, and it is safe to repeat', () => {
  const old = {xp:330, done:[0,1,2,3,4,5,6,7,8,9], exams:[0,1,2,3,4], passed:[10,11,12], earned:{exam:'2026-11-01', exams5:'2026-11-20'}};
  const s = TQ.migrate(old);
  assert.deepEqual(s.exams, [0]); assert.deepEqual(s.legacyExams, [1,2,3,4]);
  assert.equal(s.xp, 330, 'no learner loses XP');
  assert.equal(TQ.career(s).level, 0);
  const badges = Object.fromEntries(TQ.view(s,Date.now(),0).achievements.map(a=>[a.id,a.done]));
  assert.equal(badges.exams5, true, 'a badge already earned stays earned');
  assert.deepEqual(TQ.migrate(JSON.parse(JSON.stringify(s))), s);
  /* A new learner cannot earn the badge from placeholders. */
  const fresh = TQ.migrate({exams:[1,2,3,4,5]});
  assert.equal(TQ.view(fresh,Date.now(),0).achievements.find(a=>a.id==='exams5').done, false);
});
