/* Tests for the curriculum system: the map, registry, validators, generators, and the attempt rules
   (knowledge checks: two tries; quizzes: one attempt per question; exams: one attempt per sitting). */
const test = require('node:test'), assert = require('node:assert'), fs = require('node:fs'), os = require('node:os'), path = require('node:path');
const TQ = require('./core'), MAP = require('./curriculum/map'), registry = require('./curriculum/registry'), S = require('./curriculum/schema');
/* Lessons must be read screen by screen before their knowledge check opens (see lessonStep in core.js). */
const start = (s, i) => { if (TQ.LESSONS[i]) for (let k=0;k<TQ.lessonSteps(TQ.LESSONS[i]);k++) TQ.act(s,'lessonStep',{i,at:k}); return TQ.act(s,'quizStart',{i}); };
const V = require('./tools/validate'), {compute, FORMULAS} = require('./tools/formulas'), gen = require('./curriculum/gen'), tool = require('./tools/curriculum');
const ACT = require('./curriculum/activities'), {LessonView} = require('./lessons');

const records = registry.all(), built = records.filter(r => r.unit);
const bank = i => TQ.LESSONS[i].quiz, correct = (list, id) => list.find(x => x.id === id).o[0];
const wrongOf = (list, id) => list.find(x => x.id === id).o[1];

/* ---------- the map ---------- */
test('the map has 80 units in 8 phases of 10, numbered 1-80 with unique titles', () => {
  assert.equal(MAP.units.length, 80); assert.equal(MAP.PHASES.length, 8);
  MAP.units.forEach((u, i) => { assert.equal(u.n, i + 1); assert.equal(u.phase, Math.floor(i / 10)); assert.ok(u.title.length > 5); assert.ok(u.teaches.length >= 1); });
  assert.equal(new Set(MAP.units.map(u => u.title)).size, 80);
  assert.equal(MAP.units[0].title, 'Introduction to Investing'); assert.equal(MAP.units[79].title, 'The TradeQuest Investment Capstone');
});
test('prerequisites: every concept a unit assumes is taught in an earlier unit', () => {
  assert.deepEqual(V.validateAll(records).errors.filter(e => /assumes/.test(e)), []);
  const taught = new Set(); for (const u of MAP.units) { u.uses.forEach(c => assert.ok(taught.has(c), `Unit ${u.n} assumes ${c}`)); u.teaches.forEach(c => taught.add(c)); }
});
test('the prerequisite check really catches a concept taught too late or never', () => {
  const bad = records.map(r => ({...r, map: {...r.map}})); bad[1].map.uses = ['never-taught']; bad[2].map.uses = ['taught-later']; bad[5].map.teaches = [...bad[5].map.teaches, 'taught-later'];
  const errs = V.validateAll(bad).errors.filter(e => /assumes/.test(e)); assert.equal(errs.length, 2);
});
test('the app reads unit and phase names from the map', () => {
  const v = TQ.view(TQ.fresh(), Date.now());
  assert.deepEqual(v.courses, MAP.PHASES); assert.equal(v.units.length, 80); assert.equal(v.units[1], 'Financial Literacy and Money Management');
});

/* ---------- registry ---------- */
test('registry: only units marked complete are published; samples and drafts stay out of the app', () => {
  const pub = registry.published();
  for (const r of records) assert.equal(r.status === 'complete', r.unit ? r.unit.unit in pub : false);
  assert.ok(0 in pub); assert.ok(1 in pub, 'Unit 2 is complete and served'); assert.ok(2 in pub, 'Unit 3 is complete and served'); assert.ok(3 in pub, 'Unit 4 is complete and served'); assert.ok(4 in pub, 'Unit 5 is complete and served');
  const n = Object.keys(pub).length, L = n*10;
  assert.deepEqual(Object.keys(pub).map(Number), [...Array(n).keys()], 'units are published in order, with no gaps');
  assert.equal(Object.keys(TQ.LESSONS).length, L); assert.ok((L-1) in TQ.LESSONS); assert.ok(!(L in TQ.LESSONS));
  assert.ok(records.filter(r => r.unit).every(r => r.unit.unit < n ? r.status === 'complete' : !(r.unit.unit in pub)));
});
test('every unit module matches its place in the map', () => {
  for (const r of built) { assert.equal(r.unit.unit, r.map.index); assert.equal(r.unit.title, r.map.title); }
});

