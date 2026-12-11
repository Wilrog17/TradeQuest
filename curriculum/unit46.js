/* Unit 46: Candlestick Charts (compact tier, plain-language standard). Opens the technical-analysis block (46–50).
   Teaches how to read candles, not how to predict with them.
   Facts checked 2026-12-11 against sources already verified for earlier units:
   - Prices move with trading and returns are not guaranteed (Investor.gov, Stocks FAQs; Risk and return).
   - Exchanges match buyers and sellers during set hours (Investor.gov glossary: Stock Exchange).
   Source gap: no primary source in the library covers candlestick charts or chart patterns. Open, high, low and
   close are defined plainly. Pattern names are given only as common labels, and the unit states that patterns are
   not reliable predictions; no success rates are quoted. TradeQuest chart features described here (candles or line,
   ranges 1D to ALL, volume pane, OHLC readout) match charts.js and app.js. All companies and numbers are fictional. */
const {pick} = require('./sources');
const {q, x, c, xc, chk} = require('./compact');
const SRC = pick('stocks', 'risk', 'exchangeGloss');

const lessons = [
{
  title: 'Open, High, Low, Close', level: 'Foundational', minutes: 5,
  objectives: ['Name the four prices in a period.', 'Compare a line chart with a candle chart.', 'Read an OHLC row.'],
  intro: 'A line chart joins one price per period, usually the close. A candlestick chart shows four prices for each period, so you can see not only where the price ended but how it travelled.',
  sections: [
    {h: 'Four prices per period', blocks: [
      {p: 'For any period, such as a day, four prices sum up the trading: the **open**, the first trade; the **high**, the highest trade; the **low**, the lowest trade; and the **close**, the last trade. Together they are called **OHLC**. A line chart usually shows only the closes, which hides how far the price swung within each period.'},
      {table: {head: ['Day', 'Open', 'High', 'Low', 'Close'], rows: [['Mon', '$50.00', '$51.20', '$49.60', '$51.00'], ['Tue', '$51.00', '$51.40', '$49.80', '$50.10'], ['Wed', '$50.10', '$53.00', '$50.00', '$52.70']]}}
    ]},
    {h: 'Why four prices help', blocks: [
      {p: 'On Tuesday, a line chart shows only a small fall from $51.00 to $50.10. The OHLC row shows more: the price rose to $51.40, then fell as low as $49.80 before recovering a little. The **range**, high minus low, was $1.60. Knowing the range helps you see how jumpy a share is and how far it can travel in a single day. That makes candle charts a richer picture of the same trading, with no extra data needed.'},
      chk('A day’s high was $51.40 and its low $49.80. What was the day’s range?', '$1.60', ['$0.90', '$101.20', '$0.40'], ['$0.90 is the open-to-close change, not the range.', 'That adds the two prices instead of subtracting.', '$0.40 is the gap from open to high.'], 'Subtract the low from the high: $51.40 − $49.80 = $1.60.')
    ]}
  ],
  terms: [['OHLC', 'Open, high, low and close for a period.'], ['Range', 'The high minus the low for a period.'], ['Line chart', 'A chart joining one price, usually the close, per period.']],
  recap: ['Each period has an open, high, low and close.', 'Line charts usually show only closes.', 'The range shows how far the price travelled.'],
  sources: [SRC.exchangeGloss, SRC.stocks],
  quiz: [
    q('F', 'concept', 'Which price is the last trade of the period?', 'The close', ['The open, the first trade of the period', 'The high', 'The low'], 'The close is where the period’s trading ended.'),
    q('F', 'concept', 'What does a line chart usually plot?', 'One price per period, often the close', ['All four prices for each period', 'Only the highest price each week', 'The number of shares traded'], 'Line charts usually join the closing prices.'),
    c('A', 'A day opened at $30.20 and closed at $31.05. How much did it change?', 'diff', [31.05, 30.2], 'usd2', [61.25, 0.15, 8.5], ok => `Subtract the open from the close: 31.05 − 30.20 = ${ok}.`),
    c('A', 'High $88.40, low $85.90. What is the range?', 'diff', [88.4, 85.9], 'usd2', [174.3, 3.5, 0.25], ok => `Subtract the low from the high: 88.40 − 85.90 = ${ok}.`),
    q('A', 'scenario', 'A line chart shows a flat day, but the OHLC row shows a high far above and a low far below. What happened?', 'A big swing that ended near the start', ['No trading took place that day', 'A data error by the exchange', 'The share was halted all day'], 'Wide high and low with a flat close means a round trip.'),
    q('A', 'scenario', 'Which row describes a day that closed at its high?', 'Open $20, high $22, low $19.80, close $22', ['Open $20, high $22, low $19.80, close $20.50', 'Open $22, high $22, low $19.80, close $19.80', 'Open $21, high $22, low $19.80, close $21'], 'The close equals the high only in the first row.'),
    q('N', 'reasoning', 'Why can a line chart hide useful information?', 'It skips the swings within each period', ['Line charts are always wrong', 'Line charts show future prices', 'Lines cannot show closing prices at all, only opens'], 'Only one price per period is shown, so the range is lost.'),
    q('N', 'reasoning', 'Why does the range help describe a share?', 'It shows how far prices travel in a period', ['It sets tomorrow’s opening price', 'It equals the company’s profit', 'It fixes the share’s value for the following trading day'], 'Wider ranges point to jumpier trading within each period.')
  ]
},
{
  title: 'Reading One Candle', level: 'Foundational', minutes: 5,
  objectives: ['Identify the body and wicks.', 'Tell rising and falling candles apart.', 'Draw a candle from OHLC prices.'],
  intro: 'A candlestick packs the four prices into one shape. Once you can read one candle, a whole chart becomes a row of short stories about each period’s trading.',
  sections: [
    {h: 'Body and wicks', blocks: [
      {p: 'The thick part of a candle is the **body**. It runs from the open to the close. If the close is above the open, the period rose and the candle is usually shown in green or hollow. If the close is below the open, the period fell and the candle is usually red or filled. Thin lines above and below the body are **wicks** (also called shadows); they reach up to the high and down to the low.'},
      {table: {head: ['Part', 'Shows'], rows: [['Body', 'Open to close'], ['Upper wick', 'Close or open up to the high'], ['Lower wick', 'Open or close down to the low'], ['Colour', 'Rising (often green) or falling (often red)']]}}
    ]},
    {h: 'Putting it together', blocks: [
      {p: 'Take a day with open $40, high $43, low $39 and close $42. The body runs from $40 up to $42 and is green, since it rose. The upper wick runs from $42 to $43, and the lower wick from $40 down to $39. Colours vary between apps, so always check the chart’s key. In TradeQuest, pointing at a candle shows its open, high, low and close in a readout above the chart.'},
      chk('A candle has open $60, high $61, low $55 and close $56. Which describes it?', 'A falling candle with a long lower wick', ['A rising candle with a long upper wick', 'A rising candle with no wicks at all', 'A falling candle with no body at all'], ['The close is below the open, so it fell.', 'It has wicks above and below.', 'Open and close differ by $4, so there is a body.'], 'It closed below the open, and the low sits $1 under the body.')
    ]}
  ],
  terms: [['Body', 'The thick part of a candle, from open to close.'], ['Wick', 'A thin line reaching to the high or low; also called a shadow.'], ['Rising candle', 'A candle whose close is above its open.']],
  recap: ['The body runs from open to close.', 'Wicks reach to the high and low.', 'Colour shows whether the period rose or fell.'],
  sources: [SRC.stocks, SRC.exchangeGloss],
  quiz: [
    q('F', 'concept', 'Which part of a candle runs from the open to the close?', 'The body', ['The upper wick', 'The lower wick', 'The volume bar'], 'The body spans open to close; the wicks show the extremes.'),
    q('F', 'concept', 'What does the top of the upper wick show?', 'The period’s high', ['The period’s open', 'The period’s close', 'The average price'], 'Wicks reach to the high and the low, so the top is the high.'),
    q('A', 'scenario', 'A candle’s close is below its open. How is it usually shown?', 'As a falling candle, often red or filled', ['As a rising candle, often green or hollow', 'With no body at all', 'As a single dot'], 'A close below the open marks a falling period.'),
    c('A', 'Open $40, close $42. How tall is the body in dollars?', 'diff', [42, 40], 'usd2', [82, 4, 1.05], ok => `Subtract the open from the close: $42 − $40 = ${ok}.`),
    c('A', 'Close $42, high $43.50. How long is the upper wick of this rising candle?', 'diff', [43.5, 42], 'usd2', [85.5, 3.5, 0.5], ok => `Subtract the close from the high: $43.50 − $42 = ${ok}.`),
    q('A', 'scenario', 'An app shows rising candles in blue. What should you do?', 'Check the chart’s key', ['Assume blue means falling', 'Ignore the colours entirely', 'Assume the data is wrong'], 'Colour conventions vary between apps, so the key tells you.'),
    q('N', 'reasoning', 'Why can one candle tell a short story about a period?', 'It shows start, end and extremes together', ['It predicts the next period', 'It shows who traded', 'It shows the company’s profit for that period of trading'], 'Open, close, high and low sum up the trading path.'),
    q('N', 'reasoning', 'Why might a candle have no upper wick?', 'The high equals the top of the body', ['Trading was halted', 'The candle is broken', 'Wicks only ever appear on red, falling candles'], 'When the high is the open or close, no wick shows above.')
  ]
},
{
  title: 'Timeframes', level: 'Foundational', minutes: 5,
  objectives: ['Explain what one candle can represent.', 'Switch between short and long timeframes.', 'Match timeframes to goals.'],
  intro: 'A candle can stand for a minute, a day, a week or longer. The same share can look calm on a weekly chart and wild on a five-minute chart, so choosing the timeframe shapes what you see.',
  sections: [
    {h: 'One candle, many lengths', blocks: [
      {p: 'On a **daily chart**, each candle is one trading day. On a **weekly chart**, each candle sums up a week: the open is Monday’s first trade, the close is Friday’s last trade, and the high and low are the week’s extremes. Short timeframes show more detail and more noise; long timeframes smooth out the noise and show the bigger picture.'},
      {table: {head: ['Timeframe', 'Each candle', 'Good for'], rows: [['Intraday', 'Minutes', 'Seeing moves within a day'], ['Daily', 'One day', 'Weeks to months of history'], ['Weekly', 'One week', 'Long-term trends']]}}
    ]},
    {h: 'Matching your goal', blocks: [
      {p: 'A long-term investor gains little from watching five-minute candles, which mostly show noise. Weekly or monthly views fit a plan measured in years. Short timeframes matter more for people trading within days. In TradeQuest, range buttons from 1D to ALL change how much history you see, and short ranges use shorter candles. Try viewing the same company at several ranges to see how the story changes from week to week.'},
      chk('A weekly candle covers Monday to Friday. Which price is its open?', 'Monday’s first trade', ['Friday’s last trade', 'The week’s highest trade', 'The average of the week'], ['That is the weekly close.', 'That is the weekly high.', 'Candles don’t show averages.'], 'A weekly candle opens with the first trade of the week.')
    ]}
  ],
  terms: [['Timeframe', 'The length of time each candle represents.'], ['Daily chart', 'A chart where each candle is one trading day.'], ['Intraday', 'Within a single trading day.']],
  recap: ['A candle can be any length of time.', 'Short timeframes show detail and noise.', 'Match the timeframe to your horizon.'],
  sources: [SRC.stocks, SRC.risk],
  quiz: [
    q('F', 'concept', 'On a daily chart, what does each candle represent?', 'One trading day', ['One trading minute', 'One calendar month', 'One company report'], 'Daily charts have one candle per trading day.'),
    q('F', 'concept', 'Which timeframe shows the most noise?', 'Very short, such as minutes', ['Weekly candles', 'Monthly candles', 'Yearly candles'], 'Short timeframes capture small, random swings.'),
    q('A', 'scenario', 'Daily highs this week were $21, $22.50, $22, $21.80 and $22.30. What is the weekly high?', '$22.50', ['$22.30, the last day’s high', '$21.92, the average high', '$21.00, the first day’s high'], 'A weekly candle’s high is the highest trade of the week, $22.50.'),
    q('A', 'scenario', 'Lee invests for 20 years. Which chart view suits his plan?', 'Weekly or monthly candles', ['One-minute candles', 'Five-minute candles', 'Only today’s individual ticks, trade by trade'], 'Long horizons need the bigger picture that longer candles give.'),
    q('A', 'scenario', 'A share looks jumpy on a 5-minute chart but steady on a weekly chart. What fits?', 'Short-term noise within a steady trend', ['The weekly chart is wrong', 'The share is two companies', 'Charts can’t be compared'], 'Long timeframes smooth out short-term noise.'),
    c('A', 'A week opened at $50 and closed at $47.50. What was the weekly change in percent?', 'pctChange', [50, 47.5], 'pct1', [-2.5, 5, -47.5], ok => `Change divided by the open: (47.50 − 50) ÷ 50 = ${ok}.`),
    q('N', 'reasoning', 'Why can the timeframe change your impression of a share?', 'Each shows a different slice of detail', ['Prices differ by timeframe', 'Shares trade differently on weekends', 'Candles are drawn at random for each timeframe chosen'], 'Detail and noise rise as timeframes shrink.'),
    q('N', 'reasoning', 'Why do long-term investors gain little from minute candles?', 'Minute moves are mostly noise', ['Minute data is illegal', 'Minute candles show the future', 'Long-term prices never change'], 'Their plans depend on years, not minutes.')
  ]
},
{
  title: 'Big Bodies and Small Bodies', level: 'Applied', minutes: 6,
  objectives: ['Interpret long and short bodies.', 'Compare a body with the range.', 'Avoid over-reading one candle.'],
  intro: 'The size of a candle’s body compared with its whole range hints at how decisive trading was. A long body means the price travelled far from open to close; a short body means it ended near where it started.',
  sections: [
    {h: 'Long and short bodies', blocks: [
      {p: 'A **long body** shows a strong move from open to close: buyers or sellers kept the upper hand for most of the period. A **short body** shows the price ended near its open, even if it travelled a lot in between. Comparing the body with the full range helps: a body that fills most of the range shows a steady move, while a small body inside a wide range shows a tug of war.'},
      {table: {head: ['Candle', 'Body', 'Range', 'Body ÷ range'], rows: [['A', '$3.00', '$3.40', '88%'], ['B', '$0.20', '$3.00', '7%'], ['C', '$1.00', '$2.00', '50%']]}}
    ]},
    {h: 'One candle is not a forecast', blocks: [
      {p: 'A long rising body tells you what happened during the period, not what will happen next. Many traders read long bodies as signs of strength and small bodies as indecision, but the next period can go either way. Context matters: a long body on a results day means something different from one on a quiet day. Use candles to describe trading, then look at news, volume and the business before drawing conclusions.'},
      chk('Candle B’s body is $0.20 and its range is $3.00. What does that suggest about trading?', 'A tug of war that ended near the open', ['A steady, one-way rise all day', 'No trading took place at all', 'A guaranteed rise the next day'], ['A tiny body means little net change.', 'The $3 range shows plenty of trading.', 'No single candle guarantees the next move.'], 'A small body in a wide range shows a back-and-forth day.')
    ]}
  ],
  terms: [['Long body', 'A large gap between open and close.'], ['Short body', 'A close near the open.'], ['Body-to-range', 'The body’s size as a share of the whole range.']],
  recap: ['Long bodies show strong one-way moves.', 'Short bodies in wide ranges show a tug of war.', 'Candles describe; they don’t forecast.'],
  sources: [SRC.risk, SRC.stocks],
  quiz: [
    q('F', 'concept', 'What does a long candle body show?', 'A large move from open to close', ['A large number of shares traded', 'A big gap between bid and ask', 'A long time since the last trade'], 'Body size is the open-to-close move, so a long body is a big move.'),
    q('F', 'concept', 'A candle has a small body inside a wide range. What does that show?', 'A back-and-forth period', ['A steady, one-way move', 'No movement at all', 'A guaranteed reversal in the next period'], 'The price travelled but ended near its open.'),
    c('A', 'A body is $2.40 and the range is $3.00. What share of the range is the body?', 'pctOf', [2.4, 3], 'pct1', [0.6, 125, 24], ok => `Divide body by range: 2.40 ÷ 3.00 = ${ok}.`),
    c('A', 'Open $70.00, close $70.35, high $72, low $68. What is the body size?', 'diff', [70.35, 70], 'usd2', [4, 140.35, 1.65], ok => `Subtract the open from the close: 70.35 − 70.00 = ${ok}.`),
    q('A', 'scenario', 'A long rising body appears on a quiet day with tiny volume. What is sensible?', 'Treat it with caution', ['Treat it as a certain signal', 'Buy as much as possible', 'Assume a data error'], 'Light volume makes a single candle less meaningful.'),
    q('A', 'scenario', 'A long falling body appears on the day of a profit warning. What fits?', 'Sellers reacted strongly to news', ['The warning was ignored', 'Buyers controlled the day', 'Nothing happened, since warnings rarely matter'], 'A long red body with bad news shows a strong reaction.'),
    q('N', 'reasoning', 'Why can’t one long body predict the next period?', 'The next period has new orders and news', ['Bodies are random shapes', 'Candles show only volume', 'Prices never move in the same direction twice in a row'], 'Each period brings fresh information and trading.'),
    q('N', 'reasoning', 'Why compare a body with the whole range?', 'It shows how decisive the move was', ['It sets the next open', 'It equals the spread', 'It measures the profit made by buyers that period'], 'A body filling the range shows a one-way period.')
  ]
},
{
  title: 'Wicks: Prices That Didn’t Last', level: 'Applied', minutes: 6,
  objectives: ['Interpret long upper and lower wicks.', 'Describe “rejected” prices.', 'Combine wicks with context.'],
  intro: 'A wick shows prices that were reached during a period but not held by the close. Long wicks show where the price went and came back from, which some traders read as a sign of resistance or support.',
  sections: [
    {h: 'Long upper and lower wicks', blocks: [
      {p: 'A **long upper wick** means the price rose well above the body but fell back before the close: higher prices were reached but not held. A **long lower wick** means the price dropped well below the body but recovered: lower prices attracted buyers. Traders sometimes say those prices were **rejected**. It is a description of what happened, not proof of what will happen.'},
      {table: {head: ['Candle', 'Upper wick', 'Lower wick', 'Common reading'], rows: [['A', 'Long', 'Short', 'Higher prices did not hold'], ['B', 'Short', 'Long', 'Lower prices drew buyers'], ['C', 'Long', 'Long', 'Wide swings both ways']]}}
    ]},
    {h: 'Wicks in context', blocks: [
      {p: 'A long lower wick after a sharp fall might show buyers stepping in. The same wick in a calm market may mean little. Wicks also grow on volatile days and around news, when prices briefly spike. Check volume and news: a long wick on heavy volume involved many traders, while a wick from a single odd trade on light volume is far less telling. Context always matters more than the shape alone.'},
      chk('After three falling days, a candle has a long lower wick and closes near its high. What is fair?', 'Buyers stepped in at lower prices that day', ['A rise is now guaranteed', 'Sellers controlled the whole day', 'The candle has no meaning at all'], ['No pattern guarantees the next move.', 'Closing near the high shows buyers had the last word.', 'Heavy volume makes it worth noting.'], 'A long lower wick with a strong close shows buying at the lows.')
    ]}
  ],
  terms: [['Upper wick', 'The line from the body up to the high.'], ['Lower wick', 'The line from the body down to the low.'], ['Rejected price', 'A level reached but not held by the close.']],
  recap: ['Long upper wicks show highs that didn’t hold.', 'Long lower wicks show lows that drew buyers.', 'Check volume and news before reading wicks.'],
  sources: [SRC.risk, SRC.stocks],
  quiz: [
    q('F', 'concept', 'What does a long upper wick show?', 'Higher prices were reached but not held', ['The price closed at its high', 'The price never rose above the open', 'Volume was higher than usual, with no change in price'], 'The price fell back from the high before the close.'),
    q('F', 'concept', 'What does a long lower wick show?', 'Lower prices drew buyers back', ['The price closed at its low', 'The price never fell below the open', 'The share paid a dividend'], 'The price recovered from the low before the close.'),
    c('A', 'Body top $25.00, high $27.00. How long is the upper wick?', 'diff', [27, 25], 'usd2', [52, 0.93, 25], ok => `Subtract the body top from the high: $27.00 − $25.00 = ${ok}.`),
    c('A', 'Lower wick $1.50 and range $2.00. What share of the range is the lower wick?', 'pctOf', [1.5, 2], 'pct1', [133.3, 50, 1.5], ok => `Divide wick by range: 1.50 ÷ 2.00 = ${ok}.`),
    q('A', 'scenario', 'A long upper wick formed from one odd trade on very light volume. What is sensible?', 'Give it little weight', ['Treat it as a strong signal', 'Sell everything at once', 'Assume the high will return'], 'A single trade on light volume says little.'),
    q('A', 'scenario', 'A candle has long wicks both above and below a small body. What does it show?', 'Wide swings both ways', ['A calm, steady day', 'No trading at all', 'A certain breakout to new highs in the next period'], 'Long wicks on both sides show a jumpy period.'),
    q('N', 'reasoning', 'Why is “rejected” a description, not a forecast?', 'It reports what happened, not what will', ['Rejected prices never return', 'Rejection is set by the exchange', 'Wicks are random'], 'Future periods bring new orders and news.'),
    q('N', 'reasoning', 'Why do wicks grow around news?', 'Prices spike briefly as orders rush in', ['News shortens candles', 'Exchanges extend wicks', 'Wicks show the company’s profit for the day'], 'Fast reactions push prices to extremes that may not hold.')
  ]
},
{
  title: 'Indecision Candles', level: 'Applied', minutes: 5,
  objectives: ['Recognize a doji and a spinning top.', 'Explain why they suggest indecision.', 'Read them in context.'],
  intro: 'Some candles have almost no body at all. They show a period where the price moved but ended almost exactly where it started, which traders often describe as indecision between buyers and sellers.',
  sections: [
    {h: 'Doji and spinning tops', blocks: [
      {p: 'A **doji** has an open and close that are equal or nearly equal, so the body is just a thin line, with wicks above, below or both. A **spinning top** has a small body with wicks on both sides. Both show that neither buyers nor sellers won the period. Common labels like these are names traders use to describe shapes; they are not rules.'},
      {table: {head: ['Name', 'Body', 'Wicks', 'Common reading'], rows: [['Doji', 'Almost none', 'Any', 'Even contest'], ['Spinning top', 'Small', 'Both sides', 'Indecision'], ['Long-legged doji', 'Almost none', 'Long both sides', 'Big swings, no winner']]}}
    ]},
    {h: 'Reading them carefully', blocks: [
      {p: 'After a long rise, a doji is sometimes read as a hint that buying is slowing. After a long fall, it may hint that selling is slowing. But doji are common, especially on quiet days, and very often nothing follows. Treat an indecision candle as a reason to watch more closely, not as a signal to act. Notice how often a pattern you spot is followed by nothing at all; that habit keeps expectations realistic.'},
      chk('Open $45.02, close $45.00, high $46.10, low $43.90. Which label fits best?', 'A long-legged doji', ['A long rising body', 'A long falling body', 'A candle with no wicks'], ['The body is only $0.02.', 'The close is just $0.02 below the open.', 'The wicks stretch more than $1 each way.'], 'A tiny body with long wicks both ways is a long-legged doji.')
    ]}
  ],
  terms: [['Doji', 'A candle whose open and close are almost equal.'], ['Spinning top', 'A small body with wicks on both sides.'], ['Indecision', 'A period where neither side clearly won.']],
  recap: ['Doji and spinning tops have tiny bodies.', 'They show an even contest in that period.', 'Treat them as a reason to watch, not to act.'],
  sources: [SRC.risk, SRC.stocks],
  quiz: [
    q('F', 'concept', 'Which feature defines a doji?', 'Open and close almost equal', ['A very long body', 'No trading at all', 'A gap from the last close with a very long body'], 'The body is almost a line because open and close nearly match.'),
    q('F', 'concept', 'What does a spinning top suggest?', 'Indecision between buyers and sellers', ['A strong one-way move', 'A trading halt during the day', 'A dividend payment to shareholders on that day'], 'A small body with wicks both sides shows no clear winner.'),
    c('A', 'Open $30.10, close $30.08. How big is the body?', 'diff', [30.1, 30.08], 'usd2', [60.18, 0.2, 30.09], ok => `Subtract the close from the open: 30.10 − 30.08 = ${ok}.`),
    q('A', 'scenario', 'A doji forms on a quiet holiday afternoon. What is sensible?', 'Give it little weight', ['Treat it as a strong signal', 'Sell all holdings', 'Buy as much as possible'], 'Quiet days often produce doji that mean little.'),
    q('A', 'scenario', 'After ten rising days, a doji appears on heavy volume. What is a fair response?', 'Watch more closely for what follows', ['Assume the rise is over', 'Assume the rise will double', 'Ignore all later candles'], 'It hints at slowing buying but proves nothing.'),
    c('A', 'A body is $0.05 and the range $2.50. What share of the range is the body?', 'pctOf', [0.05, 2.5], 'pct1', [50, 0.05, 20], ok => `Divide body by range: 0.05 ÷ 2.50 = ${ok}.`),
    q('N', 'reasoning', 'Why shouldn’t you act on a doji alone?', 'Doji are common and often followed by nothing', ['Doji are always wrong', 'Doji only form on Mondays', 'Doji are banned from trading strategies by regulators'], 'Frequent shapes rarely carry strong signals on their own.'),
    q('N', 'reasoning', 'Why track how often a pattern is followed by nothing?', 'It keeps expectations realistic', ['It changes the pattern', 'It guarantees profit', 'It removes noise from the chart so patterns work better'], 'Remembering the misses guards against seeing only hits.')
  ]
},
{
  title: 'Two-Candle Patterns', level: 'Applied', minutes: 6,
  objectives: ['Describe an engulfing pattern.', 'Describe an inside candle.', 'Explain why patterns need context.'],
  intro: 'Traders also look at candles in pairs. Two common shapes are engulfing patterns, where one body swallows the last, and inside candles, where one sits within the last. These are names, not promises.',
  sections: [
    {h: 'Engulfing and inside', blocks: [
      {p: 'In a **bullish engulfing** pattern, a falling candle is followed by a rising candle whose body covers the whole previous body. A **bearish engulfing** pattern is the reverse. In an **inside candle**, the second candle’s high and low both sit within the first candle’s range, showing a quieter period after a bigger one. Each describes a shift in how trading went from one period to the next.'},
      {table: {head: ['Pattern', 'First candle', 'Second candle'], rows: [['Bullish engulfing', 'Falling', 'Rising body covers the first body'], ['Bearish engulfing', 'Rising', 'Falling body covers the first body'], ['Inside candle', 'Wide range', 'Range sits inside the first']]}}
    ]},
    {h: 'Patterns need context', blocks: [
      {p: 'Pattern names make charts easier to talk about, but studies of their usefulness are mixed, and results vary between markets and periods. A bullish engulfing pattern in a falling market may simply be a brief bounce. Volume, news and the wider trend all matter. Above all, a pattern is not a reason to ignore your plan or your view of the business. It is one piece of evidence that may or may not matter.'},
      chk('Day 1: open $50, close $48. Day 2: open $47.80, close $50.40. Which label fits?', 'Bullish engulfing', ['Bearish engulfing', 'Inside candle', 'Doji'], ['Day 2 rose, not fell.', 'Day 2’s body is larger, not inside.', 'Day 2 has a large body.'], 'A rising body from $47.80 to $50.40 covers the $48–$50 falling body.')
    ]}
  ],
  terms: [['Engulfing pattern', 'A body that fully covers the previous body.'], ['Inside candle', 'A candle whose range sits within the previous one.'], ['Context', 'The trend, volume and news around a pattern.']],
  recap: ['Engulfing patterns show a swing in control.', 'Inside candles show quieter trading.', 'Patterns need context and promise nothing.'],
  sources: [SRC.risk, SRC.stocks],
  quiz: [
    q('F', 'concept', 'Which describes a bullish engulfing pattern?', 'A rising body covering a prior falling body', ['A falling body covering a prior rising body', 'Two candles with the exact same prices', 'A candle with no body at all'], 'The rising body swallows the falling one.'),
    q('F', 'concept', 'Which describes an inside candle?', 'Its range sits within the prior range', ['Its range is double the prior range', 'It opens far above the prior high', 'It has no wicks at all'], 'An inside candle trades within the last one’s range.'),
    c('A', 'Day 1 range: high $60, low $56. Day 2 range: high $59, low $57. How much narrower is day 2?', 'diff', [4, 2], 'usd2', [6, 0.5, 115], ok => `Day 1 range is $4 and day 2 is $2: $4 − $2 = ${ok}.`),
    q('A', 'scenario', 'A bullish engulfing pattern forms in a long downtrend on light volume. What is fair?', 'It may be a brief bounce', ['The downtrend is over', 'A large rise is certain', 'The chart must be wrong, since downtrends never pause'], 'Light volume and the wider trend weaken the signal.'),
    q('A', 'scenario', 'A bearish engulfing pattern forms, but your thesis on the business is unchanged. What fits?', 'Note it and check your plan', ['Sell everything at once', 'Ignore your plan', 'Double your position to ride the bearish pattern down'], 'Patterns are evidence to weigh, not orders to follow.'),
    c('A', 'Day 1: open $48, close $50. Day 2 opens at $50.30 and closes at $47.60. What is day 2’s body?', 'diff', [50.3, 47.6], 'usd2', [97.9, 2, 0.3], ok => `Subtract the close from the open: 50.30 − 47.60 = ${ok}.`),
    q('N', 'reasoning', 'Why are pattern names useful even if they don’t predict well?', 'They make charts easier to describe', ['They set future prices', 'They are required by law', 'They remove risk from trading by labelling each shape'], 'Shared names help people talk about shapes.'),
    q('N', 'reasoning', 'Why do results for candle patterns vary?', 'Markets and periods differ', ['Patterns are fixed by rule', 'Every pattern always works', 'Charts are always identical'], 'What works in one setting may fail in another.')
  ]
},
{
  title: 'Gaps on Candle Charts', level: 'Applied', minutes: 5,
  objectives: ['Spot a gap between candles.', 'Explain common causes of gaps.', 'Understand gap risk for orders.'],
  intro: 'Sometimes a candle opens far above or below the previous close, leaving an empty space on the chart. That space is a gap: prices the share skipped because no trades happened there.',
  sections: [
    {h: 'What a gap looks like', blocks: [
      {p: 'A **gap up** happens when a candle’s low is above the previous candle’s high. A **gap down** happens when a candle’s high is below the previous candle’s low. Gaps on daily charts usually come from news released while the market was closed, such as results, a takeover offer or a big economic report. The chart shows empty space because no trades happened at those prices.'},
      {table: {head: ['Day', 'High', 'Low', 'Note'], rows: [['Mon', '$40.50', '$39.80', ''], ['Tue', '$45.20', '$43.60', 'Gap up from $40.50 to $43.60']]}}
    ]},
    {h: 'Gaps and your orders', blocks: [
      {p: 'Gaps matter because an order waiting at a price inside the gap can’t fill there. A stop to sell at $38 on a share that gaps down from $40 to $34 will likely fill near $34. Gaps can stay open for a long time or close quickly; there is no reliable rule. Knowing that gaps happen, especially around results, helps you size positions so a gap would not do serious damage.'},
      chk('A share closed at a high of $40.50 and opens the next day with a low of $43.60. What is the size of the gap?', '$3.10', ['$40.50', '$84.10', '$0.31'], ['That is the prior high, not the gap.', 'That adds the two prices.', 'That is ten times too small.'], 'Subtract the prior high from the new low: $43.60 − $40.50 = $3.10.')
    ]}
  ],
  terms: [['Gap up', 'A candle whose low is above the prior high.'], ['Gap down', 'A candle whose high is below the prior low.'], ['Gap risk', 'The risk that an order fills beyond its price after a gap.']],
  recap: ['Gaps are prices skipped with no trades.', 'They usually follow news while markets are closed.', 'Waiting orders can fill beyond their price.'],
  sources: [SRC.stocks, SRC.exchangeGloss],
  quiz: [
    q('F', 'concept', 'Which describes a gap down?', 'Today’s high is below yesterday’s low', ['Today’s low is above yesterday’s high', 'Today’s close equals yesterday’s close', 'Today’s range is very narrow'], 'A gap down leaves empty space below the prior candle.'),
    q('F', 'concept', 'What usually causes gaps on daily charts?', 'News released while markets were closed', ['A rule that resets prices each day', 'Exchanges skipping prices by choice', 'Charts that are drawn incorrectly'], 'Overnight news changes where the next trades happen.'),
    c('A', 'Yesterday’s low was $62.00. Today’s high is $58.40. What is the gap?', 'diff', [62, 58.4], 'usd2', [120.4, 0.36, 4.6], ok => `Subtract today’s high from yesterday’s low: 62.00 − 58.40 = ${ok}.`),
    q('A', 'scenario', 'Your stop to sell is at $38. The share gaps from $40 to $34. What is likely?', 'A fill near $34', ['A fill at exactly $38', 'No fill at all', 'A fill at $40'], 'No trades happened at $38, so the order fills lower.'),
    q('A', 'scenario', 'Results are due tonight. What helps limit gap damage?', 'A position size you can afford to gap', ['A stop order that guarantees a price', 'Doubling the position before results', 'Ignoring the results date'], 'No order guarantees a price across a gap.'),
    c('A', 'A $5,000 position gaps down 18%. What is the loss?', 'share', [5000, 18], 'usd', [4100, 90, 5900], ok => `Take 18% of the position: 18% × $5,000 = ${ok}.`),
    q('N', 'reasoning', 'Why can’t a waiting order fill inside a gap?', 'No trades happened at those prices', ['Gaps freeze all orders', 'Brokers cancel them by law', 'Gaps are drawn by hand, so orders inside them are void'], 'The price jumped past those levels without trading there.'),
    q('N', 'reasoning', 'Why is “gaps always close” not a safe rule?', 'Some gaps stay open for a long time', ['Gaps never happen', 'Gaps always close within an hour', 'Gaps close by regulation before the next results date'], 'There is no reliable rule for when gaps fill.')
  ]
},
{
  title: 'The Limits of Candle Reading', level: 'Applied', minutes: 6,
  objectives: ['Explain why patterns are unreliable alone.', 'Recognize confirmation bias.', 'Use candles as one input among several.'],
  intro: 'Candles are a clear way to see trading history. The danger is believing they reveal the future. This lesson looks at why candle patterns are weak on their own and how to keep them in their place.',
  sections: [
    {h: 'Why patterns mislead', blocks: [
      {p: 'Prices respond to news, expectations and many traders’ decisions. A shape on a chart can’t know about tomorrow’s results or a change in interest rates. Patterns also appear often by chance; with thousands of shares and candles, some will look meaningful and then fail. And once a pattern is widely known, any edge it had may fade as many traders act on it.'},
      {p: 'People also suffer from **confirmation bias**: we remember the times a pattern “worked” and forget the times it didn’t. Looking back at a chart, it is easy to spot patterns that came before big moves; it is much harder to spot them in real time, when most lead nowhere.'}
    ]},
    {h: 'Keeping candles in their place', blocks: [
      {p: 'Use candles to describe what happened: how far the price travelled, where it struggled and how decisive each period was. Then combine that with volume, news, the wider market and, for investors, the business itself. If you test a pattern idea, count every time it appeared, not just the memorable wins, and include trading costs. TradeQuest’s simulated prices are fictional, so practice here builds reading skill, not proof that any pattern works in real markets.'},
      {table: {head: ['Use candles to…', 'Don’t use candles to…'], rows: [['Describe trading', 'Promise future moves'], ['Spot unusual days', 'Replace business research'], ['Time entries within a plan', 'Override your plan']]}},
      chk('A friend shows you five charts where a pattern came before big rises. What is the key missing evidence?', 'How often the pattern led nowhere', ['Which colour the candles were', 'How many charts the friend owns', 'Whether the charts were printed'], ['Colour doesn’t change the result.', 'Chart count isn’t the issue; misses are.', 'Format doesn’t matter.'], 'Only counting the hits hides how often a pattern fails.')
    ]}
  ],
  terms: [['Confirmation bias', 'Noticing evidence that fits a belief and ignoring the rest.'], ['Hindsight', 'Seeing patterns easily after the fact.'], ['Edge', 'A repeatable advantage after costs.']],
  recap: ['Charts can’t know about future news.', 'Remember the misses, not just the hits.', 'Use candles as one input among several.'],
  sources: [SRC.risk, SRC.stocks],
  quiz: [
    q('F', 'concept', 'Which describes confirmation bias?', 'Remembering hits and forgetting misses', ['Checking facts before acting', 'Counting every result fairly', 'Asking others to review your work'], 'People notice evidence that fits what they believe.'),
    q('F', 'concept', 'What can a candle chart reliably show?', 'How trading went in past periods', ['Exactly where prices go next', 'The company’s future profits', 'Which news will come out'], 'Candles describe history, not the future.'),
    c('A', 'A pattern appeared 50 times and was followed by a rise 27 times. What share is that?', 'pctOf', [27, 50], 'pct1', [23, 2.7, 185], ok => `Divide rises by appearances: 27 ÷ 50 = ${ok}.`),
    q('A', 'scenario', 'Looking back, a pattern appears before every big rise you can see. What should you question?', 'How many times it appeared with no rise', ['Nothing, it clearly works', 'Whether the chart is real', 'The colour of the candles'], 'Hindsight hides the failures that came to nothing.'),
    q('A', 'scenario', 'A pattern “worked” 55% of the time before costs. What else must you check?', 'Whether costs erase the edge', ['Nothing more is needed', 'Only the best example', 'Only the share’s logo and sector, nothing else'], 'Trading costs can turn a small edge into a loss.'),
    c('A', 'A pattern gives $60 average gain but costs $70 a trade. What is the net per trade?', 'diff', [60, 70], 'usd', [130, 10, 0], ok => `Subtract costs from the gain: $60 − $70 = ${ok} per trade.`),
    q('N', 'reasoning', 'Why can widely known patterns lose any edge?', 'Many traders act on them at once', ['Patterns expire by law', 'Charts stop showing them', 'Exchanges ban widely known patterns from being traded'], 'Crowded trades can erase any advantage once many act together.'),
    q('N', 'reasoning', 'Why doesn’t practice on fictional prices prove a pattern works?', 'Simulated prices aren’t real markets', ['Practice is always wrong', 'Real markets have no patterns', 'Fictional prices never move'], 'Practice builds reading skill, not real-world evidence.')
  ]
},
{
  title: 'Reading Candles in TradeQuest', level: 'Applied', minutes: 5,
  objectives: ['Use TradeQuest’s chart controls.', 'Describe a chart in plain words.', 'Link candles to fictional news and your trades.'],
  intro: 'TradeQuest’s company charts show candles for fictional companies, with a volume pane, markers for fictional news and markers for your practice trades. This lesson turns the unit into a short practice routine.',
  sections: [
    {h: 'The chart controls', blocks: [
      {p: 'Each company page has a chart you can show as candles or as a line. Range buttons from 1D to ALL change how much history you see. Pointing at a candle shows its open, high, low and close. A volume pane sits below the price, and small markers show fictional news and your own buys and sells. Everything is simulated: the companies, prices and news are fictional.'},
      {table: {head: ['Control', 'What it shows'], rows: [['Candle or line', 'Four prices or closes only'], ['Ranges 1D–ALL', 'Short to long history'], ['Pointer readout', 'Open, high, low, close'], ['Markers', 'Fictional news and your trades']]}}
    ]},
    {h: 'A practice routine', blocks: [
      {p: 'Pick a fictional company and describe its chart in three sentences: the overall direction over the range, the biggest candle and what news sat near it, and where volume spiked. Then switch ranges and see how the story changes. Finally, look at your own trade markers: did you buy after long rising candles or during calm periods? Writing this down builds the skill of describing charts honestly, without forecasting.'},
      chk('You notice your practice buys mostly came right after long rising candles. What might that show?', 'You tend to chase recent rises', ['You always buy at the lowest prices', 'Your trades have no pattern at all', 'Candles cause your trades directly'], ['Buying after big rises is the opposite of buying low.', 'The markers show a clear habit.', 'You choose trades; candles don’t.'], 'Buying after big rises is a sign of chasing momentum.')
    ]}
  ],
  terms: [['Range button', 'A control that sets how much history a chart shows.'], ['Readout', 'The open, high, low and close shown when pointing at a candle.'], ['Trade marker', 'A symbol showing where you bought or sold.']],
  recap: ['TradeQuest charts show candles or lines, volume and markers.', 'Describe charts in plain words, without forecasting.', 'Check your own trade markers for habits.'],
  sources: [SRC.stocks, SRC.risk],
  quiz: [
    q('F', 'concept', 'What does pointing at a candle in TradeQuest show?', 'Its open, high, low and close', ['The company’s next results date', 'A forecast of tomorrow’s price', 'Other players’ trades'], 'The readout shows that candle’s four prices.'),
    q('F', 'concept', 'Which control changes how much history a chart shows?', 'The range buttons', ['The buy button', 'The watchlist star', 'The appearance setting'], 'Range buttons run from 1D to ALL and set the history shown.'),
    c('A', 'A 1M chart opened at $52 and the latest close is $57.20. What is the change?', 'pctChange', [52, 57.2], 'pct1', [5.2, 9.1, 109.1], ok => `Change divided by the start: (57.20 − 52) ÷ 52 = ${ok}.`),
    q('A', 'scenario', 'The biggest candle on a chart sits beside a fictional news marker. What fits?', 'The news may explain the move', ['The marker is unrelated by rule', 'The candle must be an error', 'News never moves prices'], 'Linking big candles to news helps explain them.'),
    q('A', 'scenario', 'A share looks calm on the 1Y range but jumpy on 1D. What fits?', 'Daily noise inside a calmer long trend', ['The 1Y chart is broken', 'The share changed company', 'Ranges show different shares with the same name'], 'Short ranges show more noise than long ones.'),
    c('A', 'Your 6 practice buys came after long rising candles 5 times. What share is that?', 'pctOf', [5, 6], 'pct1', [16.7, 1.2, 30], ok => `Divide those buys by all buys: 5 ÷ 6 = ${ok}.`),
    q('N', 'reasoning', 'Why describe charts without forecasting?', 'It keeps you honest about what you know', ['Forecasts are always right', 'Descriptions change prices', 'It is required by law'], 'Describing facts avoids false confidence.'),
    q('N', 'reasoning', 'Why review your own trade markers on the chart?', 'They reveal habits such as chasing', ['They set future prices', 'They earn bonus XP by rule', 'They remove trading costs from earlier practice trades'], 'Seeing where you traded shows patterns in your behavior.')
  ]
}
];

