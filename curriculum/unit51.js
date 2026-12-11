/* Unit 51: Introduction to Portfolio Management (compact tier, plain-language standard). Opens the portfolio
   block (51–60).
   Facts checked 2026-12-11 against sources already verified for earlier units:
   - Asset allocation divides a portfolio among asset categories such as stocks, bonds and cash; the right mix
     depends on time horizon and risk tolerance; rebalancing returns a portfolio to its original mix (Investor.gov,
     Asset Allocation and Diversification; SEC, Beginners’ Guide to Asset Allocation, Diversification, and
     Rebalancing).
   - Index funds are passively managed and tend to have lower costs than actively managed funds; fees and expenses
     reduce returns and compound over time (Investor.gov, Index Funds bulletin; Mutual Fund and ETF Fees and
     Expenses bulletin).
   - Higher potential return comes with higher risk (Investor.gov, Risk and return).
   The free Portfolio page shows an asset-allocation chart and a sector-exposure chart; no lesson relies on the
   Premium insights panel. All portfolios and numbers are fictional. */
const {pick} = require('./sources');
const {q, x, c, xc, chk} = require('./compact');
const SRC = pick('alloc', 'guide', 'indexFunds', 'fundFees', 'risk');

const lessons = [
{
  title: 'What a Portfolio Is', level: 'Foundational', minutes: 5,
  objectives: ['Define a portfolio.', 'Explain portfolio management.', 'See why the whole matters more than each part.'],
  intro: 'A portfolio is everything you have invested, viewed as one collection. Portfolio management means choosing, combining and looking after those holdings so the whole collection fits your goals.',
  sections: [
    {h: 'The whole, not the parts', blocks: [
      {p: 'Earlier units looked at one share or one fund at a time. A **portfolio** adds them together: shares, funds, bonds and cash. What matters most is how the whole collection behaves, not whether every single holding does well. One holding may fall while another rises. **Portfolio management** is the ongoing job of deciding what to hold, how much of each, and when to make changes, all guided by a plan.'},
      {table: {head: ['Holding', 'Value', 'Share of portfolio'], rows: [['Index fund', '$6,000', '60%'], ['Bond fund', '$2,500', '25%'], ['Single share', '$1,000', '10%'], ['Cash', '$500', '5%'], ['Total', '$10,000', '100%']]}}
    ]},
    {h: 'Three main decisions', blocks: [
      {p: 'Portfolio management comes down to three choices. **What mix** of asset types to hold, called asset allocation. **Which investments** fill each part of that mix. **How to maintain** the mix as prices change. Regulators’ investor guides point out that the mix usually matters a great deal, because different asset types tend to behave differently. TradeQuest’s Portfolio page shows your practice holdings as one collection, with charts for allocation and sectors.'},
      chk('A portfolio holds $6,000 in an index fund out of $10,000. What share is that?', '60%', ['6%', '40%', '167%'], ['That divides by 100,000, not 10,000.', 'That is the share held in everything else.', 'That divides the total by the fund value.'], 'Divide the holding by the total: 6,000 ÷ 10,000 = 60%.')
    ]}
  ],
  terms: [['Portfolio', 'All your investments viewed as one collection.'], ['Portfolio management', 'Choosing, combining and maintaining holdings to fit a plan.'], ['Holding', 'One investment within a portfolio.']],
  recap: ['A portfolio is all your investments together.', 'The whole matters more than each part.', 'Decide the mix, the picks and the upkeep.'],
  sources: [SRC.alloc, SRC.guide],
  quiz: [
    q('F', 'concept', 'What does portfolio management involve?', 'Choosing and maintaining a mix', ['Picking a single share to hold forever', 'Trading every day', 'Avoiding all risk'], 'It covers what to hold, how much, and when to adjust.'),
    q('F', 'concept', 'Which choice is asset allocation?', 'The mix of asset types', ['Which single share to buy', 'When markets open', 'Which broker to use'], 'Allocation is the split among stocks, bonds, cash and others.'),
    c('A', 'A portfolio has $2,500 in a bond fund out of $10,000. What share is that?', 'pctOf', [2500, 10000], 'pct1', [2.5, 40, 75], ok => `Divide the holding by the total: 2,500 ÷ 10,000 = ${ok}.`),
    c('A', 'Holdings are worth $4,200, $3,100 and $700. What is the portfolio total?', 'sum', [4200, 3100, 700], 'usd', [7300, 4900, 8700], ok => `Add the holdings: $4,200 + $3,100 + $700 = ${ok}.`),
    q('A', 'scenario', 'One share in your portfolio fell 20%, but the portfolio rose 3%. What does this show?', 'The whole can differ from a part', ['The share must be sold today', 'The portfolio value is wrong', 'Other holdings fell more'], 'Other holdings can offset a single loss.'),
    q('A', 'scenario', 'A friend judges their portfolio only by their single worst share. What is missing?', 'A look at the whole', ['More single shares', 'Daily trading', 'A new broker'], 'Portfolio results depend on all holdings together.'),
    q('N', 'reasoning', 'Why does the mix of asset types matter so much?', 'Different types tend to behave differently', ['Every type moves exactly alike', 'Regulators set each mix', 'The mix only changes the fees you pay each year'], 'Combining types with different behaviour shapes the whole portfolio.'),
    q('N', 'reasoning', 'Why is portfolio management ongoing?', 'Prices change the mix over time', ['Holdings never change value', 'Brokers require monthly trades', 'Plans expire every year'], 'As prices move, the mix drifts and needs checking.')
  ]
},
{
  title: 'Goals, Horizon and Risk Tolerance', level: 'Foundational', minutes: 5,
  objectives: ['Link portfolio design to goals.', 'Explain risk tolerance and risk capacity.', 'Match a mix to a horizon.'],
  intro: 'A portfolio is built for a purpose. The goal, how long until the money is needed, and how much ups and downs you can handle together shape what the portfolio should hold.',
  sections: [
    {h: 'Three inputs', blocks: [
      {p: 'Your **goal** says what the money is for: a home deposit, retirement or education. Your **time horizon** says when you need it. Your **risk tolerance** is how comfortable you are with your portfolio falling in value, and your **risk capacity** is how much loss you could actually afford without harming your plans. Investor guides note that someone with a long horizon can usually take more risk, because there is time to recover from falls.'},
      {table: {head: ['Goal', 'Horizon', 'Typical approach'], rows: [['Emergency fund', 'Any time', 'Cash, not investments'], ['Home deposit', '3 years', 'Mostly lower-risk holdings'], ['Retirement', '30 years', 'More growth holdings']]}}
    ]},
    {h: 'When tolerance and capacity differ', blocks: [
      {p: 'Someone may feel brave about risk but need the money soon, so their capacity is low. Someone else may have decades to invest but panic at every fall. A sensible portfolio respects the lower of the two. If you would sell in a panic after a big fall, a riskier mix may hurt you more than it helps, because selling at the bottom locks in losses. Write your goal, horizon and comfort level down before you choose holdings.'},
      chk('Money for a home deposit is needed in two years. Which mix fits best?', 'Mostly lower-risk holdings', ['Almost all growth shares for the highest return', 'One exciting new share', 'Whatever rose most last year'], ['A big fall could leave too little time to recover.', 'One share concentrates risk on a short horizon.', 'Past winners are not a plan.'], 'Short horizons leave little time to recover from falls.')
    ]}
  ],
  terms: [['Risk tolerance', 'How comfortable you are with falls in value.'], ['Risk capacity', 'How much loss you can afford without harming your plans.'], ['Goal', 'What the money is for.']],
  recap: ['Goal, horizon and risk shape the portfolio.', 'Longer horizons can usually take more risk.', 'Respect the lower of tolerance and capacity.'],
  sources: [SRC.alloc, SRC.guide, SRC.risk],
  quiz: [
    q('F', 'concept', 'What is risk capacity?', 'How much loss you can afford', ['How brave you feel about risk', 'The most a share can rise', 'A broker’s trading limit'], 'Capacity is about your finances, not your feelings.'),
    q('F', 'concept', 'Why can a long horizon usually take more risk?', 'There is time to recover from falls', ['Long horizons remove risk', 'Prices never fall over periods longer than a decade', 'Fees vanish over time'], 'More years give a portfolio time to recover.'),
    q('A', 'scenario', 'You feel fine with risk, but need the money in one year. What should guide you?', 'Your low risk capacity', ['Your brave feelings', 'Last year’s winners', 'A friend’s portfolio'], 'Respect the lower of tolerance and capacity.'),
    c('A', 'You need $12,000 in 3 years and have $9,000. How much more must you add?', 'diff', [12000, 9000], 'usd', [21000, 300, 1333], ok => `Subtract what you have from the goal: $12,000 − $9,000 = ${ok}.`),
    q('A', 'scenario', 'An investor sold everything after a 25% fall, then missed the recovery. What does it suggest?', 'The mix was too risky for them', ['They chose too little risk', 'Recoveries never happen after a fall of 25% or more', 'Selling always works'], 'A mix you can’t hold through falls can lock in losses.'),
    c('A', 'A $20,000 portfolio falls 25%. How much value is lost?', 'share', [20000, 25], 'usd', [500, 15000, 4000], ok => `Take 25% of $20,000: 20,000 × 0.25 = ${ok}.`),
    q('N', 'reasoning', 'Why is an emergency fund kept out of investments?', 'It may be needed at any moment', ['Cash always earns the most', 'Investment accounts are not allowed to hold it', 'Its horizon is 30 years'], 'Money needed any time shouldn’t be exposed to market falls.'),
    q('N', 'reasoning', 'Why respect the lower of tolerance and capacity?', 'Either limit can force a bad sale', ['The higher one is illegal', 'They are always equal', 'It raises returns'], 'Exceeding either can lead to selling at the worst time.')
  ]
},
{
  title: 'Portfolio Weights', level: 'Foundational', minutes: 5,
  objectives: ['Calculate a holding’s weight.', 'Explain concentration.', 'Find a portfolio’s overall change from weights.'],
  intro: 'A weight is a holding’s share of the total portfolio. Weights show where your risk really sits, and they let you work out how much a move in one holding affects the whole.',
  sections: [
    {h: 'Calculating weights', blocks: [
      {p: 'A holding’s **weight** is its value divided by the portfolio’s total value. All weights add up to 100%. A large weight means that holding’s ups and downs dominate your results. When one holding has a very large weight, the portfolio is **concentrated**. TradeQuest’s free Portfolio page shows weights as an allocation chart, so you can see concentration at a glance.'},
      {table: {head: ['Holding', 'Value', 'Weight', 'Move', 'Effect on portfolio'], rows: [['Fund A', '$5,000', '50%', '+4%', '+2.0 points'], ['Share B', '$3,000', '30%', '−10%', '−3.0 points'], ['Cash', '$2,000', '20%', '0%', '0 points'], ['Total', '$10,000', '100%', '', '−1.0%']]}}
    ]},
    {h: 'Weights times moves', blocks: [
      {p: 'A holding’s effect on the portfolio is roughly its weight times its move. In the table, Share B fell 10%, but because it was only 30% of the portfolio it cut the total by 3 points. Fund A’s gain offset part of that. The portfolio’s change is the weighted average of the holdings’ changes. This is why a small position can fall a lot without ruining a portfolio, and why a very large position needs care.'},
      chk('A holding is 30% of a portfolio and falls 10%. Roughly how much does the portfolio fall from it?', '3 points', ['10 points', '30 points', '0.3 points'], ['That is the holding’s own fall.', 'That is its weight, not its effect.', 'That is ten times too small.'], 'Multiply weight by move: 30% × 10% = 3 percentage points.')
    ]}
  ],
  terms: [['Weight', 'A holding’s value as a share of the total.'], ['Concentration', 'Having a large share of value in few holdings.'], ['Percentage point', 'A plain difference between two percentages.']],
  recap: ['Weight = holding value ÷ total.', 'Effect on portfolio ≈ weight × move.', 'Large weights dominate results.'],
  sources: [SRC.alloc, SRC.guide],
  quiz: [
    q('F', 'concept', 'What do all the weights in a portfolio add up to?', '100%', ['50%', 'It depends on the market', 'The number of holdings'], 'Weights are shares of the total, so they sum to 100%.'),
    q('F', 'concept', 'When is a portfolio called concentrated?', 'A few holdings hold most value', ['It holds many funds', 'It has no cash and no bond funds at all', 'It is checked daily'], 'Concentration means much of the value sits in few places.'),
    c('A', 'A share is worth $4,500 in a $15,000 portfolio. What is its weight?', 'pctOf', [4500, 15000], 'pct1', [45, 3.3, 70], ok => `Divide the holding by the total: 4,500 ÷ 15,000 = ${ok}.`),
    c('A', 'Fund A is 60% and rose 5%; Fund B is 40% and fell 5%. What is the portfolio change?', 'weighted', [[[60, 5], [40, -5]]], 'pct1', [0, 5, 10], ok => `Weight each move: 0.60 × 5 + 0.40 × (−5) = ${ok}.`),
    q('A', 'scenario', 'One share is 70% of your practice portfolio. What does this mean?', 'Its news drives your results', ['Your risk is well spread', 'The other shares dominate', 'Cash has the biggest effect'], 'A 70% weight makes one company’s moves dominant.'),
    c('A', 'A 5% holding falls 40%. Roughly how many points does the portfolio lose?', 'product', [0.05, 40], 'num1', [40, 8, 0.2], ok => `Multiply weight by move: 0.05 × 40 = ${ok} points.`),
    q('N', 'reasoning', 'Why can a small holding fall a lot without ruining a portfolio?', 'Its weight limits its effect', ['Small holdings can’t fall', 'Losses are not counted', 'Cash covers every loss'], 'Effect on the whole is about weight times move.'),
    q('N', 'reasoning', 'Why check weights rather than just the number of holdings?', 'Ten holdings can still be concentrated', ['More holdings always spread risk evenly across them', 'Weights never change', 'Numbers set the fees'], 'If one of ten holds 80% of value, risk is concentrated.')
  ]
},
{
  title: 'Building Blocks: Asset Classes', level: 'Applied', minutes: 5,
  objectives: ['Name the main asset classes.', 'Describe each one’s typical role.', 'Avoid over-simple rules.'],
  intro: 'Portfolios are built from a few broad asset classes. Each tends to play a different role, though none behaves the same way every time. Knowing those roles helps you see why a mix behaves as it does.',
  sections: [
    {h: 'Main asset classes', blocks: [
      {p: 'The three classes regulators’ guides start with are **stocks**, **bonds** and **cash equivalents**. Stocks have historically offered higher long-run growth with bigger swings. Bonds usually swing less and pay interest, but can still lose value, for example when interest rates rise. Cash is the most stable but may not keep up with inflation. Other assets, such as real estate funds or commodities, appear in some portfolios too.'},
      {table: {head: ['Asset class', 'Typical role', 'Main risk'], rows: [['Stocks', 'Long-run growth', 'Large falls'], ['Bonds', 'Income and steadier value', 'Rate rises, defaults'], ['Cash', 'Stability and quick access', 'Losing ground to inflation'], ['Others', 'Variety', 'Varies widely']]}}
    ]},
    {h: 'Roles, not promises', blocks: [
      {p: 'These roles are tendencies. In some years stocks and bonds fall together. In others, cash beats both. That is why investor guides warn there is no single right mix for everyone, and why past patterns are no guarantee. Funds can hold many assets in one purchase, which makes building a mix simpler. In TradeQuest, practice holdings are fictional shares and cash, so you can practise weights and mixes but not every asset class.'},
      chk('Which asset class is usually most stable but may lag inflation?', 'Cash equivalents', ['Stocks', 'Long-term bonds', 'Commodities and other real assets'], ['Stocks swing the most of the three.', 'Long-term bonds can fall when rates rise.', 'Commodities can be very volatile.'], 'Cash holds steady in dollars but can lose buying power to inflation.')
    ]}
  ],
  terms: [['Asset class', 'A broad group of similar investments.'], ['Cash equivalents', 'Very safe, short-term holdings like money market funds.'], ['Default', 'When a borrower fails to pay.']],
  recap: ['Stocks, bonds and cash are the main classes.', 'Each tends to play a different role.', 'Roles are tendencies, not promises.'],
  sources: [SRC.alloc, SRC.guide, SRC.risk],
  quiz: [
    q('F', 'concept', 'Which asset class has historically offered the most long-run growth, with bigger swings?', 'Stocks', ['Cash', 'Short-term savings', 'Money market funds'], 'Higher growth has come with larger falls along the way.'),
    q('F', 'concept', 'What can make bonds lose value?', 'Rising interest rates', ['Falling interest rates', 'Paying interest on time', 'Being held in a fund'], 'When rates rise, existing fixed-rate bonds fall in price.'),
    c('A', 'A portfolio has $7,000 stocks, $2,000 bonds and $1,000 cash. What is the stock weight?', 'pctOf', [7000, 10000], 'pct1', [7, 30, 77.8], ok => `Divide stocks by the total: 7,000 ÷ 10,000 = ${ok}.`),
    q('A', 'scenario', 'In one year, stocks and bonds both fell. What does this show?', 'Roles are tendencies, not promises', ['Bonds can never fall', 'The data must be wrong, since bonds rise when stocks fall', 'Cash always loses'], 'Asset classes can move together in some years.'),
    c('A', 'Cash earns 2% while inflation is 3%. Roughly how much buying power is lost per year?', 'diff', [3, 2], 'num1', [5, 1.5, 0.7], ok => `Subtract the rate earned from inflation: 3 − 2 = about ${ok} point.`),
    q('A', 'scenario', 'A friend says “bonds are always safe.” What is a fair reply?', 'They can fall when rates rise', ['They are right; bonds never fall', 'Bonds pay no interest', 'Bonds are stocks'], 'Rate rises and defaults can cause bond losses.'),
    q('N', 'reasoning', 'Why is there no single right mix for everyone?', 'Goals, horizons and risk differ', ['Regulators ban one mix', 'All mixes perform about the same over long periods', 'Mixes don’t matter'], 'The right mix depends on each person’s situation.'),
    q('N', 'reasoning', 'Why do funds make building a mix simpler?', 'One purchase holds many assets', ['Funds can’t lose value', 'Funds have no costs', 'Funds pick your goals'], 'A single fund can spread money across many holdings.')
  ]
},
{
  title: 'Active and Passive Management', level: 'Applied', minutes: 6,
  objectives: ['Compare active and passive approaches.', 'Explain why costs differ.', 'Weigh the trade-offs.'],
  intro: 'A portfolio can be managed actively, trying to beat the market by choosing what to hold, or passively, aiming to match a market index. Both approaches are common, and each has trade-offs.',
  sections: [
    {h: 'Two approaches', blocks: [
      {p: '**Active management** means choosing specific investments or timing trades to try to do better than a benchmark. **Passive management** means holding an index fund or similar to match the market’s return, less costs. Investor.gov notes that index funds are passively managed and tend to have lower fees than actively managed funds. Active managers may beat the market in some periods, but there is no guarantee, and higher costs make it harder.'},
      {table: {head: ['', 'Active', 'Passive'], rows: [['Aim', 'Beat a benchmark', 'Match a benchmark'], ['Costs', 'Usually higher', 'Usually lower'], ['Trading', 'More frequent', 'Less frequent'], ['Main risk', 'Doing worse than the index', 'Getting the index’s falls too']]}}
    ]},
    {h: 'Choosing between them', blocks: [
      {p: 'Many investors mix the two: a passive core for most of the portfolio, plus a small active part for shares they research themselves. Whatever you choose, compare results with a fair benchmark and include all costs. Learning to pick shares in TradeQuest is valuable practice, but the honest test is whether your picks beat a simple index fund after costs. A passive fund still carries market risk; it falls when the market falls.'},
      chk('What does a passive index fund aim to do?', 'Match its index', ['Beat the market every year', 'Avoid all market falls', 'Pick the best few shares'], ['That is the aim of active management.', 'It falls when its index falls.', 'It holds the index, not a few picks.'], 'Passive funds aim to match the return of the index they track, less costs.')
    ]}
  ],
  terms: [['Active management', 'Choosing investments to try to beat a benchmark.'], ['Passive management', 'Holding an index to match the market.'], ['Core and satellite', 'A passive core with a small active part.']],
  recap: ['Active tries to beat; passive tries to match.', 'Passive usually costs less.', 'Judge any approach against a benchmark after costs.'],
  sources: [SRC.indexFunds, SRC.fundFees],
  quiz: [
    q('F', 'concept', 'What does active management try to do?', 'Beat a benchmark', ['Match an index exactly', 'Avoid all fees', 'Hold only cash'], 'Active managers choose holdings to try to outperform.'),
    q('F', 'concept', 'Compared with active funds, what do index funds tend to have?', 'Lower fees', ['Higher fees', 'No market risk', 'Guaranteed returns'], 'Passive management usually costs less to run.'),
    c('A', 'Your picks returned 7% after costs; the index fund returned 9%. By how much did you trail?', 'diff', [7, 9], 'num1', [2, 16, 0.8], ok => `Subtract the index return: 7 − 9 = ${ok} points.`),
    c('A', 'A core-and-satellite plan puts 80% in an index fund. With $15,000, how much is that?', 'share', [15000, 80], 'usd', [3000, 1200, 18750], ok => `Take 80% of $15,000: 15,000 × 0.80 = ${ok}.`),
    q('A', 'scenario', 'An active fund beat its index last year but trailed it for five years before. What fits?', 'One good year isn’t proof', ['It will win every year now', 'Index funds are broken', 'Fees don’t matter'], 'Short records can mislead about a manager’s skill.'),
    q('A', 'scenario', 'Your index fund fell 15% in a market drop. What does this show?', 'Passive funds carry market risk', ['The fund failed its aim', 'Index funds never fall', 'The fees doubled'], 'Matching the market means sharing its falls.'),
    q('N', 'reasoning', 'Why do higher costs make beating the market harder?', 'Costs come off every return', ['Costs raise returns', 'Costs only apply to index funds', 'Costs are refunded'], 'Fees reduce what investors keep each year.'),
    q('N', 'reasoning', 'Why compare your picks with an index fund?', 'It is a simple, fair alternative', ['Index funds can’t lose', 'Your picks always win', 'Index funds always beat stock pickers in every year'], 'If you can’t beat a simple option, it may be the better choice.')
  ]
},
{
  title: 'Costs and Their Drag', level: 'Applied', minutes: 6,
  objectives: ['Identify portfolio costs.', 'Calculate a yearly fee.', 'See how costs compound.'],
  intro: 'Every portfolio has costs: fund expense ratios, trading costs and sometimes advisory fees. Small yearly costs add up over decades because they reduce the money left to grow.',
  sections: [
    {h: 'Types of costs', blocks: [
      {p: 'A fund’s **expense ratio** is its yearly running cost as a percentage of your investment. Trading can add commissions, spreads and other costs. Some advisers charge a yearly fee based on account size. Investor.gov’s fees bulletin shows that even small differences in fees can make a large difference to the final value over time, because money paid in fees no longer grows.'},
      {table: {head: ['Cost', 'Example', 'Yearly cost on $10,000'], rows: [['Low expense ratio', '0.10%', '$10'], ['Higher expense ratio', '1.00%', '$100'], ['Advisory fee', '1.00%', '$100'], ['Frequent trading', 'Spreads and commissions', 'Varies']]}}
    ]},
    {h: 'The compounding drag', blocks: [
      {p: 'Over many years, a 1% yearly cost does not just take 1% once; it reduces the base that compounds every year. Two portfolios with the same returns before costs can end up far apart. That is why costs are one of the few things investors can control. In TradeQuest, practice trades have no fees, spreads or slippage, so remember that real results would be lower. Always check costs before choosing a fund. The fund’s prospectus and fact sheet list its expense ratio, and comparing two similar funds takes only a minute.'},
      chk('A fund charges 0.50% a year. What is the yearly cost on $8,000?', '$40', ['$400', '$4', '$50'], ['That uses 5%, not 0.5%.', 'That uses 0.05%, not 0.5%.', 'That is 0.5% of $10,000.'], 'Multiply the balance by the rate: 8,000 × 0.005 = $40.')
    ]}
  ],
  terms: [['Expense ratio', 'A fund’s yearly running cost as a percentage of assets.'], ['Advisory fee', 'A charge for investment advice, often a yearly percentage.'], ['Cost drag', 'The way costs reduce growth over time.']],
  recap: ['Costs come from funds, trading and advice.', 'Small yearly costs compound over time.', 'Costs are one thing you can control.'],
  sources: [SRC.fundFees, SRC.indexFunds],
  quiz: [
    q('F', 'concept', 'A fund lists a 0.20% expense ratio. What does that figure describe?', 'Its yearly running cost', ['A one-time entry fee charged when you buy', 'The fund’s share price', 'A tax on gains'], 'It is charged each year as a share of assets.'),
    q('F', 'concept', 'Why do small fee differences matter over decades?', 'Fees reduce the base that compounds', ['Fees are refunded when you sell the fund later', 'Fees only apply once', 'Fees raise returns'], 'Money paid in fees is no longer invested, so it can’t grow.'),
    c('A', 'A fund charges 1.20% a year. What is the yearly cost on $25,000?', 'feeCost', [25000, 1.2], 'usd', [3000, 30, 250], ok => `Multiply the balance by the rate: 25,000 × 0.012 = ${ok}.`),
    c('A', '$10,000 grows 6% a year for 20 years. What is the final value?', 'fv', [10000, 0.06, 20], 'usd', [22000, 30000, 12000], ok => `Grow $10,000 at 6% for 20 years: 10,000 × 1.06²⁰ = ${ok}.`),
    c('A', 'The same $10,000 grows 5% a year for 20 years after a 1% fee. What is the final value?', 'fv', [10000, 0.05, 20], 'usd', [20000, 32071, 10500], ok => `Grow $10,000 at 5% for 20 years: 10,000 × 1.05²⁰ = ${ok}.`),
    q('A', 'scenario', 'Two funds track the same index; one costs 0.05%, the other 0.75%. What fits?', 'The cheaper one likely keeps more', ['The dearer one must be better', 'Costs don’t matter for index funds', 'Both cost the same'], 'Same holdings, lower cost usually means a higher net return.'),
    q('N', 'reasoning', 'Why are costs “one of the few things you control”?', 'You choose what you pay for', ['Markets set your fees', 'Returns are guaranteed', 'Costs never change'], 'You can’t control returns, but you can choose lower-cost options.'),
    q('N', 'reasoning', 'Why would real results trail TradeQuest practice?', 'Real trades have costs', ['Real prices are lower', 'Practice adds fees', 'Real markets are closed'], 'Practice fills skip spreads, fees and slippage.')
  ]
},
{
  title: 'Cash in a Portfolio', level: 'Applied', minutes: 5,
  objectives: ['Explain why portfolios hold cash.', 'Weigh cash drag.', 'Set a cash level with a reason.'],
  intro: 'Cash is part of most portfolios. It provides stability and money ready to use, but too much for too long can hold back growth. This lesson looks at how much cash to hold and why.',
  sections: [
    {h: 'Why hold cash', blocks: [
      {p: 'Cash in a portfolio can cover planned withdrawals, provide a buffer during market falls and give flexibility to buy later. It doesn’t fall in dollar value like shares can. But cash usually earns less than stocks over long periods, and inflation slowly reduces its buying power. The gap between what cash earns and what the rest of the portfolio earns is sometimes called **cash drag**.'},
      {table: {head: ['Reason', 'Example'], rows: [['Planned spending', 'Tuition due in 6 months'], ['Buffer', 'Avoid selling shares during a fall'], ['Flexibility', 'Money ready for a planned purchase'], ['Comfort', 'Easier to stay invested with the rest']]}}
    ]},
    {h: 'Choosing a level', blocks: [
      {p: 'Your cash level should come from your plan, not from a guess about where markets are heading. Holding lots of cash to “wait for a crash” is market timing, which is hard to do well. Remember that your emergency fund sits outside the portfolio entirely. TradeQuest shows your practice cash as part of the allocation chart, so you can see how much of your account is invested and how much is idle.'},
      chk('Why might a portfolio hold some cash for tuition due in 6 months?', 'So the money is ready and stable', ['To earn the highest return possible', 'To time a coming crash', 'Because cash always beats stocks'], ['Cash usually earns less than stocks.', 'The reason here is a planned need, not timing.', 'Over long periods, it usually does not.'], 'Money needed soon is kept stable rather than exposed to market falls.')
    ]}
  ],
  terms: [['Cash drag', 'The return given up by holding cash instead of investing it.'], ['Buffer', 'Money that helps you avoid forced sales.'], ['Market timing', 'Trying to move in and out based on predictions.']],
  recap: ['Cash gives stability and flexibility.', 'Too much cash can drag on growth.', 'Set cash from your plan, not a prediction.'],
  sources: [SRC.alloc, SRC.guide],
  quiz: [
    q('F', 'concept', 'What is cash drag?', 'Return given up by holding cash', ['A fee for holding cash', 'A tax on cash', 'Losing cash in a crash'], 'Idle cash usually earns less than invested money.'),
    q('F', 'concept', 'What should set your cash level?', 'Your plan’s needs', ['A guess about a crash', 'Yesterday’s news', 'A friend’s cash level'], 'Cash should serve planned needs and comfort, not predictions.'),
    c('A', 'A $20,000 portfolio holds $3,000 in cash. What is the cash weight?', 'pctOf', [3000, 20000], 'pct1', [30, 6.7, 85], ok => `Divide cash by the total: 3,000 ÷ 20,000 = ${ok}.`),
    c('A', 'Cash earns 2% and the invested part earns 7%. What is the yearly gap?', 'diff', [7, 2], 'num1', [9, 3.5, 0.3], ok => `Subtract the cash rate from the invested rate: 7 − 2 = ${ok} points.`),
    q('A', 'scenario', 'An investor holds 60% cash for years, waiting for a crash that hasn’t come. What fits?', 'Market timing with cash drag', ['A careful long-term plan that protects growth', 'A diversified mix', 'A low-cost index strategy'], 'Waiting on predictions in cash gives up years of growth.'),
    c('A', 'You hold $4,000 in cash at 2% a year. How much interest is that?', 'interest', [4000, 2], 'usd', [800, 20, 200], ok => `Multiply the balance by the rate: 4,000 × 0.02 = ${ok}.`),
    q('N', 'reasoning', 'Why can a cash buffer help you stay invested?', 'You avoid forced sales in falls', ['Cash rises in value whenever stocks fall', 'Cash removes all risk', 'Cash is never needed'], 'Having cash on hand means you don’t have to sell shares at a low.'),
    q('N', 'reasoning', 'Why is the emergency fund kept outside the portfolio?', 'It must be ready for any surprise', ['It earns more there', 'Portfolios can’t hold cash', 'Funds forbid it'], 'Emergency money shouldn’t depend on market prices.')
  ]
},
{
  title: 'Monitoring Without Overreacting', level: 'Applied', minutes: 5,
  objectives: ['Set a review schedule.', 'Separate noise from real change.', 'Know what to check.'],
  intro: 'A portfolio needs regular check-ups, but checking too often can lead to anxious, costly changes. A calm schedule and a short checklist help. This lesson shows what to check and what to ignore.',
  sections: [
    {h: 'What to check', blocks: [
      {p: 'At each review, check four things: has the mix drifted far from your plan? Have your goals or horizon changed? Has anything fundamental changed for a holding, such as a business in serious trouble? Are costs still reasonable? Daily price moves are usually not on this list. Investor guides suggest reviewing at set times, such as once or twice a year, or after a big life change.'},
      {table: {head: ['Check', 'Example of real change'], rows: [['Mix', 'Stocks drifted from 60% to 72%'], ['Goals', 'You plan to buy a home sooner'], ['Holdings', 'A company cut its outlook sharply'], ['Costs', 'A fund raised its fees']]}}
    ]},
    {h: 'Noise versus signal', blocks: [
      {p: 'Most daily moves are noise: they don’t change your plan. Watching every tick can make normal falls feel like emergencies and push you into trades you later regret. Each unnecessary trade can also add costs. Decide your review dates in advance and write down what would trigger an earlier review. In TradeQuest, you can watch prices for practice, but try a weekly review habit for your practice portfolio.'},
      chk('Which is the best reason for an unscheduled portfolio review?', 'Your goal date moved much sooner', ['A holding fell 1% this morning', 'A friend sold a share', 'Prices moved sharply on a busy news day'], ['A 1% move is normal daily noise.', 'Others’ trades don’t change your plan.', 'Normal moves aren’t a reason to change.'], 'A change in your own goals or horizon is a real reason to review.')
    ]}
  ],
  terms: [['Review schedule', 'Set times to check your portfolio.'], ['Noise', 'Short-term moves that don’t change your plan.'], ['Trigger', 'An event that prompts an earlier review.']],
  recap: ['Review at set times with a checklist.', 'Most daily moves are noise.', 'Life changes are real triggers.'],
  sources: [SRC.guide, SRC.alloc],
  quiz: [
    q('F', 'concept', 'How often do investor guides suggest reviewing a portfolio?', 'At set times, like yearly', ['Every hour', 'Only after crashes', 'Never once it is built'], 'Regular, scheduled reviews keep the plan on track.'),
    q('F', 'concept', 'In portfolio terms, what is noise?', 'Moves that don’t change your plan', ['Bad news about a firm', 'A change in your goals or time horizon', 'A fee increase'], 'Short-term wiggles that leave your plan intact are noise.'),
    c('A', 'Your stocks drifted from a 60% target to 72%. How many points over target is that?', 'diff', [72, 60], 'num1', [132, 1.2, 20], ok => `Subtract the target from the actual: 72 − 60 = ${ok} points.`),
    q('A', 'scenario', 'You check prices hourly and keep making small trades. What is the risk?', 'Extra costs and regret', ['Better long-run returns', 'Lower fees', 'A safer mix'], 'Frequent trades on noise add costs and anxiety.'),
    q('A', 'scenario', 'A holding’s company cut its outlook sharply. What fits?', 'Review that holding', ['Ignore all company news', 'Sell everything', 'Double the holding'], 'A real change in a business is worth reviewing.'),
    c('A', 'You made 24 trades this year and 18 were reactions to daily moves. What share is that?', 'pctOf', [18, 24], 'pct1', [1.3, 25, 18], ok => `Divide reactive trades by all trades: 18 ÷ 24 = ${ok}.`),
    q('N', 'reasoning', 'Why set review dates in advance?', 'It stops moods driving changes', ['It fixes prices', 'It removes risk', 'It is required by law'], 'A schedule keeps decisions calm and consistent.'),
    q('N', 'reasoning', 'Why can watching every tick hurt results?', 'Normal falls feel like emergencies', ['Ticks lower prices', 'Watching adds fees', 'Ticks are fake'], 'Constant watching invites reactive trading.')
  ]
},
{
  title: 'A Written Investment Plan', level: 'Applied', minutes: 6,
  objectives: ['Describe an investment policy statement.', 'List what it includes.', 'Use it to guide decisions.'],
  intro: 'Professional managers often work from an investment policy statement: a short written plan. You can write a simple version for yourself, and it will steady your decisions when markets get loud.',
  sections: [
    {h: 'What goes in it', blocks: [
      {p: 'A personal **investment plan** (sometimes called an investment policy statement) answers a few questions in writing: What is the goal? What is the horizon? How much risk can I take? What target mix will I hold? How often will I review and rebalance? What will I avoid? Keeping it to one page makes it easier to follow. When you feel the urge to change something, check the plan first.'},
      {table: {head: ['Section', 'Example'], rows: [['Goal', 'Retirement savings'], ['Horizon', '30 years'], ['Target mix', '80% stock funds, 15% bond funds, 5% cash'], ['Review', 'Each January'], ['Rebalance rule', 'If any part drifts 5 points from target'], ['Avoid', 'Borrowing to invest; single shares over 5%']]}}
    ]},
    {h: 'Using the plan', blocks: [
      {p: 'A plan is most useful in hard moments: after a big fall, a hot tip or a scary headline. It turns “what should I do?” into “what did I decide when I was calm?” Plans can change, but change them on review dates and for real reasons, such as a new goal, not in the middle of a market panic. In TradeQuest, write a one-page plan in your journal for your practice portfolio and test whether you follow it.'},
      chk('A plan says “rebalance if any part drifts 5 points.” Stocks are 8 points over. What does the plan say to do?', 'Rebalance back to target', ['Wait until stocks drift 20 points', 'Buy more stocks', 'Change the plan to 10 points'], ['The plan’s trigger has already been passed.', 'That would increase the drift.', 'Changing rules mid-drift defeats the plan.'], 'An 8-point drift passes the 5-point trigger, so the plan says rebalance.')
    ]}
  ],
  terms: [['Investment policy statement', 'A written plan for managing a portfolio.'], ['Target mix', 'The planned weights for each asset type.'], ['Rebalance rule', 'A condition for restoring the target mix.']],
  recap: ['Write goal, horizon, risk, mix and rules.', 'Use the plan in hard moments.', 'Change it only on reviews, for real reasons.'],
  sources: [SRC.guide, SRC.alloc],
  quiz: [
    q('F', 'concept', 'What is an investment policy statement?', 'A written plan for a portfolio', ['A tax form', 'A broker’s monthly statement of your trades', 'A fund’s yearly report'], 'It sets out goals, risk, mix and rules in writing.'),
    q('F', 'concept', 'When is a written plan most useful?', 'In stressful moments', ['Only when buying a home', 'Never after it is written', 'Only in rising markets'], 'It reminds you what you decided when calm.'),
    c('A', 'Your plan says 15% bond funds. With $40,000, how much is the bond target?', 'share', [40000, 15], 'usd', [600, 2667, 34000], ok => `Take 15% of $40,000: 40,000 × 0.15 = ${ok}.`),
    q('A', 'scenario', 'A hot tip tempts you to put 30% in one share; your plan caps single shares at 5%. What fits?', 'Follow the plan’s cap', ['Ignore the plan this once', 'Rewrite the plan tonight', 'Borrow to buy more'], 'Plans exist to guard against hot-tip moments.'),
    c('A', 'Your target is 80% stocks and they are now 86%. How many points over target?', 'diff', [86, 80], 'num1', [166, 1.1, 7.5], ok => `Subtract the target from the actual: 86 − 80 = ${ok} points.`),
    q('A', 'scenario', 'You plan to retire 10 years sooner than before. What fits?', 'Update the plan at review', ['Change nothing ever', 'Sell all holdings today', 'Ignore your horizon'], 'A real change in goals is a good reason to revise the plan.'),
    q('N', 'reasoning', 'What is the main benefit of a one-page investment plan?', 'It is easier to follow', ['Longer plans are illegal', 'Short plans earn more', 'Brokers require it'], 'A plan you can read quickly is more likely to be used.'),
    q('N', 'reasoning', 'Why not change the plan during a market panic?', 'Fear leads to poor decisions', ['Plans lock during panics', 'Panics never end', 'Prices stop moving'], 'Changes made in fear often undo good long-term choices.')
  ]
},
{
  title: 'Reading Your TradeQuest Portfolio', level: 'Applied', minutes: 5,
  objectives: ['Read the Portfolio page charts.', 'Calculate weights and gains from it.', 'Turn readings into a review.'],
  intro: 'TradeQuest’s free Portfolio page brings this unit together. It shows your practice holdings, their value, your cash, an asset-allocation chart and a sector-exposure chart.',
  sections: [
    {h: 'What you see', blocks: [
      {p: 'The **asset allocation** chart shows each holding and your cash as shares of the total. The **sector exposure** chart groups holdings by industry, which reveals whether several shares are really one bet on a single sector. Each holding shows its value and gain or loss. A tip appears when your holdings are concentrated. Everything is fictional and simulated, so it is safe to experiment.'},
      {table: {head: ['Item', 'Example', 'What to ask'], rows: [['Largest holding', '45% in one share', 'Is that concentration intended?'], ['Sectors held', '2', 'Are my shares really one bet?'], ['Cash', '20%', 'Does this match my plan?'], ['Gain or loss', '−6% on one share', 'Did anything real change?']]}}
    ]},
    {h: 'A quick review routine', blocks: [
      {p: 'Once a week, open the Portfolio page and write down three numbers: your largest weight, your cash weight and the number of sectors you hold. Compare them with your written practice plan. If something is far from the plan, decide whether to adjust and note why. Over a few weeks, you will see how prices change your weights even when you make no trades. That drift is the topic of the rebalancing unit later in this block.'},
      chk('Your three shares are all in one sector. What does the sector chart warn you about?', 'They may move together', ['They have no risk at all', 'They are well spread out', 'They can’t fall together'], ['Every share carries risk.', 'One sector is not spread out.', 'Same-sector shares often fall together.'], 'Shares in the same sector tend to react to the same news.')
    ]}
  ],
  terms: [['Asset allocation chart', 'A chart of each holding’s share of the total.'], ['Sector exposure', 'How much of the portfolio sits in each industry.'], ['Drift', 'Weights changing as prices move.']],
  recap: ['The Portfolio page shows weights and sectors.', 'Write down key numbers weekly.', 'Compare them with your plan.'],
  sources: [SRC.alloc, SRC.guide],
  quiz: [
    q('F', 'concept', 'What does the sector exposure chart group holdings by?', 'Industry', ['Purchase date', 'Share price', 'Ticker letter'], 'It shows how much sits in each industry.'),
    q('F', 'concept', 'Why can prices change your weights without trades?', 'Holdings grow at different rates', ['TradeQuest resets them to your plan every week', 'Cash grows fastest', 'Weights are fixed'], 'Different returns shift each holding’s share of the total.'),
    c('A', 'Your practice account is $50,000 and your largest share is $22,500. What is its weight?', 'pctOf', [22500, 50000], 'pct1', [2.2, 55, 22.5], ok => `Divide the holding by the total: 22,500 ÷ 50,000 = ${ok}.`),
    c('A', 'You bought a share for $3,000; it is now worth $2,820. What is the change?', 'pctChange', [3000, 2820], 'pct1', [-18, 6.4, -0.6], ok => `Change divided by the cost: (2,820 − 3,000) ÷ 3,000 = ${ok}.`),
    q('A', 'scenario', 'Your cash is 50% but your practice plan says 10%. What fits?', 'Decide whether to invest more', ['Ignore the plan', 'Sell all shares', 'Raise cash further to match recent news'], 'A big gap from plan calls for a decision and a note.'),
    c('A', 'A share was 40% of your account; you made no trades and it is now 48%. By how many points did it drift?', 'diff', [48, 40], 'num1', [88, 1.2, 20], ok => `Subtract the old weight from the new: 48 − 40 = ${ok} points.`),
    q('N', 'reasoning', 'Why write down your weights each week?', 'To see drift over time', ['To change prices', 'To earn fees', 'It is required'], 'Records show how weights change without trades.'),
    q('N', 'reasoning', 'Why can three shares be “one bet”?', 'They may share one sector', ['Three is too many', 'They cost the same', 'They have one ticker'], 'Same-sector shares often react to the same news.')
  ]
}
];