/* ---------- validation of real content ---------- */
test('every unit file passes validation with no errors (every published unit)', () => {
  for (const r of built) { const res = V.validateUnit(r); assert.deepEqual(res.errors, [], `Unit ${r.map.n}`); }
  assert.deepEqual(V.validateAll(records).errors, []);
});
test('all published units have exactly 10 lessons; full units 16+ questions per lesson and a 40-question exam, compact units 8+ and 20', () => {
  for (const r of built.filter(x => x.status === 'complete')) {
    const T = r.unit.tier === 'compact' ? S.COMPACT : S.FULL;
    assert.equal(r.unit.lessons.length, 10); assert.equal(r.unit.exam.length, T.EXAM_SIZE);
    r.unit.lessons.forEach(l => assert.ok(l.quiz.length >= T.QUIZ_MIN));
  }
  assert.ok(built.filter(x => x.status === 'complete' && x.unit.tier !== 'compact').length >= 5, 'Units 1-5 stay at the full standard');
});
test('validator: a compact unit is held to the compact minimums, and a bad tier value is rejected', () => {
  const c = built.find(r => r.unit.tier === 'compact'); assert.ok(c, 'at least one compact unit exists');
  assert.equal(V.validateUnit(c).errors.length, 0);
  const u = clone(c.unit); u.lessons[0].quiz = u.lessons[0].quiz.slice(0, 7); u.exam = u.exam.slice(0, 19);
  const errs = V.validateUnit({map: c.map, unit: u, status: "complete"}).errors.join('\n'); assert.match(errs, /needs 8/); assert.match(errs, /needs 20/);
  const bad = clone(c.unit); bad.tier = 'tiny'; assert.match(V.validateUnit({map: c.map, unit: bad, status: "complete"}).errors.join('\n'), /tier must be/);
});
test('validator: plain-language limits are errors for every unit, Units 1-80', () => {
  const long = u => { u.lessons[0].quiz[0].q = 'Which of these is true? ' + 'x'.repeat(120); u.lessons[0].quiz[1].o[1] = 'y'.repeat(70); return u; };
  for (const n of [0, 4, 23]) {
    const c = built.find(r => r.unit.unit === n); assert.ok(c, `unit index ${n}`);
    const hard = V.validateUnit({map: c.map, unit: long(clone(c.unit)), status: 'complete'}).errors.join('\n');
    assert.match(hard, /plain language: question is \d+ characters \(limit 110\)/); assert.match(hard, /plain language: an option is 70 characters/);
  }
});
test('calculation answer keys are recomputed from formulas for every question that declares calc', () => {
  let n = 0;
  for (const r of built) for (const x of [...r.unit.lessons.flatMap(l => l.quiz), ...r.unit.exam]) if (x.calc) { n++; assert.equal(compute(x.calc), x.o[0], x.q); }
  assert.ok(n >= 5, 'at least Unit 2’s generated questions');
});
test('Unit 1 calculation questions without a formula tag are counted so they can be migrated', () => {
  const res = V.validateUnit(records[0]); assert.ok(res.stats.uncheckedCalc > 0);
});
test('completeness report is generated and matches the validator', () => {
  const r = tool.report(); const md = fs.readFileSync(path.join(__dirname, 'reports/completeness.md'), 'utf8');
  assert.equal(r.errors.length, 0); assert.match(md, new RegExp(`Lessons complete: ${Object.keys(TQ.LESSONS).length} of 800`)); assert.match(md, /\| 3 \| Budgeting, Saving, and Emergency Funds \| complete \| 10\/10/); assert.match(md, /\| 2 \| Financial Literacy and Money Management \| complete \| 10\/10/);
});

