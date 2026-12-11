/* Unit 53: Risk and Return (compact tier, plain-language standard). Portfolio block (51–60).
   Facts checked 2026-12-11 against sources already verified for earlier units:
   - Higher potential returns generally come with higher risk; all investments carry some risk (Investor.gov, Risk
     and return; Asset Allocation and Diversification).
   - Compounding means earning returns on past returns (Investor.gov, Compound Interest glossary).
   - Inflation reduces buying power (BLS, CPI FAQ, already in the library as cpi).
   Formulas are plain arithmetic from tools/formulas.js (pctChange, cagr, expected, ratio, diff, fv, weighted). The
   Sharpe ratio is named and described in words only; no published figures are quoted. Drawdown is worked by hand,
   so no lesson depends on the Premium stats panel. All returns and portfolios are fictional. */
const {pick} = require('./sources');
const {q, x, c, xc, chk} = require('./compact');
const SRC = pick('risk', 'alloc', 'guide', 'compound', 'cpi');

const lessons = [
{
  title: 'The Risk–Return Trade-off', level: 'Foundational', minutes: 5,
  objectives: ['State the risk–return trade-off.', 'Place common assets on the spectrum.', 'Spot offers that break the rule.'],
  intro: 'In investing, the chance of higher returns usually comes with more risk. This trade-off is one of the most important ideas in finance, and it is a useful test for any offer you hear about.',
  sections: [
    {h: 'More reward, more risk', blocks: [
      {p: 'Investors generally demand a higher expected return for taking on more risk. Cash is steady but tends to earn little. Bonds usually earn more than cash, with more ups and downs. Stocks have historically earned more than bonds over long periods, with much bigger swings. Investor.gov’s risk and return materials make the same point: potential reward and risk tend to rise together.'},
      {table: {head: ['Asset', 'Typical risk', 'Typical long-run return'], rows: [['Cash', 'Low', 'Low'], ['Bonds', 'Medium', 'Medium'], ['Stocks', 'High', 'Higher'], ['Single small company', 'Very high', 'Highly uncertain']]}}
    ]},
    {h: 'Testing offers', blocks: [
      {p: 'The trade-off gives you a quick test. An offer that promises high returns with little or no risk breaks the pattern, which is a classic warning sign of fraud. Higher risk also doesn’t guarantee higher returns; it only means the range of outcomes is wider, including bigger losses. Taking more risk makes sense only when you have the time and capacity to handle the bad outcomes, and when you are paid for it.'},
      chk('Someone offers “guaranteed 20% a year, no risk.” What does the trade-off suggest?', 'It is a major warning sign', ['It is a rare chance that you should take at once', 'It is normal for bonds', 'It matches stocks’ risk'], ['High returns with no risk break the basic trade-off.', 'Bonds don’t promise that.', 'Stocks have large risks, not none.'], 'Promises of high returns with no risk are a common sign of fraud.')
    ]}
  ],
  terms: [['Risk–return trade-off', 'Higher potential returns come with higher risk.'], ['Expected return', 'The average return you might anticipate, not a promise.'], ['Warning sign', 'A clue that an offer may be a scam.']],
  recap: ['Higher potential return usually means higher risk.', 'High return with no risk is a red flag.', 'More risk widens outcomes, both ways.'],
  sources: [SRC.risk, SRC.alloc],
  quiz: [
    q('F', 'concept', 'Which asset usually has both the lowest risk and lowest return?', 'Cash', ['Stocks of small, fast-growing companies', 'Bonds', 'Single shares'], 'Cash is steady but tends to earn little.'),
    q('F', 'concept', 'Does higher risk guarantee higher returns?', 'No; outcomes just vary more', ['Yes, over any period longer than a year', 'Only for bonds', 'Only for funds'], 'More risk widens the range of results, including losses.'),
    c('A', 'Cash earned 2% and stocks 9%. How many points more did stocks earn?', 'diff', [9, 2], 'num1', [11, 4.5, 3.5], ok => `Subtract the cash return: 9 − 2 = ${ok} points.`),
    q('A', 'scenario', 'An adviser promises high returns and says you can’t lose. What fits?', 'Treat it as a red flag', ['Invest quickly before others take the chance', 'Assume it is a bond', 'Ignore risk'], 'No real investment offers high returns without risk.'),
    c('A', 'A stock fund ranged from −30% to +40% in a year; a bond fund from −5% to +9%. What is the stock fund’s range?', 'diff', [40, -30], 'num1', [10, 14, 1.3], ok => `Subtract the low from the high: 40 − (−30) = ${ok} points.`),
    q('A', 'scenario', 'You need money in six months. Should you take more risk for more return?', 'No; there is no time to recover', ['Yes, more risk always pays within a year', 'Only in single shares', 'Only with borrowed money'], 'Short horizons can’t absorb the bad outcomes of more risk.'),
    q('N', 'reasoning', 'Why do investors demand more return for more risk?', 'They need paying to accept losses', ['Risk is illegal without it', 'Exchanges set it', 'Returns are fixed'], 'People take uncertain bets only if the expected reward is higher.'),
    q('N', 'reasoning', 'Why is the trade-off a useful test for offers?', 'Safe high returns are too good to be true', ['It predicts exact returns', 'It removes risk', 'It sets fees'], 'Offers that break the pattern deserve suspicion.')
  ]
},
{
  title: 'Measuring Return', level: 'Foundational', minutes: 5,
  objectives: ['Calculate total return.', 'Include dividends and costs.', 'Compare returns fairly.'],
  intro: 'Return is what you gain or lose on an investment. To compare investments fairly, you need the total return: price change plus income, minus costs, over the same period.',
  sections: [
    {h: 'Total return', blocks: [
      {p: '**Total return** adds the price change and any income, such as dividends or interest, then divides by the starting value. If you buy a share at $50, it rises to $54 and pays $1 in dividends, your gain is $5, a 10% total return. Looking only at the price (8%) would understate it. Costs such as fund fees and trading costs reduce what you keep, so a fair comparison uses returns after costs.'},
      {table: {head: ['Item', 'Example'], rows: [['Start price', '$50'], ['End price', '$54'], ['Dividends', '$1'], ['Gain', '$5'], ['Total return', '10%']]}}
    ]},
    {h: 'Comparing fairly', blocks: [
      {p: 'Compare returns over the same period, after costs, and with a similar starting date. A fund that rose 30% over three years and one that rose 15% over one year can’t be compared directly. Also watch whether a return figure includes dividends. Many headline index levels show price changes only. In TradeQuest, practice shares show price changes; any dividends would need to be added for a total return. Always ask what a quoted return includes.'},
      chk('A $40 share rose to $43 and paid $1 in dividends. What is the total return?', '10%', ['7.5%', '2.5%', '107.5%'], ['That counts the price change only.', 'That counts the dividend only.', 'That is the end value as a share of the start.'], 'Add price gain and dividend: (3 + 1) ÷ 40 = 10%.')
    ]}
  ],
  terms: [['Total return', 'Price change plus income, as a share of the start value.'], ['Price return', 'Return from price changes only.'], ['After costs', 'Return once fees and trading costs are taken out.']],
  recap: ['Total return = price change + income.', 'Compare over the same period, after costs.', 'Price-only figures can understate returns.'],
  sources: [SRC.risk, SRC.guide],
  quiz: [
    q('F', 'concept', 'What does total return include?', 'Price change and income', ['Only the change in share price over the period', 'Only dividends', 'Only fees'], 'Total return counts both price moves and payouts.'),
    q('F', 'concept', 'Why compare returns after costs?', 'Costs reduce what you keep', ['Costs raise returns over time', 'Costs are refunded', 'Costs are the same everywhere'], 'Fees and trading costs come out of your return.'),
    c('A', 'A $60 share rose to $63 and paid $1.20 in dividends. What is the total return?', 'pctOf', [4.2, 60], 'pct1', [5, 2, 4.2], ok => `Add gain and dividend, then divide: (3 + 1.20) ÷ 60 = ${ok}.`),
    c('A', 'A fund returned 8% before a 0.9% fee. What is the return after the fee?', 'diff', [8, 0.9], 'num1', [8.9, 7.2, 0.9], ok => `Subtract the yearly fee from the return: 8 − 0.9 = ${ok}%.`),
    q('A', 'scenario', 'Fund A rose 30% over 3 years; Fund B rose 15% last year. Which is better?', 'You can’t tell; periods differ', ['Fund A, because 30 is bigger than 15', 'Fund B, as it is newer', 'Both are equal'], 'Returns must cover the same period to compare.'),
    q('A', 'scenario', 'An index rose 6% on price, and its shares paid about 2% in dividends. What fits?', 'Total return was about 8%', ['Total return was exactly 6%', 'Total return was 2%', 'Dividends lower returns'], 'Adding income gives a fuller picture than price alone.'),
    q('N', 'reasoning', 'Why can a price-only figure mislead?', 'It leaves out income', ['It counts income twice', 'It ignores price', 'It adds fees'], 'Dividends and interest are part of what investors earn.'),
    q('N', 'reasoning', 'Why use the same start date when comparing?', 'Different periods give different results', ['Dates set fees', 'Start dates fix prices', 'It is required by law'], 'Returns depend heavily on the period measured.')
  ]
},
{
  title: 'Average and Compound Returns', level: 'Applied', minutes: 6,
  objectives: ['Compare simple averages with compound growth.', 'Explain why losses hurt more.', 'Calculate a compound yearly rate.'],
  intro: 'A simple average of yearly returns can make results look better than they were. Compound returns show what actually happened to your money, so they are the fairer way to judge results.',
  sections: [
    {h: 'Why averages mislead', blocks: [
      {p: 'Suppose $100 rises 50% to $150, then falls 50% to $75. The simple average of +50% and −50% is 0%, but you lost $25. Losses work on a larger base after gains, and gains work on a smaller base after losses. The **compound annual growth rate** (CAGR) is the single steady yearly rate that would turn the start value into the end value. It reflects what your money really did.'},
      {table: {head: ['Year', 'Return', 'Value'], rows: [['Start', '', '$100'], ['Year 1', '+50%', '$150'], ['Year 2', '−50%', '$75'], ['Simple average', '0%', ''], ['Compound yearly rate', 'about −13.4%', '']]}}
    ]},
    {h: 'Volatility costs growth', blocks: [
      {p: 'Two investments with the same simple average return can end with different values. The one that swings more usually ends lower, because big losses take bigger gains to recover. This is one reason steady returns matter, not just high averages. When you see a fund’s “average return,” check whether it is a simple average or a compound rate. Compounding works for you when returns are positive and steady, as earlier units showed.'},
      chk('$100 rises 20%, then falls 20%. What is it worth?', '$96', ['$100', '$104', '$80'], ['The fall works on a bigger base, so you don’t break even.', 'That would need the fall to be smaller.', 'That applies only the fall.'], 'After +20% it is $120; after −20% it is $120 × 0.8 = $96.')
    ]}
  ],
  terms: [['Simple average return', 'Yearly returns added and divided by the number of years.'], ['CAGR', 'The steady yearly rate that links start and end values.'], ['Volatility drag', 'The way swings reduce compound growth.']],
  recap: ['Simple averages can overstate results.', 'CAGR shows what your money really did.', 'Bigger swings usually reduce compound growth.'],
  sources: [SRC.compound, SRC.risk],
  quiz: [
    q('F', 'concept', 'A fund quotes its CAGR. What does that number tell you?', 'A steady yearly rate linking start and end', ['The single best year in the period', 'The average fee', 'A tax rate'], 'It shows the constant rate that gives the same result.'),
    q('F', 'concept', 'After a 50% loss, what gain gets you back to the start?', '100%', ['50%', '25%', '75%'], 'Half the money must double to return to where it began.'),
    c('A', '$1,000 grew to $1,331 over 3 years. What is the CAGR?', 'cagr', [1000, 1331, 3], 'pct1', [11, 33.1, 9], ok => `The steady rate that turns 1,000 into 1,331 in 3 years is ${ok} a year.`),
    c('A', '$100 rises 30%, then falls 30%. What is it worth?', 'product', [100, 1.3, 0.7], 'usd2', [100, 109, 70], ok => `Apply both moves: $100 × 1.30 × 0.70 = ${ok}.`),
    c('A', 'A fund went from $10,000 to $8,000 over 2 years. What is the CAGR?', 'cagr', [10000, 8000, 2], 'pct1', [-10, -20, 11.8], ok => `The steady rate that turns 10,000 into 8,000 in 2 years is ${ok} a year.`),
    q('A', 'scenario', 'A fund advertises a “12% average return” but its value barely grew. What might explain it?', 'It is a simple average of volatile years', ['The fund must be lying about every figure', 'Fees were zero', 'It had no losses'], 'Volatile years can give a high simple average but low growth.'),
    q('N', 'reasoning', 'Why do losses hurt more than equal gains help?', 'Recovery starts from a smaller base', ['Losses are taxed twice', 'Gains are capped', 'Prices can’t rise after falls'], 'A smaller amount needs a bigger percentage gain to recover.'),
    q('N', 'reasoning', 'Why does steadiness matter, not just a high average?', 'Swings reduce compound growth', ['Steady funds have no fees', 'Averages are illegal', 'Swings raise growth'], 'Two equal averages can end at different values.')
  ]
},
{
  title: 'What Risk Really Means', level: 'Foundational', minutes: 5,
  objectives: ['Name several meanings of risk.', 'Separate swings from permanent loss.', 'Link risk to your goals.'],
  intro: 'Risk is not just one thing. It can mean prices swinging, losing money for good, or falling short of a goal. Different investors worry about different kinds.',
  sections: [
    {h: 'Kinds of risk', blocks: [
      {p: '**Volatility** is how much prices swing up and down. **Permanent loss** is money that never comes back, such as when a company fails. **Shortfall risk** is the chance you won’t reach your goal, which can happen even with safe investments if they grow too slowly. **Inflation risk** is the chance your money loses buying power. A portfolio that feels safe because it never swings can still carry high shortfall and inflation risk.'},
      {table: {head: ['Kind of risk', 'Example'], rows: [['Volatility', 'A fund falls 15% then recovers'], ['Permanent loss', 'A company you own goes bankrupt'], ['Shortfall', 'Savings grow too slowly for retirement'], ['Inflation', 'Cash earns 1% while prices rise 3%']]}}
    ]},
    {h: 'Risk depends on you', blocks: [
      {p: 'For someone investing for 30 years, a temporary 20% fall may matter much less than shortfall risk. For someone retiring next year, the same fall could force them to sell at a bad time. That is why the right amount of risk depends on your goals and horizon. Investor guides make the same point: there is no single risk level that suits everyone. Ask which kind of risk would really hurt your plan.'},
      chk('Savings in cash earn 1% while prices rise 3% a year. Which risk is this?', 'Inflation risk', ['Volatility risk from big price swings', 'Permanent loss', 'Company risk'], ['Cash barely swings in dollar terms.', 'No money is lost in dollars here.', 'No single company is involved.'], 'Earning less than inflation shrinks buying power.')
    ]}
  ],
  terms: [['Volatility', 'How much prices swing up and down.'], ['Permanent loss', 'Money that never comes back.'], ['Shortfall risk', 'The chance of not reaching your goal.']],
  recap: ['Risk has several meanings.', 'Swings differ from permanent loss.', 'The risk that matters depends on your plan.'],
  sources: [SRC.risk, SRC.guide, SRC.cpi],
  quiz: [
    q('F', 'concept', 'What is shortfall risk?', 'Not reaching your goal', ['Prices swinging up and down in the short term', 'A firm going bankrupt', 'Paying a fee'], 'It is the chance your savings fall short.'),
    q('F', 'concept', 'Which is permanent loss?', 'A company you own goes bankrupt', ['A fund dips 10% and recovers within the year', 'Prices rise', 'A fee falls'], 'Bankruptcy can wipe out shareholders for good.'),
    c('A', 'Cash earns 1.5% while inflation is 3.5%. Roughly how much buying power is lost each year?', 'diff', [3.5, 1.5], 'num1', [5, 2.3, 0.4], ok => `Subtract the earnings from inflation: 3.5 − 1.5 = about ${ok} points.`),
    q('A', 'scenario', 'A 25-year-old’s fund falls 20% in a year. Which risk matters most to them?', 'Shortfall over decades', ['This year’s fall above everything else', 'A daily fee', 'Company risk only'], 'Long horizons give time to recover from temporary falls.'),
    q('A', 'scenario', 'Someone retiring next month is 100% in shares. What is the danger?', 'A fall could force a bad sale', ['No danger exists at that age', 'Inflation will vanish', 'Shares never fall'], 'Near-term needs can turn a temporary fall into a real loss.'),
    c('A', 'You need $50,000 and are on track for $42,000. What is the shortfall?', 'diff', [50000, 42000], 'usd', [92000, 8400, 4200], ok => `Subtract the projection from the goal: $50,000 − $42,000 = ${ok}.`),
    q('N', 'reasoning', 'Why can a “safe” portfolio still be risky?', 'It may grow too slowly', ['Safe funds always crash', 'Cash has high fees', 'Safety is illegal'], 'Low growth can cause shortfall and inflation risk.'),
    q('N', 'reasoning', 'Why does the right risk level differ by person?', 'Goals and horizons differ', ['Brokers assign it', 'It is set by age by law', 'Everyone has the same risk'], 'Which risk hurts most depends on your plan.')
  ]
},
{
  title: 'Measuring Swings', level: 'Applied', minutes: 6,
  objectives: ['Describe volatility in plain terms.', 'Compare ranges of returns.', 'Read standard deviation as a typical spread.'],
  intro: 'Volatility can be measured. The simplest measure is the range between the best and worst periods. A common professional measure, standard deviation, describes how far returns typically spread from their average.',
  sections: [
    {h: 'Ranges and spreads', blocks: [
      {p: 'Look at a set of yearly returns. The **range** is the best minus the worst. A wider range means more volatility. **Standard deviation** summarises the typical distance of each return from the average: a higher number means returns are more spread out. You don’t need to calculate it by hand to use it; just remember that a fund with a standard deviation of 15% swings far more than one at 5%.'},
      {table: {head: ['Fund', 'Yearly returns', 'Average', 'Range'], rows: [['Steady', '+5, +6, +4, +5', '5%', '2 points'], ['Bumpy', '+25, −15, +20, −10', '5%', '40 points']]}}
    ]},
    {h: 'What the numbers miss', blocks: [
      {p: 'Both funds above average 5%, but the bumpy one is much harder to hold and grows less once compounding is counted. Volatility measures describe the past; future swings may be larger or smaller. They also treat ups and downs alike, while most investors mostly fear the downs. Use these measures to compare investments, alongside the risk of permanent loss and your own ability to sit through falls.'},
      chk('The Bumpy fund’s best year was +25% and its worst −15%. What is its range?', '40 points', ['10 points', '25 points', '5 points'], ['That adds the two numbers without the sign.', 'That is just the best year.', 'That is the average, not the range.'], 'Subtract the worst from the best: 25 − (−15) = 40 points.')
    ]}
  ],
  terms: [['Range', 'Best return minus worst return.'], ['Standard deviation', 'A measure of how spread out returns are.'], ['Downside', 'The losing side of the swings.']],
  recap: ['Range and standard deviation measure swings.', 'Equal averages can hide very different paths.', 'Past volatility may not repeat.'],
  sources: [SRC.risk, SRC.guide],
  quiz: [
    q('F', 'concept', 'A higher standard deviation means what?', 'Returns are more spread out', ['Returns are always higher every single year', 'Fees are lower', 'The fund is safer'], 'Standard deviation measures how widely returns vary around the average.'),
    q('F', 'concept', 'What is the range of a set of returns?', 'Best minus worst', ['The average of all of the yearly returns', 'The latest return', 'The fee'], 'The range is the best result minus the worst; wider means bigger swings.'),
    c('A', 'Returns were +12%, −8%, +3% and +9%. What is the range?', 'diff', [12, -8], 'num1', [4, 20.5, 16], ok => `Subtract the worst from the best: 12 − (−8) = ${ok} points.`),
    c('A', 'Returns were +25%, −15%, +20% and −10%. What is the simple average?', 'weighted', [[[1, 25], [1, -15], [1, 20], [1, -10]]], 'pct1', [17.5, 10, 70], ok => `Add them and divide by four: (25 − 15 + 20 − 10) ÷ 4 = ${ok}.`),
    q('A', 'scenario', 'Fund X has a standard deviation of 18%; Fund Y has 6%. Same average. Which is easier to hold?', 'Fund Y', ['Fund X, as it has more chances to rise', 'Both are the same', 'Neither'], 'Lower spread means smaller swings to sit through.'),
    q('A', 'scenario', 'A fund was calm for five years, then fell 30% in a month. What does this show?', 'Past volatility may not repeat', ['The standard deviation was miscalculated', 'Calm funds can’t fall', 'Volatility is fixed'], 'History describes the past, not guaranteed future swings.'),
    q('N', 'reasoning', 'Why do volatility measures miss what many investors fear?', 'They treat ups and downs alike', ['They only count gains', 'They ignore all data', 'They include fees'], 'Most investors care far more about falls than rises.'),
    q('N', 'reasoning', 'Why is a bumpy fund often harder to hold?', 'Big falls test your nerve', ['It has higher fees', 'It never rises', 'It is illegal'], 'Large drops tempt people to sell at bad times.')
  ]
},
{
  title: 'Drawdowns and Recovery', level: 'Applied', minutes: 6,
  objectives: ['Calculate a drawdown.', 'Calculate the gain needed to recover.', 'Explain why deep losses take long to recover.'],
  intro: 'A drawdown is the fall from a peak to a low. It is one of the most practical risk measures because it shows how bad things got and how far you would need to climb back.',
  sections: [
    {h: 'Peak to trough', blocks: [
      {p: 'If a portfolio peaks at $20,000 and falls to $14,000, the **drawdown** is 30%. The **maximum drawdown** is the largest such fall over a period. To get back to the peak, the portfolio needs to rise from $14,000 to $20,000, a gain of about 43%. Bigger drawdowns need much bigger gains: a 50% fall needs a 100% gain, and a 75% fall needs 300%.'},
      {table: {head: ['Drawdown', 'Gain needed to recover'], rows: [['10%', '11%'], ['20%', '25%'], ['30%', '43%'], ['50%', '100%'], ['75%', '300%']]}}
    ]},
    {h: 'Time to recover', blocks: [
      {p: 'Deep drawdowns can take years to recover, especially for single shares, and some never do. That is why limiting the size of possible losses, rather than chasing the highest possible gains,, through diversification and a sensible mix, matters so much. Most fund documents show past falls; read them before buying. You can find drawdowns yourself on any TradeQuest chart: note the highest close before a fall and the lowest close after it, then work out the percentage change. No special tools are needed.'},
      chk('A portfolio fell from $50,000 to $40,000. What gain is needed to get back to $50,000?', '25%', ['20%', '10%', '80%'], ['That is the size of the fall, not the recovery.', 'That is half the fall.', 'That is the low as a share of the peak.'], 'Rise from 40,000 to 50,000: (50,000 − 40,000) ÷ 40,000 = 25%.')
    ]}
  ],
  terms: [['Drawdown', 'The fall from a peak to a low.'], ['Maximum drawdown', 'The largest such fall over a period.'], ['Recovery gain', 'The rise needed to return to the peak.']],
  recap: ['Drawdown = fall from peak to low.', 'Deeper falls need much bigger gains.', 'Limiting losses speeds recovery.'],
  sources: [SRC.risk, SRC.alloc],
  quiz: [
    q('F', 'concept', 'In a portfolio report, what does “drawdown” mean?', 'A fall from a peak to a low', ['A withdrawal of cash from your own account', 'A fee', 'A dividend'], 'It measures how far value dropped from its high.'),
    q('F', 'concept', 'After a 50% drawdown, what gain restores the peak?', '100%', ['50%', '25%', '150%'], 'Half the value must double to get back to the old peak.'),
    c('A', 'A share peaked at $80 and fell to $52. What was the drawdown?', 'pctChange', [80, 52], 'pct1', [-28, 53.8, -65], ok => `Change from peak to low: (52 − 80) ÷ 80 = ${ok}.`),
    c('A', 'A portfolio fell from $30,000 to $21,000. What gain is needed to recover?', 'pctChange', [21000, 30000], 'pct1', [30, 9, 70], ok => `Rise from the low back to the peak: (30,000 − 21,000) ÷ 21,000 = ${ok}.`),
    q('A', 'scenario', 'A share fell 80% and has been flat for years. What fits?', 'It may never fully recover', ['It must recover within a year at most', 'Drawdowns always reverse', 'It was never risky'], 'Some deep losses are permanent and never fully recover.'),
    c('A', 'A fund fell 20%, then rose 20%. What percent of its peak does it reach?', 'product', [100, 0.8, 1.2], 'pct1', [100, 120, 80], ok => `Apply both moves: 100 × 0.80 × 1.20 = ${ok} of the peak.`),
    q('N', 'reasoning', 'Why do deeper falls need much bigger gains?', 'Gains start from a smaller base', ['Fees double after falls', 'Prices can’t rise after falls', 'Recovery is taxed'], 'A smaller amount must grow by more to reach the old peak.'),
    q('N', 'reasoning', 'Why does limiting drawdowns matter?', 'Deep holes take long to climb out of', ['Small falls are illegal', 'Drawdowns raise fees', 'It guarantees profit'], 'Smaller losses are much easier to recover from.')
  ]
},
{
  title: 'Risk-Adjusted Return', level: 'Applied', minutes: 6,
  objectives: ['Explain risk-adjusted return.', 'Compare return per unit of risk.', 'Recognize the Sharpe ratio idea.'],
  intro: 'A higher return isn’t automatically better if it took far more risk to earn. Risk-adjusted return asks how much return you got for each unit of risk you took.',
  sections: [
    {h: 'Return per unit of risk', blocks: [
      {p: 'Suppose Fund A returned 10% with a standard deviation of 20%, and Fund B returned 8% with a standard deviation of 8%. Fund A earned more, but Fund B earned more per unit of swing. A well-known measure, the **Sharpe ratio**, takes the return above a near-riskless rate (such as short-term Treasury bills) and divides it by the standard deviation. Higher means more reward for each unit of volatility.'},
      {table: {head: ['Fund', 'Return', 'Safe rate', 'Extra return', 'Std dev', 'Extra ÷ std dev'], rows: [['A', '10%', '3%', '7%', '20%', '0.35'], ['B', '8%', '3%', '5%', '8%', '0.63']]}}
    ]},
    {h: 'Using it wisely', blocks: [
      {p: 'Risk-adjusted measures help compare investments with different risk levels, but they rely on past data and on one definition of risk. A fund can look great on paper over a calm period and then suffer a large drawdown. Use risk-adjusted return as one input. For your own portfolio, also ask: could I have held this through its worst fall? A strategy you abandon at the bottom earns none of its long-run return.'},
      chk('Fund C returned 9%, the safe rate was 3% and its standard deviation 12%. What is its Sharpe ratio?', '0.5', ['0.75', '0.25', '3'], ['That uses the full 9%, not the extra 6%.', 'That divides the safe rate by the risk.', 'That is the safe rate, not the ratio.'], 'Extra return is 9 − 3 = 6; then 6 ÷ 12 = 0.5.')
    ]}
  ],
  terms: [['Risk-adjusted return', 'Return compared with the risk taken.'], ['Sharpe ratio', 'Extra return over a safe rate, divided by volatility.'], ['Safe rate', 'The return on a near-riskless investment.']],
  recap: ['Compare return per unit of risk.', 'The Sharpe ratio uses extra return ÷ volatility.', 'Past ratios can mislead; ask if you could hold it.'],
  sources: [SRC.risk, SRC.guide],
  quiz: [
    q('F', 'concept', 'What does risk-adjusted return compare?', 'Return with the risk taken', ['Return with the fee charged each year by a fund', 'Price with volume', 'Two tax rates'], 'It asks how much return each unit of risk earned.'),
    q('F', 'concept', 'In the Sharpe ratio, what is divided by volatility?', 'Return above a safe rate', ['The fund’s total fee over all its years', 'The share price', 'The dividend'], 'It uses the extra return earned for taking risk.'),
    c('A', 'A fund returned 11% while the safe rate was 4%. What is the extra return?', 'diff', [11, 4], 'num1', [15, 2.8, 4], ok => `Subtract the safe rate: 11 − 4 = ${ok} points.`),
    c('A', 'Extra return is 7 points and the standard deviation 14%. What is the ratio?', 'ratio', [7, 14], 'num1', [2, 0.7, 7], ok => `Divide the extra return by the volatility: 7 ÷ 14 = ${ok}.`),
    q('A', 'scenario', 'Fund A earned 12% with huge swings; Fund B earned 9% with small swings. What fits?', 'Fund B may be better per unit of risk', ['Fund A must be better since it earned more', 'They are equal', 'Fund B lost money'], 'Higher return alone ignores the risk taken.'),
    q('A', 'scenario', 'A fund had a great ratio over 3 calm years, then fell 35%. What fits?', 'Past ratios can mislead', ['The ratio guaranteed it couldn’t fall', 'The fall must be fake', 'Ratios predict crashes'], 'Calm periods can hide risks that appear later.'),
    q('N', 'reasoning', 'Why isn’t a higher return automatically better?', 'It may have taken far more risk', ['Higher returns are illegal', 'Returns are fixed', 'Risk never matters'], 'More risk means a wider range of possible losses.'),
    q('N', 'reasoning', 'Why ask whether you could hold an investment through its worst fall?', 'Selling at the bottom loses the long-run return', ['It lowers your fees', 'It changes past returns', 'It is required'], 'A strategy you abandon doesn’t deliver its average.')
  ]
},
{
  title: 'Expected Return and Scenarios', level: 'Applied', minutes: 6,
  objectives: ['Calculate an expected return from scenarios.', 'See the spread of outcomes.', 'Avoid treating estimates as forecasts.'],
  intro: 'Since the future is uncertain, one way to think about it is with scenarios: a few possible outcomes, each with a rough probability. The probability-weighted average is the expected return.',
  sections: [
    {h: 'Weighing scenarios', blocks: [
      {p: 'Suppose you think a fund has a 25% chance of returning −10%, a 50% chance of +6% and a 25% chance of +18%. The **expected return** is each outcome times its probability, added up: 0.25 × (−10) + 0.50 × 6 + 0.25 × 18 = 5%. The probabilities and outcomes are your own guesses. The result is not a forecast; it is a way to organise your thinking about the range of results.'},
      {table: {head: ['Scenario', 'Probability', 'Return', 'Weighted'], rows: [['Bad', '25%', '−10%', '−2.5'], ['Normal', '50%', '+6%', '+3.0'], ['Good', '25%', '+18%', '+4.5'], ['Expected', '100%', '', '+5.0%']]}}
    ]},
    {h: 'Look at the spread, too', blocks: [
      {p: 'Two investments can have the same expected return but very different worst cases. Always look at the bad scenario and ask whether you could live with it. Probabilities should add to 100%. Be wary of anyone who presents a single expected number as if it were certain. Thinking in scenarios also helps you prepare: decide in advance what you would do if the bad one happens, and write that plan down next to the numbers so you can follow it later.'},
      chk('Scenarios: 50% chance of +10%, 50% chance of −4%. What is the expected return?', '3%', ['6%', '7%', '14%'], ['That adds the two outcomes.', 'That ignores the loss scenario’s weight.', 'That is the gap between the outcomes.'], 'Weight each: 0.5 × 10 + 0.5 × (−4) = 5 − 2 = 3%.')
    ]}
  ],
  terms: [['Scenario', 'One possible future outcome.'], ['Probability', 'How likely an outcome is, from 0% to 100%.'], ['Worst case', 'The bad scenario you should be able to survive.']],
  recap: ['Expected return = outcomes weighted by probability.', 'Inputs are guesses, not forecasts.', 'Check the worst case as well as the average.'],
  sources: [SRC.risk, SRC.guide],
  quiz: [
    q('F', 'concept', 'What must scenario probabilities add up to?', '100%', ['50%', 'Any number at all, as long as it is positive', 'The expected return'], 'The scenarios together must cover all the outcomes considered.'),
    q('F', 'concept', 'Is an expected return a forecast?', 'No; it weights guesses', ['Yes, it is a reliable forecast of next year', 'Only for bonds', 'Only for cash'], 'It organises uncertain guesses into one number.'),
    c('A', '30% chance of −5%, 70% chance of +10%. What is the expected return?', 'expected', [[[0.3, -5], [0.7, 10]]], 'pct1', [5, 2.5, 8.5], ok => `Weight each: 0.3 × (−5) + 0.7 × 10 = ${ok}.`),
    c('A', '20% chance of −20%, 60% of +5%, 20% of +25%. What is the expected return?', 'expected', [[[0.2, -20], [0.6, 5], [0.2, 25]]], 'pct1', [3.3, 10, 2], ok => `Weight each: 0.2 × (−20) + 0.6 × 5 + 0.2 × 25 = ${ok}.`),
    q('A', 'scenario', 'Two funds both expect 6%, but one’s bad case is −40% and the other’s is −10%. What fits?', 'Compare the bad cases', ['They are identical, since both expect 6%', 'Pick the −40% one for excitement', 'Expected return is all that matters'], 'Equal averages can hide very different worst cases.'),
    q('A', 'scenario', 'A seller shows only one “expected 15%” number. What is wise?', 'Ask for the range of outcomes', ['Treat 15% as guaranteed', 'Invest more', 'Ignore risk'], 'A single number hides the spread of possible results.'),
    q('N', 'reasoning', 'Why decide in advance what you’d do in the bad scenario?', 'You act calmly, not in panic', ['It prevents the bad scenario', 'It raises returns', 'It is required'], 'Planning ahead avoids rushed decisions under stress.'),
    q('N', 'reasoning', 'Why are scenario inputs uncertain?', 'They are your own guesses', ['They come from law', 'They never change', 'They are measured facts'], 'No one knows future probabilities exactly.')
  ]
},
{
  title: 'Risks That Are Easy to Miss', level: 'Applied', minutes: 5,
  objectives: ['Name less obvious risks.', 'Spot them in examples.', 'Add them to your review.'],
  intro: 'Beyond price swings, several quieter risks can damage a portfolio: concentration, liquidity, inflation, costs and your own behaviour. They are easy to miss because they don’t show on a daily chart.',
  sections: [
    {h: 'Quiet risks', blocks: [
      {p: '**Concentration risk** builds when one holding grows large. **Liquidity risk** is not being able to sell quickly at a fair price, which matters for thinly traded shares and some private or non-traded investments. **Inflation risk** quietly erodes cash. **Cost risk** is high fees eating returns year after year. **Behaviour risk** is your own tendency to buy high and sell low under stress. Each can matter as much as volatility.'},
      {table: {head: ['Risk', 'Warning sign'], rows: [['Concentration', 'One holding over a third of the portfolio'], ['Liquidity', 'Few trades a day or limits on selling'], ['Inflation', 'Cash earning less than price rises'], ['Cost', 'Fees well above similar options'], ['Behaviour', 'Trades made in fear or excitement']]}}
    ]},
    {h: 'Adding them to your review', blocks: [
      {p: 'At each portfolio review, run through these quiet risks as a checklist. Ask: has anything grown too large? Could I sell everything I own within a few days if I had to? Are my fees reasonable? Did I make any trades in a panic or a rush? Writing down the answers makes patterns visible over time. TradeQuest’s practice trades fill instantly, so liquidity risk is something to remember rather than experience there.'},
      chk('You can only sell an investment once a year, and only partly. Which risk is this?', 'Liquidity risk', ['Inflation risk from rising prices', 'Concentration risk', 'Behaviour risk'], ['Inflation is about buying power, not selling.', 'Concentration is about size, not selling.', 'Behaviour is about your choices.'], 'Limits on selling quickly at a fair price are liquidity risk.')
    ]}
  ],
  terms: [['Liquidity risk', 'Not being able to sell quickly at a fair price.'], ['Behaviour risk', 'Your own reactions causing poor decisions.'], ['Concentration risk', 'Too much in one holding.']],
  recap: ['Concentration, liquidity, inflation, costs, behaviour.', 'They don’t show on daily charts.', 'Check them at every review.'],
  sources: [SRC.risk, SRC.guide, SRC.cpi],
  quiz: [
    q('F', 'concept', 'What is behaviour risk?', 'Your reactions causing poor choices', ['The market’s own mood swings from day to day', 'A fund’s fee', 'Inflation'], 'Fear and excitement can lead to buying high and selling low.'),
    q('F', 'concept', 'Which is a liquidity risk warning sign?', 'Limits on when you can sell', ['A low fee compared with similar funds', 'Many trades a day', 'A large dividend'], 'Restrictions on selling make it hard to get your money.'),
    c('A', 'One holding is $14,000 of a $35,000 portfolio. What is its weight?', 'pctOf', [14000, 35000], 'pct1', [14, 60, 2.5], ok => `Divide the holding by the total: 14,000 ÷ 35,000 = ${ok}.`),
    c('A', 'A fund charges 1.5% versus 0.2% for a similar one. On $20,000, how much more per year?', 'feeCost', [20000, 1.3], 'usd', [300, 40, 2600], ok => `The fee gap is 1.3%: 20,000 × 0.013 = ${ok}.`),
    q('A', 'scenario', 'You sold everything during a fall, then bought back higher. Which risk struck?', 'Behaviour risk', ['Liquidity risk from limits on selling', 'Inflation risk', 'Company risk'], 'Reacting to fear led to selling low and buying high.'),
    q('A', 'scenario', 'A share trades only a few hundred times a day. What might happen when you sell?', 'You may get a worse price', ['You will always get the best price', 'Fees vanish', 'Nothing at all'], 'Thin trading can mean wider spreads and slower sales.'),
    q('N', 'reasoning', 'Why are quiet risks easy to miss?', 'They don’t show on daily charts', ['They never cause losses', 'They are illegal', 'They only affect funds'], 'Charts show prices, not fees, liquidity or behaviour.'),
    q('N', 'reasoning', 'Why can’t TradeQuest show liquidity risk directly?', 'Practice trades fill instantly', ['It hides all prices', 'It charges fees', 'Its shares are real'], 'Simulated fills skip the delays real thin markets can have.')
  ]
},
{
  title: 'Risk and Return in Your Practice Portfolio', level: 'Applied', minutes: 6,
  objectives: ['Measure return and drawdown by hand.', 'Compare risk with reward.', 'Reflect on your own tolerance.'],
  intro: 'You can measure risk and return for your TradeQuest practice portfolio with a notebook and a calculator. Doing it by hand shows exactly what each number means.',
  sections: [
    {h: 'Three numbers', blocks: [
      {p: 'Once a week, record your practice account’s total value. After a few weeks, work out three things. **Total return**: the change from your start value. **Largest drawdown**: the biggest fall from a high point to a later low. **Range of weekly changes**: best week minus worst week. Compare your results with a simpler portfolio, such as one tracked by hand that spreads money evenly across several fictional shares.'},
      {table: {head: ['Week', 'Value', 'Weekly change'], rows: [['0', '$100,000', ''], ['1', '$103,000', '+3.0%'], ['2', '$97,850', '−5.0%'], ['3', '$99,807', '+2.0%'], ['4', '$104,797', '+5.0%']]}}
    ]},
    {h: 'What to reflect on', blocks: [
      {p: 'In the table, the total return over four weeks was about 4.8%, the largest drawdown was 5% (from $103,000 to $97,850), and the range of weekly changes was 10 points. Ask whether the return was worth the swings, and how you felt in week 2. Because the market is simulated and short periods are noisy, these numbers build skill, not proof. Keep the notes; patterns in your own behaviour are the most useful finding. Repeat the exercise each month, using the same three numbers, to see whether your reactions change with practice.'},
      chk('In the table, what was the largest drawdown?', '5%', ['3%', '10%', '4.8%'], ['That is week 1’s gain.', 'That is the range of weekly changes.', 'That is the total return.'], 'The fall from $103,000 to $97,850 is 5%.')
    ]}
  ],
  terms: [['Weekly record', 'Your account value noted each week.'], ['Largest drawdown', 'The biggest fall from a high to a later low.'], ['Noisy', 'Short-period results with lots of random variation.']],
  recap: ['Record value weekly.', 'Work out return, drawdown and range.', 'Reflect on how the swings felt.'],
  sources: [SRC.risk, SRC.guide],
  quiz: [
    q('F', 'concept', 'Why are four weeks of practice results “noisy”?', 'Short periods vary a lot by chance', ['The prices shown on the chart are wrong', 'Fees are hidden', 'Results are fixed'], 'Short periods are dominated by random swings.'),
    q('F', 'concept', 'Which number shows how bad a fall got?', 'Largest drawdown', ['Total return for the whole period', 'Number of trades', 'Account age'], 'Drawdown measures the fall from a high to a low.'),
    c('A', 'Your practice account went from $100,000 to $104,797. What is the total return?', 'pctChange', [100000, 104797], 'pct1', [3, 104.8, 48], ok => `Change divided by the start: (104,797 − 100,000) ÷ 100,000 = ${ok}.`),
    c('A', 'Your account peaked at $108,000 and fell to $99,360. What is the drawdown?', 'pctChange', [108000, 99360], 'pct1', [-8.6, 8.7, -92], ok => `Change from peak to low: (99,360 − 108,000) ÷ 108,000 = ${ok}.`),
    c('A', 'Your best week was +4.5% and worst −6%. What is the range?', 'diff', [4.5, -6], 'num1', [1.5, -1.5, 0.8], ok => `Subtract the worst from the best: 4.5 − (−6) = ${ok} points.`),
    q('A', 'scenario', 'You felt sick in a −5% week and almost sold everything. What does this suggest?', 'A calmer mix may suit you', ['You should take even more risk next time', 'Feelings never matter', 'Selling is always right'], 'Your reaction to swings is part of your risk tolerance.'),
    q('N', 'reasoning', 'Why compare with a simple spread-out portfolio?', 'It shows if your risk paid off', ['It always wins', 'It earns XP', 'It sets prices'], 'A simple baseline shows whether extra risk earned extra return.'),
    q('N', 'reasoning', 'Why measure by hand instead of relying on a tool?', 'You see what each number means', ['Tools are always wrong', 'It is faster', 'It is required'], 'Working it out yourself builds understanding.')
  ]
}
];

