/* Phase 2: units without written content award nothing, and the legacy skip test cannot bypass written lessons. */
const test = require('node:test'), assert = require('node:assert');
const TQ = require('./core');
/* Lessons must be read screen by screen before their knowledge check opens (see lessonStep in core.js). */
const start = (s, i) => { if (TQ.LESSONS[i]) for (let k=0;k<TQ.lessonSteps(TQ.LESSONS[i]);k++) TQ.act(s,'lessonStep',{i,at:k}); return TQ.act(s,'quizStart',{i}); };
const correct = (i, id) => TQ.LESSONS[i].quiz.find(x=>x.id===id).o[0];
function pass(s, i) {
  const r = start(s, i);
  return TQ.act(s,'quizSubmit',{i, answers:r.questions.map(q=>({id:q.id, answer:correct(i,q.id)}))});
}
const passUnit1 = s => { for (let i=0;i<10;i++) assert.equal(pass(s,i).passed, true); };
/* Units are published in order, so lessons 0..WRITTEN-1 are written and unit U is the first placeholder unit.
   Tests use these instead of fixed numbers so publishing the next unit does not break them. */
const WRITTEN = Object.keys(TQ.LESSONS).length, U = WRITTEN/10, UNITS = [...Array(U).keys()];
const passWritten = s => { for (let i=0;i<WRITTEN;i++) assert.equal(pass(s,i).passed, true, 'lesson '+(i+1)); };
const legacyAnswers = c => TQ.Q.slice(c*10, c*10+10).map(q=>q[1]);
const passExam = (s, u) => { const r = TQ.act(s,'examStart',{u}); return TQ.act(s,'examSubmit',{u, answers:r.questions.map(q=>({id:q.id, answer:TQ.EXAMS[u].find(x=>x.id===q.id).o[0]}))}); };