/* ---------- the validator must catch bad content ---------- */
const clone = x => JSON.parse(JSON.stringify(x));
const mk = unit => ({map: MAP.units[0], unit, status: 'complete'});
test('validator rejects: wrong lesson count, short quiz bank, short exam, missing exam lesson', () => {
  const u = clone(records[0].unit); u.lessons.pop(); u.lessons[0].quiz.pop(); u.exam.pop(); u.exam.forEach(x => { if (x.l === 3) x.l = 4; });
  const errs = V.validateUnit(mk(u)).errors.join('\n');
  assert.match(errs, /has 9 lessons/); assert.match(errs, /quiz bank has 15/); assert.match(errs, /exam bank has 39/); assert.match(errs, /no question from lesson 3/);
});
test('validator rejects: duplicate options, wrong answer key, bad explanation, bad level, unfinished stem', () => {
  const u = clone(records[0].unit), q = u.lessons[0].quiz;
  q[0].o[1] = q[0].o[0]; q[1].why = 'short'; q[2].level = 'Z'; q[3].q = 'Which of these is the right answer, trailing off…';
  q[4] = gen.cashFlow('F', 3000, [1000, 500]); q[4].o[0] = '$9';
  const errs = V.validateUnit(mk(u)).errors.join('\n');
  assert.match(errs, /duplicate options/); assert.match(errs, /explanation shorter/); assert.match(errs, /level must be/); assert.match(errs, /ellipsis/); assert.match(errs, /does not match recomputed/);
});
test('validator rejects: unregistered activity, check without wrong-answer reasons, missing sources, thin lesson', () => {
  const u = clone(records[0].unit);
  u.lessons[0].sections[0].blocks.push({tool: 'nonexistent'});
  const chk = u.lessons[1].sections.flatMap(s => s.blocks).find(b => b.check); delete chk.check.wrong;
  u.lessons[2].sources = [u.lessons[2].sources[0]]; u.lessons[3].sections = u.lessons[3].sections.slice(0, 3).map(s => ({...s, blocks: s.blocks.slice(0, 1)}));
  const errs = V.validateUnit(mk(u)).errors.join('\n');
  assert.match(errs, /not registered/); assert.match(errs, /wrong\[\]/); assert.match(errs, /at least 2 source/); assert.match(errs, /words of teaching content/);
});
test('validator rejects throwaway wrong options such as "It is random"', () => {
  for (const bad of ['It is random', 'Prices are random', 'At random', 'Randomly', 'Random weighting']) {
    const u = clone(records[0].unit); const x = u.lessons[0].quiz.find(y => !y.calc); x.o = [x.o[0], x.o[1], x.o[2], bad];
    assert.match(V.validateUnit(mk(u)).errors.join('\n'), /throwaway wrong option/, bad);
  }
  const u = clone(records[0].unit); const x = u.lessons[0].quiz.find(y => !y.calc); x.o = [x.o[0], x.o[1], x.o[2], 'A random walk theory'];
  assert.doesNotMatch(V.validateUnit(mk(u)).errors.join('\n'), /throwaway wrong option/, 'a real concept that mentions random is allowed');
});
test('validator flags an answer-length giveaway', () => {
  const u = clone(records[0].unit);
  for (const l of u.lessons) for (const x of l.quiz) if (x.o.every(o => o.length > 28)) x.o = [x.o[0] + ' and also a long extra clause that makes it stand out', ...x.o.slice(1).map(o => o.slice(0, 29))];
  assert.match(V.validateUnit(mk(u)).errors.join('\n'), /longest option/);
});
test('duplicate and near-duplicate questions across units are detected', () => {
  const a = records[0], b = {map: MAP.units[1], status: 'complete', unit: clone(records[1].unit)};
  b.unit.lessons[0].quiz[0] = clone(a.unit.lessons[0].quiz[0]);
  assert.match(V.validateAll([a, b]).errors.join('\n'), /duplicate question/);
  const c = {map: MAP.units[1], status: 'complete', unit: clone(records[1].unit)}; const x = clone(a.unit.lessons[0].quiz[0]); x.q = x.q.replace(/\?$/, '') + ' exactly?'; c.unit.lessons[0].quiz[0] = x;
  assert.match(V.validateAll([a, c]).errors.join('\n'), /near-duplicate/);
});
test('repeated lesson content across lessons is detected', () => {
  const a = records[0], b = {map: MAP.units[1], status: 'complete', unit: clone(records[1].unit)};
  b.unit.lessons[0].sections = clone(a.unit.lessons[0].sections);
  assert.match(V.validateAll([a, b]).errors.join('\n'), /repeated lesson content/);
  assert.equal(V.validateAll(records).errors.filter(e => /repeated lesson content/.test(e)).length, 0);
});
test('difficulty classifier gives a level and Unit 1 labels mostly agree with it', () => {
  const st = V.validateUnit(records[0]).stats; assert.ok(['F', 'A', 'N'].includes(V.suggestLevel({q: 'What is a bond?', type: 'concept'})));
  assert.equal(V.suggestLevel({q: 'What is a bond?', type: 'concept'}), 'F'); assert.equal(V.suggestLevel({type: 'calc', q: 'Why would a scenario with a long stem ' + 'x'.repeat(150) + ' which statement'}), 'N');
  assert.ok(st.suggestedTotal > 100);
});

