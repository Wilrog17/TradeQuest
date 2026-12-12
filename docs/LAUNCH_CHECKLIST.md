# Master launch checklist

One list of everything between this branch and a public launch. Security and privacy details are in `docs/SECURITY_PRIVACY_RELEASE_CHECKLIST.md`, and test history is in `docs/PHASE_LOG.md`.

Status key:
- ✅ done and tested
- ⏳ in progress
- ❌ not started
- 👤 needs a person or an outside decision

## Product

| Item | Status | Notes |
|---|---|---|
| Simulated market engine v2, persistent and the same for every user | ✅ | Golden test for v1 prices; no jump at the epoch |
| Interactive charts with trade markers and company profiles | ✅ | Unit tests, e2e at 4 widths, axe |
| Multi-share orders, retry-safe | ✅ | Duplicate ids write one row, including in parallel |
| Portfolio: cost basis, realized and unrealized gains, analytics | ✅ | 12-step journey checks to the cent |
| Watchlists, fictional news, market tips linked to lessons | ✅ | |
| Every trading screen labelled simulated; no real money, brokerage or order routing | ✅ | No payment or brokerage code exists |
| Curriculum: 80 units published | ✅ | **80 of 80 units published (800 of 800 lessons).** Units 1–5 full tier; Units 6–80 compact tier (see `docs/UNIT_STANDARD.md`). Checkpoints after Units 60, 70 and 80 passed (152 tests, e2e, build:model). Source gaps listed in `docs/CURRICULUM_PROGRESS.md` must be closed before launch (Unit 70’s IRS gap was closed on 2026-12-12) |
| Plain-language limits enforced for every unit (question ≤ 110, option ≤ 60, explanation ≤ 220 characters; no longest-answer giveaway) | ✅ | `npm run curriculum:validate`, `curriculum.test.js` |
| Calculation answer keys use the intended formula | ✅ | Units 42–47 had 44 swapped `share()`/`pctOf()` answers; fixed in `889a915`, and the validator now rejects the swap |
| Units 1–24 and 39–48: review the distractors that were lengthened to pass the answer-length check | 👤 | Some may now read as obviously wrong. From Unit 49 the correct answer is trimmed instead where possible |
| Unit 2 and Unit 3: yearly check of figures that change | 👤 | Tax brackets, FICA wage base, FDIC/NCUA limits, Federal Reserve SHED figures |
| Unit 2 lesson 9: add the FTC identity-theft page to its sources | 👤 | See Phase 6 |
| Lessons: one screen per topic, practice activities, resumable progress | ✅ | Unit tests and `e2e/stepper.js` |
| Finished lesson activities saved with the account (other tabs, sessions and devices) | ✅ | `test.js`, `e2e/stepper.js` |
| Knowledge checks and exams require every answer before finishing | ✅ | Server refuses partial submissions; `e2e/check.js` |
| Rewards: lesson-complete card, levels, unit progress, milestones | ✅ | Unit tests and `e2e/journey.js` |
| Simulated prices move every 5 seconds, updated in place with a live candle | ✅ | Golden v1 prices unchanged; `e2e/live.js` |
| Live candle high/low match the server’s bar; MA 20 follows the live close | ✅ | `test.js`, `e2e/premium.js` |
| Chart opening: candles drawn left to right on first open; not replayed; none with reduced motion | ✅ | `e2e/chartdraw.js` |
| Appearance: Dark (default), Light, System; saved with the account and the browser; no flash on load | ✅ | `e2e/theme.js`; light screenshots of Home, Learn, Markets, Portfolio, Profile checked |
| Profile: collapsible Achievements (earned and progress), open state remembered; Career path on Profile | ✅ | `e2e/profile.js`, `e2e/check.js` |
| Home: welcome, Continue learning, progress, XP and level, streak, daily goal, Practice trading, missions | ✅ | `e2e/smoke.js`, `e2e/journey.js`; Watchlist stays in Markets, achievements in Profile |
| Touch targets 44px tall on phones (chart toggles, ranges, unit rows, links) | ✅ | Sweep at 390px of Home, Learn, a lesson, Markets, a chart, Portfolio, Profile and Plans |
| `npm start` serves the app | ✅ | Checked: `/` and `/theme.js` return 200 |
| Plans: Free and Premium, 7-day no-payment preview | ✅ | `e2e/premium.js`. No payment processing, no billing |
| Premium price shown as $4.99/month (Plans, locked cards), from one constant `PREMIUM_PRICE` in `core.js` | ✅ | `e2e/premium.js`, `test.js`. Display only: nothing can be charged |
| Extra practice drills (Premium): dividend yield, position sizing, portfolio weight; refused on Free by the server | ✅ | `test.js`, `e2e/premium.js` |
| Unit 70 (Taxes and Investing) uses IRS.gov figures, tax year stated, source links with a last-checked date | ✅ | 17 IRS.gov links returned HTTP 200 on 2026-12-12; `curriculum.test.js`. Tax figures change each year: re-check every January |
| Skip lesson: confirm first, no XP, completion or mastery credit, shown as Skipped, reopenable, saved with the account | ✅ | `skip.test.js`, `e2e/skip.js`. The unit exam still needs every lesson passed, and skipping stays within one unit at a time |
| Learn: curriculum progress as passed, in progress, skipped, not started, not yet available; units grouped into 8 stages with per-stage progress | ✅ | `progress.test.js`, smoke at 4 widths. The “more units are being written” placeholder is gone |
| Progressive simulated capital: $1,000 start, level rewards up to $50,000, each credited once, history kept, reset cannot farm it | ✅ | `capital.test.js` (7 tests). Older accounts keep $10,000. Drill XP is not capped, so drills also move learners toward capital rewards: 👤 decide whether to cap |
| Market of the Day lives on Markets, with why it matters, a related lesson, an optional question and source links | ✅ | `engage.test.js`, `e2e/engage.js`. Home links to it |
| Markets: 90 real Nasdaq-listed companies (tickers and names checked against Nasdaq Trader’s directory of 2026-12-11), search, sector and AI filters, watchlist, charts, simulated trading | ✅ | `catalog.test.js`, `e2e/markets.js` at 390, 820 and 1366px. Prices are simulated and labelled; no live, delayed or historical data |
| Re-check the Nasdaq company list before launch (delistings, ticker changes) | 👤 | Download `nasdaqlisted.txt` again and re-run `catalog.test.js` against it |
| Live or delayed market data for the Nasdaq companies | 👤 | Needs a paid data licence and your approval. The MarketData.app provider exists but is off |
| Interface polish: skip link, password Show/Hide, back to top, lesson search, FAQ, print stylesheet, success/error feedback, milestone confetti (off with reduced motion) | ✅ | `e2e/polish.js`; full e2e |
| Contact or support button | 👤 | Needs a real support address |
| Whether to offer the 7-day preview at launch | 👤 | Your decision |
| Payment provider and verified webhook for real subscriptions | 👤 | Needs your explicit approval; nothing is integrated |
| Investment challenges (Premium) | ❌ | Listed as planned on the Plans page |
| Advanced simulated market scenarios (Premium) | ❌ | Listed as planned; today’s Premium scenarios are the market-fall estimates on Portfolio |
| Visual refinement: solid cards, glass for feature and floating surfaces | ✅ | Screenshots at 390, 820 and 1440px; see `docs/DESIGN_SYSTEM.md` |
| Manual screen-reader pass (VoiceOver, NVDA) | 👤 | axe-core passes; a person must still check |
| “Tested out of a course” badge becomes unearnable once all 80 units are published (the skip test never opens) | 👤 | Product decision: retire or repurpose |

