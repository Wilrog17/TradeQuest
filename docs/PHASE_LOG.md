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
- Every message shown in a notice passes through `esc()`, and so do the account email and the symbols.
- Since Phase 5, the email address a learner types is shown back on Profile and in the change-email message. Both are escaped. A test-style address like `<img…>@x.co` passes the email format check, but it is shown as text and never run as code.

## Phase 5: Account completeness
Branch `claude/mvp-phase5-accounts`, stacked on Phase 4.

**What changed**
- **Profile, Account section.** Change email, change password, download your data and delete account each open in their own panel. The section also shows whether the email is confirmed and has a "Send confirmation link" button.
- **Changing your password** needs the current password. This device stays signed in; other devices are signed out.
- **Changing your email** needs the password. If email can be sent, the change applies only once the link sent to the new address is opened.
- **Deleting the account** needs the password. It removes trades and sessions as well.
- **Data export** downloads `tradequest-data.json`, with the account details, progress and every simulated trade. It leaves out password hashes and session tokens.
- **Forgot password** is on the login screen.
  - The reply is the same whether or not the email has an account.
  - The reset link works once, for one hour.
  - Saving a new password ends every old session.
- **Email confirmation.**
  - Signing up sends a confirmation link that lasts 24 hours.
  - Only a hash of each token is stored.
  - Existing accounts start unconfirmed.
- **Rate limits.** Reset requests and the password-checked account actions count toward the same per-IP limit as logins.
- **Less birth-date data.**
  - New adult accounts store no birth date at all.
  - Learners aged 13 to 17 store only the date they turn 18.
  - Existing rows are not changed.
  - A non-string birth value is now refused with a 400 instead of a server error.
- **Database.**
  - New `tokens` table.
  - New `users.verified` and `users.created` columns, added with `ALTER TABLE ADD COLUMN`. No rows are removed.
  - A test upgrades an older database.

**Tests**
- New: `account.test.js`, 8 tests.
- Intentional changes:
  - In `test.js` and `trading.test.js`, `delete` now sends the password.
  - `test.js` also checks that a wrong password gets a 403.
- `npm run e2e` now also:
  - confirms the email from the link;
  - changes the password;
  - downloads the data;
  - runs forgot password and the reset link.
- Results:
  - `npm test`: 102 pass.
  - `npm run e2e`: passes.

**Needs a human decision**
- **Email provider.** `mailer.js` only writes to the log. Choosing a provider such as Postmark, SES or Resend needs a paid account and its credentials. Until one is connected:
  - in production, password reset and email confirmation report that they are unavailable;
  - in production, an email change applies straight away and is left unconfirmed.
- **Under-13 block cookie.** `tq_age` still blocks signup in that browser for a day after an under-13 birth date. That includes an adult who mistyped. This kind of neutral age screen is common practice under COPPA. Shortening or removing it is a legal or compliance decision, so it was not changed.
- **Old `adult_on` values.** Accounts created before this phase still store their `adult_on` date. Clearing it for existing adults is possible, but it permanently removes data, so it was left for you to decide.

## Phase 6: Public-release readiness
Branch `claude/mvp-phase6-release-readiness`, stacked on Phase 5.

**What changed**
- **Fonts are self-hosted.** Inter and Space Grotesk are WOFF2 files from Fontsource, with their OFL licenses in `fonts/`. The page makes no requests to Google, and the CSP is now `font-src 'self'`. The offline model embeds the fonts inside the file.
- **Security headers on every response.** That covers pages, API responses, errors and the 404 page. The headers are:
  - nosniff
  - DENY framing
  - no-referrer
  - Permissions-Policy
  - COOP
  - a CSP: `default-src 'none'` for JSON
  - HSTS, only in production or over HTTPS
