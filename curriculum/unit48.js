/* Unit 48: Trends and Moving Averages (compact tier, plain-language standard). Technical-analysis block (46–50).
   Moving averages are taught by hand calculation so no lesson depends on any Premium chart overlay.
   Facts checked 2026-12-11 against sources already verified for earlier units:
   - Prices rise and fall and past performance does not guarantee future results (Investor.gov, Stocks FAQs;
     Risk and return).
   - Index funds track a market index rather than timing trends (Investor.gov, Investor Bulletin: Index Funds).
   Source gap: no primary source in the library covers trendlines or moving-average signals. A simple moving
   average is defined arithmetically. Crossover names are given only as common labels, with the caveat that they
   lag and often give false signals; no success rates are quoted. All companies and numbers are fictional. */
const {pick} = require('./sources');
const {q, x, c, xc, chk} = require('./compact');
const SRC = pick('stocks', 'risk', 'indexFunds');

const lessons = [
{
  title: 'What a Trend Is', level: 'Foundational', minutes: 5,
  objectives: ['Define a price trend.', 'Use highs and lows to spot one.', 'Tell a trend from noise.'],
  intro: 'A trend is the general direction a price has been moving over a stretch of time. Day-to-day moves zig and zag, but stepping back often shows a clearer drift up, down or sideways.',
  sections: [
    {h: 'Highs and lows', blocks: [
      {p: 'A simple way to describe a trend is to look at swing highs and swing lows. In an **uptrend**, each peak is higher than the last and each dip stops higher than the last: higher highs and higher lows. In a **downtrend**, peaks and dips both step lower. In a **sideways** market, highs and lows stay in roughly the same band.'},
      {table: {head: ['Swing', 'Week 1', 'Week 3', 'Week 5', 'Pattern'], rows: [['Highs', '$42', '$45', '$48', 'Higher highs'], ['Lows', '$38', '$41', '$43', 'Higher lows']]}}
    ]},
    {h: 'Trend or noise?', blocks: [
      {p: 'Every chart has noise: small moves with no lasting direction. A trend shows up only when you step back far enough. A single up day is not a trend, and neither is one higher high. The longer and more consistent the pattern of highs and lows, the clearer the trend. Even clear trends end, sometimes suddenly, so a trend describes the past, not a promise about the future.'},
      chk('Highs went $42, $45, $48 and lows $38, $41, $43. How would you describe the trend?', 'An uptrend, with higher highs and lows', ['A downtrend, since prices also dipped', 'Sideways, since prices moved both ways', 'No trend at all, since lows exist'], ['Both highs and lows are rising, not falling.', 'Highs and lows are stepping up, not staying level.', 'Dips happen in every trend; their level matters.'], 'Rising highs and rising lows define an uptrend.')
    ]}
  ],
  terms: [['Trend', 'The general direction of a price over time.'], ['Uptrend', 'Higher highs and higher lows.'], ['Downtrend', 'Lower highs and lower lows.']],
  recap: ['Trends show up in the pattern of highs and lows.', 'Uptrends rise in steps; downtrends fall in steps.', 'Trends describe the past and can end.'],
  sources: [SRC.stocks, SRC.risk],
  quiz: [
    q('F', 'concept', 'Which pattern describes a downtrend?', 'Lower highs and lower lows', ['Higher highs and higher lows over many weeks', 'Highs and lows staying in the same band', 'One large down day after a long rise'], 'Both peaks and dips step lower in a downtrend.'),
    q('F', 'concept', 'What does a sideways market look like?', 'Highs and lows in a steady band', ['Highs and lows both rising each week', 'Highs and lows both falling each week', 'A single day with a very large move'], 'Neither direction wins, so the range holds.'),
    c('A', 'Swing lows were $38, $41 and $43. How much did the low rise from first to last?', 'diff', [43, 38], 'usd2', [81, 1.13, 3], ok => `Subtract the first low from the last: $43 − $38 = ${ok}.`),
    q('A', 'scenario', 'A share rose sharply for one day after weeks of drifting lower. What fits best?', 'One up day inside a downtrend', ['A confirmed new uptrend that will last', 'Proof that the downtrend never existed', 'A sideways market with no direction'], 'One day doesn’t change the pattern of highs and lows.'),
    c('A', 'A share went from $30 to $39 over six months in an uptrend. What was the rise?', 'pctChange', [30, 39], 'pct1', [9, 23.1, 130], ok => `Change divided by the start: (39 − 30) ÷ 30 = ${ok}.`),
    q('A', 'scenario', 'Highs are $60, $58, $55 and lows $54, $51, $49. What is the trend?', 'A downtrend', ['An uptrend', 'Sideways', 'It can’t be described'], 'Both highs and lows are stepping lower, which defines a downtrend.'),
    q('N', 'reasoning', 'Why isn’t one higher high enough to call an uptrend?', 'A trend needs a consistent pattern', ['Highs never matter in trends', 'Uptrends need exactly ten highs', 'Exchanges must approve trends first'], 'Consistency over time separates trend from noise.'),
    q('N', 'reasoning', 'Why is a trend not a promise about the future?', 'Trends can end, sometimes suddenly', ['Trends always last a year', 'Trends are set by companies and announced in advance', 'Prices can’t change direction'], 'New news and orders can reverse any trend.')
  ]
},
{
  title: 'Drawing Trendlines and Channels', level: 'Foundational', minutes: 5,
  objectives: ['Draw a simple trendline.', 'Describe a channel.', 'Treat lines as rough guides.'],
  intro: 'A trendline is a straight line drawn along the lows of an uptrend or the highs of a downtrend. It turns the idea of a trend into a picture you can check against new prices.',
  sections: [
    {h: 'Trendlines', blocks: [
      {p: 'In an uptrend, draw a line connecting two or more swing lows; in a downtrend, connect two or more swing highs. The line shows the path the trend has followed. Some traders watch for the price to return to the line, treating it as a rising support or falling resistance. A clear break below an uptrend line suggests the trend may be weakening, though not always.'},
      {table: {head: ['Trend', 'Connect', 'Line acts like'], rows: [['Uptrend', 'Swing lows', 'Rising support'], ['Downtrend', 'Swing highs', 'Falling resistance']]}}
    ]},
    {h: 'Channels and caution', blocks: [
      {p: 'Drawing a second, parallel line along the highs of an uptrend creates a **channel**, the band the price has been travelling in. Channels make a chart easy to read, but lines are drawn by hand and two people will draw them differently. A steep line breaks more easily than a gentle one. Use trendlines to describe the path, and remember that the next move can ignore them entirely.'},
      chk('In an uptrend, which points do you usually connect to draw the trendline?', 'Two or more swing lows', ['Two or more swing highs', 'The open and close of one day', 'The first and last volume bars'], ['Highs are used for downtrend lines or channel tops.', 'One day’s prices don’t show a trend.', 'Volume bars don’t form trendlines.'], 'Uptrend lines run along the rising lows.')
    ]}
  ],
  terms: [['Trendline', 'A straight line along swing lows or highs showing a trend.'], ['Channel', 'Two parallel lines enclosing a trend.'], ['Steepness', 'How sharply a trendline rises or falls.']],
  recap: ['Uptrend lines connect lows; downtrend lines connect highs.', 'Channels show the band of a trend.', 'Lines are hand-drawn and can be ignored by prices.'],
  sources: [SRC.stocks, SRC.risk],
  quiz: [
    q('F', 'concept', 'What does a downtrend line connect?', 'Swing highs', ['Swing lows from the same weeks', 'The open of each trading day', 'The highest volume days only'], 'Falling swing highs form the downtrend line.'),
    q('F', 'concept', 'What is a price channel?', 'A band between two parallel lines', ['A television show about markets', 'A single line drawn through all closes', 'A list of the year’s highest prices'], 'Channels enclose the path of a trend between two parallel lines.'),
    c('A', 'A trendline rises from $40 to $46 over 12 weeks. How much does it rise per week?', 'ratio', [6, 12], 'usd2', [72, 2, 0.6], ok => `Divide the rise by the weeks: $6 ÷ 12 = ${ok} per week.`),
    q('A', 'scenario', 'A share closes clearly below its uptrend line on heavy volume. What is fair?', 'The trend may be weakening', ['The trend is certain to reverse', 'The line must be redrawn above', 'Nothing has changed at all'], 'A clear break is a warning, not a guarantee.'),
    q('A', 'scenario', 'Two people draw slightly different trendlines on one chart. What is true?', 'That is normal for hand-drawn lines', ['One of them broke a market rule', 'The chart data must be faulty', 'Trendlines must match to the cent'], 'Line drawing involves judgment, so small differences are normal.'),
    c('A', 'A channel’s lower line is at $52 and upper line at $57. How wide is the channel?', 'diff', [57, 52], 'usd2', [109, 1.1, 0.5], ok => `Subtract the lower line from the upper: $57 − $52 = ${ok}.`),
    q('N', 'reasoning', 'Why do steep trendlines break more easily?', 'Prices rarely keep rising that fast', ['Steep lines are banned on charts', 'Steep lines are always drawn wrongly', 'Shallow lines never break'], 'Very fast rises are hard to sustain, so steep lines break sooner.'),
    q('N', 'reasoning', 'Why use trendlines to describe rather than predict?', 'The next move can ignore any line', ['Lines set future prices', 'Lines are official forecasts', 'Prices must touch every line'], 'Lines summarise the past path only; new prices can ignore them.')
  ]
},
{
  title: 'The Simple Moving Average', level: 'Foundational', minutes: 6,
  objectives: ['Calculate a simple moving average.', 'Explain why it “moves”.', 'Use it to smooth noise.'],
  intro: 'A moving average smooths a jumpy price into a calmer line. The simplest kind adds up the last few closing prices and divides by how many there are. You can work one out by hand.',
  sections: [
    {h: 'Working it out', blocks: [
      {p: 'A **simple moving average** (SMA) over 5 days adds the last 5 closes and divides by 5. Tomorrow, you drop the oldest close and add the newest, then divide again, so the average “moves” along with the chart. Longer averages, such as 20 or 50 days, use more closes and change more slowly.'},
      {table: {head: ['Day', 'Close', '5-day SMA'], rows: [['1', '$20', '—'], ['2', '$21', '—'], ['3', '$22', '—'], ['4', '$21', '—'], ['5', '$23', '$21.40'], ['6', '$24', '$22.20']]}},
      {p: 'Day 5’s average is (20 + 21 + 22 + 21 + 23) ÷ 5 = $21.40. On day 6 the $20 drops out and $24 joins: (21 + 22 + 21 + 23 + 24) ÷ 5 = $22.20.'}
    ]},
    {h: 'Why smooth?', blocks: [
      {p: 'Daily closes bounce around. Averaging them removes much of that noise, making the underlying direction easier to see. A rising average suggests prices have been moving up over the period; a falling one suggests the opposite. The cost of smoothing is delay: the average always reflects the past few days, so it turns after the price does. Many free charting tools can draw averages, but knowing how to calculate one keeps you clear about what it shows.'},
      chk('Closes for 4 days are $50, $52, $51 and $55. What is the 4-day simple average?', '$52.00', ['$55.00', '$51.50', '$208.00'], ['That is only the latest close.', 'That averages the wrong pair of numbers.', 'That is the total before dividing.'], 'Add the closes and divide by 4: $208 ÷ 4 = $52.00.')
    ]}
  ],
  terms: [['Moving average', 'An average of recent prices that updates each period.'], ['Simple moving average', 'The plain average of the last N closes.'], ['Smoothing', 'Reducing noise to show the direction.']],
  recap: ['An SMA averages the last N closes.', 'It moves as old closes drop out.', 'Smoothing makes direction clearer but adds delay.'],
  sources: [SRC.stocks, SRC.risk],
  quiz: [
    q('F', 'concept', 'How is a 5-day simple moving average calculated?', 'Add the last 5 closes and divide by 5', ['Multiply today’s close by 5 days', 'Take the highest close of the 5 days', 'Subtract the oldest close from today’s'], 'It is the plain average of the last five closes.'),
    q('F', 'concept', 'Why is it called a “moving” average?', 'It updates as new closes replace old ones', ['It moves the share to another exchange', 'It is only shown while prices move', 'It moves the price toward fair value'], 'Each day the window slides forward by one close.'),
    c('A', 'Closes were $30, $31, $33, $32 and $34. What is the 5-day SMA?', 'weighted', [[[1, 30], [1, 31], [1, 33], [1, 32], [1, 34]]], 'usd2', [160, 34, 33], ok => `Add the five closes and divide by 5: $160 ÷ 5 = ${ok}.`),
    c('A', 'A 5-day SMA is $40. The oldest close, $38, drops out and $43 joins. What is the new SMA?', 'sum', [40, 1], 'usd2', [43, 40.2, 38], ok => `The total rises by $43 − $38 = $5, so the average rises by $5 ÷ 5 = $1: ${ok}.`),
    q('A', 'scenario', 'A 20-day average has risen steadily for two months. What does that suggest?', 'Prices have trended up over the period', ['Prices will certainly keep rising', 'The company’s profits have doubled', 'Trading volume has fallen sharply'], 'A rising average reflects past rising prices.'),
    q('A', 'scenario', 'Prices jump around daily, but the 20-day average is smooth. Why?', 'Averaging removes much of the noise', ['The average ignores most closing prices', 'The exchange smooths prices by rule', 'Averages only use weekly data'], 'Many closes together cancel out small swings.'),
    q('N', 'reasoning', 'Why do longer averages change more slowly?', 'Each new close is a smaller share of the total', ['Longer averages skip recent days', 'They are updated only monthly', 'They use opening prices instead'], 'One new close among 50 moves the average less than among 5.'),
    q('N', 'reasoning', 'Why is it worth knowing how to calculate an average yourself?', 'It keeps you clear about what it shows', ['Charting tools are always wrong about averages', 'Calculating it changes prices', 'Only hand averages are allowed'], 'Understanding the maths prevents over-reading the line.')
  ]
},
{
  title: 'Short and Long Averages', level: 'Applied', minutes: 6,
  objectives: ['Compare short and long moving averages.', 'Explain lag.', 'Choose a length for a purpose.'],
  intro: 'Short averages follow the price closely; long averages are smoother but slower. Choosing a length is a trade-off between reacting quickly and avoiding false alarms.',
  sections: [
    {h: 'Lag versus smoothness', blocks: [
      {p: 'A 10-day average reacts quickly to new prices but also jumps around more. A 50-day average is smoother but turns later, a delay called **lag**. A 200-day average is slower still and is often used to describe the long-term direction. No length is best; each answers a different question about the past.'},
      {table: {head: ['Length', 'Reacts', 'Noise', 'Often used to describe'], rows: [['10-day', 'Quickly', 'More', 'Short swings'], ['50-day', 'Moderately', 'Less', 'Medium-term direction'], ['200-day', 'Slowly', 'Least', 'Long-term direction']]}}
    ]},
    {h: 'Choosing a length', blocks: [
      {p: 'Match the length to your horizon. A long-term investor gains little from a 5-day average, which mostly tracks noise. Someone holding for weeks may look at 20- or 50-day averages. Common lengths like 50 and 200 days are popular partly because many people watch them, not because they are mathematically special. Whatever length you choose, remember it only summarises prices that have already happened. Trying two lengths side by side on the same chart is a quick way to see the trade-off for yourself, and it takes only a few minutes.'},
      chk('After a sharp turn upward, which average usually turns up last?', 'The 200-day average', ['The 10-day average', 'The 20-day average', 'They all turn at once'], ['Short averages react first.', 'A 20-day reacts well before a 200-day.', 'Different lengths have different lag.'], 'The longest average has the most lag, so it turns up last.')
    ]}
  ],
  terms: [['Lag', 'The delay before an average reflects a change in direction.'], ['Short average', 'An average over few periods; quick but noisy.'], ['Long average', 'An average over many periods; smooth but slow.']],
  recap: ['Short averages react fast but are noisy.', 'Long averages are smooth but lag.', 'Match the length to your horizon.'],
  sources: [SRC.stocks, SRC.risk],
  quiz: [
    q('F', 'concept', 'What is lag in a moving average?', 'The delay before it reflects a turn', ['The fee for drawing it on a chart', 'The gap between bid and ask prices', 'The time a trade takes to settle'], 'Averages always trail the price because they use past closes.'),
    q('F', 'concept', 'Which average is usually the smoothest?', 'A 200-day average', ['A 5-day average', 'A 10-day average', 'A 2-day average of closing prices'], 'More closes give a smoother line with less day-to-day noise.'),
    c('A', 'One new close is what share of a 50-day average?', 'pctOf', [1, 50], 'pct1', [50, 0.5, 20], ok => `Divide one close by the 50 closes in the window: 1 ÷ 50 = ${ok}.`),
    q('A', 'scenario', 'A long-term investor checks a 5-day average daily. What is the problem?', 'It mostly tracks short-term noise', ['It is too slow to react to anything', 'It ignores all recent prices', 'It shows only volume, not price'], 'Short averages suit short horizons, not plans measured in decades.'),
    q('A', 'scenario', 'Why are 50- and 200-day averages so widely quoted?', 'Many people watch those lengths', ['They are required by regulators', 'They are mathematically perfect', 'They always predict turns'], 'Popularity, not special maths, makes them common.'),
    c('A', 'One new close is what share of a 10-day average?', 'pctOf', [1, 10], 'pct1', [1, 100, 0.1], ok => `Divide one close by the 10 closes in the window: 1 ÷ 10 = ${ok}.`),
    q('N', 'reasoning', 'Why is there no single best average length?', 'Each length suits a different horizon', ['All lengths give identical lines', 'Only one length is legal', 'Lengths change the share price'], 'The trade-off between speed and noise depends on your goal.'),
    q('N', 'reasoning', 'Why do short averages give more false alarms?', 'They react to brief swings', ['They ignore recent prices', 'They use future prices', 'They are drawn by hand and so contain more errors'], 'Quick reactions catch noise as well as real turns.')
  ]
},
{
  title: 'Price Above or Below the Average', level: 'Applied', minutes: 5,
  objectives: ['Read price relative to its average.', 'Measure the gap in percent.', 'Avoid treating the average as a target.'],
  intro: 'One of the simplest uses of a moving average is to ask whether today’s price sits above or below it. That tells you how the latest price compares with its recent typical level.',
  sections: [
    {h: 'Above and below', blocks: [
      {p: 'When the price is above its 50-day average, recent prices have been higher than the 50-day typical level, which often happens in uptrends. When it is below, recent prices are lower than typical, which often happens in downtrends. The size of the gap matters too: a price far above its average has run up quickly; far below, it has dropped quickly.'},
      {table: {head: ['Share', 'Price', '50-day average', 'Gap'], rows: [['Kestrel', '$55', '$50', '+10%'], ['Harbor', '$47', '$50', '−6%'], ['Lumo', '$80', '$50', '+60%']]}}
    ]},
    {h: 'Not a magnet', blocks: [
      {p: 'Some traders expect prices far from their average to drift back toward it, and some expect trends to keep pulling them further away. Both happen, so the gap alone doesn’t tell you what comes next. An average is a description of recent prices, not a fair value. A share far above its average may be expensive, or its business may have genuinely improved. Check the business before drawing conclusions.'},
      chk('Lumo trades at $80 while its 50-day average is $50. What does the 60% gap tell you?', 'It has risen quickly recently', ['It must fall back to $50 soon', 'Its fair value is exactly $50', 'Its profits rose by exactly 60%'], ['Prices don’t have to return to the average.', 'An average isn’t a fair value.', 'The gap measures price, not profits.'], 'A large gap shows a fast recent move, nothing more.')
    ]}
  ],
  terms: [['Price gap to average', 'How far the price sits above or below its average.'], ['Mean reversion', 'The idea that prices drift back toward an average.'], ['Extended', 'Far from the average after a fast move.']],
  recap: ['Above the average often goes with uptrends.', 'The gap shows how fast prices moved.', 'The average is not a fair value or a magnet.'],
  sources: [SRC.stocks, SRC.risk],
  quiz: [
    q('F', 'concept', 'A price is above its 50-day average. What does that show?', 'Recent prices are higher than typical', ['The share is certainly undervalued', 'The company’s profits have grown', 'The share must fall back soon'], 'It compares today with the recent typical level.'),
    q('F', 'concept', 'What does “mean reversion” describe?', 'Prices drifting back toward an average', ['Prices moving further from an average', 'A company reversing a dividend cut', 'An exchange cancelling trades'], 'It is the idea of a pull back toward typical levels.'),
    c('A', 'The price is $55 and the 50-day average $50. What is the gap in percent?', 'pctChange', [50, 55], 'pct1', [5, 9.1, 110], ok => `Change divided by the average: (55 − 50) ÷ 50 = ${ok}.`),
    c('A', 'The price is $47 and the 50-day average $50. What is the gap in percent?', 'pctChange', [50, 47], 'pct1', [3, 6.4, -3], ok => `Change divided by the average: (47 − 50) ÷ 50 = ${ok}.`),
    q('A', 'scenario', 'A share sits far above its average after strong results. What is sensible?', 'Check whether the business truly improved', ['Assume it must fall back at once', 'Assume the average is its fair value', 'Buy more since gaps always widen'], 'The gap may reflect a real change in value.'),
    q('A', 'scenario', 'A share has stayed below its 200-day average for a year. What does that describe?', 'A long stretch of weaker prices', ['A guaranteed bargain', 'A broken chart', 'A company in fraud'], 'It describes the past, not the reason or the future.'),
    q('N', 'reasoning', 'Why isn’t a moving average a fair value?', 'It only averages recent prices', ['It is set by auditors', 'It includes future profits', 'It never changes'], 'Value depends on the business, not past prices.'),
    q('N', 'reasoning', 'Why can’t the gap alone predict the next move?', 'Prices both revert and keep trending', ['Gaps always close in a week', 'Gaps always widen further', 'Averages stop moving'], 'Both behaviours happen, so the gap is ambiguous.')
  ]
},
{
  title: 'Crossovers', level: 'Applied', minutes: 6,
  objectives: ['Describe a moving-average crossover.', 'Name common crossover labels.', 'Explain whipsaws.'],
  intro: 'When a short average crosses a long average, or the price crosses an average, traders call it a crossover. These events are widely watched, but they lag and often give false signals.',
  sections: [
    {h: 'Crossovers and their names', blocks: [
      {p: 'A crossover happens when one line moves from below another to above it, or the reverse. When a 50-day average rises above a 200-day average, many traders call it a **golden cross**; when it falls below, a **death cross**. These are dramatic names for a simple fact: recent prices have moved above or below longer-run prices. Because both averages lag, the cross often comes well after the turn in price.'},
      {table: {head: ['Event', 'Common label', 'What it reflects'], rows: [['50-day crosses above 200-day', 'Golden cross', 'Recent prices above long-run prices'], ['50-day crosses below 200-day', 'Death cross', 'Recent prices below long-run prices'], ['Price crosses its average', 'Price crossover', 'Latest price versus typical level']]}}
    ]},
    {h: 'Whipsaws', blocks: [
      {p: 'In a sideways market, prices and averages cross back and forth repeatedly, giving a stream of buy and sell signals that go nowhere. These are called **whipsaws**, and each one costs trading fees and spreads. Crossovers tend to look impressive in strong trends and poor in choppy markets. Treat them as a description of what already happened, and be wary of rules that trade every cross. Counting how many crosses on a chart led nowhere is a sobering exercise.'},
      chk('In a choppy market, a trader acts on every crossover. What is the likely result?', 'Many small losses from whipsaws', ['A steady stream of large gains', 'No trades at all, as crosses stop', 'Guaranteed profit from each signal'], ['Choppy markets produce signals that go nowhere.', 'Crosses happen often in choppy markets.', 'No signal guarantees profit.'], 'Repeated false signals and costs add up in choppy markets.')
    ]}
  ],
  terms: [['Crossover', 'One line moving above or below another.'], ['Golden cross', 'A common label for a 50-day average rising above a 200-day.'], ['Whipsaw', 'A false signal quickly reversed, often in choppy markets.']],
  recap: ['Crossovers show short-run prices passing long-run prices.', 'They lag the actual turn.', 'Choppy markets bring costly whipsaws.'],
  sources: [SRC.risk, SRC.stocks],
  quiz: [
    q('F', 'concept', 'What is a “death cross” commonly said to be?', 'A 50-day average falling below a 200-day', ['A company going out of business', 'A share hitting zero', 'A trading halt after a fall'], 'It is a dramatic label for a simple crossover.'),
    q('F', 'concept', 'What is a whipsaw?', 'A false signal quickly reversed', ['A tool for cutting chart lines', 'A long, steady trend in one direction', 'A rise in the company’s dividend'], 'Whipsaws are common in choppy markets and cost fees each time.'),
    q('A', 'scenario', 'A golden cross appears weeks after prices began rising. Why the delay?', 'Both averages lag the price', ['The exchange delays signals', 'Crosses are only reported in weekly summaries', 'The chart is broken'], 'Averages need time to reflect new prices.'),
    c('A', 'A trader acts on 12 whipsaws a year, each costing $35 in spreads and fees. What is the yearly cost?', 'product', [12, 35], 'usd', [47, 2.92, 4200], ok => `Multiply signals by cost: 12 × $35 = ${ok}.`),
    q('A', 'scenario', 'Crossover rules look great on a chart of one strong past trend. What should you check?', 'How they did in choppy markets too', ['Nothing more, they clearly work', 'Only the single best trade', 'The colour of the lines'], 'Strong-trend examples hide whipsaw periods.'),
    c('A', 'Over 10 crossovers, 6 were whipsaws. What share were whipsaws?', 'pctOf', [6, 10], 'pct1', [40, 1.7, 16], ok => `Divide whipsaws by the total: 6 ÷ 10 = ${ok}.`),
    q('N', 'reasoning', 'Why do crossovers lag turns in price?', 'They are built from past averages', ['They use future prices', 'Exchanges delay them', 'They ignore all prices from the last few weeks'], 'Averages reflect what already happened, so crosses come late.'),
    q('N', 'reasoning', 'Why are dramatic names like “death cross” risky for beginners?', 'They make a simple fact sound like a forecast', ['They are illegal terms', 'They always predict crashes', 'They change the price'], 'Labels can create false confidence about what comes next.')
  ]
},
{
  title: 'Weighted and Exponential Averages', level: 'Applied', minutes: 5,
  objectives: ['Explain why some averages weight recent prices more.', 'Compare an EMA with an SMA.', 'Keep the trade-offs in mind.'],
  intro: 'A simple average treats every day equally. Some traders prefer averages that give recent days more weight, so the line reacts faster. The most common is the exponential moving average.',
  sections: [
    {h: 'Giving recent prices more weight', blocks: [
      {p: 'A **weighted** average gives some prices more importance than others. An **exponential moving average** (EMA) gives the most weight to the latest close and gradually less to older ones. As a result, an EMA reacts faster to new prices than a simple average of the same length. That reduces lag, but it also means more reaction to noise.'},
      {table: {head: ['Average', 'Weighting', 'Reacts', 'Noise'], rows: [['Simple (SMA)', 'Equal for all days', 'Slower', 'Less'], ['Exponential (EMA)', 'More on recent days', 'Faster', 'More']]}}
    ]},
    {h: 'A simple weighted example', blocks: [
      {p: 'Suppose three closes are $10, $11 and $14. A simple average is $11.67. A weighted average using weights 1, 2 and 3, with most weight on the latest, is (10×1 + 11×2 + 14×3) ÷ 6 = $12.33. It sits closer to the latest price. An EMA works on the same idea with a smooth sliding weight. Neither version is better in general; each trades speed for noise differently. Whichever you use, apply the same one consistently so your notes compare like with like.'},
      chk('Closes are $10, $11 and $14. Using weights 1, 2 and 3, what is the weighted average?', '$12.33', ['$11.67', '$14.00', '$74.00'], ['That is the simple, equal-weight average.', 'That is only the latest close.', 'That is the weighted total before dividing.'], 'Weight each close, add and divide by 6: (10 + 22 + 42) ÷ 6 = $12.33.')
    ]}
  ],
  terms: [['Weighted average', 'An average giving some values more importance.'], ['EMA', 'An exponential moving average weighting recent prices more.'], ['Responsiveness', 'How quickly an average reacts to new prices.']],
  recap: ['Weighted averages favour some prices.', 'EMAs react faster than SMAs.', 'Faster means less lag but more noise.'],
  sources: [SRC.stocks, SRC.risk],
  quiz: [
    q('F', 'concept', 'What does an exponential moving average weight most heavily?', 'The latest close', ['The oldest close in the window', 'Every close exactly equally', 'The highest close of the period'], 'EMAs emphasise recent prices, giving the latest close most weight.'),
    q('F', 'concept', 'Compared with an SMA of the same length, how does an EMA behave?', 'It reacts faster to new prices', ['It reacts more slowly to new prices', 'It ignores the latest close', 'It never changes direction'], 'Extra weight on recent prices speeds it up.'),
    c('A', 'Closes $20, $22 and $26 with weights 1, 2 and 3. What is the weighted average?', 'weighted', [[[1, 20], [2, 22], [3, 26]]], 'usd2', [22.67, 26, 142], ok => `Weight, add and divide by 6: (20 + 44 + 78) ÷ 6 = ${ok}.`),
    c('A', 'Closes $20, $22 and $26 with equal weights. What is the simple average?', 'weighted', [[[1, 20], [1, 22], [1, 26]]], 'usd2', [23.67, 26, 68], ok => `Add the three closes and divide by 3: $68 ÷ 3 = ${ok}.`),
    q('A', 'scenario', 'A trader wants an average that reacts faster to turns. Which might they choose?', 'An EMA', ['A longer SMA', 'A 200-day SMA', 'No average at all'], 'EMAs reduce lag compared with SMAs of the same length.'),
    q('A', 'scenario', 'An EMA gives more false signals than an SMA in a choppy market. Why?', 'It reacts more to noise', ['It uses older prices', 'It is calculated only once a week on Fridays', 'It ignores closes'], 'Faster reaction means more response to brief swings.'),
    q('N', 'reasoning', 'Why is neither an EMA nor an SMA best overall?', 'Each trades speed for noise differently', ['They always give identical lines', 'One of them is banned', 'Both predict prices exactly'], 'The right choice depends on your purpose.'),
    q('N', 'reasoning', 'Why does a weighted average sit closer to the latest price?', 'Recent prices count more', ['Old prices are deleted from the window entirely', 'It adds future prices', 'It uses only the highest prices in the window'], 'Extra weight pulls the average toward recent closes.')
  ]
},
{
  title: 'Trends and Long-Term Investors', level: 'Applied', minutes: 6,
  objectives: ['Contrast trend following with investing.', 'Explain why index investors ignore trends.', 'Use trends as context.'],
  intro: 'Trends and averages are popular with traders, but many long-term investors rarely use them. Understanding why helps you decide how much attention trends deserve in your own plan.',
  sections: [
    {h: 'Two approaches', blocks: [
      {p: '**Trend following** tries to buy what is rising and sell what is falling, using tools like moving averages. It can work in long trends but suffers in choppy markets and carries trading costs and taxes. Many long-term investors instead buy broad index funds and hold them for years, accepting ups and downs rather than trying to time them. Index funds aim to track the market, not to dodge its swings.'},
      {table: {head: ['', 'Trend following', 'Long-term index investing'], rows: [['Trades', 'Often', 'Rarely'], ['Key risk', 'Whipsaws and costs', 'Riding out falls'], ['Main tool', 'Price trends', 'Diversified funds']]}}
    ]},
    {h: 'Trends as context', blocks: [
      {p: 'Even if you don’t trade on trends, they provide context. A share in a long downtrend may reflect a business in trouble, which is worth investigating. A share far above its long-term average may have become expensive. Use trends to ask better questions about the business, not as automatic buy or sell rules. Your plan, horizon and costs should decide how much weight trends get.'},
      chk('Maya invests monthly in an index fund for 30 years. How much should trend signals guide her?', 'Very little; her plan is long-term', ['Fully; she should sell on every death cross', 'Fully; she should buy only on golden crosses', 'She should switch to daily trading'], ['Frequent selling adds costs and timing risk.', 'Waiting for signals can mean missing years of saving.', 'Daily trading doesn’t fit a 30-year plan.'], 'A steady long-term plan rarely needs trend signals.')
    ]}
  ],
  terms: [['Trend following', 'Buying what rises and selling what falls.'], ['Market timing', 'Trying to move in and out ahead of moves.'], ['Context', 'Background that helps you ask better questions.']],
  recap: ['Trend following trades often and faces whipsaws.', 'Index investors hold through swings.', 'Use trends as context for questions, not rules.'],
  sources: [SRC.indexFunds, SRC.risk],
  quiz: [
    q('F', 'concept', 'What does trend following try to do?', 'Buy what rises and sell what falls', ['Buy and hold one fund for decades', 'Only buy shares with high dividends', 'Avoid all shares in every market'], 'It follows the direction of prices rather than the business.'),
    q('F', 'concept', 'What do index funds aim to do?', 'Track a market index', ['Dodge every market fall', 'Trade on every crossover', 'Beat the market each year'], 'They aim to match an index, not time it.'),
    c('A', 'A trend follower trades 30 times a year at $20 in costs each. What are yearly costs?', 'product', [30, 20], 'usd', [50, 1.5, 6000], ok => `Multiply trades by cost: 30 × $20 = ${ok}.`),
    q('A', 'scenario', 'A share has been in a downtrend for two years. What is a useful question?', 'Is something wrong with the business?', ['When will it certainly bottom?', 'How much should I borrow to buy?', 'Which crossover guarantees a rise?'], 'Trends prompt questions about the business.'),
    q('A', 'scenario', 'A long-term investor sells everything on a death cross and misses a rebound. What went wrong?', 'A short-term signal overrode a long-term plan', ['The signal was perfectly timed', 'Index funds never rebound', 'The plan was too short'], 'Timing signals can clash with long horizons.'),
    c('A', 'A $10,000 fund holding is sold and rebought 4 times a year at 0.5% cost each round. What is the yearly cost?', 'share', [10000, 2], 'usd', [20, 2000, 500], ok => `Four rounds at 0.5% is 2%: 2% × $10,000 = ${ok}.`),
    q('N', 'reasoning', 'Why do trend followers struggle in choppy markets?', 'Signals reverse before trends form', ['Choppy markets have no prices', 'Trends are banned in choppy markets', 'Costs fall to zero'], 'Whipsaws and their trading costs pile up in choppy markets.'),
    q('N', 'reasoning', 'Why might trends still matter to long-term investors?', 'They can prompt useful questions', ['They replace business research', 'They guarantee returns', 'They set fund fees'], 'Context helps investigate, not decide automatically.')
  ]
},
{
  title: 'Limits of Trend Tools', level: 'Applied', minutes: 5,
  objectives: ['List the main weaknesses of trend tools.', 'Recognize curve fitting.', 'Test ideas fairly.'],
  intro: 'Trend tools are clear and easy to use, which makes them tempting. Knowing their weaknesses protects you from trusting them more than the evidence supports.',
  sections: [
    {h: 'Weaknesses', blocks: [
      {p: 'Trend tools lag, so they catch turns late. They give false signals in choppy markets. They ignore the business, so they can’t warn you about a coming profit warning. And because so many lengths and rules exist, it is easy to find one that looked perfect on past data. Choosing settings to fit the past is called **curve fitting**, and such rules often fail on new data.'},
      {table: {head: ['Weakness', 'Effect'], rows: [['Lag', 'Late entries and exits'], ['Whipsaws', 'Repeated small losses'], ['Ignores the business', 'Misses fundamental changes'], ['Curve fitting', 'Rules that only fit the past']]}}
    ]},
    {h: 'Testing fairly', blocks: [
      {p: 'If you want to test a trend rule, decide the rule before looking at results, test it on several shares and periods, include all costs, and keep some data aside to check it afterwards. Count every trade, not just the memorable ones. Most beginners find that simple rules perform far worse after costs than charts suggest. That finding is valuable: it saves real money later.'},
      chk('Someone tries 200 average lengths and reports the one that did best on last year’s data. What is the risk?', 'The rule may only fit the past', ['The rule is proven to work in future', 'The test used too few lengths', 'Costs make the rule more profitable'], ['Past fit doesn’t prove future results.', '200 lengths is many; that’s the problem.', 'Costs reduce, not increase, profits.'], 'Picking the best of many tries on past data is curve fitting.')
    ]}
  ],
  terms: [['Curve fitting', 'Tuning a rule to fit past data too closely.'], ['Out-of-sample', 'Data kept aside to test a rule fairly.'], ['False signal', 'A signal followed by no lasting move.']],
  recap: ['Trend tools lag and whipsaw.', 'They ignore the business.', 'Test rules fairly, with costs and fresh data.'],
  sources: [SRC.risk, SRC.stocks],
  quiz: [
    q('F', 'concept', 'What is curve fitting?', 'Tuning a rule to fit past data too closely', ['Drawing a smooth line through prices', 'Fitting more shares in a portfolio', 'Adjusting a chart’s colours'], 'Over-tuned rules often fail on new data.'),
    q('F', 'concept', 'What is out-of-sample data?', 'Data kept aside to test a rule', ['Data used to choose the rule', 'Data that is always wrong', 'Data from a fictional market only'], 'Fresh data checks whether a rule still works.'),
    c('A', 'A rule earned $2,400 before costs from 60 trades at $45 each. What is the net?', 'diff', [2400, 2700], 'usd', [5100, 300, 2355], ok => `Costs are 60 × $45 = $2,700; $2,400 − $2,700 = ${ok}.`),
    q('A', 'scenario', 'A trend rule worked on one share in one strong year. What should you do next?', 'Test it on other shares and years', ['Use it with all your money', 'Stop testing, it is proven', 'Tune it until it never loses'], 'One example proves little; fair tests need many cases.'),
    q('A', 'scenario', 'A share drops 20% on a profit warning before any trend signal. What weakness shows?', 'Trend tools ignore the business', ['Trend tools predict warnings', 'The warning was false', 'The average was too short'], 'Charts can’t see coming business news before it is released.'),
    c('A', 'A rule won 22 of 50 trades. What share were winners?', 'pctOf', [22, 50], 'pct1', [56, 2.3, 28], ok => `Divide winning trades by all trades: 22 ÷ 50 = ${ok}.`),
    q('N', 'reasoning', 'Why do curve-fitted rules often fail on new data?', 'They matched past noise, not lasting patterns', ['New data is always wrong', 'Rules expire by law', 'Markets stop trending'], 'Noise doesn’t repeat in the same way, so the fit breaks down.'),
    q('N', 'reasoning', 'Why decide a rule before seeing results?', 'It prevents choosing what looks best afterwards', ['It makes the rule profitable', 'It removes all costs', 'It is required by brokers'], 'Pre-set rules avoid tuning the rule with hindsight.')
  ]
},
{
  title: 'Reading Trends in TradeQuest', level: 'Applied', minutes: 5,
  objectives: ['Describe a trend on a fictional chart.', 'Calculate a short average by hand.', 'Record observations honestly.'],
  intro: 'This lesson turns the unit into practice on TradeQuest’s fictional companies. You can do everything here with the free chart and a calculator, and the habit of describing before judging will serve you in every later unit.',
  sections: [
    {h: 'A practice routine', blocks: [
      {p: 'Open a fictional company’s chart on the 3M range. Describe the trend in one sentence using highs and lows. Point at the last five candles to read their closes and calculate a 5-day simple average by hand. Is the latest close above or below it, and by how much in percent? Then switch to 1Y and see whether the longer picture agrees.'},
      {table: {head: ['Step', 'Example note'], rows: [['Trend on 3M', 'Higher highs and higher lows'], ['Last 5 closes', '$41, $42, $41.50, $43, $44'], ['5-day average', '$42.30'], ['Latest vs average', '+4.0%'], ['Trend on 1Y', 'Sideways band']]}}
    ]},
    {h: 'Honest records', blocks: [
      {p: 'Write your description before checking the chart again a week later, then note what happened. Did the trend continue, stall or reverse? Over many notes, you will see how often trends persisted and how often they surprised you. Remember that TradeQuest’s prices are simulated, so this builds reading skill, not proof that any trend rule works in real markets. Keep each note short so the habit is easy to repeat, and review your notes once a month.'},
      chk('Closes were $41, $42, $41.50, $43 and $44. What is the 5-day simple average?', '$42.30', ['$44.00', '$211.50', '$43.00'], ['That is only the latest close.', 'That is the total before dividing.', 'That is the fourth close.'], 'Add the closes and divide by 5: $211.50 ÷ 5 = $42.30.')
    ]}
  ],
  terms: [['Practice note', 'A short written observation about a chart.'], ['Hand calculation', 'Working out an average yourself.'], ['Persistence', 'Whether a trend continued afterwards.']],
  recap: ['Describe trends with highs and lows.', 'Calculate short averages by hand.', 'Record and review observations honestly.'],
  sources: [SRC.stocks, SRC.risk],
  quiz: [
    q('F', 'concept', 'Which tool do you need for this unit’s practice routine?', 'The free chart and a calculator', ['A paid data service', 'A broker account with real money', 'A special trend indicator'], 'Everything can be done by hand with the free chart.'),
    q('F', 'concept', 'In TradeQuest, how can you read a candle’s close?', 'Point at the candle to see its readout', ['Ask another player for it', 'Wait for the weekly report', 'Look in the company’s accounts'], 'The readout shows open, high, low and close.'),
    c('A', 'The 5-day average is $42.30 and the latest close $44. How far above in percent?', 'pctChange', [42.3, 44], 'pct1', [1.7, 3.9, 104], ok => `Change divided by the average: (44 − 42.30) ÷ 42.30 = ${ok}.`),
    q('A', 'scenario', 'The 3M chart shows an uptrend but the 1Y chart shows a sideways band. What fits?', 'A short uptrend within a longer range', ['One of the charts is wrong', 'The company changed overnight', 'Trends can’t be compared'], 'Different ranges show different parts of the story.'),
    c('A', 'Of 20 trends you noted, 9 continued for a week. What share continued?', 'pctOf', [9, 20], 'pct1', [55, 2.2, 11], ok => `Divide continued trends by the total: 9 ÷ 20 = ${ok}.`),
    q('A', 'scenario', 'Your notes show trends often reversed soon after you spotted them. What is useful?', 'Treat trends as less reliable than they look', ['Stop recording notes, since they show losses', 'Assume the notes are wrong', 'Trade more on trends'], 'Honest records adjust your expectations.'),
    q('N', 'reasoning', 'Why write a description before checking again later?', 'It avoids rewriting it with hindsight', ['It makes trends continue', 'It changes the price', 'It is required by the app'], 'Advance notes keep the review honest when you check results.'),
    q('N', 'reasoning', 'Why doesn’t practice here prove a rule works?', 'The prices are simulated', ['Practice is always wrong', 'Real markets have no trends', 'Averages don’t work by hand'], 'Simulated markets build skill, not real-world evidence.')
  ]
}
];

