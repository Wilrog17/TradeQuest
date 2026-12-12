# Master launch checklist

Everything between branch `claude/markets-curriculum-milestone` and a public launch. Updated 2026-12-12 (final pre-publishing remediation).

Five states, used exactly:
- **Implemented**: the code or document exists.
- **Tested**: automated tests or a recorded manual check cover it (the evidence column says which).
- **Production-configured**: set up and running on the real production host. **Nothing is production-configured: no host account exists and nothing has been deployed.**
- **Externally reviewed**: checked by someone outside this codebase (a lawyer, an accessibility tester, a security professional, a finance educator, a real-device tester). **Nothing has been externally reviewed.**
- **Outstanding**: not done yet (section 4), or waiting on an owner decision (section 5) or an outside reviewer (section 6).

Priority: **P0** blocks a closed beta · **P1** blocks a public launch · **P2** should be done before launch · **P3** later.

Related documents: `docs/AUDIT_REPORT.md` (findings), `docs/SECURITY_PRIVACY_RELEASE_CHECKLIST.md`, `docs/PRODUCTION.md` (hosting), `docs/BETA_RELEASE_CHECKLIST.md`, `docs/BETA_TEST_PLAN.md`, `docs/PHASE_LOG.md` (test history).

---

## 1. Completed and tested