test('regression: a placeholder unit exam gives no XP, no exam credit, no goal credit and no rank', () => {
  assert.ok(U >= 2 && Number.isInteger(U), 'whole units are published in order');
  for (let i=0;i<WRITTEN;i++) assert.ok(TQ.LESSONS[i], 'no gaps in the published lessons');
  const s = TQ.fresh(); passWritten(s); for (const u of UNITS) assert.equal(passExam(s,u).passed, true, 'exam '+(u+1));
  if (U >= 80) {  // every unit is published: no placeholder is left, and there is no exam past Unit 80
    assert.deepEqual(s.exams, UNITS); assert.ok(TQ.act(s,'examStart',{u:80}).error, 'no exam past Unit 80'); return;
  }
  for (let i=U*10;i<U*10+10;i++) assert.ok(!TQ.act(s,'passOver',{i}).error);
  const xp = s.xp, rank = TQ.career(s).level, start = TQ.act(s,'examStart',{u:U});
  assert.match(start.error, /not written yet/);
  assert.match(TQ.act(s,'examSubmit',{u:U, answer:TQ.Q[U][1]}).error, /not written yet/);
  assert.equal(s.xp, xp); assert.deepEqual(s.exams, UNITS);
  assert.equal(TQ.career(s).level, rank, 'the placeholder exam does not change rank');
  const v = TQ.view(s, Date.now(), 0);
  assert.equal(v.goal.count, WRITTEN + U, 'every quiz and real exam today, nothing from the placeholder unit');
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
  for (let i=10;i<WRITTEN;i++) assert.equal(pass(s,i).passed, true);
  const xp = s.xp, c = Math.floor(WRITTEN/100);  // the first course that still has unwritten lessons
  if (WRITTEN >= 800) { assert.match(TQ.act(s,'skipStart',{}).error, /end of the lessons/); return; }
  assert.ok(!TQ.act(s,'skipStart',{}).error);
  assert.equal(TQ.act(s,'skipSubmit',{course:c, answers:legacyAnswers(c)}).passed, true);
  assert.equal(TQ.frontier(s), (c+1)*100); assert.equal(s.xp, xp);
});
test('a skipped course never clears written lessons, even in an old record', () => {
  /* c is the first course that still has unwritten lessons, so skipping it leaves something to skip. */
  const c = Math.floor(WRITTEN/100); if (WRITTEN >= 800) return;
  const s = TQ.migrate({skipped:[c], done:[]});
  assert.equal(TQ.frontier(s), 0, 'Unit 1 must still be passed');
  passUnit1(s);
  assert.equal(TQ.frontier(s), 10, 'Unit 2 is written, so it must be passed too');
  for (let i=10;i<WRITTEN;i++) assert.equal(pass(s,i).passed, true);
  assert.equal(TQ.frontier(s), (c+1)*100, 'the rest of the skipped course stays skipped');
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
test('publishing Unit 5: placeholder completions saved before it keep their place but earn no credit; XP is kept', () => {
  /* Saved under content version 4, when Unit 5 had placeholder lessons that could be moved past. */
  const old = {cv:4, xp:1130, done:[...Array(40).keys(), 40, 41, 42], passed:[43, 44], exams:[0,1,2,3,4]};
  const s = TQ.migrate(old);
  assert.deepEqual(s.done, [...Array(40).keys()], 'Units 1 to 4 keep their credit');
  assert.deepEqual([40,41,42,43,44].filter(i => s.passed.includes(i)), [40,41,42,43,44], 'Unit 5 placeholder lessons are kept as passed');
  assert.ok(!s.exams.includes(4) && s.legacyExams.includes(4), 'a placeholder Unit 5 exam pass no longer counts');
  assert.deepEqual(s.exams, [0,1,2,3], 'real exam passes for Units 1 to 4 are kept');
  assert.equal(s.xp, 1130, 'no XP is taken away');
  assert.equal(TQ.frontier(s), 45, 'the learner keeps their place');
  assert.equal(s.cv, TQ.CV); assert.ok(TQ.CV >= 5);
  assert.ok(TQ.LESSONS[40] && TQ.LESSONS[49] && TQ.EXAMS[4], 'Unit 5 content is published');
  assert.equal(TQ.LESSONS[40].title, 'What an Interest Rate Is'); assert.equal(TQ.LESSONS[49].title, 'Interest Rates and Your Investments');
  assert.equal(pass(s, 40).passed, true); assert.ok(s.done.includes(40));
  const after = TQ.migrate({cv:5, done:[...Array(43).keys()], exams:[0,1,2,3,4]});
  assert.deepEqual(after.done, [...Array(43).keys()]); assert.deepEqual(after.exams, [0,1,2,3,4]);
});
test('publishing Unit 4: placeholder completions saved before it keep their place but earn no credit; XP is kept', () => {
  /* Saved under content version 3, when Unit 4 had placeholder lessons that could be moved past. */
  const old = {cv:3, xp:810, done:[...Array(30).keys(), 30, 31], passed:[32], exams:[0,1,2,3]};
  const s = TQ.migrate(old);
  assert.deepEqual(s.done, [...Array(30).keys()], 'Units 1 to 3 keep their credit');
  assert.deepEqual([30,31,32].filter(i => s.passed.includes(i)), [30,31,32], 'Unit 4 placeholder lessons are kept as passed');
  assert.ok(!s.exams.includes(3) && s.legacyExams.includes(3), 'a placeholder Unit 4 exam pass no longer counts');
  assert.deepEqual(s.exams, [0,1,2], 'real exam passes for Units 1 to 3 are kept');
  assert.equal(s.xp, 810, 'no XP is taken away');
  assert.equal(TQ.frontier(s), 33, 'the learner keeps their place');
  assert.equal(s.cv, TQ.CV); assert.ok(TQ.CV >= 4);
  assert.ok(TQ.LESSONS[30] && TQ.LESSONS[39] && TQ.EXAMS[3], 'Unit 4 content is published');
  assert.equal(pass(s, 30).passed, true); assert.ok(s.done.includes(30));
  const after = TQ.migrate({cv:4, done:[...Array(33).keys()], exams:[0,1,2,3]});
  assert.deepEqual(after.done, [...Array(33).keys()]); assert.deepEqual(after.exams, [0,1,2,3]);
});
test('publishing Unit 3: placeholder completions saved before it keep their place but earn no credit; XP is kept', () => {
  /* Saved under content version 2, when Unit 3 had placeholder lessons that could be moved past. */
  const old = {cv:2, xp:520, done:[...Array(20).keys(), 20, 21, 22], passed:[23], exams:[0,1,2]};
  const s = TQ.migrate(old);
  assert.deepEqual(s.done, [...Array(20).keys()], 'Units 1 and 2 keep their credit');
  assert.deepEqual([20,21,22,23].filter(i => s.passed.includes(i)), [20,21,22,23], 'Unit 3 placeholder lessons are kept as passed');
  assert.ok(!s.exams.includes(2) && s.legacyExams.includes(2), 'a placeholder Unit 3 exam pass no longer counts');
  assert.equal(s.xp, 520, 'no XP is taken away');
  assert.equal(TQ.frontier(s), 24, 'the learner keeps their place');
  assert.equal(s.cv, TQ.CV); assert.ok(TQ.CV >= 3);
  /* The real Unit 3 lessons can be passed for credit and the frontier moves on. */
  assert.ok(TQ.LESSONS[20] && TQ.LESSONS[29] && TQ.EXAMS[2], 'Unit 3 content is published');
  assert.equal(pass(s, 20).passed, true); assert.ok(s.done.includes(20));
  /* A record saved after Unit 3 was published keeps its Unit 3 credit. */
  const after = TQ.migrate({cv:3, done:[...Array(23).keys()], exams:[0,1,2]});
  assert.deepEqual(after.done, [...Array(23).keys()]); assert.deepEqual(after.exams, [0,1,2]);
});

/* Compact units (Unit 6 onward) are published one content version each. For every one: placeholder completions saved
   under the version before it keep their place but earn no credit, its real lessons can be passed for credit, and its
   exam draws 20 questions with one from every lesson. */
test('publishing each compact unit keeps learners’ places, gives no placeholder credit, and serves working lessons and exams', () => {
  const compact = Object.keys(TQ.PUBLISHED_IN).map(Number).filter(u => require('./curriculum/registry').published()[u].tier === 'compact');
  assert.ok(compact.length >= 1);
  for (const u of compact) {
    const v = TQ.PUBLISHED_IN[u], first = u*10, earlier = [...Array(first).keys()];
    const old = {cv:v-1, xp:500, done:[...earlier, first, first+1], passed:[first+2], exams:[...Array(u).keys(), u]};
    const s = TQ.migrate(old);
    assert.deepEqual(s.done, earlier, `Unit ${u+1}: earlier units keep their credit`);
    assert.ok([first, first+1, first+2].every(i => s.passed.includes(i)), `Unit ${u+1}: placeholder lessons are kept as passed`);
    assert.ok(!s.exams.includes(u) && s.legacyExams.includes(u), `Unit ${u+1}: a placeholder exam pass no longer counts`);
    assert.equal(s.xp, 500); assert.equal(TQ.frontier(s), first+3, `Unit ${u+1}: the learner keeps their place`);
    for (let l = 0; l < 10; l++) { const L = TQ.LESSONS[first+l]; assert.ok(L && L.title && L.quiz.length >= 8, `Unit ${u+1} lesson ${l+1} is served`); }
    assert.equal(pass(s, first).passed, true, `Unit ${u+1}: the first lesson's quiz can be passed`); assert.ok(s.done.includes(first));
    assert.equal(TQ.EXAMS[u].length, 20);
    for (let l = 1; l <= 10; l++) assert.ok(TQ.EXAMS[u].some(x => x.l === l), `Unit ${u+1} exam covers lesson ${l}`);
  }
});