/* ---------- generators and scaffold ---------- */
test('question generators: correct answer matches the formula and the options are distinct, over many inputs', () => {
  let n = 0;
  for (let k = 0; k < 150; k++) {
    const qs = [gen.growth('A', 1000 + 500 * (k % 9), 0.03 + 0.01 * (k % 7), 5 + (k % 20)), gen.pe('F', 20 + (k % 90), 2 + (k % 6)), gen.real('A', 4 + (k % 8), 1 + (k % 4) * 0.5),
      gen.feeCost('F', 5000 * (1 + k % 10), 0.1 * (1 + k % 9)), gen.cashFlow('F', 3000 + 25 * k, [1200, 400 + k, 300]), gen.savingsRate('A', 4000 + 10 * k, 3000 + 5 * k), gen.netWorth('F', 20000 + 100 * k, 9000)];
    for (const x of qs) { n++; assert.equal(new Set(x.o).size, 4); assert.equal(compute(x.calc), x.o[0]); assert.ok(x.why.includes(x.o[0])); }
  }
  assert.equal(n, 1050);
});
test('formulas match hand calculations', () => {
  assert.equal(compute({fn: 'fv', args: [1000, 0.1, 2], fmt: 'usd'}), '$1,210'); assert.equal(compute({fn: 'pe', args: [60, 4], fmt: 'num1'}), '15.0');
  assert.equal(compute({fn: 'realReturn', args: [5, 3], fmt: 'pct2'}), '1.94%'); assert.equal(compute({fn: 'cashFlow', args: [3200, 2840], fmt: 'usd'}), '$360');
  assert.equal(compute({fn: 'netWorth', args: [11700, 6250], fmt: 'usd'}), '$5,450'); assert.throws(() => compute({fn: 'nope', args: [], fmt: 'usd'}));
  /* Unit 5 formulas, checked against hand calculations. */
  assert.equal(compute({fn: 'apy', args: [5, 12], fmt: 'pct2'}), '5.12%'); assert.equal(compute({fn: 'apy', args: [4, 1], fmt: 'pct2'}), '4.00%');
  assert.equal(compute({fn: 'compoundInt', args: [1000, 6, 12, 1], fmt: 'usd2'}), '$61.68'); assert.equal(compute({fn: 'simpleInt', args: [2000, 5, 3], fmt: 'usd'}), '$300');
  assert.equal(compute({fn: 'dailyRate', args: [21.9, 365], fmt: 'pct3'}), '0.060%'); assert.equal(compute({fn: 'cycleInterest', args: [1000, 24.09, 30], fmt: 'usd2'}), '$19.80');
  assert.equal(compute({fn: 'feeApr', args: [15, 100, 14], fmt: 'pct1'}), '391.1%'); assert.equal(compute({fn: 'capped', args: [4.5, 2.75, 7], fmt: 'pct2'}), '7.00%');
  assert.equal(compute({fn: 'pv', args: [1000, 5, 2], fmt: 'usd2'}), '$907.03'); assert.equal(compute({fn: 'bondPrice', args: [1000, 5, 5, 10], fmt: 'usd2'}), '$1,000.00');
  assert.equal(compute({fn: 'bondPrice', args: [1000, 3, 4, 2], fmt: 'usd2'}), '$981.14'); assert.equal(compute({fn: 'rule72', args: [6], fmt: 'num1'}), '12.0');
});
test('scaffold creates a draft that the validator flags as incomplete and the app does not serve', () => {
  /* Uses the first unit that is not yet published, so the test keeps working as units are published in order.
     Once all 80 are published it scaffolds Unit 80 into a temporary folder, which must not touch the published unit. */
  const all = Object.keys(registry.published()).length, n = Math.min(all + 1, 80), k = n - 1;
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'tq-')); const f = tool.scaffold(n, dir);
  const u = require(f); assert.equal(u.status, 'draft'); assert.equal(u.unit, k); assert.equal(u.lessons.length, 10); assert.equal(u.title, MAP.units[k].title);
  const res = V.validateUnit({map: MAP.units[k], unit: u, status: 'draft'}); assert.ok(res.errors.length > 10);
  assert.throws(() => tool.scaffold(n, dir), /already exists/); assert.throws(() => tool.scaffold(81, dir));
  if (all < 80) assert.ok(!(k in registry.published()));
  else assert.equal(registry.published()[k].status, 'complete', 'a scaffolded draft never replaces a published unit');
});
test('every registered activity has an implementation, and every tool used in lessons is registered', () => {
  const html = LessonView.render; assert.ok(html);
  const src = fs.readFileSync(path.join(__dirname, 'lessons.js'), 'utf8');
  for (const id of Object.keys(ACT)) assert.match(src, new RegExp(`\\b${id}\\s*:\\s*\\{`), id);
  for (const r of built) for (const l of r.unit.lessons) for (const s of l.sections) for (const b of s.blocks) if (b.tool) assert.ok(ACT[b.tool], b.tool);
});