- **Secure cookies.** Cookies are marked Secure in production, or when `TRUST_PROXY=1` and the proxy reports HTTPS.
- **Sign-in rate limit.** It is stored in an `attempts` table, so a restart does not reset it.
  - Its key is the socket address.
  - With `TRUST_PROXY=1` it uses the last `X-Forwarded-For` entry instead.
  - It covers logins, signups, resets and password-checked account actions.
- **`GET /health`** reports whether the database responds.
- **`npm run backup`** runs `tools/backup.js`, which uses SQLite `VACUUM INTO`. It is safe while the server runs and keeps the newest 14 backups. The `backups/` folder is gitignored.
- **Zip files removed.** `TradeQuest-phase1-2.zip` and `TradeQuest-unit1.zip` were deleted from the repository with `git rm`. They remain in git history.
- **Drafts for review.**
  - `docs/legal/PRIVACY_POLICY_DRAFT.md`, written from what the code stores.
  - `docs/legal/TERMS_OF_SERVICE_DRAFT.md`.
  - `docs/ACCESSIBILITY_REVIEW.md`. axe-core found 0 WCAG 2.1 AA violations on nine screens. A manual screen-reader pass is still needed.

**Tests**
- `release.test.js` adds 7 tests, covering:
  - headers;
  - fonts;
  - the health check;
  - the rate limit across a restart and against spoofed headers;
  - TRUST_PROXY;
  - backups and rotation;
  - that no zip files are present.
- Results:
  - `npm test`: 109 pass.
  - `npm run e2e`: passes.
  - `npm run curriculum:validate`: 0 errors and 0 warnings.
  - In the browser, fonts loaded from the app itself and no external requests were made.

**Needs a human decision before public release**
- Legal review of the privacy policy and terms of service, including COPPA, minors, and the education-not-advice wording.
- An email provider account.
- Hosting, a domain with HTTPS, and off-machine storage for backups.
- A manual accessibility pass with screen readers.
- An accuracy review of Unit 2 (see Phase 3).
- Whether to remove the zip files from git history. That would rewrite history, so it was not done.
- **How the rate limit counts attempts.** Every attempt counts toward the limit, including successful ones, and attempts are grouped by IP address. That causes two problems:
  - If the app runs behind a proxy without `TRUST_PROXY=1`, every user appears to come from the proxy's address. The whole site would then get only 20 logins and signups per 10 minutes.
  - A class signing in from one school network would be blocked after the 20th student.
  - Recommended fix: count only failed logins, or group attempts by IP address plus email. This is unchanged from before Phase 6, but it should be decided before launch.
- **Unit 2 source to check.** The Social Security number guidance in lesson 9 follows FTC wording from "Identity theft can happen to anyone" (consumer.ftc.gov). That page is not yet among the lesson's cited sources, so add it during the Unit 2 accuracy review.

## Markets & Complete Curriculum milestone
Branch `claude/markets-curriculum-milestone`, based on the Phase 6 head `ac8d119`. Plan and decisions: `docs/MARKETS_CURRICULUM_PLAN.md`. Nothing is merged into `main` and nothing is deployed. All trading is simulated, with virtual money only.

**Market engine (`sim.js` v2)**
- From the epoch (2026-12-10 05:00 UTC), each price combines:
  - a market-wide factor;
  - a per-company beta;
  - company-specific volatility;
  - fictional educational events (whole-market and company news, each with a "what this teaches" line).
- Before the epoch, v1 prices are unchanged. A golden fixture checks them: `fixtures/sim-v1-golden.json`.
- Prices are still deterministic. They survive restarts, every user sees the same values, and there is no jump at the epoch.
- Ranges: 1D, 1W, 1M, 3M, 6M, 1Y and ALL, each capped near 100 bars. Daily bars are cached in memory.
- Measured yearly volatility (600 days):
  - FARM 0.21 (lowest);
  - BYTE 0.45 (highest);
  - largest daily move 11%.