const exam = [
  x(1, 'F', 'concept', 'What is a portfolio?', 'All your investments together', ['One share', 'A broker’s app', 'A savings goal'], 'A portfolio is your investments viewed as one collection.'),
  xc(1, 'A', 'A fund is worth $3,600 in a $12,000 portfolio. What share is that?', 'pctOf', [3600, 12000], 'pct1', [3.6, 70, 33.3], ok => `Divide the holding by the total: 3,600 ÷ 12,000 = ${ok}.`),
  x(2, 'F', 'concept', 'Which describes risk tolerance?', 'Your comfort with falls', ['The loss you can afford', 'A fund’s fee', 'A share’s price'], 'Tolerance is about feelings; capacity is about finances.'),
  x(2, 'A', 'scenario', 'You need money in 18 months for a deposit. What mix fits best?', 'Mostly lower-risk holdings', ['Mostly growth shares', 'One hot share', 'Last year’s winners'], 'A short horizon leaves little time to recover from falls.'),
  xc(3, 'A', 'Fund A is 70% and rose 10%; Fund B is 30% and fell 10%. What is the portfolio change?', 'weighted', [[[70, 10], [30, -10]]], 'pct1', [0, 10, 7], ok => `Weight each move: 0.70 × 10 + 0.30 × (−10) = ${ok}.`),
  x(3, 'N', 'reasoning', 'Why can ten holdings still be concentrated?', 'One may hold most of the value', ['Any portfolio of ten holdings counts as concentrated', 'Holdings can’t differ', 'Weights never change'], 'Weights, not counts, show where risk sits.'),
  x(4, 'F', 'concept', 'Which asset class usually swings least but may lag inflation?', 'Cash equivalents', ['Stocks', 'Commodities', 'Growth shares'], 'Cash holds steady in dollars but can lose buying power.'),
  x(4, 'A', 'scenario', 'A friend says bonds can never lose value. What is true?', 'Rate rises can cut bond prices', ['They are right; only shares can lose value', 'Bonds pay no interest', 'Bonds are cash'], 'Rising rates and defaults can cause bond losses.'),
  x(5, 'F', 'concept', 'What does passive management aim for?', 'Matching an index', ['Beating every index', 'Avoiding all falls', 'Picking few shares'], 'Passive funds track an index, less costs.'),
  xc(5, 'A', 'Your picks returned 11%; the index returned 8%. By how much did you beat it?', 'diff', [11, 8], 'num1', [19, 1.4, -3], ok => `Subtract the index return: 11 − 8 = ${ok} points.`),
  xc(6, 'A', 'A fund charges 0.75% a year. What is the yearly cost on $16,000?', 'feeCost', [16000, 0.75], 'usd', [1200, 12, 213], ok => `Multiply the balance by the rate: 16,000 × 0.0075 = ${ok}.`),
  x(6, 'N', 'reasoning', 'Why does a 1% yearly fee cost more than 1% over 20 years?', 'It shrinks the base that compounds', ['It doubles each year', 'It is charged twice each year after year ten', 'It is a tax'], 'Fees remove money that would otherwise keep growing.'),
  x(7, 'A', 'scenario', 'Someone holds 70% cash for years, waiting for a crash. What is the cost?', 'Cash drag on growth', ['No cost at all', 'Higher fees', 'More diversification'], 'Idle cash usually earns less than invested money.'),
  xc(7, 'A', 'A $30,000 portfolio holds $4,500 in cash. What is the cash weight?', 'pctOf', [4500, 30000], 'pct1', [45, 6.7, 85], ok => `Divide cash by the total: 4,500 ÷ 30,000 = ${ok}.`),
  x(8, 'F', 'concept', 'Which is a real reason for an early review?', 'Your goals changed', ['A 1% daily dip', 'A friend’s trade', 'A busy news day'], 'Changes in your own plan justify a review.'),
  x(8, 'N', 'reasoning', 'Why do frequent reactive trades often hurt?', 'They add costs and regret', ['They always earn more', 'They cut risk to zero', 'They are free'], 'Trading on noise rarely improves long-run results.'),
  x(9, 'F', 'concept', 'What does a written investment plan include?', 'Goals, mix and rules', ['Only share tips', 'A daily price target', 'A broker’s fees'], 'It records goals, horizon, risk, target mix and rules.'),
  x(9, 'A', 'scenario', 'In a market panic you want to rewrite your plan. What fits?', 'Wait for the review date', ['Rewrite it now', 'Delete it', 'Double your risk'], 'Change plans calmly on review dates, for real reasons.'),
  x(10, 'F', 'concept', 'What does TradeQuest’s asset allocation chart show?', 'Each holding’s share', ['Future prices', 'Your tax bill', 'Other users’ trades'], 'It shows holdings and cash as shares of the total.'),
  xc(10, 'A', 'A share was 25% of your account and is now 31% with no trades. By how many points did it drift?', 'diff', [31, 25], 'num1', [56, 1.2, 24], ok => `Subtract the old weight from the new: 31 − 25 = ${ok} points.`)
];

module.exports = {unit: 50, tier: 'compact', status: 'complete', title: 'Introduction to Portfolio Management', lessons, exam, sources: SRC};
