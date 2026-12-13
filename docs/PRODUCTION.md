# Running TradeQuest in production

This is the infrastructure recommendation and runbook for the closed beta. **Nothing has been deployed, no hosting
account exists, and nothing has been purchased.** Choosing a host, a domain, an email provider and off-site backup
storage, and paying for any of them, are the owner's decisions. Status: *implemented and tested locally*; **not
production-configured**.

## Owner's choice for the closed beta: Oracle Cloud Always Free

On 2026-12-12 the owner chose a free host: an Oracle Cloud Always Free VM, with Caddy for HTTPS, systemd, a daily backup timer and off-machine copies in Object Storage. **Exact steps: `docs/DEPLOY_ORACLE.md`. Scripts: `deploy/oracle/`.** It's written and checked on Ubuntu 24.04, but not yet run on a real Oracle VM. The backup, restore, monitoring and security notes below apply there too. Render, below, remains the documented paid alternative.

**Public portfolio demo (separate from the beta): Render Free with `DEMO_MODE=1`.** One-click private sandboxes with no personal details; the free plan's temporary disk is acceptable only because every sandbox is disposable. **Steps, audit and hosting comparison: `docs/DEPLOY_DEMO_RENDER.md`. Blueprint: `render.yaml`.**

**No-card alternative: your own computer + Tailscale Funnel.** For a small closed beta with no card at all, TradeQuest can run on the owner's own computer, with a public HTTPS link from Tailscale Funnel. The site is up only while that computer is on and awake. **Exact steps: `docs/DEPLOY_HOME_TAILSCALE.md`. Setup helper: `tools/home-setup.js`** (tested on Linux; Funnel not yet run with TradeQuest).

## Alternative: Render (evaluated 2026-12-12, not deployed)

**Recommendation:** one Render web service on a paid **Starter** instance, plus a 1 GB persistent disk, on the free Hobby workspace plan. This fits the code as it is today:
- one Node process
- SQLite in WAL mode on a disk
- no build step and no runtime dependencies

No alternative host was found compelling enough to switch. A small VM costs about the same or less but leaves patching, TLS and restarts to the owner. Other container hosts with volumes have the same single-instance limits.

### What Render's documentation says, and what it means for TradeQuest

