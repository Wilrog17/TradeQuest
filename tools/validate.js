/* Curriculum validation. Pure functions: give them unit modules, get back errors (must fix), warnings (should look at) and stats.
   Used by tools/curriculum.js (command line, reports) and by test.js. */
const S = require('../curriculum/schema');
const ACTIVITIES = require('../curriculum/activities');
const {compute} = require('./formulas');

const words = s => (String(s).toLowerCase().match(/[a-z0-9$%.,−+\-]+/g) || []);
const norm = s => words(s).join(' ');
const textOf = v => typeof v === 'string' ? v : Array.isArray(v) ? v.map(textOf).join(' ') : v && typeof v === 'object' ? Object.values(v).map(textOf).join(' ') : '';
function shingles(text, k = 4) { const w = words(text), out = new Set(); for (let i = 0; i + k <= w.length; i++) out.add(w.slice(i, i + k).join(' ')); return out; }
function jaccard(a, b) { if (!a.size || !b.size) return 0; let n = 0; for (const x of a) if (b.has(x)) n++; return n / (a.size + b.size - n); }
const lessonText = l => textOf(l.sections);

/* A rough, explainable guess at a question's difficulty, to catch banks whose labels do not match their content. */
function suggestLevel(x) {
  let score = 0;
  if (x.type === 'calc') score++;
  if (x.type === 'scenario' || x.type === 'reasoning' || x.type === 'data') score++;
  if (x.q.length > 150) score++;
  if (/\b(why|best evaluation|most likely|which statement)\b/i.test(x.q)) score++;
  return score <= 0 ? 'F' : score === 1 ? 'A' : 'N';
}

function checkQuestion(x, where, out, opts = {}) {
  const e = m => out.errors.push(`${where}: ${m}`), w = m => out.warnings.push(`${where}: ${m}`);
  if (!x || typeof x.q !== 'string' || x.q.length < 15) return e('missing or very short question text');
  if (/…\s*$|\.\.\.\s*$/.test(x.q)) e('question ends with an ellipsis (unfinished stem)');
  if (!S.LEVELS.includes(x.level)) e('level must be F, A or N');
  if (!S.TYPES.includes(x.type)) e('type must be one of ' + S.TYPES.join(', '));
  if (!Array.isArray(x.o) || x.o.length !== 4 || x.o.some(o => typeof o !== 'string' || !o.trim())) return e('needs exactly four non-empty options (correct answer first)');
  if (new Set(x.o.map(norm)).size !== 4) e('duplicate options');
  /* Throwaway wrong options ("It is random", "At random") give the answer away; audit M8 replaced 183 of them and padded ones. */
  if (x.o.slice(1).some(o => /^(at random|randomly|random( \w+)?|(it|they|\w+( \w+)?) (is|are) random)$/i.test(String(o).trim()))) e('throwaway wrong option (for example “It is random”): write a believable mistake instead');
  if (typeof x.why !== 'string' || x.why.length < S.MIN_EXPLANATION) e(`explanation shorter than ${S.MIN_EXPLANATION} characters`);
  if (opts.exam && !(Number.isInteger(x.l) && x.l >= 0 && x.l <= 10)) e('exam question needs l (lesson 1-10, or 0 for integrative)');
  if (x.calc) { try { if (compute(x.calc) !== x.o[0]) e(`answer key ${x.o[0]} does not match recomputed ${compute(x.calc)}`); } catch (err) { e('calc check failed: ' + err.message); } }
  else if (x.type === 'calc') out.stats.uncheckedCalc++;
  /* share(amount, pct) returns money and pctOf(part, total) returns a percent; a percent format on share, or a money
     format on pctOf, means the two were swapped (this happened in Units 42–47 before it was caught). */
  if (x.calc && x.calc.fn === 'share' && /^pct/.test(x.calc.fmt)) e('share() returns an amount, not a percent: use pctOf(part, total)');
  if (x.calc && x.calc.fn === 'pctOf' && /^usd/.test(x.calc.fmt)) e('pctOf() returns a percent, not an amount: use share(amount, pct)');
  plainCheck(x, opts.plain, m => e(m));
}
/* Plain-language limits. In strict mode an over-long part is an error; otherwise it is counted for review. */
function plainCheck(x, plain, e) {
  const P = S.PLAIN, over = [];
  if (x.q.length > P.Q_MAX) over.push(`question is ${x.q.length} characters (limit ${P.Q_MAX})`);
  const longOpt = Math.max(...x.o.map(o => String(o).length)); if (longOpt > P.OPT_MAX) over.push(`an option is ${longOpt} characters (limit ${P.OPT_MAX})`);
  if (typeof x.why === 'string' && x.why.length > P.WHY_MAX) over.push(`explanation is ${x.why.length} characters (limit ${P.WHY_MAX})`);
  if (Array.isArray(x.wrong)) { const r = Math.max(...x.wrong.map(w => String(w).length)); if (r > P.REASON_MAX) over.push(`a wrong-option reason is ${r} characters (limit ${P.REASON_MAX})`); }
  if (!over.length || !plain) return;
  if (plain.strict) over.forEach(m => e('plain language: ' + m)); else plain.count++;
}