| Item | Pri | Status | Evidence | Remaining | Depends on |
|---|---|---|---|---|---|
| Curriculum: 80 units, 800 lessons published; 5-question knowledge checks; unit exams | P0 | Tested | `curriculum.test.js`, `npm run curriculum:validate` (0 errors), `e2e/check.js` | — | — |
| Plain-language limits for every question, option and explanation; no longest-answer giveaway | P1 | Tested | Validator, `curriculum.test.js` | — | — |
| Calculation answer keys use the intended formula | P0 | Tested | Validator rejects swapped `share()`/`pctOf()` | — | — |
| Unit 70 uses IRS.gov figures with tax year and last-checked date; 2027 limits added | P1 | Tested | IRS pages compared by hand 2026-12-12 (`docs/CURRICULUM_VERIFICATION.md`) | Switch tables to tax year 2027 before the 2028 filing season | — |
| Distractor review (audit M8): 183 padded or throwaway wrong options rewritten; validator rejects throwaway options; 0 validator warnings | P1 | Tested | `docs/CURRICULUM_VERIFICATION.md`, `curriculum.test.js`, validator 0/0 | Finance-educator review (section 6) | — |
| Units 2–3 yearly figures checked on IRS.gov (FICA, 0.9% Medicare, seven rates, SE $400); Additional Medicare wording corrected | P1 | Tested | `docs/CURRICULUM_VERIFICATION.md` | FDIC/NCUA $250,000 and SHED 63% **not re-verified** (host blocked from this environment): a person must check | — |
| Nasdaq list re-checked: 90/90 tickers listed under the same name, normal standing | P1 | Tested | Directory downloaded 2026-12-12; `catalog.test.js` | Re-check just before launch | — |
| Lesson stepper, activities saved with the account, resumable | P0 | Tested | `e2e/stepper.js`, `test.js` | — | — |
| Checks and exams need every answer; partial submissions refused by the server | P0 | Tested | `e2e/check.js` | — | — |
| XP, levels, streaks, milestones, achievements, missions, weekly challenge | P1 | Tested | `test.js`, `engage.test.js`, `e2e/journey.js`, `e2e/engage.js` | — | — |
| Drill XP capped at 10 a day (audit H2) | P1 | Tested | `production.test.js` | Owner may change the cap (section 5) | — |
| Skip lesson: confirm, no credit, reopenable | P2 | Tested | `skip.test.js`, `e2e/skip.js` | — | — |
| Progressive simulated capital ($1,000 → up to $50,000), credited once, reset cannot farm it | P1 | Tested | `capital.test.js` | — | — |
| Simulated market engine, same prices for everyone, moving every 5 s | P0 | Tested | Golden-price test, `e2e/live.js` | — | — |
| 96 companies (90 Nasdaq-listed, 6 fictional), search, filters, watchlist | P1 | Tested | `catalog.test.js`, `e2e/markets.js`, launch journey step 8 | Re-check listings before launch (section 4) | — |
| Every price and trade labelled **Simulated**; no real money, brokerage or order routing anywhere | P0 | Tested | `e2e/journey.js`, launch journey step 7; no such code exists | — | — |
| Multi-share orders, retry-safe; cash, holdings, cost basis, realized gain exact to the cent | P0 | Tested | `e2e/journey.js` (12 steps), `test.js` | — | — |
| Interactive charts with trade markers; reduced-motion respected | P1 | Tested | `e2e/chartdraw.js`, `e2e/journey.js` | — | — |
| Plans: Free vs Premium at $4.99/month; 7-day preview with no payment; checkout returns 501 | P0 | Tested | `e2e/premium.js`, `security.test.js`, launch journey steps 14–15 | Billing is not built (section 5) | — |
| Premium features refused on Free by the server, explained in the UI | P1 | Tested | `test.js`, `e2e/premium.js`, launch journey step 15 | — | — |
| Appearance Dark/Light/System, saved with the account | P2 | Tested | `e2e/theme.js`, launch journey step 12 | — | — |
| Accounts: scrypt password hashing, hashed session tokens, verify and reset links, delete with password, data export | P0 | Tested | `test.js`, `release.test.js`, `security.test.js` | Email delivery (section 5) | — |
| Every private endpoint returns 401 without a session; one account can't read or change another's | P0 | Tested | `security.test.js` | — | — |
| CSRF (JSON-only, 415 otherwise), no CORS, malformed bodies → 4xx, SQL-looking input harmless, output escaped, strict CSP | P0 | Tested | `security.test.js` | — | — |
| Rate limits: 10 failed logins per email, 100 requests per IP, 30 signups per IP, plus account, reset, feedback, error and admin limits; survive restart | P0 | Tested | `release.test.js`, `beta.test.js` | — | — |
| Database: SQLite with WAL and busy timeout; data survives restart; backup during writes and restore | P0 | Tested | `production.test.js` | Off-machine copies (section 5) | Hosting |
| Server refuses to start in production without `DB_FILE` | P0 | Tested (manual) | `NODE_ENV=production node server.js` exits 1 with a clear message, 2026-12-12 | — | — |
| Structured JSON logs without bodies, emails or tokens; request ids; 500s give a reference; slow requests logged; graceful shutdown | P1 | Tested | `production.test.js` | Log retention at the host | Hosting |
| Gzip for text responses, with `Vary`; static file cache | P2 | Tested | `production.test.js` | — | — |
| `GET /health` checks the database | P0 | Tested | `production.test.js` | Uptime monitor | Hosting |
| Landing page for signed-out visitors, with disclaimer and legal links | P0 | Tested | Launch journey step 1 at 3 widths; axe; screenshots at 390 and 1440 | — | — |
| In-app Terms, Privacy, Disclaimers, About the beta (readable signed out) | P0 | Tested | axe on each page (signed out and in); screenshots | Lawyer review (section 6) | — |
| Onboarding card shown once, remembered | P1 | Tested | Launch journey steps 2 and 6 | — | — |
| Feedback and bug reports, with error reference; client error reports with tokens stripped | P0 | Tested | `beta.test.js`, launch journey step 16 | — | — |
| Privacy-conscious analytics (account + day + feature name only), test accounts excluded | P1 | Tested | `beta.test.js`, launch journey final check | — | — |
| Admin dashboard `/admin`: token-protected, rate-limited, off when no token, no emails shown, output escaped | P0 | Tested | `beta.test.js`; screenshots; axe | Set `ADMIN_TOKEN` (section 5) | Hosting |
| Owner tools: `reset-link`, `mark-test`, `unmark-test`, `stats` | P1 | Tested | `production.test.js` (reset-link), `beta.test.js` (mark-test); `stats` run by hand | — | — |
| 15 beta journey scenarios at 390, 820 and 1440 px, no sideways scroll, no console errors | P0 | Tested | `e2e/launch.js` | — | — |
| Automated accessibility: axe WCAG 2.0/2.1 A/AA on 17 screens × dark/light × 390/1280 px; keyboard-only journey with visible focus; reduced motion | P1 | Tested | `e2e/a11y.js` in CI; `docs/ACCESSIBILITY_REVIEW.md` (an earlier "Light" claim was corrected) | Screen-reader and real-device pass (section 6, `docs/DEVICE_TEST_CHECKLIST.md`) | — |
| Touch targets ≥ 44 px; no sideways scroll at 390/820/1024/1440 | P1 | Tested | `e2e/smoke.js`, `e2e/launch.js` | — | — |
| Phone toasts no longer cover a page's main button | P2 | Tested | Full `npm run e2e` chain passes (the overlap had caused a flaky failure) | — | — |
| Interface polish (skip link, password Show/Hide, back to top, lesson search, FAQ, print, confetti off with reduced motion) | P3 | Tested | `e2e/polish.js` | — | — |
| CI: unit tests + curriculum validation job, and a browser job (Playwright 1.63.0 + axe-core 4.14.1 pinned in `package.json`/lockfile, clean `npm ci`, no retries, screenshots uploaded on failure) | P1 | Tested | GitHub Actions runs listed in the final report | — | — |
| Single-file restore tool that runs before the server starts, keeps old files, never restores twice | P1 | Tested | `production.test.js` | — | — |
| Abuse-limit records (IP, failed-login email) disclosed, cleared at start; emails redacted from error reports | P1 | Tested | `production.test.js`, `beta.test.js`; `docs/SENSITIVE_DATA_INVENTORY.md` | Lawyer review of the policy | — |

