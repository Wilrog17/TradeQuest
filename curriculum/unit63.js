/* Unit 63: Swing Trading Concepts (compact tier, plain-language standard). Trading block (61–69).
   Facts checked 2026-12-11 against sources already verified for earlier units:
   - Stop, stop-limit and limit orders; stops can fill away from the stop price in fast markets or gaps
     (Investor.gov, Types of Orders; FINRA, Order Up: Six Common Types of Stock Orders).
   - Higher potential return comes with higher risk (Investor.gov, Risk and return).
   Swing setups, trailing stops, R-multiples and expectancy are standard trading concepts taught as arithmetic; no
   claim is made that any setup is profitable. Earnings dates as gap events follow from the gap facts above. All
   prices, trades and results are fictional. TradeQuest practice trades are market orders only. */
const {pick} = require('./sources');
const {q, x, c, xc, chk} = require('./compact');
const SRC = pick('orders', 'finraOrders', 'risk');

const lessons = [
{
  title: 'What Swing Traders Look For', level: 'Foundational', minutes: 5,
  objectives: ['Describe a typical swing setup.', 'Explain why swings form within trends.', 'Read a simple swing on a daily chart.'],
  intro: 'Swing trading tries to catch one leg of a move, lasting a few days to a few weeks. Most swing traders look for the same basic picture: a clear trend, a pause or pullback, and signs that the trend is resuming.',
  sections: [
    {h: 'Trend, pause, resume', blocks: [
      {p: 'Prices move in waves. In an uptrend, each wave up is followed by a smaller dip, then another rise. Swing traders try to buy near the end of a dip and sell near the next peak. The basic **setup** has three parts: a **trend** in place on the daily chart, a **pullback** toward a support level or moving average, and a **trigger**, such as the price turning back up, that suggests the trend is resuming. In a downtrend, the same picture works in reverse, though selling short adds risks that this course does not cover in practice. Most learners start with long trades only.'},
      {table: {head: ['Part', 'What to look for', 'Unit'], rows: [['Trend', 'Higher highs and higher lows', '45'], ['Pullback', 'Dip to support or a moving average', '44, 47'], ['Trigger', 'Price turns up, for example closing above the prior day’s high', '48']]}}
    ]},
    {h: 'Why this works sometimes', blocks: [
      {p: 'Swing setups try to put the odds slightly in your favour by trading with the trend and entering after a dip, when risk to a nearby stop is small compared with the possible move. They don’t predict the future. Many setups fail: the pullback keeps falling, or the rise stalls early. The edge, if there is one, comes from cutting losers quickly at the stop and letting winners reach their targets, repeated over many trades. That is why swing trading depends so much on planning and discipline rather than on any single prediction being right.'},
      chk('A share made higher highs and lows for two months, then dipped to its 20-day average. What is this?', 'A possible pullback setup', ['A confirmed downtrend', 'A guaranteed winning trade', 'A reason to sell short'], ['Higher highs and higher lows describe an uptrend, not a downtrend.', 'No setup is guaranteed; many fail.', 'The trend is up, so this setup is for buying, not selling.'], 'An uptrend with a dip to support fits the pullback setup.')
    ]}
  ],
  terms: [['Setup', 'A chart pattern that meets your entry conditions.'], ['Trigger', 'The signal that tells you to enter.'], ['Leg', 'One wave of a move within a trend.']],
  recap: ['A setup has a trend, a pullback and a trigger.', 'Swing trades aim at one leg of a move.', 'Any edge comes from discipline over many trades.'],
  sources: [SRC.orders, SRC.risk],
  quiz: [
    q('F', 'concept', 'Which three parts make up a basic swing setup?', 'Trend, pullback and trigger', ['Open, close and volume', 'Earnings, debt and dividends', 'Bid, ask and spread'], 'The setup needs a trend, a dip, and a sign the trend is resuming.'),
    q('F', 'concept', 'In an uptrend, what pattern do highs and lows make?', 'Higher highs and higher lows', ['Lower highs and lower lows', 'Higher highs but steadily lower lows', 'Random highs with no pattern'], 'Rising peaks and rising dips define an uptrend.'),
    q('F', 'concept', 'What is the trigger in a swing setup?', 'The signal to enter', ['The broker’s fee on the trade', 'The target price for exit', 'The company’s earnings date'], 'The trigger tells you the trend may be resuming.'),
    c('A', 'A swing rises from $40 to $46 before pulling back. How big was the swing in percent?', 'pctChange', [40, 46], 'pct1', [6, 13, 115], ok => `Divide the $6 rise by the $40 start: 6 ÷ 40 = ${ok}.`),
    c('A', 'A pullback goes from $46 down to $43. How big is the dip in percent?', 'pctChange', [46, 43], 'pct1', [-3, 7, -7], ok => `Divide the $3 drop by the $46 peak: −3 ÷ 46 = ${ok}.`),
    q('A', 'scenario', 'A share in an uptrend dips to support, but keeps falling the next day. What fits?', 'Wait; there is no trigger yet', ['Buy now before it falls further', 'Buy twice the usual size at once', 'Sell short to catch the drop'], 'Without a turn back up, the pullback may be turning into a downtrend.'),
    q('N', 'reasoning', 'Why do swing traders prefer to trade with the trend?', 'Trends tend to continue more often than reverse', ['Trends always continue until the next earnings report', 'Trading against trends is banned', 'Trends remove the need for stops'], 'Trading with the trend tilts the odds slightly, though nothing is certain.'),
    q('N', 'reasoning', 'Where does any swing trading edge mainly come from?', 'Small losses and larger wins over many trades', ['Predicting each trade correctly with the right indicator', 'Using the most complex indicator set', 'Trading as many shares as possible'], 'Discipline in cutting losses and holding winners matters more than prediction.')
  ]
},
{
  title: 'Confirming the Trend', level: 'Foundational', minutes: 5,
  objectives: ['Use swing highs and lows to judge a trend.', 'Use a moving average as a trend filter.', 'Spot when a trend has broken.'],
  intro: 'A pullback setup only makes sense inside a real trend. Before looking for entries, swing traders check that the trend is clear, using swing points and a moving average as simple, objective tests.',
  sections: [
    {h: 'Swing points', blocks: [
      {p: 'A **swing high** is a peak with lower prices on both sides; a **swing low** is a trough with higher prices on both sides. In an uptrend, each swing high is above the last and each swing low is above the last. If a new swing low falls below the previous one, the pattern of higher lows is broken, which is an early warning that the trend may be ending. Marking the last few swing points on a daily chart in your journal gives you an objective picture, instead of a feeling that the share “looks strong”.'},
      {table: {head: ['Swing point', 'Price', 'Pattern'], rows: [['Low 1', '$40', '—'], ['High 1', '$48', '—'], ['Low 2', '$44', 'Higher low'], ['High 2', '$53', 'Higher high'], ['Low 3', '$41', 'Lower low: warning']]}}
    ]},
    {h: 'A moving-average filter', blocks: [
      {p: 'Many swing traders also use a **trend filter**, such as only taking long trades when the price is above a rising 50-day moving average. The average smooths out daily noise, as Unit 47 explained. A filter like this doesn’t pick entries; it simply keeps you out of shares that are trending down. It will sometimes keep you out of good trades and sometimes let you into bad ones, but it cuts down on fighting the main trend. Write the filter into your plan so you apply it the same way every time.'},
      chk('Swing lows were $30, then $33, and now $31. What does the latest low suggest?', 'The higher-low pattern has broken', ['The uptrend is getting stronger', 'A new uptrend has just started', 'Nothing; one lower low means very little'], ['A lower low weakens an uptrend rather than strengthening it.', 'Breaking a pattern of higher lows is a warning, not a new uptrend.', 'A broken pattern is exactly the early warning to watch.'], '$31 is below the previous low of $33, so the higher-low pattern is broken.')
    ]}
  ],
  terms: [['Swing high', 'A peak with lower prices on both sides.'], ['Swing low', 'A trough with higher prices on both sides.'], ['Trend filter', 'A rule that only allows trades in the trend’s direction.']],
  recap: ['Higher swing highs and lows define an uptrend.', 'A lower low is an early warning.', 'A moving-average filter keeps you with the trend.'],
  sources: [SRC.risk, SRC.orders],
  quiz: [
    q('F', 'concept', 'A trough with higher prices on both sides is called what?', 'A swing low', ['A swing high', 'A gap down', 'A breakout'], 'A swing low is a local bottom on the chart.'),
    q('F', 'concept', 'What does a trend filter do?', 'Keeps trades in the trend’s direction', ['Picks the exact entry price', 'Sets the target for each trade', 'Removes losing trades from the plan altogether'], 'A filter blocks trades against the main trend.'),
    c('A', 'Swing highs were $50 and $56. By how much did the high rise?', 'diff', [56, 50], 'usd', [106, 50, 56], ok => `Subtract the earlier high from the later one: $56 − $50 = ${ok}.`),
    c('A', 'A swing low of $45 follows one at $40. How much higher is it in percent?', 'pctChange', [40, 45], 'pct1', [5, 11.1, 112.5], ok => `Divide the $5 rise by $40: 5 ÷ 40 = ${ok}.`),
    q('A', 'scenario', 'Your filter allows longs only above a rising 50-day average. Price is below it. What fits?', 'No long trades in this share now', ['Buy, since it looks cheap below the line', 'Change the filter just this once', 'Buy and use a wider stop instead'], 'The filter says the trend isn’t up, so the plan says wait.'),
    q('A', 'scenario', 'Swing highs are $70, $74 and $73. What does the latest high suggest?', 'Upward momentum may be fading', ['The uptrend has clearly sped up', 'A strong breakout has started', 'The chart data must be wrong'], 'A lower high is a sign the rise may be losing strength.'),
    q('N', 'reasoning', 'Why mark swing points instead of judging a chart by eye?', 'It gives an objective view of the trend', ['Marking points makes the trend continue for longer', 'Brokers need marked charts', 'Eyes can’t read daily charts'], 'Written points stop feelings from deciding whether a trend exists.'),
    q('N', 'reasoning', 'Why will a trend filter sometimes keep you out of good trades?', 'No rule fits every situation', ['Filters are designed to lose money', 'Good trades never follow trends', 'Moving averages are always wrong'], 'Filters trade some missed winners for fewer trades against the trend.')
  ]
},
{
  title: 'Entering on Pullbacks', level: 'Applied', minutes: 5,
  objectives: ['Identify pullback zones.', 'Choose an entry trigger.', 'Calculate entry risk to a stop.'],
  intro: 'The pullback is where swing traders hope to enter. Buying during a dip, near support, keeps the distance to the stop small. The challenge is waiting for a sign that the dip is ending rather than buying blindly into a fall.',
  sections: [
    {h: 'Where to look', blocks: [
      {p: 'Pullbacks often pause near levels that mattered before: a previous swing high that has turned into **support**, a rising **moving average**, or a round number. Units 44 and 47 covered these. Swing traders mark a **pullback zone**, a price area where they would consider entering. The zone doesn’t tell you to buy; it tells you where to pay attention. A share that falls straight through the zone on heavy volume is showing weakness, not a buying chance. Waiting for the price to reach the zone, then for a trigger, avoids chasing shares that have already run up.'},
      {table: {head: ['Pullback zone', 'Why it may hold'], rows: [['Old resistance, now support', 'Buyers who missed the breakout may step in'], ['Rising 20- or 50-day average', 'Trend followers often watch it'], ['Round number like $50', 'Many orders tend to cluster there']]}}
    ]},
    {h: 'Triggers and entry risk', blocks: [
      {p: 'A common trigger is a daily close above the previous day’s high after a dip into the zone, showing buyers returning. Another is a bullish candle pattern from Unit 43. Once the trigger appears, the entry is often the next day’s open. The stop usually goes just below the pullback’s low. The gap between entry and stop is your **risk per share**. A good pullback entry keeps this small relative to the target. If the trigger only comes after the price has already bounced far from the low, the risk per share grows and the trade may no longer be worth taking.'},
      chk('You enter at $52. The pullback low was $49.50 and your stop is $49.40. What is the risk per share?', '$2.60', ['$2.50', '$49.40', '$0.10'], ['That uses the pullback low, not the stop just below it.', 'That is the stop price, not the risk.', 'That is the gap between the low and the stop.'], 'Subtract the stop from the entry: 52.00 − 49.40 = $2.60.')
    ]}
  ],
  terms: [['Pullback zone', 'A price area where an entry may be considered.'], ['Risk per share', 'The gap between entry and stop.'], ['Chasing', 'Buying after a big move, far from support.']],
  recap: ['Mark pullback zones at support or averages.', 'Wait for a trigger before entering.', 'Keep the distance to the stop small.'],
  sources: [SRC.orders, SRC.finraOrders],
  quiz: [
    q('F', 'concept', 'Buying after a big run-up, far from support, is called what?', 'Chasing', ['Pulling back', 'Rebalancing', 'Hedging'], 'Chasing raises the risk per share and the chance of buying a top.'),
    q('F', 'concept', 'Where does a swing trader usually put the stop on a pullback entry?', 'Just below the pullback’s low', ['Just above the entry price', 'At the previous swing high above the entry', 'At a round 50% below entry'], 'If the low breaks, the pullback idea has failed.'),
    c('A', 'Entry is $75 and the stop is $72.50. What is the risk per share?', 'diff', [75, 72.5], 'usd2', [72.5, 75, 147.5], ok => `Subtract the stop from the entry: 75 − 72.50 = ${ok}.`),
    c('A', 'Risk per share is $1.50 and you buy 120 shares. What is the total risk?', 'product', [1.5, 120], 'usd', [121.5, 80, 1800], ok => `Multiply risk per share by shares: 1.50 × 120 = ${ok}.`),
    q('A', 'scenario', 'A share falls straight through your pullback zone on heavy volume. What fits?', 'Stand aside; this shows weakness', ['Buy more, since it is cheaper now', 'Move the zone lower and buy at once', 'Buy with no stop to give it room'], 'A sharp break through support suggests sellers are in control.'),
    q('A', 'scenario', 'The trigger appears only after the price has bounced 8% off the low. What is the issue?', 'The risk per share is now much larger', ['The trade has become much safer', 'The target has moved further away', 'There is no issue with a late trigger'], 'A stop below the low is now far away, so the reward-to-risk may be poor.'),
    q('N', 'reasoning', 'Why wait for a trigger instead of buying as soon as price reaches the zone?', 'The dip may still be continuing', ['Zones always fail the first time', 'Triggers guarantee the trade works', 'Brokers block early entries'], 'A trigger is evidence that buyers have returned.'),
    q('N', 'reasoning', 'Why can old resistance become support?', 'Buyers who missed it may step in there', ['Exchanges set support levels', 'Prices rarely fall below an old high once broken', 'Resistance always becomes support'], 'Traders remember the level and may act on it again.')
  ]
},
{
  title: 'Setting Stops and Targets', level: 'Applied', minutes: 5,
  objectives: ['Place a stop where the idea is proven wrong.', 'Set a target near resistance.', 'Express results in R-multiples.'],
  intro: 'Every swing trade needs two exits planned before entry: a stop for when the idea is wrong and a target for when it works. Measuring results in units of risk, called R, makes trades of different sizes easy to compare.',
  sections: [
    {h: 'Where to exit', blocks: [
      {p: 'The stop goes where the trade idea is clearly wrong, usually just below the pullback low. Placing it at a random distance, or where the loss would “feel OK”, ignores what the chart is saying. The target often goes near the next **resistance**, such as the previous swing high, because that is where sellers appeared last time. If the target is too close to the entry compared with the stop, the trade isn’t worth taking. Both exits go in your journal before you buy. Changing them during the trade, especially moving a stop further away, is a common way small losses become large ones.'},
      {table: {head: ['Exit', 'Typical place', 'Purpose'], rows: [['Stop', 'Just below the pullback low', 'Limit the loss when wrong'], ['Target', 'Near the previous swing high', 'Take profit before sellers return'], ['Time exit', 'After a set number of days', 'Free up money if nothing happens']]}}
    ]},
    {h: 'Thinking in R', blocks: [
      {p: 'Traders often measure results in **R**, where 1R is the amount risked on the trade. If you risk $200 and lose it, that is −1R. If you make $500, that is +2.5R. This lets you compare trades of any size: a +2R trade is equally good whether you risked $50 or $500. Planning in R also makes reward-to-risk clear. A target 3 times as far from entry as the stop is a 3R target. Over many trades, the average R per trade shows whether your method is working, before costs, regardless of how position sizes changed.'},
      chk('You risked $150 on a trade and made $375. What is the result in R?', '+2.5R', ['+375R', '+1.5R', '+0.4R'], ['R is the gain divided by the risk, not the gain itself.', 'That subtracts instead of dividing.', 'That divides risk by gain, the wrong way round.'], 'Divide the gain by the risk: 375 ÷ 150 = 2.5R.')
    ]}
  ],
  terms: [['R', 'The amount risked on a trade, used as a unit.'], ['R-multiple', 'A trade’s result divided by its risk.'], ['Time exit', 'Leaving a trade after a set time if nothing happens.']],
  recap: ['Stop where the idea is proven wrong.', 'Target near the next resistance.', 'Measure results in R to compare trades.'],
  sources: [SRC.orders, SRC.finraOrders],
  quiz: [
    q('F', 'concept', 'In trading, what does 1R mean?', 'The amount risked on a trade', ['One round trip of a trade', 'One percent of the whole trading account', 'One day of holding a trade'], 'R is the planned loss if the stop is hit.'),
    q('F', 'concept', 'Where is a swing target often placed?', 'Near the next resistance', ['Just below the entry price', 'At the pullback’s low point', 'At double the share price'], 'Sellers appeared at resistance before, so gains may stall there.'),
    c('A', 'You risked $200 and lost $200. What is the result in R?', 'ratio', [-200, 200], 'num1', [1, -200, 0], ok => `Divide the result by the risk: −200 ÷ 200 = ${ok}R.`),
    c('A', 'You risked $80 and made $240. What is the result in R?', 'ratio', [240, 80], 'num1', [160, 0.3, 320], ok => `Divide the gain by the risk: 240 ÷ 80 = ${ok}R.`),
    c('A', 'Entry $30, stop $28.50. Where is a 3R target?', 'sum', [30, 4.5], 'usd2', [33, 31.5, 34], ok => `Risk is $1.50; 3 × 1.50 = $4.50 above entry gives ${ok}.`),
    q('A', 'scenario', 'Mid-trade, price nears your stop and you want to move it lower. What fits?', 'Keep the stop where the plan put it', ['Move it lower to give the trade room', 'Remove the stop until price recovers', 'Double the position to average down'], 'Moving a stop further away turns a planned small loss into a larger one.'),
    q('N', 'reasoning', 'Why measure results in R rather than dollars?', 'It compares trades of any size fairly', ['Brokers report results in R', 'R removes trading costs', 'Dollar results are not shown in most accounts'], 'A +2R trade is equally good whatever the position size.'),
    q('N', 'reasoning', 'Why might a trader use a time exit?', 'To free money when a trade goes nowhere', ['To avoid all overnight and weekend risk entirely', 'To guarantee the target is hit', 'Because stops stop working'], 'A stalled trade ties up money and attention that could be used elsewhere.')
  ]
},
{
  title: 'Managing an Open Trade', level: 'Applied', minutes: 5,
  objectives: ['Explain trailing stops.', 'Describe taking partial profits.', 'Calculate a locked-in gain.'],
  intro: 'Once a swing trade moves in your favour, you face a new question: how to protect the gain without cutting the winner short. Trailing stops and partial profits are two common, rule-based answers.',
  sections: [
    {h: 'Trailing the stop', blocks: [
      {p: 'A **trailing stop** moves up as the price rises, but never down. One simple method is to raise the stop to just below each new swing low as the trend continues. Another is to raise it to the entry price once the trade has gained 1R, so the worst case becomes breaking even, before costs and gaps. Trailing stops let winners run while protecting part of the gain. The trade-off is that a stop trailed too closely can be hit by an ordinary dip just before the next leg up. In TradeQuest, you note the new stop in your journal and act on it yourself.'},
      {table: {head: ['Day', 'Price', 'New swing low', 'Stop'], rows: [['Entry', '$50', '—', '$47'], ['Day 4', '$54', '$51', '$50.90'], ['Day 8', '$58', '$55', '$54.90'], ['Day 10', 'Falls to $54.90', '—', 'Exit']]}}
    ]},
    {h: 'Partial profits', blocks: [
      {p: 'Some traders sell part of a position at a first target, such as 2R, and keep the rest with a trailing stop. This locks in some gain while keeping a chance of a bigger move. It also makes the trade easier to hold emotionally. The cost is that if the move continues strongly, you earn less than if you had held everything. Neither approach is right for everyone. What matters is that your plan states the method in advance, so you don’t make it up during the trade when fear or greed is high.'},
      chk('In the table you bought at $50 and exited at $54.90. What is the gain per share?', '$4.90', ['$8.00', '$3.90', '$4.10'], ['That uses the $58 high, not the exit price.', 'That uses the $51 swing low, not the entry.', 'That uses the $50.90 stop, not the entry.'], 'Subtract the entry from the exit: 54.90 − 50.00 = $4.90.')
    ]}
  ],
  terms: [['Trailing stop', 'A stop that moves up with the price but never down.'], ['Break-even stop', 'A stop moved to the entry price.'], ['Partial profit', 'Selling part of a position at a target.']],
  recap: ['Trailing stops protect gains as prices rise.', 'Partial profits lock in some gain.', 'Decide the method before entering.'],
  sources: [SRC.orders, SRC.finraOrders],
  quiz: [
    q('F', 'concept', 'Which way does a trailing stop move?', 'Up with the price, never down', ['Down with the price, never up', 'Both ways with every price move', 'It stays fixed after entry'], 'It ratchets up to protect gains as a long trade rises.'),
    q('F', 'concept', 'Moving the stop to the entry price creates what?', 'A break-even stop', ['A stop-limit order', 'A partial profit', 'A wider stop'], 'If hit, the trade closes near break-even, before costs and gaps.'),
    c('A', 'You bought at $40 and trail the stop to $44.50. What gain is protected per share, before gaps?', 'diff', [44.5, 40], 'usd2', [44.5, 84.5, 40], ok => `Subtract the entry from the stop: 44.50 − 40 = ${ok}.`),
    c('A', 'You hold 200 shares and sell half at a $3 gain. How much profit is locked in?', 'product', [100, 3], 'usd', [600, 3, 103], ok => `Half of 200 is 100 shares, so the locked-in profit is 100 × $3 = ${ok}.`),
    q('A', 'scenario', 'You trail the stop one cent below each day’s low and keep getting stopped out early. What fits?', 'Trail below swing lows, not daily lows', ['Trail even closer to each day’s low', 'Remove the stop once you are in profit', 'Switch to no exit rules at all'], 'A stop trailed too tightly gets hit by ordinary dips.'),
    q('A', 'scenario', 'A trade has gained 1R and your plan says move to break-even. What fits?', 'Raise the stop to the entry price', ['Leave the stop where it was', 'Lower the stop a little to give the trade more room', 'Sell everything at once'], 'Following the plan protects you from turning a winner into a loser.'),
    q('N', 'reasoning', 'What is the main cost of taking partial profits?', 'Smaller gains if the move keeps going', ['Higher losses on every trade', 'You can no longer use stops', 'Brokers charge a special fee'], 'Selling part early gives up some of a large move in return for certainty.'),
    q('N', 'reasoning', 'Why decide how to manage winners before entering?', 'Emotions run high during the trade', ['Rules can’t be set later', 'Brokers need the method first', 'Planning ahead guarantees bigger winning trades'], 'Decisions made in the moment are driven by fear and greed.')
  ]
},
{
  title: 'Earnings and Other Events', level: 'Applied', minutes: 5,
  objectives: ['Explain why earnings reports cause gaps.', 'Choose how to handle trades over events.', 'Calculate an event gap’s effect.'],
  intro: 'Company earnings reports, big economic releases and other scheduled events can move prices sharply overnight. Swing trades often last long enough to run into them, so planning for events is part of the job.',
  sections: [
    {h: 'Why events matter', blocks: [
      {p: 'Companies report results each quarter, usually before the market opens or after it closes. If the results differ from expectations, the next price can gap far from the last one, as Unit 39 described. A stop can’t protect against that, because it fills at the first available price after the gap. Other events, such as major economic data or central bank decisions, can move whole markets. Swing traders usually check an **earnings calendar** before entering and note any event dates that fall inside the planned holding period.'},
      {table: {head: ['Option', 'Effect', 'Trade-off'], rows: [['Exit before the event', 'Avoids the gap', 'May miss a good move'], ['Hold with a smaller size', 'Limits the damage', 'Smaller gain if it works'], ['Hold full size', 'Full exposure', 'Gap could far exceed 1R']]}}
    ]},
    {h: 'Planning for gaps', blocks: [
      {p: 'A simple rule is to avoid holding swing trades through earnings unless your plan says otherwise. If you choose to hold, size the position so that a large gap would still be acceptable. For example, if similar reports have moved the share 10%, ask what a 10% gap against you would cost, not just the loss to your stop. Writing event dates next to each trade in your journal makes this automatic. Unexpected events can still happen, which is one more reason to keep sizes modest across all trades.'},
      chk('You hold 150 shares at $40 into earnings. The share gaps down 10%. About what is the loss?', '$600', ['$400', '$60', '$6,000'], ['That would be a $2.67 drop, not 10%.', 'That is 1% of the position, not 10%.', 'That is the whole position value.'], 'The position is $6,000; 10% of that is $600.')
    ]}
  ],
  terms: [['Earnings calendar', 'A list of dates when companies report results.'], ['Event risk', 'The risk of a sharp move around a scheduled event.'], ['Gap', 'A jump in price between one trade and the next.']],
  recap: ['Earnings and big events can gap prices.', 'Stops can’t protect against gaps.', 'Exit, size down or plan for the gap.'],
  sources: [SRC.orders, SRC.risk],
  quiz: [
    q('F', 'concept', 'When do companies usually release earnings?', 'Before the open or after the close', ['Only during regular trading hours, at midday', 'Only at weekends and holidays', 'Once every five years'], 'Releases outside trading hours often lead to gaps at the next open.'),
    q('F', 'concept', 'A list of company reporting dates is called what?', 'An earnings calendar', ['An order book', 'A dividend schedule', 'A trading journal'], 'It shows which events fall inside a planned trade.'),
    c('A', 'You hold 200 shares at $25 and the share gaps down 12%. What is the loss?', 'share', [5000, 12], 'usd', [500, 2400, 5000], ok => `The position is $5,000; 12% of that is ${ok}.`),
    c('A', 'Your stop risk is $150, but a 10% gap on an $8,000 position is possible. What could the gap cost?', 'share', [8000, 10], 'usd', [150, 80, 950], ok => `Take 10% of $8,000: 8,000 × 0.10 = ${ok}.`),
    q('A', 'scenario', 'Your swing trade is up 1.5R and earnings are tomorrow. Your plan says avoid earnings. What fits?', 'Exit before the report', ['Hold, since it is already winning', 'Add more before the report', 'Remove the stop for the night'], 'The rule avoids a gap that could wipe out the gain and more.'),
    q('A', 'scenario', 'You want to hold through earnings. What is a sensible step?', 'Size so a large gap is acceptable', ['Use your normal size and a tight stop', 'Double your size to make it count', 'Rely on the stop to cap the loss'], 'Gaps can skip past stops, so size is the real protection.'),
    q('N', 'reasoning', 'Why can a gap loss exceed 1R?', 'The stop fills at the gapped price', ['R doubles on earnings days', 'Brokers add an event fee', 'Gaps only happen in rising markets'], 'If the price opens far below the stop, the fill is far below it too.'),
    q('N', 'reasoning', 'Why note event dates next to each trade?', 'So event risk is planned, not a surprise', ['Events always help swing trades', 'Brokers need the dates', 'It lowers the spread'], 'A written date forces a decision before the event arrives.')
  ]
},
{
  title: 'Win Rate, Payoff and Expectancy', level: 'Applied', minutes: 5,
  objectives: ['Calculate win rate and average win and loss.', 'Calculate expectancy per trade.', 'Explain why both win rate and payoff matter.'],
  intro: 'A method’s results depend on two things: how often it wins and how big the wins are compared with the losses. Expectancy combines both into a single number that shows the average result per trade.',
  sections: [
    {h: 'Two numbers', blocks: [
      {p: 'Your **win rate** is the share of trades that make money. Your **payoff** compares the average win with the average loss. A method that wins 70% of the time can still lose money if its wins are small and its losses large. A method that wins only 35% of the time can make money if its wins are three times its losses. Neither number means much alone. Beginners often chase a high win rate by taking small profits quickly and holding losers, which produces exactly the bad combination: frequent small wins and occasional large losses.'},
      {table: {head: ['Method', 'Win rate', 'Average win', 'Average loss', 'Expectancy'], rows: [['A', '70%', '$50', '$150', '−$10'], ['B', '35%', '$300', '$100', '+$40'], ['C', '50%', '$100', '$100', '$0']]}}
    ]},
    {h: 'Expectancy', blocks: [
      {p: '**Expectancy** is the average result per trade: (win rate × average win) minus (loss rate × average loss). For method B, that is 0.35 × $300 − 0.65 × $100 = $105 − $65 = $40 per trade, before costs. A positive expectancy means the method made money on average in the trades you measured; a negative one means it lost. Costs come off each trade, so a small positive expectancy can turn negative once spreads and fees are included. Expectancy measured from a few trades is unreliable; you need many trades before the number means much, as Unit 68 explains.'},
      chk('A method wins 40% of trades (average $250) and loses 60% (average $100). What is the expectancy?', '+$40 a trade', ['+$150 a trade', '−$40 a trade', '+$100 a trade'], ['That subtracts the average loss from the average win.', 'The wins outweigh the losses here, so it is positive.', 'That counts only the wins.'], '0.40 × 250 − 0.60 × 100 = 100 − 60 = $40 a trade.')
    ]}
  ],
  terms: [['Win rate', 'The share of trades that make money.'], ['Payoff', 'Average win compared with average loss.'], ['Expectancy', 'The average result per trade.']],
  recap: ['Win rate alone can mislead.', 'Payoff compares wins with losses.', 'Expectancy combines both, before costs.'],
  sources: [SRC.risk, SRC.orders],
  quiz: [
    q('F', 'concept', 'The share of trades that make money is called what?', 'The win rate', ['The payoff ratio', 'The expectancy', 'The cost hurdle'], 'Win rate counts how often trades win, not how much.'),
    q('F', 'concept', 'What does expectancy measure?', 'The average result per trade', ['The largest single win', 'The number of trades made', 'The chance that the next trade is a winner'], 'It combines how often and how much you win and lose.'),
    c('A', 'You won 9 of 25 trades. What is the win rate?', 'pctOf', [9, 25], 'pct1', [9, 64, 277.8], ok => `Divide winning trades by all trades: 9 ÷ 25 = ${ok}.`),
    c('A', 'Win rate 50%, average win $180, average loss $120. What is the expectancy?', 'expected', [[[0.5, 180], [0.5, -120]]], 'usd', [60, 150, 300], ok => `0.5 × 180 − 0.5 × 120 = 90 − 60 = ${ok} a trade.`),
    c('A', 'Win rate 75%, average win $40, average loss $200. What is the expectancy?', 'expected', [[[0.75, 40], [0.25, -200]]], 'usd', [30, -160, 50], ok => `0.75 × 40 − 0.25 × 200 = 30 − 50 = ${ok} a trade.`),
    q('A', 'scenario', 'Your method wins 80% of the time but loses money overall. What is the likely cause?', 'Losses are much bigger than wins', ['The win rate is far too high to work', 'Costs are always zero in practice', 'The method has too few losing trades'], 'Frequent small wins can be wiped out by occasional large losses.'),
    q('N', 'reasoning', 'Why can a 35% win rate still make money?', 'Wins can be much bigger than losses', ['Low win rates always profit', 'A low win rate means losses are always small', 'Win rates don’t affect results'], 'If wins are three times losses, fewer wins can still come out ahead.'),
    q('N', 'reasoning', 'Why can a small positive expectancy be misleading?', 'Costs per trade may turn it negative', ['Expectancy only counts the winning trades', 'Expectancy ignores win rates', 'Small numbers can’t be positive'], 'Spreads and fees come off every trade, so a thin edge can vanish.')
  ]
},
{
  title: 'Common Swing Trading Mistakes', level: 'Applied', minutes: 5,
  objectives: ['Recognise frequent swing trading errors.', 'Link each error to a rule that prevents it.', 'Calculate the cost of a moved stop.'],
  intro: 'Most swing trading losses come from a short list of repeated mistakes, not from bad luck. Knowing them in advance, and having a rule for each, is one of the cheapest ways to protect your account.',
  sections: [
    {h: 'The usual suspects', blocks: [
      {p: '**Moving the stop** further away when price gets close, which turns a small planned loss into a large one. **Chasing** a share after a big run, far from support. **Cutting winners early** to feel safe, which lowers the payoff. **Ignoring events** like earnings. **Over-trading**: taking weak setups because you want action. **Too many open trades** at once, often all in the same sector, so one piece of news hits them all. **Sizing by feel** instead of from the stop and loss limit. Each mistake usually comes from emotion, and each has a simple rule that can prevent it.'},
      {table: {head: ['Mistake', 'Preventing rule'], rows: [['Moving the stop away', 'Stops only move up, never down'], ['Chasing', 'Enter only in the pullback zone'], ['Cutting winners early', 'Exit at target or trailing stop'], ['Ignoring earnings', 'Check the calendar before entry'], ['Too many trades', 'Max open trades and one per sector']]}}
    ]},
    {h: 'The cost of one bad habit', blocks: [
      {p: 'Moving a stop is worth looking at closely. Suppose your plan risks $1 a share on 200 shares, $200 in total. When price nears the stop, you move it down another $2. If that stop is then hit, you lose $600, three times the planned risk. A few trades like this can wipe out many planned winners. The fix is mechanical: write the stop before entry, and allow it to move only toward the price, never away. A rule you never break is easier to follow than one you sometimes bend.'},
      chk('You planned $1 of risk on 300 shares, then moved the stop $1.50 lower and it was hit. What did you lose?', '$750', ['$300', '$450', '$1,500'], ['That is only the original plan.', 'That is only the extra amount.', 'That uses $5 a share.'], 'Total risk became $2.50 a share: 300 × 2.50 = $750.')
    ]}
  ],
  terms: [['Over-trading', 'Taking weak setups out of a wish for action.'], ['Sector clustering', 'Several open trades in the same industry.'], ['Mechanical rule', 'A rule applied the same way every time.']],
  recap: ['A few repeated mistakes cause most losses.', 'Each mistake has a preventing rule.', 'Stops move toward price, never away.'],
  sources: [SRC.orders, SRC.risk],
  quiz: [
    q('F', 'concept', 'Which rule prevents moving a stop away from the price?', 'Stops only move up, never down', ['Stops move with every price tick', 'Stops are set after entry', 'Stops are optional in calm markets'], 'A one-way stop stops small losses growing.'),
    q('F', 'concept', 'Holding four trades in the same sector at once is an example of what?', 'Sector clustering', ['Diversification across markets', 'Rebalancing toward targets', 'Dollar-cost averaging'], 'One sector news event can hit all four trades.'),
    c('A', 'You planned $0.80 risk on 250 shares. What was the planned loss?', 'product', [0.8, 250], 'usd', [250.8, 312, 2000], ok => `Multiply risk per share by shares: 0.80 × 250 = ${ok}.`),
    c('A', 'A moved stop turned a planned $150 loss into $450. How many times the plan is that?', 'ratio', [450, 150], 'num1', [300, 0.3, 600], ok => `Divide the actual loss by the planned loss: 450 ÷ 150 = ${ok}.`),
    q('A', 'scenario', 'You take a weak setup because you haven’t traded all week. What is this?', 'Over-trading out of a wish for action', ['A disciplined use of your rules', 'A sensible way to stay sharp', 'A sensible way to stay sharp between trades'], 'Weak setups taken for activity lower your expectancy.'),
    q('A', 'scenario', 'Three open trades are all chip makers. News hits the sector. What is likely?', 'All three move against you together', ['They offset each other completely', 'Only one of them is affected', 'Sector news can’t move shares'], 'Clustered trades behave like one big position.'),
    q('N', 'reasoning', 'Why does cutting winners early hurt results?', 'It lowers the average win', ['It raises the average loss', 'It increases trading costs only', 'It has no effect on expectancy'], 'Smaller wins reduce the payoff side of expectancy.'),
    q('N', 'reasoning', 'Why is a rule you never break easier to follow?', 'There is no decision to argue with', ['Rules are enforced by brokers', 'Unbroken rules always lead to profitable trades', 'It guarantees profit'], 'Exceptions invite more exceptions, especially under stress.')
  ]
},
{
  title: 'A Swing Trading Checklist', level: 'Applied', minutes: 5,
  objectives: ['Build a pre-trade checklist.', 'Use it to accept or reject setups.', 'Record each decision.'],
  intro: 'Pilots and surgeons use checklists because they catch errors that skill alone misses. A short swing trading checklist turns the ideas from this unit into a routine you follow before every trade.',
  sections: [
    {h: 'The checklist', blocks: [
      {p: 'Before each trade, answer these questions in your journal. **Trend:** Is the daily trend up, with higher highs and lows, and does my filter allow longs? **Pullback:** Is the price in my pullback zone? **Trigger:** Has my entry signal appeared? **Stop:** Where is the idea proven wrong? **Target:** Is the reward at least twice the risk? **Size:** Does the position fit my loss limit? **Events:** Is there earnings or major news in the holding period? **Exposure:** Do I already have a trade in this sector or too many open? A setup must pass every item. If one fails, skip the trade.'},
      {table: {head: ['Check', 'Pass example', 'Fail example'], rows: [['Trend', 'Higher lows, above 50-day', 'Lower low just formed'], ['Ratio', '2.5 to 1', '1 to 1'], ['Events', 'Earnings in 6 weeks', 'Earnings in 2 days'], ['Exposure', 'No other tech trade', 'Two tech trades open']]}}
    ]},
    {h: 'Using it honestly', blocks: [
      {p: 'A checklist only works if you follow it when you want the trade. The temptation is to bend a rule because the chart “looks great”. Mark each item yes or no, and never enter with a no. Count how many setups you rejected each week; a healthy number of rejections shows the checklist is doing its job. Review the list monthly. If an item never makes a difference, consider dropping it; if a mistake keeps slipping through, add an item. Keep the list short enough to finish in two minutes, or you will start skipping it.'},
      chk('A setup passes every check except the reward-to-risk, which is 1.2 to 1. What does the checklist say?', 'Skip the trade', ['Take it, since most checks pass', 'Take it with half size', 'Move the target to fix the ratio'], ['Every item must pass; one fail means no trade.', 'A smaller size doesn’t fix a poor ratio.', 'Moving the target without a reason is bending the rule.'], 'Any failed item means the setup doesn’t qualify.')
    ]}
  ],
  terms: [['Checklist', 'A fixed list of conditions a trade must meet.'], ['Rejection', 'A setup you skip because it fails a check.'], ['Exposure', 'How much of your account is tied to one risk.']],
  recap: ['Check trend, zone, trigger, stop, target, size, events, exposure.', 'Every item must pass.', 'Count rejections and review monthly.'],
  sources: [SRC.orders, SRC.risk],
  quiz: [
    q('F', 'concept', 'What should you do if any checklist item fails?', 'Skip the trade', ['Take it with a bigger size', 'Take it if the chart looks good', 'Change the item to pass'], 'Every item must pass for a setup to qualify.'),
    q('F', 'concept', 'Why should a trading checklist take only about two minutes?', 'So you actually finish it every time', ['Brokers limit checklist length', 'Short lists make every trade a winner', 'Long lists are not allowed'], 'A list too long to finish quickly will start being skipped.'),
    c('A', 'You saw 20 setups this month and rejected 14. What share did you reject?', 'pctOf', [14, 20], 'pct1', [14, 30, 142.9], ok => `Divide rejections by setups: 14 ÷ 20 = ${ok}.`),
    c('A', 'Entry $64, stop $62, target $67. What is the reward-to-risk ratio?', 'ratio', [3, 2], 'num1', [2, 3, 0.7], ok => `Reward is $67 − $64 = $3 and risk is $64 − $62 = $2: 3 ÷ 2 = ${ok} to 1.`),
    q('A', 'scenario', 'A great-looking chart has earnings in two days, which your checklist forbids. What fits?', 'Skip it or wait until after the report', ['Take it, since the chart is great', 'Take it with no stop', 'Remove the earnings rule'], 'The event check exists for exactly this situation.'),
    q('A', 'scenario', 'A mistake keeps slipping past your checklist. What fits the monthly review?', 'Add an item that catches it', ['Stop using the checklist', 'Make every item optional', 'Ignore the mistake'], 'The checklist should evolve to cover repeated errors.'),
    q('N', 'reasoning', 'Why is a healthy number of rejections a good sign?', 'It shows the checklist filters weak setups', ['It means the market is broken', 'It lowers your costs to zero', 'More rejections mean the next trade must win'], 'If you never reject anything, the checklist isn’t doing its job.'),
    q('N', 'reasoning', 'Why do checklists help experienced people too?', 'They catch errors that skill misses', ['Experts are worse than beginners', 'Checklists replace the need for skill and practice', 'They are required by law'], 'Even skilled people slip under time pressure or emotion.')
  ]
},
{
  title: 'Practice: Three Swing Trades', level: 'Applied', minutes: 5,
  objectives: ['Plan three swing trades in TradeQuest.', 'Manage them with written exits.', 'Review results in R.'],
  intro: 'In this practice, you will plan and manage three swing trades on simulated shares. The focus is on following the checklist and recording everything in R, not on making the biggest practice profit.',
  sections: [
    {h: 'Plan and enter', blocks: [
      {p: 'Open a company profile in TradeQuest and look at its price chart. Find a share that has been rising, with a recent dip. Run the checklist from Lesson 9. If it passes, write down the entry, stop, target, ratio, size and any event dates, then buy with a market order. Set a loss limit, for example 1% of the practice account per trade, and size from your stop. Repeat until you have three trades, or fewer if setups fail the checklist. Simulated prices move faster than real ones in TradeQuest, so a “swing” may take minutes or hours rather than days.'},
      {table: {head: ['Trade', 'Entry', 'Stop', 'Target', 'Risk (1R)', 'Result (R)'], rows: [['1', '', '', '', '', ''], ['2', '', '', '', '', ''], ['3', '', '', '', '', '']]}}
    ]},
    {h: 'Manage and review', blocks: [
      {p: 'Check each trade at set times. If the price reaches your stop, sell with a market order. If it reaches the target, sell, or take partial profits and trail the rest, as your plan says. Record each result in R. When all three are closed, add up the R-multiples and estimated costs. Then score yourself on process: did each trade pass the checklist, were stops kept, were exits followed? Three trades say almost nothing about whether the method works, but they show you how the routine feels. Write one improvement for your next round.'},
      chk('Your three trades returned +2R, −1R and −1R. What is the total in R?', '0R', ['+4R', '−2R', '+2R'], ['That adds the losses as gains.', 'That leaves out the winning trade.', 'That counts only the winner.'], '2 − 1 − 1 = 0R, roughly break-even before costs.')
    ]}
  ],
  terms: [['Practice round', 'A small set of trades used to rehearse a routine.'], ['Process score', 'How well you followed your rules.'], ['Total R', 'The sum of R-multiples across trades.']],
  recap: ['Plan each trade with the checklist.', 'Act on stops and targets yourself.', 'Review in R and score the process.'],
  sources: [SRC.orders, SRC.risk],
  quiz: [
    q('F', 'concept', 'Where can you see a share’s price chart in TradeQuest?', 'On its company profile', ['In the lesson glossary', 'In your journal notes', 'On the achievements page'], 'Company profiles show the simulated price chart.'),
    q('F', 'concept', 'Why do practice swings in TradeQuest happen faster than real ones?', 'Simulated prices move faster', ['Practice uses larger orders that move prices', 'Practice trades are larger', 'Swings are always fast'], 'The simulation speeds up price movement for learning.'),
    c('A', 'You risked $400 and made $1,000. What is the result in R?', 'ratio', [1000, 400], 'num1', [600, 0.4, 4], ok => `Divide the gain by the risk: 1,000 ÷ 400 = ${ok}R.`),
    c('A', 'Your practice account is $90,000 with a 1% loss limit. Stop is $3 away. How many shares fit?', 'ratio', [900, 3], 'int', [30, 2700, 3000], ok => `The limit is $900; 900 ÷ 3 = ${ok} shares.`),
    c('A', 'Trades returned +3R, −1R, +1R and −1R. What is the total?', 'sum', [3, -1, 1, -1], 'num1', [6, 4, -2], ok => `Add the R-multiples together: 3 − 1 + 1 − 1 = ${ok}R.`),
    q('A', 'scenario', 'Only one share passed your checklist today. What fits?', 'Make one trade, not three', ['Force two more trades to reach three', 'Relax the checklist to find more', 'Skip the checklist for the others'], 'The checklist decides how many trades qualify.'),
    q('N', 'reasoning', 'Why score the process, not just the profit?', 'Three trades say little about the method', ['Profit doesn’t matter in trading', 'Process guarantees profit', 'Brokers score your process'], 'Small samples are mostly luck; rule-following is the skill.'),
    q('N', 'reasoning', 'Why record results in R in practice?', 'It lets you compare trades of any size', ['R is required by the app', 'Dollars are not shown', 'R makes losing trades look smaller than they are'], 'R makes results comparable as sizes and prices change.')
  ]
}
];

