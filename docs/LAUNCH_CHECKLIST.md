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
| Curriculum: 80 units published | ⏳ | **15 of 80 units published (150 of 800 lessons).** Units 1–5 full tier; Units 6–15 compact tier (see `docs/UNIT_STANDARD.md`). Next is Unit 16, Index Funds and Market Benchmarks. Progress: `docs/CURRICULUM_PROGRESS.md` |
| Unit 2: review the distractors that were lengthened to pass the answer-length check | 👤 | About 105 options; some now read as obviously wrong |
| Unit 2 and Unit 3: yearly check of figures that change | 👤 | Tax brackets, FICA wage base, FDIC/NCUA limits, Federal Reserve SHED figures |
| Unit 2 lesson 9: add the FTC identity-theft page to its sources | 👤 | See Phase 6 |
| Manual screen-reader pass (VoiceOver, NVDA) | 👤 | axe-core passes; a person must still check |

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
