# Closed beta release checklist

Tick every line before the owner sends the first invite. **👤** = needs the owner (an account, a payment, a decision). **⚖️** = needs a lawyer. Everything else is done in the code and can be checked with the commands given.

## Code and tests (done on branch `claude/markets-curriculum-milestone`)

- [x] `npm test` passes (unit, API, security, persistence, beta analytics)
- [x] `npm run e2e` passes, including `e2e/launch.js`: the 15 beta scenarios at 390, 820 and 1440 px
- [x] `npm run curriculum:validate` reports 0 errors (12 warnings about question mix, audit item M8)
- [x] axe-core: no WCAG A/AA violations on the pages checked (see `docs/ACCESSIBILITY_REVIEW.md`)
- [x] No secrets in the repository; `.env.example` lists every setting without values
- [ ] 👤 Review and merge the branch (it is **not** merged into `main`)

## Hosting (see `docs/PRODUCTION.md`)

- [ ] 👤 Choose a host with a **persistent disk** and one always-on process (no paid service has been bought)
- [ ] 👤 Domain name and HTTPS
- [ ] 👤 Set `NODE_ENV=production`, `DB_FILE` (on the persistent disk), `TRUST_PROXY=1` if behind a proxy, `BACKUP_DIR`
- [ ] 👤 Set `ADMIN_TOKEN` to a long random value (`openssl rand -hex 32`); keep it in a password manager
- [x] Server refuses to start in production without `DB_FILE` (checked by hand: `NODE_ENV=production node server.js` logs an error and exits 1)
- [ ] 👤 Daily backup scheduled (`npm run backup`), and one restore practised from `docs/PRODUCTION.md`
- [ ] 👤 An uptime monitor on `/health`
- [ ] 👤 Log retention: the host keeps stdout/stderr for at least 14 days

## Accounts and access

- [ ] 👤 Owner and staff accounts marked as test accounts: `npm run admin -- mark-test <email>`
- [ ] 👤 Open `/admin` on the live site, sign in with the token, confirm the numbers load
- [ ] 👤 Password resets: until an email provider is chosen, the owner makes a reset link with `npm run admin -- reset-link <email>` and sends it to the tester directly

## Legal and trust

- [x] In-app plain-language Terms, Privacy, Disclaimers and About the beta, readable signed out
- [x] Full drafts in `docs/legal/`, each marked as a draft
- [ ] ⚖️ Lawyer review of the Terms, Privacy, Disclaimers, Premium terms and the minors review
- [ ] 👤 A support email address, added to `docs/legal/SUPPORT.md` and the Privacy notice
- [ ] 👤 Decide whether teens (13–17) may join this beta, and if so how guardian agreement is recorded (`docs/legal/MINORS_REVIEW.md`)
- [x] No payment processing exists; Premium can only be previewed free (`checkout` returns 501, tested)

## Beta operations

- [x] Feedback form, bug reports with error reference, client and server error log
- [x] Admin dashboard with test accounts excluded and no emails shown
- [x] Test plan, tester instructions and exit questions: `docs/BETA_TEST_PLAN.md`
- [x] Triage process and weekly summary template: `docs/BETA_FEEDBACK_TRACKING.md`
- [ ] 👤 Pick 10–20 testers (section 2 of the test plan)
- [ ] 👤 Send invites (**not done; the owner sends them**)

## On the day

- [ ] `curl https://<domain>/health` returns `{"ok":true}`
- [ ] Sign up as a new test account on a phone, finish lesson 1, make a trade, send feedback, see it in `/admin`
- [ ] Mark that account as a test account
- [ ] Take a backup before the first invite