## Accounts, security and privacy

| Item | Status | Notes |
|---|---|---|
| Password hashing, sessions, reset and verify links, deletion with password | ✅ | Phase 5 |
| Security headers, CSP, self-hosted fonts, secure cookies | ✅ | Phase 6 |
| Rate limiting that survives restarts | ✅ | 👤 Decide whether to count only failed logins (see Phase 6) |
| Privacy policy and terms reviewed by a lawyer (COPPA, minors, education-not-advice wording) | 👤 | Drafts in `docs/legal/` |
| Email provider account and sending domain | 👤 | The development mailer only logs |

## Operations

| Item | Status | Notes |
|---|---|---|
| `GET /health` | ✅ | |
| `npm run backup` (SQLite VACUUM INTO, keeps 14) | ✅ | 👤 Off-machine copies needed |
| Hosting, domain and HTTPS | 👤 | Not chosen; nothing is deployed |
| Remove old zip files from git history | 👤 | Needs a history rewrite, so it was not done |
| Run `npm test`, `npm run e2e` and `npm run curriculum:validate` before every release | ✅ | All passing on `claude/markets-curriculum-milestone` |

## Before each content release
1. Back up the database with `npm run backup`.
2. Validate the new unit: `npm run curriculum:validate` must show 0 errors.
3. Add the unit to `PUBLISHED_IN` in `core.js`.
4. Run `npm test` and `npm run e2e`.
5. Update the unit and lesson counts here and in `docs/PHASE_LOG.md`.

## Liquid Glass design language (human checks)
- [ ] VoiceOver on a real iPhone and iPad: nav, lesson, quiz, order review.
- [ ] Windows High Contrast (forced colours) on a real device.
- [ ] Scrolling smoothness with the blurred floating nav on an older iPhone.
- [ ] Reduced transparency and Increase Contrast turned on in iOS or macOS settings: surfaces become opaque and strokes stronger.
- [ ] On a real iPhone and iPad: the home welcome, lesson-complete and knowledge-check start cards stay readable over the blurred background, and scrolling stays smooth.
- [x] Lesson activities are now stored on the server with the account, as well as in the browser.
