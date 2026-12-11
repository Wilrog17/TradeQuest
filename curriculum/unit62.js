/* Unit 62: Trading Styles and Time Horizons (compact tier, plain-language standard). Trading block (61–69).
   Facts checked 2026-12-11 against sources already verified for earlier units:
   - Stop and limit orders, and that stops can fill away from the stop price in fast markets or gaps (Investor.gov,
     Types of Orders; FINRA, Order Up).
   - Extended-hours trading can have less liquidity, wider spreads and more volatility than regular hours
     (Investor.gov, Extended-Hours Trading: Investor Bulletin).
   - Higher potential return comes with higher risk (Investor.gov, Risk and return).
   Style definitions (scalping, day, swing, position) are common usage, not regulatory terms. Pattern-day-trader
   rules are not taught here (see the Unit 64 gap note). Holding periods, stop distances and costs are fictional
   teaching examples, not advice. */
const {pick} = require('./sources');
const {q, x, c, xc, chk} = require('./compact');
const SRC = pick('orders', 'finraOrders', 'extHours', 'risk');

const lessons = [
{
  title: 'The Main Trading Styles', level: 'Foundational', minutes: 5,
  objectives: ['Name the four common trading styles.', 'Match each style to a holding period.', 'Compare how many trades each makes.'],
  intro: 'Traders are often grouped by how long they hold a position. The holding period shapes almost everything else: which charts they read, how much time they need, how many trades they make and what risks they face.',
  sections: [
    {h: 'Four styles', blocks: [
      {p: '**Scalping** means very short trades, often seconds to minutes, aiming at tiny price moves many times a day. **Day trading** opens and closes positions within one trading day, so nothing is held overnight. **Swing trading** holds for a few days to a few weeks, trying to catch a single price swing. **Position trading** holds for weeks to months, following larger trends. These are common labels rather than official categories, and many traders mix them. The shorter the style, the more trades it makes, the more attention it needs and the bigger the share of each gain that goes to costs.'},
      {table: {head: ['Style', 'Typical hold', 'Trades per month', 'Attention'], rows: [['Scalping', 'Seconds to minutes', 'Hundreds', 'Constant'], ['Day trading', 'Minutes to hours', 'Dozens', 'All market hours'], ['Swing trading', 'Days to weeks', 'A handful to a dozen', 'Daily check'], ['Position trading', 'Weeks to months', 'A few', 'Weekly check']]}}
    ]},
    {h: 'Why the period matters', blocks: [
      {p: 'A style is more than a holding time; it is a whole set of habits. A day trader must be free during market hours and accept many small decisions. A position trader can work a normal job but must sit through larger swings. A trader who mixes up styles gets into trouble, for example by turning a failed day trade into an unplanned swing trade by holding it overnight. Choosing a style first, and writing it in a plan, makes later choices easier: which chart to use, where to put exits and how much to risk. The rest of this unit compares the styles in more detail.'},
      chk('You plan to buy a share and sell it within the next two weeks to catch one move. Which style is this?', 'Swing trading', ['Scalping', 'Day trading', 'Long-term investing'], ['Scalping lasts seconds to minutes, not weeks.', 'Day trades close the same day.', 'Investing holds for years, not two weeks.'], 'Holding for days to weeks to catch one swing is swing trading.')
    ]}
  ],
  terms: [['Scalping', 'Very short trades aiming at tiny price moves.'], ['Day trading', 'Opening and closing positions within one day.'], ['Position trading', 'Holding for weeks to months to follow trends.']],
  recap: ['Styles are grouped by holding period.', 'Shorter styles trade more and cost more.', 'Choose a style first, then the tools.'],
  sources: [SRC.orders, SRC.risk],
  quiz: [
    q('F', 'concept', 'Which style closes every position before the end of the day?', 'Day trading', ['Swing trading over a few days', 'Position trading over months', 'Long-term index investing'], 'Day traders don’t hold positions overnight.'),
    q('F', 'concept', 'Which style holds for seconds to minutes?', 'Scalping', ['Position trading', 'Swing trading', 'Buy-and-hold investing'], 'Scalping aims at tiny moves over very short periods.'),
    q('F', 'concept', 'Which style usually makes the fewest trades?', 'Position trading', ['Scalping many times a day', 'Day trading every session', 'Swing trading every few days'], 'Holding for weeks to months means far fewer trades.'),
    c('A', 'A day trader makes 6 trades a day for 20 days. How many trades is that?', 'product', [6, 20], 'int', [26, 12, 1200], ok => `Multiply trades per day by days: 6 × 20 = ${ok}.`),
    c('A', 'A swing trader makes 10 trades a month. How many in a year?', 'perYear', [10, 12], 'int', [22, 100, 1200], ok => `Multiply monthly trades by 12: 10 × 12 = ${ok}.`),
    q('A', 'scenario', 'A losing day trade is held overnight “to see what happens”. What went wrong?', 'It switched style without a plan', ['Nothing; holding longer lowers risk', 'It became a safe long-term investment', 'It turned into a good swing trade'], 'Changing style mid-trade avoids the exit rule the plan set.'),
    q('N', 'reasoning', 'Why do shorter styles lose a bigger share of gains to costs?', 'Each trade aims at a small move but pays full costs', ['Short trades are charged a higher rate', 'Exchanges tax short trades more often', 'Long trades have no costs at all'], 'A spread is a larger fraction of a tiny move than of a big one.'),
    q('N', 'reasoning', 'Why choose a style before picking charts and exits?', 'The style decides which tools fit', ['Charts decide your style for you', 'Exits are the same for every style', 'Styles can’t be changed later'], 'Holding period sets the right chart, exit distance and time needed.')
  ]
},
{
  title: 'Position Trading', level: 'Foundational', minutes: 5,
  objectives: ['Describe position trading.', 'Explain its link to trends.', 'Calculate a position trade result.'],
  intro: 'Position trading sits closest to investing. Trades last weeks or months and aim to ride a larger trend. It needs less daily attention than other styles, but it must accept bigger swings along the way.',
  sections: [
    {h: 'Riding bigger trends', blocks: [
      {p: 'A **position trader** looks for a trend that could run for weeks or months, often using daily and weekly charts and longer moving averages, as Unit 47 covered. They may also check fundamentals, since business news can drive long trends. Because they hold through many daily ups and downs, their exit points sit further from the entry price than a day trader’s would. That means each share carries more risk, so position sizes are often smaller. The style can fit around a job, since a weekly or end-of-day check is often enough to manage the trades.'},
      {table: {head: ['Feature', 'Position trading', 'Day trading'], rows: [['Main chart', 'Daily and weekly', 'Minute charts'], ['Exit distance', 'Wide', 'Narrow'], ['Size per trade', 'Often smaller', 'Can be larger'], ['Overnight risk', 'Yes, often for weeks', 'None']]}}
    ]},
    {h: 'The trade-offs', blocks: [
      {p: 'Position trading has fewer trades, so costs are lower and there are fewer decisions to get wrong. But it holds through overnight and weekend news, so prices can gap past exits. Trends can also reverse slowly, giving back much of a gain before the exit triggers. Unlike a long-term investor, a position trader still exits when the trend breaks, even if the business looks fine. That difference in rules matters. A position trade is not an investment that happens to last a while; it is a trade with a plan, an exit and a defined risk.'},
      chk('A position trader buys at $40 and exits at $46 two months later. What is the gain in percent?', '15%', ['6%', '13%', '46%'], ['That is the dollar gain, not a percentage.', 'That divides by the $46 exit, not the $40 entry.', 'That is the exit price, not the gain.'], 'Divide the $6 gain by the $40 entry: 6 ÷ 40 = 15%.')
    ]}
  ],
  terms: [['Position trader', 'A trader holding for weeks to months to follow trends.'], ['Trend', 'A sustained move in one direction.'], ['Weekly chart', 'A chart where each bar shows one week.']],
  recap: ['Position trades ride trends for weeks to months.', 'Wider exits mean smaller sizes.', 'It is still a trade with a planned exit.'],
  sources: [SRC.orders, SRC.risk],
  quiz: [
    q('F', 'concept', 'Which charts do position traders mostly use?', 'Daily and weekly charts', ['One-minute and five-minute charts', 'Tick charts showing every trade', 'Only the opening price each day'], 'Longer charts suit trades lasting weeks to months.'),
    q('F', 'concept', 'Compared with day trading, where do position traders put exits?', 'Further from the entry', ['Much closer to the entry', 'At exactly the same distance', 'They never set any exits'], 'Holding through daily swings needs more room.'),
    c('A', 'A position trade goes from $25 to $30. What is the gain in percent?', 'pctChange', [25, 30], 'pct1', [5, 16.7, 120], ok => `Divide the $5 gain by the $25 entry: 5 ÷ 25 = ${ok}.`),
    c('A', 'Your exit is $6 below entry and your loss limit is $300. How many shares fit?', 'ratio', [300, 6], 'int', [306, 1800, 6], ok => `Divide the limit by the risk per share: 300 ÷ 6 = ${ok} shares.`),
    q('A', 'scenario', 'The trend breaks but the company’s news is still good. What does a position trader do?', 'Exit, as the plan says', ['Hold it as a long-term investment', 'Buy more because the news is good', 'Move the exit further away'], 'A position trade follows its exit rule, not a new investing view.'),
    q('A', 'scenario', 'A position trade gaps down over a weekend, past the exit level. What is likely?', 'The exit fills below the planned level', ['The exit fills at the planned level', 'The trade is cancelled by the broker', 'The loss is refunded on Monday'], 'Gaps can push fills past a stop, as earlier units explained.'),
    q('N', 'reasoning', 'Why do position traders often use smaller sizes?', 'Wider exits mean more risk per share', ['Brokers limit position traders', 'Smaller sizes earn more per share', 'Long trades can’t use stops'], 'With the same loss limit, more risk per share means fewer shares.'),
    q('N', 'reasoning', 'Why can position trading fit around a job?', 'Checks can be daily or weekly', ['It only trades at weekends', 'Brokers manage it for you', 'Trends never change quickly'], 'Longer holds don’t need watching during market hours.')
  ]
},
{
  title: 'Swing Trading in Brief', level: 'Applied', minutes: 5,
  objectives: ['Describe swing trading.', 'Explain the swing within a trend.', 'Calculate a reward-to-risk ratio.'],
  intro: 'Swing traders try to catch one move, or swing, that lasts a few days to a few weeks. It is one of the most common styles for part-time traders. Unit 63 covers it in depth; this lesson sets out the basics.',
  sections: [
    {h: 'Catching a swing', blocks: [
      {p: 'Prices rarely move in straight lines. Even in an uptrend, they rise, pull back, then rise again. A **swing trader** might buy near the end of a pullback and sell near the next high, holding for several days. They often use daily charts, support and resistance, and indicators from earlier units to plan entries. Each trade has a planned **entry**, a **stop** below a recent low and a **target** near a resistance level. Because trades last days, swing traders hold overnight, so they accept gap risk but don’t need to watch every minute of the market.'},
      {table: {head: ['Step', 'Example'], rows: [['Trend', 'Daily chart rising for two months'], ['Pullback', 'Price dips to near support at $48'], ['Entry', 'Buy at $50 as it turns up'], ['Stop', '$47, below the recent low'], ['Target', '$56, near resistance']]}}
    ]},
    {h: 'Reward and risk', blocks: [
      {p: 'Swing traders often compare the possible gain with the possible loss before entering. In the table, the target is $6 above the entry and the stop is $3 below, a **reward-to-risk ratio** of 2 to 1. A trade with a 2:1 ratio can be right less than half the time and still come out ahead over many trades, before costs. A 1:2 ratio needs to be right far more often. This doesn’t make any trade safe, since targets often aren’t reached and stops can gap. But it helps filter out trades where the possible gain is too small for the risk taken.'},
      chk('Entry is $30, stop $28 and target $36. What is the reward-to-risk ratio?', '3 to 1', ['2 to 1', '1 to 3', '6 to 1'], ['That uses the $2 risk as the reward.', 'That turns the ratio upside down.', 'That treats the $6 reward as the whole ratio.'], 'Reward is $6 and risk is $2: 6 ÷ 2 = 3, so 3 to 1.')
    ]}
  ],
  terms: [['Swing', 'One move in price within a larger trend.'], ['Pullback', 'A short dip against the main trend.'], ['Reward-to-risk ratio', 'Possible gain divided by possible loss.']],
  recap: ['Swing trades catch one move over days.', 'Each trade has an entry, stop and target.', 'Compare reward with risk before entering.'],
  sources: [SRC.orders, SRC.finraOrders],
  quiz: [
    q('F', 'concept', 'A short dip against the main trend is called what?', 'A pullback', ['A breakout', 'A gap', 'A split'], 'A pullback is a temporary move against the trend.'),
    q('F', 'concept', 'Which three prices does a swing trade plan set?', 'Entry, stop and target', ['Open, high and low', 'Bid, ask and last', 'Cost, value and yield'], 'The plan sets where to get in, where to get out with a loss and where to take profit.'),
    c('A', 'Entry is $80, stop $76 and target $92. What is the reward-to-risk ratio?', 'ratio', [12, 4], 'num1', [4, 12, 0.3], ok => `Reward is $92 − $80 = $12 and risk is $80 − $76 = $4: 12 ÷ 4 = ${ok} to 1.`),
    c('A', 'You win 4 trades of $300 and lose 6 trades of $100. What is the net result?', 'diff', [1200, 600], 'usd', [1800, 200, 1200], ok => `Wins total $1,200 and losses $600: 1,200 − 600 = ${ok}.`),
    q('A', 'scenario', 'A setup has $1 of possible gain and $3 of risk. What fits?', 'Skip it; the reward is too small for the risk', ['Take it with a bigger size to make it worth it', 'Take it, since most setups work out', 'Move the stop further away to improve it'], 'A 1:3 ratio needs to be right very often just to break even.'),
    q('A', 'scenario', 'Your swing trade is still open on Friday afternoon. What risk does it carry?', 'A weekend gap past the stop', ['None; markets are closed at weekends', 'The broker will close it automatically', 'Prices are frozen until Monday’s close'], 'News over the weekend can make Monday open far from Friday’s close.'),
    q('N', 'reasoning', 'Why can a 2:1 ratio still profit while being right under half the time?', 'Each win is twice the size of each loss', ['Losses are refunded on winning days', 'Targets are always reached first', 'A 2:1 ratio removes losing trades'], 'Bigger wins can outweigh more frequent, smaller losses, before costs.'),
    q('N', 'reasoning', 'Why don’t swing traders need to watch every minute?', 'Their trades play out over days', ['Their stops never trigger', 'Their brokers trade for them', 'Prices don’t move during the day'], 'Daily charts and end-of-day checks suit multi-day holds.')
  ]
},
{
  title: 'Day Trading in Brief', level: 'Applied', minutes: 5,
  objectives: ['Describe day trading.', 'List its particular risks.', 'Calculate costs over many day trades.'],
  intro: 'Day traders open and close all positions within a single trading day. That removes overnight gap risk but adds others: constant attention, many decisions and heavy costs. Unit 64 covers day trading in depth.',
  sections: [
    {h: 'How it works', blocks: [
      {p: 'A **day trader** watches minute-by-minute charts during market hours, looking for short moves after news, at the open, or around key price levels. Positions might last minutes or hours but are closed before the day ends. Because moves within a day are usually small, day traders often use larger position sizes or borrowed money to make the gains worthwhile, which also magnifies losses. They need fast, reliable tools, strict exits and the ability to stop after a set loss. Rules for frequent day trading in margin accounts also apply in the US; check your broker and regulators’ current guidance before trying it with real money.'},
      {table: {head: ['Feature', 'Day trading'], rows: [['Overnight risk', 'None, if all positions close'], ['Attention', 'All market hours'], ['Trades', 'Many per day'], ['Typical move targeted', 'Small'], ['Main risks', 'Costs, fast losses, emotion']]}}
    ]},
    {h: 'The hidden load', blocks: [
      {p: 'The biggest burdens of day trading are costs and decisions. A trader making 10 round trips a day, at $6 each in spreads and fees, pays $60 a day, or about $1,200 over 20 trading days. That must be earned back before any profit. Each trade also needs fast judgement, often under stress, so fatigue and emotion build up during the day. Many traders find that their worst trades come after a loss, when they try to win it back. A daily loss limit, after which trading stops for the day, is one common safeguard.'},
      chk('A day trader makes 12 round trips a day at $5 each for 20 days. What are the costs?', '$1,200', ['$60', '$240', '$100'], ['That is one day of costs, not twenty.', 'That counts the trades, not the cost.', 'That counts one trip a day for 20 days.'], 'Daily cost is 12 × $5 = $60; over 20 days that is $1,200.')
    ]}
  ],
  terms: [['Day trader', 'A trader who closes all positions within the day.'], ['Daily loss limit', 'A loss after which trading stops for the day.'], ['Intraday', 'Within a single trading day.']],
  recap: ['Day trades close before the day ends.', 'Costs and decisions pile up fast.', 'A daily loss limit is a key safeguard.'],
  sources: [SRC.orders, SRC.risk],
  quiz: [
    q('F', 'concept', 'Which risk does day trading avoid by closing positions each day?', 'Overnight gap risk', ['Fast intraday losses', 'Trading costs and spreads', 'Emotional decision-making'], 'With nothing held overnight, news after the close can’t gap the position.'),
    q('F', 'concept', 'A loss after which trading stops for the day is called what?', 'A daily loss limit', ['A stop-limit order', 'A margin call', 'A trading halt'], 'A daily loss limit protects against spiralling losses.'),
    c('A', 'A day trader pays $45 a day in costs for 20 days. What is the total?', 'product', [45, 20], 'usd', [65, 450, 9000], ok => `Multiply daily costs by days: 45 × 20 = ${ok}.`),
    c('A', 'Your daily loss limit is 2% of a $25,000 account. What is it in dollars?', 'share', [25000, 2], 'usd', [2500, 50, 5000], ok => `Take 2% of $25,000: 25,000 × 0.02 = ${ok}.`),
    q('A', 'scenario', 'You hit your daily loss limit by 11 a.m. and see a “great” setup. What fits?', 'Stop for the day as the rule says', ['Take it; one more trade is fine', 'Double the size to win back losses', 'Raise the limit just for today'], 'The limit exists for exactly this moment, when judgement is weakest.'),
    q('A', 'scenario', 'A day trader uses borrowed money to make small moves worthwhile. What happens to losses?', 'They are magnified too', ['They shrink with the borrowing', 'They are covered by the broker', 'They stay the same size as before'], 'Borrowing increases exposure in both directions.'),
    q('N', 'reasoning', 'Why do day traders often use larger sizes?', 'Moves within a day are usually small', ['Brokers require large sizes', 'Large sizes lower risk', 'Small trades can’t be closed'], 'Bigger sizes are used to make small moves worthwhile, which also raises risk.'),
    q('N', 'reasoning', 'Why do many bad day trades follow a loss?', 'Traders try to win the loss back quickly', ['Markets punish traders after losses', 'Costs double after a loss', 'Stops stop working after losses'], 'Emotion after a loss pushes hasty, oversized trades.')
  ]
},
{
  title: 'Matching Charts to Your Style', level: 'Applied', minutes: 5,
  objectives: ['Match chart time frames to styles.', 'Use a higher time frame for context.', 'Read a move on two time frames.'],
  intro: 'The same share can look like it is rising on one chart and falling on another. Picking the chart time frame that fits your style, and checking one level higher for context, keeps your view consistent with your plan.',
  sections: [
    {h: 'One chart per style', blocks: [
      {p: 'Each bar on a chart covers a set time: one minute, one hour, one day or one week. A day trader usually trades from one- to fifteen-minute charts. A swing trader uses daily charts. A position trader uses daily and weekly charts. An investor might glance at monthly charts but focuses on business results. Using a chart that is too short for your style fills your screen with noise and invites over-trading. Using one that is too long makes it hard to plan precise exits. Choose a main chart that matches your planned holding period and stick to it.'},
      {table: {head: ['Style', 'Main chart', 'Context chart'], rows: [['Day trading', '1–15 minutes', 'Hourly or daily'], ['Swing trading', 'Daily', 'Weekly'], ['Position trading', 'Weekly', 'Monthly'], ['Investing', 'Business results', 'Long-term chart']]}}
    ]},
    {h: 'Looking one level up', blocks: [
      {p: 'Many traders check a chart one level above their main chart for **context**. A swing trader who sees an uptrend on the daily chart might check the weekly chart. If the weekly chart is in a strong downtrend, the daily rise may just be a bounce, and the trade is riskier. If both point up, the setup is stronger. This doesn’t guarantee anything; it simply avoids trading against a bigger move without realising it. The rule of thumb is: decide direction on the higher time frame, and plan entries and exits on your main one.'},
      chk('Your daily chart is rising, but the weekly chart shows a strong downtrend. What does this suggest?', 'The daily rise may be a bounce', ['A guaranteed new uptrend', 'The weekly chart is wrong', 'You should trade the minute chart'], ['No chart pattern guarantees a new trend.', 'Both charts show the same prices on different scales.', 'Switching charts doesn’t remove the bigger downtrend.'], 'A daily rise inside a weekly downtrend is often just a short bounce.')
    ]}
  ],
  terms: [['Time frame', 'The period each bar on a chart covers.'], ['Context chart', 'A longer chart used to see the bigger trend.'], ['Noise', 'Small, random moves that carry little information.']],
  recap: ['Match the main chart to your holding period.', 'Check one level up for context.', 'Short charts add noise and invite over-trading.'],
  sources: [SRC.orders, SRC.risk],
  quiz: [
    q('F', 'concept', 'Which main chart suits a swing trader?', 'The daily chart', ['The one-minute chart', 'The monthly chart', 'A tick-by-tick chart'], 'Daily bars match holding periods of days to weeks.'),
    q('F', 'concept', 'Why check a chart one level above your main chart?', 'To see the bigger trend', ['To find more trades per day', 'To get lower trading costs', 'To make the stop distance exact'], 'The higher time frame shows whether you are trading with or against the larger move.'),
    q('F', 'concept', 'Small, random moves that carry little information are called what?', 'Noise', ['Trend', 'Volume', 'Support'], 'Noise is small, random movement, and it dominates very short charts.'),
    c('A', 'A trading day has 390 minutes. How many 15-minute bars is that?', 'ratio', [390, 15], 'int', [405, 5850, 15], ok => `Divide minutes by bar length: 390 ÷ 15 = ${ok} bars.`),
    c('A', 'How many daily bars cover 12 weeks of 5 trading days?', 'product', [12, 5], 'int', [17, 84, 7], ok => `Multiply weeks by trading days: 12 × 5 = ${ok} bars.`),
    q('A', 'scenario', 'A swing trader starts checking one-minute charts and trading every wiggle. What happened?', 'The chart no longer fits the style', ['They found a better swing method', 'They reduced their risk per trade', 'Nothing; any chart works the same'], 'Very short charts invite over-trading that the swing plan didn’t intend.'),
    q('N', 'reasoning', 'Why can the same share look up on one chart and down on another?', 'Each time frame shows a different-sized move', ['Charts use different share prices', 'One of the charts must be wrong', 'Exchanges publish different data'], 'A short rise can sit inside a longer fall.'),
    q('N', 'reasoning', 'Why decide direction on the higher time frame?', 'It avoids trading against a bigger move', ['Higher charts predict prices exactly', 'Brokers require it for orders', 'Lower charts have no direction'], 'Bigger trends tend to outweigh small moves against them.')
  ]
},
{
  title: 'Stops and Size by Style', level: 'Applied', minutes: 5,
  objectives: ['Explain why stop distance grows with holding period.', 'Size positions to a fixed loss limit.', 'Compare sizes across styles.'],
  intro: 'Longer trades face bigger swings, so their exits need more room. With the same loss limit, that means smaller positions. This lesson shows how stop distance and size change together from one style to the next.',
  sections: [
    {h: 'Room to move', blocks: [
      {p: 'A share might move a few cents in a minute, a dollar in a day and several dollars in a month. A stop has to sit outside the normal moves for the time frame you trade, or it will trigger on noise. So a day trader’s stop might be 20 cents away, a swing trader’s $2 and a position trader’s $5 on the same $50 share. Many traders base the distance on how much the share usually moves over their holding period, a measure of volatility from Unit 54. A stop that is too tight for the style gives lots of small losses; one that is too loose can allow large ones.'},
      {table: {head: ['Style', 'Stop distance', 'Loss limit', 'Shares'], rows: [['Day', '$0.20', '$200', '1,000'], ['Swing', '$2.00', '$200', '100'], ['Position', '$5.00', '$200', '40']]}}
    ]},
    {h: 'Same risk, different sizes', blocks: [
      {p: 'The table holds the loss limit steady at $200, so each style risks the same amount if the stop is hit. The share counts change a lot: 1,000 shares for the day trade but 40 for the position trade. The dollar value of the position changes too: 1,000 shares of a $50 share is $50,000, which may need borrowed money, while 40 shares is $2,000. This is why short-term traders often deal in large amounts for small moves, and why costs and gaps hit them hard. A good habit is to calculate size from the stop and loss limit every time, rather than guessing a round number of shares.'},
      chk('Your loss limit is $150 and a swing stop sits $3 below entry. How many shares fit?', '50', ['150', '450', '3'], ['That treats the dollar limit as a share count.', 'That multiplies instead of dividing.', 'That uses the stop distance as the share count.'], 'Divide the limit by the risk per share: 150 ÷ 3 = 50 shares.')
    ]}
  ],
  terms: [['Stop distance', 'The gap between entry and stop.'], ['Loss limit', 'The most you plan to lose on one trade.'], ['Position value', 'Shares times the share price.']],
  recap: ['Longer styles need wider stops.', 'Same loss limit, wider stop: fewer shares.', 'Calculate size every time from stop and limit.'],
  sources: [SRC.orders, SRC.finraOrders],
  quiz: [
    q('F', 'concept', 'Why do longer trades need wider stops?', 'Prices swing more over longer periods', ['Longer trades are always safer', 'Brokers set wider stops for them', 'Wide stops lower trading costs'], 'A stop must sit outside the normal moves for the time frame.'),
    q('F', 'concept', 'With the same loss limit, which style usually holds the fewest shares?', 'Position trading', ['Day trading on minute charts', 'Scalping many times a day', 'Swing trading over a week'], 'Its wide stops leave room for fewer shares within the limit.'),
    c('A', 'Your loss limit is $240 and your stop is $0.30 away. How many shares fit?', 'ratio', [240, 0.3], 'int', [72, 8000, 2400], ok => `Divide the limit by the risk per share: 240 ÷ 0.30 = ${ok} shares.`),
    c('A', 'You buy 60 shares at $45. What is the position value?', 'product', [60, 45], 'usd', [105, 2600, 27000], ok => `Multiply shares by price: 60 × $45 = ${ok}.`),
    c('A', 'Your limit is $400 and your position stop is $8 away. How many shares fit?', 'ratio', [400, 8], 'int', [3200, 408, 500], ok => `Divide the limit by the risk per share: 400 ÷ 8 = ${ok} shares.`),
    q('A', 'scenario', 'A swing trader uses a 10-cent stop on a share that moves $2 a day. What is likely?', 'Many small losses from noise', ['Fewer losses than a wider stop', 'A guaranteed fill at the stop', 'No effect on how often it hits'], 'A stop inside normal daily moves will be hit again and again.'),
    q('N', 'reasoning', 'Why might a day trader need borrowed money?', 'Tight stops allow positions bigger than the account', ['Day trades must be paid for with borrowed money', 'Brokers require borrowing for day trades', 'Borrowing lowers the risk per share'], 'Large share counts at small stop distances can exceed the cash available.'),
    q('N', 'reasoning', 'Why calculate size from the stop every time?', 'It keeps the risk per trade steady', ['Round numbers are not allowed', 'It raises the chance of winning', 'It removes the need for a stop'], 'Guessing a share count lets the real risk drift from trade to trade.')
  ]
},
{
  title: 'Overnight, Weekend and After-Hours Risk', level: 'Applied', minutes: 5,
  objectives: ['Explain overnight and weekend gaps.', 'Describe extended-hours trading risks.', 'Calculate a gap’s effect on a stop.'],
  intro: 'Markets close each evening and over weekends, but news doesn’t stop. Prices can open far from where they closed. Each style handles this risk differently, and trading outside regular hours brings its own risks.',
  sections: [
    {h: 'Gaps', blocks: [
      {p: 'When a company reports results after the close, or major news breaks over a weekend, the next opening price can be far from the last close. This is a **gap**. Day traders avoid it by holding nothing overnight. Swing and position traders accept it as part of their style. A stop can’t protect against a gap: if a share closes at $50 with a stop at $47 and opens at $42, the stop becomes a market order and fills near $42, as Investor.gov explains. One way to manage this is to size positions smaller, or to avoid holding through known events such as earnings reports.'},
      {table: {head: ['Style', 'Holds overnight?', 'Gap risk'], rows: [['Day trading', 'No', 'None, if closed'], ['Swing trading', 'Yes, days', 'Some'], ['Position trading', 'Yes, weeks', 'More, over many nights'], ['Investing', 'Yes, years', 'Accepted as part of holding']]}}
    ]},
    {h: 'Extended hours', blocks: [
      {p: 'Some brokers allow trading before the market opens and after it closes. Investor.gov’s bulletin warns that **extended-hours trading** often has less liquidity, wider spreads and bigger price swings than regular hours, and that prices may not reflect those during the regular session. Orders may also only be allowed as limit orders. Reacting to evening news in thin after-hours markets can mean paying a poor price. For most learners, it is simpler to plan trades for regular hours and to treat after-hours prices as a sign of what might happen, not as a place to act quickly.'},
      chk('Close $60, stop $57, then it opens at $52 on bad news. How much worse than the stop is the fill?', 'About $5 a share', ['$3 a share', '$8 a share', 'Nothing; it fills at $57'], ['That is the planned risk, not the extra loss.', 'That is the total fall from the close.', 'A gap means the stop can’t fill at $57.'], 'The fill near $52 is about $5 below the $57 stop.')
    ]}
  ],
  terms: [['Overnight risk', 'The chance that prices gap while the market is closed.'], ['Extended hours', 'Trading before the open or after the close.'], ['Liquidity', 'How easily you can trade without moving the price.']],
  recap: ['News can gap prices past stops.', 'Day traders avoid overnight risk; others accept it.', 'After-hours markets are thinner and riskier.'],
  sources: [SRC.orders, SRC.extHours],
  quiz: [
    q('F', 'concept', 'Which style avoids overnight gap risk?', 'Day trading', ['Swing trading over several days', 'Position trading for weeks', 'Long-term investing for years'], 'Closing all positions each day leaves nothing exposed overnight.'),
    q('F', 'concept', 'Compared with regular hours, extended-hours trading often has what?', 'Wider spreads', ['Narrower spreads', 'More buyers and sellers', 'Smaller price swings than in the day'], 'Investor.gov warns of less liquidity and wider spreads outside regular hours.'),
    c('A', 'Your stop is $38 and the share opens at $33 after a gap. How far below the stop is that?', 'diff', [38, 33], 'usd', [33, 38, 71], ok => `Subtract the open from the stop: $38 − $33 = ${ok} a share.`),
    c('A', 'You hold 200 shares and the fill is $4 below your stop. What is the extra loss?', 'product', [200, 4], 'usd', [204, 50, 8000], ok => `Multiply shares by the extra gap: 200 × $4 = ${ok}.`),
    q('A', 'scenario', 'A swing trade is open and the company reports earnings after today’s close. What fits a careful plan?', 'Reduce or close before the report', ['Double the size before the report', 'Remove the stop for the night', 'Ignore it; stops prevent gaps'], 'Known events can cause large gaps that stops can’t prevent.'),
    q('A', 'scenario', 'Evening news moves a share 6% after hours. What fits most learners?', 'Wait and plan for the regular session', ['Trade at once in the after-hours market', 'Use a market order after hours', 'Assume the after-hours price is final'], 'Thin after-hours markets can give poor prices.'),
    q('N', 'reasoning', 'Why can’t a stop order protect against a gap?', 'It becomes a market order at the gapped price', ['Stops are cancelled overnight', 'Brokers ignore stops after news', 'Stops only work in rising markets'], 'Once triggered, a stop fills at the next available price.'),
    q('N', 'reasoning', 'Why do position traders face more gap risk than swing traders?', 'They hold through many more nights', ['Their shares are always more volatile', 'They never use stop orders', 'They only trade at weekends'], 'More nights and weekends mean more chances for news to gap prices.')
  ]
},
{
  title: 'Costs by Style', level: 'Applied', minutes: 5,
  objectives: ['Compare yearly costs across styles.', 'Express costs as a share of the account.', 'See how costs set the bar for profit.'],
  intro: 'Every style pays spreads and possibly commissions, but the number of trades makes a huge difference. A style that trades hundreds of times a month must clear a far higher bar just to break even.',
  sections: [
    {h: 'Counting the cost', blocks: [
      {p: 'Take a $20,000 account and assume each round trip costs $6 in spreads and fees. A position trader making 3 trades a month pays $216 a year, about 1% of the account. A swing trader making 10 a month pays $720, about 3.6%. A day trader making 10 a day for about 250 trading days pays $15,000, about 75% of the account. These are rough, fictional figures, but the pattern is real: the shorter the style, the larger the cost hurdle. Before trying a style, estimate its yearly costs as a percentage of your account and ask whether you could realistically earn that back.'},
      {table: {head: ['Style', 'Trades per year', 'Yearly cost', 'Share of $20,000'], rows: [['Position', '36', '$216', '1.1%'], ['Swing', '120', '$720', '3.6%'], ['Day', '2,500', '$15,000', '75%']]}}
    ]},
    {h: 'Taxes and time too', blocks: [
      {p: 'Costs aren’t only spreads and fees. In a taxable account, short-term gains are often taxed at higher rates than gains on assets held longer than a year, which Unit 70 covers. Shorter styles also cost more time, as Unit 61 showed. Put together, these costs explain why many people who try short-term trading do worse than a simple index fund. They also explain why paper trading should always note estimated costs: without them, practice results can make a short-term style look far better than it would be with real money.'},
      chk('A swing trader makes 8 trades a month at $5 each. What is the yearly cost?', '$480', ['$40', '$96', '$4,800'], ['That is one month of costs.', 'That counts trades a year, not dollars.', 'That uses $50 a trade instead of $5.'], 'Monthly cost is 8 × $5 = $40; over 12 months that is $480.')
    ]}
  ],
  terms: [['Cost hurdle', 'The return needed just to cover costs.'], ['Round trip', 'A buy and a sell of the same position.'], ['Short-term gain', 'A gain on an asset held a short time.']],
  recap: ['More trades mean a higher cost hurdle.', 'Express costs as a share of the account.', 'Include estimated costs in practice.'],
  sources: [SRC.orders, SRC.risk],
  quiz: [
    q('F', 'concept', 'Which style usually faces the highest cost hurdle?', 'Day trading', ['Position trading over months', 'Swing trading over days', 'Long-term index investing'], 'Many trades a day multiply spreads and fees.'),
    q('F', 'concept', 'The return needed just to cover costs is called what?', 'The cost hurdle', ['The expense ratio', 'The dividend yield', 'The risk premium'], 'A trader must clear the cost hurdle before making any real profit.'),
    c('A', 'A position trader makes 24 trades a year at $7 each. What is the yearly cost?', 'product', [24, 7], 'usd', [31, 1680, 84], ok => `Multiply trades by the cost of each: 24 × $7 = ${ok}.`),
    c('A', 'Yearly costs of $2,400 on a $16,000 account are what share of it?', 'pctOf', [2400, 16000], 'pct1', [2.4, 6.7, 24], ok => `Divide costs by the account: 2,400 ÷ 16,000 = ${ok}.`),
    c('A', 'A day trader makes 8 trades a day for 250 days at $4 each. What is the yearly cost?', 'product', [8, 250, 4], 'usd', [262, 2000, 1000], ok => `8 × 250 = 2,000 trades; 2,000 × $4 = ${ok}.`),
    q('A', 'scenario', 'Your practice day trading shows a 10% gain but you didn’t count costs. What fits?', 'Subtract estimated costs before judging it', ['Assume real trading will match it', 'Increase size since it is working', 'Ignore costs; they are small'], 'Without costs, practice can make frequent trading look much better than reality.'),
    q('N', 'reasoning', 'Why do short-term traders often trail an index fund?', 'Costs, taxes and time add up', ['Index funds are guaranteed to rise', 'Short-term trades are taxed at 100%', 'Index funds trade more often'], 'High cost hurdles are hard to clear consistently.'),
    q('N', 'reasoning', 'Why express costs as a share of the account?', 'It shows the return needed to break even', ['Brokers only show percentages', 'Dollar costs can’t be compared', 'It lowers the costs'], 'A 75% cost hurdle makes the challenge obvious in a way dollars may not.')
  ]
},
{
  title: 'Style and Lifestyle', level: 'Applied', minutes: 5,
  objectives: ['Match a style to your schedule.', 'Match a style to your temperament.', 'Write a style statement for your plan.'],
  intro: 'The best style on paper is useless if it doesn’t fit your life. Your schedule, temperament and goals decide which style, if any, you can follow consistently. This lesson helps you choose honestly.',
  sections: [
    {h: 'Schedule', blocks: [
      {p: 'Start with time. If you work or study during market hours, day trading would compete with your main commitments, and trying to do both often means doing both badly. Swing trading can fit around a job if you review charts in the evening and place orders for the next day. Position trading needs even less time, perhaps a weekly review. Long-term investing needs the least. Also think about energy: trading after a long day can lead to tired decisions. Choose a style that fits your weakest week, not your best one, because rules must work when you are busy and tired too.'},
      {table: {head: ['If you…', 'Styles that may fit'], rows: [['Work 9 to 5', 'Swing, position, investing'], ['Can check daily in the evening', 'Swing, position'], ['Check only weekly', 'Position, investing'], ['Prefer not to watch markets', 'Investing']]}}
    ]},
    {h: 'Temperament and a style statement', blocks: [
      {p: 'Temperament matters as much as time. Shorter styles mean many fast decisions and frequent small losses. Longer styles mean sitting through bigger swings and waiting patiently. Some people find quick decisions stressful; others find waiting harder. Practice in TradeQuest can show which suits you. Once you choose, write a short **style statement** in your plan, such as: “Swing trading only, daily chart, holding 3 to 15 days, reviewed each evening, no trades during work hours.” This stops you drifting into other styles on impulse, which is a common source of unplanned risk.'},
      chk('You work 9 to 5 and can review charts each evening. Which style fits best?', 'Swing trading', ['Day trading', 'Scalping', 'High-frequency trading'], ['Day trading needs attention during market hours.', 'Scalping needs constant attention while markets are open.', 'High-frequency trading is run by computers, not people.'], 'Evening reviews suit trades held for days.')
    ]}
  ],
  terms: [['Style statement', 'A short written rule saying which style you follow.'], ['Style drift', 'Moving into a different style without a plan.'], ['Temperament', 'How you react to stress, waiting and losses.']],
  recap: ['Choose a style that fits your weakest week.', 'Match it to your temperament too.', 'Write a style statement to avoid drift.'],
  sources: [SRC.risk, SRC.orders],
  quiz: [
    q('F', 'concept', 'Which style best fits someone who checks markets only weekly?', 'Position trading', ['Day trading during market hours', 'Scalping several times a day', 'Intraday momentum trading'], 'Weekly reviews suit trades lasting weeks to months.'),
    q('F', 'concept', 'Moving into a different style on impulse is called what?', 'Style drift', ['Rebalancing', 'Diversification', 'Dollar-cost averaging'], 'Style drift adds risk the plan didn’t intend.'),
    c('A', 'You can spare 90 minutes each weekday evening. How many hours a week is that?', 'ratio', [450, 60], 'num1', [90, 4.5, 450], ok => `90 × 5 = 450 minutes; 450 ÷ 60 = ${ok} hours.`),
    c('A', 'Your style allows holds of 3 to 15 days. How many days is the range?', 'diff', [15, 3], 'int', [18, 5, 45], ok => `Subtract the shortest from the longest: 15 − 3 = ${ok} days.`),
    q('A', 'scenario', 'A swing trader with a full-time job starts day trading at lunch. What is the problem?', 'Style drift with too little attention', ['Nothing; extra trades add profit', 'Lunch is the safest time to trade', 'Day trading needs less attention'], 'Unplanned day trading on a lunch break mixes styles and rushes decisions.'),
    q('A', 'scenario', 'Practice shows that waiting days for a trade to work makes you anxious. What fits?', 'Consider whether trading suits you at all', ['Switch to scalping for faster results', 'Add borrowed money to speed things up', 'Remove stops so trades last longer'], 'Faster styles add stress and costs; no trading is a valid choice.'),
    q('N', 'reasoning', 'Why choose a style for your weakest week?', 'Rules must work when you are busy and tired', ['Weak weeks have better prices', 'Brokers require it', 'Strong weeks never happen'], 'A plan you can only follow on good weeks will fail on bad ones.'),
    q('N', 'reasoning', 'Why write a style statement in your plan?', 'It stops you drifting into other styles', ['It lowers trading costs', 'It guarantees profits', 'It replaces stop orders'], 'A written rule makes impulsive style changes easier to spot and resist.')
  ]
},
{
  title: 'Practice: Testing a Style', level: 'Applied', minutes: 5,
  objectives: ['Choose one style to test in TradeQuest.', 'Set entries, stops and targets for each trade.', 'Review the style after a month.'],
  intro: 'This practice lesson asks you to pick one trading style and test it with fictional money for a month. The aim is to learn what the style demands, not to make the biggest practice profit.',
  sections: [
    {h: 'Set up the test', blocks: [
      {p: 'Write a style statement in your journal. For most learners, swing trading on daily charts is a good first test, because it fits around work and study. Set a loss limit, such as 1% of the practice account per trade, and a cap on how many trades can be open at once, such as three. For each trade, record the entry, stop and target before buying, the reward-to-risk ratio and the position size you calculated. Use market orders, and carry out stops yourself when prices reach them, since TradeQuest doesn’t offer stop orders. Add an estimated real-world cost of $5 a trade.'},
      {table: {head: ['Record', 'Example'], rows: [['Style', 'Swing, daily chart, 3–15 days'], ['Loss limit', '1% of account per trade'], ['Open trades', 'No more than 3'], ['Per trade', 'Entry, stop, target, size, ratio'], ['Cost note', '$5 a trade']]}}
    ]},
    {h: 'Review', blocks: [
      {p: 'After a month, count your trades, wins and losses, and add up estimated costs. Check how many trades followed every rule. Look at the reward-to-risk ratios you planned and the ones you actually got. Note how much time the style took and how you felt during losing streaks. One month is too short to judge whether a style works, since luck plays a large part, but it is long enough to learn what the style asks of you. Write a short verdict in your journal: keep testing, try a different style, or stick with long-term investing.'},
      chk('Your practice account is $50,000 and your loss limit is 1%. Your stop is $2.50 away. How many shares fit?', '200', ['500', '20', '2,000'], ['That uses a $1 stop.', 'That uses a $25 stop.', 'That uses a 10% loss limit.'], 'The limit is $500; 500 ÷ 2.50 = 200 shares.')
    ]}
  ],
  terms: [['Style test', 'A trial of one style with practice money.'], ['Planned ratio', 'The reward-to-risk ratio set before entry.'], ['Verdict', 'A written conclusion after a review.']],
  recap: ['Test one style with written rules.', 'Plan entry, stop, target and size each time.', 'Judge what the style demands, not one month’s profit.'],
  sources: [SRC.orders, SRC.risk],
  quiz: [
    q('F', 'concept', 'Why is swing trading a good first style to test for many learners?', 'It fits around work and study', ['It never has losing trades', 'It needs no stops or targets', 'It has no overnight risk'], 'Daily charts and evening reviews suit busy schedules.'),
    q('F', 'concept', 'How do you carry out a stop in TradeQuest practice?', 'Sell with a market order yourself', ['Place a stop order in the app', 'Ask support to sell for you', 'The app sells it automatically'], 'TradeQuest uses market orders only, so you act on your stop yourself.'),
    c('A', 'Your practice account is $80,000 and your loss limit is 1%. What is the dollar limit?', 'share', [80000, 1], 'usd', [8000, 80, 1000], ok => `Take 1% of $80,000: 80,000 × 0.01 = ${ok}.`),
    c('A', 'You made 18 practice trades at an estimated $5 each. What would real costs be?', 'product', [18, 5], 'usd', [23, 180, 900], ok => `Multiply trades by the cost: 18 × $5 = ${ok}.`),
    c('A', 'You won 7 of 18 practice trades. What is your win rate?', 'pctOf', [7, 18], 'pct1', [7, 61.1, 257.1], ok => `Divide winning trades by all trades: 7 ÷ 18 = ${ok}.`),
    q('A', 'scenario', 'You planned 2:1 ratios but most winners were sold at 1:1. What fits?', 'Check why targets weren’t held', ['Ignore it; any win is fine', 'Drop targets altogether', 'Widen stops to match'], 'Selling winners early cuts the reward the plan relied on.'),
    q('N', 'reasoning', 'Why is one month too short to judge a style?', 'Luck plays a large part over few trades', ['Styles only work after a year', 'Practice prices are fixed', 'Brokers reset results monthly'], 'A handful of trades can’t separate skill from chance.'),
    q('N', 'reasoning', 'Why record how you felt during losing streaks?', 'It shows whether you can keep the rules', ['Feelings change the prices', 'It earns extra rewards', 'It lowers future losses directly'], 'A style is only useful if you can follow it when it hurts.')
  ]
}
];

