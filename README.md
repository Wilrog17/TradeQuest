TradeQuest

Learn investing. Understand markets. Practice with confidence.

TradeQuest is an investing education platform designed to make financial concepts easier to understand through structured lessons, interactive activities, and simulated portfolio practice.

The experience combines a guided learning curriculum with market and portfolio tools. Its goal is to help learners understand how investing works before making real-world financial decisions.

Important: TradeQuest is an educational platform. All portfolio balances, holdings, prices, and trading activity are simulated. TradeQuest does not execute real trades, connect to brokerages, or accept deposits or withdrawals.

⸻

Project Status

TradeQuest is under active development. The current repository contains a working web application foundation, a structured curriculum system, and an initial completed curriculum unit.

Area	Current status
Web application foundation	Implemented
Visual redesign	Implemented
Account and session foundation	Implemented
Curriculum infrastructure	Implemented
Unit 1 curriculum	10 lessons built
Unit 2 curriculum	10 lessons built (needs human accuracy review before public release)
Units 3–80	Not yet completed
Market data adapter	Implemented, simulated market by default
Simulated trading	Multi-share orders, cost basis, trade history, performance, reset
Live market data	Not connected
Real-money trading	Not supported
Payments and subscriptions	Not available
Public production release	Not ready

Features should only be described as complete after implementation and appropriate testing.

Core Experience

TradeQuest is being developed around several main areas:

* Home: A central dashboard for learning progress and platform activity.
* Learn: Structured investing lessons, knowledge checks, activities, and unit exams.
* Markets: Market information and educational market exploration.
* Portfolio: A simulated portfolio for practicing investment concepts.
* Compete: Planned learning-based challenges and achievements.
* Profile: Account and learning progress information.

The long-term design direction is a polished, financial-platform experience with a dark navy and emerald visual identity, designed for phones, tablets, and desktop screens.

Curriculum

The planned curriculum contains 80 units, organized into a progressive learning path.

Unit 1: Completed curriculum unit

Unit 1 contains ten lessons:

1. What Is Investing?
2. How Investing Creates Wealth
3. Risk, Return, and Time
4. Investing Versus Speculating
5. Understanding Asset Classes
6. Stocks, Bonds, ETFs, and Mutual Funds
7. Inflation and Purchasing Power
8. Compound Growth
9. Building an Investment Mindset
10. Your First Investment Analysis

Each lesson includes structured instructional content, learning objectives, activities, and a question bank.

Unit 1 assessment structure:

* A lesson's knowledge check draws 5 questions from its bank, covering every level (pass with 4).
* A learner needs 6 correct answers to pass a lesson quiz.
* The unit exam draws 20 questions from a 40-question bank.
* A learner needs 15 correct answers to pass the unit exam.
* Questions include explanations and multiple difficulty levels.

Unit 2: Financial Literacy and Money Management (complete, review pending)

Ten lessons: cash flow and net worth, pay stubs, income sources, tax brackets, needs and wants, money habits, comparing costs, financial records, scams and identity theft, and financial well-being. Each lesson has a 16-question bank, and the unit has a 40-question exam.

Facts are drawn from IRS, FTC, CFPB and FINRA pages listed in each lesson's sources. Tax figures such as rates, limits and record-keeping periods change over time and must be checked by a person before public release. Tax bracket examples use simplified practice brackets, not current law.

Learner records carry a content version (`cv`). When a unit's full lessons are published, older records that completed its placeholder lessons keep their place, but those lessons move to "passed" and can be retaken for credit; placeholder exam passes move to `legacyExams`.

Units 3–80: Planned

The remaining units are part of the curriculum map but have not been completed.

See:

* docs/CURRICULUM_MAP.md
* docs/CURRICULUM_ARCHITECTURE.md

Learning and Progression

TradeQuest uses learning-based progression rather than rewarding financial performance.

Current curriculum progression includes:

* Experience points for completing lessons and unit exams.
* Lesson quizzes and unit exams.
* Learning activities and interactive tools.
* Achievement and rank foundations.

Portfolio performance does not award XP or determine learning rank.

Only written content counts. Units whose lessons are not written yet award no XP, have no unit exam, and add nothing toward rank, achievements or the daily goal. The skip test can move a learner past lessons that are not written yet, but never past a written lesson.

