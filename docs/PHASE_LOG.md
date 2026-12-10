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