const exam = [
  x(1, 'F', 'concept', 'Which style holds positions for days to weeks to catch one move?', 'Swing trading', ['Scalping', 'Day trading', 'Index investing'], 'Swing trades target a single move over days to weeks.'),
  xc(1, 'A', 'A scalper makes 40 trades a day for 20 days. How many trades is that?', 'product', [40, 20], 'int', [60, 200, 8000], ok => `Multiply trades per day by days: 40 × 20 = ${ok}.`),
  xc(2, 'A', 'A position trade goes from $60 to $72. What is the gain in percent?', 'pctChange', [60, 72], 'pct1', [12, 16.7, 120], ok => `Divide the $12 gain by the $60 entry: 12 ÷ 60 = ${ok}.`),
  x(2, 'N', 'reasoning', 'Why does a position trader still exit when a trend breaks, even if the business is fine?', 'It is a trade with an exit rule', ['Good businesses always fall', 'Trends never return', 'Brokers force the exit'], 'A trade follows its plan, not a new investing view.'),
  xc(3, 'A', 'Entry $40, stop $38, target $46. What is the reward-to-risk ratio?', 'ratio', [6, 2], 'num1', [2, 6, 0.3], ok => `Reward is $46 − $40 = $6 and risk is $40 − $38 = $2: 6 ÷ 2 = ${ok} to 1.`),
  x(3, 'A', 'scenario', 'A swing setup offers $2 of reward for $4 of risk. What fits?', 'Skip it', ['Take it with double size to make it worthwhile', 'Take it and remove the stop', 'Take it; ratios don’t matter'], 'A 1:2 ratio needs to be right very often to break even.'),
  x(4, 'F', 'concept', 'What is a daily loss limit?', 'A loss after which trading stops that day', ['A broker’s fee for each loss', 'A stop order on every trade', 'A cap on profits per day'], 'It stops a bad day from spiralling into a much bigger loss.'),
  xc(4, 'A', 'A day trader pays $50 a day in costs for 250 days. What is the total?', 'product', [50, 250], 'usd', [300, 1250, 125000], ok => `Multiply daily costs by days: 50 × 250 = ${ok}.`),
  x(5, 'F', 'concept', 'Which main chart suits a day trader?', '1- to 15-minute charts', ['Weekly charts', 'Monthly charts', 'Yearly charts'], 'Minute charts show the small moves day traders target.'),
  x(5, 'N', 'reasoning', 'Why check the weekly chart before a daily swing trade?', 'To see whether the bigger trend agrees', ['Weekly charts show exact entries', 'Daily charts are unreliable', 'Brokers require it'], 'Trading against a larger trend adds risk.'),
  xc(6, 'A', 'Your loss limit is $180 and your stop is $1.50 away. How many shares fit?', 'ratio', [180, 1.5], 'int', [270, 12, 1800], ok => `Divide the limit by the risk per share: 180 ÷ 1.50 = ${ok} shares.`),
  x(6, 'N', 'reasoning', 'Why do day traders often hold more shares than position traders?', 'Their stops are much tighter', ['Day trades carry no risk', 'Brokers give day traders more cash', 'Their shares are cheaper'], 'With the same loss limit, tighter stops allow more shares.'),
  x(7, 'F', 'concept', 'Why is extended-hours trading riskier for most learners?', 'Thinner markets and wider spreads', ['Prices are fixed after hours', 'Orders are free after hours', 'Brokers guarantee fills'], 'Investor.gov warns of lower liquidity and bigger swings outside regular hours.'),
  xc(7, 'A', 'You hold 150 shares and a gap fills $3 below your stop. What is the extra loss?', 'product', [150, 3], 'usd', [153, 50, 4500], ok => `Multiply shares by the gap: 150 × $3 = ${ok}.`),
  xc(8, 'A', 'Yearly costs of $900 on a $30,000 account are what share of it?', 'pctOf', [900, 30000], 'pct1', [0.3, 9, 33.3], ok => `Divide costs by the account: 900 ÷ 30,000 = ${ok}.`),
  x(8, 'A', 'scenario', 'Your practice results ignore costs. What should you do before judging them?', 'Subtract estimated costs', ['Double the results', 'Ignore costs as small', 'Judge the results only by the winning trades'], 'Costs can turn an apparent profit into a loss.'),
  x(9, 'F', 'concept', 'Moving from swing trading into unplanned day trades is called what?', 'Style drift', ['Rebalancing', 'Hedging', 'Averaging down'], 'Drifting between styles adds risk the plan didn’t cover.'),
  x(9, 'A', 'scenario', 'You work during market hours. Which style fits least?', 'Day trading', ['Swing trading', 'Position trading', 'Index investing'], 'Day trading needs attention while markets are open.'),
  xc(10, 'A', 'Your practice account is $60,000, your limit 1% and your stop $4 away. How many shares fit?', 'ratio', [600, 4], 'int', [1500, 60, 240], ok => `The limit is $600; 600 ÷ 4 = ${ok} shares.`),
  x(10, 'N', 'reasoning', 'What is the main aim of a one-month style test?', 'Learn what the style demands', ['Make the largest practice profit', 'Prove the style always works', 'Beat other learners'], 'One month shows the work and feelings involved, not long-run results.')
];

module.exports = {unit: 61, tier: 'compact', status: 'complete', title: 'Trading Styles and Time Horizons', lessons, exam, sources: SRC};
