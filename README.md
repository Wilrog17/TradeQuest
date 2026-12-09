# TradeQuest (web foundation)

## Run it on your computer
1. Install Node.js 22.13 or newer (nodejs.org).
2. In this folder run `npm start`.
3. Open http://localhost:3000

No other packages are needed. `npm test` runs the checks.

## Files
- `core.js` lessons, questions and rules (lesson order, skip tests, trading, subscription status)
- `server.js` accounts, sessions, database
- `app.js`, `styles.css`, `index.html` what people see
- `build-model.js` makes the single-file clickable model

## Done
Sign-up and login (13+), saved progress, lessons in order, skip tests, unit exams, simulated trading.

## Needed before real users
- Email verification and password reset
- Hosting with HTTPS, `NODE_ENV=production`, database backups
- Payments: checkout plus a signature-verified webhook that is the only thing allowed to set a subscription, with parent purchase for under-18s
- Write the remaining lessons and fuller exams (most lessons are placeholders; exams have one question)
- Larger skip-test question banks, so retakes get different questions
- The Plus tools themselves
- Privacy policy, terms, and a legal review for teen users
- Review the login rate limit if running behind a proxy