const exam = [
  x(1, 'F', 'concept', 'What does a swing trader usually wait for in an uptrend before buying?', 'A pullback and a trigger', ['A new all-time high', 'An earnings report', 'A downtrend to begin'], 'The setup is a dip within the trend and a sign it is resuming.'),
  xc(1, 'A', 'A swing rose from $60 to $69. How big was it in percent?', 'pctChange', [60, 69], 'pct1', [9, 13, 115], ok => `Divide the $9 rise by $60: 9 ÷ 60 = ${ok}.`),
  x(2, 'F', 'concept', 'Which pattern warns that an uptrend may be ending?', 'A lower swing low', ['A higher swing low', 'A higher swing high', 'A rising moving average'], 'Breaking the pattern of higher lows is an early warning.'),
  x(2, 'N', 'reasoning', 'Why use a moving-average trend filter?', 'It keeps you from fighting the main trend', ['It picks perfect entries', 'It removes all losing trades', 'It sets the exact target for every trade'], 'The filter blocks trades against the larger trend.'),
  xc(3, 'A', 'Entry is $48.20 and the stop is $46.70. What is the risk per share?', 'diff', [48.2, 46.7], 'usd2', [46.7, 48.2, 94.9], ok => `Subtract the stop from the entry: 48.20 − 46.70 = ${ok}.`),
  x(3, 'A', 'scenario', 'A share has run 15% above your pullback zone. What fits?', 'Don’t chase; wait for a new setup', ['Buy now before it rises more', 'Buy with a wider stop', 'Buy double size'], 'Chasing far from support raises risk per share.'),
  xc(4, 'A', 'You risked $250 and made $625. What is the result in R?', 'ratio', [625, 250], 'num1', [375, 0.4, 3], ok => `Divide the gain by the risk: 625 ÷ 250 = ${ok}R.`),
  xc(4, 'A', 'Entry $50, stop $48. Where is a 2.5R target?', 'sum', [50, 5], 'usd2', [52.5, 54, 57.5], ok => `Risk is $2; 2.5 × 2 = $5 above entry gives ${ok}.`),
  x(5, 'F', 'concept', 'Which way may a trailing stop move on a long trade?', 'Only up', ['Only down', 'Up or down', 'It can’t move'], 'It moves up to protect gains and never down.'),
  xc(5, 'A', 'You hold 300 shares and sell a third at a $4 gain. How much is locked in?', 'product', [100, 4], 'usd', [1200, 304, 4], ok => `A third of 300 is 100 shares, so 100 × $4 = ${ok} is locked in.`),
  x(6, 'N', 'reasoning', 'Why can’t a stop protect a swing trade from an earnings gap?', 'It fills at the first price after the gap', ['Stops are cancelled for earnings', 'Earnings only lift prices', 'Brokers pause stops at night'], 'Gaps skip the stop price entirely, so the fill comes at the gapped price.'),
  xc(6, 'A', 'You hold 400 shares at $20 and they gap down 8%. What is the loss?', 'share', [8000, 8], 'usd', [160, 800, 1600], ok => `The position is $8,000; 8% of that is ${ok}.`),
  xc(7, 'A', 'Win rate 40%, average win $300, average loss $150. What is the expectancy?', 'expected', [[[0.4, 300], [0.6, -150]]], 'usd', [150, 120, 210], ok => `0.4 × 300 − 0.6 × 150 = 120 − 90 = ${ok} a trade.`),
  x(7, 'F', 'concept', 'Why can a high win rate still lose money?', 'Average losses may be far bigger than wins', ['High win rates always profit', 'Costs never matter', 'Wins are taxed away'], 'Payoff matters as much as how often you win.'),
  x(8, 'A', 'scenario', 'Price nears your stop and you’re tempted to lower it. What fits?', 'Keep it; stops move only toward price', ['Lower it to give room', 'Remove it for now', 'Average down instead to lower the cost'], 'Moving a stop away turns small losses into large ones.'),
  xc(8, 'A', 'A moved stop turned a planned $120 loss into $360. How many times the plan is that?', 'ratio', [360, 120], 'num1', [240, 0.3, 480], ok => `Divide the actual loss by the planned loss: 360 ÷ 120 = ${ok}.`),
  x(9, 'F', 'concept', 'How many checklist items may fail before you skip a trade?', 'One', ['Two', 'Half of them', 'None; you can override'], 'Any single failed item disqualifies the setup under the checklist.'),
  x(9, 'N', 'reasoning', 'Why count how many setups you reject?', 'It shows the checklist is filtering', ['Rejections lower costs', 'Brokers track rejections', 'More rejections always raise your win rate'], 'Regular rejections mean weak setups are being kept out.'),
  xc(10, 'A', 'Trades returned +2.5R, −1R and +0.5R. What is the total?', 'sum', [2.5, -1, 0.5], 'num1', [4, 1, 3], ok => `Add the R-multiples together: 2.5 − 1 + 0.5 = ${ok}R.`),
  x(10, 'N', 'reasoning', 'What do three practice trades mainly teach?', 'How the routine feels to follow', ['Whether the method works long-term', 'The exact future win rate', 'How to avoid all losses'], 'Three trades are too few to judge results but enough to rehearse a process.')
];

module.exports = {unit: 62, tier: 'compact', status: 'complete', title: 'Swing Trading Concepts', lessons, exam, sources: SRC};