/* ---------- attempt rules ---------- */
test('knowledge checks: exactly two attempts, then the answer is revealed', () => {
  const step = LessonView.checkStep; assert.equal(LessonView.MAX_CHECK_TRIES, 2);
  assert.deepEqual(step(0, true), {tries: 1, done: true, outcome: 'correct'});
  assert.deepEqual(step(0, false), {tries: 1, done: false, outcome: 'retry'});
  assert.deepEqual(step(1, true), {tries: 2, done: true, outcome: 'correct'});
  assert.deepEqual(step(1, false), {tries: 2, done: true, outcome: 'reveal'});
  let t = 0, out = []; for (const ok of [false, false]) { const r = step(t, ok); out.push(r.outcome); t = r.tries; } assert.deepEqual(out, ['retry', 'reveal']);
});
test('knowledge checks render with a label, a reason for each wrong option, and a state for the two-try flow', () => {
  LessonView.setView({companies: TQ.COMPANIES, quotes: []});
  const html = LessonView.render(records[0].unit.lessons[0]);
  assert.match(html, /QUICK CHECK/); assert.match(html, /data-tries="0"/); assert.match(html, /data-reason="[^"]{20,}"/); assert.ok(!/QUIZ|UNIT EXAM/.test(html), 'lessons must not use the quiz or exam labels');
  const checks = html.match(/data-check /g) || []; assert.ok(checks.length >= 1);
});
test('formal quiz: one attempt per question, answer revealed at once, no retry or change', () => {
  const s = TQ.fresh(), r = start(s, 0), list = bank(0), q0 = r.questions[0];
  const first = TQ.act(s, 'quizAnswer', {i: 0, id: q0.id, answer: wrongOf(list, q0.id)});
  assert.equal(first.ok, false); assert.equal(first.correct, correct(list, q0.id)); assert.ok(first.why.length > 40); assert.equal(first.answered, 1);
  const retry = TQ.act(s, 'quizAnswer', {i: 0, id: q0.id, answer: correct(list, q0.id)});
  assert.ok(retry.error, 'cannot answer the same question twice');
  const merged = TQ.act(s, 'quizSubmit', {i: 0, answers: r.questions.map(q => ({id: q.id, answer: correct(list, q.id)}))});
  assert.equal(merged.review[0].chosen, wrongOf(list, q0.id), 'bulk submit cannot overwrite a recorded answer'); assert.equal(merged.review[0].ok, false);
  assert.equal(merged.score, 4);
});
test('formal quiz: answering all questions one by one finishes it, records the result, and cannot be replayed', () => {
  const s = TQ.fresh(), r = start(s, 0), list = bank(0); let last;
  r.questions.forEach((q, k) => { last = TQ.act(s, 'quizAnswer', {i: 0, id: q.id, answer: k < 4 ? correct(list, q.id) : wrongOf(list, q.id)}); assert.equal(last.answered, k + 1); assert.equal(!!last.final, k === 4); });
  assert.equal(last.final.score, 4); assert.equal(last.final.passed, true); assert.deepEqual(s.done, [0]); assert.equal(s.xp, 20); assert.deepEqual(s.quiz[0], {best: 4, of: 5, attempts: 1});
  assert.ok(TQ.act(s, 'quizAnswer', {i: 0, id: r.questions[0].id, answer: correct(list, r.questions[0].id)}).error, 'finished quiz cannot be replayed');
  assert.equal(s.xp, 20);
});
test('formal quiz: a question that is not part of the quiz, or an invalid answer, is refused', () => {
  const s = TQ.fresh(), r = start(s, 0);
  assert.ok(TQ.act(s, 'quizAnswer', {i: 0, id: '9.99', answer: 'x'}).error); assert.ok(TQ.act(s, 'quizAnswer', {i: 0, id: r.questions[0].id, answer: 5}).error);
  assert.ok(TQ.act(TQ.fresh(), 'quizAnswer', {i: 0, id: '0.1', answer: 'x'}).error, 'no quiz started');
});
test('formal quiz progress survives saving between questions (as the server stores it)', () => {
  let s = TQ.fresh(); const r = start(s, 0), list = bank(0);
  TQ.act(s, 'quizAnswer', {i: 0, id: r.questions[0].id, answer: wrongOf(list, r.questions[0].id)});
  s = TQ.migrate(JSON.parse(JSON.stringify(s)));
  assert.ok(TQ.act(s, 'quizAnswer', {i: 0, id: r.questions[0].id, answer: correct(list, r.questions[0].id)}).error, 'still one attempt after a reload');
  const next = TQ.act(s, 'quizAnswer', {i: 0, id: r.questions[1].id, answer: correct(list, r.questions[1].id)}); assert.equal(next.answered, 2);
});
test('a failed quiz is recorded, awards nothing, and a new quiz is a fresh set', () => {
  const s = TQ.fresh(); let r = start(s, 0), list = bank(0), fin;
  for (const q of r.questions) fin = TQ.act(s, 'quizAnswer', {i: 0, id: q.id, answer: wrongOf(list, q.id)}).final;
  assert.equal(fin.passed, false); assert.equal(s.xp, 0); assert.deepEqual(s.done, []); assert.deepEqual(s.quiz[0], {best: 0, of: 5, attempts: 1});
  r = start(s, 0); assert.equal(r.questions.length, 5);
});
function toExam(s) { for (let i = 0; i < 10; i++) { const r = start(s, i); const out = TQ.act(s, 'quizSubmit', {i, answers: r.questions.map(q => ({id: q.id, answer: correct(bank(i), q.id)}))}); assert.equal(out.passed, true); } }
const exam = () => TQ.EXAMS[0];
test('unit exam: one attempt per sitting; answers and explanations only after submitting, and only for missed questions', () => {
  const s = TQ.fresh(); toExam(s); const r = TQ.act(s, 'examStart', {u: 0});
  assert.equal(r.questions.length, 20); for (const q of r.questions) { assert.ok(!('correct' in q) && !('why' in q), 'no answers during the exam'); assert.equal(q.options.length, 4); }
  const answers = r.questions.map((q, k) => ({id: q.id, answer: k < 16 ? correct(exam(), q.id) : wrongOf(exam(), q.id)}));
  const res = TQ.act(s, 'examSubmit', {u: 0, answers});
  assert.equal(res.score, 16); assert.equal(res.passed, true);
  for (const x of res.review) { if (x.ok) assert.ok(!('why' in x) && !('correct' in x), 'correct answers carry no explanation'); else { assert.ok(x.why.length > 40); assert.equal(x.correct, correct(exam(), x.id)); } }
  assert.equal(res.review.filter(x => !x.ok).length, 4);
  assert.ok(TQ.act(s, 'examSubmit', {u: 0, answers}).error, 'a sitting cannot be submitted twice');
  assert.equal(s.xp, 10 * 20 + 50);
});
test('unit exam: failing, then a new sitting gives a fresh set; the failed sitting cannot be resubmitted', () => {
  const s = TQ.fresh(); toExam(s); const r1 = TQ.act(s, 'examStart', {u: 0});
  const bad = r1.questions.map(q => ({id: q.id, answer: wrongOf(exam(), q.id)})), res = TQ.act(s, 'examSubmit', {u: 0, answers: bad});
  assert.equal(res.passed, false); assert.equal(res.score, 0); assert.ok(res.review.every(x => x.why));
  assert.ok(TQ.act(s, 'examSubmit', {u: 0, answers: r1.questions.map(q => ({id: q.id, answer: correct(exam(), q.id)}))}).error, 'no second try on the same sitting');
  assert.equal(s.exams.length, 0);
  const r2 = TQ.act(s, 'examStart', {u: 0}); assert.equal(r2.questions.length, 20);
  const res2 = TQ.act(s, 'examSubmit', {u: 0, answers: r2.questions.map(q => ({id: q.id, answer: correct(exam(), q.id)}))});
  assert.equal(res2.passed, true); assert.deepEqual(s.exams, [0]);
});
test('unit exam: starting a new sitting replaces an unfinished one, so the old sitting cannot be graded', () => {
  const s = TQ.fresh(); toExam(s); const r1 = TQ.act(s, 'examStart', {u: 0}), r2 = TQ.act(s, 'examStart', {u: 0});
  const ids2 = new Set(r2.questions.map(q => q.id)), onlyOld = r1.questions.find(q => !ids2.has(q.id));
  if (onlyOld) assert.ok(TQ.act(s, 'examSubmit', {u: 0, answers: [{id: onlyOld.id, answer: correct(exam(), onlyOld.id)}]}).error);
});
test('quiz and exam rules are published to the interface', () => {
  const v = TQ.view(TQ.fresh(), Date.now()); assert.equal(v.quizRule.attemptsPerQuestion, 1); assert.equal(v.examRule.attemptsPerSitting, 1);
});
test('validation stays fast at full scale (800 lessons, 12,800+ questions)', () => {
  const rnd = () => Math.random().toString(36).slice(2, 8), words = n => Array.from({length: n}, rnd).join(' ');
  const recs = MAP.units.map(m => ({map: m, status: 'complete', unit: {unit: m.index, title: m.title, sources: {}, lessons: Array.from({length: 10}, () => ({sections: [{h: 'x', blocks: [{p: words(600)}]}], quiz: Array.from({length: 16}, () => ({q: words(18), o: ['a', 'b', 'c', 'd'], why: 'x'}))})), exam: Array.from({length: 40}, () => ({q: words(18), o: ['a', 'b', 'c', 'd'], why: 'x'}))}}));
  const t = Date.now(), r = V.validateAll(recs); assert.equal(r.errors.length, 0); assert.ok(Date.now() - t < 30000, 'took ' + (Date.now() - t) + ' ms');
});