**Skipping a lesson.** The next lesson has a Skip lesson button. It asks for confirmation and explains what is missed. A skipped lesson is stored in `lskip`, separate from passed lessons (`done`). It earns no XP and counts toward no lesson total, mission, achievement or streak. It unlocks the following lesson, stays open to revisit, and leaves `lskip` once its knowledge check is passed, which earns the usual 20 XP. A unit exam opens only when all 10 lessons in that unit are passed. Skipping stays within one unit at a time: while lessons skipped in an earlier unit are not passed, lessons in later units must be passed, not skipped. Skips are saved on the server, so they carry across sessions and devices.

Additional engagement features, including expanded missions, streaks, and a larger learning journey experience, remain under development.

Interface details

* **Accessibility:** a Skip to content link (first Tab stop), Show/Hide on every password field, and a Back to top button on long pages. Every animation is turned off when the device asks for reduced motion.
* **Find a lesson:** search on Learn matches all 800 lesson titles and unit names. Locked lessons stay locked in the results.
* **Questions and answers:** a short FAQ on Profile (simulated money and prices, capital rewards, XP, skipping, Premium, data).
* **Feedback:** success notes draw a check, error notes give a short shake, changed numbers pop in, and the watch star and claimed missions animate. Confetti marks learning milestones only (a unit exam passed or a new level), never trades or gains.
* **Printing a lesson** prints every screen of it as clean study notes, without navigation or buttons.

Simulated Markets and Portfolio

TradeQuest is designed to provide a safe educational environment for practicing investing concepts.

The default market is a built-in simulator (`sim.js`) that prices every company in Markets: six fictional practice companies and 90 real Nasdaq-listed companies (below). The practice companies' tickers end in `.TQ` (for example `BYTE.TQ`) so they cannot be confused with real listed symbols. Simulated prices change every minute, are the same on every server for the same moment, and come with more than a year of simulated history. Every price is labelled SIMULATED.

**Nasdaq-listed companies with simulated prices.** Markets also lists 90 real companies listed on Nasdaq (`catalog.js`), grouped into nine TradeQuest sectors, with an AI theme filter. Each ticker and legal name was checked against Nasdaq Trader's symbol directory (`nasdaqlisted.txt`, file created 2026-12-11); the matching directory lines are kept in `fixtures/nasdaq-listed.txt` and `catalog.test.js` checks every entry against them. Tickers and names are real; **prices are not**. They come from the same simulator, start from a synthetic level that is not based on the company's real share price, and are labelled SIMULATED PRICE on every page. TradeQuest shows no financial figures and invents no news for real companies: company news is generated only for the fictional practice companies. Prices are not live, delayed or historical market data. Markets offers search by name or ticker, a sector filter, the watchlist, charts and simulated trading for every company. Adding companies does not change the fictional companies' prices (`fixtures/sim-snapshot.json`). To refresh the list, download the directory again and re-run `node tools/catalog-starts.js` after editing `catalog.js`.

Practice trading supports:

* Buying and selling any whole number of shares, with an order preview and confirmation.
* Company pages with 1D, 1W, 1M, 3M, 6M and 1Y price charts and key numbers.
* Cost basis and average cost per holding (average-cost method), unrealized and realized gains and losses.
* A trade history log and a portfolio performance chart.
* Resetting the portfolio to the simulated capital already unlocked, without losing learning progress, XP or earlier trade history. A reset never unlocks capital again.
* **Simulated capital rewards.** A new account starts with $1,000 of simulated cash. Level milestones add more, each credited once and automatically: Level 3 +$1,000 ($2,000 in total), Level 5 +$2,000 ($4,000), Level 10 +$3,000 ($7,000), Level 15 +$3,000 ($10,000), Level 25 +$5,000 ($15,000), Level 40 +$10,000 ($25,000) and Level 60 +$25,000 ($50,000). Each grant is recorded in `capital.grants` with its level, time and round. Portfolio shows the schedule, progress to the next reward and the history. Gains are measured against the capital put in, so a reward never counts as a gain, and the performance replay adds each grant at its time. Accounts created before capital rewards keep the $10,000 they started with, and milestones credit only the amount above it.

