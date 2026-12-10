# Curriculum architecture

Content is data. Application code does not change when a unit is added.

```
curriculum/map.js          80-unit map: titles, phases, concepts taught and assumed
curriculum/schema.js       what a unit, lesson, question and knowledge check must contain (limits live here)
curriculum/activities.js   registry of interactive activities lessons may embed (implemented in lessons.js)
curriculum/registry.js     finds unitNN.js files and publishes the ones whose status is "complete"
curriculum/index.js        published units, built from the registry
curriculum/gen.js          question generators for numeric questions (answers computed, not typed)
curriculum/unitNN.js       one file per unit (a unit may add unitNN-quizzes.js etc.)
tools/formulas.js          formulas and formats used to recompute any numeric answer key
tools/validate.js          all validation rules
tools/curriculum.js        CLI: validate, report, new
reports/                   generated completeness report (markdown and JSON, not committed)
```

## Adding a unit

1. `node tools/curriculum.js new 3` creates `curriculum/unit03.js` from the map, status `draft`. It is not served and fails validation until filled in.
2. Write the lessons, quiz banks and exam bank. Use `gen.js` for arithmetic questions so their keys are recomputed by the validator.
3. `node tools/curriculum.js validate 3` until there are no errors.
4. Change `status` to `complete`. The unit appears in the app on the next start. No other file changes.
5. `node tools/curriculum.js report` and `npm test`.

`npm run build-model` rebuilds the single-file clickable model from the registry.

## What the validator enforces

Exactly 10 lessons per complete unit; objectives, sections, vocabulary, recap and sources per lesson; at least 450 words of teaching; at least one interactive activity; at least 16 quiz questions per lesson; a 40-question exam covering every lesson and not reusing lesson-quiz questions; four distinct options with the correct answer first; explanations of at least 40 characters; valid levels and types; no unfinished stems; the correct answer not longest in more than 45% of text questions; every numeric question that declares `calc` recomputed from `tools/formulas.js`; every activity registered; every source an https URL listed in the unit; duplicate and near-duplicate questions across all units; repeated lesson content across all lessons; the prerequisite concept graph. Full validation of 800 lessons and 12,800 questions takes about 5 seconds.

## Attempt rules (permanent)

| Kind | Where it is enforced | Rule |
|---|---|---|
| Knowledge check (inside a lesson) | `lessons.js` `checkStep` | Two attempts. A wrong first answer explains why that option is wrong and why the right one is right, then allows one more try. A wrong second answer reveals the answer. Not graded and awards nothing. |
| Formal lesson quiz | `core.js` `quizAnswer` (server) | One attempt per question. The right answer and the explanation come back with the answer. The same question cannot be answered twice, even after a reload or through the bulk endpoint. |
| Unit exam | `core.js` `examStart` / `examSubmit` (server) | One attempt per sitting. No answers during the exam. After submitting: the score, and answers with explanations for missed questions only. A new sitting is a fresh set. |

Each kind carries its own label in the interface (KNOWLEDGE CHECK, QUIZ, UNIT EXAM).

## Known limits

- Progress is one JSON record per learner in SQLite. At 800 lessons it stays small, but quiz history is only a best score and an attempt count per lesson. Time spent, per-question results and retention data are not recorded yet.
- The server loads every published unit into memory at start (about 150 KB per unit, so roughly 12 MB at 80 units). Lessons are sent to the browser one at a time, so the page does not grow.
- The single-file clickable model bundles every published unit, so it will grow to about 15 MB at 80 units. It should switch to a few sample units before then.
- The legacy one-question-per-unit bank in `core.js` (`Q`) now drives only skip tests, and a skip test can only skip lessons that are not written yet. Written lessons are cleared only by passing their quiz. Units without a published exam bank have no exam: they award no XP, no exam credit, no daily-goal credit and nothing toward rank. Exams passed under the old one-question check are kept in a learner's `legacyExams` (with the XP they gave) but no longer count.
- The unit names in the legacy `Q` bank and the drills are unchanged.
