# Markets and Curriculum milestone: plan

Branch: `claude/markets-curriculum-milestone`, based on the finished Phase 6 branch at `ac8d119`. Nothing is merged into `main`, and nothing is deployed.

## What exists already
Phases 1–6 left the following in place.

**Market engine (`sim.js`)**
- Deterministic: the price comes only from the symbol and the time.
- Restarting the server does not change it, and every user sees the same price.
- Charts use ranges 1D through 1Y.

**Trading**
- Orders for several shares at once, with a review step.
- Average-cost basis.
- A trade log kept in SQLite, written in the same transaction as the learner record.
- Portfolio performance, watchlists, and company pages showing a line chart.

**Curriculum**
- Units 1 and 2 are complete: 20 lessons.
- The 80-unit map is in `curriculum/map.js`.

## Order of work and what depends on what

| # | Milestone | Depends on |
|---|---|---|
| 1 | Market engine v2: a market-wide factor, per-company beta and volatility, fictional events, an ALL range and cached daily bars | — |
| 2 | Interactive charts: candles or line, volume, OHLC readout, trade markers; richer company profiles | 1 |
| 3 | Order idempotency and pending state, portfolio analytics, news, dismissible tips, offline-model parity | 1, 2 |
| 4 | Curriculum: audit the map, write the unit standard, then units 3, 4, 5… in order, each validated and committed | — |
| 5 | Links between lessons and the market, the 12-step journey e2e test, docs, launch checklist | 2–4 |

## Decisions

### Market engine versioning
- Any change to the price formula would rewrite past prices. Existing trades would then no longer sit on the price line.
- So v2 starts at an epoch, the start of the simulated day on 2026-12-10 05:00 UTC.
- Before the epoch, prices come from the v1 formula, unchanged. A golden test checks this.
- After the epoch, v2 continues from the last v1 close.
- No database with trades existed when this was decided.
- The market stays deterministic rather than recording ticks: the price at any minute can be recomputed exactly, so a restart cannot lose or change history, and every user and server agrees.

### Curriculum scale
- Units 1 and 2 together are about 270 KB of reviewed content. At that quality, 78 more units would be about 10 MB, which does not fit in one pass.
- Units are written in order (3, 4, 5…), because progression is linear: a later unit is no use until the ones before it exist.
- Each unit is published only once it passes the validator and its tests. Unwritten units stay "planned" and give no credit.
- The final report states exactly how many units are complete.

### Unit map changes
- Units are never renumbered or reordered. Lesson indices are stored in learner records.
- A gap in the map can be fixed only by retitling an unwritten unit in place.

## Status (2026-12-10)
- Milestones 1, 2, 3 and 5 are done and tested. See `docs/PHASE_LOG.md`.
- Milestone 4 (curriculum) is in progress. The audit and the unit standard are written.
- Units 3, 4 and 5 are published, so 5 of 80 units are complete.
- Units 6 onward continue in order, one validated commit per unit.
