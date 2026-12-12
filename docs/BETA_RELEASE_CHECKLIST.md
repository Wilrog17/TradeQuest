# Closed beta release checklist

Tick every line before the owner sends the first invite. **👤** = needs the owner (an account, a payment, a decision). **⚖️** = needs a lawyer. Everything else is done in the code and can be checked with the commands given.

## Code and tests (done on branch `claude/markets-curriculum-milestone`)

- [x] `npm test` passes (unit, API, security, persistence, beta analytics)
- [x] `npm run e2e` passes, including `e2e/launch.js`: the 15 beta scenarios at 390, 820 and 1440 px
- [x] `npm run curriculum:validate` reports 0 errors and 0 warnings (2026-12-12; distractor review M8 done)
- [x] Automated accessibility (`e2e/a11y.js`): axe WCAG A/AA on 17 screens in dark and light, keyboard-only journey, reduced motion (see `docs/ACCESSIBILITY_REVIEW.md`). Automated only: no professional review
- [x] Both GitHub Actions jobs (unit tests and curriculum; browser tests with Playwright and axe) pass on the branch
- [ ] Real-device pass on iPhone and iPad (`docs/DEVICE_TEST_CHECKLIST.md`), not yet carried out
- [x] No secrets in the repository; `.env.example` lists every setting without values
- [ ] 👤 Review and merge the branch (it is **not** merged into `main`)

## Hosting (see `docs/PRODUCTION.md`)

- [ ] 👤 Approve the host. Recommended: Render Starter instance + 1 GB disk, about $7.25/month as of 2026-12-12, verify before purchase. Nothing has been bought. Then follow the exact steps in `docs/PRODUCTION.md`
- [ ] 👤 Domain name (optional for a closed beta: Render's `onrender.com` address has HTTPS)
- [ ] 👤 Set the environment variables in the table in `docs/PRODUCTION.md` (`NODE_ENV`, `DB_FILE=/var/data/tradequest.db`, `APP_URL`, `TRUST_PROXY=1`, `NODE_VERSION=22`, `BACKUP_DIR`, and `ADMIN_TOKEN` as a secret)
- [ ] 👤 Set `ADMIN_TOKEN` to a long random value (`openssl rand -hex 32`); keep it in a password manager
- [x] Server refuses to start in production without `DB_FILE` (checked by hand: `NODE_ENV=production node server.js` logs an error and exits 1)
- [ ] 👤 Backups: confirm Render's daily disk snapshots appear; run `npm run backup` before each deploy; decide on an off-site copy; practise one restore (`tools/restore.js`) as described in `docs/PRODUCTION.md`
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
