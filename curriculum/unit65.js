/* Unit 65: Momentum and Trend Following (compact tier, plain-language standard). Trading block (61–69).
   Facts checked 2026-12-11 against sources already verified for earlier units:
   - Order types and stop behaviour, including gaps (Investor.gov, Types of Orders; FINRA, Order Up).
   - Higher potential return comes with higher risk; past performance does not guarantee future results
     (Investor.gov, Risk and return).
   - Smart-beta and factor funds, including momentum-tilted funds, follow rules and carry their own risks
     (Investor.gov, Smart Beta, Quant Funds and Other Non-Traditional Index Funds).
   Momentum, rate of change, relative strength, whipsaws and volatility-based sizing are taught as definitions and
   arithmetic. No research returns for momentum strategies are quoted; the risk of sharp momentum reversals is
   described qualitatively. All prices are fictional. */
const {pick} = require('./sources');
const {q, x, c, xc, chk} = require('./compact');
const SRC = pick('orders', 'finraOrders', 'risk', 'smartBeta');

const lessons = [
{
  title: 'What Momentum Means', level: 'Foundational', minutes: 5,
  objectives: ['Define price momentum.', 'Explain why trends can persist.', 'Contrast momentum with value investing.'],
  intro: 'Momentum is the tendency for prices that have been rising to keep rising for a while, and for falling prices to keep falling. Trend followers try to ride these moves rather than predict where they will end.',
  sections: [
    {h: 'Moves that keep going', blocks: [
      {p: 'In markets, a share that has risen strongly over recent months has sometimes kept rising for a while longer, and a share that has fallen has sometimes kept falling. This tendency is called **momentum**. Explanations include people reacting slowly to news, investors piling in after seeing others profit, and funds adding to winners. None of these guarantees anything: trends end, sometimes suddenly. Momentum traders accept that they won’t buy at the bottom or sell at the top. They aim to catch the middle of a move, entering once a trend is established and exiting once it clearly breaks.'},
      {table: {head: ['Approach', 'Buys', 'Core belief'], rows: [['Momentum', 'What has been rising', 'Trends tend to persist for a while'], ['Value', 'What looks cheap', 'Prices return toward fair value'], ['Index', 'Everything in the market', 'Hard to beat the market after costs']]}}
    ]},
    {h: 'Following, not predicting', blocks: [
      {p: '**Trend following** is a rule-based way to use momentum. Instead of forecasting, a trend follower reacts: buy when price shows a clear uptrend, and sell when the trend breaks, whatever the news says. Investor.gov’s bulletin on smart-beta funds notes that some funds follow factor rules such as momentum, and that these rules carry their own risks and may underperform for long periods. Following a trend means accepting many small losses when trends fail to develop, in return for occasional large gains when they do. That pattern, many small losses and a few big wins, is the signature of the style.'},
      chk('Which statement best describes trend following?', 'Reacting to trends with rules', ['Predicting the exact top', 'Buying what looks cheapest', 'Holding every share forever, whatever the trend'], ['Trend followers accept they won’t catch the exact top or bottom.', 'Buying what looks cheap is value investing, not momentum.', 'Trend followers exit when the trend breaks.'], 'Trend following uses rules to enter established trends and exit when they break.')
    ]}
  ],
  terms: [['Momentum', 'The tendency of recent price moves to continue for a while.'], ['Trend following', 'A rule-based style that rides trends without forecasting.'], ['Factor', 'A rule-based trait, like momentum, used to pick shares.']],
  recap: ['Momentum: recent moves sometimes persist.', 'Trend followers react rather than predict.', 'Expect many small losses and a few big wins.'],
  sources: [SRC.smartBeta, SRC.risk],
  quiz: [
    q('F', 'concept', 'The tendency of rising prices to keep rising for a while is called what?', 'Momentum', ['Mean reversion toward an average', 'Value investing in cheap shares', 'Diversification across sectors'], 'Momentum describes moves that persist for a time.'),
    q('F', 'concept', 'What does a trend follower do when a trend clearly breaks?', 'Exits the position', ['Buys more to average down', 'Waits for the trend to return', 'Switches to value investing'], 'Trend followers react to breaks by leaving, not by predicting a recovery.'),
    q('F', 'concept', 'Which pattern of results is typical for trend following?', 'Many small losses, a few big wins', ['Steady small gains every single week', 'Large losses and tiny wins each time', 'No losses once rules are followed'], 'Most trends fail to develop; the few that do pay for the losses.'),
    c('A', 'A share rose from $40 to $52 over six months. What is the six-month change?', 'pctChange', [40, 52], 'pct1', [12, 23.1, 130], ok => `Divide the $12 rise by the $40 start: 12 ÷ 40 = ${ok}.`),
    c('A', 'You lose $100 on 7 trades and gain $500 on 3. What is the net result?', 'diff', [1500, 700], 'usd', [2200, 400, 1500], ok => `Gains are 3 × $500 = $1,500 and losses 7 × $100 = $700: 1,500 − 700 = ${ok}.`),
    q('A', 'scenario', 'A trend follower sees bad news but the uptrend hasn’t broken. What do the rules say?', 'Hold until the trend rule says exit', ['Sell at once because of the news', 'Buy more to show confidence', 'Switch to a value approach'], 'Trend rules react to price, not to forecasts from news.'),
    q('N', 'reasoning', 'Why don’t momentum traders try to buy at the very bottom?', 'They wait for a trend to be established first', ['Bottoms can be spotted in advance on a daily chart', 'Buying at the bottom is not allowed', 'Bottoms only happen in bonds'], 'Entering after a trend forms means missing the start, by design.'),
    q('N', 'reasoning', 'Why might momentum funds underperform for long periods?', 'Factor rules don’t work in every market', ['Momentum funds charge fees that cancel all gains', 'Momentum funds hold only cash', 'Regulators limit their returns'], 'Investor.gov warns that factor-based funds carry their own risks.')
  ]
},
{
  title: 'Measuring Momentum', level: 'Foundational', minutes: 5,
  objectives: ['Calculate rate of change.', 'Compare momentum across look-back periods.', 'Rank shares by momentum.'],
  intro: 'To use momentum in a rule, you need a number. The simplest is the percentage change in price over a set look-back period. This lesson shows how to calculate it and how different periods can tell different stories.',
  sections: [
    {h: 'Rate of change', blocks: [
      {p: 'The **rate of change** is the percentage change in price over a chosen **look-back period**: (price now − price then) ÷ price then. If a share was $50 three months ago and is $56 now, its three-month rate of change is 12%. Momentum rules often use periods from a few weeks to a year. Short periods react quickly but are noisy; long periods are steadier but slower to notice a turn. Some traders skip the most recent few weeks when measuring, because very short-term moves often reverse. Whatever period you choose, write it in your plan and apply it the same way to every share.'},
      {table: {head: ['Share', 'Price 6 months ago', 'Price now', '6-month change'], rows: [['A', '$40', '$50', '+25%'], ['B', '$80', '$88', '+10%'], ['C', '$30', '$27', '−10%']]}}
    ]},
    {h: 'Different periods, different stories', blocks: [
      {p: 'A share can have strong six-month momentum and weak one-month momentum, for example after a long rise followed by a recent dip. Which matters depends on your style. A position trader might use six or twelve months; a swing trader might use one month. Comparing two periods can also help: a share rising on both is in a clearer trend than one rising on only one. Ranking a list of shares by the same measure lets a trend follower focus on the strongest few. Remember that past momentum describes what happened; it doesn’t guarantee what will happen next.'},
      chk('A share was $64 three months ago and is $72 now. What is its three-month rate of change?', '12.5%', ['8%', '11.1%', '112.5%'], ['That is the dollar change, not a percentage.', 'That divides by the current price instead of the old one.', 'That divides the new price by the old one without subtracting 100%.'], 'Divide the $8 rise by the $64 starting price: 8 ÷ 64 = 12.5%.')
    ]}
  ],
  terms: [['Rate of change', 'Percentage change in price over a set period.'], ['Look-back period', 'How far back a momentum measure looks.'], ['Ranking', 'Ordering shares by a measure such as momentum.']],
  recap: ['Rate of change measures momentum simply.', 'Short look-backs are fast but noisy.', 'Use the same measure for every share.'],
  sources: [SRC.smartBeta, SRC.risk],
  quiz: [
    q('F', 'concept', 'How is rate of change calculated?', 'Price change divided by the old price', ['Old price divided by the new price', 'The sum of the last ten closing prices on the chart', 'The day’s high minus its low, divided by two'], 'It gives the percentage move over the look-back period.'),
    q('F', 'concept', 'What is the main drawback of a very short look-back period?', 'It is noisy', ['It is too slow to react', 'It ignores recent prices', 'It can’t be calculated'], 'Short periods react to random moves that often reverse.'),
    c('A', 'A share was $25 a year ago and is $34 now. What is the one-year rate of change?', 'pctChange', [25, 34], 'pct1', [9, 26.5, 136], ok => `Divide the $9 rise by the $25 start: 9 ÷ 25 = ${ok}.`),
    c('A', 'A share was $90 a month ago and is $81 now. What is the one-month rate of change?', 'pctChange', [90, 81], 'pct1', [-9, 11.1, -11.1], ok => `Divide the $9 fall by the $90 start: −9 ÷ 90 = ${ok}.`),
    c('A', 'Share A rose 18% and Share B rose 7%. By how many points does A lead?', 'diff', [18, 7], 'num1', [25, 2.6, 7], ok => `Subtract B’s change from A’s: 18 − 7 = ${ok} points.`),
    q('A', 'scenario', 'A share is up 30% over six months but down 5% this month. What does this show?', 'A long uptrend with a recent dip', ['A confirmed long-term downtrend', 'An error in the price data', 'No trend over any period'], 'Different look-back periods can tell different stories.'),
    q('N', 'reasoning', 'Why apply the same momentum measure to every share?', 'It makes rankings fair and comparable', ['Different measures always give the same ranking', 'It guarantees the top share wins', 'It removes all noise'], 'Switching measures between shares lets bias creep into the ranking.'),
    q('N', 'reasoning', 'Why might traders skip the most recent few weeks in a momentum measure?', 'Very short-term moves often reverse', ['Recent prices are not published', 'Brokers hide recent data', 'Recent weeks never matter'], 'Skipping them can reduce the noise of short-term swings.')
  ]
},
{
  title: 'Moving-Average Trend Rules', level: 'Applied', minutes: 5,
  objectives: ['Use a price-above-average rule.', 'Use a two-average crossover rule.', 'Calculate a simple moving average.'],
  intro: 'Moving averages turn a noisy price line into a smoother trend line. Trend followers often build simple rules around them: be in the market when price or a short average is above a long one, and out when it isn’t.',
  sections: [
    {h: 'Price versus average', blocks: [
      {p: 'A **simple moving average** adds the last N closing prices and divides by N, as Unit 47 explained. One basic trend rule is: hold a share while its price is above its 50-day or 200-day average, and exit when it closes below. A longer average gives fewer signals and keeps you in long trends, but reacts slowly to turns. A shorter average reacts faster but gives more false signals. Rules like this are easy to test and follow, which is their main strength. They are designed to keep you in the big moves and out of long declines, not to time every turn.'},
      {table: {head: ['Day', 'Close'], rows: [['1', '$20'], ['2', '$21'], ['3', '$22'], ['4', '$21'], ['5', '$23'], ['5-day average', '$21.40']]}}
    ]},
    {h: 'Crossovers', blocks: [
      {p: 'A **crossover rule** uses two averages, for example a 50-day and a 200-day. When the shorter average rises above the longer, the trend is treated as up; when it falls below, the trend is treated as down. Crossovers smooth out noise even more than a single average, but they lag further behind price, so entries and exits come later. In a strong, lasting trend, that lag costs little. In a choppy market, crossovers can flip back and forth, causing a string of small losses. Unit 68 shows how to test such rules on past data before trusting them.'},
      chk('Closes for 4 days were $30, $32, $31 and $35. What is the 4-day simple moving average?', '$32', ['$35', '$31.50', '$128'], ['That is only the latest close.', 'That averages the middle two closes.', 'That is the sum, not the average.'], 'Add the closes and divide by 4: (30 + 32 + 31 + 35) ÷ 4 = 128 ÷ 4 = $32.')
    ]}
  ],
  terms: [['Simple moving average', 'The average of the last N closing prices.'], ['Crossover', 'When one average crosses another.'], ['Lag', 'The delay before an average reflects a price turn.']],
  recap: ['Price above a long average signals an uptrend.', 'Crossovers smooth noise but lag more.', 'Choppy markets cause false signals.'],
  sources: [SRC.risk, SRC.orders],
  quiz: [
    q('F', 'concept', 'When does a crossover rule treat the trend as up?', 'The short average rises above the long', ['The long average rises above the short', 'Price touches the long average once', 'Both averages are perfectly flat'], 'The shorter average moving above the longer signals an uptrend.'),
    q('F', 'concept', 'What is the delay before an average reflects a turn called?', 'Lag', ['Slippage', 'Spread', 'Gap'], 'Averages smooth past prices, so they react late to turns.'),
    c('A', 'Closes were $10, $12, $11, $13 and $14. What is the 5-day average?', 'ratio', [60, 5], 'usd2', [14, 12.5, 60], ok => `Add the closes to get $60, then divide by 5: 60 ÷ 5 = ${ok}.`),
    c('A', 'Closes were $50, $54 and $49. What is the 3-day average?', 'ratio', [153, 3], 'usd2', [49, 51.5, 153], ok => `Add the closes to get $153, then divide by 3: 153 ÷ 3 = ${ok}.`),
    q('A', 'scenario', 'Your rule says exit on a close below the 50-day average. Today it closed just below. What fits?', 'Exit, as the rule says', ['Wait a week to see if it recovers', 'Buy more since it is near support', 'Switch to a 200-day average now'], 'A rule only works if it is followed when it triggers.'),
    q('A', 'scenario', 'A crossover rule flips up and down five times in two months. What is the likely market?', 'A choppy, sideways market', ['A strong, lasting uptrend', 'A smooth, steady downtrend', 'A market closed for holidays'], 'Sideways markets make averages cross back and forth.'),
    q('N', 'reasoning', 'Why does a longer average give fewer signals?', 'It smooths over more days of prices', ['It uses only the latest price', 'Brokers limit how many signals it can give a year', 'Long averages only update once a month'], 'More days in the average make it move more slowly.'),
    q('N', 'reasoning', 'What is the main strength of simple average rules?', 'They are easy to test and follow', ['They predict exact turning points', 'They never give false signals', 'They work in every market'], 'Clear, mechanical rules reduce guesswork and emotion.')
  ]
},
{
  title: 'Relative Strength', level: 'Applied', minutes: 5,
  objectives: ['Compare a share’s performance with an index.', 'Rank shares by relative strength.', 'Explain the limits of relative strength.'],
  intro: 'A share rising 10% sounds good, unless the whole market rose 20%. Relative strength compares a share’s move with a benchmark or with other shares, so trend followers can focus on the true leaders.',
  sections: [
    {h: 'Comparing with a benchmark', blocks: [
      {p: '**Relative strength** compares a share’s rate of change with that of a benchmark, such as a broad index, over the same period. If a share rose 15% while the index rose 5%, it outperformed by 10 points. If the share rose 15% while the index rose 25%, it lagged, despite its gain. Trend followers often prefer shares that are both rising and beating the market, since they suggest real demand rather than just a rising tide. The comparison only means something if both figures cover exactly the same dates.'},
      {table: {head: ['Share', '6-month change', 'Index change', 'Relative'], rows: [['A', '+22%', '+8%', '+14 points'], ['B', '+9%', '+8%', '+1 point'], ['C', '+3%', '+8%', '−5 points']]}}
    ]},
    {h: 'Ranking and its limits', blocks: [
      {p: 'A simple momentum screen ranks a list of shares by relative strength and focuses on the top few, perhaps the top 10%. This is close to what some momentum-tilted funds do with fixed rules. The limits are real. Leaders can reverse sharply, especially after big runs. Rankings shift as prices move, which can mean frequent trading and higher costs. A whole group of leaders may share one driver, such as a single industry, creating hidden concentration. Using caps per sector and per share, as earlier units described, keeps a momentum list from turning into one big bet.'},
      chk('A share rose 6% while the index rose 11% over the same months. What is its relative performance?', '−5 points', ['+6 points', '+17 points', '+5 points'], ['That ignores the index entirely.', 'That adds the two changes instead of subtracting.', 'That gets the sign wrong; the share lagged.'], 'Subtract the index change from the share’s: 6 − 11 = −5 points.')
    ]}
  ],
  terms: [['Relative strength', 'A share’s performance compared with a benchmark.'], ['Leader', 'A share outperforming the market.'], ['Laggard', 'A share underperforming the market.']],
  recap: ['Compare a share with the index over the same dates.', 'Rank by relative strength to find leaders.', 'Cap sectors to avoid hidden concentration.'],
  sources: [SRC.smartBeta, SRC.risk],
  quiz: [
    q('F', 'concept', 'What does relative strength compare?', 'A share’s move with a benchmark’s', ['A share’s price with its earnings', 'Two companies’ debt levels over the same year', 'Today’s high with today’s low'], 'It shows whether a share is beating or lagging the market.'),
    q('F', 'concept', 'A share underperforming the market is often called what?', 'A laggard', ['A leader', 'A breakout', 'A dividend'], 'Laggards rise less, or fall more, than the benchmark.'),
    c('A', 'A share rose 24% while the index rose 9%. What is the relative performance in points?', 'diff', [24, 9], 'num1', [33, 2.7, 9], ok => `Subtract the index change from the share’s: 24 − 9 = ${ok} points.`),
    c('A', 'A share fell 4% while the index fell 12%. What is the relative performance in points?', 'diff', [-4, -12], 'num1', [-16, -8, 3], ok => `Subtract the index change: −4 − (−12) = ${ok} points, better than the market.`),
    q('A', 'scenario', 'Your top five momentum shares are all in one industry. What is the risk?', 'Hidden concentration in one driver', ['None; leaders can’t fall together', 'They are too diversified to grow', 'Momentum lists can’t share sectors'], 'A single industry setback could hit all five at once.'),
    q('A', 'scenario', 'A share rose 10% but the index rose 20% over the same period. How should a trend follower see it?', 'As a laggard, despite its gain', ['As a clear market leader', 'As a sign to buy before others', 'As proof the index data is wrong'], 'Relative strength judges the move against the market’s move.'),
    q('N', 'reasoning', 'Why must both figures cover exactly the same dates?', 'Otherwise the comparison is unfair', ['Indexes only publish monthly data', 'Brokers require matching dates', 'Different dates always favour shares'], 'Comparing different periods mixes in unrelated market moves.'),
    q('N', 'reasoning', 'Why can ranking by momentum raise costs?', 'Rankings change, causing frequent trades', ['Ranked shares charge higher fees', 'Exchanges tax momentum trades', 'Rankings are sold by subscription only'], 'Swapping shares as ranks shift adds spreads and possibly taxes.')
  ]
},
{
  title: 'Entering a Trend', level: 'Applied', minutes: 5,
  objectives: ['Choose a trend-following entry rule.', 'Compare breakout and pullback entries.', 'Calculate entry risk.'],
  intro: 'Trend followers have to decide when to step into a move that is already under way. Two common approaches are buying on strength as price makes new highs, or waiting for a pullback within the trend.',
  sections: [
    {h: 'Two kinds of entry', blocks: [
      {p: 'A **breakout entry** buys when price rises above a recent high, such as the highest close of the last 20 days. It gets you in as strength appears, but you often buy after a sharp move, and some breakouts quickly fail. A **pullback entry** waits for a dip within the trend, as Unit 63 described, offering a better price and a nearer stop, but sometimes the pullback never comes and the trend runs without you. Neither is right in every case. Many trend followers pick one, write it down and use it consistently, since switching between them on feel is a common source of mistakes.'},
      {table: {head: ['Entry', 'Strength', 'Weakness'], rows: [['Breakout to new high', 'Catches strong moves early', 'Buys after a run; failed breakouts'], ['Pullback in trend', 'Better price, nearer stop', 'May miss trends that don’t dip']]}}
    ]},
    {h: 'Risk at entry', blocks: [
      {p: 'Whichever entry you use, the stop and the position size come first. A breakout trader might place the stop below the breakout level or below a recent swing low. A pullback trader places it below the pullback low. The distance sets the risk per share, and the loss limit then sets the share count. Trend followers often use wider stops than swing traders, because they want to stay in through normal dips. That usually means smaller positions. The aim is that any single failed trend costs only a small, planned amount.'},
      chk('You buy a breakout at $44 with a stop at $40.50 and a $350 loss limit. How many shares fit?', '100', ['350', '86', '8'], ['That treats the loss limit as a share count.', 'That uses a stop $4.07 away, not $3.50.', 'That divides $350 by the $44 price.'], 'Risk per share is $3.50; 350 ÷ 3.50 = 100 shares.')
    ]}
  ],
  terms: [['Breakout entry', 'Buying as price rises above a recent high.'], ['Pullback entry', 'Buying a dip within a trend.'], ['Failed breakout', 'A break above a high that quickly reverses.']],
  recap: ['Breakouts buy strength; pullbacks buy dips.', 'Pick one entry and use it consistently.', 'Stop and size come before the entry.'],
  sources: [SRC.orders, SRC.finraOrders],
  quiz: [
    q('F', 'concept', 'Buying as price rises above its 20-day high is what kind of entry?', 'A breakout entry', ['A pullback entry', 'A value entry', 'A rebalancing entry'], 'Breakout entries buy when new strength appears.'),
    q('F', 'concept', 'What is the main weakness of waiting for pullbacks?', 'Some trends never dip', ['Pullbacks always fail', 'The stop is always far away', 'Pullbacks only happen in bonds'], 'A strong trend can run without offering a pullback entry.'),
    c('A', 'You buy at $62 with a stop at $57. What is the risk per share?', 'diff', [62, 57], 'usd', [57, 119, 62], ok => `Subtract the stop from the entry: 62 − 57 = ${ok} a share.`),
    c('A', 'Your loss limit is $480 and your stop is $6 away. How many shares fit?', 'ratio', [480, 6], 'int', [2880, 486, 8], ok => `Divide the limit by the risk per share: 480 ÷ 6 = ${ok} shares.`),
    q('A', 'scenario', 'A share breaks to a new 20-day high, then falls back below it next day. What is this?', 'A failed breakout', ['A strong new trend confirmed', 'A pullback entry signal', 'A rebalancing signal'], 'Breakouts that reverse quickly are common and need stops.'),
    q('A', 'scenario', 'You use breakouts on some days and pullbacks on others, based on feel. What is the risk?', 'Inconsistent rules invite mistakes', ['You will catch every trend perfectly', 'Your costs will fall to zero', 'There is no risk in mixing methods'], 'Switching by feel makes results hard to judge and lets emotion in.'),
    q('N', 'reasoning', 'Why do trend followers often use wider stops than swing traders?', 'They want to stay in through normal dips', ['Wider stops lower the risk per share they take', 'Brokers require wider stops', 'Trends never dip'], 'A tight stop would shake them out of long trends.'),
    q('N', 'reasoning', 'Why set stop and size before choosing the entry price?', 'They decide how much a failure costs', ['The entry price doesn’t matter', 'Brokers set stops first', 'It guarantees a winning trade'], 'Planned risk keeps each failed trend small.')
  ]
},
{
  title: 'Exiting a Trend', level: 'Applied', minutes: 5,
  objectives: ['Use trailing exits for trends.', 'Compare average-based and channel exits.', 'Calculate the gain given back on exit.'],
  intro: 'For trend followers, exits matter more than entries. The goal is to stay in as long as the trend lasts, then get out once it breaks, accepting that some of the gain will be given back before the exit signal appears.',
  sections: [
    {h: 'Exit rules', blocks: [
      {p: 'Common trend exits include: a close below a moving average, such as the 50-day; a close below the lowest price of the last N days, called a **channel exit**; or a **trailing stop** a set distance below the highest price since entry. All three let a trend run while it continues and close the trade once it weakens. None sells at the top. By design, a trend follower gives back part of the gain between the peak and the exit signal. That is the price of staying in long enough to catch big moves, and it should be accepted in advance rather than fought during the trade.'},
      {table: {head: ['Exit', 'Signal', 'Trade-off'], rows: [['Moving average', 'Close below the 50-day', 'Slow to react'], ['Channel', 'Close below 20-day low', 'Clear and simple'], ['Trailing stop', 'Fall of a set amount from the high', 'Choosing the distance is hard']]}}
    ]},
    {h: 'Giving back gains', blocks: [
      {p: 'Suppose you buy at $50, the trend carries the price to $80, and your trailing stop sits $8 below the high. If the price falls to $72, you exit with a $22 gain, having given back $8 from the peak. That can feel painful, but trying to sell at the exact top usually means selling too early in many trends that keep going. A wider trailing distance gives back more at the end but stays in through bigger dips; a narrower one gives back less but gets shaken out more often. Testing, covered in Unit 68, helps choose a sensible distance for each market.'},
      chk('You bought at $35, it peaked at $58, and your trailing exit hit at $52. How much did you give back?', '$6', ['$17', '$23', '$52'], ['That is the gain you kept, not what was given back.', 'That is the peak gain, not the amount given back.', 'That is the exit price.'], 'Subtract the exit from the peak: 58 − 52 = $6 given back.')
    ]}
  ],
  terms: [['Channel exit', 'Selling on a close below the lowest price of recent days.'], ['Peak', 'The highest price reached during the trade.'], ['Give-back', 'The gain lost between the peak and the exit.']],
  recap: ['Exits matter most for trend followers.', 'Accept giving back some gain at the end.', 'Wider exits stay in longer but give back more.'],
  sources: [SRC.orders, SRC.finraOrders],
  quiz: [
    q('F', 'concept', 'Selling on a close below the lowest price of the last 20 days is called what?', 'A channel exit', ['A breakout entry', 'A partial profit', 'A break-even stop'], 'A channel exit uses the recent range’s low as the signal.'),
    q('F', 'concept', 'Why does a trend follower accept giving back some gain?', 'Exits only trigger after the peak', ['Giving back gains lowers taxes', 'Brokers require a give-back', 'Peaks can always be predicted'], 'Waiting for a break means the exit comes after the top.'),
    c('A', 'You bought at $20, the peak was $31 and you exited at $28. What gain did you keep per share?', 'diff', [28, 20], 'usd', [11, 3, 28], ok => `Subtract the entry from the exit: 28 − 20 = ${ok} a share kept.`),
    c('A', 'A trailing stop sits 12% below a $75 peak. Where is it?', 'product', [75, 0.88], 'usd2', [63.5, 9, 84], ok => `Take 88% of the peak: 75 × 0.88 = ${ok}.`),
    q('A', 'scenario', 'Your trend trade is up 40% and you feel the urge to sell before your exit triggers. What fits?', 'Follow the exit rule', ['Sell now to lock in the gain', 'Sell half and drop the rule', 'Tighten the exit to one cent'], 'Selling on feel cuts the big winners that pay for many small losses.'),
    q('A', 'scenario', 'A narrow trailing stop keeps shaking you out of trends that then continue. What fits?', 'Test a wider trailing distance', ['Make the stop even narrower', 'Remove exits altogether', 'Trade more shares per trade'], 'A distance too tight for normal dips exits trends too early.'),
    q('N', 'reasoning', 'Why do exits matter more than entries for trend followers?', 'Big winners decide the overall result', ['Entries decide most of a trend follower’s result', 'Exits matter less than picking good entries', 'Trends never reverse'], 'Holding the rare big trend is what pays for the many small losses.'),
    q('N', 'reasoning', 'Why is trying to sell at the exact top a poor plan?', 'It means selling many trends too early', ['Tops are published in advance', 'Selling at the top is not allowed', 'Selling at the top always gives back more'], 'Guessing tops cuts short the trends that keep running.')
  ]
},
{
  title: 'Whipsaws and Sideways Markets', level: 'Applied', minutes: 5,
  objectives: ['Explain whipsaws.', 'Recognise sideways markets.', 'Calculate the cost of a series of whipsaws.'],
  intro: 'Trend following works when trends appear. When prices move sideways, trend signals flip back and forth, producing a run of small losses called whipsaws. Expecting them is part of using the style.',
  sections: [
    {h: 'Whipsaws', blocks: [
      {p: 'A **whipsaw** happens when a signal says enter, the price reverses, the exit triggers, and then the price turns again. In a sideways market this can repeat many times. Each whipsaw is a small loss plus costs. Over a long sideways stretch, they can add up to a painful **drawdown**, the fall from the account’s peak, even though each loss was planned. This is the main reason many people abandon trend following just before the next big trend arrives. Knowing that whipsaws are normal, and sizing so that a long run of them is survivable, keeps you in the game.'},
      {table: {head: ['Trade', 'Entry', 'Exit', 'Result'], rows: [['1', '$50', '$48', '−$2'], ['2', '$51', '$49', '−$2'], ['3', '$50.50', '$48.50', '−$2'], ['4', '$51', '$60', '+$9']]}}
    ]},
    {h: 'Living with sideways markets', blocks: [
      {p: 'Some traders try to filter out sideways markets, for example by trading only when a long average is clearly sloping up, or when prices are breaking out of a range on rising volume. Filters can cut some whipsaws but also delay entries into real trends. Others accept whipsaws as a cost of doing business. Either way, keep risk per trade small, count whipsaws in your journal, and review them against the occasional large win. In the table, three whipsaws cost $6 per share and one trend made $9, a net gain, but only because the trader kept taking signals after three losses.'},
      chk('Five whipsaws each lose $80, then one trend gains $600. What is the net result?', '+$200', ['+$600', '−$400', '+$1,000'], ['That ignores the five losses.', 'That ignores the winning trend.', 'That adds the losses instead of subtracting.'], 'Losses total 5 × $80 = $400; 600 − 400 = +$200.')
    ]}
  ],
  terms: [['Whipsaw', 'A signal that quickly reverses, causing a small loss.'], ['Sideways market', 'A market moving within a range without a trend.'], ['Drawdown', 'The fall from an account’s peak value.']],
  recap: ['Sideways markets cause whipsaws.', 'Whipsaws add up but are expected.', 'Small risk per trade keeps you in for the next trend.'],
  sources: [SRC.risk, SRC.orders],
  quiz: [
    q('F', 'concept', 'A signal that quickly reverses and causes a small loss is called what?', 'A whipsaw', ['A breakout', 'A dividend', 'A rally'], 'Whipsaws are common when prices move sideways.'),
    q('F', 'concept', 'In which market do trend signals cause the most whipsaws?', 'A sideways market', ['A strong uptrend', 'A steady downtrend', 'A market with one big gap'], 'Without a trend, signals flip back and forth.'),
    c('A', 'Four whipsaws lose $120 each. What is the total loss?', 'product', [4, 120], 'usd', [124, 30, 4800], ok => `Multiply the number of whipsaws by the loss: 4 × 120 = ${ok}.`),
    c('A', 'An account peaked at $50,000 and fell to $44,000 during whipsaws. What is the drawdown in percent?', 'pctChange', [50000, 44000], 'pct1', [-6, 13.6, -13.6], ok => `Divide the $6,000 fall by the $50,000 peak: −6,000 ÷ 50,000 = ${ok}.`),
    c('A', 'Six whipsaws cost $50 each, then one trend gains $900. What is the net?', 'diff', [900, 300], 'usd', [1200, 300, 850], ok => `Losses are 6 × $50 = $300; 900 − 300 = ${ok}.`),
    q('A', 'scenario', 'After eight whipsaws in a row, you want to give up on trend following. What should you consider?', 'Whipsaws are expected; check sizing and plan', ['Give up, since the method is broken', 'Double your size to recover faster', 'Remove all stops to avoid whipsaws'], 'Many quit just before the next big trend; sizing should make streaks survivable.'),
    q('N', 'reasoning', 'Why do filters reduce whipsaws but also delay entries?', 'They wait for more evidence of a trend', ['Filters cancel every trade in a sideways market', 'Filters only work in sideways markets', 'Filters raise trading costs'], 'Extra conditions skip weak signals but take longer to confirm strong ones.'),
    q('N', 'reasoning', 'Why do many people abandon trend following at a bad time?', 'They quit after a long run of whipsaws', ['They always quit after big wins', 'Trends end when people quit', 'Rules force them to stop'], 'Long losing streaks test patience just before trends often return.')
  ]
},
{
  title: 'Sizing by Volatility', level: 'Applied', minutes: 5,
  objectives: ['Explain volatility-based sizing.', 'Calculate a size from a typical daily move.', 'See how it balances risk across shares.'],
  intro: 'Some shares swing much more than others. Trend followers often size positions so that each one carries roughly the same risk, giving calmer shares larger positions and jumpier shares smaller ones.',
  sections: [
    {h: 'Equalising risk', blocks: [
      {p: 'If you buy the same dollar amount of a calm share and a jumpy share, the jumpy one will dominate your results. **Volatility-based sizing** fixes this by basing the stop distance on a share’s typical move, as Unit 54 described, and then sizing from that stop. For example, if a share typically moves $1 a day, a trend follower might place a stop 3 typical moves away, $3. If another moves $4 a day, the stop would be $12 away. With the same $300 loss limit, the first gets 100 shares and the second 25. Each position now carries the same planned risk.'},
      {table: {head: ['Share', 'Typical daily move', 'Stop (3×)', 'Loss limit', 'Shares'], rows: [['Calm', '$1', '$3', '$300', '100'], ['Medium', '$2', '$6', '$300', '50'], ['Jumpy', '$4', '$12', '$300', '25']]}}
    ]},
    {h: 'Why it helps', blocks: [
      {p: 'Volatility sizing keeps one wild share from swamping the portfolio. It also adapts as conditions change: when a share becomes calmer, its size can grow; when it becomes jumpier, its size shrinks. This doesn’t remove risk. Gaps can still push losses past the stop, and volatility can jump suddenly in a crisis. But it gives a consistent, rule-based way to spread risk, which suits the trend follower’s mechanical approach. Many rule-based funds use similar ideas. In TradeQuest, the company profile’s “typical yearly swing” gives a rough sense of how jumpy each simulated share is.'},
      chk('A share typically moves $2.50 a day. With a 3× stop and a $375 loss limit, how many shares fit?', '50', ['150', '125', '15'], ['That uses a 1× stop of $2.50.', 'That uses a $3 stop.', 'That uses a $25 stop.'], 'The stop is 3 × 2.50 = $7.50; 375 ÷ 7.50 = 50 shares.')
    ]}
  ],
  terms: [['Volatility-based sizing', 'Sizing so each position carries similar risk.'], ['Typical daily move', 'How much a share usually moves in a day.'], ['Risk parity', 'Giving each holding a similar share of total risk.']],
  recap: ['Jumpy shares get smaller positions.', 'Base stops on typical moves.', 'Sizes adapt as volatility changes.'],
  sources: [SRC.risk, SRC.smartBeta],
  quiz: [
    q('F', 'concept', 'Under volatility-based sizing, which share gets the smaller position?', 'The jumpier share', ['The calmer share', 'The cheaper share', 'The share with more dividends'], 'Bigger swings mean wider stops, so fewer shares fit the same risk.'),
    q('F', 'concept', 'What does volatility-based sizing try to equalise?', 'Risk per position', ['Dollars per position', 'Shares per position', 'Price per position'], 'Each position is sized to carry a similar planned loss.'),
    c('A', 'A share typically moves $1.50 a day. Where is a 3× stop from entry?', 'product', [1.5, 3], 'usd2', [3, 1.5, 0.5], ok => `Multiply the typical move by 3: 1.50 × 3 = ${ok} below entry.`),
    c('A', 'Your loss limit is $360 and the stop is $4.50 away. How many shares fit?', 'ratio', [360, 4.5], 'int', [1620, 365, 36], ok => `Divide the limit by the risk per share: 360 ÷ 4.50 = ${ok} shares.`),
    q('A', 'scenario', 'A share’s typical daily move doubles in a crisis. What happens to its volatility-based size?', 'It roughly halves', ['It roughly doubles', 'It stays exactly the same', 'It must be sold at once'], 'A wider stop for the same loss limit means fewer shares.'),
    q('A', 'scenario', 'You put $5,000 into a calm share and $5,000 into a very jumpy one. What is the issue?', 'The jumpy share dominates your risk', ['The calm share dominates your risk', 'Both carry exactly equal risk', 'Equal dollars always equal risk'], 'Equal dollars don’t mean equal risk when swings differ.'),
    q('N', 'reasoning', 'Why doesn’t volatility sizing remove all risk?', 'Gaps and sudden jumps can exceed plans', ['It removes all risk by design', 'It only works with bonds', 'It ignores stop distances'], 'Losses can still exceed the stop when prices gap or volatility surges.'),
    q('N', 'reasoning', 'Why does volatility sizing suit trend followers?', 'It is mechanical and consistent', ['It predicts how long each trend will last', 'It guarantees larger wins', 'It replaces exit rules'], 'A rule-based size fits a rule-based style.')
  ]
},
{
  title: 'When Momentum Reverses', level: 'Applied', minutes: 5,
  objectives: ['Explain momentum reversals.', 'Recognise crowded trades.', 'Plan for sharp reversals.'],
  intro: 'Momentum can work for long stretches and then reverse violently, as yesterday’s leaders fall hardest. Understanding why reversals happen, and planning for them, protects a trend follower from the style’s worst days.',
  sections: [
    {h: 'Why reversals are sharp', blocks: [
      {p: 'When many traders and funds hold the same winning shares, the trade becomes **crowded**. If news or a market shift makes them all sell at once, prices can fall quickly, because few buyers are waiting. Leaders that rose most can then fall most. Momentum strategies as a whole have had periods of sharp losses, often after market crashes, when beaten-down shares rebound and recent leaders lag. Investor.gov notes that rule-based factor funds can underperform and that their risks may not be obvious. A trend follower should expect these episodes, not treat them as impossible.'},
      {table: {head: ['Warning sign', 'Why it matters'], rows: [['Very large recent gains', 'More room to fall'], ['Everyone talking about the trade', 'Crowded, few new buyers'], ['Leaders all in one theme', 'One shock hits all of them'], ['Sudden spike in volatility', 'Stops may gap']]}}
    ]},
    {h: 'Planning for reversals', blocks: [
      {p: 'Several habits help. Keep individual and sector caps so no single theme dominates. Size by volatility so jumpy leaders get smaller positions. Respect exits rather than hoping a fallen leader will recover. Keep a portfolio-level loss check, as Unit 59 described. And don’t add to positions just because they have risen a lot; that increases exposure exactly when a reversal could hurt most. None of this prevents reversals, but it keeps them survivable, which is what lets a trend follower be there when the next trend begins.'},
      chk('Your top three trend positions are all in one hot theme, each up over 100%. What is the main risk?', 'A sharp, shared reversal', ['Too little exposure to the theme', 'Missing the next 100% gain', 'Paying too little in costs'], ['The exposure is already concentrated, not too small.', 'Chasing more gains ignores the reversal risk.', 'Costs aren’t the main risk here.'], 'Crowded, concentrated leaders can fall hard and together.')
    ]}
  ],
  terms: [['Crowded trade', 'A position held by many traders at once.'], ['Momentum reversal', 'Recent leaders falling and laggards rising.'], ['Theme', 'A shared story, like one industry, behind several shares.']],
  recap: ['Crowded momentum can reverse sharply.', 'Leaders can fall hardest.', 'Caps, sizing and exits keep reversals survivable.'],
  sources: [SRC.smartBeta, SRC.risk],
  quiz: [
    q('F', 'concept', 'A position held by many traders at once is called what?', 'A crowded trade', ['A hedged trade', 'A diversified trade', 'A balanced trade'], 'Crowded trades can fall fast if everyone sells together.'),
    q('F', 'concept', 'In a momentum reversal, which shares often fall most?', 'Recent leaders', ['Recent laggards', 'Government bonds', 'Cash holdings'], 'The biggest recent winners can have the most room to fall.'),
    c('A', 'A leader fell from $120 to $84 in a reversal. What is the fall in percent?', 'pctChange', [120, 84], 'pct1', [-36, 42.9, -42.9], ok => `Divide the $36 fall by $120: −36 ÷ 120 = ${ok}.`),
    c('A', 'Three positions of $4,000 each fall 25%. What is the total loss?', 'share', [12000, 25], 'usd', [1000, 3000.5, 9000], ok => `The total is $12,000; 25% of that is ${ok}.`),
    q('A', 'scenario', 'A leader has doubled and you want to add more because it keeps rising. What fits a careful plan?', 'Keep it within its cap; don’t add on hype', ['Add as much as possible now', 'Move all your cash into it', 'Remove its exit to let it run'], 'Adding after big runs raises exposure just when a reversal would hurt most.'),
    q('A', 'scenario', 'A fallen leader breaks your exit rule but you think it will bounce. What fits?', 'Exit as the rule says', ['Hold and hope for a bounce', 'Buy more at the lower price', 'Lower the exit level'], 'Hoping for recovery is how reversals become large losses.'),
    q('N', 'reasoning', 'Why can crowded trades fall quickly?', 'Few buyers wait when many sell at once', ['Crowded shares have no buyers ever', 'Exchanges halt crowded shares', 'Crowds only buy, never sell'], 'A rush to sell meets thin demand, pushing prices down fast.'),
    q('N', 'reasoning', 'Why plan for reversals rather than try to predict them?', 'Their timing can’t be known in advance', ['Reversals can be predicted from the news', 'Predicting them is required', 'Planning raises returns directly'], 'Caps and exits limit damage whenever a reversal comes.')
  ]
},
{
  title: 'Practice: Following a Trend', level: 'Applied', minutes: 5,
  objectives: ['Apply a simple trend rule in TradeQuest.', 'Track entries, exits and whipsaws.', 'Review the method honestly.'],
  intro: 'This practice applies a simple, written trend-following rule to simulated shares in TradeQuest. You will enter and exit only on the rule, record whipsaws and wins, and review how it felt to follow the system.',
  sections: [
    {h: 'The rule', blocks: [
      {p: 'Write this rule in your journal: “Buy when the price is above a rising average on the chart and makes a new recent high. Exit when the price closes below the recent low of the chart window I chose.” Pick two or three shares from different sectors on their company profiles. Size each trade from your stop with a loss limit of 1% of the practice account, using the profile’s typical swing as a rough guide to how wide the stop should be. Use market orders and carry out exits yourself. Note an estimated $5 cost per trade, since practice trades are free.'},
      {table: {head: ['Record', 'Example'], rows: [['Share and sector', 'Fictional tech share'], ['Entry signal and price', 'New high at $54'], ['Stop and size', '$50; 1% loss limit'], ['Exit signal and price', 'Close below recent low'], ['Result', 'In R and in dollars']]}}
    ]},
    {h: 'Review', blocks: [
      {p: 'After running the rule for a while, count the whipsaws and the winners. Add up results in R, subtract estimated costs, and note how often you were tempted to break the rule: selling early, holding past the exit or skipping a signal after losses. TradeQuest’s simulated prices move faster than real markets, so trends play out in minutes or hours rather than months. The lesson isn’t whether this rule makes money in a short test, which is mostly luck, but whether you can follow a mechanical system through whipsaws without overriding it.'},
      chk('Your trend trades returned −1R, −1R, −1R, −1R and +5R. What is the total?', '+1R', ['+5R', '−4R', '+9R'], ['That ignores the four losses.', 'That ignores the winning trade.', 'That adds the losses as gains.'], 'Add the R-multiples: −1 − 1 − 1 − 1 + 5 = +1R, a small net gain.')
    ]}
  ],
  terms: [['Mechanical system', 'A set of rules applied without discretion.'], ['Override', 'Breaking a rule because of a feeling.'], ['Signal', 'The condition that tells you to enter or exit.']],
  recap: ['Write a simple trend rule and follow it.', 'Record whipsaws and wins in R.', 'Judge your ability to follow the system.'],
  sources: [SRC.orders, SRC.risk],
  quiz: [
    q('F', 'concept', 'Breaking a trading rule because of a feeling is called what?', 'An override', ['A signal', 'A filter rule', 'A crossover'], 'Overrides undo the consistency a mechanical system depends on.'),
    q('F', 'concept', 'Where can you see a simulated share’s typical swing in TradeQuest?', 'On its company profile', ['In the glossary', 'On the lesson map', 'In your account settings'], 'Company profiles show the typical yearly swing.'),
    c('A', 'Your practice account is $70,000 with a 1% loss limit. What is the dollar limit?', 'share', [70000, 1], 'usd', [7000, 70, 1000], ok => `Take 1% of $70,000: 70,000 × 0.01 = ${ok}.`),
    c('A', 'Trades returned −1R, −1R, +3R and −1R. What is the total?', 'sum', [-1, -1, 3, -1], 'num1', [6, -3, 3], ok => `Add the R-multiples: −1 − 1 + 3 − 1 = ${ok}R.`),
    c('A', 'You made 12 practice trades at an estimated $5 each. What would costs be?', 'product', [12, 5], 'usd', [17, 600, 6], ok => `Multiply trades by the cost: 12 × $5 = ${ok}.`),
    q('A', 'scenario', 'After four whipsaws you skip the next signal, which becomes a big trend. What happened?', 'An override cost you the winner', ['Your filter worked as designed', 'The rule failed on that trade', 'Nothing important happened'], 'Skipping signals after losses often misses the trends that pay for them.'),
    q('N', 'reasoning', 'Why does a short practice test prove little about the rule?', 'A few trades are mostly luck', ['Practice prices never trend', 'Rules can’t be tested at all', 'Trend rules only work for a year'], 'Unit 68 covers how many trades are needed to judge a method.'),
    q('N', 'reasoning', 'What is the main skill this practice builds?', 'Following a system through losses', ['Predicting the next trend before it starts', 'Picking the best share by feel', 'Avoiding every whipsaw'], 'Mechanical systems only work if they are followed consistently.')
  ]
}
];

