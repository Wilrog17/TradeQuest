# TradeQuest pre-launch audit

Audit date: 2026-12-12. Branch `claude/markets-curriculum-milestone` at `ac29003` (also pushed to `claude/advisor-opus-82pyfq`).
The Resolution column says Planned until a fix lands, then names the commit and test.

## Baseline before any change

| Check | Result |
|---|---|
| `npm test` (Node test runner) | 183 pass, 0 fail |
| `npm run e2e` (Playwright, 13 suites) | all pass: smoke (7 pages × 4 widths), journey (12 steps), stepper, check, live, premium, chartdraw, theme, profile, engage, skip, markets, polish |
| `npm run curriculum:validate` | 0 errors, 12 warnings (exam question-type mix) |
| Dependencies | none (`package.json` has no dependencies); the browser tests use the Playwright that is installed on the machine |
| Payload | first `state` response 108 KB uncompressed (42 KB of it is the 96 quotes); app.js 108 KB, styles.css 71 KB, served uncompressed |
| Request time (local) | `state` 14–24 ms, `quotes` 13 ms, signup 930 ms (scrypt), 50 concurrent `state` requests 690 ms in total |

## Architecture as built

- **Server:** `server.js`, a Node 22 `http` server with no framework. Static files have a fixed allow-list. API: `POST /api/<action>` with a JSON body. `GET /health`.
- **Storage:** SQLite through `node:sqlite`. Tables: `users` (the learner state is a JSON column), `sessions`, `trades`, `tokens`, `attempts`. Columns are added in place on start-up. The file path comes from `DB_FILE`, default `./tradequest.db`.
- **Rules:** `core.js` holds every learning, XP, trading and capital rule as pure functions (`act`, `view`, `migrate`). The browser uses the same file in the offline model.
- **Market:** `sim.js` is a deterministic simulator for all 96 companies. `market.js` also has a demo provider and a licensed MarketData.app provider, which is off.
- **Front end:** `app.js` (one-page app with hash routes), `lessons.js` (stepper and activities), `charts.js` and `styles.css`.

## Findings

Severity follows the brief: Critical, High, Medium, Low, Enhancement.

### Critical

| # | Finding | Area | Evidence | Resolution |
|---|---|---|---|---|
| C1 | The database defaults to a file next to the code. On a host with an ephemeral filesystem (most container and PaaS platforms) every deploy would delete every account. Nothing warns about this. | Database, hosting | `createServer(dbFile = process.env.DB_FILE \|\| path.join(__dirname,'tradequest.db'))` | Fixed: in production the server refuses to start without `DB_FILE` and logs the path (`server.js`). Persistence across restarts is tested in `production.test.js`, and the host requirement is in `docs/PRODUCTION.md`. |

| C2 | Found while testing: `return login(...)` inside `try` was not awaited. If loading prices failed during signup, login or a password reset, the rejected promise escaped the error handler and **crashed the whole server**. | Reliability | Unawaited async return in `server.js` | Fixed: `return await login(...)`, plus an `unhandledRejection` logger. Tested in `production.test.js` (a failing market gives a 500 with a reference, and the server stays up). |

No critical security hole was found: no account takeover, injection or cross-user access path (see Security below).

### High