**Charts and company pages**
- **Chart controls**
  - Candles or line, with a volume pane.
  - HTML price and date labels.
  - An OHLC and volume readout that follows the pointer, a tap, or the arrow, Home and End keys.
- **Trade markers**
  - BUY (green circle) and SELL (amber square) markers sit at the bar and price of the trade. Several trades in one bar are grouped and side by side.
  - Each marker is a 44 px button with an aria-label.
  - Tapping opens the details, with a link that scrolls to and highlights the trade's row in the history.
  - Markers persist after a refresh.
- **News markers** show on ranges up to 3M.
- **Company profile**
  - Fictional fundamentals in `core.js` `FACTS`.
  - Ratios computed from the live simulated price: market value, EPS, P/E, P/S, dividend yield, debt to equity.
  - Simulated beta and typical yearly swing.
- **Fictional news** cards on Markets and on each company page.

**Trading and portfolio**
- **Retry-safe orders**
  - Each reviewed order carries an id (`oid`), so a double tap or a retry after a dropped connection trades once and writes one log row.
  - The server keeps the last 20 ids per learner. Malformed ids are refused.
- The confirm button shows "Placing order…" and is disabled while the order is pending.
- The insufficient-cash error now names the current price and the cash available.
- **New on the Portfolio page**
  - A trade analytics card: trades, buys/sells, totals, sales at a gain, best and worst sale, most traded.
  - A watchlist filter on Markets.
- The offline model (`tradequest.html`) supports `news`, `company`, `trades` with `since`, and duplicate orders.

**Learning links**
- Eight dismissible tips connect market screens to lessons:
  - simulated markets;
  - candlesticks;
  - order costs;
  - diversification;
  - realized versus unrealized gains;
  - risk and volatility;
  - fictional news;
  - ratios.
- A tip links a lesson only if it is published and unlocked. Otherwise it names the lesson and says it unlocks later, or names the later unit as "coming later".
- Dismissals are stored on the account. Profile → Market tips brings them back.

**Curriculum**
- `docs/CURRICULUM_AUDIT.md` maps the brief's topic list onto the 80 units.
- Two unwritten units were retitled in place. No unit was renumbered.
  - Unit 70 is now "Taxes and Investing".
  - Unit 73 is now "Market History and Financial Crises". Fiscal policy moves into Unit 71.
- `docs/UNIT_STANDARD.md` documents Unit 1 as the benchmark and the publishing steps.
- **Unit 3 is complete and published**: Budgeting, Saving, and Emergency Funds.
  - 10 lessons of 499–704 words each.
  - 160 quiz questions and a 40-question exam.
  - The correct answer is the longest option in 34% of text questions.
  - Sources: CFPB, FTC, FINRA, FDIC, NCUA, Investor.gov and the Federal Reserve. Their titles and URLs were checked by search on 2026-12-10.
  - Content version 3: completions of Unit 3 placeholders saved earlier keep their place but give no credit.
- **Unit 4 is complete and published**: Banking and the Financial System.
  - 10 lessons: what banks do; banks, credit unions and online banks; checking and savings; deposit insurance; what insurance does not cover; bank failures; payment methods; fraud rights (Regulations E and Z); the Federal Reserve; choosing a bank and linking it to investing.
  - 160 quiz questions and a 40-question exam. The correct answer is the longest option in 29% of text questions and the shortest in 11%. No exam question repeats a lesson question; the exam uses new numbers or new scenarios.
  - Sources: FDIC, NCUA, CFPB (Regulations E and Z, the 2023 payment-app spotlight, overdraft opt-in), the Federal Reserve, Nacha, Federal Reserve Financial Services (FedNow) and SIPC. Facts and source URLs were checked by search on 2026-12-10 (direct fetches are blocked by this environment’s network policy, so link checks should be repeated before release). Figures that change over time are listed at the top of `curriculum/unit04.js`.
  - Content version 4: completions of Unit 4 placeholders saved earlier keep their place but give no credit (tested).
