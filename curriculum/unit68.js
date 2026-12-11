/* Unit 68: Backtesting and Strategy Evaluation (compact tier, plain-language standard). Trading block (61–69).
   Facts checked 2026-12-11 against sources already verified for earlier units:
   - Order types, and fills away from the stop or limit in fast markets (Investor.gov, Types of Orders; FINRA,
     Order Up).
   - Past performance does not guarantee future results; higher potential return comes with higher risk
     (Investor.gov, Risk and return; Investor.gov, Beginners' Guide to Asset Allocation).
   Backtesting terms (survivorship bias, look-ahead bias, overfitting, out-of-sample testing, profit factor,
   maximum drawdown) are standard analysis vocabulary taught as definitions and arithmetic; no strategy returns or
   success rates are quoted. All data, prices and results are fictional. */
const {pick} = require('./sources');
const {q, x, c, xc, chk} = require('./compact');
const SRC = pick('orders', 'finraOrders', 'risk', 'guide');

const lessons = [
{
  title: 'What Backtesting Is', level: 'Foundational', minutes: 5,
  objectives: ['Define backtesting.', 'Explain what a backtest can and cannot show.', 'Describe the steps of a simple backtest.'],
  intro: 'Before risking money on a set of trading rules, many traders check how those rules would have done on past prices. This is called backtesting. It is useful, but it is easy to fool yourself, and this unit shows how.',
  sections: [
    {h: 'Testing rules on the past', blocks: [
      {p: 'A **backtest** applies fixed trading rules to historical prices to see what would have happened. You choose the rules, the shares and the period, then step through the data day by day, recording each entry and exit exactly as the rules say. At the end you have a list of **hypothetical trades** and a set of results: total return, win rate, average result, the worst fall and so on. Backtests can be done by hand, with a spreadsheet, or with software. They are faster and cheaper than testing with real money, and they can cover many years and many market conditions in an afternoon.'},
      {table: {head: ['Step', 'Example'], rows: [['Rules', 'Buy on a close above the 50-day average; sell on a close below'], ['Market', '20 large US shares'], ['Period', '10 years of daily prices'], ['Costs', '$5 a trade plus slippage'], ['Output', 'Trades, return, win rate, worst fall']]}}
    ]},
    {h: 'What it can and cannot show', blocks: [
      {p: 'A backtest can show whether a rule had any edge in the past, how often it traded, how big its losing runs were and how it behaved in different markets. It cannot show what will happen next. Past performance does not guarantee future results, and markets change: a rule that worked in a long rising market may fail in a sideways one. Backtests also leave out things that matter in real trading, such as your emotions during a losing run, and they are easy to bias by accident, as the next lessons explain. The right use of a backtest is to reject bad ideas cheaply, not to prove good ones.'},
      chk('A backtest over 10 years produced 140 trades. On average, how many trades a year is that?', '14 trades', ['140 trades', '1.4 trades', '150 trades'], ['That is the total, not the yearly average.', 'That divides by 100, not 10.', 'That adds the years to the trades.'], 'Divide trades by years: 140 ÷ 10 = 14 trades a year on average.')
    ]}
  ],
  terms: [['Backtest', 'Applying fixed rules to past prices to see what would have happened.'], ['Hypothetical trade', 'A trade a backtest records but nobody placed.'], ['Edge', 'A tendency for rules to do better than chance after costs.']],
  recap: ['A backtest applies fixed rules to past data.', 'It can reject ideas cheaply.', 'Past results don’t guarantee future ones.'],
  sources: [SRC.risk, SRC.guide],
  quiz: [
    q('F', 'concept', 'What does a backtest do?', 'Applies fixed rules to past prices', ['Predicts next month’s prices exactly', 'Places real trades on a past date', 'Checks a broker’s trading licence'], 'A backtest shows what rules would have done on historical data.'),
    q('F', 'concept', 'What is the best use of a backtest?', 'Rejecting weak ideas cheaply', ['Proving a strategy will keep working', 'Guaranteeing profits for next year', 'Replacing the need for a trading plan'], 'Backtests can rule ideas out, but they can’t prove future success.'),
    c('A', 'A backtest over 8 years produced 96 trades. How many trades a year on average?', 'ratio', [96, 8], 'int', [768, 88, 104], ok => `Divide trades by years: 96 ÷ 8 = ${ok} trades a year.`),
    c('A', 'In a backtest of 120 trades, 54 were winners. What is the win rate?', 'pctOf', [54, 120], 'pct1', [54, 55, 222.2], ok => `Divide winners by all trades: 54 ÷ 120 = ${ok}.`),
    q('A', 'scenario', 'A rule did well in a 10-year rising market. A friend says it must work forever. What fits?', 'It may fail if markets behave differently', ['Agree, since ten years is a very long time to test', 'Agree, since backtests can’t be wrong', 'Agree, but only for the same shares'], 'Rules that suit one kind of market can fail when conditions change.'),
    q('A', 'scenario', 'A backtest shows a rule with no edge at all. What is the most useful response?', 'Drop the idea before risking money on it', ['Trade it anyway, since tests can be wrong', 'Trade it at double size to make it pay', 'Keep testing until a good result shows up'], 'Cheaply rejecting weak ideas is exactly what backtests are for.'),
    q('N', 'reasoning', 'Why can’t a backtest show how you will feel during a losing run?', 'It records trades, not the stress of living them', ['Backtests skip every losing trade in the period', 'Feelings are illegal to record', 'Losing runs never appear in tests'], 'A drawdown on a chart feels very different from one in your account.'),
    q('N', 'reasoning', 'Why is “past performance does not guarantee future results” relevant to backtests?', 'Backtests are made entirely of past performance', ['Backtests use only future prices, not past ones', 'The phrase applies only to funds', 'Backtests are guaranteed by law'], 'Every backtest result describes the past, which may not repeat.')
  ]
},
{
  title: 'Rules a Computer Could Follow', level: 'Foundational', minutes: 5,
  objectives: ['Write rules with no judgement calls.', 'Spot vague rules that can’t be tested.', 'Define entries, exits and sizes exactly.'],
  intro: 'A backtest only works if the rules are so exact that a computer could follow them. Any judgement call lets you, perhaps without noticing, pick the answer that makes the past look good.',
  sections: [
    {h: 'Mechanical rules', blocks: [
      {p: 'A **mechanical rule** gives the same answer whoever applies it. “Buy when the trend looks strong” is not mechanical; “buy at the next open after the close rises above the 50-day average” is. A testable strategy needs mechanical rules for every decision: which shares are eligible, the exact entry signal, the price you assume you get, the stop, the target or exit signal, the size and what happens if two signals appear on the same day. If you have to decide anything by looking at the chart, the test is no longer measuring the rules; it is measuring your judgement, with the benefit of knowing what happened next.'},
      {table: {head: ['Vague', 'Mechanical'], rows: [['Buy strong shares', 'Buy if 3-month return is in the top 20%'], ['Sell when it weakens', 'Sell on a close below the 50-day average'], ['Use a sensible stop', 'Stop 2 × average daily range below entry'], ['Size carefully', 'Risk 1% of the account']]}}
    ]},
    {h: 'Fill assumptions', blocks: [
      {p: 'A backtest must also say what price each trade gets. A common mistake is to assume you buy at the same close that produced the signal. In reality you only know the close once the day has ended, so the earliest realistic fill is usually the next day’s open, which may be higher or lower. Stops are another trap: if a share gaps below your stop overnight, a stop order becomes a market order and fills at the open, not at the stop price. A careful test assumes the worse of the stop and the open. These small choices can turn a rule that seems to work into one that doesn’t.'},
      chk('A signal appears at Monday’s $50.00 close. Tuesday opens at $50.60. A careful test buys at what price?', '$50.60', ['$50.00', '$49.40', '$100.60'], ['The close is only known after it happens.', 'That subtracts the gap instead of adding it.', 'That adds the two prices.'], 'The earliest realistic fill after a close signal is the next open: $50.60.')
    ]}
  ],
  terms: [['Mechanical rule', 'A rule that gives the same answer whoever applies it.'], ['Fill assumption', 'The price a test assumes each trade gets.'], ['Gap', 'A jump between one close and the next open.']],
  recap: ['Every decision needs an exact rule.', 'Judgement calls bias tests with hindsight.', 'Assume realistic fills, such as the next open.'],
  sources: [SRC.orders, SRC.finraOrders],
  quiz: [
    q('F', 'concept', 'What makes a rule mechanical?', 'It gives the same answer whoever applies it', ['It was written by a computer program, not a person', 'It is followed only on certain days', 'It changes based on how you feel'], 'Mechanical rules leave no room for judgement or hindsight.'),
    q('F', 'concept', 'Which rule could a computer follow?', 'Sell on a close below the 50-day average', ['Sell when the share starts to look weak on the chart', 'Sell if the news seems worse than usual', 'Sell whenever the chart feels toppy'], 'It names an exact, checkable condition with no judgement.'),
    c('A', 'A share closes at $40 on a signal and opens next day at $39.40. How far below the close is the fill?', 'diff', [40, 39.4], 'usd2', [79.4, 39.4, 40], ok => `Subtract the open from the close: 40 − 39.40 = ${ok}.`),
    c('A', 'A stop is at $27.00. The share gaps to open at $25.80. How much worse than the stop is the fill?', 'diff', [27, 25.8], 'usd2', [52.8, 25.8, 27], ok => `Subtract the open from the stop: 27.00 − 25.80 = ${ok} a share.`),
    q('A', 'scenario', 'Testing by hand, you skip a signal because “the chart looked wrong”. What is the problem?', 'Hindsight is now shaping the test', ['None; skipping bad signals is just sensible', 'None; hand tests are always more accurate', 'It makes the test run a little more slowly'], 'Judgement in a backtest uses knowledge you wouldn’t have had at the time.'),
    q('A', 'scenario', 'Two signals appear the same day but you can only afford one. What should the rules do?', 'Say in advance which one to take', ['Let you pick the one that did better', 'Skip both, then take the next one', 'Count both trades at half size later'], 'Choosing after the fact lets hindsight pick the winner.'),
    q('N', 'reasoning', 'Why is buying at the signal day’s close often unrealistic in a test?', 'The close is only known once the day ends', ['Exchanges don’t publish closing prices', 'Closing prices are always the highest', 'Brokers refuse any orders placed near the close'], 'A realistic test fills after the signal is known, usually at the next open.'),
    q('N', 'reasoning', 'Why should a test assume the worse of the stop and the open after a gap?', 'Stops become market orders and can fill lower', ['Stop orders always fill at the exact stop price set', 'Gaps only ever happen in an upward direction', 'Opens are always higher than the stop price'], 'A stop doesn’t guarantee its price, so the test should allow for gaps.')
  ]
},
{
  title: 'Data and Its Pitfalls', level: 'Applied', minutes: 5,
  objectives: ['Explain survivorship bias.', 'Explain look-ahead bias.', 'Check data for quality problems.'],
  intro: 'A backtest is only as good as the data behind it. Two common biases, survivorship and look-ahead, can make almost any rule look better than it really is, so it helps to know how they creep in.',
  sections: [
    {h: 'Survivorship bias', blocks: [
      {p: '**Survivorship bias** happens when a test uses only the shares that still exist today. Over ten years, some companies are taken over, some shrink and drop out of an index, and some go bankrupt. If your list of shares is today’s index members, you have quietly removed many of the losers, and any rule that buys shares will look better than it would have in real time. Avoiding this needs data that includes shares that later disappeared, known as **point-in-time** lists. The same problem affects funds: studies of fund performance that ignore closed funds look better than the real experience of investors.'},
      {table: {head: ['Bias', 'What goes wrong', 'Effect'], rows: [['Survivorship', 'Failed shares left out', 'Results look too good'], ['Look-ahead', 'Uses data not yet known', 'Results look too good'], ['Bad data', 'Errors or missing prices', 'Random false trades'], ['Unadjusted splits', 'Fake price drops', 'False signals']]}}
    ]},
    {h: 'Look-ahead bias and data quality', blocks: [
      {p: '**Look-ahead bias** happens when a test uses information that was not available at the time of the trade. Examples: buying on a company’s yearly profit figure on the last day of the year, when the report was published weeks later; or using a closing price to decide a trade placed earlier that day. Data quality matters too. A **stock split**, such as 2-for-1, halves the price per share without changing what the company is worth; unadjusted data shows a fake 50% fall that can trigger false signals. Missing days and obvious errors should be checked. If a result looks too good, assume a data problem first.'},
      chk('Before a 2-for-1 split, a share traded at $120. What should the adjusted price be?', '$60', ['$120', '$240', '$118'], ['That ignores the split.', 'That doubles instead of halving.', 'That just subtracts 2.'], 'A 2-for-1 split doubles the shares and halves the price: 120 ÷ 2 = $60.')
    ]}
  ],
  terms: [['Survivorship bias', 'Leaving out shares or funds that later disappeared.'], ['Look-ahead bias', 'Using information not available at the time of the trade.'], ['Point-in-time data', 'Data showing only what was known on each date.']],
  recap: ['Include shares that later disappeared.', 'Use only information known at the time.', 'Adjust for splits and check for errors.'],
  sources: [SRC.risk, SRC.guide],
  quiz: [
    q('F', 'concept', 'What is survivorship bias in a backtest?', 'Testing only shares that still exist today', ['Testing only the shares that later went bankrupt', 'Testing over too short a time period', 'Testing with the wrong order types'], 'Leaving out failed shares quietly removes many losers from the test.'),
    q('F', 'concept', 'What is look-ahead bias?', 'Using information not yet known at the time', ['Looking at charts for too long before trading', 'Testing on dates that haven’t happened yet', 'Using a very long-term moving average'], 'A test must only use data available on the date of each decision.'),
    c('A', 'A share at $90 has a 3-for-1 split. What is the adjusted price per share?', 'ratio', [90, 3], 'usd', [270, 87, 45], ok => `Divide by the split ratio: 90 ÷ 3 = ${ok} a share.`),
    c('A', 'Of 500 shares in an index 10 years ago, 140 have since left it. What share left?', 'pctOf', [140, 500], 'pct1', [140, 72, 357.1], ok => `Divide those that left by the starting number: 140 ÷ 500 = ${ok}.`),
    q('A', 'scenario', 'A test buys on yearly profits dated 31 December, but reports came out in February. What is wrong?', 'It has look-ahead bias', ['It has survivorship bias', 'It uses too much past data', 'Nothing; the dates are correct'], 'The test acts on figures nobody could have seen on 31 December.'),
    q('A', 'scenario', 'Your test shows a share falling 50% in a day and a sell signal, but the company split 2-for-1. What fits?', 'Adjust the data; the fall wasn’t real', ['Keep it; a fall is a real fall either way', 'Delete the share from all your tests', 'Count the fall as a stop-loss exit'], 'Unadjusted splits create fake price moves and false signals.'),
    q('N', 'reasoning', 'Why does survivorship bias usually make results look better?', 'The worst performers were removed from the list', ['Surviving shares always pay more fees', 'Failed shares had the highest returns of all', 'Survivors trade at lower prices'], 'Dropping firms that failed removes many of the biggest losses.'),
    q('N', 'reasoning', 'Why should a too-good result make you suspect the data first?', 'Data errors and biases often inflate results', ['Good results are always real ones', 'Data can never contain any errors', 'Strong results prove the rules work'], 'Many impressive backtests turn out to rest on flawed or biased data.')
  ]
},
{
  title: 'Costs and Slippage', level: 'Applied', minutes: 5,
  objectives: ['Include trading costs in a backtest.', 'Estimate slippage.', 'See how costs grow with trading frequency.'],
  intro: 'Many strategies that look profitable before costs lose money after them. A realistic backtest charges every trade for commissions, the bid-ask spread and slippage, and the more often a rule trades, the more this matters.',
  sections: [
    {h: 'Three kinds of cost', blocks: [
      {p: 'Real trades pay several costs. **Commissions** are fees per trade, which many brokers now set at zero for US shares, though not for all products. The **bid-ask spread** is the gap between the price buyers offer and sellers ask; buying at the ask and selling at the bid costs roughly the spread on each round trip. **Slippage** is the difference between the price you expected and the price you got, which grows in fast markets, in thinly traded shares and with larger orders. A backtest should charge all three. A common simple approach is to subtract a fixed amount per share or a percentage per trade, set a little higher than you expect.'},
      {table: {head: ['Cost', 'Example', 'When it grows'], rows: [['Commission', '$0 to $5 a trade', 'Some products, some brokers'], ['Spread', '$0.02 a share', 'Thinly traded shares'], ['Slippage', '0.05% a trade', 'Fast markets, big orders'], ['Total per round trip', 'About 0.1% to 0.3%', 'Frequent trading']]}}
    ]},
    {h: 'Frequency matters', blocks: [
      {p: 'Costs are paid on every trade, so their total grows with how often you trade. A rule that trades twice a year barely notices a 0.2% round-trip cost. A rule that trades every day pays it hundreds of times. Suppose a rule earns an average of 0.15% per trade before costs. With costs of 0.2% per round trip, it loses 0.05% per trade, and the more it trades, the more it loses. This is why short-term strategies need a larger edge per trade than long-term ones. Always compare results before and after costs; if most of the profit disappears, the strategy is fragile.'},
      chk('A rule averages +0.25% a trade before costs. Round-trip costs are 0.2%. What is the average after costs?', '+0.05% a trade', ['+0.45% a trade', '−0.05% a trade', '+0.25% a trade'], ['That adds costs instead of subtracting them.', 'That subtracts the wrong way round.', 'That ignores costs altogether.'], 'Subtract costs from the gross result: 0.25% − 0.20% = +0.05% a trade.')
    ]}
  ],
  terms: [['Slippage', 'The gap between the expected price and the actual fill.'], ['Round trip', 'Buying and then selling a position.'], ['Gross and net', 'Results before and after costs.']],
  recap: ['Charge commissions, spread and slippage.', 'Costs grow with trading frequency.', 'Compare results before and after costs.'],
  sources: [SRC.orders, SRC.finraOrders],
  quiz: [
    q('F', 'concept', 'What is slippage?', 'The gap between the expected price and the fill', ['The fixed fee a broker charges for each trade you place', 'The yearly fee charged by a fund', 'A small rise in a share’s dividend'], 'Slippage grows in fast markets and with large or thinly traded orders.'),
    q('F', 'concept', 'What is a round trip in trading?', 'Buying a position and later selling it', ['Holding a share for exactly one year and a day', 'Placing two buy orders on one day', 'Moving money between two brokers'], 'Costs are often measured per round trip, covering both sides of a trade.'),
    c('A', 'A rule makes 200 trades and costs average $8 per trade. What are total costs?', 'product', [200, 8], 'usd', [208, 25, 16000], ok => `Multiply trades by the cost per trade: 200 × $8 = ${ok}.`),
    c('A', 'A $10,000 trade has a 0.15% round-trip cost. What is the cost in dollars?', 'share', [10000, 0.15], 'usd', [150, 1.5, 1500], ok => `Take 0.15% of $10,000: 10,000 × 0.0015 = ${ok}.`),
    c('A', 'A test made $6,000 before costs and paid $4,200 in costs. What share of profit did costs take?', 'pctOf', [4200, 6000], 'pct1', [30, 142.9, 42], ok => `Divide costs by gross profit: 4,200 ÷ 6,000 = ${ok}.`),
    q('A', 'scenario', 'A daily rule shows a big profit, but you ran the test with zero costs. What fits?', 'Rerun it with realistic costs before trusting it', ['Trust it, since most brokers charge nothing for shares', 'Trust it, since costs are only tiny amounts', 'Trade it at once before the edge disappears'], 'Frequent trading makes even small costs decisive.'),
    q('N', 'reasoning', 'Why do short-term strategies need a bigger edge per trade?', 'They pay costs far more often', ['Short-term trades are taxed at zero', 'Costs only apply to long-term trades', 'Short-term prices never move much'], 'More trades means more round trips, so more of the edge goes to costs.'),
    q('N', 'reasoning', 'Why set cost estimates a little higher than you expect?', 'Real fills are often worse than in tests', ['Brokers always charge double fees', 'Higher costs improve a test’s results', 'Costs fall over time as you trade'], 'Erring on the high side guards against fragile strategies looking safe.')
  ]
},
{
  title: 'Measuring Results', level: 'Applied', minutes: 5,
  objectives: ['Read the main backtest statistics.', 'Calculate profit factor.', 'Judge results by more than total return.'],
  intro: 'A backtest produces many numbers. Total return gets the attention, but a few others, such as profit factor, average trade and the worst fall, say much more about whether a strategy is usable.',
  sections: [
    {h: 'Key statistics', blocks: [
      {p: 'Useful backtest statistics include: the **number of trades**, since a result based on 15 trades means little; the **win rate**; the **average trade** after costs; the **profit factor**, which is total gross profit from winners divided by total gross loss from losers; the **maximum drawdown**, the biggest fall from a peak; and the **longest losing run**. A profit factor of 1 means the winners exactly paid for the losers. Above 1 the strategy made money; below 1 it lost. Profit factors only slightly above 1 can vanish with higher costs or a slightly different market, so they need care.'},
      {table: {head: ['Statistic', 'Strategy X', 'Strategy Y'], rows: [['Trades', '180', '24'], ['Win rate', '42%', '67%'], ['Average trade', '+0.3%', '+1.1%'], ['Profit factor', '1.4', '2.6'], ['Max drawdown', '−14%', '−31%'], ['Longest losing run', '9', '4']]}}
    ]},
    {h: 'Reading the whole picture', blocks: [
      {p: 'In the table, Strategy Y looks better on win rate, average trade and profit factor, but it is based on only 24 trades, so luck could explain much of it, and its worst fall was more than twice as deep. Strategy X has a lower profit factor but many more trades and a smaller drawdown, which makes its numbers more reliable and easier to live with. No single statistic decides. Ask: are there enough trades? Is the edge large enough to survive higher costs? Could I really sit through the worst drawdown and the longest losing run? Would results hold up in a different period?'},
      chk('Winners earned a total of $9,000 and losers lost a total of $6,000. What is the profit factor?', '1.5', ['0.67', '3,000', '15,000'], ['That divides losses by profits, the wrong way round.', 'That is the net profit in dollars.', 'That adds profits and losses.'], 'Divide gross profit by gross loss: 9,000 ÷ 6,000 = 1.5.')
    ]}
  ],
  terms: [['Profit factor', 'Gross profit from winners divided by gross loss from losers.'], ['Maximum drawdown', 'The largest fall from a peak to a later low.'], ['Losing run', 'A series of losing trades in a row.']],
  recap: ['Look at trades, average trade and profit factor.', 'Check the worst drawdown and losing run.', 'Few trades mean unreliable statistics.'],
  sources: [SRC.risk, SRC.guide],
  quiz: [
    q('F', 'concept', 'What does a profit factor of 1 mean?', 'Winners exactly paid for the losers', ['Every single trade made a profit', 'The strategy doubled the account', 'Half the trades were losing trades'], 'Above 1 the strategy made money overall; below 1 it lost.'),
    q('F', 'concept', 'Why does the number of trades in a backtest matter?', 'Few trades make every statistic less reliable', ['More trades always mean higher profits overall', 'Brokers limit tests to 100 trades', 'Trade counts decide the fees charged'], 'With few trades, luck can explain much of the result.'),
    c('A', 'Winners earned $12,600 and losers lost $9,000. What is the profit factor?', 'ratio', [12600, 9000], 'num1', [0.7, 3600, 21600], ok => `Divide gross profit by gross loss: 12,600 ÷ 9,000 = ${ok}.`),
    c('A', 'Winners earned $14,000 and losers lost $11,500. What is the net profit?', 'diff', [14000, 11500], 'usd', [25500, 1.2, 11500], ok => `Subtract gross loss from gross profit: 14,000 − 11,500 = ${ok}.`),
    q('A', 'scenario', 'A strategy shows a profit factor of 3.2 from 11 trades. What fits?', 'Treat it as promising but unproven', ['Trade it at full size, as 3.2 is excellent', 'Assume it will make 3.2 times your money', 'Stop testing, since the answer is clear'], 'Eleven trades are far too few to rely on any statistic.'),
    q('A', 'scenario', 'A strategy’s worst drawdown was 40%. You know you would quit after 15%. What fits?', 'Reject it or cut its size a lot', ['Trade it, since the long-run return is good', 'Trade it but stop checking the account', 'Trade it with borrowed money to recover'], 'A strategy you can’t stick with through its drawdowns won’t deliver its results.'),
    q('N', 'reasoning', 'Why is a profit factor just above 1 fragile?', 'Small extra costs can push it below 1', ['It means every trade is a loser', 'Profit factors can’t be above 1', 'It guarantees a large drawdown'], 'A thin edge leaves little room for costs or changing markets.'),
    q('N', 'reasoning', 'Why does the longest losing run matter for a real trader?', 'It tests whether you could stick to the rules', ['It decides the broker’s fees', 'It shows the best trade of the test', 'Losing runs never happen in real life'], 'Long losing runs are when traders abandon rules, often just before they recover.')
  ]
},
{
  title: 'Drawdowns', level: 'Applied', minutes: 5,
  objectives: ['Calculate drawdown from a peak.', 'Find the gain needed to recover.', 'Expect real drawdowns to exceed test ones.'],
  intro: 'A drawdown is a fall from a peak in account value. Every strategy has them. Measuring how deep and how long they were in a test helps you decide whether you could live with the strategy for real.',
  sections: [
    {h: 'Depth and length', blocks: [
      {p: 'A **drawdown** is measured from the highest account value so far to the lowest point before a new high. If an account grows to $24,000, falls to $18,000 and then recovers, the drawdown is (24,000 − 18,000) ÷ 24,000 = 25%. The **length** of a drawdown is how long it takes to get back to the old peak, which can be months or years. Recovering needs a bigger percentage gain than the fall: after a 25% fall, you need about 33% just to get back, because the gain applies to a smaller amount. A backtest’s maximum drawdown shows the worst fall the rules produced in that period.'},
      {table: {head: ['Fall from peak', 'Gain needed to recover'], rows: [['10%', '11.1%'], ['20%', '25%'], ['25%', '33.3%'], ['40%', '66.7%'], ['50%', '100%']]}}
    ]},
    {h: 'Expect worse in real life', blocks: [
      {p: 'A useful rule of thumb is that your real worst drawdown will probably be deeper than the one in the backtest. The test covered one path through history; the future can bring longer losing runs, larger gaps and unfamiliar conditions. Your behaviour adds risk too: during a drawdown, traders often skip trades, change rules or size up to recover. Many traders plan for a drawdown at least half again as deep as the test showed, and size their trades so that this is bearable. If even the tested drawdown is more than you could stand, the strategy is not for you, whatever its total return.'},
      chk('An account peaked at $40,000 and later fell to $31,000. What was the drawdown?', '22.5%', ['29%', '9%', '77.5%'], ['That divides by the low, not the peak.', 'That is the fall in thousands, not a percentage.', 'That is what remained, not the fall.'], 'Divide the $9,000 fall by the $40,000 peak: 9,000 ÷ 40,000 = 22.5%.')
    ]}
  ],
  terms: [['Drawdown', 'A fall from a peak to a later low.'], ['Drawdown length', 'Time taken to regain the old peak.'], ['Recovery gain', 'The rise needed to return to the peak.']],
  recap: ['Drawdown = fall ÷ peak.', 'Recovery needs a bigger percentage gain.', 'Expect real drawdowns to be deeper.'],
  sources: [SRC.risk],
  quiz: [
    q('F', 'concept', 'From which point is a drawdown measured?', 'The highest account value so far', ['The very first value of the account', 'The average value over the year', 'The lowest value ever reached'], 'Drawdowns measure the fall from the most recent peak.'),
    q('F', 'concept', 'What is the length of a drawdown?', 'How long it takes to regain the old peak', ['How many trades lost money in a row during the fall', 'How far the account fell in dollars', 'How long the backtest covered in total'], 'Long drawdowns test patience as much as deep ones test nerve.'),
    c('A', 'An account peaked at $50,000 and fell to $42,000. What is the drawdown?', 'pctChange', [50000, 42000], 'pct1', [8, 19, 84], ok => `Divide the change by the peak: (42,000 − 50,000) ÷ 50,000 = ${ok}.`),
    c('A', 'After a 30% drawdown, $70 must grow back to $100. What gain is needed?', 'pctChange', [70, 100], 'pct1', [30, 70, 130], ok => `Divide the $30 needed by the $70 left: 30 ÷ 70 = ${ok}.`),
    c('A', 'A backtest’s worst drawdown was 18%. You plan for half as deep again. What do you plan for?', 'product', [18, 1.5], 'num1', [19.5, 36, 9], ok => `Multiply by 1.5: 18 × 1.5 = ${ok}% as the planning figure.`),
    q('A', 'scenario', 'In a drawdown, you want to switch strategy after six weeks of losses. What fits?', 'Check if it is within the tested range first', ['Switch at once to whichever strategy did best lately', 'Double size to recover the losses faster', 'Stop recording trades until it recovers'], 'A drawdown within the tested range may be normal for the strategy.'),
    q('N', 'reasoning', 'Why does recovering from a fall need a bigger percentage gain?', 'The gain applies to a smaller amount', ['Recoveries are taxed more heavily than the losses', 'Losses grow by themselves over time', 'Brokers charge more after losses'], 'A 50% fall halves the base, so you need 100% to get back.'),
    q('N', 'reasoning', 'Why expect a real drawdown deeper than the backtest’s worst?', 'The test covered only one path through history', ['Backtests always overstate losses by a wide margin', 'Real markets never have drawdowns', 'Drawdowns shrink once money is real'], 'Future conditions and your own behaviour can both make falls deeper.')
  ]
},
{
  title: 'Overfitting', level: 'Applied', minutes: 5,
  objectives: ['Define overfitting.', 'Spot signs of an overfitted strategy.', 'Prefer simple rules with few settings.'],
  intro: 'If you try enough rules and settings on the same data, some will look brilliant by pure chance. Overfitting is the biggest trap in backtesting, and it can make a useless strategy look like a winner.',
  sections: [
    {h: 'Fitting the noise', blocks: [
      {p: 'Prices contain a lot of random **noise**. **Overfitting** happens when rules are tuned so closely to past data that they capture the noise rather than any lasting pattern. Suppose you test moving averages of every length from 5 to 200 days and pick the one with the best result. Some lengths will look good just by luck, and the winner is likely to disappoint in the future. The more settings you try, the more extra conditions you add, and the more times you go back and adjust after seeing results, the bigger the risk. An overfitted strategy is like a key cut to fit one lock: perfect there, useless anywhere else.'},
      {table: {head: ['Warning sign', 'Why it worries'], rows: [['Many settings', 'More ways to fit noise'], ['Odd exact values', 'A 37-day average beats 35 and 40 by a lot'], ['Great results, few trades', 'Luck can explain it'], ['Fails on nearby settings', 'No stable pattern'], ['Rules added after losses', 'Fitted to specific past events']]}}
    ]},
    {h: 'Guarding against it', blocks: [
      {p: 'Simple rules with few settings are harder to overfit. Prefer round, sensible values, such as a 50-day average, chosen before testing. Check **robustness**: if a 50-day rule works, 40- and 60-day versions should work reasonably too. If only one exact value works, the result is probably luck. Count how many variations you tried, and be more sceptical the more you tested. Avoid adding a new condition every time the test shows a loss; each patch makes the past look better and the future less certain. The aim is a rule that works roughly, across many settings and periods, not one that works perfectly on one.'},
      chk('You tested 4 averages and 3 stop widths in every combination. How many versions did you try?', '12 versions', ['7 versions', '4 versions', '43 versions'], ['That adds the choices instead of multiplying.', 'That counts only the averages.', 'That joins the digits together.'], 'Every average with every stop gives 4 × 3 = 12 versions to test.')
    ]}
  ],
  terms: [['Overfitting', 'Tuning rules to past noise rather than lasting patterns.'], ['Noise', 'Random price movement with no lasting meaning.'], ['Robustness', 'Results holding up when settings change a little.']],
  recap: ['Testing many versions invites lucky winners.', 'Prefer simple rules with sensible settings.', 'Check that nearby settings also work.'],
  sources: [SRC.risk],
  quiz: [
    q('F', 'concept', 'What is overfitting?', 'Tuning rules to past noise, not lasting patterns', ['Trading too many different shares at the same time', 'Buying a position bigger than your cap', 'Using rules that are too simple to work'], 'Overfitted rules look great on old data and disappoint on new data.'),
    q('F', 'concept', 'What does robustness mean for a strategy?', 'Results hold up when settings change a little', ['It never has a single losing trade', 'It uses only one exact setting', 'It works only in one past period'], 'Robust rules work roughly across nearby settings and periods.'),
    c('A', 'You tried 5 entry rules, 4 stops and 3 targets in every combination. How many versions?', 'product', [20, 3], 'int', [12, 23, 543], ok => `Multiply the choices: 5 × 4 × 3 = ${ok} versions.`),
    c('A', 'Of 60 settings tested, 9 looked profitable. What share is that?', 'pctOf', [9, 60], 'pct1', [9, 51, 666.7], ok => `Divide profitable settings by all tested: 9 ÷ 60 = ${ok}.`),
    q('A', 'scenario', 'A 37-day average makes 40% a year, but 35- and 40-day ones lose money. What fits?', 'Suspect luck; the result isn’t robust', ['Trade the 37-day rule at full size now', 'Assume 37 days is a special number', 'Test 36 and 38 days, then pick the best'], 'If nearby settings fail, the winning one probably fits noise.'),
    q('A', 'scenario', 'After each losing period in a test, you add a rule to avoid it. What is happening?', 'The rules are being fitted to the past', ['The strategy is becoming more robust with each rule', 'The test is becoming more realistic', 'The strategy is being simplified'], 'Patching each loss makes history look better without improving the future.'),
    q('N', 'reasoning', 'Why does testing many versions raise the risk of a lucky winner?', 'Some versions will do well by chance alone', ['More tests make each individual test less accurate', 'Brokers penalise frequent testing', 'Later tests always use worse data'], 'With enough tries, chance alone produces impressive-looking results.'),
    q('N', 'reasoning', 'Why are simple rules harder to overfit?', 'They have fewer settings to tune to noise', ['Simple rules always make more money', 'Simple rules can’t be backtested', 'Complex rules are banned by brokers'], 'Each extra setting is another way to fit past randomness.')
  ]
},
{
  title: 'Out-of-Sample and Forward Testing', level: 'Applied', minutes: 5,
  objectives: ['Split data into in-sample and out-of-sample periods.', 'Explain forward testing.', 'Compare test periods fairly.'],
  intro: 'The best defence against overfitting is to test rules on data they have never seen. Out-of-sample and forward testing check whether a strategy works beyond the period it was designed on.',
  sections: [
    {h: 'Holding data back', blocks: [
      {p: 'Split your history into two parts. Use the first part, the **in-sample** period, to design and adjust the rules. Then run the finished rules, without changes, on the second part, the **out-of-sample** period, which you kept hidden. If the strategy does reasonably well on both, that is encouraging. If it shines in-sample and fails out-of-sample, it was probably overfitted. The key discipline is to look at the out-of-sample data only once. If you go back and tweak the rules after seeing it, it becomes in-sample data, and the protection is lost. Many testers keep 20% to 30% of their history aside.'},
      {table: {head: ['Period', 'Years', 'Use'], rows: [['In-sample', '2010–2019', 'Design and adjust rules'], ['Out-of-sample', '2020–2023', 'One final check, no changes'], ['Forward test', 'From today', 'Paper trade in real time']]}}
    ]},
    {h: 'Forward testing', blocks: [
      {p: 'A **forward test**, or paper trade, runs the rules in real time on new prices, recording trades without real money. It is the closest thing to reality before risking capital: you face the real timing of signals, real fills and your own reactions. It is slower, since it takes months to gather enough trades, but it reveals problems backtests hide, such as signals that arrive when you can’t act, or rules you find hard to follow. TradeQuest’s practice account is a forward-testing tool: simulated prices, real decisions. Even so, forward-test results from a short period are a small sample and should be judged cautiously.'},
      chk('You have 15 years of data and keep the last 30% out-of-sample. How many years is that?', '4.5 years', ['10.5 years', '30 years', '5 years'], ['That is the in-sample part.', 'That uses the percentage as years.', 'That rounds 4.5 up, which isn’t what 30% gives.'], 'Take 30% of 15 years: 15 × 0.30 = 4.5 years kept aside.')
    ]}
  ],
  terms: [['In-sample', 'The data used to design and adjust rules.'], ['Out-of-sample', 'Hidden data used once to check finished rules.'], ['Forward test', 'Running rules in real time without real money.']],
  recap: ['Design on in-sample data only.', 'Check once on out-of-sample data.', 'Forward test before risking money.'],
  sources: [SRC.risk, SRC.orders],
  quiz: [
    q('F', 'concept', 'What is out-of-sample data used for?', 'One final check of rules already designed', ['Designing and adjusting the trading rules many times', 'Paying the broker’s monthly data fees', 'Choosing which shares look the best'], 'Hidden data shows whether rules work beyond the period they were built on.'),
    q('F', 'concept', 'What is a forward test?', 'Running rules in real time without real money', ['Testing rules on the earliest data available first', 'Trading with borrowed money for a month', 'Predicting prices a year into the future'], 'Forward tests face real signal timing, fills and reactions.'),
    c('A', 'You have 20 years of data and keep 25% out-of-sample. How many years is that?', 'share', [20, 25], 'num1', [15, 25, 80], ok => `Take 25% of 20 years: 20 × 0.25 = ${ok} years kept aside.`),
    c('A', 'A rule earned 1.2% a month in-sample and 0.3% out-of-sample. What is the drop?', 'diff', [1.2, 0.3], 'num1', [1.5, 0.3, 4], ok => `Subtract out-of-sample from in-sample: 1.2 − 0.3 = ${ok} points a month.`),
    q('A', 'scenario', 'A rule fails out-of-sample, so you tweak it and test the same period again. What is wrong?', 'That period is now in-sample, so the check is lost', ['Nothing at all; tweaking always makes rules much better', 'Nothing, as long as the result improves', 'The tweak should have been made in-sample'], 'Once you adjust after seeing hidden data, it no longer tests the rules fairly.'),
    q('A', 'scenario', 'A strategy did well in-sample and out-of-sample. What is a sensible next step?', 'Forward test it on paper for some months', ['Put most of your savings into it all at once', 'Stop recording results, since it works', 'Add more rules to make it even better'], 'Forward testing checks real-time behaviour before any money is at risk.'),
    q('N', 'reasoning', 'Why does a big gap between in-sample and out-of-sample results worry testers?', 'It suggests the rules were fitted to noise', ['Out-of-sample data is always wrong or incomplete', 'In-sample results are always lower', 'Gaps mean the data needs deleting'], 'Overfitted rules shine where they were tuned and fail elsewhere.'),
    q('N', 'reasoning', 'What can a forward test reveal that a backtest hides?', 'Whether you can follow the rules in real time', ['The exact future return the rules will earn each year', 'Which shares will rise next year', 'How much tax the strategy will owe'], 'Real-time signals and your own reactions only show up when trading live.')
  ]
},
{
  title: 'Comparing with a Benchmark', level: 'Applied', minutes: 5,
  objectives: ['Choose a fair benchmark.', 'Compare a strategy with buy-and-hold.', 'Weigh return against risk and effort.'],
  intro: 'A strategy’s results only mean something next to an alternative. The usual comparison is a simple buy-and-hold investment in a broad index fund, which costs little time and little in fees.',
  sections: [
    {h: 'A fair comparison', blocks: [
      {p: 'A **benchmark** is what you could have done instead. For a strategy trading large US shares, a natural benchmark is buying and holding a low-cost index fund of large US shares over the same period. Compare returns after all costs, and compare risk: the maximum drawdown and how bumpy the ride was. A strategy that matches the index return with a much smaller drawdown may be worthwhile; one that beats it slightly but with twice the drawdown may not be. Also note how much time each requires. Buy-and-hold takes minutes a year; an active strategy may take hours a week.'},
      {table: {head: ['Measure', 'Strategy', 'Index buy-and-hold'], rows: [['Yearly return after costs', '7.5%', '8.0%'], ['Max drawdown', '−18%', '−34%'], ['Trades a year', '40', '0'], ['Time needed', '3 hours a week', 'Minutes a year'], ['Taxes', 'Frequent short-term gains', 'Deferred until sale']]}}
    ]},
    {h: 'Exposure and time in the market', blocks: [
      {p: 'Many trading strategies are only invested part of the time, holding cash the rest. A strategy invested 40% of the time that returns 6% a year is doing something different from an index invested 100% of the time that returns 8%. It might suit someone who values smaller drawdowns, or it might simply miss the best days of the market. When comparing, note the **exposure**, the share of time the strategy is invested. And remember taxes: frequent trading in a taxable account usually creates short-term gains, which are often taxed at higher rates than long-term ones, as Unit 70 explains.'},
      chk('A strategy returned 6.2% a year after costs; the index returned 7.4%. By how much did it trail?', '1.2 points a year', ['13.6 points a year', '0.8 points a year', '1.4 points a year'], ['That adds the two returns.', 'That divides one return by the other.', 'That subtracts the wrong digits.'], 'Subtract the strategy’s return from the index’s: 7.4 − 6.2 = 1.2 points.')
    ]}
  ],
  terms: [['Benchmark', 'A simple alternative used for comparison.'], ['Buy-and-hold', 'Buying an investment and keeping it for a long time.'], ['Exposure', 'The share of time a strategy is invested.']],
  recap: ['Compare with a low-cost index alternative.', 'Weigh return against drawdown and effort.', 'Note exposure and tax effects.'],
  sources: [SRC.guide, SRC.risk],
  quiz: [
    q('F', 'concept', 'What is a benchmark when testing a strategy?', 'A simple alternative you could have chosen', ['The best single trade found anywhere in the backtest', 'The broker’s fee for each trade', 'A rule that every strategy must follow'], 'Results only mean something next to what you could have done instead.'),
    q('F', 'concept', 'What does exposure measure for a strategy?', 'The share of time it is invested', ['The total fees it pays each year', 'How many shares it can hold at once', 'How far it can fall in a single day'], 'Strategies out of the market part of the time differ from buy-and-hold.'),
    c('A', 'A strategy held positions on 95 of 250 trading days. What is its exposure?', 'pctOf', [95, 250], 'pct1', [95, 62, 263.2], ok => `Divide days invested by trading days: 95 ÷ 250 = ${ok}.`),
    c('A', 'A strategy takes 3 hours a week for 50 weeks. How many hours a year?', 'product', [3, 50], 'int', [53, 16.7, 1500], ok => `Multiply hours by weeks: 3 × 50 = ${ok} hours a year.`),
    q('A', 'scenario', 'A strategy beat the index by 0.5% a year but had twice the drawdown. What fits?', 'Weigh whether the extra risk is worth it', ['Choose it, since higher return always wins', 'Ignore drawdown when comparing results', 'Assume the index will soon fall further'], 'Return alone ignores the deeper falls you would have to endure.'),
    q('A', 'scenario', 'Your test compares a share strategy with a bond index. What is the problem?', 'The benchmark doesn’t match what it trades', ['None at all; any benchmark will do for a fair test', 'Bond indexes always return more', 'Share strategies can’t be compared'], 'A fair benchmark holds similar investments over the same period.'),
    q('N', 'reasoning', 'Why include time spent when comparing with buy-and-hold?', 'Hours of effort have value of their own', ['Time spent decides the tax rate', 'Brokers charge per hour of trading', 'Buy-and-hold needs more time'], 'A strategy that matches the index but takes hours a week costs you that time.'),
    q('N', 'reasoning', 'Why can frequent trading lower after-tax returns in a taxable account?', 'Short-term gains are often taxed at higher rates', ['Long-term gains are always taxed more than short-term', 'Trades are tax-free under 100 a year', 'Taxes only apply to index funds'], 'Turning gains over quickly can raise the share lost to tax.')
  ]
},
{
  title: 'Practice: Test a Simple Rule', level: 'Applied', minutes: 5,
  objectives: ['Write a mechanical rule.', 'Forward test it in TradeQuest.', 'Evaluate results with care.'],
  intro: 'In this practice, you will write one simple mechanical rule, forward test it on TradeQuest’s simulated prices, and evaluate the results with the statistics and cautions from this unit.',
  sections: [
    {h: 'Write and run', blocks: [
      {p: 'Choose one simple rule, such as: “Buy when the price rises 3% above its lowest point of the last session; sell if it falls 2% below entry or rises 6% above it.” Write the entry, exit, size and fill assumptions so exactly that someone else would make the same trades. Decide in advance how many trades make a batch, such as 20, and do not change the rule until the batch is complete. Record every signal, including those you couldn’t act on. TradeQuest prices are simulated and move quickly, so this is a forward test of your process, not evidence about real markets.'},
      {table: {head: ['Field', 'Your entry'], rows: [['Rule', 'Exact entry and exit'], ['Size', '1% risk of the practice account'], ['Costs', '$5 a trade, estimated'], ['Batch', '20 trades'], ['Record', 'Every signal, taken or not']]}}
    ]},
    {h: 'Evaluate', blocks: [
      {p: 'After the batch, work out the number of trades, the win rate, the average result after costs, the profit factor, the deepest drawdown and the longest losing run. Compare with simply buying and holding the same shares over the same time. Then ask the questions from this unit: Were there enough trades? Did costs eat most of the result? Did you follow the rules exactly? Would you change anything, and if so, what one change? Write down your conclusion and the evidence. Remember that a small, simulated batch can only suggest; it cannot prove that a rule has an edge.'},
      chk('Gross profits were $1,560 and gross losses $1,200, with $100 of costs. What is the net profit?', '$260', ['$360', '$460', '$2,860'], ['That ignores the costs.', 'That adds costs instead of subtracting.', 'That adds profits and losses.'], '1,560 − 1,200 = $360 before costs; subtract $100 to get $260 net.')
    ]}
  ],
  terms: [['Batch', 'A fixed number of trades judged together.'], ['Net result', 'The result after all costs.'], ['Conclusion', 'A written judgement with the evidence behind it.']],
  recap: ['Write one exact rule and a batch size.', 'Record every signal, taken or not.', 'Judge results with care and costs included.'],
  sources: [SRC.orders, SRC.risk],
  quiz: [
    q('F', 'concept', 'In this practice, what does the forward test mainly check?', 'Your process of following exact rules', ['Whether real markets will rise next year', 'The broker’s speed in filling orders', 'Which company has the best products'], 'Simulated prices test your process far better than any market claim.'),
    q('F', 'concept', 'Why record signals you couldn’t act on?', 'They are part of the rule’s true results', ['The app deletes them otherwise', 'They always turn out to be the winning trades', 'They lower your costs for the batch'], 'Leaving out missed signals biases the record, often toward winners.'),
    c('A', 'Your 20-trade batch had 9 winners. What is the win rate?', 'pctOf', [9, 20], 'pct1', [9, 55, 222.2], ok => `Divide winners by all trades: 9 ÷ 20 = ${ok}.`),
    c('A', 'Gross profits were $2,100 and gross losses $1,500. What is the profit factor?', 'ratio', [2100, 1500], 'num1', [0.7, 600, 3600], ok => `Divide gross profit by gross loss: 2,100 ÷ 1,500 = ${ok}.`),
    c('A', 'Twenty trades at an estimated $5 each. What are total costs?', 'product', [20, 5], 'usd', [25, 4, 200], ok => `Multiply trades by the cost: 20 × $5 = ${ok} for the batch.`),
    q('A', 'scenario', 'After 8 trades, the rule is losing and you want to change it. What fits?', 'Finish the batch first, as planned', ['Change it now and restart the count', 'Drop the 8 trades from the records', 'Switch to the best-looking rule today'], 'Changing mid-batch mixes rules and makes the results meaningless.'),
    q('N', 'reasoning', 'Why compare your rule with buying and holding the same shares?', 'It shows whether the rule added anything', ['Buy-and-hold always loses money over short periods', 'The app requires this comparison', 'It removes the need to count costs'], 'A rule is only worth effort if it beats the simple alternative.'),
    q('N', 'reasoning', 'Why can a small simulated batch only suggest, not prove, an edge?', 'Few trades on simulated prices leave room for luck', ['Simulated trades are never recorded', 'Edges can only be proven by brokers', 'Small batches always show losses'], 'Luck and the simulation itself limit what twenty trades can show.')
  ]
}
];

