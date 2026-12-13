# Sensitive data inventory (2026-12-12)

Written from the code (`server.js`, `analytics.js`, `core.js`, `mailer.js`) by the engineering review. It is **not** a legal assessment. A lawyer needs to review it together with the draft privacy policy (`docs/legal/PRIVACY_POLICY_DRAFT.md`) before launch, especially because learners aged 13 to 17 are accepted.

TradeQuest collects **no** of the following:
- real names or phone numbers
- postal addresses
- payment details
- bank or brokerage credentials
- government IDs
- location data
- device fingerprints
- third-party tracking or advertising identifiers

No analytics or monitoring SDK is loaded, and no third party receives data. No email provider is connected, so in production no email leaves the server.

## What is stored

| Data | Where | Who it concerns | Kept for | Deleted with account? | Notes |
|---|---|---|---|---|---|
| Email address | `users.email` | every account | until deletion | yes | Used to sign in and for reset links. Shown to the owner only through owner tools, not on the admin dashboard (that shows account numbers). |
| Password hash and salt | `users.hash`, `users.salt` | every account | until deletion | yes | scrypt (N=16384). The password itself is never stored or logged. |
| Date of birth | **not stored** | — | — | — | Checked at signup only. Adults: nothing kept. Ages 13–17: only `adult_on`, the date they turn 18. Under 13: refused, and no email, password or birth date is stored. |
| `adult_on` (date turning 18) | `users.adult_on` | learners aged 13–17 | until deletion | yes | Empty for adults. Reveals approximate age: treat as sensitive. |
| Learning progress, simulated portfolio, preferences | `users.state` (JSON) | every account | until deletion | yes | Lessons, quiz results, XP, simulated cash and holdings, watchlist, theme. No free text. |
| Simulated trades | `trades` | every account | until deletion | yes (cascade) | Simulated money only. |
| Sessions | `sessions` (SHA-256 of the token) | signed-in users | 7 days; expired rows removed at the next sign-in | yes (cascade) | Cookie is HttpOnly, SameSite=Lax, and Secure in production. |
| Reset and verify links | `tokens` (SHA-256 of the token) | users who asked for one | 1 hour (reset), 24 hours (verify), single use | yes (cascade) | The link carries the token after `#`, so it isn't sent to the server or written to logs. |
| Verified flag, created date, test-account flag | `users.verified`, `users.created`, `users.is_test` | every account | until deletion | yes | |
| Activity days | `seen(user_id, day, name)` | every account | until deletion | yes (cascade) | Feature names only. No IP address, device, page address, timing or content. |
| Feedback and bug reports | `feedback.text` and others | users who send it | until deletion or owner cleanup | yes (cascade) | **Free text: a learner may type personal information.** Shown to the owner on the admin dashboard next to an account number. |
| Error reports | `errors` (newest 1,000) | anyone who hits an error | rolling 1,000 rows | not linked to an account | Browser error text is cut to 300 characters, with tokens and email addresses replaced. Other free text in an error message isn't filtered. |
| Abuse-limit records | `attempts(key, t)` | anyone making sign-in, sign-up, reset, feedback, error-report or admin requests | 10 minutes; also cleared at server start | not linked; expires in 10 minutes | Keys hold an **IP address**, the **email typed in a failed sign-in**, or an account number. Disclosed in the in-app privacy page. |
| Under-13 cookie | `tq_age` browser cookie | people refused at signup | 1 day | — | Value `1` only. |
| Server logs | host log stream (stdout) | anyone | the host's log retention | no | One JSON line per event, with request id, route, status and duration. They never contain request bodies, emails, passwords or tokens. The host itself may record IP addresses in its own access logs: check the host's terms. |
| Backups and snapshots | `BACKUP_DIR` (14 copies); Render daily snapshots (7 days, if Render is used) | everyone | as long as each copy | **no: deleted accounts remain until the copy rotates out** | Must be disclosed. Retention is an owner decision; see the privacy draft. |
| Public demo sandboxes (`DEMO_MODE=1` only) | `users` with `demo=1`, plus their trades, sessions and feedback | demo visitors | `DEMO_TTL_HOURS` (default 24), or until the free host restarts | yes (cascade) | No personal details: a random `demo-…@demo.invalid` address, a random unusable password hash, no date of birth. Feedback free text can still hold whatever a visitor types. See `docs/DEPLOY_DEMO_RENDER.md`. |
| Theme (local) | browser `localStorage` (`tq-theme`) | every visitor | until cleared | — | Not sent anywhere except saved on the account. |

## Access

- **Owner (admin dashboard):** the dashboard is off unless `ADMIN_TOKEN` is set.
  - The token is sent only in a request header, compared in constant time, and limited to 20 wrong attempts per address per 10 minutes. The admin page is never cached.
  - It shows aggregate numbers, feedback, and error reports by account number.
- **Owner (server shell):** `tools/admin.js` can print reset links and mark test accounts. Anyone with shell or database access can read everything above, so access to the host account must be protected (strong password, two-factor sign-in).
- **Learners:** each learner can export their own data (`export`) and delete their account; deletion needs the current password.

## Review findings (this pass)

| Finding | Status |
|---|---|
| Privacy page said only "no IP address" (true for analytics) and didn't mention the 10-minute abuse-limit record with IP and email | **Fixed:** disclosed on the in-app page and in the draft policy |
| Old abuse-limit rows could outlive 10 minutes on a quiet server | **Fixed:** also cleared at start. Tested |
| Email addresses could reach the error table through browser error text | **Fixed:** replaced with `[email]`. Tested |
| Foreign keys are on (`PRAGMA foreign_keys=ON`), and deletion cascades to sessions, trades, tokens, activity and feedback | Verified by tests in `security.test.js` and `beta.test.js` |
| Password reset needs email, and no provider is connected | Open: owner decision. Until then, `npm run admin -- reset-link` |
| scrypt cost N=16384 is the Node default | Open: consider raising it before public launch, upgrading each hash at next sign-in |
| Feedback is free text, and minors may type personal details | Open: the legal review should cover this. Consider a "don't include personal information" hint on the form |

No new high-risk issue was found in this review. That is an engineering self-review, **not** an external security assessment or penetration test, and neither has taken place.

## Needs legal review (not decided by engineering)

1. COPPA: the under-13 refusal flow and the one-day cookie.
2. State student-privacy and minor-privacy laws, for learners aged 13–17.
3. Whether to accept non-US users (GDPR or UK GDPR).
4. Data-retention periods: backups, snapshots, feedback, logs.
5. Feedback free text from minors.
6. Final privacy policy and terms wording. Everything in `docs/legal/` is a **draft** and not legally approved.
7. Educational disclaimer, and the "not investment advice" wording.