const exam = [
  x(1, 'F', 'concept', 'Which pattern defines an uptrend?', 'Higher highs and higher lows', ['Lower highs and lower lows', 'Highs and lows in one band', 'One large up day'], 'Both peaks and dips step higher in an uptrend.'),
  xc(1, 'A', 'A share fell from $60 to $48 in a downtrend. What was the fall in percent?', 'pctChange', [60, 48], 'pct1', [12, 25, -12], ok => `Change divided by the start: (48 − 60) ÷ 60 = ${ok}.`),
  x(2, 'F', 'concept', 'What does an uptrend line connect?', 'Swing lows', ['Swing highs', 'Daily opens', 'Volume peaks'], 'Rising swing lows form the uptrend line.'),
  x(2, 'N', 'reasoning', 'A trader says a trendline “must” hold. What is wrong with that view?', 'Prices can ignore any line', ['Lines set prices', 'Lines are official forecasts published by exchanges', 'Prices must touch lines'], 'Lines summarise the past path only; new prices can ignore them.'),
  xc(3, 'A', 'Closes were $12, $13, $12.50, $14 and $13.50. What is the 5-day SMA?', 'weighted', [[[1, 12], [1, 13], [1, 12.5], [1, 14], [1, 13.5]]], 'usd2', [65, 14, 13.5], ok => `Add the five closes and divide by 5: $65 ÷ 5 = ${ok}.`),
  x(3, 'F', 'concept', 'Why does a moving average “move”?', 'New closes replace old ones each period', ['It changes exchanges', 'It moves prices', 'It follows trading volume rather than prices'], 'The window slides forward each period, dropping the oldest close.'),
  x(4, 'F', 'concept', 'What is the main cost of a long moving average?', 'More lag', ['More noise', 'Higher fees', 'Fewer closes'], 'Long averages are smooth but slow to turn.'),
  x(4, 'N', 'reasoning', 'Why are 50- and 200-day averages popular?', 'Many people watch them', ['They are legally required', 'They predict perfectly', 'They have no lag'], 'Popularity, not special maths, makes them common.'),
  xc(5, 'A', 'Price $66, 50-day average $60. What is the gap in percent?', 'pctChange', [60, 66], 'pct1', [6, 9.1, 110], ok => `Change divided by the average: (66 − 60) ÷ 60 = ${ok}.`),
  x(5, 'N', 'reasoning', 'A friend says a share is “worth” its 200-day average. What is the flaw?', 'It only averages past prices', ['Auditors set it', 'It includes future profits', 'It never changes'], 'Value depends on the business, not recent prices.'),
  x(6, 'F', 'concept', 'What is a golden cross commonly said to be?', 'A 50-day average rising above a 200-day', ['A share hitting a record', 'A dividend increase', 'A jump in the price of gold that lifts shares'], 'It is a dramatic label for a simple crossover.'),
  x(6, 'A', 'scenario', 'Crossovers fire again and again in a sideways market. What are they?', 'Whipsaws', ['Breakouts', 'Gaps', 'Dividends'], 'False signals in choppy markets are whipsaws.'),
  xc(7, 'A', 'Closes $30, $32 and $36 with weights 1, 2 and 3. What is the weighted average?', 'weighted', [[[1, 30], [2, 32], [3, 36]]], 'usd2', [32.67, 36, 202], ok => `Weight, add and divide by 6: (30 + 64 + 108) ÷ 6 = ${ok}.`),
  x(7, 'N', 'reasoning', 'Why does an EMA react faster than an SMA?', 'It weights recent prices more', ['It uses future prices', 'It skips old data', 'It is updated hourly instead of daily'], 'Extra weight on recent closes speeds it up.'),
  x(8, 'F', 'concept', 'Which goal fits a broad index fund?', 'Matching a market index', ['Timing every market fall in advance', 'Trading every crossover signal', 'Avoiding all shares in falls'], 'They match an index rather than timing it.'),
  x(8, 'A', 'scenario', 'A 30-year investor sells on every death cross. What is the risk?', 'Costs and missed rebounds', ['Guaranteed gains', 'Lower taxes', 'No risk at all, since signals are reliable'], 'Short-term signals clash with long horizons.'),
  x(9, 'F', 'concept', 'A rule was tuned until it fit last year perfectly. What is this called?', 'Curve fitting', ['Trend following', 'Mean reversion', 'A crossover'], 'Tuning a rule to fit past data too closely is curve fitting.'),
  xc(9, 'A', 'A rule made $3,000 before costs from 80 trades at $40 each. What is the net?', 'diff', [3000, 3200], 'usd', [6200, 2960, 3200], ok => `Costs are 80 × $40 = $3,200; $3,000 − $3,200 = ${ok}.`),
  x(10, 'A', 'scenario', 'Your notes show most spotted trends reversed within a week. What fits?', 'Treat trends as less reliable', ['Stop taking notes', 'Trade more trends', 'Assume notes are wrong'], 'Honest records should shape expectations.'),
  x(10, 'N', 'reasoning', 'Why can’t practice on simulated prices prove a trend rule?', 'Simulated prices aren’t real markets', ['Practice is always wrong', 'Real prices never trend', 'Hand averages fail'], 'Practice builds skill, not real-world proof.')
];

module.exports = {unit: 47, tier: 'compact', status: 'complete', title: 'Trends and Moving Averages', lessons, exam, sources: SRC};
