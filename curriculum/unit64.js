/* Unit 64: Day Trading Concepts and Risks (compact tier, plain-language standard). Trading block (61–69).
   Facts checked 2026-12-11 against sources already verified for earlier units:
   - Market orders fill at the next available price, which can differ from the last quote in fast markets; stops
     become market orders when triggered; limit orders may not fill (Investor.gov, Types of Orders; FINRA, Order Up).
   - Extended-hours trading can have lower liquidity, wider spreads and more volatility (Investor.gov, Extended-Hours
     Trading bulletin).
   - Higher potential return comes with higher risk (Investor.gov, Risk and return).
   SOURCE GAP: no source in curriculum/sources.js covers FINRA’s pattern-day-trader rule or margin requirements for day
   trading. The unit says only that special rules apply to frequent day trading in margin accounts and tells learners
   to check FINRA and their broker; no account minimums, trade counts or leverage figures are given. No statistics on
   day-trader success rates are quoted. Before launch, add verified FINRA sources and recheck Lesson 6. All numbers
   are fictional teaching examples. TradeQuest practice trades are market orders on simulated prices. */
const {pick} = require('./sources');
const {q, x, c, xc, chk} = require('./compact');
const SRC = pick('orders', 'finraOrders', 'extHours', 'risk');

const lessons = [
{
  title: 'What Day Trading Involves', level: 'Foundational', minutes: 5,
  objectives: ['Describe a day trader’s routine.', 'Explain why every position closes by day’s end.', 'Count the decisions in a trading day.'],
  intro: 'Day trading means opening and closing every position within one trading day. It is often shown as exciting and easy. In reality it is demanding, expensive and risky, and this unit explains why in plain terms.',
  sections: [
    {h: 'A typical day', blocks: [
      {p: 'A day trader prepares before the market opens: checking news, marking key price levels and choosing a short watch list. During the session, they wait for setups on minute charts, enter, manage and exit trades, often several times an hour. Before the close, they exit everything, so no position is exposed to overnight news. After the close, they review the day’s trades. This routine fills the whole trading day and more. Unlike swing or position trading, it can’t be done around a normal job, because the opportunities and risks happen during market hours.'},
      {table: {head: ['Time', 'Activity'], rows: [['Before the open', 'News, levels, watch list'], ['Opening period', 'Fast moves; many traders most active'], ['Midday', 'Often quieter; fewer setups'], ['Before the close', 'Exit all positions'], ['After the close', 'Review and record every trade']]}}
    ]},
    {h: 'Many small decisions', blocks: [
      {p: 'A day trader might make 5 to 20 trades a day, each needing a decision to enter, to manage and to exit. That is dozens of judgements under time pressure, every day. Each one is a chance for error or emotion. The moves being targeted are usually small, perhaps a fraction of a percent, so small mistakes matter a lot. This is very different from a long-term investor making a handful of decisions a year. The rest of this unit looks at the costs, risks and pressures that come with that pace, so you can judge the activity clearly rather than through its marketing.'},
      chk('You make 10 trades a day, each with an entry, management and exit decision. How many decisions?', '30', ['10', '3', '13'], ['That counts trades, not decisions.', 'That counts the decisions in one trade.', 'That adds instead of multiplying.'], 'Three decisions for each of 10 trades: 3 × 10 = 30 decisions a day.')
    ]}
  ],
  terms: [['Day trading', 'Opening and closing all positions within one day.'], ['Watch list', 'A short list of shares to monitor.'], ['Session', 'The hours when the market is open for regular trading.']],
  recap: ['Day traders close everything before the end of the day.', 'The routine fills the whole market day.', 'Many quick decisions mean many chances for error.'],
  sources: [SRC.orders, SRC.risk],
  quiz: [
    q('F', 'concept', 'What does a day trader do with open positions before the close?', 'Closes them all', ['Holds them overnight for gains', 'Converts them to long-term holdings', 'Adds to them for the next day'], 'Closing everything avoids overnight gap risk.'),
    q('F', 'concept', 'Why can’t day trading usually fit around a 9-to-5 job?', 'It needs attention during market hours', ['It can only be done at weekends and on holidays', 'Brokers forbid trading by employees', 'It requires a separate office'], 'Setups and risks happen while the market is open.'),
    q('F', 'concept', 'What is a watch list?', 'A short list of shares to monitor', ['A list of past winning trades', 'A broker’s list of fees and charges', 'A list of company earnings'], 'Day traders narrow their focus to a few shares each day.'),
    c('A', 'A day trader makes 12 trades a day for 5 days. How many trades is that?', 'product', [12, 5], 'int', [17, 60.5, 125], ok => `Multiply trades per day by days: 12 × 5 = ${ok} trades in the week.`),
    c('A', 'A target move is 0.4% on a $50 share. How many dollars is that per share?', 'share', [50, 0.4], 'usd2', [2, 0.02, 20], ok => `Take 0.4% of $50: 50 × 0.004 = ${ok} per share, a small move.`),
    q('A', 'scenario', 'Near the close, a day trade is losing and you want to hold it overnight. What fits the style?', 'Exit, as day trading rules require', ['Hold it and hope for a better open', 'Add more to lower your average cost', 'Turn it into a long-term investment'], 'Holding a losing day trade overnight breaks the style’s core rule.'),
    q('N', 'reasoning', 'Why do small mistakes matter more in day trading?', 'The targeted moves are usually small', ['Small mistakes are fined by exchanges', 'Day traders can’t use stop orders', 'Every trade must win to stay open'], 'When a target is a fraction of a percent, a small error can erase the gain.'),
    q('N', 'reasoning', 'Why is the after-close review part of the routine?', 'It turns each day’s trades into lessons', ['Brokers require a daily report', 'It lets you change the day’s results afterwards', 'Markets reopen for reviews'], 'Reviewing every trade shows which rules worked and which were broken.')
  ]
},
{
  title: 'How Prices Move During the Day', level: 'Foundational', minutes: 5,
  objectives: ['Describe common intraday patterns.', 'Explain why the open is often volatile.', 'Measure a day’s range.'],
  intro: 'Prices don’t move evenly through the day. The open often brings fast swings as overnight news is absorbed, midday can be quieter, and activity often picks up again near the close. These rhythms shape when day traders act.',
  sections: [
    {h: 'The day’s rhythm', blocks: [
      {p: 'At the **open**, orders that built up overnight meet the market, so prices can move sharply and spreads can be wider for a short time. Many day traders focus on this period because moves are larger, but so is the risk of being caught on the wrong side. **Midday** is often calmer, with fewer large moves. Activity often rises again toward the **close**, as traders and funds adjust positions. These are common tendencies, not rules: big news can move prices at any time, and some days are quiet throughout.'},
      {table: {head: ['Period', 'Common pattern', 'Risk for day traders'], rows: [['Open', 'Fast moves, wider spreads', 'Sharp reversals'], ['Midday', 'Quieter, smaller moves', 'Few setups; over-trading'], ['Close', 'Activity rises again', 'Rushed exits']]}}
    ]},
    {h: 'The day’s range', blocks: [
      {p: 'The **day’s range** is the gap between the day’s high and low. It tells a day trader how much room the share typically moves in a session. A share with a $1 average range on a $50 price moves about 2% a day; one with a $5 range moves 10%. Wider ranges offer bigger potential moves but also bigger, faster losses, and stops must be wider. Many day traders mark the **opening range**, the high and low of the first part of the session, and watch for prices breaking out of it. Like any pattern, such breakouts often fail.'},
      chk('A share’s high today is $48.60 and its low is $46.20. What is the day’s range?', '$2.40', ['$94.80', '$46.20', '$48.60'], ['That adds the high and low.', 'That is the low, not the range.', 'That is the high, not the range.'], 'Subtract the low from the high: 48.60 − 46.20 = $2.40.')
    ]}
  ],
  terms: [['Open', 'The start of the regular trading session.'], ['Day’s range', 'The gap between the day’s high and low.'], ['Opening range', 'The high and low of the first part of the session.']],
  recap: ['The open is often fast and volatile.', 'Midday is often quieter.', 'The day’s range shows typical room to move.'],
  sources: [SRC.orders, SRC.risk],
  quiz: [
    q('F', 'concept', 'Which period of the day often has the fastest moves?', 'The open', ['Midday', 'The weekend', 'An hour after the close'], 'Overnight orders and news meet the market at the open.'),
    q('F', 'concept', 'What is the gap between the day’s high and low called?', 'The day’s range', ['The spread', 'The gap', 'The trend'], 'The range shows how far the price moved during the session.'),
    c('A', 'High $73.40, low $71.90. What is the day’s range?', 'diff', [73.4, 71.9], 'usd2', [145.3, 71.9, 73.4], ok => `Subtract the low from the high: 73.40 − 71.90 = ${ok}.`),
    c('A', 'A $40 share has a $1.20 daily range. What is that as a percentage?', 'pctOf', [1.2, 40], 'pct1', [1.2, 33.3, 12], ok => `Divide the range by the price: 1.20 ÷ 40 = ${ok} of the price.`),
    q('A', 'scenario', 'Midday is quiet and you feel bored, so you take a weak setup. What is the risk?', 'Over-trading out of boredom', ['Midday trades are always winners', 'There is no risk in a quiet market', 'Brokers block midday trades'], 'Quiet periods tempt traders into setups that don’t meet their rules.'),
    q('A', 'scenario', 'A share breaks above its opening range, then falls back inside within minutes. What happened?', 'A failed breakout', ['A guaranteed new uptrend', 'A sign to double your size', 'A broker error on the price'], 'Breakouts often fail, which is why stops and sizing matter.'),
    q('N', 'reasoning', 'Why can spreads be wider just after the open?', 'Prices are still settling after overnight orders', ['Exchanges charge a higher fee during the opening hour', 'Fewer shares exist at the open', 'Spreads are fixed by time of day'], 'Early uncertainty means buyers and sellers are further apart.'),
    q('N', 'reasoning', 'Why do wider daily ranges need wider stops?', 'Normal moves would hit a tight stop', ['Wide ranges never reverse', 'Brokers set stops by range', 'Tight stops cost more in commission than wide ones'], 'A stop inside the usual range triggers on ordinary swings.')
  ]
},
{
  title: 'Liquidity, Spreads and Slippage', level: 'Applied', minutes: 5,
  objectives: ['Explain liquidity and slippage.', 'Calculate slippage on a fast fill.', 'Choose liquid shares for short trades.'],
  intro: 'In day trading, the price you see is not always the price you get. Spreads and slippage take a slice of every trade, and in fast or thin markets that slice can be large compared with the small moves being targeted.',
  sections: [
    {h: 'Liquidity', blocks: [
      {p: '**Liquidity** describes how easily you can buy or sell without moving the price. Large, widely held shares usually have many buyers and sellers, tight spreads and fast fills. Small or thinly traded shares may have wide spreads and few orders at each price, so even a modest order can move the price against you. Investor.gov notes that market orders fill at the next available price, which may differ from the last quote in fast-moving markets. Day traders usually stick to highly liquid shares, because their small targets can’t absorb large trading costs.'},
      {table: {head: ['Share', 'Spread', 'Typical fill', 'Day-trading fit'], rows: [['Large, busy', '1 cent', 'Near the quote', 'Better'], ['Mid-size', '5 cents', 'Usually close', 'Possible'], ['Thin, small', '25+ cents', 'Can slip far', 'Poor']]}}
    ]},
    {h: 'Slippage', blocks: [
      {p: '**Slippage** is the difference between the price you expected and the price you got. If you place a market order to buy at a quoted $20.00 and it fills at $20.06 because the price moved, you have 6 cents of slippage. On 500 shares, that is $30, before the trade has even started. Stops are especially prone to slippage, because they become market orders just as prices move quickly. Slippage happens in both directions, but in fast markets it tends to work against the trader who is chasing the move. Counting slippage as a cost keeps your records honest.'},
      chk('You expect to buy 400 shares at $15.00 but fill at $15.05. What is the slippage cost?', '$20', ['$0.05', '$6,020', '$200'], ['That is the slippage on one share.', 'That is the whole position value.', 'That uses 50 cents of slippage.'], 'Multiply the 5-cent slippage by 400 shares: 400 × 0.05 = $20.')
    ]}
  ],
  terms: [['Liquidity', 'How easily you can trade without moving the price.'], ['Slippage', 'The gap between expected and actual fill price.'], ['Thin market', 'A market with few buyers and sellers.']],
  recap: ['Liquid shares have tight spreads and fast fills.', 'Slippage is a real trading cost.', 'Day traders favour the most liquid shares.'],
  sources: [SRC.orders, SRC.finraOrders],
  quiz: [
    q('F', 'concept', 'The gap between your expected price and actual fill is called what?', 'Slippage', ['The spread', 'The commission', 'The range'], 'Slippage happens when the price moves before your order fills.'),
    q('F', 'concept', 'Which shares usually suit day trading best?', 'Highly liquid, widely traded shares', ['Thinly traded small shares', 'Shares with very wide spreads', 'Shares that rarely trade at all'], 'Liquid shares have tight spreads and reliable fills.'),
    c('A', 'You sell 300 shares expecting $42.10 but fill at $42.02. What is the slippage cost?', 'product', [300, 0.08], 'usd', [8, 2.4, 12630], ok => `Slippage is 8 cents a share: 300 × 0.08 = ${ok}.`),
    c('A', 'A $10 share has a $0.20 spread. What is the spread as a percentage?', 'pctOf', [0.2, 10], 'pct1', [0.2, 20, 50], ok => `Divide the spread by the price: 0.20 ÷ 10 = ${ok} of the price.`),
    q('A', 'scenario', 'A thinly traded share looks exciting but has a 30-cent spread on a $6 price. What fits a day trader?', 'Avoid it; costs swamp small moves', ['Trade it with a bigger size', 'Use a market order to get in fast', 'Ignore the spread entirely'], 'A 5% spread is far larger than the moves day traders target.'),
    q('A', 'scenario', 'Your stop triggers during a sharp drop and fills 15 cents below it. What is this?', 'Slippage on a fast-moving stop', ['A broker mistake to report', 'A sign the stop was too wide', 'An extra fee for using stops'], 'Stops become market orders, so fast moves can fill them below the stop price.'),
    q('N', 'reasoning', 'Why does slippage matter more for day traders than investors?', 'Small targets leave little room for costs', ['Investors never face slippage on their orders', 'Day traders pay a slippage tax', 'Slippage only happens intraday'], 'A few cents can be a large share of a small intraday gain.'),
    q('N', 'reasoning', 'Why do thin markets move against larger orders?', 'Few orders sit at each price level', ['Exchanges punish large orders', 'Thin shares are always falling, so buyers stay away', 'Brokers delay large orders'], 'Filling a big order uses up the best prices, pushing the fill further away.')
  ]
},
{
  title: 'Intraday Levels and Setups', level: 'Applied', minutes: 5,
  objectives: ['Mark key intraday price levels.', 'Describe two common day-trading setups.', 'Calculate risk on an intraday trade.'],
  intro: 'Day traders use many of the same tools as swing traders, but on much shorter charts. Marking a few key levels before the open gives a framework for the day and keeps decisions tied to a plan.',
  sections: [
    {h: 'Levels to mark', blocks: [
      {p: 'Before the open, day traders often mark the **previous day’s high and low**, the **previous close**, any **overnight gap**, and round numbers near the price. During the session, they add the **opening range**. These levels act like the support and resistance from Unit 44, but on a smaller scale. When price approaches one, traders watch for either a bounce or a break. Marking levels in advance stops you from inventing reasons mid-session and gives natural places for entries, stops and targets.'},
      {table: {head: ['Level', 'Why it matters'], rows: [['Previous high and low', 'Where buyers or sellers stepped in yesterday'], ['Previous close', 'Reference for gaps'], ['Opening range', 'First battle of the day'], ['Round numbers', 'Orders often cluster there']]}}
    ]},
    {h: 'Two common setups', blocks: [
      {p: 'A **range breakout** buys when price moves above the opening range high, with a stop just inside the range. A **pullback to a level** buys when price dips back to a marked support level in a rising day, with a stop just below the level. Both need confirmation, such as rising volume, and both fail often. Because day trades target small moves, the stop distance is usually small too, measured in cents rather than dollars. That allows larger share counts, but it also means slippage and spreads take a bigger bite of each trade.'},
      chk('You buy a breakout at $30.40 with a stop at $30.15. What is the risk per share?', '$0.25', ['$30.15', '$2.50', '$0.40'], ['That is the stop price, not the risk.', 'That is ten times the real risk.', 'That uses the cents of the entry price.'], 'Subtract the stop from the entry: 30.40 − 30.15 = $0.25 a share.')
    ]}
  ],
  terms: [['Range breakout', 'Entering as price moves beyond a marked range.'], ['Previous close', 'Yesterday’s final regular-session price.'], ['Confirmation', 'Extra evidence that a move is real, like volume.']],
  recap: ['Mark key levels before the open.', 'Breakouts and pullbacks are common setups.', 'Small stops mean costs bite harder.'],
  sources: [SRC.orders, SRC.finraOrders],
  quiz: [
    q('F', 'concept', 'Which level shows where yesterday’s regular session ended?', 'The previous close', ['The opening range high', 'The day’s range', 'The overnight low'], 'The previous close is the reference point for any gap.'),
    q('F', 'concept', 'Why mark levels before the market opens?', 'To tie decisions to a plan', ['To guarantee winning trades', 'Because brokers require it', 'To make prices respect them'], 'Pre-marked levels stop you inventing reasons mid-session.'),
    c('A', 'Entry $55.80, stop $55.50. You buy 600 shares. What is the total risk?', 'product', [0.3, 600], 'usd', [30, 1800, 33480], ok => `Risk is 30 cents a share: 0.30 × 600 = ${ok}.`),
    c('A', 'Your loss limit is $150 and your stop is $0.25 away. How many shares fit?', 'ratio', [150, 0.25], 'int', [37, 6000, 150], ok => `Divide the limit by the risk per share: 150 ÷ 0.25 = ${ok} shares.`),
    q('A', 'scenario', 'Price breaks above the opening range on very low volume. What fits?', 'Treat it with caution; confirmation is weak', ['Buy at once with double size', 'Assume the breakout must hold', 'Remove your stop to give it room'], 'Low volume suggests few buyers support the move.'),
    q('A', 'scenario', 'Mid-session you think of a new “level” that justifies a trade you want. What is the risk?', 'You are inventing reasons after the fact', ['Nothing; new levels are always valid', 'The level will certainly hold', 'It lowers your costs'], 'Pre-marked levels keep decisions honest; new ones mid-trade often reflect wishes.'),
    q('N', 'reasoning', 'Why do small stops allow larger share counts?', 'Less risk per share fits more shares in the limit', ['Small stops remove all risk', 'Brokers give more shares to day traders', 'Larger counts lower the spread'], 'With a fixed loss limit, risk per share sets the share count.'),
    q('N', 'reasoning', 'Why do day-trading setups need confirmation?', 'Many breakouts and bounces fail', ['Confirmation guarantees that the setup will succeed', 'Exchanges require it', 'Setups never fail'], 'Extra evidence filters out some weak signals, though not all.')
  ]
},
{
  title: 'Daily Limits and Risk Per Trade', level: 'Applied', minutes: 5,
  objectives: ['Set a risk per trade and a daily loss limit.', 'Explain why a daily stop protects the account.', 'Calculate how many losing trades a limit allows.'],
  intro: 'Because day traders make many trades quickly, losses can stack up within hours. Two limits, one for each trade and one for the whole day, are the most important protections a day trader can have.',
  sections: [
    {h: 'Two limits', blocks: [
      {p: 'The **risk per trade** is the most you will lose if a single trade hits its stop, often a small percentage of the account. The **daily loss limit** is the most you will lose in a day before you stop trading entirely, often a few times the risk per trade. For example, with a $30,000 account, you might risk $90 per trade and stop for the day after losing $270. These are example numbers, not advice. The daily limit matters because losing streaks happen, and the urge to win back losses is strongest right after them, when judgement is weakest.'},
      {table: {head: ['Account', 'Risk per trade', 'Daily limit', 'Losing trades allowed'], rows: [['$30,000', '$90 (0.3%)', '$270', '3'], ['$20,000', '$100 (0.5%)', '$300', '3'], ['$10,000', '$50 (0.5%)', '$200', '4']]}}
    ]},
    {h: 'Why stopping helps', blocks: [
      {p: 'Stopping after a set loss can feel like giving up, but it protects the account from the worst days. Without a limit, a bad morning can become a disaster by afternoon, as traders raise sizes, abandon stops and chase moves. A limit turns that open-ended risk into a known maximum. It also gives you time to review what went wrong while it is fresh. Some traders also set a **weekly limit**. The limits only work if they are written before the day starts and followed without exceptions, which is why many traders log off completely once they hit them.'},
      chk('Risk per trade is $120 and the daily limit is $480. How many full losing trades does the limit allow?', '4', ['3', '5', '360'], ['That would leave $120 of the limit unused.', 'That would exceed the limit by $120.', 'That subtracts instead of dividing.'], 'Divide the daily limit by the risk per trade: 480 ÷ 120 = 4.')
    ]}
  ],
  terms: [['Risk per trade', 'The most lost if one trade hits its stop.'], ['Daily loss limit', 'The loss after which trading stops for the day.'], ['Weekly limit', 'A loss cap across a whole week.']],
  recap: ['Set a risk per trade and a daily limit.', 'Losses are worst right after losses.', 'Write limits in advance and log off when hit.'],
  sources: [SRC.risk, SRC.orders],
  quiz: [
    q('F', 'concept', 'In day trading, what does a daily loss limit set?', 'The loss after which you stop for the day', ['The most you can gain in one day', 'A broker’s cap on trades per day', 'A stop order on each single trade'], 'It caps how much one bad day can cost, however the session goes.'),
    q('F', 'concept', 'When is the urge to win back losses usually strongest?', 'Right after a loss', ['At the start of a fresh week', 'After a long winning streak', 'During a quiet midday'], 'Emotions run high right after losing, when judgement is weakest.'),
    c('A', 'Your account is $40,000 and you risk 0.25% per trade. What is that in dollars?', 'share', [40000, 0.25], 'usd', [1000, 10000, 400], ok => `Take 0.25% of $40,000: 40,000 × 0.0025 = ${ok} per trade.`),
    c('A', 'Your daily limit is $375 and risk per trade is $75. How many losing trades fit?', 'ratio', [375, 75], 'int', [300, 450, 4], ok => `Divide the daily limit by the risk per trade: 375 ÷ 75 = ${ok}.`),
    q('A', 'scenario', 'You hit your daily limit and feel sure the next trade will win. What fits?', 'Stop trading for the day', ['Take one more trade to recover', 'Double the size to win it back', 'Raise the limit just for today'], 'The limit exists for this moment, when confidence and judgement don’t match.'),
    q('A', 'scenario', 'You set your limits mid-morning after two losses. What is the problem?', 'Limits should be set before the day starts', ['Limits should never be written down', 'Morning limits are always too strict', 'There is no problem with that'], 'Limits set under stress tend to be bent to allow more trading.'),
    q('N', 'reasoning', 'Why does a daily limit turn open-ended risk into a known maximum?', 'It caps losses no matter how the day goes', ['It guarantees the next day wins', 'It removes the need for stops', 'It shrinks every trade so each loss is tiny'], 'Without a cap, a bad morning can spiral into a disaster.'),
    q('N', 'reasoning', 'Why do many traders log off completely after hitting the limit?', 'Staying on screen invites rule-breaking', ['Brokers lock accounts at limits', 'Prices stop moving once your account hits a limit', 'It lowers the day’s costs'], 'Removing temptation is easier than resisting it.')
  ]
},
{
  title: 'Borrowing and Day Trading Rules', level: 'Applied', minutes: 5,
  objectives: ['Explain how margin magnifies day-trading losses.', 'Know that special rules apply to frequent day trading.', 'Calculate a leveraged intraday loss.'],
  intro: 'Many day traders use borrowed money, called margin, to make small moves worthwhile. That magnifies losses as well as gains. In the US, special rules also apply to people who day trade frequently in margin accounts.',
  sections: [
    {h: 'Margin magnifies everything', blocks: [
      {p: 'A **margin account** lets you borrow from your broker to buy more than your cash alone allows. If you control $40,000 of shares with $20,000 of your own money, a 1% move changes your equity by 2%. That works both ways. A series of small losses on a leveraged position can quickly eat into your own money, and you still owe the loan plus interest. If your account value falls too far, the broker can demand more money or sell your positions without asking, as earlier units described. Leverage doesn’t improve a method; it only makes its results, good or bad, bigger.'},
      {table: {head: ['Own money', 'Position', 'Price move', 'Change in own money'], rows: [['$20,000', '$20,000', '−1%', '−1%'], ['$20,000', '$40,000', '−1%', '−2%'], ['$20,000', '$80,000', '−1%', '−4%']]}}
    ]},
    {h: 'Special rules', blocks: [
      {p: 'In the US, FINRA and brokers apply special rules to customers who day trade frequently in margin accounts. These rules can set minimum account balances and limit trading when they aren’t met, and brokers may add stricter requirements of their own. The details change from time to time and vary by broker, so this course doesn’t quote specific numbers. If you ever consider day trading with real money, read FINRA’s current guidance and your broker’s margin agreement first. TradeQuest practice accounts don’t use margin, so none of these rules apply in the simulation.'},
      chk('You control $50,000 with $25,000 of your own. The position falls 2%. What share of your money is lost?', '4%', ['2%', '1%', '50%'], ['That ignores the borrowed half of the position.', 'That halves the effect instead of doubling it.', 'That is the borrowed share, not the loss.'], 'The $1,000 loss is 4% of your $25,000: 1,000 ÷ 25,000 = 4%.')
    ]}
  ],
  terms: [['Margin account', 'An account that lets you borrow to invest.'], ['Equity', 'Your own money in the account after the loan.'], ['Leverage', 'Controlling more than your own money allows.']],
  recap: ['Margin magnifies gains and losses.', 'Special US rules apply to frequent day trading.', 'Check FINRA and your broker before real trading.'],
  sources: [SRC.risk, SRC.orders],
  quiz: [
    q('F', 'concept', 'What does a margin account let you do?', 'Borrow from your broker to invest', ['Avoid paying any trading costs', 'Trade with a guarantee against any losses', 'Hold shares only overnight'], 'Margin is borrowed money that increases your exposure.'),
    q('F', 'concept', 'Where should you check the current rules for frequent day trading in the US?', 'FINRA’s guidance and your broker', ['A trading forum or chat group', 'A social media video', 'The company’s annual report'], 'Rules and broker requirements change, so check official sources.'),
    c('A', 'You control $60,000 with $30,000 of your own. The position falls 1.5%. What is the dollar loss?', 'share', [60000, 1.5], 'usd', [450, 1500, 9000], ok => `Take 1.5% of the $60,000 position: 60,000 × 0.015 = ${ok}.`),
    c('A', 'A $900 loss hits $30,000 of your own money. What share is that?', 'pctOf', [900, 30000], 'pct1', [0.9, 9, 33.3], ok => `Divide the loss by your own money: 900 ÷ 30,000 = ${ok}.`),
    q('A', 'scenario', 'Your leveraged account falls far enough that the broker asks for more money. What can happen if you don’t pay?', 'The broker can sell your positions', ['The loss is cancelled by the broker', 'The account pauses until prices rise', 'Nothing happens until you agree'], 'Brokers can sell holdings to cover the loan without asking first.'),
    q('A', 'scenario', 'Does TradeQuest’s practice account use margin?', 'No; it uses only practice cash', ['Yes; up to four times your cash', 'Yes; but only for day trades', 'Only after reaching a high level'], 'The simulation has no borrowing, so margin rules don’t apply.'),
    q('N', 'reasoning', 'Why doesn’t leverage improve a trading method?', 'It only makes results bigger, good or bad', ['It raises the win rate of every trade', 'It removes trading costs by spreading them out', 'It turns losses into gains'], 'A method with no edge just loses faster with leverage.'),
    q('N', 'reasoning', 'Why doesn’t this course quote specific day-trading rule numbers?', 'Rules and broker requirements change', ['There are no rules for day trading', 'The numbers are secret', 'Rules only apply outside the US'], 'Checking current official guidance avoids relying on out-of-date figures.')
  ]
},
{
  title: 'The Cost Mountain', level: 'Applied', minutes: 5,
  objectives: ['Add up yearly day-trading costs.', 'Compare costs with the account size.', 'Explain the gross-versus-net gap.'],
  intro: 'Day traders pay spreads, slippage and sometimes commissions on every trade, often many times a day. Over a year, these costs can add up to a mountain that a trader must climb before earning anything.',
  sections: [
    {h: 'Adding it up', blocks: [
      {p: 'Suppose a day trader makes 10 round trips a day, each costing $4 in spreads and slippage, for 250 trading days. That is 2,500 round trips and $10,000 a year in costs. On a $25,000 account, the trader must earn 40% a year before costs just to break even. Add any commissions, data fees, platform fees or margin interest and the mountain gets higher. Taxes on short-term gains, which Unit 70 discusses, come on top. A method that looks profitable before costs can be clearly unprofitable after them. This gap between **gross** and **net** results is where many day traders fall short.'},
      {table: {head: ['Cost', 'Example per year'], rows: [['Spreads and slippage', '$10,000'], ['Data and platform fees', '$1,200'], ['Margin interest', 'Varies'], ['Taxes on short-term gains', 'Depends on profits and tax situation']]}}
    ]},
    {h: 'Gross and net', blocks: [
      {p: '**Gross** results are before costs; **net** results are after them. Trading promotions often show gross results, or results from a short lucky period. Always ask for net results over a long period. In your own records, track both. If your gross result is positive but your net is negative, your method may have a small edge that costs swallow. Trading less often, choosing more liquid shares and using limit orders where suitable can reduce costs, but they rarely disappear. For most people, a broad index fund with tiny costs is a far lower mountain to climb.'},
      chk('A day trader’s gross profit is $6,000 and costs are $8,500. What is the net result?', '−$2,500', ['$14,500', '$6,000', '$2,500'], ['That adds costs instead of subtracting them.', 'That is the gross result, before costs.', 'That gets the sign wrong; costs exceed profit.'], 'Subtract costs from gross: 6,000 − 8,500 = −$2,500.')
    ]}
  ],
  terms: [['Gross result', 'Profit or loss before costs.'], ['Net result', 'Profit or loss after costs.'], ['Break-even return', 'The return needed just to cover costs.']],
  recap: ['Costs add up to a mountain over a year.', 'Judge results net of all costs.', 'Index funds have a far lower cost mountain.'],
  sources: [SRC.orders, SRC.risk],
  quiz: [
    q('F', 'concept', 'What are results after all costs called?', 'Net results', ['Gross results', 'Paper results', 'Expected results'], 'Net results show what the trader actually keeps.'),
    q('F', 'concept', 'Which figure do trading promotions often show?', 'Gross results', ['Net results after all costs', 'Audited results over ten years', 'Results including all losses'], 'Gross figures leave out the costs that decide real outcomes.'),
    c('A', '8 round trips a day at $5 each for 250 days. What is the yearly cost?', 'product', [8, 5, 250], 'usd', [263, 2000, 1000], ok => `8 × 5 = $40 a day; 40 × 250 = ${ok} a year.`),
    c('A', 'Yearly costs of $9,000 on a $30,000 account need what return to break even?', 'pctOf', [9000, 30000], 'pct1', [9, 3.3, 300], ok => `Divide costs by the account: 9,000 ÷ 30,000 = ${ok}.`),
    c('A', 'Gross profit $4,200, costs $3,100. What is the net result?', 'diff', [4200, 3100], 'usd', [7300, 3100, 4200], ok => `Subtract costs from gross: 4,200 − 3,100 = ${ok}.`),
    q('A', 'scenario', 'Your practice records show a gross gain but a net loss. What does this suggest?', 'Costs are swallowing a small edge', ['The method is clearly profitable', 'Costs don’t apply to real trades', 'The records must be wrong'], 'A small gross edge can vanish once costs come off.'),
    q('N', 'reasoning', 'Why ask for net results over a long period?', 'Short gross results hide costs and luck', ['Long periods always show losses', 'Net results are always higher than gross results', 'Regulators ban short results'], 'Only long, net records show what a method really delivers.'),
    q('N', 'reasoning', 'Why is an index fund a lower cost mountain?', 'It trades rarely and charges little', ['It has no costs of any kind, unlike trading', 'It always beats day traders', 'Its costs are paid by the exchange'], 'Low turnover and low fees keep the break-even return tiny.')
  ]
},
{
  title: 'Competing With Professionals', level: 'Applied', minutes: 5,
  objectives: ['Describe who else trades intraday.', 'Explain the speed and information gap.', 'Judge where a small trader can and can’t compete.'],
  intro: 'When you day trade, you are not just betting on a share. You are trading against other people and firms, many of them professionals with faster systems, more data and lower costs. Knowing who is on the other side helps you judge the odds.',
  sections: [
    {h: 'Who is on the other side', blocks: [
      {p: 'Intraday markets include **market makers**, who post bids and asks and earn the spread; **professional trading firms**, many using computer programs that react in fractions of a second; **institutions** such as funds adjusting large positions; and other individual traders. Investor.gov’s glossary describes market makers as firms that stand ready to buy and sell at publicly quoted prices. Professionals often have faster connections, better data, lower costs and teams that study markets full time. An individual day trader using a phone or a home computer is at a disadvantage in speed and information.'},
      {table: {head: ['Participant', 'Advantage'], rows: [['Market makers', 'Earn the spread; see order flow'], ['Trading firms', 'Speed, data, low costs'], ['Institutions', 'Size and research'], ['Individuals', 'Flexibility; can choose not to trade']]}}
    ]},
    {h: 'Where an individual stands', blocks: [
      {p: 'Individuals can’t win a race on speed. Their main advantages are flexibility and patience: they can wait for clear setups, trade small sizes in liquid shares and step away completely when conditions are poor. They don’t have to trade every day, and they don’t answer to clients. Many experienced people conclude that these advantages are more valuable over longer time frames, such as swing or position trading, or in long-term investing, than in the fast intraday game. Understanding the competition is not meant to discourage learning; it is meant to set realistic expectations.'},
      chk('Which advantage can an individual trader usually use that a large firm can’t?', 'Choosing not to trade at all', ['Faster order connections to the exchange', 'Lower costs per trade', 'More market data'], ['Professional firms usually have the speed edge.', 'Large firms usually pay less per trade.', 'Professionals usually have better data feeds.'], 'Individuals can wait or step away; many firms must stay active.')
    ]}
  ],
  terms: [['Market maker', 'A firm that posts prices to buy and sell.'], ['Trading firm', 'A professional firm that trades its own money.'], ['Speed edge', 'An advantage from acting faster than others.']],
  recap: ['Professionals dominate intraday speed and data.', 'Individuals can’t win on speed.', 'Patience and flexibility are the individual’s edges.'],
  sources: [SRC.orders, SRC.risk],
  quiz: [
    q('F', 'concept', 'Who posts bids and asks and earns the spread?', 'Market makers', ['Long-term index investors', 'Company boards of directors', 'Fund shareholders'], 'Market makers stand ready to buy and sell at quoted prices.'),
    q('F', 'concept', 'Which advantage do professional trading firms often have?', 'Speed and data', ['Guaranteed profits on trades', 'Exemption from all costs', 'Advance notice of all news'], 'Fast systems and better data give them an edge intraday.'),
    c('A', 'A firm reacts in 0.002 seconds and you in 0.5 seconds. How many times faster is the firm?', 'ratio', [0.5, 0.002], 'int', [25, 2500, 498], ok => `Divide your time by theirs: 0.5 ÷ 0.002 = ${ok} times faster.`),
    c('A', 'A market maker earns a 2-cent spread on 50,000 shares. What is that?', 'product', [50000, 0.02], 'usd', [100, 10000, 2500], ok => `Multiply shares by the spread: 50,000 × 0.02 = ${ok}.`),
    q('A', 'scenario', 'Conditions are choppy and none of your setups appear. What edge can you use?', 'Step away and don’t trade', ['Trade faster than the firms', 'Use bigger sizes to compensate', 'Trade thin shares for bigger moves'], 'Patience is one of the few edges individuals have.'),
    q('A', 'scenario', 'A course says you can out-trade professionals with its speed tool. What fits?', 'Be sceptical; firms invest heavily in speed', ['Buy it, since speed is the key edge', 'Assume firms trade slowly', 'Trade larger with the tool'], 'Individuals rarely win a speed race against professional systems.'),
    q('N', 'reasoning', 'Why might an individual’s edge be larger over longer time frames?', 'Speed matters less as holding periods grow', ['Professionals don’t trade long-term', 'Longer trades have no costs', 'Prices are fixed over months'], 'Patience and analysis count for more when trades last weeks or years.'),
    q('N', 'reasoning', 'Why learn who is on the other side of your trades?', 'It sets realistic expectations', ['It lets you copy their trades', 'It guarantees better fills on every order you place', 'It removes trading risk'], 'Knowing the competition helps you judge the odds honestly.')
  ]
},
{
  title: 'The Mental Load', level: 'Applied', minutes: 5,
  objectives: ['Describe the stress of fast decisions.', 'Recognise signs of tilt.', 'Plan breaks and routines.'],
  intro: 'Day trading is mentally draining. Fast decisions, frequent small losses and constant screen time wear down judgement over a session. Recognising the signs of fatigue and emotional trading is a key safety skill.',
  sections: [
    {h: 'Decision fatigue and tilt', blocks: [
      {p: 'Making many decisions in a row tires the mind, a state often called **decision fatigue**. Late in a long session, traders may skip checks, ignore stops or take weak setups. Losing streaks add emotion. **Tilt**, a word borrowed from card games, describes playing emotionally after a setback: trading bigger, faster and more often to win losses back. Signs include anger at the market, moving stops, abandoning the plan and feeling that you must trade. Tilt can turn a small losing day into a large one in minutes.'},
      {table: {head: ['Warning sign', 'What to do'], rows: [['Anger or frustration', 'Pause for 15 minutes'], ['Moving stops', 'Close the trade and stop'], ['Bigger sizes after losses', 'Return to standard size'], ['Feeling you must trade', 'Log off for the day']]}}
    ]},
    {h: 'Protective routines', blocks: [
      {p: 'Routines help: a fixed start and end time, scheduled breaks away from the screen, a limit on the number of trades a day, and the daily loss limit from Lesson 5. Some traders stop after a set number of losses in a row, even if the daily limit isn’t reached. Sleep, food and exercise affect judgement as much as any indicator. Keeping a short note of your mood before and during each session helps you link bad trades to tiredness or stress. Unit 69 goes deeper into discipline, but for day traders these routines are a basic safety measure.'},
      chk('You’ve lost three trades in a row and feel angry. Your rule is to stop after three straight losses. What fits?', 'Stop trading for the day', ['Trade bigger to recover', 'Take one more to end on a win', 'Move your stops wider'], ['Bigger trades while angry are tilt.', '“One more” is how losing streaks grow.', 'Wider stops increase risk when judgement is weakest.'], 'The rule exists for exactly this moment.')
    ]}
  ],
  terms: [['Decision fatigue', 'Worse judgement after many decisions.'], ['Tilt', 'Trading emotionally after setbacks.'], ['Loss streak rule', 'Stopping after a set number of losses in a row.']],
  recap: ['Many fast decisions tire judgement.', 'Tilt turns small losses into big ones.', 'Breaks, limits and rest protect you.'],
  sources: [SRC.risk, SRC.orders],
  quiz: [
    q('F', 'concept', 'Trading emotionally after setbacks is often called what?', 'Tilt', ['Hedging', 'Scaling', 'Rebalancing'], 'Tilt leads to bigger, faster, riskier trades.'),
    q('F', 'concept', 'What is decision fatigue?', 'Worse judgement after many decisions', ['A fee for making many trades', 'A pause in trading by the exchange', 'A type of chart pattern'], 'A long session of quick choices wears down judgement.'),
    c('A', 'You plan 4 breaks of 10 minutes in a session. How many minutes of breaks is that?', 'product', [4, 10], 'int', [14, 400, 2.5], ok => `Multiply breaks by minutes: 4 × 10 = ${ok} minutes.`),
    c('A', 'You made 15 trades and 6 came after a loss while angry. What share is that?', 'pctOf', [6, 15], 'pct1', [6, 60, 250], ok => `Divide angry trades by all trades: 6 ÷ 15 = ${ok}.`),
    q('A', 'scenario', 'Late in the session you skip your checklist because you’re tired. What is happening?', 'Decision fatigue is weakening your process', ['You are trading more efficiently', 'Checklists are less useful late in the day', 'Tired traders make better choices'], 'Fatigue leads to skipped checks and weaker trades.'),
    q('A', 'scenario', 'You feel you must trade even though no setup appears. What fits?', 'Log off for the day', ['Trade anyway to stay in rhythm', 'Look for a looser setup', 'Trade a thin share for action'], 'Feeling you must trade is a warning sign, not a reason.'),
    q('N', 'reasoning', 'Why can tilt turn a small loss into a large one quickly?', 'Emotional trades are bigger and faster', ['Tilt lowers trading costs', 'Markets move against traders who feel upset', 'Stops stop working on tilt'], 'Abandoning rules while upset multiplies risk.'),
    q('N', 'reasoning', 'Why note your mood before each session?', 'To link bad trades to tiredness or stress', ['Mood changes prices', 'Brokers ask for mood logs', 'Writing your mood down makes trades more profitable'], 'Patterns between mood and results show when not to trade.')
  ]
},
{
  title: 'Practice: A Simulated Session', level: 'Applied', minutes: 5,
  objectives: ['Run a short, rule-based practice session.', 'Apply per-trade and daily limits.', 'Review the session honestly.'],
  intro: 'This practice runs a short, rule-based “day trading” session in TradeQuest with fictional money. The aim is to feel the pace and pressure safely, and to judge honestly whether this style is for you.',
  sections: [
    {h: 'Set up the session', blocks: [
      {p: 'Choose a 30-minute window. Before starting, write in your journal: two or three shares to watch, a risk per trade of 0.25% of your practice account, a session loss limit of three losing trades, a maximum of six trades, and an estimated cost of $4 for each round trip. TradeQuest’s simulated prices move quickly, so the session will feel fast. Use market orders, and carry out stops yourself. Close every position before the 30 minutes end. Note your mood at the start. Remember that simulated prices aren’t real markets; the point is to practise the routine.'},
      {table: {head: ['Rule', 'Setting'], rows: [['Window', '30 minutes'], ['Risk per trade', '0.25% of account'], ['Session stop', 'Three losing trades'], ['Max trades', 'Six'], ['Estimated cost', '$4 per round trip'], ['End', 'All positions closed']]}}
    ]},
    {h: 'Review the session', blocks: [
      {p: 'Afterwards, list each trade with its entry, stop, exit and result in R. Subtract estimated costs. Count rule breaks. Note your mood during the session: did you feel calm, rushed or frustrated? Then answer three questions in your journal. Did I follow every rule? Would this pace be sustainable for six hours a day? Is my net result, after costs, better than doing nothing? Many learners find the session tiring and the net result unimpressive, which is valuable knowledge gained at no cost. Others find it interesting and want to study more. Either outcome is fine.'},
      chk('Your practice account is $100,000 and risk per trade is 0.25%. What is that in dollars?', '$250', ['$2,500', '$25', '$25,000'], ['That uses 2.5% instead of 0.25%, ten times too big.', 'That uses 0.025%, ten times too small.', 'That uses 25%, a hundred times too big.'], 'Take 0.25% of $100,000: 100,000 × 0.0025 = $250.')
    ]}
  ],
  terms: [['Session stop', 'A rule that ends the session after set losses.'], ['Sustainable pace', 'A level of activity you could keep up.'], ['Net of costs', 'After subtracting estimated costs.']],
  recap: ['Run a short session with written limits.', 'Close everything before the end.', 'Judge pace, rules and net results honestly.'],
  sources: [SRC.orders, SRC.risk],
  quiz: [
    q('F', 'concept', 'In this practice, what happens to positions at the end of the 30 minutes?', 'They are all closed', ['They are held overnight', 'They become investments', 'They are left for next time'], 'Closing everything mirrors the day trading rule.'),
    q('F', 'concept', 'Why add an estimated $4 cost per round trip?', 'Practice trades have no real costs', ['TradeQuest charges $4 per trade', 'It earns bonus points', 'Real trades are always free'], 'Adding costs shows what frequent trading would really cost.'),
    c('A', 'You made 6 round trips at an estimated $4 each. What are the costs?', 'product', [6, 4], 'usd', [10, 64, 240], ok => `Multiply trips by the cost of each: 6 × $4 = ${ok}.`),
    c('A', 'Your gross result was $150 and costs were $24. What is the net result?', 'diff', [150, 24], 'usd', [174, 24, 150], ok => `Subtract costs from gross: 150 − 24 = ${ok}.`),
    c('A', 'You followed rules on 4 of 6 trades. What share followed the rules?', 'pctOf', [4, 6], 'pct1', [4, 33.3, 150], ok => `Divide rule-following trades by all trades: 4 ÷ 6 = ${ok}.`),
    q('A', 'scenario', 'You hit three losses in 10 minutes. What do your rules say?', 'End the session', ['Keep going to use the full 30 minutes', 'Double size on the next trade', 'Switch to a different share and continue'], 'The session stop ends trading after three losses.'),
    q('N', 'reasoning', 'Why ask whether the pace is sustainable for six hours?', 'Real day trading lasts all session', ['Practice sessions last six hours', 'Pace has no effect on judgement or on results', 'Six hours is a legal limit'], 'A pace that tires you in 30 minutes would be far harder for a full day.'),
    q('N', 'reasoning', 'Why is “this isn’t for me” a valuable result?', 'You learned it without risking real money', ['It means you failed the lesson', 'It means trading is illegal', 'It guarantees investing profits'], 'Finding out safely is the purpose of practice.')
  ]
}
];

