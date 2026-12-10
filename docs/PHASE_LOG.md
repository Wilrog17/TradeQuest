# MVP phase log

Each phase has its own branch, stacked on the one before it. Nothing is merged into `main`. This file records what each phase changed, how it was tested, and what still needs a person.

## Phase 1: Simulated markets and trading
Branch `claude/mvp-phase1-simulated-markets`, based on `main` at 709e929.

**What changed**
- `sim.js` adds a deterministic simulated market. It is open around the clock, and each day starts at 05:00 UTC.
- Fictional tickers now end in `.TQ`. Old tickers are still accepted.
- Orders can be for more than one share, and the order flow has review and confirm steps.
- The portfolio tracks average-cost basis and realized gains.
- A trade log is stored in a `trades` table.
- A performance chart is added, along with a portfolio reset.
- Company pages, range charts and a 30-second auto-refresh are added.

**Tests**
- New tests are in `trading.test.js`.
- Intentional changes to `test.js`:
  - The migration test now expects `SOLR.TQ`.
  - The default provider is now `sim`.

**For you to decide**
- The `.TQ` suffix.
- The around-the-clock market hours.
- Old holdings get a cost basis backfilled at the DEMO price.
- "Unrealized gain" replaces "Today's change".

**Rollback**
- Migrated records use `.TQ` keys and have `basis` and `start` fields.
- Back up `tradequest.db` before deploying.
- Old `main` code would not read the renamed holdings.

## Phase 2: Progression safeguards
Branch `claude/mvp-phase2-progression-safeguards`.

**What changed**
- Placeholder exams no longer give XP, exam credit, goal credit or rank.
- The skip test can only skip lessons that are not written yet.
- Older records keep their XP and earned badges, and placeholder exam passes move to `legacyExams`.

**Tests**
- New tests are in `progression.test.js`.
- `test.js`: the skip test now runs after the written lessons are passed.

## Phase 3: Learning journey
Branch `claude/mvp-phase3-learning-journey`.

**What changed**
- A Learn page with journey and progress views.
- Streaks with two rest days.
- Unit 1 now validates with 0 warnings.
- Unit 2 is published:
  - Nine new lessons, a 16-question bank for each, and a 40-question exam.
  - Calculation questions are recomputed from `tools/formulas.js`.
  - Sources are IRS, FTC, CFPB and FINRA pages.
- Learner records now carry a content version, `cv`, and `PUBLISHED_IN` in `core.js` records which version published each unit. If a record was saved before Unit 2 was published:
  - Its Unit 2 lesson completions move to `passed`. The learner keeps their place, but the lessons give no credit until retaken.
  - Its Unit 2 exam pass moves to `legacyExams`.

**Tests**
- `journey.test.js` is new.
- `progression.test.js` now uses Unit 3 as the first unwritten unit. It also has new tests for `cv` and for `PUBLISHED_IN`.
- Intentional changes to `test.js`:
  - The placeholder lesson used is now 20 instead of 10.
  - The migration fixture is now `[20,21]` instead of `[10,11]`.
  - The expected XP is now 400 instead of 200.
- `curriculum.test.js`: the registry and report expectations are updated for Unit 2 being complete.
- Browser check at 390px, in the offline model:
  - All ten Unit 2 lessons render with no horizontal overflow.
  - A Unit 2 quiz was passed 8 of 8.
  - The Unit 2 exam opens.
  - No console errors.

**For you to decide or review**
- **Unit 2 accuracy review.** Tax rates, limits and record-keeping periods change every year, and some source pages could only be checked through search results. A person must review Unit 2 before public release.
- **Old Unit 2 progress.** Learners who skipped Unit 2's placeholder lessons keep their place, so they move past the now-real Unit 2 unless they go back. This is the non-destructive default. The alternative is to send them back to lesson 11.
- **Wrong answers in the quizzes.** About 105 wrong answers were lengthened to meet the rule that the correct answer is the longest option in no more than 45% of questions. Some of the longer ones now read as obviously wrong, which makes them easier to rule out. They should get an editorial pass during content review.
- **Learn page layout.** Once a unit is passed, its exam button sits inside a collapsed section of the Learn page.

## Running everything
- `npm test`: the unit and server tests. They need no browser.
- `npm run curriculum:validate`: checks the curriculum content.
- `npm run build-model`: builds the offline clickable model.

## Phase 4: UI/UX polish
Branch `claude/mvp-phase4-ui-polish`, stacked on Phase 3.

**What changed**
- The navigation now uses inline SVG line icons instead of text glyphs.
- First-time visitors see "Welcome to TradeQuest" and a three-step explanation of how the app works. Returning learners see "Welcome back".
- The "Not built yet…" developer note on Home is gone.
- The Subscription page is renamed Plans and shows no Plus prices. It says Plus is not available and that no payment details are ever asked for. It no longer claims Free includes "all 80 units".
- Touch targets are at least 44px on touch devices and on screens up to 1100px wide.
- There is a tablet layout from 761px to 1100px. The Market overview tiles show two columns below desktop width.
- The duplicate 700px phone breakpoint is gone; 760px is the only one left.
- Missions grammar is fixed: "an earnings per share drill".

**Tests**
- `npm run e2e` runs `e2e/smoke.js`. It needs Chromium and is kept out of `npm test`. It does the following:
  - signs up;
  - passes lesson 1's quiz;
  - buys and sells;
  - checks the portfolio;
  - loads seven pages at 390, 820, 1024 and 1440px.
- It fails if any of these happen:
  - the page scrolls sideways;
  - a touch target is under 44px at a touch width;
  - the console shows an error.
- Result: passes.
- To save screenshots of each page and width, set `SHOTS=<dir>`.

**Escaping**
- Text inserted into the page comes from the app's own content or from server responses that `esc()` already covers, such as symbols. Learners cannot enter free text that is displayed, so no new escaping was needed.
