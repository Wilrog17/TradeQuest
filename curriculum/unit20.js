/* Unit 20: Comparing Investment Opportunities (compact tier).
   Pulls together Units 11-19. No new time-sensitive facts; all returns, fees, tax rates and inflation figures in
   examples are fictional and chosen for arithmetic. Checked 2026-12-10. */
const {pick} = require('./sources');
const {q, x, c, xc, chk} = require('./compact');
const SRC = pick('guide', 'risk', 'alloc', 'fundFees', 'compound', 'cpi', 'brackets', 'finraStatements');

const lessons = [
{
  title: 'A Framework for Comparing Investments', level: 'Foundational', minutes: 8,
  objectives: ['List the factors used to compare investments.', 'Explain why return alone is not enough.', 'Match investments to goals.'],
  intro: 'Stocks, bonds, funds, real estate, commodities and crypto each have strengths and weaknesses. Comparing them sensibly takes a consistent set of questions, so that a flashy return does not hide risks, costs or a poor fit with your goals.',
  sections: [
    {h: 'Seven questions', blocks: [
      {p: 'A simple framework compares any investment on seven factors. **Expected return**: what it might earn and from what source. **Risk**: how much and how often it could lose value. **Liquidity**: how quickly you can sell at a fair price. **Costs**: fees, spreads and loads. **Taxes**: how its returns are taxed. **Time horizon**: how long the money can stay invested. **Fit**: whether it serves a clear purpose in your plan. Asking all seven every time keeps comparisons honest.'},
      {table: {head: ['Factor', 'Question to ask'], rows: [['Return', 'Where would returns come from?'], ['Risk', 'How much could I lose, and how often?'], ['Liquidity', 'How fast can I sell at a fair price?'], ['Costs', 'What will I pay each year and to trade?'], ['Taxes', 'How are gains and income taxed?'], ['Horizon', 'When will I need this money?'], ['Fit', 'What job does it do in my plan?']]}}
    ]},
    {h: 'Why return alone misleads', blocks: [
      {p: 'A higher return usually comes with higher risk, and past returns do not guarantee future ones. An investment that earned 30% last year may have done so by taking risks that could produce a 30% loss next year. Costs and taxes come out of returns, so two investments with the same headline return can leave very different amounts. And an investment that is excellent for a 30-year goal can be a poor choice for money needed next year.'},
      chk('Two funds both returned 9% last year. What is the best next step?', 'Compare risk, costs and fit', ['Buy whichever is cheaper to say', 'Assume they are identical', 'Pick the one with a nicer name'], ['Name length has nothing to do with quality.', 'Equal past returns can hide very different risks and costs.', 'Names do not reveal holdings, risk or fees.'], 'Equal returns say little about risk, costs, taxes or how each fits your goals.')
    ]}
  ],
  terms: [['Comparison framework', 'A consistent set of factors for judging investments.'], ['Liquidity', 'How quickly an asset can be sold at a fair price.'], ['Fit', 'How well an investment serves a goal in your plan.']],
  recap: ['Compare return, risk, liquidity, costs, taxes, horizon and fit.', 'Higher return usually means higher risk.', 'The same investment can suit one goal and not another.'],
  sources: [SRC.guide, SRC.risk],
  quiz: [
    q('F', 'concept', 'Which factor describes how quickly an asset can be sold at a fair price?', 'Liquidity', ['Expected return', 'Cost basis', 'Dividend yield'], 'Liquidity measures how easily an investment converts to cash.'),
    q('F', 'concept', 'Does a high past return guarantee a high future return?', 'No', ['Yes, always', 'Yes, by law', 'Only for funds'], 'Past performance does not guarantee future results.'),
    c('A', 'A fund rose from $10,000 to $11,400. What was its return?', 'pctChange', [10000, 11400], 'pct1', [1.4, 114, 12.3], ok => `Divide the $1,400 gain by $10,000: 1,400 ÷ 10,000 = ${ok}.`),
    c('A', 'An investment fell from $8,000 to $6,800. What was its return?', 'pctChange', [8000, 6800], 'pct1', [-1.2, 15, -17.6], ok => `Divide the change by the start: (6,800 − 8,000) ÷ 8,000 = ${ok}.`),
    q('A', 'scenario', 'Ava needs her money in 8 months for tuition. Which factor matters most?', 'Time horizon', ['Last year’s top return', 'A fund’s logo design', 'Its ticker symbol'], 'Money needed soon cannot ride out large losses.'),
    q('A', 'scenario', 'An investment returned 30% last year by taking big risks. What should Leo expect?', 'Possible large losses too', ['A guaranteed 30% every year', 'No risk ahead', 'Fixed returns'], 'High-risk strategies can lose as sharply as they gain.'),
    q('N', 'reasoning', 'Why ask the same questions about every investment?', 'It keeps comparisons fair', ['It raises your returns over time', 'It removes taxes', 'It guarantees gains'], 'A consistent checklist stops one factor from hiding the others.'),
    q('N', 'reasoning', 'Why can one investment fit one goal but not another?', 'Goals differ in horizon and risk', ['Investments change names over time', 'Taxes are always equal for every goal', 'Risk is the same for every investor'], 'A long-term goal can absorb swings that a short-term goal cannot.')
  ]
},
{
  title: 'Expected Returns and Their Sources', level: 'Analytical', minutes: 9,
  objectives: ['Identify where an investment’s return comes from.', 'Calculate an expected return from scenarios.', 'Explain why expected returns are estimates.'],
  intro: 'Every investment earns money from somewhere: business profits, interest, rent or simply someone paying a higher price later. Knowing the source helps you judge how reliable a return is, and scenario math helps you think in ranges rather than single guesses.',
  sections: [
    {h: 'Sources of return', blocks: [
      {table: {head: ['Investment', 'Main source of return'], rows: [['Stocks', 'Business profits, dividends and growth'], ['Bonds', 'Interest, plus price changes'], ['REITs and property', 'Rent and property values'], ['Commodities', 'Price changes and futures roll effects'], ['Crypto', 'Price changes driven by demand'], ['Cash savings', 'Interest']]}},
      {p: 'Returns backed by cash flows, such as profits, interest and rent, have an economic engine behind them. Returns that depend only on someone paying more later rely entirely on future demand, which can vanish. That does not make them wrong to hold, but it makes them more speculative.'}
    ]},
    {h: 'Thinking in scenarios', blocks: [
      {p: 'An **expected return** combines possible outcomes, each weighted by its estimated probability. It is a planning estimate, not a forecast you can count on. The probabilities and outcomes are guesses, and real results can fall far outside them. Looking at the full range, including the bad case, is as important as the average.'},
      {calc: {title: 'Worked example: an expected return (fictional)', given: ['Good year (50%): +20%. Normal year (30%): +5%. Bad year (20%): −15%.'], steps: ['0.50 × 20 = 10.0.', '0.30 × 5 = 1.5.', '0.20 × −15 = −3.0.', 'Sum: 10.0 + 1.5 − 3.0 = 8.5%.'], result: 'The expected return is 8.5%, but one year in five could lose 15%.'}},
      chk('Which return source has an economic engine behind it?', 'Rent from tenants', ['Hype on social media', 'A rumor of a buyer', 'A celebrity endorsement'], ['Hype can vanish overnight and produces no income.', 'A rumor is not a source of cash flow.', 'Endorsements do not generate profits, interest or rent.'], 'Rent is a cash flow paid by tenants, not a hope for a higher price.')
    ]}
  ],
  terms: [['Expected return', 'A probability-weighted average of possible returns.'], ['Cash flow', 'Money an investment pays out, such as interest or rent.'], ['Scenario', 'One possible outcome used in planning.']],
  recap: ['Know where a return comes from.', 'Cash-flow returns are less speculative.', 'Expected returns are estimates; check the bad case.'],
  sources: [SRC.risk, SRC.guide],
  quiz: [
    q('F', 'concept', 'What is the main source of a bond’s return?', 'Interest', ['Rent', 'Roll yield', 'Hype'], 'Bonds pay interest, with price changes adding or subtracting.'),
    q('F', 'concept', 'What does an expected return weight each outcome by?', 'Its probability', ['Its tax rate', 'Its ticker', 'Its age'], 'Each outcome counts in proportion to how likely it is.'),
    c('A', 'Outcomes: 60% chance of +12%, 40% chance of −4%. What is the expected return?', 'expected', [[[0.6, 12], [0.4, -4]]], 'pct1', [8, 4, 16], ok => `0.60 × 12 + 0.40 × −4 = 7.2 − 1.6 = ${ok}.`),
    c('A', 'Outcomes: 25% chance of +30%, 50% of +6%, 25% of −20%. What is the expected return?', 'expected', [[[0.25, 30], [0.5, 6], [0.25, -20]]], 'pct1', [16, 5.3, 12.5], ok => `0.25 × 30 + 0.50 × 6 + 0.25 × −20 = 7.5 + 3 − 5 = ${ok}.`),
    q('A', 'scenario', 'An investment’s only return source is “others will pay more later.” How should Max view it?', 'As more speculative', ['As guaranteed', 'As a bond', 'As insured by the government'], 'With no cash flows, returns depend entirely on future demand.'),
    q('A', 'scenario', 'An 8% expected return has a 20% chance of −25%. What should Gia weigh?', 'The bad case', ['Only the 8%', 'The ticker', 'Nothing more'], 'The average hides a painful outcome she must be able to bear.'),
    q('N', 'reasoning', 'Why are expected returns only estimates?', 'Inputs are guesses', ['They are set by law', 'They are guaranteed', 'They use future data'], 'Probabilities and outcomes are judgments that may prove wrong.'),
    q('N', 'reasoning', 'Why do cash-flow returns tend to be more reliable?', 'Payments support value', ['They never fall in value', 'They are insured', 'They avoid taxes'], 'Profits, interest and rent give an economic basis for value.')
  ]
},
{
  title: 'Comparing Risk', level: 'Analytical', minutes: 9,
  objectives: ['Describe several kinds of investment risk.', 'Compare ranges of outcomes.', 'Use worst-case thinking.'],
  intro: 'Risk is more than one number. An investment can swing in price, lose value to inflation, default, be hard to sell or be concentrated in one company. Comparing risk well means asking which risks apply and how bad the bad years could be.',
  sections: [
    {h: 'Kinds of risk', blocks: [
      {list: ['**Market risk**: prices fall with the broad market.', '**Credit risk**: a borrower fails to pay.', '**Interest rate risk**: rising rates lower bond and property values.', '**Inflation risk**: returns fail to keep up with rising prices.', '**Liquidity risk**: you cannot sell quickly at a fair price.', '**Concentration risk**: too much in one holding.']},
      {p: 'Different investments carry different mixes. Cash savings carry little market risk but significant inflation risk over long periods. Stocks carry market risk but have historically outpaced inflation over long periods. A single small token can carry nearly every risk at once.'}
    ]},
    {h: 'Ranges and worst cases', blocks: [
      {p: 'A useful habit is to look at the **range** of past yearly returns and the **worst drawdown**, then ask whether you could live through that again without selling. Two investments with similar averages can have very different ranges. The narrower range is easier to hold through hard times, which often matters more than a slightly higher average.'},
      {table: {head: ['Investment (fictional)', 'Average yearly return', 'Best year', 'Worst year'], rows: [['Fund A', '7%', '+18%', '−9%'], ['Fund B', '7.5%', '+42%', '−38%'], ['Savings account', '3%', '+4%', '+1%']]}},
      chk('Fund A and Fund B have similar averages, but B’s worst year was −38%. What does this show?', 'B is far riskier', ['They are equal', 'B is safer', 'Averages tell all'], ['Similar averages can hide very different swings.', 'A −38% year shows much more downside, not less.', 'The range reveals what the average hides.'], 'B’s much wider range means larger possible losses.')
    ]}
  ],
  terms: [['Credit risk', 'The risk a borrower fails to pay.'], ['Inflation risk', 'The risk returns fail to keep pace with prices.'], ['Range of returns', 'The spread between the best and worst results.']],
  recap: ['Risk comes in many kinds.', 'Ranges and worst years reveal what averages hide.', 'Choose risks you can live through.'],
  sources: [SRC.risk, SRC.alloc],
  quiz: [
    q('F', 'concept', 'What is credit risk?', 'A borrower failing to pay', ['Prices rising', 'A fund closing early', 'A fee increase on your account'], 'Credit risk is the chance of default by a borrower.'),
    q('F', 'concept', 'Which risk is largest for cash over long periods?', 'Inflation risk', ['Market crashes', 'Default by the FDIC', 'Liquidity risk'], 'Cash can lose purchasing power when inflation outpaces interest.'),
    c('A', 'A fund’s best year was +24% and worst −16%. What is the range in points?', 'diff', [24, -16], 'num1', [8, 1.5, 24], ok => `Subtract the worst from the best: 24 − (−16) = ${ok} points.`),
    c('A', 'A $25,000 holding has a worst year of −22%. What is that loss in dollars?', 'share', [25000, 22], 'usd', [2200, 19500, 22000], ok => `Multiply the holding by 22%: 22% × 25,000 = ${ok}.`),
    q('A', 'scenario', 'Ian owns 60% of his portfolio in one company’s stock. Which risk stands out?', 'Concentration risk', ['Inflation risk only', 'No risk at all', 'Currency risk only'], 'Too much in one holding exposes him to that company’s problems.'),
    q('A', 'scenario', 'Rates rise sharply. Which holdings are most directly hurt?', 'Long-term bonds', ['Cash savings', 'A checking account', 'Short-term CDs'], 'Long-term bond prices fall most when rates rise.'),
    q('N', 'reasoning', 'Why can a narrower range matter more than a higher average?', 'It is easier to hold', ['It always earns more', 'It removes risk', 'It avoids taxes'], 'Investors who can stay invested through bad years get the long-term return.'),
    q('N', 'reasoning', 'Why can a small token carry nearly every risk?', 'Volatile, illiquid and concentrated', ['It is insured by the FDIC', 'It pays steady interest to holders', 'It is diversified across many assets'], 'Small tokens combine price swings, thin trading and concentration.')
  ]
},
{
  title: 'Risk and Return Together', level: 'Analytical', minutes: 9,
  objectives: ['Explain the risk-return trade-off.', 'Compare return per unit of risk.', 'Recognize when extra risk is not rewarded.'],
  intro: 'Higher expected returns usually require accepting more risk. But not every risk is rewarded. Comparing how much return an investment offers for the risk it carries helps you avoid paying for risk that does not pay you back.',
  sections: [
    {h: 'The trade-off', blocks: [
      {p: 'Across asset classes, investments with higher expected returns have generally come with larger swings: cash has the lowest risk and lowest long-run return, bonds are in the middle and stocks have been higher on both. This **risk-return trade-off** is a tendency, not a promise, and it applies to broad, diversified holdings. Risk that can be diversified away, such as owning one company instead of many, is generally not rewarded with a higher expected return, because investors can remove it cheaply.'},
      {calc: {title: 'Worked example: return per unit of risk (fictional)', given: ['Fund A: 6% expected return, 10% worst-year loss. Fund B: 8% expected return, 25% worst-year loss.'], steps: ['A: 6 ÷ 10 = 0.60 of return per point of worst-year loss.', 'B: 8 ÷ 25 = 0.32.'], result: 'A offers more return for each unit of downside in this simple comparison.'}}
    ]},
    {h: 'Unrewarded risk', blocks: [
      {p: 'Examples of risk that usually does not pay include holding a single stock instead of a diversified fund, paying high fees for active strategies that trail their benchmarks, and using leverage without a clear edge. Professionals use measures that divide return by volatility, but the idea is the same: compare what you get with what you risk, and remove risk that is not paying you.'},
      chk('Why is the risk of owning one stock instead of many usually not rewarded?', 'It can be diversified away', ['One stock always wins', 'It is insured', 'Laws require it'], ['No single stock is assured to beat a fund.', 'Stocks are not insured against loss.', 'No law requires holding one stock.'], 'Because diversification removes company-specific risk cheaply, markets do not pay extra for bearing it.')
    ]}
  ],
  terms: [['Risk-return trade-off', 'The tendency for higher expected returns to come with more risk.'], ['Diversifiable risk', 'Risk that can be reduced by holding many investments.'], ['Return per unit of risk', 'Expected return compared with the risk taken.']],
  recap: ['More expected return usually means more risk.', 'Diversifiable risk is generally not rewarded.', 'Compare return relative to risk.'],
  sources: [SRC.risk, SRC.alloc],
  quiz: [
    q('F', 'concept', 'Which has had the lowest long-run return and risk?', 'Cash', ['Stocks', 'Crypto', 'Commodities'], 'Cash is the most stable but has earned the least over long periods.'),
    q('F', 'concept', 'Which risk is generally not rewarded?', 'Diversifiable risk', ['Market risk', 'Inflation risk', 'Interest rate risk'], 'Risk you can remove cheaply by diversifying earns no extra expected return.'),
    c('A', 'Fund X expects 9% with a 30% worst-year loss. What is return per point of loss?', 'ratio', [9, 30], 'num1', [3.3, 0.9, 39], ok => `Divide the expected return by the worst-year loss: 9 ÷ 30 = ${ok}.`),
    c('A', 'Fund Y expects 5% with a 5% worst-year loss. What is return per point of loss?', 'ratio', [5, 5], 'num1', [5, 0.5, 25], ok => `Divide the expected return by the worst-year loss: 5 ÷ 5 = ${ok}.`),
    q('A', 'scenario', 'A fund charges 1.5% and trails its index yearly. What kind of risk is Ted paying for?', 'Unrewarded risk', ['Rewarded market risk', 'No risk', 'Insured risk'], 'High costs and underperformance add risk without added return.'),
    q('A', 'scenario', 'Two funds expect 7%; one has half the swings. Which is more efficient?', 'The calmer fund', ['The swingier fund', 'Neither one', 'Both equally'], 'Same expected return with less risk is a better trade-off.'),
    q('N', 'reasoning', 'Why is the risk-return trade-off not a promise?', 'Higher risk can still lose', ['Returns are fixed in advance', 'Risk is insured', 'Markets never fall'], 'Accepting risk makes higher returns possible, not certain.'),
    q('N', 'reasoning', 'Why does leverage without an edge add unrewarded risk?', 'It magnifies losses equally', ['It guarantees gains', 'It lowers costs', 'It removes taxes'], 'Leverage amplifies both directions without improving the odds.')
  ]
},
{
  title: 'Liquidity and Time Horizon', level: 'Foundational', minutes: 8,
  objectives: ['Compare investments by liquidity.', 'Match investments to time horizons.', 'Explain the cost of needing money at the wrong time.'],
  intro: 'An investment that is excellent over 20 years can be a poor choice for money needed next spring. Matching what you own to when you will need it protects you from being forced to sell at a bad time.',
  sections: [
    {h: 'Liquidity compared', blocks: [
      {table: {head: ['Investment', 'Typical liquidity'], rows: [['Savings and money market accounts', 'Very high, usually same or next day'], ['Listed stocks, ETFs, listed REITs', 'High during market hours'], ['Mutual funds', 'High, at end-of-day price'], ['CDs', 'Moderate, early withdrawal penalties'], ['Rental property', 'Low, months to sell'], ['Non-traded REITs, private deals', 'Very low, possibly years']]}},
      {p: 'High liquidity does not mean a stable price. A stock can be sold in seconds, but possibly at a loss. Liquidity tells you how fast you can sell; risk tells you what price you might get.'}
    ]},
    {h: 'Matching to horizon', blocks: [
      {p: 'A common guideline is that money needed within a few years belongs in stable, liquid holdings such as savings, CDs or short-term bonds, because there may not be time to recover from a market fall. Money for goals ten or more years away can usually take more market risk, since time allows recovery and growth. Being forced to sell investments during a downturn, because the money was needed, turns a temporary decline into a permanent loss.'},
      {calc: {title: 'Worked example: selling at the wrong time (fictional)', given: ['$20,000 in stocks for a home down payment. Stocks fall 25% the month before the purchase.'], steps: ['Value: 20,000 × 0.75 = $15,000.', 'Shortfall: 20,000 − 15,000 = $5,000.'], result: 'Short-term money in stocks left the buyer $5,000 short.'}},
      chk('Where does money for a car purchase next year usually belong?', 'Stable, liquid savings', ['A single stock', 'A crypto token', 'A rental property'], ['A single stock could fall sharply before the purchase.', 'Crypto is highly volatile over a year.', 'Property is slow to sell and illiquid.'], 'Money needed soon should not be exposed to large price swings.')
    ]}
  ],
  terms: [['Time horizon', 'How long until money will be needed.'], ['Forced selling', 'Selling because cash is needed, regardless of price.'], ['Early withdrawal penalty', 'A charge for taking money out of a CD before it matures.']],
  recap: ['Liquidity is speed of sale, not price stability.', 'Short-term money belongs in stable, liquid holdings.', 'Forced selling turns declines into losses.'],
  sources: [SRC.guide, SRC.alloc],
  quiz: [
    q('F', 'concept', 'Which is usually least liquid?', 'A non-traded REIT', ['A savings account', 'A listed ETF', 'A money market fund'], 'Non-traded REITs may be hard to sell for years.'),
    q('F', 'concept', 'Does high liquidity guarantee a stable price?', 'No', ['Yes, always', 'Yes, by law', 'Only for stocks'], 'You can sell a stock fast, but possibly at a loss.'),
    c('A', '$12,000 in stocks falls 30% right before it is needed. How much is left?', 'product', [12000, 0.7], 'usd', [3600, 8800, 15600], ok => `Keep 70% of the value: 12,000 × 0.70 = ${ok}.`),
    c('A', 'A CD penalty is 3 months of interest on $10,000 at 4% a year. What is the penalty?', 'product', [10000, 0.04, 0.25], 'usd', [400, 1000, 300], ok => `One year of interest is $400; three months is a quarter: 400 × 0.25 = ${ok}.`),
    q('A', 'scenario', 'Mo’s goal is 25 years away. What can his money usually take?', 'More market risk', ['No risk at all', 'Only cash in the bank', 'Only CDs'], 'A long horizon allows time to recover from declines.'),
    q('A', 'scenario', 'Lia needs her down payment in 6 months. Which holding fits best?', 'A high-yield savings account', ['A small-cap fund', 'A crypto token', 'A rental duplex'], 'Stable, liquid savings protect money needed soon.'),
    q('N', 'reasoning', 'Why does forced selling cause permanent losses?', 'There is no time to recover', ['Prices always rise', 'Losses are refunded', 'Taxes vanish'], 'Selling at the low locks in a decline that might have reversed.'),
    q('N', 'reasoning', 'Why can long horizons accept more swings?', 'Time allows recovery', ['Risk disappears', 'Returns are fixed', 'Markets stop falling'], 'Over long periods, diversified holdings have time to recover from declines.')
  ]
},
{
  title: 'Costs: Fees, Spreads and Loads', level: 'Analytical', minutes: 9,
  objectives: ['Identify the costs of different investments.', 'Calculate the long-run effect of fees.', 'Compare total costs across options.'],
  intro: 'Costs are one of the few things investors control. They come in many forms, from yearly fund fees to trading spreads to dealer markups, and over decades they compound into large sums.',
  sections: [
    {h: 'Kinds of costs', blocks: [
      {table: {head: ['Cost', 'Where it appears'], rows: [['Expense ratio', 'Funds and ETFs, yearly'], ['Sales load', 'Some mutual funds and annuities'], ['Bid-ask spread', 'Stocks, ETFs, bonds, crypto'], ['Dealer markup', 'Coins, some bonds'], ['Advisory fee', 'Managed accounts, yearly'], ['Commissions and up-front fees', 'Non-traded REITs, some products']]}},
      {p: 'Some costs are visible, such as an expense ratio. Others are hidden in prices, such as spreads and markups. Comparing investments fairly means adding up all of them, including what it costs to get out.'}
    ]},
    {h: 'Costs compound', blocks: [
      {p: 'A cost taken every year reduces the amount left to grow, so its effect compounds. A 1.5-point yearly difference may look small, but over decades it can claim a large share of the final value. Lower costs do not guarantee better results, but for similar investments, the cheaper one starts with an advantage it keeps every year.'},
      {calc: {title: 'Worked example: 10 years of costs (fictional)', given: ['$10,000 earning 6.5% after a 0.10% fee, versus 5.0% after a 1.60% fee, for 10 years.'], steps: ['Low cost: 10,000 × 1.065^10 ≈ $18,771.', 'High cost: 10,000 × 1.05^10 ≈ $16,289.'], result: 'The higher-cost option leaves about $2,480 less after 10 years.'}},
      chk('Which cost is hidden in the price of a trade?', 'The bid-ask spread', ['The expense ratio', 'The advisory fee', 'An account statement'], ['The expense ratio is stated in fund documents.', 'An advisory fee is billed or disclosed separately.', 'A statement is a report, not a cost.'], 'The spread is the gap between buying and selling prices, paid inside the trade.')
    ]}
  ],
  terms: [['Sales load', 'A commission charged when buying or selling some funds.'], ['Advisory fee', 'A yearly fee for managing an account.'], ['Total cost', 'All fees, spreads and charges added together.']],
  recap: ['Costs include fees, loads, spreads and markups.', 'Yearly costs compound over time.', 'Compare total costs, including exit costs.'],
  sources: [SRC.fundFees, SRC.compound],
  quiz: [
    q('F', 'concept', 'Which cost do some mutual funds charge on purchase?', 'A sales load', ['A network fee', 'A margin call', 'A redemption gain'], 'Sales loads are commissions on buying or selling some funds.'),
    q('F', 'concept', 'Why do yearly fees compound?', 'They shrink what grows', ['They are refunded', 'They raise returns', 'They apply once'], 'Each year’s fee leaves less money to compound.'),
    c('A', 'A 5.75% load is charged on a $12,000 purchase. What is the load?', 'feeCost', [12000, 5.75], 'usd', [575, 6900, 1200], ok => `Multiply the purchase by the load: 5.75% × 12,000 = ${ok}.`),
    c('A', '$10,000 grows 10 years at 6.5% after fees. About what is it worth?', 'fv', [10000, 0.065, 10], 'usd', [16500, 16289, 11000], ok => `Compounding at 6.5%: 10,000 × 1.065^10 ≈ ${ok}.`),
    c('A', 'An advisory fee of 1% applies to $150,000. What is the yearly fee?', 'feeCost', [150000, 1], 'usd', [15000, 150, 1000], ok => `Multiply the balance by the fee: 1% × 150,000 = ${ok}.`),
    q('A', 'scenario', 'Two similar index funds charge 0.05% and 0.95%. Which starts ahead?', 'The 0.05% fund', ['The 0.95% fund', 'They are equal', 'Neither one'], 'For similar holdings, lower costs leave more to compound.'),
    q('N', 'reasoning', 'Why include exit costs when comparing?', 'Selling can be costly', ['Exits are always free', 'They raise returns', 'They are refunded'], 'Spreads, penalties and loads on sale reduce what you keep.'),
    q('N', 'reasoning', 'Why don’t lower costs guarantee better results?', 'Holdings and risk differ', ['Costs never matter', 'Fees are refunded', 'Returns are fixed'], 'Cost is one factor; what you own drives results too.')
  ]
},
{
  title: 'Taxes and After-Tax Returns', level: 'Analytical', minutes: 9,
  objectives: ['Explain how different returns are taxed.', 'Calculate after-tax returns.', 'Use account types to reduce taxes.'],
  intro: 'What you keep matters more than what you earn. Interest, dividends and gains can be taxed differently, and the type of account changes the picture again. Comparing investments after tax can change which one looks best.',
  sections: [
    {h: 'Different returns, different taxes', blocks: [
      {p: 'In a taxable account, bond interest and most REIT dividends are generally taxed as **ordinary income**. Qualified stock dividends and long-term capital gains on assets held more than a year are generally taxed at lower rates. Short-term gains are taxed as ordinary income. Interest on many municipal bonds is generally exempt from federal income tax, and Treasury interest is exempt from state and local income tax. Rates depend on income and current law, so the examples here use simple fictional rates.'},
      {calc: {title: 'Worked example: after-tax yields (fictional rates)', given: ['Corporate bond: 5% taxed at 24%. Municipal bond: 3.9% federally tax-exempt.'], steps: ['Corporate after tax: 5 × (1 − 0.24) = 3.8%.', 'Municipal after tax: 3.9%.'], result: 'The lower-yielding municipal bond keeps slightly more after federal tax for this investor.'}}
    ]},
    {h: 'Account location', blocks: [
      {p: 'Tax-advantaged accounts such as 401(k)s and IRAs defer or avoid taxes on growth, which can make heavily taxed investments more efficient to hold there. Broad stock index funds, which tend to distribute little, are often relatively efficient in taxable accounts. Placing investments where they are taxed least is called **asset location**. Tax rules are complex and change, so this is a general principle, not personal advice.'},
      chk('A 6% taxable bond and a 4.8% tax-exempt bond; your rate is 24%. Which keeps more?', 'The tax-exempt bond', ['The taxable bond', 'They are equal', 'Neither pays'], ['After 24% tax, 6% becomes 4.56%, below 4.8%.', 'The after-tax yields differ.', 'Both bonds pay interest.'], '6% × 0.76 = 4.56%, less than the 4.8% tax-exempt yield.')
    ]}
  ],
  terms: [['After-tax return', 'The return left after taxes.'], ['Asset location', 'Placing investments in accounts where they are taxed least.'], ['Tax-exempt interest', 'Interest not subject to a particular income tax.']],
  recap: ['Interest, dividends and gains are taxed differently.', 'Compare investments after tax.', 'Asset location can reduce taxes.'],
  sources: [SRC.brackets, SRC.guide],
  quiz: [
    q('F', 'concept', 'How is short-term capital gain generally taxed?', 'As ordinary income', ['At 0% always', 'As a gift', 'Tax-free'], 'Gains on assets held a year or less are taxed at ordinary rates.'),
    q('F', 'concept', 'What is asset location?', 'Placing holdings by tax treatment', ['Choosing the closest bank branch', 'Picking which stock exchange to use', 'Moving to a state with no income tax'], 'It means holding investments in the accounts where taxes are lowest.'),
    c('A', 'A 4.5% taxable yield is taxed at 22%. What is the after-tax yield?', 'product', [4.5, 0.78], 'pct2', [0.99, 4.28, 5.49], ok => `Keep 78% of the yield: 4.5% × 0.78 = ${ok}.`),
    c('A', 'A $5,000 short-term gain is taxed at 32%. What is the tax?', 'share', [5000, 32], 'usd', [3400, 160, 1600.5], ok => `Multiply the gain by the rate: 32% × 5,000 = ${ok}.`),
    c('A', 'A $5,000 long-term gain is taxed at 15%. What is the tax?', 'share', [5000, 15], 'usd', [4250, 75, 1500], ok => `Multiply the gain by the rate: 15% × 5,000 = ${ok}.`),
    q('A', 'scenario', 'Jay holds a high-yield bond fund. Where might it be more tax-efficient?', 'In an IRA or 401(k)', ['In a taxable account', 'In a checking account', 'In a safe'], 'Ordinary-income interest is sheltered in tax-advantaged accounts.'),
    q('N', 'reasoning', 'Why can a lower headline yield keep more?', 'Taxes differ', ['Low yields are insured', 'Fees vanish', 'Inflation stops'], 'Tax-exempt or lower-taxed income can beat higher taxed income.'),
    q('N', 'reasoning', 'Why hold a security more than a year before selling, all else equal?', 'Long-term rates are lower', ['Short-term gains are tax-free', 'It doubles returns', 'Laws require it'], 'Long-term capital gains are generally taxed at lower rates.')
  ]
},
{
  title: 'Inflation and Real Returns', level: 'Analytical', minutes: 8,
  objectives: ['Calculate a real return.', 'Compare investments after inflation.', 'Explain why safe can still lose purchasing power.'],
  intro: 'A 4% return sounds positive until prices rise 4% as well. Real returns, after inflation, show whether an investment actually grew your purchasing power, which is what long-term goals require.',
  sections: [
    {h: 'Real returns', blocks: [
      {p: 'The **nominal return** is the percent change in dollars. The **real return** adjusts for inflation and shows the change in what the money can buy. A quick estimate subtracts the inflation rate from the nominal return; the exact figure divides: (1 + nominal) ÷ (1 + inflation) − 1. For long-term goals, real returns are what count, because future costs will be higher.'},
      {calc: {title: 'Worked example: a real return (fictional)', given: ['Nominal return: 6%. Inflation: 3%.'], steps: ['Estimate: 6 − 3 = 3%.', 'Exact: 1.06 ÷ 1.03 − 1 ≈ 2.91%.'], result: 'Purchasing power grew about 2.9%.'}}
    ]},
    {h: 'Safe is not risk-free', blocks: [
      {p: 'Cash and short-term savings rarely lose dollars, but over long periods their returns have often barely kept pace with inflation, and sometimes fallen behind. Stocks have historically delivered higher real returns over long periods, with much larger swings along the way. Inflation-protected bonds, such as TIPS, are designed to adjust with inflation. Comparing investments in real terms helps balance safety today against purchasing power later.'},
      {table: {head: ['Holding (fictional)', 'Nominal return', 'Inflation', 'Approximate real return'], rows: [['Savings account', '3.0%', '3.0%', '0.0%'], ['Bond fund', '4.5%', '3.0%', '1.5%'], ['Stock fund', '8.0%', '3.0%', '5.0%']]}},
      chk('Savings earn 2% while inflation is 4%. What happens to purchasing power?', 'It falls', ['It rises', 'It stays the same', 'It doubles'], ['Prices rising faster than interest means it buys less.', 'A gap between the rates means it changes.', 'Nothing here doubles purchasing power.'], 'A real return of about −2% means the money buys less each year.')
    ]}
  ],
  terms: [['Nominal return', 'The return measured in dollars.'], ['Real return', 'The return after adjusting for inflation.'], ['Purchasing power', 'What money can buy.']],
  recap: ['Real return ≈ nominal − inflation.', 'Long-term goals need positive real returns.', 'Safe holdings can still lose purchasing power.'],
  sources: [SRC.cpi, SRC.compound],
  quiz: [
    q('F', 'concept', 'What does the real return adjust for?', 'Inflation', ['Taxes only', 'Fees only', 'Exchange hours'], 'Real returns remove the effect of rising prices.'),
    q('F', 'concept', 'Which bonds are designed to adjust with inflation?', 'TIPS', ['Junk bonds', 'Zero-coupon corporates', 'Municipal notes'], 'Treasury Inflation-Protected Securities adjust principal with inflation.'),
    c('A', 'A fund returns 7% with 2.5% inflation. What is the exact real return?', 'realReturn', [7, 2.5], 'pct2', [9.5, 4.5, 2.8], ok => `Divide growth by inflation: 1.07 ÷ 1.025 − 1 = ${ok}.`),
    c('A', 'Savings earn 4.5% with 3.5% inflation. What is the exact real return?', 'realReturn', [4.5, 3.5], 'pct2', [8, 1, 1.29], ok => `Divide growth by inflation: 1.045 ÷ 1.035 − 1 = ${ok}.`),
    q('A', 'scenario', 'Bo’s CD pays 3% while inflation runs 5%. What should he notice?', 'A negative real return', ['A guaranteed gain', 'No effect at all', 'A doubled balance'], 'His money grows in dollars but buys less.'),
    q('A', 'scenario', 'Cy is saving for retirement in 35 years. Which measure matters most?', 'Real returns', ['Yesterday’s price', 'Nominal dollars only', 'The ticker'], 'Long-term goals depend on growing purchasing power.'),
    q('N', 'reasoning', 'Why can keeping everything in cash be risky long term?', 'Inflation erodes it', ['Cash always falls', 'Cash is illegal', 'Banks charge 10%'], 'Low real returns can shrink purchasing power over decades.'),
    q('N', 'reasoning', 'Why is subtracting inflation only an estimate?', 'The exact method divides', ['Inflation is fixed', 'Returns are taxed', 'Prices never change'], 'The exact real return uses division, which differs slightly from subtraction.')
  ]
},
{
  title: 'Comparing Across Asset Classes', level: 'Analytical', minutes: 9,
  objectives: ['Summarize the trade-offs of major asset classes.', 'Choose suitable assets for different goals.', 'Combine assets for balance.'],
  intro: 'With the framework in place, you can lay the major asset classes side by side. No single class wins on every factor. That is why most sound plans combine several, each doing a different job.',
  sections: [
    {h: 'Side by side', blocks: [
      {table: {head: ['Asset', 'Return source', 'Risk', 'Liquidity', 'Typical role'], rows: [['Cash savings', 'Interest', 'Low (inflation risk)', 'Very high', 'Emergency fund, near-term goals'], ['Bonds and bond funds', 'Interest', 'Low to moderate', 'High', 'Stability, income'], ['Stock index funds', 'Profits and growth', 'Moderate to high', 'High', 'Long-term growth'], ['REITs', 'Rent', 'Moderate to high', 'High if listed', 'Real estate exposure'], ['Commodities', 'Price changes', 'High', 'Varies', 'Optional diversifier'], ['Crypto', 'Price changes', 'Very high', 'Varies', 'Optional speculation']]}},
      {p: 'Each row shows a different balance of return, risk and liquidity. Cash is reliable but slow. Stocks have historically grown most over long periods but swing sharply. Bonds sit in between. Commodities and crypto are optional and speculative for most individual investors.'}
    ]},
    {h: 'Combining for balance', blocks: [
      {p: 'Because each asset has strengths and weaknesses, combining them can produce a portfolio that fits a goal better than any one alone. A long-term retirement portfolio might be mostly stock funds with some bonds. A goal three years away might be mostly bonds and cash. The mix, called **asset allocation**, is often the most important decision an investor makes, and later units build on it.'},
      {calc: {title: 'Worked example: a blended return (fictional)', given: ['60% stock fund returns +10%; 40% bond fund returns +3%.'], steps: ['Stocks: 0.60 × 10 = 6.0.', 'Bonds: 0.40 × 3 = 1.2.', 'Total: 7.2%.'], result: 'The mix earns 7.2%, between the two, with less risk than all stocks.'}},
      chk('Which asset class is usually best for an emergency fund?', 'Cash savings', ['Stock index funds', 'Crypto', 'Commodities'], ['Stocks can fall when emergencies strike.', 'Crypto is too volatile for emergency money.', 'Commodities swing widely and pay no income.'], 'Emergency money must be stable and available immediately.')
    ]}
  ],
  terms: [['Asset class', 'A group of investments with similar features, such as stocks or bonds.'], ['Asset allocation', 'How a portfolio is divided among asset classes.'], ['Blended return', 'A portfolio’s weighted average return.']],
  recap: ['No asset class wins on every factor.', 'Each class has a typical role.', 'Asset allocation combines them to fit goals.'],
  sources: [SRC.alloc, SRC.risk],
  quiz: [
    q('F', 'concept', 'Splitting a portfolio among stocks, bonds and cash is called what?', 'Asset allocation', ['Picking one hot stock to hold', 'Choosing which bank to use', 'Paying a sales load on a fund'], 'Allocation sets the mix of stocks, bonds, cash and others.'),
    q('F', 'concept', 'Which asset class has historically grown most over long periods?', 'Stocks', ['Cash', 'Short-term CDs', 'Checking accounts'], 'Stocks have had higher long-run returns with larger swings.'),
    c('A', 'A portfolio is 70% stocks (+12%) and 30% bonds (+2%). What is the blended return?', 'weighted', [[[70, 12], [30, 2]]], 'pct1', [14, 7, 8.4], ok => `0.70 × 12 + 0.30 × 2 = 8.4 + 0.6 = ${ok}.`),
    c('A', 'A portfolio is 50% stocks (−20%) and 50% bonds (+4%). What is the blended return?', 'weighted', [[[50, -20], [50, 4]]], 'pct1', [-16, -10, 12], ok => `0.50 × −20 + 0.50 × 4 = −10 + 2 = ${ok}.`),
    q('A', 'scenario', 'Hana’s goal is 3 years away. Which mix fits better?', 'Mostly bonds and cash', ['All stocks', 'All crypto', 'All commodities'], 'Near-term goals need stability more than growth.'),
    q('A', 'scenario', 'Ken, 25, saves for retirement. Which mix is common?', 'Mostly stock funds', ['All cash', 'All CDs', 'All gold'], 'Long horizons usually favor growth assets.'),
    q('N', 'reasoning', 'Why combine asset classes?', 'Strengths offset weaknesses', ['It guarantees gains', 'It removes taxes', 'It ends risk'], 'A mix can balance growth, stability and liquidity.'),
    q('N', 'reasoning', 'Why are crypto and commodities optional for most investors?', 'They are speculative', ['They are illegal', 'They pay interest', 'They are insured'], 'Sound long-term plans can be built without speculative holdings like these.')
  ]
},
{
  title: 'Making a Decision: A Worked Comparison', level: 'Analytical', minutes: 9,
  objectives: ['Apply the framework to a real choice.', 'Score options against a goal.', 'Document a decision.'],
  intro: 'This lesson walks through a full comparison for one goal, using everything in the unit. The aim is not a perfect answer but a clear, reasoned choice you could explain to someone else and revisit later.',
  sections: [
    {h: 'The goal and the options', blocks: [
      {p: 'Rae, 30, has an emergency fund and no high-interest debt. She wants to invest $10,000 for a goal 15 years away. Her options: (A) a broad stock index fund charging 0.05%, (B) an actively managed sector fund charging 1.10% that returned 25% last year, (C) a non-traded REIT paying a 7% distribution with high up-front fees, and (D) a crypto token a friend recommends.'},
      {table: {head: ['Factor', 'A: Index fund', 'B: Sector fund', 'C: Non-traded REIT', 'D: Token'], rows: [['Return source', 'Broad profits', 'One sector', 'Rent, maybe capital', 'Demand only'], ['Risk', 'Market', 'Market plus concentration', 'Property, illiquidity', 'Extreme'], ['Liquidity', 'High', 'High', 'Very low', 'Varies'], ['Cost', 'Very low', 'High', 'High up front', 'Spreads, fees'], ['Fit for 15 years', 'Strong', 'Weak', 'Weak', 'Speculative only']]}}
    ]},
    {h: 'Reaching a decision', blocks: [
      {p: 'Option A fits best: diversified growth from business profits, low cost and high liquidity, suited to a 15-year horizon. B’s great year came from concentration, and its fees are a drag every year. C’s distribution may be partly a return of capital, its fees are high and she might not be able to sell. D depends on demand alone and a friend’s tip is not research. Rae might still put a small amount in a speculative holding, but only knowingly. Writing down the reasons makes it easier to stay the course and to review later.'},
      {calc: {title: 'Worked example: a simple score (fictional)', given: ['Score each option 1 to 5 on return source, risk, liquidity, cost and fit; add the scores.'], steps: ['A: 4 + 3 + 5 + 5 + 5 = 22.', 'B: 3 + 2 + 5 + 2 + 2 = 14.', 'C: 3 + 2 + 1 + 1 + 2 = 9.', 'D: 1 + 1 + 3 + 3 + 1 = 9.'], result: 'The index fund scores highest for this goal.'}},
      chk('Why does a friend’s tip not count as research?', 'It skips the framework', ['Friends are always wrong', 'Tips are illegal', 'Tips are insured'], ['A friend may be right by chance; the problem is the missing analysis.', 'Sharing an opinion is not illegal.', 'No insurance covers investment tips.'], 'A tip gives no information about return source, risk, costs or fit.')
    ]}
  ],
  terms: [['Decision record', 'A written note of why an investment was chosen.'], ['Scoring', 'Rating options on each factor to compare them.'], ['Sector fund', 'A fund focused on one industry.']],
  recap: ['Apply every factor to every option.', 'Score options against the specific goal.', 'Write down your reasons for later review.'],
  sources: [SRC.guide, SRC.finraStatements],
  quiz: [
    q('F', 'concept', 'What does a decision record capture?', 'Why a choice was made', ['Daily prices', 'Tax forms', 'Ticker symbols'], 'Writing reasons helps you review the choice later.'),
    q('F', 'concept', 'Which factor made the sector fund a weak fit?', 'Concentration and cost', ['Its liquidity', 'Its name', 'Its ticker'], 'One-sector exposure and high fees hurt it for this goal.'),
    c('A', 'Scores are 4, 3, 5, 5 and 5. What is the total?', 'sum', [4, 3, 5, 5, 5], 'int', [21, 20, 25], ok => `Add the five scores: 4 + 3 + 5 + 5 + 5 = ${ok}.`),
    c('A', '$10,000 at 7% for 15 years. About what does it grow to?', 'fv', [10000, 0.07, 15], 'usd', [20500, 17000, 25000], ok => `Compounding at 7%: 10,000 × 1.07^15 ≈ ${ok}.`),
    c('A', 'A 1.10% fee on $10,000 versus 0.05%. What is the yearly difference?', 'feeCost', [10000, 1.05], 'usd', [1050, 10.5, 110], ok => `The gap is 1.05%: 1.05% × 10,000 = ${ok} a year.`),
    q('A', 'scenario', 'Rae’s goal changed to 2 years away. Which option fits best now?', 'None; use stable savings', ['The crypto token', 'The sector fund', 'The non-traded REIT'], 'A short horizon calls for stable, liquid holdings.'),
    q('N', 'reasoning', 'Why might the sector fund’s 25% year mislead?', 'It came from concentration', ['It is guaranteed again', 'It means low risk', 'It removes fees'], 'Concentrated bets can reverse as sharply as they rise.'),
    q('N', 'reasoning', 'Why revisit decisions later?', 'Goals and facts change', ['Prices are fixed', 'Fees never change', 'It raises returns'], 'Reviewing keeps holdings aligned with current goals and information.')
  ]
}
];