const exam = [
  x(1, 'F', 'concept', 'Which four prices does a candle sum up?', 'Open, high, low and close', ['Bid, ask, last and volume', 'Open, close, dividend and fee', 'High, low, profit and loss'], 'OHLC are the four prices of each period.'),
  xc(1, 'A', 'High $64.80, low $62.30. What is the range?', 'diff', [64.8, 62.3], 'usd2', [127.1, 0.25, 4], ok => `Subtract the low from the high: 64.80 − 62.30 = ${ok}.`),
  x(2, 'F', 'concept', 'Which part of a candle shows the open-to-close move?', 'The body', ['The upper wick', 'The lower wick', 'The volume pane'], 'The body spans the open and the close of the period.'),
  x(2, 'A', 'scenario', 'Open $33, close $35, high $36, low $32. Which is true?', 'It is a rising candle with wicks both ways', ['It is a falling candle with no wicks', 'It is a doji with no body', 'It has no lower wick at all'], 'Close above open, with a high above and a low below the body.'),
  x(3, 'F', 'concept', 'What does each candle on a weekly chart represent?', 'One week of trading', ['One day of trading', 'One minute of trading', 'One year of trading'], 'Weekly candles sum up a full week of trading in one shape.'),
  x(3, 'N', 'reasoning', 'Why do long-term investors favour longer timeframes?', 'They smooth out short-term noise', ['They show future prices', 'They cost less to view', 'They hide all losses so the chart always looks calm'], 'Longer candles show the bigger picture and hide daily noise.'),
  xc(4, 'A', 'A body is $1.80 and the range $2.00. What share of the range is the body?', 'pctOf', [1.8, 2], 'pct1', [111.1, 18, 0.2], ok => `Divide body by range: 1.80 ÷ 2.00 = ${ok}.`),
  x(4, 'N', 'reasoning', 'Why is one long body not a forecast?', 'The next period brings new orders and news', ['Bodies are random', 'Long bodies never repeat', 'Candles show only volume'], 'Each period reflects fresh information and new orders.'),
  x(5, 'F', 'concept', 'A candle dips far below its body, then closes higher. What does that show?', 'Lower prices were reached but not held', ['The close was the low', 'There was no trading', 'A dividend was paid and the price adjusted down'], 'The price recovered from the low before the close.'),
  x(5, 'A', 'scenario', 'A long wick came from one odd trade on light volume. What is sensible?', 'Give it little weight', ['Treat it as a strong signal', 'Sell at once', 'Buy at once'], 'Single trades on light volume say little.'),
  x(6, 'F', 'concept', 'Which candle has an open and close almost equal?', 'A doji', ['A long rising body', 'A gap up', 'A long falling body'], 'A doji’s body is almost a line because open and close match.'),
  x(6, 'N', 'reasoning', 'Why treat indecision candles as a reason to watch, not act?', 'They are common and often lead nowhere', ['They always reverse trends', 'They are illegal to trade', 'They only appear at market tops and never elsewhere'], 'Frequent shapes rarely carry strong signals alone.'),
  x(7, 'A', 'scenario', 'Day 1 rises from $20 to $21. Day 2 falls from $21.20 to $19.70. Which label fits?', 'Bearish engulfing', ['Bullish engulfing', 'Inside candle', 'Doji'], 'Day 2’s falling body covers day 1’s rising body.'),
  x(7, 'N', 'reasoning', 'Why do two-candle patterns need context?', 'Trend, volume and news change their meaning', ['They always work alone', 'Context is illegal', 'Patterns set prices, so context makes no difference'], 'The same shape can mean different things in different settings.'),
  xc(8, 'A', 'Yesterday’s high was $18.20; today’s low is $19.60. What is the gap?', 'diff', [19.6, 18.2], 'usd2', [37.8, 0.14, 1.04], ok => `Subtract yesterday’s high from today’s low: 19.60 − 18.20 = ${ok}.`),
  x(8, 'A', 'scenario', 'A stop to sell sits at $27, and the share gaps from $30 to $24. What is likely?', 'A fill near $24', ['A fill at $27', 'No fill', 'A fill at $30'], 'No trades occurred at $27, so the order fills lower.'),
  x(9, 'F', 'concept', 'A trader recalls every pattern that worked and none that failed. What is going wrong?', 'Noticing hits and ignoring misses', ['Counting every result', 'Testing ideas fairly', 'Asking others for second opinions on your work'], 'People tend to see evidence that fits their beliefs.'),
  xc(9, 'A', 'A pattern appeared 80 times and led to a rise 41 times. What share is that?', 'pctOf', [41, 80], 'pct1', [39, 4.1, 195.1], ok => `Divide rises by appearances: 41 ÷ 80 = ${ok}.`),
  x(10, 'F', 'concept', 'What do markers on TradeQuest charts show?', 'Fictional news and your trades', ['Real company news', 'Other players’ trades', 'Future price targets set by TradeQuest’s analysts'], 'Markers show simulated news and your practice trades.'),
  x(10, 'N', 'reasoning', 'Why describe a chart before forming a view?', 'It separates facts from guesses', ['Descriptions set prices', 'Views are always wrong', 'It is required before the app lets you trade at all'], 'Starting with facts avoids false confidence.')
];

module.exports = {unit: 45, tier: 'compact', status: 'complete', title: 'Candlestick Charts', lessons, exam, sources: SRC};