- **Unit 5 is complete and published**: Understanding Interest Rates.
  - 10 lessons: what an interest rate is; simple interest and compounding frequency; APY; APR; credit card interest; fixed and variable rates; what moves rates; risk, term and the rate you pay; the yield curve; interest rates and investments.
  - 160 quiz questions and a 40-question exam (levels F 52, A 67, N 41). The correct answer is the longest option in 23% of text questions and the shortest in 8%. Exam questions use new numbers or new scenarios rather than restating quiz questions.
  - Wording cues were checked as well as length. Absolute words (always, never, by law, must) now appear in 0% of Unit 5 wrong answers and 0.5% of correct ones, and hedges (usually, often, may, tend) in 3.0% of wrong answers and 6.5% of correct ones. Unit 4’s padded wrong answers were cleaned the same way: absolutes 2.8% of wrong answers and 1.0% of correct ones.
  - Lesson 10 explains that TradeQuest’s fictional market has no bonds or yield curve but does include fictional central-bank rate events (`sim.js` market events), which move simulated prices in the directions the lesson describes.
  - axe-core (WCAG 2.0/2.1 A and AA) found 0 violations on the rendered lessons of Units 4 and 5. This checked lesson content outside the app shell.
  - Ten new formulas in `tools/formulas.js` (`apy`, `compoundInt`, `simpleInt`, `dailyRate`, `cycleInterest`, `feeApr`, `capped`, `pv`, `bondPrice`, `rule72`) and a `pct3` format. Every calculation question passes its real inputs, so the validator recomputes each answer. Each formula is checked against a hand calculation in `curriculum.test.js`.
  - Sources: CFPB (APR, compound interest, card agreement definitions, payday APR, ARM handbook, index and margin), Regulation DD, Investor.gov (compound interest, interest rate risk), the Federal Reserve, the St. Louis Fed and the Treasury. Checked by search on 2026-12-10; direct fetches are blocked by this environment’s network policy, so repeat link checks before release. No current rate levels are quoted; time-sensitive rules are listed at the top of `curriculum/unit05.js`.
  - Content version 5: completions of Unit 5 placeholders saved earlier keep their place but give no credit (tested).
  - Rendered in a browser at 390, 820 and 1280 px: no horizontal overflow and no script errors.
  - The scaffold test now uses the first unpublished unit instead of a fixed unit number, so it keeps working as units are published.
- Published total: **5 of 80 units, 50 of 800 lessons.** Units 6–80 are planned only and give no credit.

**Tests** (all run on this branch)
- `npm test`: 130 pass, 0 fail. New tests cover:
  - the v1 golden prices;
  - correlation and volatility;
  - news;
  - chart markers;
  - order idempotency, including parallel duplicates;
  - exact cost basis with partial sells down to zero;
  - tips;
  - watchlist and tip persistence across sign-in;
  - Unit 3 publication.
- Older tests that assumed exactly two published units now read the published count.
- `npm run e2e`: `smoke ok: 7 pages at 4 widths` and `journey ok: 12 steps`. The journey runs at phone size (390 × 844, touch).
  - It moves the simulated clock three hours between the buy and the sell.
  - It checks cash, holdings, cost basis and realized gain to the cent, before and after a reload.
  - It confirms that XP and the lesson frontier do not change with trading.
- `npm run curriculum:validate`: 0 errors, 0 warnings.
- axe-core: 0 WCAG 2.1 AA violations on 11 screens, including order review and the chart with markers open.

**Migration and backup**
- No database schema change. Learner records gain `tips` and `orders`, filled in by `fresh()` and `migrate()`.
- The content version moves from 2 to 3 for Unit 3.
- Run `npm run backup` before deploying, as for every release.

**Still open** (see `docs/LAUNCH_CHECKLIST.md`)
- Units 4–80.
- A human review of Unit 2's lengthened distractors and of Unit 3's time-sensitive figures.
- Everything listed under Phase 6.

