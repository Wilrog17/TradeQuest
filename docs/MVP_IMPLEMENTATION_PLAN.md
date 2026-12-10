# TradeQuest MVP implementation plan

This plan turns the six-phase roadmap from the product and technical audit into milestones. Phases run in order. Each phase lives on its own branch, stacked on the previous one, so any phase can be rolled back by dropping its branch. Nothing is merged into `main` without review.

All trading stays simulated. No real-money trading, brokerage connection, deposit or withdrawal is ever added.

## Branches

| Phase | Branch | Based on |
|---|---|---|
| 1 Simulated markets and trading | `claude/mvp-phase1-simulated-markets` | `main` |
| 2 Curriculum progression safeguards | `claude/mvp-phase2-progression-safeguards` | Phase 1 |
| 3 Learning journey | `claude/mvp-phase3-learning-journey` | Phase 2 |
| 4 UI/UX polish | `claude/mvp-phase4-ui-polish` | Phase 3 |
| 5 Account completeness | `claude/mvp-phase5-accounts` | Phase 4 |
| 6 Public-release readiness | `claude/mvp-phase6-release-readiness` | Phase 5 |

CI (`.github/workflows/quality-checks.yml`) runs on pull requests into `main`. A stacked pull request into a phase branch does not get CI, so every phase summary reports the local test runs.

## Phase 1: Simulated markets and trading

| # | Milestone | Depends on |
|---|---|---|
| 1.1 | Deterministic simulated price engine (`sim.js`): prices move every minute, a year or more of daily history, intraday points, same quote and candle format as the other providers, status `SIM`. Works in Node and in the browser. Becomes the default provider; `demo` stays available unchanged. | none |
| 1.2 | Ticker collisions: fictional tickers get a `.TQ` suffix (for example `SOLR.TQ`), companies are marked fictional, `migrate()` maps old holdings and watchlist entries, and the licensed provider refuses to start while symbols are fictional. | none |
| 1.3 | Trading core: share quantities, cost basis and average price per holding, a trade record returned by every trade, portfolio reset that starts a new round. Existing holdings get their cost basis backfilled. | 1.2 |
| 1.4 | Server: `trades` table written in the same transaction as the learner record, deleted with the account; endpoints for chart ranges, trade history, portfolio performance and reset. | 1.1, 1.3 |
| 1.5 | Interface: company detail page with chart ranges and an order panel (quantity, preview, confirmation, result); portfolio page with holdings gains and losses, performance chart, trade history and reset; prices refresh automatically. | 1.4 |
| 1.6 | Clickable model (`build-model.js`) keeps working with the new features. | 1.5 |
| 1.7 | Tests for every new rule, browser check at 390, 820 and 1440 px, phase summary, pull request. | all |

## Phase 2: Curriculum progression safeguards

| # | Milestone | Depends on |
|---|---|---|
| 2.1 | Units without written content award no XP, no exam credit, no daily-goal credit and no rank. Their one-question exam becomes ungraded practice or is removed. | Phase 1 |
| 2.2 | Skip tests may not skip a published unit. Courses with published units need the real unit exam (placement through the exam). | 2.1 |
| 2.3 | Migration of existing learner records. **Decision needed** (see below). | 2.1, 2.2 |
| 2.4 | Regression tests for both bypasses found in the audit. | 2.1–2.3 |

## Phase 3: Learning journey

| # | Milestone | Depends on |
|---|---|---|
| 3.1 | Learn page: phases collapsed, units without content grouped as "coming soon", the current unit open, a short mobile layout. | Phase 2 |
| 3.2 | Progress measured against published lessons. | 3.1 |
| 3.3 | Fix Unit 1's three validator warnings (Foundational question counts). | none |
| 3.4 | Unit 2: nine more lessons and a 40-question exam, written to the validator's standard. **Human review needed before publishing.** | 3.3 |
| 3.5 | Streaks with rest days (no penalties, no pressure mechanics). | Phase 2 |

## Phase 4: UI/UX polish

| # | Milestone |
|---|---|
| 4.1 | Inline SVG icon set replacing text symbols. |
| 4.2 | Separate success, error and information messages. |
| 4.3 | Readable chart labels; chart colour and change indicator agree. |
| 4.4 | Touch targets of at least 44 px; a tablet layout. |
| 4.5 | First-visit welcome; developer notes removed from learner pages. |
| 4.6 | Subscription page hidden or reworded until payments exist. |
| 4.7 | Escaping for every value inserted into the page; one stylesheet without duplicate rules. |
| 4.8 | Automated browser smoke tests (Playwright) at phone, tablet and desktop sizes. |

## Phase 5: Account completeness

| # | Milestone | Notes |
|---|---|---|
| 5.1 | Change password, change email | Needs current password. |
| 5.2 | Password-confirmed account deletion | |
| 5.3 | Data export (JSON download of the learner's record and trades) | |
| 5.4 | Age handling and sign-up validation fixes; stop storing data that is not needed | |
| 5.5 | Password reset and email verification | **Needs an email provider** (external, possibly paid). The flows can be built against a development mailer that writes to the server log, but they are not complete until a real provider is chosen and configured. |

## Phase 6: Public-release readiness

| # | Milestone | Notes |
|---|---|---|
| 6.1 | Rate limiting stored in the database and keyed correctly behind a proxy | Trusting `X-Forwarded-For` is opt-in configuration (`TRUST_PROXY`), because trusting it without a proxy lets anyone fake their address. |
| 6.2 | Security headers on every response, HSTS and Secure cookies on HTTPS | |
| 6.3 | Fonts served from the app instead of Google | Font licences (SIL OFL) allow this. |
| 6.4 | Remove the committed ZIP archives | |
| 6.5 | Backup script and health endpoint | Hosting, scheduled backups and monitoring services are **human decisions**. |
| 6.6 | Draft privacy policy, terms and accessibility review | Drafts only. **Legal review is required** before publishing; it cannot be done by this project. |

## Decisions that will stop work and be asked

| When | Decision | Recommended default |
|---|---|---|
| Phase 2 | What happens to XP, exam credit and rank already earned through placeholder units or the legacy skip test? Removing it changes learner records. | Keep lesson progress, stop counting placeholder exams toward rank and achievements from now on, and keep the XP already earned (no learner loses points). |
| Phase 3 | Unit 2 is financial teaching content. Who reviews it for accuracy before it is published? | Publish only after your review; until then it stays `draft`. |
| Phase 5 | Which email provider (for example Postmark, Amazon SES, Resend)? | Build against a log-only development mailer; choose the provider later. |
| Phase 6 | Hosting platform, whether it sits behind a proxy, backup storage, monitoring service. | Keep everything configuration-driven and off by default. |
| Phase 6 | Legal review of privacy policy and terms, especially for learners aged 13–17. | Required before any public release. |

## Definition of done for each phase

- `npm test` passes and `npm run curriculum:validate` has no errors.
- New rules have tests; bugs fixed have regression tests.
- The app is checked in a real browser at phone, tablet and desktop sizes.
- A phase summary lists the work, the files changed, the tests run, and what remains open.