test('every published lesson renders as screens: overview, its sections, practice, recap, then the knowledge check', () => {
  LessonView.setView({companies: TQ.COMPANIES, quotes: []});
  for (const [i, l] of Object.entries(TQ.LESSONS)) {
    const html = LessonView.render({...l, quizBank: l.quiz.length}, {quizRule: {size: 5, pass: 4}}), n = TQ.lessonSteps(l);
    assert.equal((html.match(/<section class="lstep/g) || []).length, n, 'lesson ' + i);
    assert.equal(LessonView.stepTitles(l).length, n); assert.equal(LessonView.stepTitles(l).at(-1), 'Knowledge check');
    assert.match(html, /data-act="match" data-req/, 'every lesson has a matching activity');
    assert.equal((html.match(/ hidden>/g) || []).length >= n - 1, true, 'only one screen shows at a time');
    assert.match(html, /data-a="quiz"/); assert.ok(!/QUIZ|UNIT EXAM/.test(html));
    for (const s of l.sections) assert.ok(html.includes(s.h.replace(/&/g, '&amp;')), 'section heading kept: ' + s.h);
  }
});
test('generated practice: ordered steps only for chained worked examples; work-it-out answers come from the example', () => {
  const chainedCalc = {title: 't', given: [], steps: ['A: 10 − 4 = 6.', 'B: 6 × 2 = 12.', 'C: 12 ÷ 3 = 4.']};
  assert.equal(LessonView.chained(chainedCalc), true);
  assert.equal(LessonView.chained({...chainedCalc, steps: ['A: 10 − 4 = 6.', 'B: 7 × 2 = 14.', 'C: 6 + 14 = 20.']}), false, 'independent steps could be done in either order');
  const w = LessonView.workable({title: 't', given: [], steps: ['Change: 5,280 − 4,800 = 480 points.', 'Percent: 480 ÷ 4,800 = 10%.']});
  assert.equal(w.k, 1); assert.equal(w.m[4], '10'); assert.equal(w.m[5].trim(), '%');
  assert.equal(LessonView.workable({title: 't', given: [], steps: ['No arithmetic here.']}), null);
});

test('Unit 70 cites IRS.gov pages with a last-checked date and labels tax years', () => {
  const u = require('./curriculum/unit70.js');
  const irs = Object.values(u.sources).filter(s => s[2].startsWith('https://www.irs.gov/'));
  assert.ok(irs.length >= 15, 'at least 15 IRS pages');
  for (const s of irs) assert.match(s[3] || '', /^\d{4}-\d{2}-\d{2}$/, s[1] + ' has a last-checked date');
  const text = JSON.stringify(u.lessons);
  for (const fact of ['tax year 2026', 'tax year 2025', '30 days before or after', '$3,000', '$16,100', '0%, 15% or 20%']) assert.ok(text.includes(fact), fact);
  assert.ok(!/not covered here|short window around the sale/.test(text), 'old placeholder wording removed');
  const html = LessonView.render(u.lessons[2], {step: [6, 6]});
  assert.match(html, /last checked Dec 12, 2026/);
  assert.match(html, /href="https:\/\/www\.irs\.gov\/taxtopics\/tc409"/);
});