const exam = [
  x(1, 'F', 'concept', 'What does a backtest produce?', 'A list of hypothetical trades and results', ['A firm guarantee of the strategy’s future performance', 'A licence to trade real shares', 'A forecast of next year’s profits'], 'Backtests show what rules would have done on past data, nothing more.'),
  xc(1, 'A', 'A backtest over 12 years produced 180 trades. How many trades a year on average?', 'ratio', [180, 12], 'int', [192, 168, 2160], ok => `Divide trades by years: 180 ÷ 12 = ${ok} trades a year.`),
  x(2, 'A', 'scenario', 'A rule says “buy when momentum feels strong”. What is the problem for testing?', 'It isn’t mechanical, so hindsight creeps in', ['It is far too exact for a computer program to follow', 'It will always produce too many trades', 'Momentum can’t be measured at all'], 'Vague rules let you choose answers that suit what you know happened.'),
  xc(2, 'A', 'A stop is at $33.50 and the share gaps to open at $32.10. How much worse is the fill?', 'diff', [33.5, 32.1], 'usd2', [65.6, 32.1, 33.5], ok => `Subtract the open from the stop: 33.50 − 32.10 = ${ok} a share.`),
  x(3, 'F', 'concept', 'Which data problem leaves out companies that later failed?', 'Survivorship bias', ['Look-ahead bias', 'Slippage', 'Exposure'], 'Testing only today’s survivors removes many of history’s losers.'),
  xc(3, 'A', 'A share at $84 has a 4-for-1 split. What is the adjusted price?', 'ratio', [84, 4], 'usd', [336, 80, 88], ok => `Divide by the split ratio: 84 ÷ 4 = ${ok} a share.`),
  xc(4, 'A', 'A $20,000 trade has a 0.2% round-trip cost. What is the cost in dollars?', 'share', [20000, 0.2], 'usd', [4000, 4, 400], ok => `Take 0.2% of $20,000: 20,000 × 0.002 = ${ok}.`),
  x(4, 'N', 'reasoning', 'Why do costs hurt frequent-trading strategies most?', 'They are paid on every round trip', ['Costs only apply to frequent traders', 'Frequent trades are always losers', 'Brokers raise fees for each trade'], 'The more trades, the more times costs are subtracted from the edge.'),
  x(5, 'F', 'concept', 'What is a strategy’s maximum drawdown?', 'Its largest fall from a peak', ['Its largest single winning trade', 'Its average loss per trade', 'Its number of losing trades'], 'Maximum drawdown shows the worst fall you would have had to sit through.'),
  xc(5, 'A', 'Winners earned $18,000 and losers lost $12,000. What is the profit factor?', 'ratio', [18000, 12000], 'num1', [0.7, 6000, 30000], ok => `Divide gross profit by gross loss: 18,000 ÷ 12,000 = ${ok}.`),
  xc(6, 'A', 'An account peaked at $60,000 and fell to $45,000. What was the drawdown?', 'pctChange', [60000, 45000], 'pct1', [15, 33.3, 75], ok => `Divide the change by the peak: (45,000 − 60,000) ÷ 60,000 = ${ok}.`),
  x(6, 'N', 'reasoning', 'Why does a 40% fall need a 66.7% gain to recover?', 'The gain is earned on the smaller amount left', ['Broker fees double after any big loss in the account', 'Recoveries are always taxed', 'Losses keep growing on their own'], 'After a 40% fall, $60 must rise by $40, which is 66.7% of $60.'),
  x(7, 'F', 'concept', 'Which is a warning sign of overfitting?', 'Only one exact setting works', ['Nearby settings work about as well', 'The rule has very few settings', 'Results hold up in several periods'], 'If small changes break the rule, it probably fits noise.'),
  xc(7, 'A', 'You tried 6 averages and 5 stop widths in every combination. How many versions?', 'product', [6, 5], 'int', [11, 65, 1.2], ok => `Multiply the choices: 6 × 5 = ${ok} versions tested.`),
  x(8, 'A', 'scenario', 'You looked at your out-of-sample results, then adjusted the rules. What has happened?', 'That data can no longer test the rules fairly', ['The rules are now fully proven', 'The out-of-sample test is still completely valid', 'The in-sample period has grown shorter'], 'Once rules are adjusted after seeing hidden data, it becomes in-sample.'),
  xc(8, 'A', 'You have 10 years of data and keep 30% out-of-sample. How many years is that?', 'share', [10, 30], 'num1', [7, 30, 0.3], ok => `Take 30% of 10 years: 10 × 0.30 = ${ok} years.`),
  x(9, 'F', 'concept', 'What is a natural benchmark for a large US share strategy?', 'A low-cost large US share index fund', ['A savings account at a local bank', 'A single share picked at random', 'A fund of overseas government bonds held to maturity'], 'A fair benchmark holds similar investments over the same period.'),
  x(9, 'N', 'reasoning', 'Why might a strategy with lower return than the index still suit someone?', 'It may have much smaller drawdowns', ['Lower returns are always safer for every investor', 'It always pays less tax', 'It needs no time to run'], 'Some investors value a smoother ride enough to give up some return.'),
  xc(10, 'A', 'Gross profits were $1,800 and gross losses $1,350. What is the net before costs?', 'diff', [1800, 1350], 'usd', [3150, 1.3, 1350], ok => `Subtract gross loss from gross profit: 1,800 − 1,350 = ${ok}.`),
  x(10, 'N', 'reasoning', 'Why should the batch size be set before a forward test begins?', 'Stopping when results look good biases them', ['The app needs the size in advance to run the test', 'Batch sizes change the prices', 'Large batches always show profits'], 'Choosing when to stop after seeing results lets luck pick the conclusion.')
];

module.exports = {unit: 67, tier: 'compact', status: 'complete', title: 'Backtesting and Strategy Evaluation', lessons, exam, sources: SRC};
