/* Skipping a lesson: confirmed, recorded apart from passed lessons, no XP, no exam credit, and reversible by passing it. */
const test = require('node:test'), assert = require('node:assert');
const TQ = require('./core');
const read = (s, i) => { for (let k=0;k<TQ.lessonSteps(TQ.LESSONS[i]);k++) TQ.act(s,'lessonStep',{i,at:k}); };
const pass = (s, i) => { read(s,i); const r = TQ.act(s,'quizStart',{i}); const answers = r.questions.map(q => ({id:q.id, answer:TQ.LESSONS[i].quiz.find(x=>x.id===q.id).o[0]})); return TQ.act(s,'quizSubmit',{i, answers}); };

test('skipping needs confirmation and only works on the next lesson', () => {
  const s = TQ.fresh();
  assert.match(TQ.act(s,'lessonSkip',{i:0}).error, /Confirm/);
  assert.match(TQ.act(s,'lessonSkip',{i:5, confirm:true}).error, /next lesson/);
  assert.deepEqual(s.lskip, []);
  const r = TQ.act(s,'lessonSkip',{i:0, confirm:true});
  assert.ok(!r.error, r.error); assert.equal(r.next, 1);
  assert.deepEqual(s.lskip, [0]); assert.equal(TQ.frontier(s), 1);
  assert.match(TQ.act(s,'lessonSkip',{i:0, confirm:true}).error, /already skipped/);
});

test('a skipped lesson earns nothing and does not count as passed', () => {
  const s = TQ.fresh(), before = JSON.stringify({xp:s.xp, done:s.done, passed:s.passed, earned:s.earned});
  TQ.act(s,'lessonSkip',{i:0, confirm:true});
  assert.equal(JSON.stringify({xp:s.xp, done:s.done, passed:s.passed, earned:s.earned}), before);
  assert.equal(TQ.unitsDone(s), 0);
  const m = TQ.missions(s, Object.keys(s.days)[0] || new Date().toISOString().slice(0,10));
  assert.equal(m.find(x=>x.id==='learn').progress[0], 0, 'the learn mission does not move');
});

test('a skipped lesson can be revisited and passed later for its normal reward, and it leaves the skipped list', () => {
  const s = TQ.fresh();
  TQ.act(s,'lessonSkip',{i:0, confirm:true});
  const r = pass(s, 0);
  assert.ok(!r.error, r.error); assert.ok(s.done.includes(0)); assert.equal(s.xp, 20);
  assert.deepEqual(s.lskip, []);
  assert.match(TQ.act(s,'lessonSkip',{i:0, confirm:true}).error, /already passed/);
});

test('the unit exam stays closed until skipped lessons are passed', () => {
  const s = TQ.fresh();
  TQ.act(s,'lessonSkip',{i:0, confirm:true});
  for (let i=1;i<10;i++) assert.ok(!pass(s,i).error);
  assert.match(TQ.act(s,'examStart',{u:0}).error, /skipped/);
  pass(s, 0);
  assert.ok(!TQ.act(s,'examStart',{u:0}).error);
});

test('skips survive a save and reload, and older records get an empty skipped list', () => {
  const s = TQ.fresh(); TQ.act(s,'lessonSkip',{i:0, confirm:true});
  const back = TQ.migrate(JSON.parse(JSON.stringify(s)));
  assert.deepEqual(back.lskip, [0]); assert.equal(TQ.frontier(back), 1);
  const old = TQ.migrate({done:[], passed:[]}); assert.deepEqual(old.lskip, []);
  assert.deepEqual(TQ.view(back, Date.now(), 'UTC').lskip, [0]);
});

test('skipping stays within one unit: lessons skipped in an earlier unit must be passed before skipping in the next', () => {
  const s = TQ.fresh();
  for (let i=0;i<10;i++) assert.ok(!TQ.act(s,'lessonSkip',{i, confirm:true}).error);
  assert.equal(TQ.frontier(s), 10);
  assert.equal(TQ.view(s, Date.now(), 'UTC').skipOwed, 0);
  assert.match(TQ.act(s,'lessonSkip',{i:10, confirm:true}).error, /skipped in Unit 1/);
  assert.ok(!pass(s,10).error, 'the first lesson of the next unit can still be passed');
  for (let i=0;i<10;i++) assert.ok(!pass(s,i).error);
  assert.equal(TQ.view(s, Date.now(), 'UTC').skipOwed, null);
  assert.ok(!TQ.act(s,'lessonSkip',{i:11, confirm:true}).error, 'skipping is allowed again once Unit 1 is passed');
});
