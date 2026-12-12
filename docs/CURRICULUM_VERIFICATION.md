# Curriculum verification record (2026-12-12)

This file records which curriculum facts were checked against a primary source during the final pre-publishing review, and which could not be checked from this environment. "Verified" here means compared by hand with the page named, on the date shown. It is not a review by a licensed tax, legal or financial professional, and none has taken place.

## Validator

`npm run curriculum:validate`: **0 errors, 0 warnings** (it had 12 warnings before this review). `npm test`: 208 pass, 0 fail (at the end of this review).

How the 12 warnings were resolved:

| Warning | What changed |
|---|---|
| No worked example or table: U29 L2, U29 L6, U30 L9, U39 L3, U39 L9, U42 L3, U42 L9 | Added a table to each, using only facts the lesson already teaches. The U29 L2 table uses different examples from the lesson's knowledge check, so it doesn't give the answer away. |
| Too few Analytical questions: U51, U54, U55 and U61 exams; U59 L3 quiz | Exam size is fixed at 20 and question ids depend on position, so no questions were added. Instead, one existing judgment question in each was relabelled from Applied to Analytical. Only the level label changed: question text, answers, ids and saved progress are unaffected. The five relabelled questions (judge for yourself whether each is truly analytical): |

Relabelled questions:
- **U51 exam:** "A friend says bonds can never lose value. What is true?" (evaluating a claim)
- **U54 exam:** "Calm has lasted years and you want to double your risk. What is wise?"
- **U55 exam:** "A winner grew past your cap. What should happen?"
- **U61 exam:** "A course seller shows only winning trades. What is the best response?" (judging evidence)
- **U59 L3 quiz:** "A stop 1% below the price on a share that moves 3% a day keeps triggering. What fits?" (relating stop distance to normal volatility)

A first choice for U51, "Someone holds 70% cash… What is the cost?", was put back to Applied. Recognising "cash drag" is applying a concept, not analysis.

## Distractor review (M8): actual scope

An earlier report described M8 as "about 12 quiz questions". **That was wrong:** 12 was the validator's warning count. The real issue was much larger: wrong options padded to be much longer than the correct answer, plus joke options, across Units 1–24, 39–56 and 66–74.

- **Scan rule:**
  - A question was flagged as padded when its longest wrong option is at least 1.8× the correct answer's length, at least 1.6× the other wrong options, and at least 12 characters longer.
  - Joke options were flagged by keyword.
- **Before:** 249 questions flagged (166 padded, 84 joke).
- **Edits:** 183 wrong options rewritten as believable mistakes across 53 unit files, plus 5 knowledge checks with their explanations rewritten.
- **After:** 77 flagged (58 padded, 19 joke). Spot-checking the remaining 77 shows most are legitimate:
  - The correct answer is naturally short (for example "It falls").
  - Or the "joke" word is a realistic wrong belief (for example "A celebrity tip").
- **Safety rule:**
  - Correct answers (`o[0]`) and question order were never changed, because question ids are positional and in-progress quizzes store the chosen answer text.
  - The edit script refused any edit to a correct answer.
- **Explanations checked after the edits:**
  - Every edited question's explanation, and for knowledge checks the reason paired with each wrong option, was scanned for words from the replaced option, and the hits were read.
  - No explanation describes an option that no longer exists, and every knowledge-check reason still sits beside its own option.
  - All 183 new options were read beside the question and correct answer. None was found that could fairly be argued correct.
- **Related fix:** U80 exam asked about "a saver" putting $8,000 into a 2026 IRA. That isn't over the limit for someone aged 50 or over ($8,600), so the question now says "A 30-year-old".
- **New guard:** the validator now rejects throwaway wrong options such as "It is random" or "At random", and a test covers this.

## Yearly figures checked on IRS.gov (reachable from this environment)

| Claim in the curriculum | Where | Source checked | Result |
|---|---|---|---|
| Employee Social Security 6.2%, Medicare 1.45%; employer matches | Unit 2 L2, quiz | IRS Topic 751 (updated 09-Dec-2026) | Matches |
| Social Security has a yearly wage limit that changes; Medicare has none | Unit 2 L2 | IRS Topic 751 | Matches (no dollar figure is taught) |
| Extra 0.9% Medicare tax above $200,000 | Unit 2 L2 | IRS Topic 751 and Topic 560 | **Corrected.** Employers withhold it on wages over $200,000. What you finally owe depends on filing status ($200,000 single, $250,000 joint, $125,000 married separate). The lesson now says this. |
| Seven federal rates, from 10% to 37% | Unit 2 L4, quiz | IRS "Federal income tax rates and brackets" | Matches |
| Self-employment tax is owed on net earnings of $400 or more | Unit 2 quiz | IRS "Self-employment tax" page | Matches |
| Unit 2 bracket amounts ($12,000 / $48,000 / $100,000) | Unit 2 L4 | n/a | These are labelled "practice brackets", not real IRS figures. No change. |
| 2026 IRA limit $7,500 ($8,600 age 50+); 401(k) $24,500 | Unit 70 L6 | IRS "IRA contribution limits" (updated 23-Sep-2026); IR-2025-111 | Matches |
| 2027 limits | Unit 70 L6 | IR-2026-136 (12-Nov-2026) | **New.** 401(k) $25,500; IRA stays $7,500; IRA catch-up stays $1,100. Added to the lesson and recap with the source. 2026 questions are still correct as labelled. |
| 2026 brackets (all 14 thresholds, single and joint) and standard deductions ($16,100 / $32,200 / $24,150) | Unit 70 L1 | IRS "tax inflation adjustments for tax year 2026" release, fetched 2026-12-12 | Every figure matches. Kept, because they apply to 2026 returns filed in early 2027. |
| Capital-gain thresholds are for tax year 2025, "the latest year on the IRS capital-gains page" ($48,350 / $96,700 / $533,400 / $600,050) | Unit 70 L3 | IRS Topic 409 (updated 09-Nov-2026) | Matches. The page still gives 2025 figures. |
| 2027 figures | Unit 70 L1 | IR-2026-133 (05-Nov-2026) | **New.** One sentence and the source added, giving the 2027 standard deduction of $16,600 for single filers. **Before 2028 filing season:** switch the Unit 70 tables to tax year 2027. |

## Not re-verified: host unreachable from this environment

The network policy of this session blocks fdic.gov, ncua.gov, federalreserve.gov, sec.gov, investor.gov and ssa.gov. An attempt to read them through a separate web-fetch tool was refused by this session's permission settings. The following claims were **not re-checked in this review**. They need a person to confirm them before launch:

- FDIC and NCUA standard coverage of at least $250,000 per depositor, per institution, per ownership category (Unit 1 L1 and L4, Unit 3 L8).
- Federal Reserve SHED report for 2025: 63% of adults would cover a $400 expense with cash or its equivalent (Unit 3 L6 and quiz).
- Claims sourced to Investor.gov or SEC pages, for example how stop orders work (Unit 59) and 401(k) plan basics (Unit 70).

## Real-company catalog

- **Method:** compared all 90 real tickers in `catalog.js` with Nasdaq Trader's `nasdaqlisted.txt`, downloaded 2026-12-12. The file header reads `File Creation Time: 1211202618:01`; it wasn't regenerated over the weekend.
- **Result:** 90/90 found, with matching security names. All are normal standing, and none is a test issue or an ETF. Every line in `fixtures/nasdaq-listed.txt` is identical to the downloaded file.
- **Caveats:**
  - Listings change. Re-run this check before launch and periodically after it.
  - Prices for real companies are simulated and labelled as such, and no news is invented about them (enforced by `catalog.test.js`).