`MARKET_PROVIDER=demo` switches back to the fixed sample prices. The licensed provider cannot be enabled while the practice companies are fictional, and it has not been enabled for the Nasdaq companies either; enabling it needs a paid data licence and the owner's approval.

The optional MarketData.app integration has been tested against simulated provider responses, not a live provider account. A suitable commercial license must be confirmed before displaying licensed market data to users.

Live market data is not currently connected.

All financial activity within TradeQuest must remain simulated. No brokerage integration, real-money execution, deposits, or withdrawals are supported.

Technology and Project Structure

The project uses a Node.js web application foundation.

Important files and folders:

File or folder	Purpose
index.html	Main application entry point
app.js	Application interface and behavior
styles.css	Application styling
core.js	Core learning and platform rules
server.js	Accounts, sessions, and database operations
market.js	Market data providers
catalog.js	Nasdaq-listed companies shown with simulated prices
sim.js	Simulated market (prices, history, chart ranges)
charts.js	Chart helpers
curriculum/	Structured curriculum content
tools/	Curriculum validation and reporting utilities
docs/	Architecture, curriculum, and project documentation
build-model.js	Generates the single-file clickable model

Running TradeQuest Locally

Requirements

* Node.js version 22.13 or newer.
* Git or GitHub Codespaces.

Start the application

npm start

Then open:

http://localhost:3000

The server has no runtime dependencies (production installs use npm ci --omit=dev). The dev tools are only for tests.

Run tests

npm test

Validate the curriculum

npm run curriculum:validate

Generate a curriculum report

npm run curriculum:report

Create a new curriculum unit draft

node tools/curriculum.js new <unit-number>

New units are created as drafts and should not be published until they meet the curriculum quality requirements.

Configuration

See .env.example for the available environment variables.

Variable	Purpose
PORT	Server listening port
HOST	Listen address; 127.0.0.1 behind a reverse proxy (unset = all interfaces)
DEMO_MODE	1 = public portfolio demo: one-click private sandboxes, no email accounts (docs/DEPLOY_DEMO_RENDER.md)
DEMO_TTL_HOURS	Hours before a demo sandbox is deleted (default 24)
DEMO_MAX_SANDBOXES	Most demo sandboxes alive at once (default 2000)
DB_FILE	Database file location
NODE_ENV	Application environment
MARKET_PROVIDER	Market data provider: sim (default), demo or marketdata
MARKETDATA_TOKEN	Private provider API token
MARKET_LICENSE_CONFIRMED	Confirms the required market data display license
MARKET_DATA_MODE	Market data mode, delayed by default
APP_URL	Public address, used in emailed and owner-made links
TRUST_PROXY	Set to 1 only behind a reverse proxy that sets X-Forwarded-For
BACKUP_DIR	Where npm run backup writes copies
ADMIN_TOKEN	Turns on the admin dashboard at /admin (at least 24 characters; unset = off)

Never commit .env files, database files, API tokens, or other secrets to the repository.

Closed beta and owner tools