Sources (Render docs, read through search results on 2026-12-12; render.com could not be opened directly from this environment):
- [Persistent Disks](https://render.com/docs/disks)
- [Deploying on Render](https://render.com/docs/deploys)
- [Blueprint spec](https://render.com/docs/blueprint-spec)
- [Pricing](https://render.com/pricing)
- [Workspace plans changelog](https://render.com/changelog/updated-plans-for-render-workspaces)
- [Web Services](https://render.com/docs/web-services)
- [Health Checks](https://render.com/docs/health-checks)
- [Setting your Node.js version](https://render.com/docs/node-version)
- [SSH and Shell access](https://render.com/docs/ssh)

Rows marked *(not confirmed)* weren't found in Render's docs during this review. Check them before relying on them.

| Render behaviour | Consequence here |
|---|---|
| Disks attach only to **paid** services | The free instance can't be used: it has no disk, so the database would be lost on every deploy. The server refuses to start in production without `DB_FILE`. |
| A service with a disk runs **one instance** and gets **no zero-downtime deploys**: the old instance stops before the new one starts | Expect a short outage (seconds to a minute) on each deploy. Deploy at quiet times. One instance is plenty for a beta. |
| The disk is **not available during the build or pre-deploy command** (they run on separate machines), or to one-off jobs. Cron jobs are separate services, so they presumably can't see it either *(not confirmed)* | Nothing may touch the database at build time; the build is only `npm ci --omit=dev`. Schema changes run when the server starts, which is already how `server.js` works. Don't plan on a Render cron job running the backup. |
| Only files under the **mount path** persist | `DB_FILE` and `BACKUP_DIR` must both be under the mount path (`/var/data` below). |
| Automatic **disk snapshots every 24 hours, kept 7 days**, restorable from the dashboard | This is the main automatic backup. It is on the same provider and region, so it isn't an off-site copy. |
| On shutdown Render sends SIGTERM, then SIGKILL after the shutdown delay (default 30 s; the docs say it can't be changed for services with a disk) | The server exits within 10 s of SIGTERM (`server.js`): it stops accepting connections and lets requests in flight finish. That is inside the 30 s limit. WAL mode keeps the database consistent even after a hard stop. |
| HTTPS: managed TLS certificates for the `onrender.com` address and for custom domains. HTTP is redirected to HTTPS *(redirect not confirmed)* | Set `TRUST_PROXY=1` so the server sees HTTPS through Render's proxy. Cookies are `Secure` and HSTS is sent in production regardless. |
| Render sets `PORT` (default 10000) and expects the app to bind to 0.0.0.0 | `server.js` reads `PORT` and listens on all interfaces, so nothing else is needed. |
| The Node version comes from `NODE_VERSION`, which takes precedence over a `.node-version` file. Render's own default is Node 24 | Set `NODE_VERSION=22` to match CI (`.node-version` already says 22). `node:sqlite` needs no flag on Node 22.13 or later (`package.json` engines `>=22.13`); `NODE_VERSION=22` resolves to the latest 22.x. |
| Health checks are TCP by default. An HTTP health-check path can be set; it must return 2xx/3xx within 5 s | Set the path to `/health`, which queries the database. |
| Dashboard Shell and SSH are available for paid web services. The docs mention ephemeral shell instances | **Check on first deploy that the Shell sees the disk** (`ls /var/data`). `npm run backup`, `tools/restore.js` and `npm run admin` depend on it. If the Shell can't see the disk, use SSH to the running instance, and rely on Render snapshots for backups. |
| Logs: stdout and stderr shown in the dashboard *(retention per plan not confirmed)* | `server.js` writes one JSON line per event. Logs leave out request bodies, emails, passwords and tokens. Check how long Render keeps logs before relying on them. |

### Estimated monthly cost (dated 2026-12-12; verify every figure on render.com/pricing before purchase)

| Item | Price found | Notes |
|---|---|---|
| Hobby workspace | $0 | Compute is billed separately. Includes a small number of custom domains (Render's comparison table says 2). |
| Starter web service | about $7 a month | Billed by the second. The smallest paid instance; free instances can't have disks. |
| Persistent disk, 1 GB | $0.25 per GB per month | A beta database plus 14 backups fits well under 1 GB. Increasing the size later causes no downtime. |
| **Render total** | **about $7.25 a month** | |
| Domain name (optional) | varies by registrar | The free `*.onrender.com` address works for a closed beta. |
| Off-site backup storage (optional, recommended before public launch) | usually cents a month at this size | Needs an account with a storage provider: an owner decision. |
| Email provider (needed for self-service password reset) | many have free tiers | Not connected. Until then, use `npm run admin -- reset-link`. |

**Not done: no account opened, nothing purchased, nothing deployed.**

### Production environment variables (complete list, from `grep process.env` and `market.js`)

| Variable | Value on Render | Secret? | Notes |
|---|---|---|---|
| `NODE_ENV` | `production` | No | Turns on production checks, Secure cookies and HSTS, and stops dev-only email logging. |
| `DB_FILE` | `/var/data/tradequest.db` | No | Required in production, or the server refuses to start. Must be under the disk's mount path. |
| `APP_URL` | `https://<service-name>.onrender.com` or your domain | No | Used in password-reset and email-confirmation links. No trailing slash needed. |
| `TRUST_PROXY` | `1` | No | Render's proxy sets `X-Forwarded-For` and `X-Forwarded-Proto`. |
| `NODE_VERSION` | `22` | No | Read by Render to choose Node. It pins Node 22 to match CI (`package.json` engines only says `>=22.13`). |
| `ADMIN_TOKEN` | 64 random hex characters | **Yes** | Optional: the admin dashboard is off unless set (minimum 24 characters). Generate with `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"`. Enter only in the Render dashboard. |
| `BACKUP_DIR` | `/var/data/backups` | No | Used by `npm run backup`. On the same disk: it protects against bad updates, not against losing the disk. |
| `MARKET_PROVIDER` | `sim` (or leave unset) | No | Must stay `sim`. The licensed provider is blocked in code while practice companies are fictional, and needs a paid data licence. |
| `PORT` | **Do not set** | No | Render provides it. |
| `HOST` | **Do not set** | No | Render needs the app on all interfaces. `HOST=127.0.0.1` is for a reverse proxy on the same machine (the Oracle setup). |
| `MARKETDATA_TOKEN`, `MARKET_LICENSE_CONFIRMED`, `MARKET_DATA_MODE` | **Do not set** | `MARKETDATA_TOKEN` would be | Only for a future licensed data provider, which needs owner approval and a licence. |

Never put secrets in git or in a committed `render.yaml`. Enter them in the service's Environment settings in the dashboard.

### Exact deployment steps (for the owner, when approved; not carried out)

1. **Before deploying:** make sure `npm test`, `npm run e2e` and `npm run curriculum:validate` pass on the commit, and that the GitHub Actions run for that commit is green.
2. **Create the service.** In the Render dashboard: New, then Web Service, then connect the GitHub repository, then choose the branch to deploy. That should be `main` after the owner merges; do not deploy from a development branch for real users.
3. **Settings:**
   - Runtime: Node.
   - Region: nearest to testers.
   - Build command: `npm ci --omit=dev`.
   - Start command: `node server.js`.
   - Instance type: Starter.
   - Health check path: `/health`.
   - Auto-deploy: off for the beta, so deploys happen only when you choose.
4. **Disk:** Advanced, then Add Disk: name `data`, mount path `/var/data`, size 1 GB.
5. **Environment:** add the variables from the table above. Generate `ADMIN_TOKEN` locally and paste it in; don't store it anywhere in the repository.
6. **Deploy.** Wait for the log line `TradeQuest started` with `production: true` and `db: /var/data/tradequest.db`.
7. **Check:**
   - `https://<service>.onrender.com/health` returns `{"ok":true}`.
   - The site loads over HTTPS.
   - Open the service's Shell and run `ls /var/data`: `tradequest.db` must be listed. If it isn't, the Shell isn't on the running instance; use SSH instead (see the table above).
   - Sign up with a test account, then run `npm run admin -- mark-test <email>` from the Shell.
   - Do a lesson and a practice trade.
   - Open `/admin` with the token.
8. **Restart test:** use Manual Deploy to redeploy the same commit, then sign in again with the test account. Progress must still be there. That proves the database is on the disk.
9. **Custom domain (optional):** add it under Settings, Custom Domains, create the DNS records Render shows, wait for the certificate, then change `APP_URL` and redeploy.
10. **Monitoring:** point an uptime monitor at `/health`. That is an external account, so it is an owner decision.

### Deploying an update, and rolling back

1. Run the tests and confirm CI is green for the commit.
2. **Back up first:** in the service's Shell run `npm run backup`. It writes to `/var/data/backups` and keeps 14 copies. Also note the date of the latest automatic Render snapshot.
3. Deploy (Manual Deploy, latest commit). Expect a short outage, because services with a disk stop before restarting.
4. Check `/health` and sign in with the test account.
5. **Rollback:**
   - Redeploy the previous commit from the service's Events or Deploys list.
   - Schema changes are additive: columns and tables are only added, and `migrate()` upgrades learner records on read. So older code still runs against a newer database.
   - Restore data only if the update damaged it: use the steps in the next section, or restore a Render disk snapshot from the dashboard. Restoring a snapshot loses everything written since that snapshot was taken.

## Backups and restore

- **Automatic (Render):** a disk snapshot every 24 hours, kept 7 days, restorable in the dashboard. Same provider and region.
- **Manual:** `npm run backup` from the service Shell (with `DB_FILE` and `BACKUP_DIR` set as above). It writes
  `tradequest-<time>.db` and keeps the newest 14. Run it before every deploy.
- **Off-site copy: not set up.** Render cron jobs can't see the disk, so an off-site copy needs either an external
  storage account plus a small upload step, or downloading a backup by hand. Both are owner decisions.
- **Restore from a Render snapshot (whole disk):** dashboard, the service's Disks section, choose a snapshot, then
  restore. Everything written since the snapshot is lost.
- **Restore one backup file** (`tools/restore.js`). The server must not be running while the file is swapped, so
  the restore runs before the server starts:
  1. Take a fresh backup first (`npm run backup` in the Shell). This makes the current state recoverable too.
  2. Change the Start Command to
     `node tools/restore.js /var/data/backups/tradequest-<time>.db && node server.js`, then deploy.
  3. The tool:
     - checks the backup (it opens, passes `PRAGMA quick_check` and has the users table);
     - moves the current database and its `-wal`/`-shm` files to `tradequest.db.before-restore-<time>` (nothing is
       deleted);
     - copies the backup into place;
     - writes a `.restored` marker.
     Because of the marker, a later restart skips the restore rather than overwriting newer data.
  4. Check `/health` and a login, then set the Start Command back to `node server.js`.
  5. Off Render (any machine where you can stop the server), run the same command with the server stopped.
- `production.test.js` covers both tools:
  - it takes a backup while trades are being written, restores it and logs in;
  - it checks that `tools/restore.js` keeps the old files, refuses a missing or corrupt backup, and doesn't restore
    the same backup twice.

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