function validateUnit(rec, ctx = {}) {
  const out = {errors: [], warnings: [], stats: {}};
  const {map, unit: u, status} = rec, tag = `Unit ${map.n} (${map.title})`;
  const e = m => out.errors.push(`${tag}: ${m}`), w = m => out.warnings.push(`${tag}: ${m}`);
  const st = out.stats = {lessons: 0, quizQuestions: 0, examQuestions: 0, uncheckedCalc: 0, checks: 0, tools: 0, levels: {F: 0, A: 0, N: 0}, types: {}, suggestedMatch: 0, suggestedTotal: 0};
  if (!u) { out.stats.status = 'planned'; return out; }
  st.status = status;
  if (!S.STATUSES.includes(status)) e('status must be one of ' + S.STATUSES.join(', '));
  if (u.unit !== map.index) e(`module says unit ${u.unit} but the map says ${map.index}`);
  if (u.title !== map.title) e(`title "${u.title}" does not match the map title "${map.title}"`);
  const srcs = u.sources || {}, srcVals = Object.values(srcs);
  for (const s of srcVals) { if (!Array.isArray(s) || ![3, 4].includes(s.length) || !/^https:\/\//.test(s[2]) || (s.length === 4 && !/^\d{4}-\d{2}-\d{2}$/.test(s[3]))) e('every source is [publisher, title, https URL] or [publisher, title, https URL, YYYY-MM-DD last checked]'); }
  const T = u.tier === 'compact' ? S.COMPACT : S.FULL; st.tier = u.tier || 'full';
  const plain = {strict: u.unit >= S.PLAIN.FROM_UNIT || u.plain === true, count: 0};
  if (u.tier !== undefined && u.tier !== 'compact') e('tier must be "compact" or left out');
  const lessons = u.lessons || [];
  st.lessons = lessons.length;
  if (status === 'complete' && lessons.length !== S.LESSONS_PER_UNIT) e(`has ${lessons.length} lessons, needs exactly ${S.LESSONS_PER_UNIT}`);
  const quizTexts = new Set();
  lessons.forEach((l, i) => {
    const t = `lesson ${i + 1}`, le = m => e(`${t}: ${m}`);
    if (!l.title || !l.objectives || l.objectives.length < 3) le('needs a title and at least 3 objectives');
    if (!['Foundational', 'Applied', 'Analytical'].includes(l.level)) le('level must be Foundational, Applied or Analytical');
    if (!(l.intro && l.intro.length > 150)) le('introduction is too short');
    if (!(l.sections && l.sections.length >= T.MIN_SECTIONS)) le(`needs at least ${T.MIN_SECTIONS} sections`);
    if (!(l.terms && l.terms.length >= T.MIN_TERMS)) le(`needs at least ${T.MIN_TERMS} vocabulary terms`);
    if (!(l.recap && l.recap.length >= 3)) le('needs a recap of at least 3 points');
    if (!(l.sources && l.sources.length >= T.MIN_SOURCES && l.sources.every(s => srcVals.includes(s)))) le(`needs at least ${T.MIN_SOURCES} source(s), all listed in the unit’s source map`);
    const blocks = (l.sections || []).flatMap(s => s.blocks || []);
    for (const b of blocks) {
      const kind = S.BLOCKS.find(k => k in b); if (!kind) le('unknown block ' + JSON.stringify(b).slice(0, 50));
      if (b.tool) { st.tools++; if (!ACTIVITIES[b.tool]) le(`activity "${b.tool}" is not registered in curriculum/activities.js`); }
      if (b.check) {
        st.checks++; const c = b.check;
        checkQuestion({level: 'A', type: 'concept', ...c}, `${tag} ${t} knowledge check`, out, {plain});
        if (!Array.isArray(c.wrong) || c.wrong.length !== 3 || c.wrong.some(x => typeof x !== 'string' || x.length < 20)) le('knowledge check needs wrong[]: three reasons (20+ characters) explaining each wrong option');
      }
    }
    if (!blocks.some(b => b.calc || b.table)) w(`${t}: no worked example or table`);
    if (!blocks.some(b => b.check || b.classify || b.tool || b.think)) le('needs at least one interactive activity');
    const wc = words(textOf(l.sections)).length; if (wc < T.MIN_WORDS) le(`only ${wc} words of teaching content (minimum ${T.MIN_WORDS})`);
    const quiz = l.quiz || []; st.quizQuestions += quiz.length;
    if (quiz.length < T.QUIZ_MIN) le(`quiz bank has ${quiz.length} questions, needs ${T.QUIZ_MIN}`);
    quiz.forEach((x, k) => { checkQuestion(x, `${tag} ${t} question ${k + 1}`, out, {plain}); if (x && x.level) { st.levels[x.level]++; st.types[x.type] = (st.types[x.type] || 0) + 1; st.suggestedTotal++; if (suggestLevel(x) === x.level) st.suggestedMatch++; } if (x && x.q) quizTexts.add(norm(x.q)); });
    for (const lv of S.LEVELS) if (quiz.length && quiz.filter(x => x.level === lv).length < T.MIN_LEVEL_QUIZ) w(`${t}: fewer than 2 ${S.LEVEL_NAMES[lv]} questions`);
  });
  const exam = u.exam || []; st.examQuestions = exam.length;
  if (status === 'complete' && exam.length !== T.EXAM_SIZE) e(`exam bank has ${exam.length} questions, needs ${T.EXAM_SIZE}`);
  exam.forEach((x, k) => { checkQuestion(x, `${tag} exam question ${k + 1}`, out, {exam: true, plain}); if (x && x.q && quizTexts.has(norm(x.q))) e(`exam question ${k + 1} repeats a lesson quiz question`); });
  for (let l = 1; l <= 10 && exam.length; l++) if (!exam.some(x => x.l === l)) e(`exam has no question from lesson ${l}`);
  for (const lv of S.LEVELS) if (exam.length && exam.filter(x => x.level === lv).length < T.MIN_LEVEL_EXAM) w(`exam has fewer than ${T.MIN_LEVEL_EXAM} ${S.LEVEL_NAMES[lv]} questions`);
  /* Answer-length giveaway: the correct option should not be the longest in most text questions. */
  /* Plain-language units have short options, so the 28-character filter would skip almost everything: there every text
     question counts, knowledge checks included (calculation answers are numbers, so they are left out). */
  const checksAll = lessons.flatMap(l => (l.sections || []).flatMap(s => s.blocks || []).filter(b => b.check).map(b => b.check));
  const text = plain.strict
    ? [...lessons.flatMap(l => l.quiz || []), ...exam, ...checksAll].filter(x => x && Array.isArray(x.o) && x.type !== 'calc')
    : [...lessons.flatMap(l => l.quiz || []), ...exam].filter(x => x && Array.isArray(x.o) && Math.max(...x.o.map(o => String(o).length)) > 28);
  if (text.length >= 20) { const share = text.filter(x => x.o[0].length > Math.max(...x.o.slice(1).map(o => o.length))).length / text.length; st.longestCorrectShare = +share.toFixed(2); if (share > 0.45) e(`correct answer is the longest option in ${Math.round(share * 100)}% of text questions (limit 45%)`); }
  st.plainToReview = plain.count;
  if (plain.count) w(`${plain.count} question(s) over the plain-language limits, to shorten in the review pass`);
  return out;
}

/* Checks that look across units: duplicate questions, repeated lesson content, prerequisites. */
function validateAll(records) {
  const out = {errors: [], warnings: []};
  const seenQ = new Map(), built = records.filter(r => r.unit);
  for (const r of built) {
    const qs = [...(r.unit.lessons || []).flatMap((l, i) => (l.quiz || []).map((x, k) => [x, `Unit ${r.map.n} lesson ${i + 1} q${k + 1}`])), ...(r.unit.exam || []).map((x, k) => [x, `Unit ${r.map.n} exam q${k + 1}`])];
    for (const [x, id] of qs) {
      if (!x || !x.q) continue;
      const key = norm(x.q), prior = seenQ.get(key);
      if (prior) out.errors.push(`duplicate question: ${id} repeats ${prior}`); else seenQ.set(key, id);
    }
  }
  /* Near-duplicate questions use 4-word shingles and an inverted index, so the check stays fast with thousands of questions. */
  const items = [...seenQ.entries()].map(([k, id]) => ({id, sh: shingles(k)})), index = new Map();
  items.forEach((it, n) => { for (const g of it.sh) { if (!index.has(g)) index.set(g, []); index.get(g).push(n); } });
  items.forEach((it, n) => {
    const shared = new Map();
    for (const g of it.sh) { const list = index.get(g); if (list.length > 300) continue; for (const m of list) if (m > n) shared.set(m, (shared.get(m) || 0) + 1); }
    for (const [m, c] of shared) { const sim = c / (it.sh.size + items[m].sh.size - c); if (sim > 0.8) out.errors.push(`near-duplicate questions: ${it.id} and ${items[m].id}`); }
  });
  const lessons = built.flatMap(r => (r.unit.lessons || []).map((l, i) => ({id: `Unit ${r.map.n} lesson ${i + 1}`, sh: shingles(lessonText(l))})));
  for (let i = 0; i < lessons.length; i++) for (let j = i + 1; j < lessons.length; j++) { const sim = jaccard(lessons[i].sh, lessons[j].sh); if (sim > 0.25) out.errors.push(`repeated lesson content (${Math.round(sim * 100)}% overlap): ${lessons[i].id} and ${lessons[j].id}`); else if (sim > 0.12) out.warnings.push(`similar lesson content (${Math.round(sim * 100)}% overlap): ${lessons[i].id} and ${lessons[j].id}`); }
  /* Prerequisites: every concept a unit assumes must be taught in an earlier unit of the map. */
  const taught = new Set();
  for (const r of records) {
    for (const c of r.map.uses) if (!taught.has(c)) out.errors.push(`Unit ${r.map.n} assumes "${c}" but no earlier unit teaches it`);
    r.map.teaches.forEach(c => taught.add(c));
  }
  const map = records.map(r => r.map);
  if (map.length !== 80 || map.some((m, i) => m.n !== i + 1)) out.errors.push('the map must contain units 1-80 in order');
  return out;
}
module.exports = {validateUnit, validateAll, suggestLevel, shingles, jaccard, norm, textOf};
