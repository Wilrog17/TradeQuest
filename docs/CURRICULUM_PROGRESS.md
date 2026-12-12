# Curriculum completion progress

Running record for the "complete Units 5–80" milestone. Updated with every unit commit.

## Status

- **Last completed unit:** Unit 48 — Trends and Moving Averages
- **Next unit to build:** Unit 49 — Technical Indicators
- **Published:** Units 1–48 (480 of 800 lessons)
- **Remaining:** Units 49–80 (still placeholders; served as "not written yet", skippable only by the skip test)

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
| 48 | Trends and Moving Averages | 937757b |
| 49 | Technical Indicators | 0ab3d3b |
| 50 | Combining Technical and Fundamental Analysis | a3a31c9 |
| 51 | Introduction to Portfolio Management | 4dc7633 |
| 52 | Diversification and Asset Allocation | 6cc2a1d |
| 53 | Risk and Return | 1e61465 |
| 54 | Volatility and Market Risk | 52b5696 |
| 55 | Position Sizing and Capital Allocation | 532fecd |
| 56 | Correlation and Portfolio Balance | 6337fa4 |
| 57 | Rebalancing a Portfolio | 07cc65b |
| 58 | Behavioral Finance and Investor Psychology | 812110a |
| 59 | Managing Losses and Investment Risk | 4170c7a |
| 60 | Building a Long-Term Portfolio | 6ebf609 |
| 61 | Investing Versus Trading | 8842dcb |
| 62 | Trading Styles and Time Horizons | c6b94a4 |
| 63 | Swing Trading Concepts | b7ac93d |
| 64 | Day Trading Concepts and Risks | 7f845ba |
| 65 | Momentum and Trend Following | cb285c7 |
| 66 | Breakouts and Reversals | e6f4436 |
| 67 | Trading Plans and Rules | 754f2a4 |
| 68 | Backtesting and Strategy Evaluation | eedc76d |
| 69 | Trading Psychology and Discipline | ff116cf |
| 70 | Taxes and Investing | 3692af6 |
| 71 | Macroeconomics and Financial Markets | 0ed09f6 |
| 72 | Federal Reserve Policy and Monetary Economics | da6571a |
| 73 | Market History and Financial Crises | d57e0d2 |
| 74 | Global Markets and Currency Exchange | 2880443 |
| 75 | International Investing | 44af993 |
| 76 | Options and Derivatives: Concepts and Risks | eb892f9 |
| 77 | Alternative Investments and Institutional Strategies | 5011f6f |
| 78 | Portfolio Performance and Benchmarking | ba1ef40 |
| 79 | Professional Investment Research | 48599ce |
| 80 | The TradeQuest Investment Capstone | 912ce83 |

## Remaining batches

- Batch 1: Units 6–15 — **complete**
- Batch 2: Units 16–30 — **complete**
- Batch 3: Units 31–45 — **complete**
- Batch 4: Units 46–60 — in progress (46–48 published)
- Batch 5: Units 61–80

Titles and order come from `curriculum/map.js` and are not changed.

## Audit at the start of the engagement phase (2026-12-11)

- Branch `claude/markets-curriculum-milestone`, mirrored to `claude/advisor-opus-82pyfq`; both at `52b5696` when the
  “Units 54–80, Engagement Features” request arrived, working tree clean except a draft of Unit 55.
- The request said Unit 53 was the last completed unit, but Unit 54 (Volatility and Market Risk) had already been
  published at `52b5696` and validated; work resumed at Unit 55 rather than redoing 54.
- Already built before this phase (not rebuilt): XP and levels, a learning streak with rest days, a daily goal ring,
  a simple daily mission list (pass a quiz + two rotating free drills, no XP reward of its own), 16 achievements,
  career ranks, a first-visit “How TradeQuest works” card, a Continue learning button, and Premium preview.
- Not yet built: mission XP rewards and claim protection, weekly challenges, Market of the Day, a learning
  statistics page, structured simulated investing challenges.
- Per-day activity (`s.days`) is kept for 14 days; quiz results are kept per lesson as best score and attempts.

## Checks after each unit

`npm test`, `npm run curriculum:validate` (0 errors, 0 warnings). After each batch also `npm run e2e` and
`npm run build-model`. Last full run (after Unit 80, all 80 units published, 2026-12-11): 152 tests pass; validate 0 errors, 12 warnings; `npm run e2e`
exit 0 (all suites ok); `npm run build:model` exit 0. Three tests that relied on an unpublished placeholder unit now also cover the fully published course.

## Source gaps (taught qualitatively)

The source library has no primary source for these topics, so the units teach them as general ideas or common
labels, with fictional numbers, no success rates and no named indexes or historic figures. Each unit header says the same.

- **Unit 42** (Supply, Demand, and Market Sentiment): investor sentiment, market breadth, bubbles.
- **Unit 46** (Candlestick Charts): candle patterns are named only as labels and stated to be unreliable alone.
- **Unit 47** (Support and Resistance): levels are described as subjective zones that often fail.
- **Unit 48** (Trends and Moving Averages): trendlines and crossover labels; averages are taught by hand calculation,
  so no lesson depends on the Premium chart overlay.
- **Unit 49** (Technical Indicators): RSI, MACD, bands, OBV and divergence are described in general terms; 70/30
  are presented as conventions, not facts; no success rates are quoted; all readings are worked by hand.
- **Unit 50** (Combining Technical and Fundamental Analysis): no source compares the two approaches; both are taught
  as ways of organising evidence, with no success rates claimed.