const exam = [
  x(1, 'F', 'concept', 'What does a trend follower try to catch?', 'The middle of an established move', ['The exact bottom and top of each move', 'Only overnight gaps', 'The cheapest share in a sector'], 'Trend followers enter after trends form and exit after they break.'),
  xc(1, 'A', 'You lose $150 on 6 trades and gain $700 on 2. What is the net result?', 'diff', [1400, 900], 'usd', [2300, 550, 1400], ok => `Gains are 2 × $700 = $1,400; losses are 6 × $150 = $900: 1,400 − 900 = ${ok}.`),
  xc(2, 'A', 'A share was $45 three months ago and is $54 now. What is the rate of change?', 'pctChange', [45, 54], 'pct1', [9, 16.7, 120], ok => `Divide the $9 rise by $45: 9 ÷ 45 = ${ok}.`),
  x(2, 'N', 'reasoning', 'Why compare momentum over two look-back periods?', 'A rise on both suggests a clearer trend', ['Two periods remove all noise from the signal', 'Brokers require two periods', 'One period can’t be measured'], 'Agreement between periods strengthens the trend signal.'),
  xc(3, 'A', 'Closes were $8, $9, $10, $9 and $9. What is the 5-day average?', 'ratio', [45, 5], 'usd2', [10, 8, 45], ok => `Add the closes to get $45, then divide by 5: 45 ÷ 5 = ${ok}.`),
  x(3, 'F', 'concept', 'Which market makes moving-average crossovers flip back and forth?', 'A sideways market', ['A strong uptrend', 'A steady downtrend', 'A closed market'], 'Without a trend, averages cross repeatedly.'),
  xc(4, 'A', 'A share rose 15% and the index rose 21%. What is the relative performance?', 'diff', [15, 21], 'num1', [6, 36, 0.7], ok => `Subtract the index change: 15 − 21 = ${ok} points, a laggard.`),
  x(4, 'A', 'scenario', 'Your momentum list’s top shares are all in one industry. What fits?', 'Cap the sector to avoid concentration', ['Buy them all in equal size', 'Add more from the same industry', 'Ignore sector exposure'], 'Sector caps stop one driver from dominating.'),
  xc(5, 'A', 'You buy at $90 with a stop at $84 and a $420 loss limit. How many shares fit?', 'ratio', [420, 6], 'int', [5, 2520, 426], ok => `Risk per share is $6; 420 ÷ 6 = ${ok} shares.`),
  x(5, 'N', 'reasoning', 'Why pick one entry method and stick to it?', 'Switching by feel invites mistakes', ['Methods can’t be combined by law', 'One method always wins, so mixing is wasteful', 'Brokers require one method'], 'Consistency lets you judge results and keeps emotion out.'),
  xc(6, 'A', 'You bought at $30, the peak was $46, and you exited at $41. How much did you give back?', 'diff', [46, 41], 'usd', [11, 16, 41], ok => `Subtract the exit from the peak: 46 − 41 = ${ok} given back.`),
  x(6, 'F', 'concept', 'Why do trend exits always come after the peak?', 'They wait for the trend to break', ['They are set at the peak in advance', 'Peaks are announced', 'Exits trigger at random'], 'A break can only be seen once prices have turned.'),
  xc(7, 'A', 'An account peaked at $60,000 and fell to $52,800. What is the drawdown?', 'pctChange', [60000, 52800], 'pct1', [-7.2, 13.6, -13.6], ok => `Divide the $7,200 fall by the $60,000 peak: −7,200 ÷ 60,000 = ${ok}.`),
  x(7, 'A', 'scenario', 'You’ve had seven whipsaws in a row. What should you check first?', 'Whether your sizing makes streaks survivable', ['Whether to quit for good', 'Whether to double size', 'Whether to remove stops'], 'Whipsaws are expected; sizing should allow for long streaks.'),
  xc(8, 'A', 'A share typically moves $3 a day. With a 3× stop and a $450 limit, how many shares fit?', 'ratio', [450, 9], 'int', [150, 30, 1350], ok => `The stop is 3 × 3 = $9; 450 ÷ 9 = ${ok} shares.`),
  x(8, 'N', 'reasoning', 'Why doesn’t buying equal dollar amounts give equal risk?', 'Shares swing by different amounts', ['Dollars are worth more in calm shares', 'Brokers price risk equally', 'Jumpy shares can’t fall'], 'A jumpy share moves more, so it carries more risk per dollar.'),
  x(9, 'F', 'concept', 'In a momentum reversal, which shares often fall hardest?', 'Recent leaders', ['Recent laggards', 'Cash', 'Short-term bonds'], 'Leaders with big gains can have the most room to fall.'),
  x(9, 'A', 'scenario', 'A crowded leader breaks your exit but you expect a bounce. What fits?', 'Exit as the rule says', ['Hold for the bounce', 'Buy more at the lower price to average down', 'Move the exit lower'], 'Hoping for a bounce is how reversals become large losses.'),
  xc(10, 'A', 'Trades returned −1R, +4R, −1R and −1R. What is the total?', 'sum', [-1, 4, -1, -1], 'num1', [7, -3, 4], ok => `Add the R-multiples: −1 + 4 − 1 − 1 = ${ok}R.`),
  x(10, 'N', 'reasoning', 'What does the trend-following practice mainly test?', 'Whether you can follow the system', ['Whether the rule always wins', 'Whether you can predict trends', 'Whether costs matter in a fast simulation'], 'Following rules through whipsaws is the core skill.')
];

module.exports = {unit: 64, tier: 'compact', status: 'complete', title: 'Momentum and Trend Following', lessons, exam, sources: SRC};
