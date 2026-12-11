# Improvements progress

Six improvements, done one at a time. Each is finished, tested and pushed before the next starts.
The curriculum work (Units 25–80) is paused while these are done; Unit 25 is next there (see CURRICULUM_PROGRESS.md).

| # | Improvement | Status | Commit |
|---|---|---|---|
| 1 | Lesson experience: one screen per topic | Done | c08418b, 12a025c |
| 2 | Knowledge check completion requirements | Done | cf22e3d |
| 3 | Motivation and completion rewards | Done | 8316660 |
| 4 | Faster, more visible simulated price movement | Done | 6f2efca |
| 5 | Subscription structure (no payments) | Done | ae08f11 |
| 6 | Subtle glossy visual refinement | Done | 209f055, 1cd4f1b |

**Last completed:** Improvement 5. **Next:** Improvement 6.

## 1. Lesson experience

Applies to every published lesson (Units 1–24, 240 lessons). Units 25–80 are not written yet; they will use the same
screens automatically, because the screens are built from the lesson data, not written by hand.

- Each lesson is a sequence of screens: Overview, one screen per section of the lesson, Practice, Recap and key terms,
  then the Knowledge check. "Section 3 of 8" and a segmented progress bar show where the learner is; a topic list
  (a rail on desktop, a scrolling row on phones and tablets) shows the current and remaining topics. Later topics stay
  locked until reached. Nothing was removed from the lessons: every paragraph, table, worked example, tool and source is
  on one of the screens.
- Next and Back buttons; screens change with a short slide (none with reduced motion). Next is held on a screen until
  its activities are done, and tapping it says what is left.
- Activities, all with feedback: quick checks and sort-it items already in the lessons (renamed "Quick check" so they
  are not confused with the knowledge check), plus generated practice on every lesson: **Match each term to its
  meaning** (all 240), and **Put the steps in order** (16 lessons whose worked example is a chain of steps) or **Work it
  out** (129 lessons: the last line of a worked example with the answer left blank, two tries).
- Key terms are highlighted definition cards. The knowledge check is the last screen, visually distinct, and lists its
  rules: 8 questions, answer every one, pass with 6.