- **Unit 54** (Volatility and Market Risk): the 10% “correction” and 20% “bear market” labels are taught as
  conventions; volatility clustering is described qualitatively; no historical crash figures are quoted.
- **Unit 55** (Position Sizing): “1% risk” and “5% cap” style rules are examples, not recommendations.
- **Unit 56** (Correlation and Portfolio Balance): no correlation figures are quoted; correlation is estimated by
  counting same-direction days on fictional charts.
- **Unit 58** (Behavioral Finance and Investor Psychology): no verified behavioral-finance source in the library.
  Biases are described qualitatively as common tendencies, with no statistics, study results or named researchers.
  Add an SEC/FINRA investor-education source on behavioral pitfalls before launch.
- **Unit 64** (Day Trading Concepts and Risks): no verified FINRA source on the pattern-day-trader rule or day-trading
  margin. Lesson 6 says only that special rules apply and points learners to FINRA and their broker; no minimums,
  trade counts or leverage figures are given. No day-trader success statistics are quoted.
- **Unit 69** (Trading Psychology and Discipline): same gap as Unit 58. Fear, greed, FOMO and tilt are taught
  qualitatively with practical safeguards; probability examples are plain arithmetic; no studies or trader statistics.
- **Unit 70** (Taxes and Investing): gap closed 2026-12-12. Every IRS figure now comes from IRS.gov pages fetched and
  read that day, with a "last checked" date shown next to each source: Topic 409 (long-term rates 0/15/20% and
  thresholds, labelled **tax year 2025**, the latest year on that page; holding period; $3,000 / $1,500 loss limit and
  carryover), the tax year 2026 inflation-adjustment release (brackets and standard deduction, labelled **tax year
  2026**), Publication 550 (2025) (30-day wash-sale window and worked example), Topics 403, 404, 559 and 703,
  Publication 551, and the About pages for Form 1099-B, Form 8949 and Schedule D. All 17 IRS links returned HTTP 200.
  There is no live IRS API; the figures were read from published pages. The Investor.gov 401(k) page could not be
  re-checked from this environment (host not allowed); it was verified for an earlier unit.
- **Unit 71** (Macroeconomics and Financial Markets): no BEA (GDP) or BLS employment-situation source. GDP, the
  business cycle, the unemployment rate and fiscal policy are taught as standard definitions with fictional figures;
  no actual GDP, unemployment or deficit numbers and no recession dates. CPI, Fed goals and the 2% PCE target are sourced.
- **Unit 73** (Market History and Financial Crises): no primary historical data source. Episodes (1929 and the
  Depression, 1970s inflation, 1987, the dot-com boom, 2008) are named with widely known years and described
  qualitatively; every percentage, index level and recovery time is fictional and labelled so. FDIC (created 1933;
  $250,000), SIPC ($500,000 incl. $250,000 cash) and circuit-breaker levels (7%, 13%, 20%) are sourced. Add a primary
  history source (e.g. Federal Reserve History essays) before launch.

## Known issues found and fixed

- **Units 42–47 answer keys (fixed in `889a915`).** 44 calculation questions used `share()` where `pctOf()` was meant,
  or the reverse, so learners saw wrong answer keys (for example 1900% instead of 76%). All were recomputed, and the
  validator now rejects `share()` with a percent format and `pctOf()` with a money format.
- **Unit 41 rate sensitivity (fixed with Unit 49's batch).** Two distractors (a utility, mature dividend payers) were
  arguably correct answers to "most sensitive to rising rates". They were replaced, and the lesson now notes that
  indebted firms and dividend shares can also react strongly to rates.

## Notes for the product owner

- **Skip test.** The skip test only ever skips lessons that are not written yet. Course 1 (Units 1–10) is now fully
  written, so the skip test now applies from course 2 onward. When Unit 80 is published there will be nothing left to
  skip: the skip test will never open and the "Tested out of a course" achievement will become unearnable. This follows
  from the existing design and has not been changed; whether to retire or repurpose it is a product decision.
- **Time-sensitive facts** (IRS limits, rates) are listed in each unit file's header comment with the date checked.
- **Unit 74 (Global Markets and Currency Exchange):** no foreign-exchange or international-investing primary source is in the registry; exchange rates, tariffs and fees are fictional teaching numbers. Add an official FX/international source (e.g. SEC Investor.gov on international investing) before launch.
- **Unit 75 (International Investing):** no primary source on international investing, ADRs or foreign dividend withholding is in the registry. The foreign tax credit (and that it generally can’t be used for tax withheld inside an IRA) is stated qualitatively with a pointer to IRS guidance; all weights, fees and withholding rates are fictional. Add Investor.gov's international-investing bulletin and IRS Topic 856 (Foreign Tax Credit) before launch.
- **Unit 76 (Options and Derivatives: Concepts and Risks):** futures content rests on the CFTC's Basics of Futures Trading, but no primary source on listed equity options is in the registry. Calls, puts, payoffs, the 100-share contract, broker options approval and the *Characteristics and Risks of Standardized Options* disclosure are taught as standard definitions with fictional prices. Add Investor.gov's options bulletin and FINRA's options page before launch.
- **Unit 77 (Alternative Investments and Institutional Strategies):** REIT, non-traded REIT, commodity ETP, physical metals and smart-beta content rests on registry sources (Investor.gov, CFTC). No primary source on hedge funds, private equity/venture capital, accredited-investor rules or institutional investors (pensions, endowments, sovereign funds) is in the registry; these are taught qualitatively, "2 and 20" is described as a traditional example, and all figures are fictional. Add Investor.gov's hedge fund and private fund bulletins and the SEC accredited-investor page before launch.