| # | Finding | Area | Evidence | Resolution |
|---|---|---|---|---|
| H1 | In production there is no way to recover a forgotten password. No email provider is connected, so reset reports "not available". Beta testers who forget their password are locked out. | Accounts | `mailer.js`: `available: !production` | Mitigated: `npm run admin -- reset-link <email>` prints a single-use, one-hour link (`tools/admin.js`). Tested in `production.test.js` (works once, ends old sessions). An email provider is still 👤. |
| H2 | Drill XP has no limit. Repeating drills gives unlimited XP, levels, achievements and simulated capital (all $50,000 in a few hundred answers). | Rewards integrity | `drillSubmit`: `s.xp+=5` on every correct answer | Fixed: XP for the first 10 correct drills a day (`DRILL_XP_DAILY`). Later answers still count for missions and achievements. Earlier XP is not taken back. Tested in `production.test.js`. |
| H3 | The sign-in rate limit counts every signup, login and reset from one IP together: 20 in 10 minutes. A class or office behind one address would be locked out of signing up. | Accounts, beta | `limited(clientIp(req))` with `MAX_TRIES = 20` | Fixed: separate limits for failed logins per email (10), all logins per IP (100), signups per IP (30), resets per IP (10) and account changes per user (10). Tested in `release.test.js` (30 signups from one address pass). Trade-off: a guesser can lock one email for up to 10 minutes. |
| H4 | SQLite runs in rollback-journal mode with no busy timeout. `npm run backup` (`VACUUM INTO`) while the server writes can return `SQLITE_BUSY`, which surfaces as a 500 error. | Database reliability | No `journal_mode` or `busy_timeout` set | Fixed: WAL mode and a 5 s busy timeout. `production.test.js` takes a backup during 20 concurrent trades: no failures. |
| H5 | The Terms draft is out of date. It says every company is fictional with a `.TQ` ticker and that no paid plan exists. Markets now lists real Nasdaq names, and Premium ($4.99/month) is described in the app. | Legal | `docs/legal/TERMS_OF_SERVICE_DRAFT.md` | Fixed (draft): Terms rewritten for real Nasdaq names at simulated prices, Premium $4.99/month not on sale in beta, all 80 units free. Plain-language summaries are shown in the app at #terms, #privacy and #disclaimer, also when signed out. Lawyer review still required: 👤⚖️. |
| H6 | There is no feedback or bug-report channel, no error reporting, no usage measurement and no admin view. A beta could not be run or learned from. | Beta | None exist | Fixed (beta scope): in-app feedback and bug reports (#feedback, with error reference), client error reports with tokens stripped, daily feature counts without IP, device or URL, test-account exclusion, and a protected admin dashboard at /admin (ADMIN_TOKEN). Tested in `beta.test.js` and `security.test.js`. |
| H7 | Visitors who are not signed in land straight on a sign-up form, with no explanation of what TradeQuest is, its disclaimers or its legal pages. | Landing, trust | `render()` shows `#auth` when there is no session | Fixed: signed-out visitors see a landing page explaining lessons, the simulated market, Free and Premium, and who it is for, with the disclaimer and legal links. Checked at 390 and 1440 px with no overflow. |

### Medium

| # | Finding | Area | Resolution |
|---|---|---|---|
| M1 | Responses are not compressed: 108 KB of JSON per state call and 250 KB of static assets on a phone connection. | Performance | Fixed: gzip for JSON over 1 KB and for text files (cached), with `Vary: Accept-Encoding`. Fonts are left as they are. Tested. |
| M2 | No structured logs. Errors go to `console.error` with no request id, route or time, which makes production faults hard to trace. | Reliability | Fixed: JSON log lines (`logLine`), `X-Request-Id` on every response, the reference id shown on 500s, and an `errors` table. Tested. |
| M3 | No graceful shutdown. On a deploy, SIGTERM kills the process with requests in flight and the database open. | Reliability | Fixed: SIGTERM/SIGINT stop new connections and let requests in flight finish, then close the database and exit (10 s cap, inside Render's 30 s). (2026-12-12: the code didn't actually close the database, though its comment said so; it does now. Checked by hand with SIGTERM.) Unhandled rejections are logged. |
| M4 | CI runs only on `main` and `curriculum-infrastructure`, so development branches are never checked, and the browser tests never run in CI. | Testing | **Fixed (2026-12-12):** CI runs on `claude/**`. A second job installs the pinned Playwright 1.63.0 from a clean `npm ci`, installs Chromium and runs all 15 browser suites, including axe. No retries; bash `pipefail`; screenshots uploaded on failure. Green on GitHub Actions (see the final report). |
| M5 | `.env.example` is out of date ("fictional practice companies", "before real symbols are added in Phase 3"). | Docs | Fixed. |
| M6 | There is no restore procedure or restore test for backups. | Database | Fixed: restore steps in `docs/PRODUCTION.md`. The restore is tested in `production.test.js`. |
| M7 | Teenagers aged 13–17 can create accounts with no parental notice. Premium describes a monthly price with no guardian step. Possibly in scope: state teen-privacy laws, the UK Age Appropriate Design Code, app-store rules. | Legal, minors | Documented in `docs/legal/MINORS_REVIEW.md` for counsel. In the app: signup notes that under-18s should ask a parent or guardian, and Premium cannot be bought. Decisions on guardian consent remain: 👤⚖️. |
| M8 | Wrong-answer options in Units 1–24, 39–56 and 66–74 were lengthened to pass an answer-length check and may read as obviously wrong. Units 49–56 had joke options. | Curriculum quality | **Fixed (2026-12-12).** Real scope: a scan flagged 249 questions (166 padded, 84 joke), **not "about 12" as an earlier report said** (12 was the validator warning count). 183 wrong options were rewritten across 53 unit files, plus 5 knowledge checks. 77 remain flagged, and spot-checks show these are mostly natural (short correct answers, realistic wrong beliefs). Correct answers and question order are unchanged. The validator now rejects throwaway options. All explanations were re-checked. Details: `docs/CURRICULUM_VERIFICATION.md`. A finance-educator review is still outstanding. |
| M9 | No automated accessibility scan runs in the test suite (axe-core is not installed). Earlier passes were manual. | Accessibility | **Fixed (2026-12-12):** `e2e/a11y.js` checks axe WCAG A/AA rules on 17 screens in dark and light at 390 and 1280 px (68 checks), runs a keyboard-only journey with focus-ring checks, and checks reduced motion. It runs in CI. It found and fixed two light-theme contrast problems and unfocusable admin tables. The 2026-12-12 manual note claiming "Dark and Light" was wrong: it ran in Dark only, and has been corrected. **No professional accessibility review has taken place.** |

### Low

| # | Finding | Resolution |
|---|---|---|
| L1 | scrypt uses Node's defaults (N=16384). OWASP suggests a higher cost for scrypt. | Outstanding; recommended with rehash-on-login (`docs/PRODUCTION.md`). |
| L2 | Signup says "That email already has an account", so whether an email is registered can be discovered (rate limited). | Accepted: common practice, documented. |
| L3 | The client sends its time-zone offset with each request (±14 h), so a learner could nudge which day counts for their own streak. It affects only their own streak. | Accepted. |
| L4 | Profile says "Higher ranks need Analyst Desk research, which is not built yet". | Fixed: "More ranks will open in a future update." |
| L5 | The "Tested out of a course" achievement can no longer be earned, because every unit is written; it is hidden unless already earned. | Accepted, documented (product decision 👤). |
| L6 | Session lifetime is a fixed 7 days. There is no list of active devices. | Accepted for beta. |

### Enhancement

- Premium "investment challenges" and "advanced scenarios" are listed as planned on Plans.
- Personal learning statistics with charts (earlier request, never started).
- Live or delayed market data (needs a paid licence).

## Found and fixed during testing (2026-12-12)

| ID | Finding | Severity | Status |
|---|---|---|---|
| T1 | Lesson passes and quiz completions from the app were never counted in analytics: the app submits a check one answer at a time (`quizAnswer`), and only `quizSubmit` was counted. Found by `e2e/launch.js`. | Medium | Fixed in `server.js`; covered by `e2e/launch.js` |
| T2 | On phones, achievement toasts appeared at the bottom, on top of a check's "See your result" button, until dismissed. Caused a flaky `e2e/check.js` failure. | Medium | Fixed: phone toasts now sit at the top; full e2e chain passes |
| T3 | `npm run admin -- stats` failed on a database from before the beta tables (`no such column: u.is_test`). | Low | Fixed: one additive `schema()` used by the server and the tool; `beta.test.js` covers it |
| T4 | New landing page: squeezed into the 180px nav column on desktop, and its legal links picked up the fixed tab-bar style on phones. Caught in screenshots before commit. | — | Fixed before commit |

## Area-by-area verification

| Area | What was checked | Result |
|---|---|---|
| Curriculum | 80 units, 800 lessons, validator, every lesson has screens and a 5+ question check, exams 20 questions | Verified by `curriculum.test.js` and the validator (0 errors). Counts on Learn come from data (`progress.test.js`). |
| Lesson flow | stepper, resume, knowledge check gating, skip, exam gate | Verified: `e2e/stepper.js`, `e2e/check.js`, `e2e/skip.js`, `skip.test.js` |
| XP and rewards | lesson 20, exam 50, drill 5, missions, levels, streaks, achievements, capital | Verified by unit tests. H2 found. |
| Trading | cash, holdings, average cost, realized and unrealized P/L, history, performance, idempotent orders | Verified to the cent: `trading.test.js`, `e2e/journey.js` |
| Market data | all prices simulated and labelled; no invented financial figures or news for real companies | Verified: `catalog.test.js`, `e2e/markets.js` |
| Premium | server refuses Premium-only actions on Free; no payment code; `checkout` returns 501 | Verified: `test.js`, `e2e/premium.js` |
| Auth | scrypt, random 256-bit session tokens stored hashed, HttpOnly + SameSite=Lax cookies, Secure in production, reset and verify tokens stored hashed and single-use | Verified: `account.test.js`, `release.test.js` |
| Authorization | every learner query is scoped by the session's `user_id`; no endpoint takes a user id | Verified by reading every query; cross-user tests planned for Phase 4 |
| CSRF | API accepts only `application/json` POSTs (cross-site forms cannot send it; cross-site `fetch` needs a CORS preflight, which is never granted) and SameSite=Lax cookies | Verified by review; test planned |
| XSS | all dynamic text goes through `esc()`; CSP `default-src 'self'` with no inline scripts | Verified by review; CSP test exists |
| SQL injection | every query is a prepared statement with bound parameters | Verified by review |
| Secrets | none in the repository; `.env` is ignored; tokens only from the environment | Verified (`git grep` for keys) |
| Responsive | 390, 820, 1024 and 1440 px, no sideways scroll, 44 px touch targets | Verified: `e2e/smoke.js` |


## Final pre-publishing remediation (2026-12-12)

Changes, each committed and pushed to `claude/markets-curriculum-milestone`:
- **Curriculum:**
  - M8 fixed (above).
  - Validator: 0 errors, 0 warnings, down from 12 warnings: seven lessons got worked tables, and five judgment questions were relabelled Analytical.
  - Units 2–3 and Unit 70 figures checked on IRS.gov; the Additional Medicare wording was corrected and the 2027 limits added.
  - The Nasdaq list was re-checked (90/90).
  - FDIC, NCUA, SHED and Investor.gov claims could not be re-checked from this environment. Record: `docs/CURRICULUM_VERIFICATION.md`.
- **Testing and CI:**
  - Playwright and axe-core pinned as dev dependencies, with a lockfile and `.node-version`.
  - A browser job in GitHub Actions, and the accessibility suite (M9).
- **Hosting:** Render evaluated from its current documentation, with exact deployment, update and rollback steps (`docs/PRODUCTION.md`). Not deployed.
- **Restore:** `tools/restore.js` (tested). It safely restores one backup file on a host where the server can't be stopped while keeping a shell.
- **Privacy:**
  - The abuse-limit record (IP address, and the email typed in a failed sign-in, for 10 minutes) is now disclosed, and old rows are cleared at start.
  - Emails are redacted from browser error reports.
  - Inventory: `docs/SENSITIVE_DATA_INVENTORY.md`.
- **No new high-risk issue was found.** This was an engineering self-review: no external security assessment or penetration test has taken place.
- **Devices:** the real-device iPhone and iPad checklist is written (`docs/DEVICE_TEST_CHECKLIST.md`) but has not been carried out.
- **CI flake found and fixed:**
  - The browser job failed twice (runs for commits 5684f8b and 49ba40c) on the journey assertion "the price moved between the trades".
  - Cause: the test sold 3 simulated hours after buying, and the calm practice share FARM.TQ was on the same cent at that offset in about 6% of start times (369 of 6,236 sampled over a week).
  - Fix: the test now picks the first whole-hour offset from 3 h where the simulated price differs by at least 5 cents. The assertion itself is unchanged.
  - The new offset search found a valid sell time in all 6,236 sampled start times (the largest offset needed was 23 h, within its 72 h limit).
  - The live-price suite was checked the same way: no flat 40-second window in 6,236 samples.
