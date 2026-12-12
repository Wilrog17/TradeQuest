/* Curriculum progress on Learn: every number comes from the curriculum data, and the categories never overlap. */
const test = require('node:test'), assert = require('node:assert'), fs = require('node:fs');
const TQ = require('./core'), MAP = require('./curriculum/map');
const read = (s, i, upTo) => { for (let k=0;k<(upTo ?? TQ.lessonSteps(TQ.LESSONS[i]));k++) TQ.act(s,'lessonStep',{i,at:k}); };
const pass = (s, i) => { read(s,i); const r = TQ.act(s,'quizStart',{i}); return TQ.act(s,'quizSubmit',{i, answers:r.questions.map(q=>({id:q.id, answer:TQ.LESSONS[i].quiz.find(x=>x.id===q.id).o[0]}))}); };

test('totals come from the curriculum: 80 units, 10 lessons each, grouped into stages', () => {
  const c = TQ.curriculum(TQ.fresh()), published = Object.keys(TQ.LESSONS).length;
  assert.equal(c.units, MAP.UNITS ? MAP.UNITS.length : 80); assert.equal(c.lessonsPerUnit, 10); assert.equal(c.total, c.units*10);
  assert.equal(c.published, published); assert.equal(c.notAvailable, c.total - published);
  assert.equal(c.stages.length, TQ.view(TQ.fresh(), Date.now(), 'UTC').courses.length);
  assert.equal(c.stages.reduce((a,s)=>a+s.total,0), c.total);
  assert.equal(c.stages.reduce((a,s)=>a+s.published,0), c.published);
  assert.ok(c.stages.every(s => s.status === (s.published ? 'notStarted' : 'upcoming')));
});

test('passed, in progress and skipped are counted separately and per stage', () => {
  const s = TQ.fresh();
  pass(s, 0); pass(s, 1);
  TQ.act(s,'lessonSkip',{i:2, confirm:true});
  read(s, 3, 2);
  const c = TQ.curriculum(s);
  assert.deepEqual({p:c.passed, ip:c.inProgress, sk:c.skipped}, {p:2, ip:1, sk:1});
  assert.deepEqual(c.started, [3]);
  assert.equal(c.stages[0].passed, 2); assert.equal(c.stages[0].status, 'inProgress'); assert.equal(c.stages[1].passed, 0);
  assert.equal(c.unitsComplete, 0);
  pass(s, 2); const d = TQ.curriculum(s);
  assert.deepEqual({p:d.passed, sk:d.skipped}, {p:3, sk:0}, 'passing a skipped lesson moves it to passed');
});

test('the old hardcoded "Units 1, 2, 3 … are available now" placeholder is gone from Learn', () => {
  const app = fs.readFileSync(__dirname + '/app.js', 'utf8');
  assert.ok(!/More units are being written and will appear here/.test(app));
  assert.ok(!/are available now\.`\}/.test(app));
  assert.match(app, /V\.curriculum/);
});
