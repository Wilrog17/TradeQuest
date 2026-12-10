# Curriculum audit (Markets & Complete Curriculum milestone)

This compares the 80-unit map in `curriculum/map.js` with the topic list in the milestone brief. It records what changed and why. Unit numbers are never changed, because learners' progress is stored by lesson index (unit × 10 + lesson). Only titles of **unwritten** units were changed.

## Topic coverage

| Topic in the brief | Where it is taught |
|---|---|
| Financial literacy and personal finance | Units 2, 4, 8, 10 |
| Saving, budgeting and compound interest | Unit 1 (lesson 8), Units 3, 5 |
| Financial markets and market structure | Units 11, 12, 41–45 |
| Stocks and equity ownership | Units 1 (lesson 6), 13, 36 |
| Bonds and fixed income | Unit 14 |
| ETFs, mutual funds and index funds | Units 15, 16 |
| Diversification and portfolio construction | Units 51, 52, 56, 57, 60 |
| Fundamental analysis | Units 31–40 |
| Financial statements and company valuation | Units 24–28, 33–35 |
| Technical analysis and chart interpretation | Units 46–50 |
| Risk management | Units 53–55, 59 |
| Behavioral finance | Units 58, 69 |
| Macroeconomics and monetary policy | Units 6, 71, 72 |
| **Taxes and investing** | **Unit 70 (new title)**. Also Unit 2 lesson 4 (brackets) and Unit 9 (tax-advantaged accounts) |
| Retirement and long-term investing | Units 9, 60 |
| **Market history and financial crises** | **Unit 73 (new title)** |
| Advanced investing concepts | Units 74–80 |

Before this audit, two topics had no unit: taxes and investing, and market history and financial crises.

## Changes made (titles only, in place)

1. **Unit 70: "Evaluating Trading Performance" became "Taxes and Investing".**
   - Measuring results was already covered three times:
     - Unit 68 (backtesting and strategy evaluation);
     - Unit 78 (portfolio performance and benchmarking);
     - Unit 16 (benchmarks).
   - Taxes are the cost that most changes a trader's real result, so the unit fits at the end of the trading phase. It follows Unit 9 (tax-advantaged accounts) and Unit 36 (dividends).
   - New concepts:
     - capital gains tax;
     - tax lots;
     - the wash-sale rule;
     - tax drag.
   - No later unit depended on the old concept `trading-performance`.
2. **Unit 73: "Fiscal Policy and Government Spending" became "Market History and Financial Crises".**
   - Fiscal policy is a natural part of Unit 71 (macroeconomics), which now also teaches `fiscal-policy`.
   - Market history and crises need macro and monetary policy first, which Units 71 and 72 provide.
   - No later unit depended on `fiscal-policy`.

`node tools/curriculum.js validate` still passes the prerequisite check after these changes.

## Overlaps to manage when writing (not changed)

| Overlap | How to handle it |
|---|---|
| Unit 1 lesson 3 (risk, return, time) and Units 53–54 | Unit 1 is the introduction; 53–54 add measures (standard deviation, drawdown, beta). Do not reuse Unit 1 examples. |
| Unit 1 lesson 4 (investing versus speculating) and Unit 61 | Unit 61 goes into costs, turnover and the evidence on frequent trading. |
| Units 1 and 13–15 | Unit 1 is the overview; 13–15 carry the detail. |
| Units 16, 68 and 78 (benchmarks and evaluation) | Unit 16 introduces indexes, 68 tests strategies, 78 measures portfolios (risk-adjusted return). |
| Unit 2 lesson 10 promises emergency funds next | Unit 3 must teach emergency funds; it does (concept `emergency-fund`). |

The similarity check in the validator (lesson content Jaccard above 0.25 fails) catches repeated text across units.

## Hard-coded references checked

- **Market tips** (`app.js`, `TIP` and `later:`) point to:
  - Units 44 (bid-ask spread);
  - 46 (candlesticks);
  - 52 (diversification);
  - 54 (volatility);
  - 33 (P/E);
  - 78 (portfolio performance).
- None of these changed.
- Tips link a lesson only if its unit is published and unlocked; otherwise they say "coming later".

## Status of written units

| Unit | Status | Notes |
|---|---|---|
| 1 | Complete, published | The quality benchmark (see `docs/UNIT_STANDARD.md`). |
| 2 | Complete, published, **distractor review owed** | About 105 wrong options were lengthened in Phase 3 to pass the longest-answer check. Some now read as obviously wrong. A human editor should review them. The facts in this unit change every year (tax brackets, FICA wage base) and need a yearly check. |
| 3+ | See `reports/completeness.md` and `docs/PHASE_LOG.md` | Written in order, one unit per commit. |
