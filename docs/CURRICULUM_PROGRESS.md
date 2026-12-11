# Curriculum completion progress

Running record for the "complete Units 5–80" milestone. Updated with every unit commit.

## Status

- **Last completed unit:** Unit 38 — Competitive Advantages and Economic Moats
- **Next unit to build:** Unit 39 — Industry and Sector Analysis
- **Published:** Units 1–38 (380 of 800 lessons)
- **Remaining:** Units 39–80 (still placeholders; served as "not written yet", skippable only by the skip test)

## Unit shape: the compact tier

Units 6–80 use the compact tier (`tier: 'compact'` in the unit file), chosen by the product owner so that progression,
XP, career rules and saved data are unchanged:

| | Compact (Units 6–80) | Full (Units 1–5) |
|---|---|---|
| Lessons per unit | 10 | 10 |
| Teaching words per lesson (min) | 220 | 450 |
| Sections / terms per lesson (min) | 2 / 3 | 3 / 4 |
| Quiz bank per lesson (min) | 8 (5 drawn, pass 4) | 16 |
| Unit exam | 20 questions (pass 15) | 40 |
| Sources per lesson (min) | 1 | 2 |

Every compact lesson still has an introduction, objectives, a core lesson, a worked example or table, at least one
knowledge check with explanations for every wrong option, a recap, key terms and sources. Every quiz and exam answer
is checked by `npm run curriculum:validate`; numeric answers are recomputed from `tools/formulas.js`.

Publishing a unit: add it to `PUBLISHED_IN` in `core.js` at content version `unit index + 1`. `migrate()` keeps
learners' places on placeholder lessons (as "passed", no credit) and moves placeholder exam passes to `legacyExams`.

## Completed units

| Unit | Title | Commit |
|---|---|---|
| 1–5 | Full-tier units (earlier milestone) | — |
| 6 | Inflation and the Economy | d329952 |
| 7 | Financial Goals and Time Horizons | e3f16b8 |
| 8 | Understanding Debt and Credit | 3122a4b |
| 9 | Retirement Accounts and Long-Term Planning | 6f4d9cc |
| 10 | Building Your Personal Financial Plan | 8344565 |
| 11 | How Financial Markets Work | 5c83feb |
| 12 | Stock Markets and Exchanges | 473813b |
| 13 | Understanding Stocks | fe36de2 |
| 14 | Bonds and Fixed Income | 1dc7cfc |
| 15 | ETFs and Mutual Funds | 3f02e10 |
| 16 | Index Funds and Market Benchmarks | 564dbb0 |
| 17 | Commodities and Precious Metals | b4d4777 |
| 18 | Real Estate and REITs | 3f465bb |
| 19 | Cryptocurrency and Digital Assets | 488a55c |
| 20 | Comparing Investment Opportunities | 535eeb4 |
| 21 | How Businesses Make Money | b3edb04 |
| 22 | Business Models and Competitive Advantages | 2782bda |
| 23 | Revenue, Expenses, and Profit | c9a0f63 |
| 24 | Understanding Financial Statements | d6a8b3e |
| 25 | Income Statements | fe73464 |
| 26 | Balance Sheets | 2e85121 |
| 27 | Cash Flow Statements | dfca6e7 |
| 28 | Financial Ratios and Business Performance | 61689cd |
| 29 | Management, Leadership, and Corporate Governance | a183eb4 |
| 30 | Evaluating a Company's Financial Health | 7a2f82f |
| 31 | Introduction to Fundamental Analysis | 729d64d |
| 32 | Earnings Per Share and Earnings Growth | b93d123 |
| 33 | Price-to-Earnings Ratios | 353277f |
| 34 | Price-to-Sales and Other Valuation Ratios | 3d124eb |
| 35 | Intrinsic Value and Discounted Cash Flow | ad0569c |
| 36 | Dividends and Shareholder Returns | 79fe8a4 |
| 37 | Growth Stocks and Value Stocks | f85e76f |
| 38 | Competitive Advantages and Economic Moats | ecb68cd |
| 39 | Industry and Sector Analysis | fbbecf5 |
| 40 | Building a Complete Investment Thesis | ca405b4 |
| 41 | How Stock Prices Move | baae435 |
| 42 | Supply, Demand, and Market Sentiment | 903654d |
| 43 | Market Orders and Limit Orders | 7f4d1e2 |
| 44 | Bid, Ask, and the Bid-Ask Spread | cb004de |
| 45 | Trading Volume and Liquidity | 5dea352 |
| 46 | Candlestick Charts | 0a8aee6 |
| 47 | Support and Resistance | 889a915 |
| 48 | Trends and Moving Averages | see git log |

## Remaining batches

- Batch 1: Units 6–15 — **complete**
- Batch 2: Units 16–30
- Batch 3: Units 31–45
- Batch 4: Units 46–60
- Batch 5: Units 61–80

Titles and order come from `curriculum/map.js` and are not changed.

## Checks after each unit

`npm test`, `npm run curriculum:validate` (0 errors, 0 warnings). After each batch also `npm run e2e` and
`npm run build-model`. Last full run (after Unit 15, end of batch 1): 134 tests pass; validate 0/0; smoke ok (7 pages × 4 widths);
journey ok (12 steps).

## Notes for the product owner

- **Skip test.** The skip test only ever skips lessons that are not written yet. Course 1 (Units 1–10) is now fully
  written, so the skip test now applies from course 2 onward. When Unit 80 is published there will be nothing left to
  skip: the skip test will never open and the "Tested out of a course" achievement will become unearnable. This follows
  from the existing design and has not been changed; whether to retire or repurpose it is a product decision.
- **Time-sensitive facts** (IRS limits, rates) are listed in each unit file's header comment with the date checked.