## Liquid Glass design language (2026-12-10)

A design-system refinement. It changes no market engine code, no financial calculations, no curriculum content and no dependencies. See `docs/DESIGN_SYSTEM.md`.

**What changed**
- `styles.css`
  - Glass, edge, depth, radius and motion tokens.
  - Six hard-coded surface colours replaced by tokens.
  - One raised-glass recipe.
  - A floating blurred nav and popovers, with `@supports` fallbacks.
  - Glossy buttons that spring when pressed.
  - Segmented controls.
  - The masked progress ring.
  - Lesson and quiz states.
  - The pass badge.
  - Earned achievements.
  - Fallbacks for reduced motion, reduced transparency, higher contrast and forced colours.
- `app.js` (interface only)
  - The nav is built once and its glass indicator slides between pages.
  - Entry motion plays only when the view changes, never on the 30-second refresh.
  - Chart slots fade and wipe in after a range or chart-type change.
  - The quiz has a progress bar.
  - Passed results get a `win` class.
  - The tip "Got it" buttons are now named "Got it, dismiss tip: …", so the name starts with the visible text. This fixes a pre-existing axe `label-content-name-mismatch` (WCAG 2.5.3).

**Verified**
- `npm test`: 132 pass, 0 fail.
- `npm run e2e`: smoke on 7 pages at 4 widths, and the 12-step journey.
- `npm run curriculum:validate`: 0 errors and 0 warnings.
- `npm run build-model`: OK.
- axe (WCAG 2.0/2.1 A and AA): 0 violations on home, learn, markets, the stock page, portfolio, profile, a lesson and a quiz with feedback, at 390, 820 and 1280px.
- Pixel-measured text contrast: 1,213 visible text boxes on 7 screens at 390 and 1280px, all at least 4.5:1 (3:1 for large text). axe alone cannot judge contrast on glass; it reports these as "incomplete".
- Forced colours emulated: borders, the outline on the active nav link and the ring text all stay visible.
- A browser check that:
  - the nav pill lines up with the active link (within 1px) after navigation and after a resize;
  - entry motion does not replay on a redraw of the same view;
  - the chart re-reveals after a range change.

**Not done or not verified**
- "Spring modals": the app has no modal dialogs, so there was nothing to animate. The account panels still open without motion.
- Reduced transparency and `prefers-contrast: more` are built but not rendered, because Chromium cannot emulate them here.
- Scroll performance with the blurred fixed nav has not been measured on a real older iPhone.

## Achievement celebration (2026-12-10)

**What it does**
- When an action earns a new achievement, a floating glass toast appears. Its gold medal springs in and throws six sparks once.
- It appears top right on desktop and tablet, and just above the bottom nav on phones.
- It sits inside a polite live region that is created once at startup, so screen readers announce it.

**Behaviour**
- It closes by itself after 6 seconds, but pauses while the pointer is over it or it has keyboard focus.
- It has a 44px dismiss button.
- It never appears on sign-in, on reload or on the 30-second refresh, because only an action that changes the earned set triggers it.
- Several new achievements at once are shown in a staggered stack.
- With reduced motion, it appears and disappears without movement.

**Where the code lives**
- `app.js`: `call()` compares the earned achievements before and after each action, and `celebrate()` shows the toast.
- `styles.css`: the `.toasts` and `.ach-toast` styles.

**Verified**
- `e2e/journey.js` asserts that passing lesson 1 shows "First lesson passed" and that it can be dismissed.
- A browser check at 390px (full motion) and 1280px (reduced motion) confirmed:
  - 0 axe violations;
  - it stays while hovered;
  - it does not reappear after a reload.

## Curriculum batch 1: Units 6–15 (2026-12-10)

**What was done**
- Published Units 6–15 in the compact tier (10 lessons, 8+ quiz questions per lesson, 20-question exam), each at its
  own content version in `PUBLISHED_IN` so `migrate()` keeps learners' places without giving placeholder credit.