const exam = [
  x(1, 'F', 'concept', 'What does the risk–return trade-off say?', 'Higher potential return means higher risk', ['Low risk always gives high return', 'Risk and return are unrelated', 'Cash beats stocks'], 'Potential reward and risk tend to rise together.'),
  x(1, 'A', 'scenario', 'An offer promises 25% a year with no risk. What fits?', 'Treat it as a red flag', ['Take it before the chance is gone for good', 'It is a normal bond', 'It is typical of funds'], 'High return with no risk breaks the trade-off.'),
  xc(2, 'A', 'A $25 share rose to $27 and paid $0.50 in dividends. What is the total return?', 'pctOf', [2.5, 25], 'pct1', [8, 2, 2.5], ok => `Add gain and dividend, then divide: (2 + 0.50) ÷ 25 = ${ok}.`),
  x(2, 'N', 'reasoning', 'Why can a price-only return understate results?', 'It leaves out income', ['It counts fees twice', 'It ignores price', 'It adds taxes'], 'Dividends and interest are part of the return.'),
  xc(3, 'A', '$100 rises 40%, then falls 40%. What is it worth?', 'product', [100, 1.4, 0.6], 'usd2', [100, 116, 60], ok => `Apply both moves: $100 × 1.40 × 0.60 = ${ok}.`),
  xc(3, 'A', '$5,000 grew to $6,655 over 3 years. What is the CAGR?', 'cagr', [5000, 6655, 3], 'pct1', [11, 33.1, 9], ok => `The steady rate that turns 5,000 into 6,655 in 3 years is ${ok} a year.`),
  x(4, 'F', 'concept', 'Cash earning less than inflation shows which risk?', 'Inflation risk', ['Volatility risk from big price swings', 'Company risk', 'Liquidity risk'], 'Buying power shrinks when prices rise faster than savings grow.'),
  x(4, 'N', 'reasoning', 'Why can a portfolio that never swings still be risky?', 'It may grow too slowly', ['It always crashes', 'It has no fees', 'It can’t be sold'], 'Slow growth can cause shortfall and inflation risk.'),
  xc(5, 'A', 'Returns were +18%, −12%, +7%. What is the range?', 'diff', [18, -12], 'num1', [6, 1.5, 25], ok => `Subtract the worst from the best: 18 − (−12) = ${ok} points.`),
  x(5, 'F', 'concept', 'What does standard deviation measure?', 'How spread out returns are', ['The single best return in the period', 'The fee', 'The share price'], 'Higher values mean returns spread more widely, with bigger swings.'),
  xc(6, 'A', 'A fund fell from $40,000 to $30,000. What gain is needed to recover?', 'pctChange', [30000, 40000], 'pct1', [25, 10, 75], ok => `Rise from the low back to the peak: (40,000 − 30,000) ÷ 30,000 = ${ok}.`),
  x(6, 'N', 'reasoning', 'Why does a 50% fall need a 100% gain to recover?', 'Half the money must double', ['Fees double after falls', 'Gains are capped', 'Recovery is taxed'], 'Gains start from the smaller, post-fall amount.'),
  xc(7, 'A', 'A fund returned 10%, the safe rate was 4% and its std dev 12%. What is its extra return per unit of risk?', 'ratio', [6, 12], 'num1', [0.83, 0.33, 2], ok => `Extra return is 10 − 4 = 6; then 6 ÷ 12 = ${ok}.`),
  x(7, 'A', 'scenario', 'Fund X earned more than Fund Y but with triple the swings. What fits?', 'Y may be better per unit of risk', ['X must be better since it earned more', 'They are identical', 'Y lost money'], 'Return alone ignores the risk taken to earn it.'),
  xc(8, 'A', '40% chance of −5%, 60% chance of +15%. What is the expected return?', 'expected', [[[0.4, -5], [0.6, 15]]], 'pct1', [10, 5, 9], ok => `Weight each: 0.4 × (−5) + 0.6 × 15 = ${ok}.`),
  x(8, 'F', 'concept', 'What should you always check besides the expected return?', 'The worst case', ['The fund’s logo', 'Yesterday’s price', 'The best case only'], 'Equal averages can hide very different bad outcomes.'),
  x(9, 'A', 'scenario', 'One share grew to 45% of your portfolio. Which risk is building?', 'Concentration risk', ['Liquidity risk from limits on selling', 'Inflation risk', 'Fee risk'], 'One holding now dominates your results and your risk.'),
  x(9, 'N', 'reasoning', 'Why is behaviour risk hard to spot?', 'It is about your own reactions', ['It only affects funds', 'It shows on charts', 'It never matters'], 'Fear and excitement shape decisions quietly.'),
  xc(10, 'A', 'Your practice account fell from $110,000 to $101,200. What is the drawdown?', 'pctChange', [110000, 101200], 'pct1', [-8.8, 8.7, -92], ok => `Change from peak to low: (101,200 − 110,000) ÷ 110,000 = ${ok}.`),
  x(10, 'N', 'reasoning', 'Why don’t a few weeks of practice results prove anything?', 'Short simulated periods are noisy', ['Practice prices are always wrong', 'Results are fixed', 'Fees hide them'], 'Short periods are dominated by chance, not skill or strategy.')
];

module.exports = {unit: 52, tier: 'compact', status: 'complete', title: 'Risk and Return', lessons, exam, sources: SRC};