## 2. Implemented but not fully tested

| Item | Pri | Status | Evidence | Remaining | Depends on |
|---|---|---|---|---|---|
| Admin dashboard numbers with real usage (retention cohorts, averages) | P1 | Implemented; unit-tested on small seeded data | `beta.test.js` | Read the numbers against a week of real beta use | Beta |
| Signal handling and graceful shutdown under a real process manager | P2 | Implemented; tested by closing the server in tests | `production.test.js` | Check on the chosen host | Hosting |
| Backups on the host | P0 | Implemented and tested locally | `production.test.js` | On Render: daily snapshots (7 days) are automatic; run `npm run backup` before each deploy; an off-site copy needs an owner decision (section 5) | Hosting |
| Login rate limiting behind a real reverse proxy (`TRUST_PROXY=1`) | P0 | Tested with a simulated proxy header | `release.test.js` | Check on the chosen host | Hosting |
| Glass surfaces on real iPhones and iPads (readability, scroll smoothness, Reduce Transparency) | P2 | Implemented; only checked in Chromium | Screenshots | Real-device check (section 6) | A device |

## 3. In progress

Nothing is in progress: every item started in this round is either in section 1 or 2, or listed below as outstanding.

## 4. Outstanding

| Item | Pri | Status | Evidence | Remaining | Depends on |
|---|---|---|---|---|---|
| Confirm FDIC/NCUA $250,000 coverage, the SHED 2025 figure (63%), and Investor.gov-sourced claims (stop orders, 401(k) basics) against their sites | P1 | Not done: hosts unreachable from this environment | `docs/CURRICULUM_VERIFICATION.md` | A person opens each source | — |
| Unit 2 lesson 9: add the FTC identity-theft source | P2 | Not done | — | Add and validate | — |
| scrypt cost review (audit L1) | P3 | Not done | — | Benchmark on the host | Hosting |
| Real-device pass on iPhone and iPad | P1 | Not done | `docs/DEVICE_TEST_CHECKLIST.md` (25 steps, results blank) | A person with the devices | A device |
| "Don't include personal information" hint on the feedback form (minors may type personal details) | P2 | Not done | `docs/SENSITIVE_DATA_INVENTORY.md` | Wording after legal review | Lawyer |
| Personal learning statistics with charts (earlier plan, Phase 6) | P3 | Not started | — | Build after the beta | Owner priority |
| Simulated investing challenges and advanced scenarios (earlier plan, Phase 7; listed as planned on Plans) | P3 | Not started | — | Build after the beta | Owner priority |
| Earlier plan Phases 8–10 (Premium review, polish, final QA): largely covered by this round, not tracked separately | P3 | Partly covered | This checklist | Close out or re-plan | Owner |
| Remove old zip files from git history | P3 | Not done | — | Needs a history rewrite: owner approval | Owner |

## 5. Requires your approval or decision 👤

