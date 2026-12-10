# Unit standard (Unit 1 is the benchmark)

Every unit must meet this standard before its registry status can be `complete`. Only complete units are served to learners and earn XP. The automatic checks are in `tools/validate.js` (`npm run curriculum:validate`). Rules marked **(editor)** need a person.

## Shape of a unit

- One module, `curriculum/unitNN.js`, exports:
  - `{unit, status, title, lessons, exam, sources}`;
  - `unit` is zero-based and `title` must match `curriculum/map.js`.
- Large units split their lessons and quizzes into `unitNN-lessons.js` and `unitNN-quizzes.js`, as Unit 2 does.
- Exactly **10 lessons** and a **40-question exam bank**. Learners take 20 exam questions, drawn by `core.js`.
- **Sources** is a map of `[publisher, title, https URL]`.
  - Use primary or authoritative sources: SEC/Investor.gov, FINRA, CFPB, FDIC, NCUA, IRS, the Federal Reserve, BLS, Treasury.
  - Check every title and URL before citing it.

## Compact tier (Units 6–80)

Units 6–80 set `tier: 'compact'` in their module. The product owner chose this shape so that every unit could be
completed while keeping 10 lessons per unit, which leaves progression, XP, career rules and saved data unchanged.
`tools/validate.js` holds a compact unit to `S.COMPACT` in `curriculum/schema.js` instead of `S.FULL`:

| Part | Compact minimum | Full minimum |
|---|---|---|
| Teaching words per lesson | 220 | 450 |
| Sections / terms | 2 / 3 | 3 / 4 |
| Sources per lesson | 1 | 2 |
| Quiz bank per lesson | 8 (2+ at each level) | 16 |
| Exam bank | 20 (4+ at each level, 1+ per lesson) | 40 |

Everything else is the same for both tiers: 3+ objectives, 3+ recap points, an intro over 150 characters, at least
one interactive block, a worked example or table (warning if missing), explanations of 40+ characters, a reason for
every wrong option in a knowledge check, no duplicate questions anywhere in the course, the correct answer being the
longest option in at most 45% of text questions, and calculation answers recomputed from `tools/formulas.js`.
A knowledge check draws 5 questions from the bank (pass 4), dealt across Foundational, Applied and Analytical, with
a worked calculation when the lesson has one, so the bank should hold distinct ideas rather than rewordings. Exams
draw 20 questions (pass 15). Any other `tier` value is rejected.

## Plain language (all units)

TradeQuest is for people with no investing experience. A learner should understand a topic without heavy reading and
answer a question without decoding it. Simplify the wording; never trade away accuracy.

**Questions and answers** (checked by `tools/validate.js`, limits in `S.PLAIN` in `curriculum/schema.js`)
- A question reads in one go: **110 characters or fewer**. Ask directly. No setup paragraph; give only the numbers or
  facts needed to answer.
- Options are short and easy to compare: **60 characters or fewer**, ideally under 30. Keep the four options a similar
  length and shape (the "correct answer is the longest" rule still applies), so shorten all four together.
- Explanations (`why`) are brief: **220 characters or fewer**. One or two sentences: the reason, not a mini-lesson.
- Each wrong-option reason in an inline check: **160 characters or fewer**.
- Test the idea, not reading stamina. Scenarios only when a real example makes the question clearer.
- No two questions in a bank should test the same fact in different words.
- These are errors for Units 25-80 and for any unit with `plain: true` (reviewed). Units 1-24 show a count to review
  until their review pass is done.

**Teaching text**
- Everyday words. Define a term in plain words the first time it appears, then bold it once.
- One idea per sentence; short paragraphs (about 3-4 sentences).
- Examples with everyday money: a paycheck, savings, a small business, a fund you might buy.
- Conversational and encouraging ("you"), never condescending; no jokes about losing money.
- Break a hard idea into steps, or a table, before any formula.

**Activities**: instructions are one short line ("Tap a term, then its meaning.").

Each compact unit lists its time-sensitive facts, with the date checked, in a header comment.

## Shape of a lesson (measured on Unit 1)

| Part | Unit 1 | Required minimum |
|---|---|---|
| Teaching words | 525–785 (average 650) | 450 |
| Sections | 3–4 | 3 |
| Objectives | 4 | 3 |
| Vocabulary terms | 4–6 | 4 |
| Recap points | 4 | 3 |
| Sources | 2–3 | 2 |
| Worked example (`calc`) or table | every lesson | at least one (warning if none) |
| Interactive blocks (`check`, `classify`, `think`, `tool`) | 2–5 | 1 |
| Quiz bank | 16–17 | 16, at least 2 at each level |
| Minutes | 12–20 | realistic for the word count |

- **Intro:** at least 150 characters. It says why the lesson matters before any definitions.
- **Levels:** lessons go from Foundational to Applied to Analytical across the unit. In Unit 1 the first two are Foundational and the rest Applied.
- **Knowledge checks:**
  - four options, correct first (the app shuffles them);
  - a `why` of at least 40 characters;
  - `wrong[3]`, one 20+ character reason per wrong option, naming the misconception.
- **Worked examples:**
  - use fictional people and companies;
  - show `given`, `steps` and `result`;
  - make the arithmetic exact.
- **Recap and terms:** only what the lesson taught.

## Questions

- **Levels:** F (recall or meaning), A (apply to a case), N (compare, judge, explain why).
  - Every lesson bank has at least 2 of each.
  - The exam has at least 6 of each.
- **Types:**
  - concept;
  - scenario;
  - calc (calculation);
  - data (read a table or figure);
  - reasoning.
- Calculation questions use `gen.custom(...)` or a `gen.*` helper. The answer is then recomputed from `tools/formulas.js`, and a wrong key fails validation.
- **Exam:**
  - at least one question from every lesson (`l: 1–10`);
  - integrative questions use `l: 0`;
  - no exam question may repeat a quiz question.
- No near-duplicate questions anywhere in the curriculum. The cross-unit check fails above 0.8 similarity.
- **Answer length:** the correct answer may be the longest option in at most 45% of text questions.
- **(editor) Plausible distractors.**
  - Each wrong option must be something a real learner might believe: a common misconception, a sign or step error, or a true statement that does not answer the question.
  - It must be wrong for a reason the lesson taught.
  - Do not pad wrong options to beat the length check, and do not make them absurd.
  - Balance lengths by writing correct answers concisely.
- **(editor) Teach before you test.** Every question must be answerable from the lesson text it belongs to, or from earlier units.

## Accuracy

- **Time-sensitive figures:**
  - mark them in the text ("for 2026", "as of 2026");
  - list them in the unit's header comment.
  - Examples:
    - tax brackets;
    - contribution limits;
    - FDIC/NCUA coverage;
    - interest rates;
    - CPI.
- Opinions are labelled as opinions ("many advisers suggest…"). Rules of thumb are called rules of thumb.
- No real-company recommendations. Practice companies are fictional and end in `.TQ`.
- **(editor)** A person checks tax, legal and regulatory facts before public release.

## Publishing a unit

1. Write `unitNN.js` (plus split files if needed) with `status: 'complete'`.
2. `npm run curriculum:validate` must show 0 errors. Check the longest-correct share in the report.
3. In `core.js`, add the unit to `PUBLISHED_IN` with the next content version. `CV` follows automatically.
   - Learners who passed over that unit's placeholders get those lessons back as unfinished.
   - Their XP and frontier stay correct.
   - The publish tests in `progression.test.js` check this.
4. `npm test`, then commit and push. Commit one unit at a time.
