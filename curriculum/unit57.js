/* Unit 57: Rebalancing a Portfolio (compact tier, plain-language standard). Portfolio block (51–60).
   Facts checked 2026-12-11 against sources already verified for earlier units:
   - Rebalancing brings a portfolio back to its original asset allocation mix; it can be done by selling holdings
     in over-weighted categories, buying in under-weighted ones, or adding new money to under-weighted ones; it can
     be done on a calendar basis or when the mix drifts; transaction fees and tax consequences should be considered
     (SEC, Beginners’ Guide to Asset Allocation, Diversification, and Rebalancing; Investor.gov, Asset Allocation).
   - Fees reduce returns (Investor.gov, Mutual Fund and ETF Fees and Expenses bulletin).
   Taxes are mentioned only qualitatively here (selling in a taxable account can create a tax bill); Unit 70 covers
   taxes. Rebalancing thresholds such as “5 points” and schedules such as “once a year” are examples, not advice.
   All portfolios and numbers are fictional. */
const {pick} = require('./sources');
const {q, x, c, xc, chk} = require('./compact');
const SRC = pick('guide', 'alloc', 'fundFees', 'risk');

const lessons = [
{
  title: 'Why Portfolios Drift', level: 'Foundational', minutes: 5,
  objectives: ['Explain portfolio drift.', 'Calculate a drifted weight.', 'See how drift changes risk.'],
  intro: 'A portfolio set to a target mix doesn’t stay there. Different holdings grow at different rates, so their weights shift over time, even if you never trade. This shift is called drift.',
  sections: [
    {h: 'How drift happens', blocks: [
      {p: 'Suppose you start with $6,000 in stocks and $4,000 in bonds, a 60/40 mix. Over a year, stocks rise 25% to $7,500 and bonds rise 2% to $4,080. The total is now $11,580, and stocks are about 65% of it. You did nothing, yet your mix moved five points toward stocks. In rising stock markets, portfolios usually drift toward more stock; in falling markets, toward less. Drift is normal and expected, not a sign that anything went wrong.'},
      {table: {head: ['', 'Start', 'After one year', 'Weight now'], rows: [['Stocks', '$6,000 (60%)', '$7,500', '64.8%'], ['Bonds', '$4,000 (40%)', '$4,080', '35.2%'], ['Total', '$10,000', '$11,580', '100%']]}}
    ]},
    {h: 'Why drift matters', blocks: [
      {p: 'Drift changes your risk without you choosing it. A portfolio that drifted from 60% to 75% stocks will fall harder in the next market drop than the one you planned for. Over many years, an unchecked portfolio tends to become riskier, because stocks usually grow faster than bonds. The SEC’s beginners’ guide describes **rebalancing** as bringing the portfolio back to its original mix. The rest of this unit covers when and how to do that sensibly.'},
      chk('Stocks grew to $7,500 and bonds to $4,080. What is the stock weight now?', 'About 65%', ['60%, the same as at the start', 'About 75%', 'About 50%'], ['The mix moved because stocks grew faster than bonds.', 'That would need stocks to grow far more than 25%.', 'That would need bonds to grow faster than stocks.'], 'Divide stocks by the new total: 7,500 ÷ 11,580 is about 64.8%.')
    ]}
  ],
  terms: [['Drift', 'A portfolio’s weights moving away from target as prices change.'], ['Target mix', 'The planned weights in your investment plan.'], ['Rebalancing', 'Bringing a portfolio back to its target mix.']],
  recap: ['Different growth rates make weights drift.', 'Drift changes your risk without a decision.', 'Rebalancing restores the target mix.'],
  sources: [SRC.guide, SRC.alloc],
  quiz: [
    q('F', 'concept', 'A 60/40 portfolio becomes 66/34 without any trades. Why?', 'Stocks grew faster than bonds', ['The broker moved money between the two parts', 'Fees changed the mix', 'Bonds were sold automatically'], 'Different growth rates shift the weights even when you make no trades.'),
    q('F', 'concept', 'In a long rising stock market, which way does a mixed portfolio usually drift?', 'Toward more stock', ['Toward more bonds, since bonds catch up', 'Toward more cash', 'It never drifts'], 'Stocks usually grow faster in rising markets, so their weight increases.'),
    c('A', 'Stocks are $9,000 and bonds $4,500. What is the stock weight?', 'pctOf', [9000, 13500], 'pct1', [9, 50, 200], ok => `Divide stocks by the total of $13,500: 9,000 ÷ 13,500 = ${ok}.`),
    c('A', 'You started with $5,000 in stocks, which rose 30%. What are they worth now?', 'product', [5000, 1.3], 'usd', [1500, 5030, 3500], ok => `A 30% rise multiplies the value by 1.30: 5,000 × 1.30 = ${ok}.`),
    q('A', 'scenario', 'Your 60/40 plan drifted to 75/25 after a long rally. What changed most?', 'Your portfolio now carries more risk', ['Your goals changed on their own', 'Your bonds became riskier than stocks', 'Nothing important changed'], 'More stock weight means bigger falls in the next downturn.'),
    c('A', 'Your target is 60% stocks and the actual is 71%. How many points has it drifted?', 'diff', [71, 60], 'num1', [131, 1.2, 18.3], ok => `Subtract the target from the actual: 71 − 60 = ${ok} points.`),
    q('N', 'reasoning', 'Why does an unchecked portfolio tend to get riskier over time?', 'Stocks usually outgrow safer assets', ['Bonds turn into stocks after ten years', 'Fees push money into stocks', 'Brokers raise risk every year'], 'Faster-growing stocks gradually take a bigger share of the total.'),
    q('N', 'reasoning', 'Why is drift a reason to review, not to panic?', 'It is a normal result of prices changing', ['It means the plan has already failed', 'It always signals a crash', 'It is caused by mistakes'], 'Weights shift whenever holdings grow at different rates.')
  ]
},
{
  title: 'What Rebalancing Does', level: 'Foundational', minutes: 5,
  objectives: ['Describe the three ways to rebalance.', 'Calculate a rebalancing trade.', 'Explain the main benefit.'],
  intro: 'Rebalancing moves a drifted portfolio back toward its target mix. The SEC’s beginners’ guide describes three ways to do it, and each one ends in the same place: weights that match your plan again.',
  sections: [
    {h: 'Three ways', blocks: [
      {p: 'You can **sell** some of what has grown too large and buy what has become too small. You can **direct new money** into the parts that are underweight, without selling anything. Or you can **change where future contributions go** until the mix is back on target. Selling works fastest; adding new money avoids selling but needs cash and time. Many people combine them, using new money first and selling only when the drift is large.'},
      {table: {head: ['Method', 'How it works', 'Trade-off'], rows: [['Sell and buy', 'Sell overweight, buy underweight', 'Fastest; may have costs or taxes'], ['New money', 'Add cash to the underweight part', 'No selling; needs spare cash'], ['Redirect contributions', 'Change where regular saving goes', 'Gradual; slow for big drift']]}}
    ]},
    {h: 'The main benefit', blocks: [
      {p: 'Rebalancing keeps your risk where you chose it. It is not mainly a way to earn more; in a long rising stock market, a rebalanced portfolio may earn less than one left to drift toward stocks. What it offers is consistency: the portfolio you hold stays the portfolio you planned for. As a side effect, rebalancing means trimming what has risen and adding to what has lagged, which runs against the urge to chase recent winners.'},
      chk('A $20,000 portfolio is 70% stocks; the target is 60%. How much stock should be sold to rebalance?', '$2,000', ['$12,000', '$14,000', '$200'], ['That is the target amount, not the trade.', 'That is the current stock holding, not the trade.', 'That uses 1%, not 10 points.'], 'The excess is 10 points of $20,000: 20,000 × 0.10 = $2,000.')
    ]}
  ],
  terms: [['Overweight', 'A part that is above its target weight.'], ['Underweight', 'A part that is below its target weight.'], ['Contribution', 'New money added to a portfolio.']],
  recap: ['Sell and buy, add new money, or redirect saving.', 'Rebalancing restores your chosen risk.', 'It isn’t mainly about higher returns.'],
  sources: [SRC.guide, SRC.alloc],
  quiz: [
    q('F', 'concept', 'Which rebalancing method avoids selling anything?', 'Adding new money to the underweight part', ['Selling the overweight part first', 'Selling everything and starting again', 'Moving all money into cash'], 'New money can fix the mix without selling holdings.'),
    q('F', 'concept', 'What is the main purpose of rebalancing?', 'Keeping risk at the level you chose', ['Earning the highest possible return every year', 'Avoiding all fees', 'Predicting market moves'], 'It keeps the portfolio matched to the plan you set.'),
    c('A', 'A $50,000 portfolio is 68% stocks; the target is 60%. How much stock should be sold?', 'share', [50000, 8], 'usd', [30000, 34000, 400], ok => `The excess is 8 points of $50,000: 50,000 × 0.08 = ${ok}.`),
    c('A', 'Bonds should be $12,000 but are $9,500. How much new money do bonds need?', 'diff', [12000, 9500], 'usd', [21500, 9500, 250], ok => `Subtract what bonds hold from the target: $12,000 − $9,500 = ${ok}.`),
    q('A', 'scenario', 'A rebalanced portfolio earned a bit less than one left to drift in a long rally. What fits?', 'That can happen; rebalancing targets risk', ['Rebalancing must have been done the wrong way', 'Drifting portfolios always win', 'Rebalancing is never worth it'], 'Holding less stock in a rally gives up some return for steadier risk.'),
    q('A', 'scenario', 'You save $500 a month and your bonds are underweight. What is a gentle fix?', 'Send new savings to bonds for a while', ['Sell all your stocks today', 'Stop saving until markets change', 'Buy more stocks to keep up'], 'Redirecting contributions rebalances without selling.'),
    q('N', 'reasoning', 'Why does rebalancing run against chasing winners?', 'It trims what rose and adds to what lagged', ['It buys more of whatever has risen the most lately', 'It ignores recent prices', 'It only buys cash'], 'Restoring targets means selling some of what grew most.'),
    q('N', 'reasoning', 'Why might people use new money before selling?', 'It avoids selling costs and possible taxes', ['Selling is not allowed', 'New money earns more', 'Selling always triggers a penalty from the fund'], 'Directing cash to the underweight part changes the mix without a sale.')
  ]
},
{
  title: 'Calendar Rebalancing', level: 'Applied', minutes: 5,
  objectives: ['Describe rebalancing on a schedule.', 'Weigh how often to rebalance.', 'Set a review date.'],
  intro: 'One simple approach is to rebalance on a fixed schedule, such as once a year. A set date makes the decision automatic, so it doesn’t depend on how markets happen to feel at the time.',
  sections: [
    {h: 'A set date', blocks: [
      {p: 'With **calendar rebalancing**, you pick a date, such as each January or your birthday, and check your mix then. If it has drifted, you rebalance; if not, you leave it. The SEC’s guide mentions rebalancing on a schedule as one common approach. A set date is easy to remember, keeps you from fiddling in between, and removes the need to decide whether “now” is a good time, which is the question that tends to invite market-timing guesses.'},
      {table: {head: ['Schedule', 'Advantage', 'Drawback'], rows: [['Monthly', 'Mix stays very close to target', 'More trades and costs'], ['Yearly', 'Simple, few trades', 'Mix can drift between dates'], ['Every two years', 'Fewest trades', 'Bigger drift possible']]}}
    ]},
    {h: 'How often?', blocks: [
      {p: 'Rebalancing very often creates more trades and costs without much extra benefit, because small drifts barely change risk. Rebalancing very rarely lets the mix wander far. Many long-term investors settle on once or twice a year as a balance, but there is no single right answer. What matters most is choosing a schedule in advance, writing it in your plan and following it, rather than reacting to every headline.'},
      chk('You rebalance every January. In July, stocks are 3 points over target. What does your plan say?', 'Wait until January', ['Rebalance straight away in July', 'Change the plan to monthly', 'Sell all stocks now'], ['The plan sets January as the check date.', 'Changing the schedule mid-year defeats it.', 'A 3-point drift is far from a reason to sell everything.'], 'A calendar plan checks and acts on its set date.')
    ]}
  ],
  terms: [['Calendar rebalancing', 'Checking and rebalancing on a set date.'], ['Schedule', 'How often the check happens.'], ['Fiddling', 'Making frequent small changes without a plan.']],
  recap: ['Pick a date and check the mix then.', 'Too often adds costs; too rarely allows big drift.', 'Choose in advance and follow it.'],
  sources: [SRC.guide, SRC.fundFees],
  quiz: [
    q('F', 'concept', 'With calendar rebalancing, when do you check the mix?', 'On a set date', ['Whenever markets feel risky', 'After every news headline', 'Only after a crash'], 'A fixed date removes guesswork about timing.'),
    q('F', 'concept', 'What is the main drawback of rebalancing every month?', 'More trades and costs', ['The mix drifts much further', 'It is not allowed for funds', 'It ignores the target'], 'Frequent small trades add costs with little extra benefit.'),
    c('A', 'Each rebalance costs about $15 in trading costs. What does monthly rebalancing cost in a year?', 'product', [15, 12], 'usd', [27, 15, 1.25], ok => `Multiply the cost by 12 months: $15 × 12 = ${ok}.`),
    c('A', 'Yearly rebalancing costs $15 a time. How much do you save versus monthly?', 'diff', [180, 15], 'usd', [195, 12, 180], ok => `Subtract the yearly cost from the monthly total: $180 − $15 = ${ok}.`),
    q('A', 'scenario', 'A headline makes you want to rebalance mid-year, off schedule. What fits?', 'Stick to the set date unless your plan says otherwise', ['Rebalance now, since headlines show timing', 'Switch to daily rebalancing', 'Delete the plan'], 'A schedule exists to keep headlines from driving trades.'),
    q('A', 'scenario', 'On your January date, the mix is within half a point of target. What fits?', 'Leave it as it is', ['Rebalance anyway to the exact decimal', 'Sell all bonds', 'Double the schedule'], 'Tiny drifts barely change risk and aren’t worth the cost.'),
    q('N', 'reasoning', 'Why does a set date help avoid market timing?', 'It removes the “is now a good time?” question', ['It guarantees the best prices', 'It predicts market moves', 'It lowers taxes to zero'], 'The date decides, not a guess about the market.'),
    q('N', 'reasoning', 'Why is there no single right schedule?', 'It trades off costs against drift', ['Regulators set a different one each year', 'All schedules give equal results', 'Drift never matters'], 'More frequent means closer to target but more cost.')
  ]
},
{
  title: 'Threshold Rebalancing', level: 'Applied', minutes: 6,
  objectives: ['Describe rebalancing when drift passes a limit.', 'Calculate whether a band is breached.', 'Compare with calendar rebalancing.'],
  intro: 'Another approach is to rebalance only when the mix drifts past a set limit, such as five percentage points from target. This acts when drift is large and stays quiet when it is small.',
  sections: [
    {h: 'Bands around the target', blocks: [
      {p: 'With **threshold rebalancing**, you set a band around each target. For a 60% stock target and a 5-point band, you act only if stocks rise above 65% or fall below 55%. Inside the band, you do nothing. The SEC’s guide notes some investors rebalance when a category drifts by a set percentage. Bands respond to big market moves quickly, while avoiding trades over small, harmless wiggles.'},
      {table: {head: ['Target', 'Band', 'Act if above', 'Act if below'], rows: [['60% stocks', '±5 points', '65%', '55%'], ['40% bonds', '±5 points', '45%', '35%'], ['10% cash', '±3 points', '13%', '7%']]}}
    ]},
    {h: 'Combining approaches', blocks: [
      {p: 'Threshold rebalancing needs regular checking, since you can’t know the band was crossed unless you look. A common combination is to check on a schedule, such as every three months, and act only if a band is breached. That keeps trading low while catching large drifts. Band width is a choice: narrow bands mean more trades; wide bands mean more drift. Write the band and the checking schedule into your investment plan.'},
      chk('Target 60% stocks with a ±5-point band. Stocks are 63%. What should you do?', 'Nothing yet', ['Rebalance immediately back to 60%', 'Sell all stocks', 'Widen the band to 10 points'], ['63% is still inside the 55–65% band.', 'Small drifts inside the band are left alone.', 'Changing the band mid-way defeats the rule.'], 'The rule acts only outside 55–65%, and 63% is inside.')
    ]}
  ],
  terms: [['Threshold rebalancing', 'Rebalancing only when drift passes a set limit.'], ['Band', 'The allowed range around a target weight.'], ['Breach', 'When a weight moves outside its band.']],
  recap: ['Set a band around each target.', 'Act only when a band is breached.', 'Check on a schedule so you notice breaches.'],
  sources: [SRC.guide, SRC.alloc],
  quiz: [
    q('F', 'concept', 'With a 60% target and ±5-point band, when do you act?', 'Above 65% or below 55%', ['Whenever stocks move at all', 'Only above 70%', 'Every month regardless'], 'The band sets the limits that trigger a rebalance.'),
    q('F', 'concept', 'What is the trade-off of a narrow band?', 'More trades but less drift', ['Fewer trades and more drift', 'No trades at all', 'It removes all market risk'], 'Tighter limits are crossed more often, so a narrow band leads to more trades.'),
    c('A', 'Stocks are $15,600 of a $24,000 portfolio. What is the stock weight?', 'pctOf', [15600, 24000], 'pct1', [15.6, 35, 153.8], ok => `Divide stocks by the total: 15,600 ÷ 24,000 = ${ok}.`),
    c('A', 'The target is 60% and stocks are 65% of $24,000. How much stock should be sold?', 'share', [24000, 5], 'usd', [15600, 14400, 120], ok => `The excess is 5 points of $24,000: 24,000 × 0.05 = ${ok}.`),
    q('A', 'scenario', 'A sharp fall takes stocks from 60% to 52% with a ±5 band. What does the rule say?', 'Rebalance by adding to stocks', ['Sell more stocks to cut losses', 'Wait for stocks to recover first', 'Change the target to 52%'], 'Below 55% breaches the band, so the rule buys back toward 60%.'),
    q('A', 'scenario', 'You set a band but only look at your portfolio once every two years. What is the problem?', 'Breaches may go unnoticed for long', ['Bands only work when checked daily', 'Nothing; bands check themselves', 'Bands remove the need for a plan'], 'A band helps only if you check often enough to see a breach.'),
    q('N', 'reasoning', 'Why does a band avoid trading on small wiggles?', 'Small moves stay inside the limits', ['Bands freeze prices', 'Wiggles are illegal to trade', 'Bands cut the fee charged on each trade you make'], 'Only drifts large enough to matter trigger action.'),
    q('N', 'reasoning', 'Why combine a checking schedule with bands?', 'You catch big drifts while trading rarely', ['Schedules make bands unnecessary', 'Checking more often always earns a higher return', 'It removes the target'], 'Regular checks find breaches; bands decide whether to act.')
  ]
},
{
  title: 'Working Out the Trades', level: 'Applied', minutes: 6,
  objectives: ['Calculate target dollar amounts.', 'Work out buys and sells.', 'Check that the trades balance.'],
  intro: 'Once you decide to rebalance, the arithmetic is straightforward. Multiply the total by each target weight, compare with what you hold, and the differences are your trades.',
  sections: [
    {h: 'Three steps', blocks: [
      {p: 'Step one: find the portfolio total. Step two: multiply the total by each target weight to get target dollar amounts. Step three: subtract what you hold from each target. A positive difference means buy; a negative one means sell. The sells and buys should add up to zero, apart from any cash you add or remove. Writing the table out by hand makes mistakes easy to spot.'},
      {table: {head: ['Part', 'Target', 'Target $ (of $30,000)', 'Now', 'Trade'], rows: [['Stocks', '60%', '$18,000', '$20,400', 'Sell $2,400'], ['Bonds', '30%', '$9,000', '$7,200', 'Buy $1,800'], ['Cash', '10%', '$3,000', '$2,400', 'Add $600'], ['Total', '100%', '$30,000', '$30,000', 'Nets to $0']]}}
    ]},
    {h: 'Practical touches', blocks: [
      {p: 'Real trades rarely come out to exact dollars because shares and fund units come in set sizes, so get close rather than exact. If you are adding new money, include it in the total first, then work out the trades; you may need few or no sales at all. Keep the trade list in your journal along with the date and the reason, so your next review can see what you did. Rebalancing by hand once teaches you more than any automatic tool.'},
      chk('Total $40,000, bond target 25%, bonds now $8,000. What is the bond trade?', 'Buy $2,000', ['Sell $2,000', 'Buy $10,000', 'Buy $8,000'], ['Bonds are below target, so they need buying.', 'That is the full target, not the gap.', 'That is the current holding, not the gap.'], 'The target is 40,000 × 0.25 = $10,000; 10,000 − 8,000 = buy $2,000.')
    ]}
  ],
  terms: [['Target dollar amount', 'Total value times target weight.'], ['Trade list', 'The buys and sells needed to rebalance.'], ['Net to zero', 'Sells and buys that balance each other.']],
  recap: ['Target $ = total × target weight.', 'Trade = target $ − current holding.', 'Sells and buys should net to zero.'],
  sources: [SRC.guide, SRC.alloc],
  quiz: [
    q('F', 'concept', 'How do you find a part’s target dollar amount?', 'Total value × its target weight', ['Current holding × its target weight', 'Total value ÷ number of parts', 'Its price × number of shares'], 'Multiplying the whole portfolio by the target weight gives the goal.'),
    q('F', 'concept', 'A part’s target minus its holding is negative. What does that mean?', 'Sell some of it', ['Buy more of it', 'It is exactly on target', 'Add new money to it'], 'Holding more than the target means the part is overweight.'),
    c('A', 'Total $25,000 with a 70% stock target. What is the stock target in dollars?', 'share', [25000, 70], 'usd', [1750, 7500, 35714], ok => `Multiply the total by the target: 25,000 × 0.70 = ${ok}.`),
    c('A', 'Stock target $17,500; stocks hold $19,300. How much stock should be sold?', 'diff', [19300, 17500], 'usd', [36800, 19300, 180], ok => `Subtract the target from the holding: $19,300 − $17,500 = ${ok}.`),
    c('A', 'You add $5,000 to a $35,000 portfolio before rebalancing. What total should you use?', 'sum', [35000, 5000], 'usd', [30000, 35000, 175000], ok => `Include the new money first: $35,000 + $5,000 = ${ok}.`),
    q('A', 'scenario', 'Your sells total $3,000 but your buys total $4,500, with no new money. What fits?', 'Check the arithmetic; they should balance', ['Borrow the extra $1,500', 'It is normal for buys to be larger', 'Buys can exceed sells since cash appears later'], 'Without new cash, sells and buys should net to zero.'),
    q('N', 'reasoning', 'Why include new money in the total before working out trades?', 'It may cover the gap without selling', ['New money must always go to stocks', 'It raises the target weights', 'It removes the need for targets'], 'Directing cash to underweight parts can replace some sales.'),
    q('N', 'reasoning', 'Why aim for close rather than exact amounts?', 'Shares and units come in set sizes', ['Exact amounts are banned', 'Targets are only guesses', 'Rounding to close amounts adds to your returns'], 'Whole shares rarely match an exact dollar figure.')
  ]
},
{
  title: 'Costs and Taxes of Rebalancing', level: 'Applied', minutes: 5,
  objectives: ['Identify the costs of rebalancing.', 'Recognize possible tax effects.', 'Reduce costs sensibly.'],
  intro: 'Rebalancing isn’t free. Trades can carry costs, and selling in a taxable account can create a tax bill. The SEC’s guide reminds investors to consider both before rebalancing.',
  sections: [
    {h: 'What it can cost', blocks: [
      {p: 'Each trade may involve a commission, a spread between the buying and selling price, or a fund’s transaction fee. Selling an investment that has risen in a taxable account may also mean paying tax on the gain; how much depends on your situation, and Unit 70 covers taxes in more detail. Tax-advantaged retirement accounts usually don’t create a tax bill when you rebalance inside them. These costs are a reason to rebalance thoughtfully, not a reason to never do it.'},
      {table: {head: ['Cost', 'When it applies', 'Way to reduce it'], rows: [['Trading costs', 'Every buy and sell', 'Fewer, larger trades'], ['Spreads', 'Every trade', 'Trade liquid funds'], ['Taxes on gains', 'Selling winners in a taxable account', 'Use new money or tax-advantaged accounts']]}}
    ]},
    {h: 'Cheaper ways to rebalance', blocks: [
      {p: 'Using new contributions to buy the underweight part avoids sales entirely. Rebalancing inside a retirement account avoids immediate tax. Wider bands and less frequent schedules mean fewer trades. Some funds, such as balanced and target-date funds, rebalance internally, so the holder doesn’t have to. TradeQuest’s practice trades have no fees or taxes, so add an estimate of real costs in your journal when you practise rebalancing.'},
      chk('Which rebalancing step avoids any sale at all?', 'Putting new money into the underweight part', ['Selling the overweight part in a taxable account', 'Rebalancing every week', 'Selling everything and rebuying'], ['Selling can bring costs and possible taxes.', 'Weekly rebalancing usually means more sales.', 'That sells everything.'], 'New money can fix the mix with only purchases.')
    ]}
  ],
  terms: [['Trading cost', 'Commissions, spreads and fees on a trade.'], ['Taxable account', 'An account where gains can be taxed when you sell.'], ['Tax-advantaged account', 'An account, such as many retirement accounts, with tax benefits.']],
  recap: ['Trades have costs; sales can trigger taxes.', 'Use new money and retirement accounts first.', 'Fewer, larger trades keep costs down.'],
  sources: [SRC.guide, SRC.fundFees],
  quiz: [
    q('F', 'concept', 'Selling a fund that has risen in a taxable account may create what?', 'A tax bill on the gain', ['A refund from the fund company', 'A guaranteed profit', 'A lower expense ratio'], 'Gains realised by selling in a taxable account can be taxed.'),
    q('F', 'concept', 'Which kind of fund often rebalances internally?', 'A balanced or target-date fund', ['A single-company share', 'A savings account', 'A sector fund'], 'These funds keep their own mix, so the holder doesn’t have to.'),
    c('A', 'You make 6 trades costing $7 each. What is the total cost?', 'product', [6, 7], 'usd', [13, 76, 1], ok => `Multiply the number of trades by the cost of each: 6 × $7 = ${ok} in total.`),
    c('A', 'A $3,000 sale has a 0.2% spread cost. How much is that?', 'share', [3000, 0.2], 'usd', [600, 60, 1500], ok => `Take 0.2% of $3,000: 3,000 × 0.002 = ${ok}.`),
    q('A', 'scenario', 'You need to rebalance and have both a retirement account and a taxable account. Where first?', 'Inside the retirement account', ['In the taxable account, selling winners', 'Neither, ever', 'In whichever has fewer holdings'], 'Trades inside many retirement accounts don’t create an immediate tax bill.'),
    q('A', 'scenario', 'You add $400 a month and your bonds are slightly underweight. What fits?', 'Send the next deposits to bonds', ['Sell stocks every month', 'Stop investing', 'Move everything to cash'], 'Using new money avoids sales and their costs.'),
    q('N', 'reasoning', 'Why are costs a reason to rebalance thoughtfully, not never?', 'Unchecked drift raises your risk', ['Costs always exceed any benefit', 'Rebalancing is free', 'Taxes vanish after a year'], 'Ignoring drift leaves risk you didn’t choose.'),
    q('N', 'reasoning', 'Why add estimated costs when practising in TradeQuest?', 'Practice trades have no fees or taxes', ['Practice trades charge double', 'Real trades are cheaper', 'Practice fees are higher, so estimates are not needed'], 'Real results would include costs the simulation leaves out.')
  ]
},
{
  title: 'The Emotional Side of Rebalancing', level: 'Applied', minutes: 5,
  objectives: ['Recognize why rebalancing feels hard.', 'Explain selling winners and buying laggards.', 'Use rules to stay consistent.'],
  intro: 'Rebalancing is simple arithmetic but can feel uncomfortable. It asks you to sell some of what has been doing well and buy more of what has been doing badly, which goes against instinct.',
  sections: [
    {h: 'Against instinct', blocks: [
      {p: 'After a strong rally, selling stocks feels like giving up on a winner. After a crash, buying more stocks feels like throwing money after losses. Both feelings push you to skip rebalancing at exactly the moments it does the most. Investors who follow their rules in those moments keep their risk where they planned it; those who follow their feelings tend to let risk rise in good times and fall in bad times, often the opposite of what helps.'},
      {table: {head: ['Market', 'What rebalancing asks', 'What it feels like'], rows: [['After a rally', 'Sell some stocks', '“Why sell what’s working?”'], ['After a crash', 'Buy more stocks', '“Why buy what’s falling?”'], ['Calm', 'Small or no trades', 'Easy']]}}
    ]},
    {h: 'Rules beat feelings', blocks: [
      {p: 'Writing your target, bands and schedule down in advance turns rebalancing into following instructions rather than making a fresh emotional decision. It helps to remember that rebalancing never moves everything; it only nudges weights back. If a rule feels impossible to follow in a crash, that is useful information: the target mix may be riskier than you can actually hold, and it may be worth revising at a calm review.'},
      chk('After a crash, your rule says buy stocks, but you feel afraid. What is the most useful step?', 'Follow the written rule, then review the plan calmly later', ['Skip it and sell more stocks instead', 'Wait until stocks have fully recovered', 'Change your target in the middle of the crash'], ['Selling more moves you further from your plan.', 'Waiting for recovery is a market-timing guess.', 'Changing targets in panic undoes the plan.'], 'Rules exist for these moments; fear is a signal to review later.')
    ]}
  ],
  terms: [['Instinct', 'A gut reaction that can conflict with a plan.'], ['Laggard', 'A holding that has done worse recently.'], ['Rule-based', 'Following written instructions rather than feelings.']],
  recap: ['Rebalancing sells winners and buys laggards.', 'Feelings push you to skip it at key moments.', 'Written rules keep you consistent.'],
  sources: [SRC.guide, SRC.risk],
  quiz: [
    q('F', 'concept', 'After a strong rally, what does rebalancing usually ask you to do?', 'Sell some stocks', ['Buy more of the rising stocks', 'Move everything to cash', 'Do nothing ever again'], 'Stocks will be overweight after a rally, so some are trimmed.'),
    q('F', 'concept', 'After a crash, what does rebalancing usually ask you to do?', 'Buy more stocks', ['Sell the remaining stocks', 'Stop all investing', 'Raise the bond target'], 'Stocks will be underweight after a fall, so some are added.'),
    c('A', 'After a crash, stocks are $11,000 of $25,000 but the target is 60%. How much should be bought?', 'diff', [15000, 11000], 'usd', [26000, 11000, 400], ok => `Target is $15,000; subtract the holding: $15,000 − $11,000 = ${ok}.`),
    q('A', 'scenario', 'Every crash, you can’t bring yourself to follow your rebalancing rule. What does this suggest?', 'Your target may be riskier than you can hold', ['Rebalancing rules never work for anyone', 'You should buy only in rallies', 'You need a higher stock target'], 'Repeatedly failing in falls is a sign to revisit the mix calmly.'),
    q('A', 'scenario', 'A friend refuses to sell any of a share that tripled. Their mix is far off. What fits?', 'Their risk has grown beyond their plan', ['They are following their plan perfectly', 'Winners never fall', 'Their mix is unchanged'], 'Letting a winner grow changes the portfolio’s risk.'),
    c('A', 'A share tripled from $2,000. What is it worth now?', 'product', [2000, 3], 'usd', [2003, 6600, 600], ok => `Tripling multiplies the value by 3: $2,000 × 3 = ${ok}.`),
    q('N', 'reasoning', 'Why does following feelings often raise risk in good times?', 'Winners are left to grow', ['Feelings lower your stock weight', 'Rallies reduce risk', 'Fees rise in rallies'], 'Not trimming lets stocks take a bigger and bigger share.'),
    q('N', 'reasoning', 'Why do written rules help most in a crash?', 'They replace a fearful decision with a plan', ['They stop prices from falling', 'They guarantee a recovery', 'They remove all risk'], 'A rule made in calm times guides action in stressful ones.')
  ]
},
{
  title: 'Rebalancing Within the Stock Part', level: 'Applied', minutes: 5,
  objectives: ['Apply rebalancing to sectors and single shares.', 'Trim positions above their caps.', 'Keep the process simple.'],
  intro: 'Rebalancing isn’t only about stocks versus bonds. The same idea applies inside your stock holdings, where single shares or sectors can grow past the limits in your plan.',
  sections: [
    {h: 'Caps and sector limits', blocks: [
      {p: 'If your plan caps any single share at 5% and a winner has grown to 9%, rebalancing means trimming it back toward 5% and spreading the proceeds to underweight parts. The same goes for a sector limit. This links back to position sizing: caps are set when you buy, and rebalancing keeps them in force as prices move. For people holding broad index funds, this step mostly takes care of itself, because the fund already spreads money across many companies.'},
      {table: {head: ['Holding', 'Cap', 'Now', 'Action'], rows: [['Share A', '5%', '9%', 'Trim about 4 points'], ['Share B', '5%', '4%', 'Leave'], ['Tech sector', '25%', '33%', 'Trim about 8 points'], ['Broad fund', 'No cap', '45%', 'Leave']]}}
    ]},
    {h: 'Keep it simple', blocks: [
      {p: 'Rebalancing every single holding to an exact target can mean many small trades. A simpler approach is to fix only what breaks a rule: positions over their caps, sectors over their limits and asset classes outside their bands. Everything else can drift freely. In TradeQuest, check your practice portfolio’s allocation and sector charts on the Portfolio page and note any share or sector above the limits you set in Unit 55.'},
      chk('A share is capped at 5% of a $60,000 portfolio and is now worth $5,400. How much should be trimmed?', '$2,400', ['$5,400', '$3,000', '$400'], ['That sells the whole position.', 'That is the cap amount, not the trim.', 'That miscounts the excess.'], 'The cap is $3,000; trim $5,400 − $3,000 = $2,400.')
    ]}
  ],
  terms: [['Trim', 'Selling part of a position to bring it back under a limit.'], ['Sector limit', 'A cap on one industry’s share of the portfolio.'], ['Proceeds', 'Money received from a sale.']],
  recap: ['Rebalancing also applies to shares and sectors.', 'Fix what breaks a rule; let the rest drift.', 'Broad funds handle much of this for you.'],
  sources: [SRC.alloc, SRC.guide],
  quiz: [
    q('F', 'concept', 'A share capped at 5% has grown to 8%. What does rebalancing suggest?', 'Trim it back toward 5%', ['Buy more to keep the momentum', 'Raise the cap to 8%', 'Sell all other shares'], 'Trimming keeps the position within your sizing rule.'),
    q('F', 'concept', 'Why do broad index funds need less internal rebalancing by you?', 'They already spread money across many firms', ['They never change in value', 'They hold only cash', 'They are exempt from drift'], 'Holding many companies limits any single one’s weight.'),
    c('A', 'Tech is 33% of a $50,000 portfolio with a 25% limit. How much tech should be trimmed?', 'share', [50000, 8], 'usd', [16500, 12500, 400], ok => `The excess is 8 points of $50,000: 50,000 × 0.08 = ${ok}.`),
    c('A', 'A share is $4,200 in a $60,000 portfolio. What is its weight?', 'pctOf', [4200, 60000], 'pct1', [4.2, 14.3, 42], ok => `Divide the share by the total: 4,200 ÷ 60,000 = ${ok}.`),
    q('A', 'scenario', 'You want every one of 25 holdings at an exact target each month. What is the downside?', 'Many small, costly trades', ['Your risk will rise sharply', 'Targets stop working', 'There is no downside'], 'Exact targets for every holding create lots of small trades.'),
    q('A', 'scenario', 'After trimming an oversized share, where should the proceeds go?', 'To parts that are underweight', ['Back into the same share', 'Straight into the next hot tip', 'Left in cash forever regardless of target'], 'The sale proceeds pay for buying the underweight part, restoring the target mix.'),
    q('N', 'reasoning', 'Why fix only what breaks a rule?', 'It limits trades while controlling key risks', ['Small drifts are illegal', 'Rules always stay unbroken', 'Every small drift will grow into a large one'], 'Acting only on breaches keeps rebalancing simple and cheap.'),
    q('N', 'reasoning', 'How does rebalancing connect to position sizing?', 'It keeps sizing caps in force as prices move', ['It replaces the need for caps', 'It raises every cap over time', 'It only applies to bonds'], 'Caps set at purchase need upkeep as holdings grow.')
  ]
},
{
  title: 'Rebalancing and Your Life Stage', level: 'Applied', minutes: 5,
  objectives: ['Separate rebalancing from changing targets.', 'Describe a gradual glide path.', 'Know when to change the target itself.'],
  intro: 'Rebalancing returns you to your current target. Sometimes, though, the target itself should change, for example as a goal gets closer. Knowing the difference keeps both decisions clear.',
  sections: [
    {h: 'Two different decisions', blocks: [
      {p: '**Rebalancing** means bringing the portfolio back to the target you already have. **Changing the target** means deciding on a new mix because your goals, horizon or risk capacity have changed. A market fall is a reason to rebalance, not to change the target. Starting a family, changing jobs or moving a goal date closer can be reasons to change the target. Mixing the two up leads to panicky “target changes” that are really reactions to prices.'},
      {table: {head: ['Event', 'Rebalance?', 'Change target?'], rows: [['Stocks rally 20%', 'Maybe, if past a band', 'No'], ['Stocks fall 25%', 'Maybe, if past a band', 'No'], ['Goal date moves 10 years closer', 'Then rebalance to the new target', 'Yes, likely'], ['Big change in income needs', 'Then rebalance', 'Possibly']]}}
    ]},
    {h: 'A gradual glide path', blocks: [
      {p: 'As a goal approaches, many plans reduce stock exposure gradually, for example a few points each year, rather than all at once. Target-date funds do this automatically along their glide path, as Unit 52 described. Doing it gradually avoids betting on one moment and gives you a steady routine: each year, update the target slightly, then rebalance to it. Record both steps in your plan so the reason for each change is clear.'},
      chk('Stocks fell 25% and you want to cut your stock target from 70% to 40%. What is the concern?', 'It reacts to prices, not to a change in goals', ['It is exactly what rebalancing means', 'Targets must never change', 'It guarantees a recovery'], ['Rebalancing restores the target; this replaces it.', 'Targets can change when goals change.', 'Nothing guarantees a recovery.'], 'A price fall alone is a reason to rebalance, not to cut the target.')
    ]}
  ],
  terms: [['Target change', 'Choosing a new mix because your situation changed.'], ['Glide path', 'A planned, gradual shift in the target mix over time.'], ['Life event', 'A change in your circumstances that can affect goals.']],
  recap: ['Rebalancing restores the current target.', 'Change the target only when your situation changes.', 'Shift targets gradually as goals near.'],
  sources: [SRC.guide, SRC.alloc],
  quiz: [
    q('F', 'concept', 'Which event is a reason to change your target mix, not just rebalance?', 'Your goal date moves much closer', ['Stocks rise 15% in a year', 'A scary headline', 'A calm month'], 'A change in horizon can justify a new target.'),
    q('F', 'concept', 'How do many plans reduce stock exposure as a goal nears?', 'Gradually, a few points at a time', ['All at once on a single day', 'Only after a crash', 'By stopping all saving'], 'Gradual shifts avoid betting on one moment.'),
    c('A', 'Your plan lowers the stock target by 3 points a year from 70%. What is it after 4 years?', 'diff', [70, 12], 'num1', [67, 82, 66], ok => `Subtract 4 × 3 = 12 points: 70 − 12 = ${ok}%.`),
    c('A', 'The new 55% target on a $80,000 portfolio is how much in stocks?', 'share', [80000, 55], 'usd', [36000, 4400, 145455], ok => `Multiply the total by the target: 80,000 × 0.55 = ${ok}.`),
    q('A', 'scenario', 'In a sharp fall, a friend says “I’m changing my target to 20% stocks.” What fits?', 'Ask whether their goals actually changed', ['Agree; falls are when targets should change', 'Tell them to borrow to buy', 'Suggest 100% stocks'], 'Target changes should follow life changes, not price moves.'),
    q('A', 'scenario', 'You change jobs and need money in 3 years, not 15. What fits?', 'Set a lower-risk target, then rebalance', ['Keep the old target unchanged', 'Raise your stock target', 'Stop reviewing the plan'], 'A shorter horizon is a real reason to change the target.'),
    q('N', 'reasoning', 'Why keep rebalancing and target changes separate?', 'It stops price reactions passing as plan changes', ['They are the same thing', 'Targets never change', 'It lowers fees to zero'], 'Clear categories prevent panicky decisions.'),
    q('N', 'reasoning', 'Why record the reason for each target change?', 'So future reviews can judge it', ['It changes market prices', 'It is required by brokers', 'Brokers require a written reason for each change'], 'Written reasons show whether a change was sound.')
  ]
},
{
  title: 'Rebalancing a Practice Portfolio', level: 'Applied', minutes: 6,
  objectives: ['Set a target mix for a practice portfolio.', 'Track drift over several weeks.', 'Rebalance by hand and record results.'],
  intro: 'TradeQuest’s practice account lets you try rebalancing with no money at risk. You’ll set a target, watch the mix drift in the simulated market, and rebalance by hand when a band is breached.',
  sections: [
    {h: 'Setting up', blocks: [
      {p: 'Choose a simple target for your practice account, for example 70% in fictional shares spread across several sectors and 30% in cash, with a ±5-point band. Write it in your journal with a weekly checking day. Each week, open the Portfolio page and note the value of your shares and your cash. Work out the share weight. If it is outside 65–75%, work out the trades needed to return to 70% and make them with market orders.'},
      {table: {head: ['Week', 'Shares', 'Cash', 'Share weight', 'Action'], rows: [['0', '$70,000', '$30,000', '70%', 'Start'], ['1', '$73,500', '$30,000', '71%', 'None'], ['2', '$80,500', '$30,000', '72.9%', 'None'], ['3', '$91,000', '$30,000', '75.2%', 'Sell about $6,300']]}}
    ]},
    {h: 'What to note', blocks: [
      {p: 'Record each check, each trade and how you felt making it. After several weeks, compare your rebalanced practice portfolio with what it would have been without rebalancing, which you can work out from your notes. The simulated market is random enough that either version could do better over a short period; the point is to practise the routine and notice how drift and rules feel. Remember practice trades have no costs, so real rebalancing would cost a little more.'},
      chk('In week 3, shares are $91,000 and cash $30,000. How much should be sold to return to 70%?', 'About $6,300', ['About $21,000', 'About $91,000', 'About $3,000'], ['That is far more than the excess.', 'That sells every share.', 'That leaves the mix above the band.'], 'The target is 70% of $121,000 = $84,700; $91,000 − $84,700 = $6,300.')
    ]}
  ],
  terms: [['Practice target', 'The mix you set for your TradeQuest account.'], ['Weekly check', 'A set day to record weights.'], ['Comparison', 'Checking results with and without rebalancing.']],
  recap: ['Set a target and band for your practice account.', 'Check weekly and rebalance on a breach.', 'Record trades, results and feelings.'],
  sources: [SRC.guide, SRC.alloc],
  quiz: [
    q('F', 'concept', 'Where can you see your practice account’s share and cash values?', 'On the Portfolio page', ['On the lesson map', 'In the glossary', 'In the settings menu'], 'The Portfolio page shows holdings, cash and allocation.'),
    q('F', 'concept', 'With a 70% target and ±5 band, when do you act?', 'Below 65% or above 75%', ['Whenever the weight moves at all', 'Only above 90%', 'Every day regardless'], 'The band sets the limits; you act only when a weight moves outside them.'),
    c('A', 'Shares are $84,000 and cash $36,000. What is the share weight?', 'pctOf', [84000, 120000], 'pct1', [84, 42.9, 233.3], ok => `Divide shares by the total of $120,000: 84,000 ÷ 120,000 = ${ok}.`),
    c('A', 'Your practice account totals $121,000. What is 70% of it?', 'share', [121000, 70], 'usd', [36300, 8470, 172857], ok => `Multiply the total by the target: 121,000 × 0.70 = ${ok}.`),
    q('A', 'scenario', 'After a month, the non-rebalanced version did slightly better. What fits?', 'Short periods can go either way', ['Rebalancing never works', 'The notes must be wrong', 'Drift always wins'], 'The aim is consistent risk, and a short random period proves little.'),
    c('A', 'Shares fell to $58,000 with $30,000 cash. How much should be bought to reach 70%?', 'diff', [61600, 58000], 'usd', [3000, 58000, 88000], ok => `The target is 70% of $88,000 = $61,600; $61,600 − $58,000 = ${ok}.`),
    q('N', 'reasoning', 'Why record how you felt when rebalancing?', 'Feelings show which rules you can keep', ['Feelings change prices', 'Recording feelings makes the next trade more profitable', 'It is required'], 'Knowing your reactions helps set rules you will follow.'),
    q('N', 'reasoning', 'Why would real rebalancing cost more than practice?', 'Real trades have costs and possible taxes', ['Practice charges higher fees', 'Real prices are fixed', 'Real accounts can’t rebalance'], 'The simulation leaves out fees, spreads and taxes.')
  ]
}
];