const exam = [
  x(1, 'F', 'concept', 'Which factor asks when you will need the money?', 'Time horizon', ['Liquidity', 'Expected return', 'Cost'], 'The time horizon is how long money can stay invested.'),
  x(1, 'N', 'reasoning', 'Why is return alone a poor basis for choosing?', 'It ignores risk and costs', ['Returns are guaranteed', 'Risk never matters', 'Costs are always zero'], 'Risk, costs, taxes and fit all shape the real outcome.'),
  xc(2, 'A', 'Outcomes: 70% chance of +9%, 30% chance of −6%. What is the expected return?', 'expected', [[[0.7, 9], [0.3, -6]]], 'pct1', [3, 8.1, 15], ok => `0.70 × 9 + 0.30 × −6 = 6.3 − 1.8 = ${ok}.`),
  x(2, 'F', 'concept', 'Which return source is backed by cash flows?', 'Bond interest', ['Social media hype', 'A rumor', 'A celebrity tip'], 'Interest is a payment, not a hope for a higher price.'),
  x(3, 'A', 'scenario', 'Two funds average 7%, but one lost 35% in its worst year. Which is riskier?', 'The one that lost 35%', ['The other one', 'They are equal', 'Neither'], 'A deeper worst year means more downside risk.'),
  xc(3, 'A', 'A fund’s best year was +30% and worst −12%. What is the range in points?', 'diff', [30, -12], 'num1', [18, 2.5, 30], ok => `Subtract the worst from the best: 30 − (−12) = ${ok} points.`),
  x(4, 'N', 'reasoning', 'Why does the market not pay extra for single-stock risk?', 'It can be diversified away', ['Single stocks are insured', 'Laws cap returns', 'Stocks pay fixed interest'], 'Risk that is cheap to remove earns no added expected return.'),
  xc(4, 'A', 'A fund expects 6% with a 12% worst-year loss. What is return per point of loss?', 'ratio', [6, 12], 'num1', [2, 18, 6], ok => `Divide the expected return by the worst-year loss: 6 ÷ 12 = ${ok}.`),
  x(5, 'F', 'concept', 'Which is usually most liquid?', 'A savings account', ['A rental property', 'A non-traded REIT', 'A private deal'], 'Savings can usually be withdrawn the same or next day.'),
  x(5, 'A', 'scenario', 'Money for a wedding in 10 months sits in a stock fund. What is the risk?', 'Forced selling at a loss', ['Too much interest', 'No risk at all', 'Guaranteed gains'], 'A fall before the date could leave too little.'),
  xc(6, 'A', 'A 4.5% load is charged on $20,000. What is the load?', 'feeCost', [20000, 4.5], 'usd', [450, 9000, 2000], ok => `Multiply the purchase by the load: 4.5% × 20,000 = ${ok}.`),
  x(6, 'F', 'concept', 'Which cost is hidden in trade prices?', 'The bid-ask spread', ['The expense ratio', 'An advisory fee', 'A sales load'], 'The spread is paid inside the trade price.'),
  xc(7, 'A', 'A 5.5% taxable yield is taxed at 24%. What is the after-tax yield?', 'product', [5.5, 0.76], 'pct2', [1.32, 5.26, 4.5], ok => `Keep 76% of the yield: 5.5% × 0.76 = ${ok}.`),
  x(7, 'N', 'reasoning', 'Why might heavily taxed holdings go in an IRA?', 'Taxes are deferred or avoided there', ['IRAs raise the yield of every holding', 'IRAs insure holdings against loss', 'IRAs pay rent on the assets inside'], 'Tax-advantaged accounts shelter yearly taxable income.'),
  xc(8, 'A', 'A bond fund returns 5% with 3% inflation. What is the exact real return?', 'realReturn', [5, 3], 'pct2', [8, 2, 1.67], ok => `Divide growth by inflation: 1.05 ÷ 1.03 − 1 = ${ok}.`),
  x(8, 'F', 'concept', 'What does a negative real return mean?', 'Purchasing power fell', ['Dollars doubled', 'Taxes vanished', 'Fees were refunded'], 'Prices rose faster than the investment grew, so the money buys less.'),
  xc(9, 'A', 'A portfolio is 80% stocks (+5%) and 20% bonds (+5%). What is the blended return?', 'weighted', [[[80, 5], [20, 5]]], 'pct1', [10, 4, 1], ok => `Weight each return by its share: 0.80 × 5 + 0.20 × 5 = 4 + 1 = ${ok}.`),
  x(9, 'N', 'reasoning', 'Why does no single asset class win on every factor?', 'Each trades off return and risk', ['One class always beats the rest', 'Regulators rank them every year', 'All classes have the same returns'], 'Higher return, stability and liquidity rarely come together, so each class gives up something.'),
  x(10, 'A', 'scenario', 'A broad index fund and a pricey sector fund are compared for a 20-year goal. Which usually fits better?', 'The broad index fund', ['The sector fund', 'Neither fund', 'Both equally'], 'Diversification and low cost suit long-term goals.'),
  x(10, 'F', 'concept', 'Why write down an investment decision?', 'To review it later', ['To raise returns', 'To avoid taxes', 'To fix prices'], 'A record helps you check whether the reasons still hold.')
];

module.exports = {unit: 19, tier: 'compact', status: 'complete', title: 'Comparing Investment Opportunities', lessons, exam, sources: SRC};