- Units: Inflation and the Economy; Financial Goals and Time Horizons; Understanding Debt and Credit; Retirement
  Accounts and Long-Term Planning; Building Your Personal Financial Plan; How Financial Markets Work; Stock Markets and
  Exchanges; Understanding Stocks; Bonds and Fixed Income; ETFs and Mutual Funds.
- Added the compact tier to the validator, new formulas (`payment`, `loanInterest`, `ratio`, `diff`, `product`,
  `weighted`, `fvSeries`; existing formulas unchanged) and a shared source library (`curriculum/sources.js`) whose new
  entries were each confirmed by web search.
- Course 1 (Units 1–10) is now fully written. The skip-test tests now follow the first course that still has
  unwritten lessons.

**Verified**
- `npm test`: 134 pass, 0 fail. `npm run curriculum:validate`: 0 errors, 0 warnings.
- `npm run e2e`: smoke ok (7 pages × 4 widths), journey ok (12 steps). `npm run build-model` runs clean.

**Remaining:** Units 16–80. See `docs/CURRICULUM_PROGRESS.md`.

## Development update: IRS sources, skipping, progress, capital, Markets (2026-12-12)

**What was done**
1. Unit 70 (Taxes and Investing) now takes every figure from IRS.gov pages (tax years 2025 and 2026 stated in the
   lesson), with source links and a "last checked" date shown under each lesson. 17 IRS.gov links returned HTTP 200.
2. Skip lesson is back: confirm first, no XP, no completion or mastery credit, saved in `lskip`, shown as Skipped,
   reopenable. Unit exams still need every lesson passed, and skipping stays within one unit at a time.
3. Learn shows curriculum progress as passed / in progress / skipped / not started / not yet available, and groups the
   80 units into 8 stages with per-stage progress. The "more units are being written" placeholder is gone.
4. Progressive simulated capital: $1,000 to start, level rewards to $50,000, credited once each, history kept. Older
   accounts keep their $10,000.
5. Market of the Day moved to Markets, with why it matters, a related lesson, an optional question and source links.
6. Markets lists 90 real Nasdaq-listed companies (checked against Nasdaq Trader's directory of 2026-12-11) plus the six
   fictional practice companies, all with simulated prices; search, sector and AI filters, watchlist, charts, trading.
   The offline model (`npm run build:model`) bundles the catalog too.

**Verified**
- `npm test`: 183 pass, 0 fail. `npm run curriculum:validate`: 0 errors, 12 warnings (exam question-type mix).
- `npm run e2e`: smoke (7 pages × 4 widths, no sideways scroll, touch targets), journey (12 steps), stepper, check,
  live, premium, chartdraw, theme, profile, engage, skip, markets (390, 820 and 1366px): all ok.
- `npm start` serves `/` with HTTP 200.
- Home's "Your progress" card counts lessons passed and notes lessons in progress or skipped, matching Learn.

## Pre-launch readiness (2026-12-12)
- Audit (`docs/AUDIT_REPORT.md`), fixes C1–C2, H1–H7, M1–M6, L4; findings T1–T3 from testing.
- Added: landing page, in-app legal pages, onboarding, feedback and bug reports, client error reports, privacy-conscious analytics, admin dashboard, owner tools, production hardening (WAL, logs, gzip, shutdown, rate limits).
- `npm test`: 205 pass, 0 fail (new: `security.test.js`, `beta.test.js`, `production.test.js`).
- `npm run e2e`: 14 suites ok, including `e2e/launch.js` (15 scenarios at 390, 820, 1440).
- axe-core: no WCAG A/AA violations on landing, legal, onboarding, feedback and admin pages, Dark and Light.
- Docs: legal drafts, beta plan, feedback tracking, beta release checklist, marketing drafts (not published), master checklist restructured.