- Progress is kept on the server: the furthest screen reached (it only moves forward one screen at a time) and the
  current one. The lesson and the check are in the address (#learn/lesson/12, #learn/check/12), so a refresh, the back
  button or a saved link returns to the same place.
- No way round the check: the server refuses to start a knowledge check until every screen has been reached (except for
  lessons already passed). A check in progress is resumed with the same questions and the answers already given after a
  refresh, after leaving, or after starting another lesson's check or a unit exam, so refreshing can no longer deal a
  fresh set.
- Screen saves go to the server one at a time, in order; if one is lost on a bad connection, opening the knowledge
  check replays the missing screens first, so the learner is never stuck on the last screen. Finished activities are
  remembered for the browser tab, so a refresh does not ask for them again. Topic chips are 44px tall on touch screens.
- Also fixed: the offline clickable model (tradequest.html) had stopped loading when the compact units were added,
  because two shared curriculum files were not bundled. The build now follows every require, and a unit test runs it.

Tests: unit tests for screen progress, the server gate, resuming, and rendering every published lesson as screens;
`e2e/stepper.js` walks a full-tier and a compact lesson in a browser at phone, tablet and desktop widths, including
refresh, Back, the topic list, the held Next button, typing the check's address early, and resuming the check.

## 2. Knowledge check completion requirements

Built on Improvement 1, which already made the check the last screen, kept it in progress across refreshes, and closed
it until every screen is read.

- The check page shows one marker per question (✓ correct, ✗ not correct, the current one ringed, dashed ones not
  answered yet), "Question 4 of 8", "3 answered · 5 remaining · 2 correct so far", and the rule: answer all 8, pass with
  6, and the next lesson opens when you pass. Feedback and the explanation appear right after each answer, as before.
- "Lock in answer" looks inactive until an answer is chosen, and tapping it early says to choose an answer first.
- The server grades a check only when every question has an answer; a submission with gaps is refused, says how many
  are unanswered, and uses nothing up. Unit exams follow the same rule.
- The Learn list marks a lesson whose check is under way ("CHECK 3/8"). The next lesson stays locked until the check is
  passed, including by typing its address.
- Unit exams: a live "17 of 20 answered · 3 to go" bar stays at the top while scrolling. Submitting with gaps marks each
  unanswered question and scrolls to the first; answers already chosen are kept (before, the page redraw cleared them).
- XP and progression are unchanged: 20 XP the first time a lesson is passed, nothing for a fail or a retake.
- Answer options now sit beside their radio button, with the whole row as a 44px tap target.

Tests: unit tests for required answers (checks and exams) and the open-check list; `e2e/check.js` covers the markers
and counts, the held lock-in button, the Learn list tag, the locked next lesson, a fail, a pass that survives a
reload, a retake with no extra XP, and the exam's unanswered marking.

## 3. Motivation and completion rewards

- The server reports what an action earned (`reward`: XP gained, new total, level and whether it went up, XP to the
  next level, the streak and whether it grew, and a unit completed by it). XP still changes only the first time a lesson
  or exam is passed, so a refresh, a retake or a repeat shows no reward and cannot add XP.
- Passing a knowledge check shows a "Lesson complete" card: a medal, the score, "+20 XP", the level bar filling from
  the old amount to the new one, the unit's ten lessons as a progress strip, the streak, and a button naming the next
  lesson. A level-up or a completed unit gets its own line, and a completed unit offers its exam. A unit exam pass shows
  "+50 XP". A retake says the XP was already earned. A fail is worded as a next step, with the explanations below.
- New milestone achievements: first unit completed, 3- and 7-day learning streaks, 25 and 100 lessons, level 5. Counted
  achievements show progress (for example "10 of 25") on Profile, and Home shows the closest next milestone, the
  current unit's progress, and the level bar. Achievement toasts are unchanged; a level reached from a drill gets a
  "Milestone" toast. None of this depends on portfolio results.
- Motion is short and plays once when the result appears (the medal, the XP chip, the bar); none with reduced motion.

Tests: unit tests for the reward (first pass, retake, fail, level-up, unit completion) and milestone progress;
`e2e/check.js` checks the reward card, that a reload and a retake show no reward, the exam's +50 XP, and Profile progress.

## 4. Faster, more visible simulated price movement

Educational paper trading only: prices are simulated for fictional companies; nothing here touches real money or a
real market.

- The simulator now prices every 5 seconds instead of every minute, from a fixed cutover time (`FINE` in sim.js,
  10 Dec 2026 20:00 UTC). Inside each minute the price takes a small random path that is exactly zero at every whole
  minute, so per-minute prices, candles, closes and all history are unchanged; before the cutover nothing changes at
  all, so every earlier trade stays on its price line. The golden v1 price tests still pass. Movement is realistic:
  a few cents to a few tens of cents within a minute, under 0.6% at most.
- One price per 5-second tick is shared by the quote, the chart's newest candle and trade execution, so the price
  on screen is the price a practice trade gets (or the next tick's, if the tick turns over in between).
- On Home, Markets, a company page and Portfolio, the browser asks for prices only (a new `quotes` request, no account
  record read or written) every 5 seconds, and nothing while the tab is hidden or on other screens. Prices, changes,
  portfolio totals, holdings, the position card and the order estimate are redrawn in place, with a short green or
  red flash on a change; the page is never redrawn, so there is no flicker and hover readouts stay put.
- The newest candle grows tick by tick (body, wick, volume and readout updated in place). A new bar (every 15 minutes
  on 1D) or a price beyond the drawn range redraws the chart once.
- The account view still refreshes every 30 seconds, now in place instead of redrawing the page.
- Historical charts are unchanged and still labelled simulated; the source line shows the time to the second and
  says prices move every 5 seconds. The offline model ticks the same way.

Tests: a simulator test (5-second movement, whole minutes unchanged, nothing before the cutover changes, quote, candle
and trade price agree, movement stays small) plus the existing golden-history tests; `e2e/live.js` checks in a browser
that the price moves within seconds, the page and the chart are patched not redrawn, the newest candle closes at the
shown price, about one prices-only request per 5 seconds, a trade executes at the shown price, the portfolio total
equals cash plus shares at the shown price, and no price requests on Learn.

## 5. Subscription structure (no payments)

No payment processing was added and no billing is active. There is no checkout (the old `checkout` request still
answers "Payments are not available yet. You have not been charged."), and no payment field anywhere. The planned
price, $4.99/month, is shown on Plans and on locked Premium cards; it is display only.
Turning on real subscriptions needs your approval, a payment provider, and its verified webhook (the only thing that
may ever write the paid subscription, `s.sub`).

- **Free** keeps everything essential: every lesson, knowledge check and unit exam, paper trading, portfolio tracking
  (holdings, performance, trade history and summary), XP, streaks, milestones, achievements, drills and tips.
- **Premium** adds analysis tools, each marked with a PREMIUM tag where it appears:
  - Portfolio insights: portfolio beta, estimated yearly swing, share invested, largest position, sectors held, and a
    plain-language note on concentration.
  - Scenario simulations: what a 10%, 20% or 30% fall in the whole simulated market would do to the portfolio
    (beta × fall × value, labelled as an estimate for learning).
  - Detailed performance statistics: return over the range, largest fall from a peak, best and worst step, steps up,
    typical swing.
  - Advanced charting: a 20-bar moving-average overlay on company charts.
  - Investment challenges: listed as "Planned, not built yet".
- One list of features (`FEATURES` in core.js) drives the comparison table, so the page cannot drift from the code.
- Subscription states work without payment: Free; a one-time **7-day Premium preview** (no payment details, nothing
  renews, can be ended early; stored separately from the paid subscription); and the existing paid states (active,
  cancelled, past due, expired) for when a provider exists. Profile shows the plan; Plans shows status, the two plans,
  the comparison and the preview button. On Free, Premium cards show what they add and link to Plans.
- **Your decision:** whether to offer the preview to everyone at launch, and Premium's price. The preview is on now
  so the states can be tried; it can be removed by deleting the `previewStart` action.

Tests: unit tests for the preview (once per account, 7 days, ends early, never writes the paid subscription, refused
when already paid) and that every essential feature is free; `e2e/premium.js` checks the Plans page (status,
comparison, no way to pay, phone layout), locked cards and the MA explanation on Free, the preview unlocking insights
(scenario numbers match beta × fall × value), statistics and the moving average (with the live candle still updating
in place), and ending the preview.

## 6. Subtle glossy visual refinement

Navy and emerald are unchanged. The interface moves from "every card is glass" to about 80% clean fintech and 20%
subtle glass:

- Standard cards, phases and stat tiles are now opaque navy gradients with a faint top highlight and a soft
  two-layer shadow. Text contrast no longer depends on what is behind a card.
- Glass is kept for three feature surfaces (home welcome, lesson-complete card, knowledge-check start), with a
  restrained 10px blur where supported and one diagonal light sheen, and for floating layers (nav, popovers, toasts,
  sticky exam counter) as before. No chart card has blur, filter or transform.
- Interaction states refined: link cards lift 2px (was 3px); table rows get a faint hover; topic chips brighten on
  hover, compress on press, and the current one has an inner highlight; a chosen answer option shows an emerald wash
  and ring; answer options compress on press.
- Reduced transparency removes the new blur and sheen; reduced motion removes the new press transforms; forced
  colours hides the sheen. No constant animation, neon, glow loops or particles were added.
- `docs/DESIGN_SYSTEM.md` describes the new surface tiers and states.

Tests: `npm test` 147 pass; every e2e script passes (smoke covers 7 pages at 4 widths). Screenshots were reviewed for
home, learn, a lesson, the knowledge check with an answer selected, the lesson-complete card, markets, a company
chart, portfolio and plans at 390px (iPhone), 820px (iPad) and 1440px (desktop) in the offline build, with no page
errors. These are Chromium viewports at phone, tablet and desktop widths, not Safari on real devices; real-device
checks are listed in the launch checklist. A computed-style check confirms glass and blur on the three feature
surfaces and solid fills elsewhere. `npm run curriculum:validate`: 0 errors, 0 warnings.

## Next phase: improvements before Units 39–80

| Phase | What changed | Tests |
|---|---|---|
| Chart opening | On a stock chart's first open in a visit, candles are drawn left to right (about 0.85 s, stepped per bar). Not replayed on range changes, reloads of the same chart or live updates; none under reduced motion | `e2e/chartdraw.js` |
| Appearance | Profile → Appearance: Dark (default), Light, System. Saved with the account and in the browser; applied before first paint by `theme.js` (no flash). Light theme has its own palette and chart colours (contrast ≥ 4.5:1 for text) | `e2e/theme.js` |
| Profile | Achievements are a collapsible section with earned and locked badges and progress; open or closed is remembered (account and browser). Career path moved here from Home | `e2e/profile.js`, `e2e/check.js` |
| Quiz difficulty | Plain-language limits (question ≤ 110, option ≤ 60 characters, explanation ≤ 220) are now errors for every unit; Units 1–24 rewritten to meet them, answer-length giveaways removed, NOT-style questions rewritten as positive ones | `npm run curriculum:validate`, `curriculum.test.js` |
| Home | Welcome and Continue learning, daily goal, XP and level, streak, Your progress (lessons, unit exams, current unit), Practice trading, Today’s missions. Watchlist (still in Markets), Recent achievements and Next milestone (in Profile), Market overview (Markets) removed from Home | `e2e/smoke.js`, `e2e/journey.js` |
| Premium | $4.99/month from one constant, shown on Plans and every locked card; extra practice drills (Premium, refused on Free by the server); locked cards explain the benefit; challenges and advanced scenarios listed as planned. No checkout or billing | `test.js`, `e2e/premium.js` |

### Technical fixes

1. **Practice activities**: finished activities are saved with the account (`lessonAct`) and in localStorage, so they
   stay finished in other tabs, later sessions and other devices (previously one browser tab only).
2. **Live candle high/low**: from the 5-second cutover the server's bar high/low now include every 5-second price
   (finished minutes cached). Before, about 38% of ticks fell outside the server's bar, so a live candle shrank
   when re-fetched. A test checks every tick of the newest 1D, 1W and 1M bars.
3. **Moving average**: the MA 20 overlay's newest point now follows the live close; before, it stayed at the value
   from the last full redraw.
4. **Duplicate rewards**: confirmed none. Each request reads and saves the record with nothing awaited in between;
   tests cover XP once per lesson and exam, and badges once.
5. **Lesson progress and answers**: confirmed persisted on the server (`lsteps`, knowledge check in progress);
   `e2e/stepper.js` covers refresh mid-lesson and mid-check.
6. **Theme**: confirmed consistent across reloads, browsers and the System setting (`e2e/theme.js`).
7. **Progression**: confirmed enforced on the server (locked lessons, one screen at a time, every screen before the
   check, the whole unit before the exam); covered by `test.js` and `e2e/check.js`.