| Item | Pri | Status | Remaining | Depends on |
|---|---|---|---|---|
| Review and merge this branch (**not merged into `main`**) | P0 | Waiting | Review the commits listed in the final report | — |
| Hosting: **owner chose Oracle Cloud Always Free** for the closed beta (2026-12-12). $0 within the Always Free limits (verify); a card is needed at signup; idle-reclamation risk is open (off-machine backups required). Scripts and guide written, **not yet run on a real VM**. Render remains the paid alternative | P0 | Owner to carry out | Follow `docs/DEPLOY_ORACLE.md` | Owner's Oracle account |
| Hosting, no-card alternative: own computer + Tailscale Funnel (`docs/DEPLOY_HOME_TAILSCALE.md`, `tools/home-setup.js`). $0, no card (verify Tailscale's plan); up only while the computer is on and awake; data stays on that computer. Helper tested on Linux; **Funnel not yet run with TradeQuest** | P0 (if chosen instead of Oracle) | Owner to choose and carry out | Follow the guide; back up off the computer before inviting | Owner's computer and Tailscale account |
| Off-machine backups: Oracle Object Storage bucket + write-only pre-authenticated URL (`docs/DEPLOY_ORACLE.md` step 8) | P0 | Owner to carry out | Create the bucket and URL; test with `tq.sh backup` | Hosting |
| Uptime monitor on `/health` | P2 | Waiting | Choose a service | — |
| `ADMIN_TOKEN` on the server | P0 | Waiting | `openssl rand -hex 32`; enter only in the host dashboard; store in a password manager | Hosting |
| Support email address (Support page, Privacy notice, contact link) | P0 | Waiting | Create; add to `docs/legal/SUPPORT.md` | — |
| Whether teens 13–17 may join the closed beta, and how guardian agreement is recorded | P0 | Waiting | Decide with legal advice | Lawyer |
| Pick and invite 10–20 testers (**none invited**) | P0 | Waiting | `docs/BETA_TEST_PLAN.md` | Everything above |
| Email provider and sending domain (verification and password-reset emails) | P1 | Waiting; until then `npm run admin -- reset-link` | Choose a provider | Budget |
| Payment provider and verified webhook for Premium (**no payment processing exists**) | P1 | Waiting | Explicit approval, then build and test | Lawyer, budget |
| Offer the 7-day preview at public launch? | P2 | Waiting | Decide | — |
| Drill XP daily cap (now 10) | P3 | Set to 10 | Keep or change | — |
| Live or delayed market data (paid licence; provider code exists, off) | P3 | Off | Decide; licence terms | Budget, lawyer |
| "Tested out of a course" badge is unearnable now that all units are published | P3 | Waiting | Retire or repurpose | — |
| Publish marketing (`docs/marketing/`, **nothing published**) | P1 | Waiting | Review and approve each piece | Launch decision |

## 6. Requires external professional review ⚖️

| Item | Pri | Status | Remaining | Who |
|---|---|---|---|---|
| Terms of Service draft | P0 | Draft | Review | Lawyer |
| Privacy Policy draft (COPPA, state teen-privacy laws, GDPR/UK if open to those users) | P0 | Draft | Review | Lawyer |
| Disclaimers (education-only, simulated trading, real company names at simulated prices) | P0 | Draft | Review, including use of real company names and tickers | Lawyer |
| Premium terms, cancellation and billing draft | P1 | Draft | Review before any billing | Lawyer |
| Minors review (13–17 accounts, guardian agreement, Premium for minors, app-store rules) | P0 | Draft | Review | Lawyer |
| Marketing claims and audience rules (FTC, platform policies on minors) | P1 | Draft | Review before publishing | Lawyer |
| Professional accessibility review: screen-reader pass (VoiceOver iPhone/Mac, NVDA Windows), keyboard, 200%/400% zoom. **None has taken place**; automated checks are not a substitute | P1 | Not done | Test | Accessibility tester |
| Curriculum accuracy review by a qualified finance educator | P1 | Not done | Spot-check across all 80 units | Finance educator |
| Security review / penetration test before public launch | P1 | Not done | Review | Security professional |

---

## Before each content release
1. Back up the database with `npm run backup`.
2. Validate: `npm run curriculum:validate` must show 0 errors.
3. Add the unit to `PUBLISHED_IN` in `core.js`.
4. Run `npm test` and `npm run e2e`.
5. Update the counts here and in `docs/PHASE_LOG.md`.

## Real-device checks (glass design)
- [ ] VoiceOver on a real iPhone and iPad: nav, lesson, quiz, order review.
- [ ] Windows High Contrast (forced colours) on a real device.
- [ ] Scrolling smoothness with the blurred floating nav on an older iPhone.
- [ ] Reduce Transparency and Increase Contrast on iOS/macOS: surfaces become opaque, strokes stronger.
