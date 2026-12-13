# TradeQuest public portfolio demo: audit, hosting decision and deployment

TradeQuest is one of four public demonstration sites for the owner's website-development business. This document covers:
- the audit of the repository;
- the hosting options compared, and the decision;
- the demo mode added for public visitors;
- configuration and environment variables;
- the exact Render dashboard steps, checks and rollback;
- a migration plan to PostgreSQL, written down for later and **not** implemented.

It is a portfolio demo, not a commercial financial product. Everything is simulated: no real money, no real market data, no brokerage.

## Status (2026-12-13)

| Item | State |
|---|---|
| Demo mode (`DEMO_MODE=1`): one-click private sandbox, demonstration data, demo bar, cleanup, limits | **Implemented and tested** (`demo.test.js`, `e2e/demo.js`) |
| Render Blueprint (`render.yaml`), Node version pin, health check | **Implemented and tested locally** (`deploy.test.js` starts the server with exactly these settings behind a simulated HTTPS proxy) |
| Full test suite | **Passing**: `npm test` 223/223, curriculum validator 0/0, every browser test (`npm run e2e`, now including `e2e/demo.js`) |
| Deployed on Render | **Not done.** The owner creates the service (steps below). Nothing has been deployed. |
| Live URL tested | **Not done.** Deployment is not complete until `e2e/demo.js` passes against the live URL. |
| Production-ready | For a **portfolio demo**: yes, once the live test passes. For real users with accounts: **no** (see "What this is not"). |

## 1. Audit

### What the application is