* Landing page, Terms, Privacy, Disclaimers and About the beta are readable without an account (#terms, #privacy, #disclaimer, #beta).
* Learners send feedback and bug reports from Profile or the Home footer (#feedback). Errors show a reference they can report.
* Analytics record only "this account used this feature on this day". No IP address, device or page address. Accounts marked as test accounts are left out.
* Admin dashboard: set ADMIN_TOKEN, open /admin and enter the token. It shows totals, errors and feedback (by account number, never email).
* Owner commands, run on the server: npm run admin -- reset-link <email> | mark-test <email> | unmark-test <email> | stats
* Public portfolio demo ($0, Render Free, demo mode): docs/DEPLOY_DEMO_RENDER.md and render.yaml.
* Closed beta hosting (owner's choice, Oracle Cloud Always Free): docs/DEPLOY_ORACLE.md and deploy/oracle/. No-card alternative, from your own computer with Tailscale Funnel: docs/DEPLOY_HOME_TAILSCALE.md and tools/home-setup.js. Production setup, backups and restore: docs/PRODUCTION.md. Beta: docs/BETA_RELEASE_CHECKLIST.md, docs/BETA_TEST_PLAN.md, docs/BETA_FEEDBACK_TRACKING.md. Everything left before launch: docs/LAUNCH_CHECKLIST.md.

Tests

Node 22.13 or later (CI uses the version in .node-version). From a clean checkout:

    npm ci                               # installs the two pinned dev tools: playwright 1.63.0 and axe-core 4.14.1
    npx playwright install chromium      # one-time browser download for the pinned Playwright
    npm test                             # unit, API, security, persistence and beta tests (no browser)
    npm run curriculum:validate          # all 80 units: expect 0 errors, 0 warnings
    npm run e2e                          # 15 browser suites, about 5 minutes

* npm run e2e starts its own servers on free ports with throwaway databases; it never touches tradequest.db.
* The suites include e2e/launch.js (15 beta scenarios at 390, 820 and 1440 px) and e2e/a11y.js: automated axe-core checks (WCAG 2.0/2.1 A and AA rules) on 17 screens in dark and light themes at phone and desktop widths, a keyboard-only journey, and a reduced-motion check.
* Every suite fails on any console error and exits non-zero on failure. Screenshots go to shots/ (ignored by git).
* If the browser is already installed somewhere else (for example a managed container), set PLAYWRIGHT_SKIP_BROWSER_DOWNLOAD=1 for npm ci and skip the install step. The installed browser must match Playwright 1.63.0.
* GitHub Actions (.github/workflows/quality-checks.yml) runs two jobs on every push and pull request: "Unit tests and curriculum" and "Browser tests (Playwright, axe)". No retries; on failure the screenshots are uploaded as an artifact.
* Automated accessibility checks are not a professional accessibility audit, and none has taken place. Real-device checks: docs/DEVICE_TEST_CHECKLIST.md.

Security and Privacy

Security and privacy work is ongoing.

Existing foundations include:

* Password hashing using scrypt.
* Cryptographically random session tokens.
* HttpOnly and SameSite session cookie protections.
* API request validation and response caching protections.
* An account deletion route.

In place: scrypt password hashing, hashed session tokens and one-time links, HttpOnly and SameSite cookies (Secure in production or behind HTTPS), security headers on every response (CSP, X-Frame-Options, Referrer-Policy, Permissions-Policy, and HSTS in production), self-hosted fonts with no third-party requests, a sign-in rate limit stored in the database, email confirmation and password reset (log-only mailer until a provider is chosen), data export, password-confirmed deletion, `GET /health`, and `npm run backup`.

Deployment settings: `NODE_ENV=production`, `APP_URL` (used in emailed links), `TRUST_PROXY=1` only when running behind a reverse proxy that sets `X-Forwarded-For` and `X-Forwarded-Proto`, `DB_FILE`, `BACKUP_DIR`.

Still needed before public release, and each needs a person: an email provider account, legal review of the drafts in `docs/legal/`, a manual screen-reader pass (see `docs/ACCESSIBILITY_REVIEW.md`), off-machine backup storage and a hosting choice.

Because TradeQuest is intended to be accessible to younger learners, privacy and applicable legal requirements must be reviewed before public release.

See docs/SECURITY_PRIVACY_RELEASE_CHECKLIST.md for the release checklist.

Development Roadmap

The project is being developed in stages:

1. Web application foundation and visual redesign.
2. Curriculum infrastructure and initial completed unit.
3. Expanded market exploration and portfolio functionality.
4. Additional financial data and research capabilities.
5. Completion of the 80-unit curriculum.
6. Analyst Desk and advanced educational research tools.
7. Expanded challenges, achievements, and learning progression.
8. Security, privacy, accessibility, and public-release readiness.

Roadmap items are goals, not claims that the features are already available.

Project Principles

TradeQuest is being built around several principles:

1. Education first: Help learners understand financial concepts rather than encouraging speculation.
2. Accessible learning: Keep the core curriculum free.
3. Simulated practice: Never confuse simulated activity with real financial transactions.
4. Responsible progression: Reward learning and understanding, not portfolio gains.
5. Transparency: Clearly communicate what is implemented, what is planned, and what remains incomplete.
6. Privacy and safety: Minimize learner data collection and prioritize appropriate protections.

⸻

TradeQuest is a work in progress. The goal is to build a complete, polished investing education platform, with a reliable curriculum and realistic simulated practice.