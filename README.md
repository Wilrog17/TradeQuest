# TradeQuest (web foundation)

## Run it on your computer
1. Install Node.js 22.13 or newer (nodejs.org).
2. In this folder run `npm start`.
3. Open http://localhost:3000

No other packages are needed. `npm test` runs the checks.

## Files
- `core.js` content and rules: lesson order, skip tests, exams, drills, ranks, achievements, trading
- `server.js` accounts, sessions, database
- `market.js` market data providers
- `charts.js` chart helpers
- `app.js`, `styles.css`, `index.html` what people see
- `build-model.js` makes the single-file clickable model

## Configuration (environment variables)
See `.env.example`. Never commit `.env` or the `.db` file.

| Variable | Meaning |
|---|---|
| `PORT`, `DB_FILE` | Where the server listens and stores data |
| `NODE_ENV=production` | Marks cookies Secure (needs HTTPS) |
| `MARKET_PROVIDER` | `demo` (default) or `marketdata` |
| `MARKETDATA_TOKEN` | Provider key, server only |
| `MARKET_LICENSE_CONFIRMED` | `yes` only when your plan permits display to your users |
| `MARKET_DATA_MODE` | `delayed` (default) or `live` |

## Market data provider
`marketdata` follows marketdata.app's public API documentation and is tested only against simulated
responses, not a real account. As of December 2026 their commercial plan, which includes display to app
users, starts at $333/month billed quarterly, then $666 (months 7-12) and $999 (from month 13). Real-time
prices there are derived prices, not exchange feeds. Check the terms before buying:
https://www.marketdata.app/docs/account/plans/commercial/
Not yet done: real symbols (Phase 3), company profiles, market cap, market status. No other providers compared yet.

## Roadmap
1. Visual redesign (done)
2. Market data adapter (done, no live provider connected)
3. Real companies and ETFs, search, time ranges, volume, transaction history, average cost
4. SEC EDGAR financials
5. Curriculum and sourced question bank
6. Analyst Desk
7. Weekly challenges and more achievements
8. Security, documentation, launch readiness

## Known gaps
- Only 3 short sample lessons are written; 797 are not. Unit exams have one question with no explanation or source.
- No email verification or password reset
- Needs HTTPS hosting, database backups, privacy policy, terms and legal review
- No payments. Plus is not on sale.
- The login rate limit is per IP address and held in memory

## Curriculum structure (Unit 1 quality standard)

Curriculum is data under `curriculum/`. `curriculum/unit01.js` holds the ten lessons (objectives, introduction,
sections of blocks: text, lists, callouts, worked calculations, tables, inline checks, classify activities,
reflection prompts, and interactive tools, plus terms, recap and sources). `curriculum/unit01-quizzes.js` holds
the question banks: 16–17 questions per lesson and a 40-question unit exam that does not reuse lesson-quiz questions.
Each question has a level (Foundational, Applied, Analytical), a type (concept, calc, scenario, data, reasoning),
one correct answer plus three plausible wrong answers, and an explanation.

- Lesson quiz: 8 random questions, issued by the server; pass with 6.
- Unit exam: 20 questions drawn across all ten lessons plus integrative items; pass with 15.
- XP comes only from learning (20 per lesson once, 50 per exam once). Portfolio results never award XP or rank.
- Interactive tools use DEMO or SIMULATED data and are labeled as such.
- `npm test` checks lesson completeness, question quality (no duplicate options, explanations, answer-length bias),
  worked-example arithmetic, rendering, server-side quiz issuance and progress migration.

Only Unit 1 is built. Other units are not marked complete.

## Curriculum production system

See `docs/CURRICULUM_ARCHITECTURE.md` (design, attempt rules, how to add a unit) and `docs/CURRICULUM_MAP.md` (the 80-unit map and proposed changes).
Commands: `npm run curriculum:validate`, `npm run curriculum:report`, `node tools/curriculum.js new <n>`, `npm test`.