| Part | What it is |
|---|---|
| Frontend | Plain HTML, CSS and JavaScript with no framework and no build step: `index.html`, `app.js`, `pages.js`, `charts.js`, `lessons.js`, `theme.js`, `styles.css`, self-hosted fonts in `fonts/`. Admin page: `admin.html`, `admin.js`. |
| Backend | One Node.js 22 process using the built-in `node:http` server (`server.js`). It serves the static files above and a JSON API (`POST /api/<action>`), plus `GET /health`. |
| Rules | `core.js` holds every rule: lessons, knowledge checks, exams, XP, streaks, missions, simulated trading and capital. The rules are **server-authoritative**: the browser asks, the server decides and saves. |
| Market | `sim.js` and `market.js`. Simulated prices are computed from the time and a fixed seed, so nothing about prices is stored and a restart changes nothing. A licensed live-data provider exists but is off; turning it on needs a paid licence and the owner's approval. |
| Database | SQLite through Node's built-in `node:sqlite`, one file (`DB_FILE`). |
| Email | `mailer.js`. No provider is connected; in production no email is sent. |
| Build process | None for the app. `npm ci` installs only development tools (Playwright and axe-core, for tests). `build-model.js` builds a separate single-file offline model (see below). |
| Tests | `npm test` (Node's test runner, 223 tests); `npm run e2e` (Playwright browser tests at phone, tablet and desktop widths, including axe accessibility checks). CI runs both on every push. |

### Environment variables

| Variable | Purpose | Demo value |
|---|---|---|
| `NODE_ENV` | `production` turns on Secure cookies, HSTS and file caching | `production` |
| `PORT` | Listen port | set by Render |
| `HOST` | Listen address; only for a reverse proxy on the same machine | **unset on Render** |
| `DB_FILE` | SQLite file. Required in production or the server refuses to start | `/tmp/tradequest-demo.db` (temporary by design) |
| `TRUST_PROXY` | `1` behind a proxy that sets `X-Forwarded-For` and `X-Forwarded-Proto` | `1` |
| `APP_URL` | Public address, used only in password-reset and confirmation emails | not needed (no email in the demo) |
| `MARKET_PROVIDER` | `sim` (default) or a licensed provider | `sim` |
| `ADMIN_TOKEN` | Turns on `/admin`. Secret | **unset**: the admin dashboard is off |
| `BACKUP_DIR` | Where `npm run backup` writes | not used |
| `DEMO_MODE` | **New.** `1` turns on the public demo | `1` |
| `DEMO_TTL_HOURS` | **New.** Hours before a sandbox is deleted (1–168, default 24) | `24` |
| `DEMO_MAX_SANDBOXES` | **New.** Most sandboxes alive at once (default 2000) | `2000` |
| `NODE_VERSION` | Render only: Node version (also pinned in `.node-version`) | `22` |

No secret is needed for the demo, and none is in the repository or the Blueprint.

### Why it can't simply be a static website

A static host serves files and runs no code of yours. TradeQuest's full app needs a running server for all of this:

1. **Accounts and sessions.** Sign-up, login and sessions are checked on the server with HttpOnly cookies and scrypt password hashes.
2. **Server-authoritative rules.** Every lesson step, quiz answer, exam, XP award, mission and trade goes through `POST /api/...` and `core.js` on the server. The server stores the result. That is how progress can't be faked and quiz grading stays fair.
3. **Simulated trading records.** Trades are written to a `trades` table in the same transaction as the account's cash and holdings.
4. **Abuse limits.** Rate limits for logins, sign-ups and the demo are kept in the database.
5. **Market API.** Quotes, candles, news and company profiles are served by the server's simulator.
6. **Security headers.** CSP and HSTS are set on each response.

The repository does contain a **separate static build**: `node build-model.js` makes `tradequest.html`, a single-file "clickable model". It has the same screens and rules, runs entirely in the browser, keeps progress in that browser's `localStorage`, and has no accounts. It could be hosted on Cloudflare Pages for $0, but it does not demonstrate the server, the database or accounts. It is mentioned under "Optional extra" and was not prepared or tested for hosting.

### Features that need persistent storage

| Table | Holds | Needed for |
|---|---|---|
| `users` | Email, password hash, the learner's whole progress (one JSON `state`), flags (`verified`, `is_test`, new `demo`) | Everything a learner does |
| `sessions` | Hashed session tokens | Staying signed in |
| `trades` | Simulated trade history | Trade history, chart markers, portfolio performance |
| `tokens` | Hashed one-time links | Password reset, email confirmation |
| `attempts` | Recent attempts per key, kept 10 minutes | Rate limits |
| `seen` | "This account did X on day Y" | Beta analytics (feature usage by day) |
| `feedback` | Feedback and bug reports | Beta feedback |
| `errors` | Last 1,000 server and browser error messages | Admin error view |

For **real users**, all of this must survive restarts. For the **public demo**, every row belongs to a disposable sandbox, so losing it on a restart is expected and acceptable (see the decision below).

## 2. Hosting options compared (checked 2026-12-13)

| | **A. Render Free, one service, demo mode** (chosen) | B. Cloudflare Pages + Render Free + Supabase Free | C. Cloudflare Workers + D1 |
|---|---|---|---|
| Cost | $0 | $0 | $0 |
| Code changes | Small and additive: demo mode (flag, off by default) | **Major**: every database call becomes asynchronous Postgres; frontend split across origins | **Major**: rewrite the server as a Worker `fetch` handler, plus the same asynchronous rewrite for D1 |
| Data | Temporary: lost on restart, redeploy or sleep. Fine for disposable sandboxes; **not** for real accounts | Persistent in Supabase | Persistent in D1 |
| Cold start | About a minute after 15 minutes idle | Same Render cold start for every API call, so the Pages frontend loads fast but is unusable until the API wakes | None |
| Other risk | Render may restart free services at any time | **Supabase pauses free projects after a week of low activity**, so a rarely visited portfolio site would break until someone restores it. Cross-origin cookies (`SameSite=None`, CORS with credentials, CSP changes) weaken today's same-origin security and can be blocked by browsers' third-party cookie rules | **10 ms CPU per request on Workers Free.** Each password hash (scrypt) takes far longer, so sign-up and login would fail |
| Verdict | **Least expensive and least risky** | Not worth it for a demo | Not viable on the free plan |

### Why A

- **It runs the existing app as it is.** No database migration and no rewrite, so the existing tests keep covering what is deployed.
- **The demo doesn't need permanent storage.** Each visitor gets a private sandbox, which is meant to be thrown away. The brief says not to keep important production data on a temporary disk. The demo has none: no email, password or birth date is collected, and sandboxes are labelled as temporary.
- **The other $0 options are worse.** B needs a large rewrite and still has Render's cold start, plus Supabase's weekly pause. C can't run the password hashing within the free CPU limit.
- **Splitting the frontend gains nothing.** The Node server already serves the 8 static files with compression and caching, and a different origin would weaken cookie security.

**The trade-off you accept:** after 15 minutes without visitors, the next visitor waits about a minute while Render wakes the service. Render staff discourage pinging free services to keep them awake, so this setup doesn't do that. The way to remove the wait is a paid Render instance, which you must approve. Ideally, tell portfolio visitors that the first load can take up to a minute.

Sources:
- [Render: Deploy for Free](https://render.com/docs/free)
- [Render: Do Render apps sleep or have cold starts?](https://render.com/articles/do-render-apps-sleep-or-have-cold-starts)
- [Render community: keeping free services awake](https://community.render.com/t/cold-boot-start-of-the-server-for-first-request/15911)
- [Render: Setting your Node.js version](https://render.com/docs/node-version)
- [Render: Blueprint YAML reference](https://render.com/docs/blueprint-spec)
- [Supabase: Project pausing](https://supabase.com/docs/guides/platform/free-project-pausing)
- [Supabase: Pricing](https://supabase.com/pricing)
- [Cloudflare: Workers limits](https://developers.cloudflare.com/workers/platform/limits)
- [Cloudflare: D1 limits](https://developers.cloudflare.com/d1/platform/limits)

Two points were not confirmed in those sources:
- whether Render needs a payment card for a free web service;
- the exact behaviour of `autoDeployTrigger: "off"` and Blueprint sync. Check after creating the service that **Auto-Deploy** shows Off.

## 3. Demo mode (what visitors get)

Set by `DEMO_MODE=1`. With it unset (the default), the app behaves exactly as before; the tests check this.

- **Labels.**
  - A bar on every screen reads: "Portfolio demo · Simulated money and prices · No real trading or brokerage · Sandboxes are temporary (24 hours at most)". The start card says a sandbox also resets whenever the free server restarts, for example after about 15 minutes with no visitors.
  - The existing SIMULATED badges and notes on prices, the portfolio and capital remain.
  - Payments stay off (`checkout` answers "not available").
- **One-click sandbox.**
  - The landing page shows "Start the demo" instead of the sign-up form.
  - Each click creates a **private sandbox account** with a random, unusable address (`demo-…@demo.invalid`) and no usable password.
  - No email, password or date of birth is asked, so the demo collects no personal details. That also keeps the open question about testers aged 13–17 out of the demo's way.
- **Demonstration data, made by the real rules.** Each sandbox starts with:
  - lessons 1–3 read and passed through their real knowledge checks;
  - a watchlist;
  - four simulated trades over the past week at the simulator's own historical prices.

  So Home, Learn, Portfolio and the charts have something to show, and every number is consistent: the trades replay to the stored cash and holdings, which `demo.test.js` checks.
- **Visitors can't affect each other.**
  - There is no shared demo login. Each visitor has their own sandbox, reached only with their own HttpOnly session cookie.
  - The existing access rules apply: every query is scoped to the session's own account.
  - Tested in `demo.test.js` and in the browser in `e2e/demo.js`: two visitors, one trades, the other doesn't see it.
- **Account features in the demo.**
  - Sign-up, login, password reset, email confirmation, and email or password changes answer "turned off in this public demo". The code stays.
  - "End demo and delete sandbox" on Profile deletes the sandbox at once.
  - Downloading the sandbox's data still works.
- **Cleanup and limits.**
  - Sandboxes older than `DEMO_TTL_HOURS` are deleted at start, every hour, and before each new sandbox. Their trades, sessions and feedback go with them.
  - Real accounts are never touched; a test checks this.
  - At most `DEMO_MAX_SANDBOXES` sandboxes can exist at once.
  - At most 20 new sandboxes per network address per 10 minutes.
- **Stale sessions.** After a restart, sleep, deploy or cleanup, the sandbox is gone. The visitor's next action shows "Your demo sandbox was reset… Start a new one below" on the start screen. It never mentions logging in, which doesn't exist in the demo. `e2e/demo.js` tests this mid-visit.
- **Off on the demo:** the admin dashboard (no `ADMIN_TOKEN`), email, payments and live market data.

## 4. Configuration in the repository

| File | Purpose |
|---|---|
| `render.yaml` | Render Blueprint: one free web service on branch `claude/markets-curriculum-milestone`, **automatic deploys off** (you deploy a chosen commit by hand), `npm ci --omit=dev`, `node server.js`, health check `/health`, demo environment variables. No secrets. |
| `.node-version` | Node 22 (the server needs 22.13 or newer for `node:sqlite`). |
| `demo.js` | Builds a sandbox's demonstration data through the app's own rules. |
| `server.js` | Demo mode: `config`, `demoStart`, the cleanup timer and the demo rules above. Additive column `users.demo` (default 0; existing rows are kept). |
| `app.js`, `styles.css` | "Start the demo" panel, demo bar, sandbox Profile panel. |
| `demo.test.js`, `deploy.test.js`, `e2e/demo.js` | Tests (section 7). |

**Database migrations:** the only schema change is `ALTER TABLE users ADD COLUMN demo INTEGER NOT NULL DEFAULT 0`. It runs automatically at start when the column is missing, in the same additive style as the earlier columns. It is safe on an existing database: no row is changed and nothing is deleted. On the demo host the database starts empty every time.

## 5. Deploying: what you do in the Render dashboard

Nothing has been deployed. These steps are yours.

1. **Account.** Sign up at render.com, ideally with "Sign in with GitHub". If Render asks for a card, stop and decide; the free plan shouldn't charge it.
2. **Give Render access to the repository.** When asked, install Render's GitHub app for `Wilrog17/TradeQuest` only, not all repositories.
3. **Create the service from the Blueprint.**
   1. In the Render dashboard, choose **New**, then **Blueprint**.
   2. Pick the repository.
   3. Choose the branch **`claude/markets-curriculum-milestone`**. `render.yaml` is on that branch, not on `main`.
   4. Render shows the plan: **one web service, `tradequest-demo`, plan Free**, with the environment variables from `render.yaml`. Check that it says Free and that no variable asks for a secret.
   5. Apply.
4. **Wait for the first deploy.** The log should end with a line containing `"msg":"TradeQuest started"` and `"demo":true`. Render then checks `/health`.
5. **Note the address.** It appears at the top of the service page, normally `https://tradequest-demo.onrender.com`, or with a suffix if that name is taken.
6. **Quick check in your browser:**
   - Open `<address>/health`: it should show `{"ok":true}`.
   - Open the address and click **Start the demo**.
   - Look at Home, Learn, Markets, Portfolio and Profile.
   - Try it on your phone too.
7. **Full live test.** Either:
   - **On your computer,** with the repository and Node 22:
     ```
     npm ci
     npx playwright install chromium
     BASE_URL=https://<your address> node e2e/demo.js
     ```
     On Windows PowerShell, use `$env:BASE_URL="https://<your address>"; node e2e/demo.js`.
   - **Or send Claude the address.** This session's network blocks `onrender.com`, so Claude will ask to allow that exact host (you'll see an approval prompt), then run the same test. The test's browser and requests use this session's HTTPS proxy with certificate checks on. This was tried against an allowed HTTPS host, not against Render.

   **Only when this passes is the deployment complete.**

**Later deploys are manual, on purpose.**
- `render.yaml` sets `autoDeployTrigger: "off"`, so a push to the branch never changes the public site by itself. A deploy also resets every visitor's sandbox, because each one starts with an empty database.
- To update:
  1. Pick a commit whose GitHub Actions run is green.
  2. On the service page, choose **Manual Deploy**, then **Deploy a specific commit** (or **Deploy latest commit** if the latest is green).
  3. Run step 7 again.
- **Blueprint sync:** Render can also re-apply `render.yaml` when it changes on the branch. If the Blueprint's page shows an auto-sync setting, turn it off too, so configuration changes only go live when you choose. The exact name and location of this setting weren't verified here.

**Custom domain (optional):** add it under the service's **Settings**, then **Custom Domains**. Free-plan support for custom domains was not verified here.

## 6. Rollback

- **Fastest:** in the service's **Events** (or **Deploys**) list, pick the last good deploy and choose **Rollback**. Automatic deploys are off, so nothing replaces it until you deploy again.
- **Through GitHub:** `git revert` the bad commit on the branch, push, wait for CI to pass, then **Manual Deploy** that commit.
- **Take the demo offline:** choose **Suspend** in the service settings. Resume brings it back.
- **Turn demo mode off:** don't do this on Render's free plan. Without demo mode, real sign-up opens, and accounts would be lost on the next restart. Suspend the service instead.

Sandboxes are temporary by design, so a rollback loses nothing important. The demo has nothing to back up.

## 7. Testing

| Area | How | Result |
|---|---|---|
| Application startup | `deploy.test.js` starts `server.js` with `render.yaml`'s settings | Passes locally |
| Health check | `GET /health` → 200 `{"ok":true}` (`deploy.test.js`, `e2e/demo.js`) | Passes locally |
| Registration and login | In the demo: one-click sandbox; email-and-password routes refused (`demo.test.js`). Outside the demo: unchanged and covered by the existing suites | Passes |
| Database connectivity | `/health` runs a query; sandbox creation writes users and trades in one transaction | Passes |
| Portfolio | Demonstration holdings, the performance chart and trade history (`demo.test.js`, `e2e/demo.js`) | Passes |
| Simulated trading | Buy via the API and in the browser; isolation between visitors | Passes |
| Curriculum navigation | Lesson 4 read screen by screen and its check passed in the browser | Passes |
| Mobile responsiveness | 7 pages at 390, 820 and 1440 px wide: no sideways scrolling, demo bar visible (`e2e/demo.js`); the existing suites cover 4 widths | Passes |
| Backend API | Every main screen loads through the API; unknown routes return 404, bad input 400, demo-off routes 403 | Passes |
| Error handling | Friendly JSON errors; stale session returns to "Start the demo"; demo cap returns "busy" (503); rate limit returns 429 | Passes |
| Security and access | Separate sandboxes; HttpOnly, Secure, SameSite cookies through an HTTPS proxy; HSTS; CSP; admin off (404); no source, `.env`, database or config files served (`deploy.test.js`) | Passes |
| Accessibility | axe WCAG 2.0/2.1 A and AA on the demo landing, home and portfolio at three widths | No violations (automated only; not a professional review) |
| **Live URL** | `BASE_URL=… node e2e/demo.js` | **Not run: not deployed yet** |

### Not yet verified (needs the live service)

- **The per-network sandbox limit depends on Render's proxy.** The limit allows 20 new sandboxes per network address per 10 minutes, and it reads the visitor's address from the last `X-Forwarded-For` entry (`TRUST_PROXY=1`). If Render's last entry turns out to be Render's own proxy rather than the visitor, the limit becomes site-wide: a burst of more than 20 new visitors in 10 minutes would get "Too many demo sandboxes" (429) until the window passes. The live test can't tell these apart.
  - **How to check after deploying:** start the demo from two different networks, for example Wi-Fi and phone data, about 20 times in total within 10 minutes. If the second network is refused, tell Claude, and the limit will be keyed differently.
- **Whether a payment card is needed** for Render's free web service.
- **The cold-start time** on this service, and whether the first visitor after a sleep sees an error or just waits. `e2e/demo.js` waits up to 3 minutes for `/health` before it starts.

## 8. What this is not

- **Not a host for real users' accounts.** The free plan has no persistent disk. For a real beta, use `docs/DEPLOY_ORACLE.md` or `docs/DEPLOY_HOME_TAILSCALE.md`, a paid Render instance with a disk (`docs/PRODUCTION.md`), or the PostgreSQL plan below.
- **Not legal clearance.** The legal pages are still marked as drafts that a lawyer hasn't reviewed. The demo collects no personal details, but it still shows the draft legal pages.

## Optional extra: instant-loading static preview (not set up)

To avoid the cold start entirely, the single-file clickable model (`node build-model.js` makes `tradequest.html`) could also go on Cloudflare Pages for $0. It has the same screens and rules, keeps progress only in the visitor's browser, and has no accounts or server. You could link it as "Instant preview" next to the full demo. It is not prepared or tested for public hosting, and it doesn't yet show the demo bar. Ask if you want it.

## Plan for later: moving to PostgreSQL (not implemented)

This is only needed if TradeQuest ever needs persistent accounts on a host without a disk. It is a **major architecture change**, and it needs the owner's approval before any work starts.

1. **Why it is large.**
   - `node:sqlite` is synchronous, and every query in `server.js`, `analytics.js` and `tools/*` relies on that.
   - The trade and quiz path depends on nothing waiting between reading a learner's record and saving it (see the comment before the final `BEGIN` in `server.js`).
   - With an asynchronous Postgres client, that guarantee needs `SELECT … FOR UPDATE` inside a transaction, or a version column with retry.
2. **Steps.**
   1. Put a small database layer between the server and the database.
   2. Convert every call to `await`.
   3. Wrap each state change in a transaction that locks the user row.
   4. Run the whole test suite against both SQLite and Postgres (Postgres in CI through a service container) before switching.
3. **Schema mapping.**

   | SQLite | Postgres |
   |---|---|
   | `INTEGER PRIMARY KEY` | `bigint GENERATED ALWAYS AS IDENTITY` |
   | `BLOB` | `bytea` |
   | `REAL` | `double precision` (money is already rounded to cents) |
   | `WITHOUT ROWID` | ordinary table with the same primary key |
   | `INSERT OR IGNORE` | `ON CONFLICT DO NOTHING` |
   | `PRAGMA table_info` | `information_schema.columns` |
   | `VACUUM INTO` (backups) | `pg_dump` |

   Foreign keys with `ON DELETE CASCADE` map as they are.
4. **Data copy.**
   1. Write a one-off script that reads the SQLite file and writes Postgres in one transaction per table, in foreign-key order: `users`, then `sessions`, `trades`, `tokens`, `seen`, `feedback`, then `errors`, `attempts`.
   2. Reset the identity sequences.
   3. Compare row counts and a checksum of every user's `state`.
5. **Rollback.** Keep the SQLite file and the SQLite code path until Postgres has run cleanly for a set period.
6. **Free Postgres caveat.** Supabase pauses free projects after a week of low activity.