const exam = [
  x(1, 'F', 'concept', 'Which risk does closing every position by the end of the day remove?', 'Overnight gap risk', ['Intraday losses', 'Trading costs', 'Emotional mistakes'], 'Nothing is held when news breaks overnight, so it can’t gap the position.'),
  xc(1, 'A', 'A day trader makes 8 trades a day for 20 days. How many trades is that?', 'product', [8, 20], 'int', [28, 80, 1600], ok => `Multiply trades per day by days: 8 × 20 = ${ok} trades.`),
  x(2, 'F', 'concept', 'Which part of the day often has the fastest moves and widest spreads?', 'The open', ['Midday', 'After the close', 'The weekend'], 'Overnight orders and news meet the market at the open.'),
  xc(2, 'A', 'High $91.25, low $89.75. What is the day’s range?', 'diff', [91.25, 89.75], 'usd2', [181, 89.75, 91.25], ok => `Subtract the low from the high: 91.25 − 89.75 = ${ok}.`),
  xc(3, 'A', 'You buy 800 shares expecting $12.00 and fill at $12.03. What is the slippage cost?', 'product', [800, 0.03], 'usd', [240, 3, 9624], ok => `Multiply the 3-cent slippage by 800 shares: 800 × 0.03 = ${ok}.`),
  x(3, 'N', 'reasoning', 'Why do day traders favour highly liquid shares?', 'Tight spreads and fills protect small targets', ['Liquid shares always rise during the session', 'Brokers require liquid shares', 'Liquid shares have no risk'], 'Costs must stay small compared with the small moves targeted.'),
  xc(4, 'A', 'Your loss limit is $200 and your stop is $0.40 away. How many shares fit?', 'ratio', [200, 0.4], 'int', [80, 5000, 2000], ok => `Divide the limit by the risk per share: 200 ÷ 0.40 = ${ok} shares.`),
  x(4, 'A', 'scenario', 'Price breaks out of the opening range on very thin volume. What fits?', 'Be cautious; confirmation is weak', ['Buy double size at once', 'Assume it must hold', 'Remove the stop to give it more room'], 'Low volume suggests few buyers support the move.'),
  x(5, 'F', 'concept', 'When should daily loss limits be set?', 'Before the day starts', ['After the first loss', 'Midway through the session', 'Only after a bad week'], 'Limits set under stress tend to be bent.'),
  xc(5, 'A', 'Daily limit $600, risk per trade $150. How many losing trades fit?', 'ratio', [600, 150], 'int', [450, 750, 90], ok => `Divide the daily limit by the risk per trade: 600 ÷ 150 = ${ok}.`),
  xc(6, 'A', 'You control $40,000 with $10,000 of your own. The position falls 2%. What share of your money is lost?', 'pctOf', [800, 10000], 'pct1', [2, 0.8, 20], ok => `The loss is $800; 800 ÷ 10,000 = ${ok} of your money.`),
  x(6, 'N', 'reasoning', 'Why check FINRA and your broker before day trading with real money?', 'Special rules apply and can change', ['There are no rules to check', 'Only brokers outside the US have rules', 'Rules only apply to professionals'], 'Frequent day trading in margin accounts has special rules that vary.'),
  xc(7, 'A', 'Yearly costs of $12,000 on a $40,000 account need what return to break even?', 'pctOf', [12000, 40000], 'pct1', [12, 3.3, 333.3], ok => `Divide costs by the account: 12,000 ÷ 40,000 = ${ok}.`),
  x(7, 'A', 'scenario', 'A course shows a trader’s best month, before costs. What should you ask for?', 'Net results over a long period', ['More screenshots of wins', 'The trader’s best week', 'A discount on the course'], 'Long, net records show what a method really delivers.'),
  x(8, 'F', 'concept', 'Which edge can individual traders use that many firms can’t?', 'Waiting or not trading at all', ['Faster connections', 'Lower costs per trade', 'Better market data'], 'Individuals don’t have to trade; patience is their edge.'),
  x(8, 'N', 'reasoning', 'Why is speed a poor edge for individual day traders?', 'Professional systems are far faster', ['Speed doesn’t matter in markets', 'Exchanges slow down firms', 'Individuals react faster than computer systems'], 'Firms invest heavily in speed that individuals can’t match.'),
  x(9, 'F', 'concept', 'Trading bigger and faster to win back losses is a sign of what?', 'Tilt', ['Discipline', 'Diversification', 'Liquidity'], 'Tilt is emotional trading after setbacks.'),
  x(9, 'A', 'scenario', 'Late in a long session you start skipping checks. What fits?', 'Stop; fatigue is affecting your process', ['Speed up to finish the day', 'Trade bigger to make up time', 'Skip more checks to save energy'], 'Decision fatigue weakens judgement; stopping protects the account.'),
  xc(10, 'A', 'Your practice account is $80,000 with 0.25% risk per trade. What is that in dollars?', 'share', [80000, 0.25], 'usd', [2000, 20, 320], ok => `Take 0.25% of $80,000: 80,000 × 0.0025 = ${ok}.`),
  x(10, 'N', 'reasoning', 'What is the main purpose of the simulated session?', 'Feel the pace and test the rules safely', ['Prove that day trading works for everyone', 'Earn the highest practice profit', 'Beat other learners’ results'], 'The session shows what day trading demands at no real cost.')
];

module.exports = {unit: 63, tier: 'compact', status: 'complete', title: 'Day Trading Concepts and Risks', lessons, exam, sources: SRC};
