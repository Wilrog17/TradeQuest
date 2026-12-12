# Running TradeQuest in production

This is the infrastructure recommendation and runbook for the closed beta. **Nothing has been deployed.** Choosing a
host, a domain and an email provider, and paying for any of them, are the owner's decisions.

## Recommended setup for a closed beta (10–20 testers)

| Part | Recommendation | Why |
|---|---|---|
| Process | One Node 22.13+ process: `npm start` | No dependencies, no build step. One process is enough for hundreds of learners: about 15 ms per request locally |
| Database | **SQLite in WAL mode on a persistent volume** (`DB_FILE=/data/tradequest.db`) | Already built and tested. A single file is simple to back up and restore. Moving to Postgres would mean rewriting the data layer, which is not needed at beta scale |
| Host | Any host with a **persistent disk** that survives deploys: a small VM, or a container platform with an attached volume | Hosts with an ephemeral filesystem lose the database on every deploy. The server refuses to start in production unless `DB_FILE` is set, so the choice is never accidental |
| HTTPS | TLS terminated by the host or a reverse proxy, with `TRUST_PROXY=1` | Cookies become `Secure` and HSTS turns on automatically behind HTTPS |
| Backups | `npm run backup` daily (cron or the host's scheduler), with a copy of `BACKUP_DIR` kept off the machine | Consistent copy while the server runs (tested during writes) |
| Uptime | An external monitor polling `GET /health` every minute | Returns 200 when the process and database answer, 503 otherwise |
| Logs | stdout and stderr captured by the host | One JSON object per line, with a request id |
| Email | Not connected. Use `npm run admin -- reset-link <email>` for password help during the beta | Choosing a provider is the owner's decision (most have free tiers, but each needs an account) |

**When to move beyond SQLite:** if TradeQuest needs more than one server process (for example, thousands of learners
active at once), move to a managed Postgres. The data layer is `server.js` plus the `users.state` JSON column, so the
move is contained but not small.

## Environment variables

See `.env.example`. In production set at least `NODE_ENV=production`, `DB_FILE`, `APP_URL` and `TRUST_PROXY=1`
(behind a proxy). Secrets (`MARKETDATA_TOKEN`) go in the host's secret store, never in git.

## Deploying an update

1. Run the tests on the branch: `npm test`, `npm run e2e` and `npm run curriculum:validate`.
2. Back up: `npm run backup`.
3. Deploy the new code, then restart. On SIGTERM the server stops taking connections, finishes requests in flight and
   closes the database (at most 10 seconds).
4. Check `GET /health`, then sign in with a test account.

Schema changes are additive: new columns and tables are created on start-up, and existing rows are kept. Learner
records are upgraded on read by `migrate()` in `core.js`. No migration deletes data.

## Backups and restore

- **Backup:** `DB_FILE=/data/tradequest.db BACKUP_DIR=/data/backups npm run backup`. It writes
  `tradequest-<time>.db` and keeps the newest 14. Copy the directory somewhere else every day.
- **Restore:**
  1. Stop the server.
  2. Keep the current file aside: `mv /data/tradequest.db /data/tradequest.db.before-restore`. Also move any
     `tradequest.db-wal` and `tradequest.db-shm` files.
  3. Copy the chosen backup into place: `cp /data/backups/tradequest-<time>.db /data/tradequest.db`.
  4. Start the server and check `/health` and a login.
- `production.test.js` takes a backup while trades are being written, restores it and logs in, as evidence.

## Monitoring and errors

- **Health:** `GET /health` returns `{"ok":true}`.
- **Logs:**
  - Failed requests (5xx) and slow requests (over 2 s) are logged as JSON with `rid`, `route`, `status` and `ms`.
  - Logs never include request bodies, emails, passwords or tokens.
- **Request ids:**
  - Every response has an `X-Request-Id` header.
  - A server error shows the learner a reference id, so a bug report can be matched to the log line.
- **Error store:** server errors are also kept in the `errors` table (the newest 1,000) for the admin dashboard.
- **Hooks for a monitoring service:** the JSON log lines can be shipped as they are. No third-party monitoring SDK is
  included, because adding one is an owner decision with privacy implications.

## Owner tools

| Command | What it does |
|---|---|
| `npm run admin -- reset-link <email>` | Prints a one-hour, single-use password-reset link to send to a tester yourself |
| `npm run admin -- mark-test <email>` | Leaves an account out of the beta analytics |
| `npm run backup` | Consistent database backup |

## Security notes

- Passwords: scrypt with Node's defaults (N=16384, a 16-byte salt, a 64-byte key). Before public launch, consider a
  higher cost (N=2^15 or more), upgrading each hash when its owner next logs in.
- Sessions: random 256-bit tokens, stored as SHA-256 hashes. Cookies are HttpOnly, SameSite=Lax, and Secure over HTTPS.
  They last 7 days. Changing or resetting a password ends the other sessions.
- Rate limits: see the table in `server.js`. A failed-login limit per email means a guesser can lock one email out for
  up to 10 minutes. This is the accepted trade-off against password guessing.
- CSRF: the API accepts only JSON POSTs, and cookies are SameSite=Lax.
- Content Security Policy: `default-src 'self'`, with no inline scripts.