const exam = [
  x(1, 'F', 'concept', 'A portfolio’s weights shift away from target with no trades. What is this called?', 'Drift', ['Rebalancing', 'Diversification', 'Dollar-cost averaging'], 'Drift happens when holdings grow at different rates.'),
  xc(1, 'A', 'Stocks are $12,000 and bonds $6,000. What is the stock weight?', 'pctOf', [12000, 18000], 'pct1', [12, 50, 150], ok => `Divide stocks by the total of $18,000: 12,000 ÷ 18,000 = ${ok}.`),
  xc(2, 'A', 'A $40,000 portfolio is 72% stocks; the target is 65%. How much stock should be sold?', 'share', [40000, 7], 'usd', [28800, 26000, 280], ok => `The excess is 7 points of $40,000: 40,000 × 0.07 = ${ok}.`),
  x(2, 'N', 'reasoning', 'What is rebalancing mainly for?', 'Keeping risk where you chose it', ['Earning the most possible in rallies', 'Avoiding all taxes', 'Timing the market'], 'Rebalancing restores the planned mix and its risk.'),
  x(3, 'A', 'scenario', 'Your plan says rebalance each January. In June stocks are 2 points over. What fits?', 'Wait for January', ['Rebalance immediately in June', 'Switch to weekly checks', 'Sell everything'], 'A calendar plan acts on its set date, whatever the headlines say in between.'),
  xc(3, 'A', 'Monthly rebalancing costs $12 a time. What is the yearly cost?', 'product', [12, 12], 'usd', [24, 12, 1], ok => `Multiply the cost by 12 months: $12 × 12 = ${ok}.`),
  x(4, 'F', 'concept', 'With a 50% target and ±4 band, when does the rule act?', 'Above 54% or below 46%', ['Whenever the weight moves', 'Only above 60%', 'Once a decade'], 'The band sets the limits that trigger action.'),
  x(4, 'A', 'scenario', 'A crash takes stocks from 60% to 51% with a ±5 band. What does the rule say?', 'Buy stocks back toward 60%', ['Sell more stocks to stop losses', 'Lower the target to 51%', 'Wait for a recovery first'], 'Below 55% breaches the band, so the rule adds stocks.'),
  xc(5, 'A', 'Total $60,000 with a 30% bond target; bonds are $15,000. How much should be bought?', 'diff', [18000, 15000], 'usd', [33000, 15000, 4500], ok => `Target is 60,000 × 0.30 = $18,000; $18,000 − $15,000 = ${ok}.`),
  x(5, 'N', 'reasoning', 'Without new money, what should sells and buys add up to?', 'Zero', ['The total portfolio value', 'The size of the largest holding', 'Your yearly fees'], 'Money from the sales pays for the purchases, so no new cash is needed.'),
  x(6, 'F', 'concept', 'Where can rebalancing usually avoid an immediate tax bill?', 'Inside many retirement accounts', ['In any taxable account', 'Only when selling winners', 'In a taxable account, as long as you sell a loser first'], 'Many tax-advantaged accounts don’t tax trades inside them.'),
  xc(6, 'A', 'You make 5 trades at $9 each. What is the total cost?', 'product', [5, 9], 'usd', [14, 59, 2], ok => `Multiply the number of trades by the cost of each: 5 × $9 = ${ok} in total.`),
  x(7, 'A', 'scenario', 'After a rally, you don’t want to sell any stocks to rebalance. Why does it feel hard?', 'It means selling what has been winning', ['Selling is always taxed at 100%', 'Rallies freeze trading', 'Bonds can’t be bought then'], 'Trimming winners goes against instinct, because it feels like selling too early.'),
  x(7, 'N', 'reasoning', 'Why do written rebalancing rules help in a crash?', 'They replace fear with a plan', ['They stop prices falling', 'They guarantee a recovery', 'They remove risk'], 'A rule made in calm times guides stressful moments.'),
  xc(8, 'A', 'A share capped at 5% of $80,000 is worth $6,500. How much should be trimmed?', 'diff', [6500, 4000], 'usd', [6500, 4000, 1500], ok => `The cap is $4,000; trim $6,500 − $4,000 = ${ok}.`),
  x(8, 'A', 'scenario', 'You hold 30 shares and want each at an exact weight every week. What is the risk?', 'Many small, costly trades', ['Your risk rises sharply', 'Your caps disappear', 'No downside at all'], 'Exact targets for every holding create constant trading.'),
  x(9, 'F', 'concept', 'Which is a reason to change the target, not just rebalance?', 'Your goal date moves closer', ['A 10% market rally', 'A bad news week', 'A quiet month'], 'Changes in your situation justify a new target.'),
  xc(9, 'A', 'A plan lowers stocks 2 points a year from 80%. What is the target after 5 years?', 'diff', [80, 10], 'num1', [78, 90, 75], ok => `Subtract 5 × 2 = 10 points: 80 − 10 = ${ok}%.`),
  xc(10, 'A', 'Practice shares are $96,000 and cash $24,000. What is the share weight?', 'pctOf', [96000, 120000], 'pct1', [96, 25, 400], ok => `Divide shares by the total of $120,000: 96,000 ÷ 120,000 = ${ok}.`),
  x(10, 'N', 'reasoning', 'Why does one month of practice rebalancing prove little?', 'Short simulated periods are noisy', ['Rebalancing only works on real money', 'Practice prices never move', 'Results are fixed'], 'Random short-term moves can favour either version.')
];

module.exports = {unit: 56, tier: 'compact', status: 'complete', title: 'Rebalancing a Portfolio', lessons, exam, sources: SRC};
