/* Unit 49: Technical Indicators (compact tier, plain-language standard). Technical-analysis block (46–50).
   Indicators are taught as arithmetic on past prices and volume. Calculations use plain functions from
   tools/formulas.js (pctChange, diff, ratio, sum, weighted, product); no indicator formula is invented.
   Facts checked 2026-12-11 against sources already verified for earlier units:
   - Prices rise and fall and past performance does not guarantee future results (Investor.gov, Stocks FAQs;
     Risk and return).
   - Smart beta and quant funds follow rules based on factors such as momentum, and rules can underperform
     (Investor.gov, Smart Beta, Quant Funds and Other Non-Traditional Index Funds).
   Source gap: no primary source in the library covers RSI, MACD, bands, on-balance volume or divergence. They are
   described in general terms; thresholds such as 70 and 30 are presented as common conventions, not facts, and no
   success rates are quoted. TradeQuest has no built-in oscillator, so every activity is done by hand and no lesson
   depends on a Premium feature. All companies and numbers are fictional. */
const {pick} = require('./sources');
const {q, x, c, xc, chk} = require('./compact');
const SRC = pick('stocks', 'risk', 'smartBeta');

const lessons = [
{
  title: 'What an Indicator Is', level: 'Foundational', minutes: 5,
  objectives: ['Define a technical indicator.', 'Explain that indicators come from past data.', 'Name the main indicator families.'],
  intro: 'A technical indicator is a number or line calculated from past prices, volume or both. Indicators repackage information already on the chart, which can make patterns easier to see but never adds new facts.',
  sections: [
    {h: 'Built from the chart', blocks: [
      {p: 'You have already met one indicator: the moving average. Others measure how fast prices are changing, how stretched they are, how much they swing or how volume behaves. Every indicator is a formula applied to past data. That means each one **lags** to some degree, and none can see news, results or anything else not already in the prices.'},
      {table: {head: ['Family', 'Measures', 'Example'], rows: [['Trend', 'Direction', 'Moving averages'], ['Momentum', 'Speed of change', 'Rate of change, RSI'], ['Volatility', 'Size of swings', 'Bands around an average'], ['Volume', 'Trading activity', 'On-balance volume']]}}
    ]},
    {h: 'Why people use them', blocks: [
      {p: 'Indicators turn a busy chart into a few simple numbers, which helps compare shares and spot unusual moves quickly. Some funds even follow rules built on factors such as momentum. But rules based on past patterns can stop working, and regulators remind investors that such strategies can underperform. An indicator is a way of summarising the past, not a forecast. The more you understand how one is calculated, the less likely you are to trust it blindly.'},
      chk('An indicator is calculated only from past prices and volume. What can it never know about?', 'News that has not happened yet', ['Recent changes in price direction', 'How fast prices have been moving', 'How much volume traded last week'], ['Past prices do show changes in direction.', 'Speed of past moves is exactly what momentum measures.', 'Past volume is one of its inputs.'], 'Indicators only repackage past data, so future news is invisible to them.')
    ]}
  ],
  terms: [['Technical indicator', 'A value calculated from past prices, volume or both.'], ['Lag', 'Delay between a price change and the indicator showing it.'], ['Factor', 'A trait, such as momentum, used to build rules.']],
  recap: ['Indicators are formulas on past data.', 'They summarise, they don’t forecast.', 'Every indicator lags to some degree.'],
  sources: [SRC.stocks, SRC.smartBeta],
  quiz: [
    q('F', 'concept', 'What is a technical indicator built from?', 'Past prices or volume', ['A company’s next results', 'Analyst price targets for next year', 'Interviews with company managers'], 'Indicators are formulas applied to past market data.'),
    q('F', 'concept', 'Which family does a moving average belong to?', 'Trend', ['Volume', 'Volatility', 'Valuation'], 'Moving averages describe the direction of prices.'),
    q('A', 'scenario', 'A momentum rule worked for years, then trailed the market. What does that show?', 'Rules based on the past can fade', ['The market must have made an error', 'The rule will surely recover next year', 'Momentum has been banned by regulators'], 'Past patterns can stop working, as regulators warn.'),
    c('A', 'A share rose from $40 to $46 over 10 days. What is its 10-day rate of change?', 'pctChange', [40, 46], 'pct1', [6, 13, 115], ok => `Change divided by the start price: (46 − 40) ÷ 40 = ${ok}.`),
    q('A', 'scenario', 'Two indicators both use the same closing prices. What should you expect?', 'They often agree', ['They give fully independent evidence', 'They never move in the same direction', 'One of them must use future data'], 'Indicators built from the same data tend to say similar things.'),
    c('A', 'You track 4 indicators and 3 come from closing prices. What share use closes?', 'pctOf', [3, 4], 'pct1', [7.5, 33.3, 3], ok => `Divide indicators using closes by the total: 3 ÷ 4 = ${ok}.`),
    q('N', 'reasoning', 'Why does every indicator lag to some degree?', 'It needs past data to calculate', ['Exchanges delay indicator data by law', 'Indicators are only updated monthly', 'Charting apps slow them down'], 'A formula on past prices can only react after prices move.'),
    q('N', 'reasoning', 'Why does knowing an indicator’s formula help?', 'You see what it can’t tell you', ['It makes the indicator more accurate', 'It lets you predict the next price', 'It removes the indicator’s lag'], 'Understanding the inputs shows the limits of the output.')
  ]
},
{
  title: 'Rate of Change and Momentum', level: 'Foundational', minutes: 5,
  objectives: ['Calculate a rate of change.', 'Describe price momentum.', 'Compare momentum across shares.'],
  intro: 'Momentum describes how fast a price has been moving. The simplest momentum indicator, the rate of change, is just the percentage change over a chosen number of periods.',
  sections: [
    {h: 'Rate of change', blocks: [
      {p: 'The **rate of change** (ROC) over N days is today’s close compared with the close N days ago, as a percentage. A 20-day ROC of +12% means the price is 12% higher than 20 days ago. Positive values show upward momentum; negative values show downward momentum. Bigger numbers mean faster moves, in either direction. A negative ROC is not a forecast that prices will keep falling.'},
      {table: {head: ['Share', 'Close 20 days ago', 'Close today', '20-day ROC'], rows: [['Kestrel', '$50', '$56', '+12%'], ['Harbor', '$80', '$78', '−2.5%'], ['Lumo', '$12', '$15', '+25%']]}}
    ]},
    {h: 'Using momentum carefully', blocks: [
      {p: 'Momentum shows which shares have moved most, which helps compare them. Some research and some funds use momentum as a factor, but momentum can reverse sharply, often without warning. A high ROC can mean strong demand or a short-lived burst of excitement. Always ask why a share moved before treating momentum as meaningful. Comparing a share’s ROC with the market’s ROC also shows whether the move is special to the company or shared by everything.'},
      chk('Lumo rose from $12 to $15 in 20 days. What is its 20-day rate of change?', '+25%', ['+3%', '+20%', '+125%'], ['That is the dollar change, not a percentage.', 'That divides by the new price, not the old.', 'That gives the new price as a share of the old.'], 'Change divided by the old close: (15 − 12) ÷ 12 = 25%.')
    ]}
  ],
  terms: [['Momentum', 'How fast a price has been moving.'], ['Rate of change', 'Percentage change over a set number of periods.'], ['Look-back period', 'The number of periods an indicator uses.']],
  recap: ['ROC is a percentage change over N periods.', 'Positive ROC shows upward momentum.', 'Momentum can reverse sharply.'],
  sources: [SRC.smartBeta, SRC.risk],
  quiz: [
    q('F', 'concept', 'A 20-day ROC of −8% means what?', 'The price is 8% below its level 20 days ago', ['The price will fall 8% over the next 20 days', 'The company lost 8% of its sales', 'Volume fell by 8% in 20 days'], 'ROC compares today’s close with the close 20 days ago.'),
    q('F', 'concept', 'What is the look-back period of an indicator?', 'The number of periods it uses', ['The time before results are due', 'How long a share has been listed', 'The delay before an order fills'], 'It sets how far back the calculation reaches.'),
    c('A', 'A share went from $80 to $78 over 20 days. What is the ROC?', 'pctChange', [80, 78], 'pct1', [-2, 2.5, -2.6], ok => `Change divided by the old close: (78 − 80) ÷ 80 = ${ok}.`),
    c('A', 'A share’s 20-day ROC is 9% and the market’s is 4%. By how many points did it beat the market?', 'diff', [9, 4], 'num1', [13, 2.3, 36], ok => `Subtract the market’s ROC: 9 − 4 = ${ok} points.`),
    q('A', 'scenario', 'A share has the highest ROC in its sector after a viral post. What fits?', 'Check if the move has a lasting cause', ['Assume its business has improved the most', 'Buy it, as momentum always lasts', 'Ignore it, as momentum never matters'], 'Momentum can come from excitement rather than value.'),
    q('A', 'scenario', 'Every share in the market rose about 10% this month, including yours. What does your ROC show?', 'A market move, not a company one', ['Unique company strength', 'A coming reversal', 'A data error'], 'Compare with the market before reading momentum.'),
    q('N', 'reasoning', 'Why can momentum reverse without warning?', 'It reflects past moves, not future news', ['Exchanges reset every momentum reading monthly', 'It is calculated incorrectly', 'Funds are banned from using it'], 'New news or sentiment can turn prices at any time.'),
    q('N', 'reasoning', 'Why compare a share’s ROC with the market’s?', 'To separate company and market moves', ['To make the ROC larger', 'To remove the lag from the look-back period', 'To find the dividend yield'], 'A share that only matches the market shows no special momentum.')
  ]
},
{
  title: 'Oscillators and the RSI', level: 'Applied', minutes: 6,
  objectives: ['Describe an oscillator.', 'Explain the idea behind the RSI.', 'Read a 0–100 scale.'],
  intro: 'Some indicators swing between fixed limits, such as 0 and 100. These oscillators compress recent price behaviour into a single reading. The best known is the Relative Strength Index, or RSI.',
  sections: [
    {h: 'Gains versus losses', blocks: [
      {p: 'The **RSI** compares the size of recent up moves with the size of recent down moves, usually over 14 periods. First it finds the average gain on up days and the average loss on down days. Their ratio, average gain ÷ average loss, is then turned into a number between 0 and 100. When gains have dominated, the RSI is high; when losses have dominated, it is low.'},
      {table: {head: ['Average gain', 'Average loss', 'Gain ÷ loss', 'RSI reading'], rows: [['$1.20', '$0.40', '3.0', 'High (75)'], ['$0.50', '$0.50', '1.0', 'Middle (50)'], ['$0.30', '$0.90', '0.33', 'Low (25)']]}}
    ]},
    {h: 'Reading the scale', blocks: [
      {p: 'An RSI near 50 means gains and losses have been about equal. Readings well above 50 show that up moves have outweighed down moves, and readings well below show the reverse. The RSI says nothing about why prices moved or whether the business changed. It also depends on the look-back period: a 5-period RSI jumps around far more than a 14-period one. In TradeQuest you can work out the gain-to-loss ratio by hand from a few candles.'},
      chk('Over 14 days the average gain was $0.90 and the average loss $0.30. What is the gain-to-loss ratio?', '3.0', ['0.3', '0.6', '1.2'], ['That divides loss by gain.', 'That is the difference, not the ratio.', 'That adds the two averages.'], 'Divide average gain by average loss: 0.90 ÷ 0.30 = 3.0.')
    ]}
  ],
  terms: [['Oscillator', 'An indicator that moves between set limits.'], ['RSI', 'An oscillator comparing recent gains with recent losses on a 0–100 scale.'], ['Average gain', 'The average size of up moves over the period.']],
  recap: ['Oscillators move within fixed limits.', 'The RSI compares average gains with average losses.', 'Near 50 means gains and losses are balanced.'],
  sources: [SRC.risk, SRC.stocks],
  quiz: [
    q('F', 'concept', 'What does the RSI compare?', 'Recent gains with recent losses', ['A firm’s profits with its debts', 'The number of buy orders with sell orders', 'One share’s price with another'], 'It weighs the size of up moves against down moves.'),
    q('F', 'concept', 'An RSI near 50 suggests what?', 'Gains and losses were about equal', ['The share is certain to rise', 'Half of the shares traded today were sold', 'The company earns 50% margins'], 'The middle of the scale means a balance of moves.'),
    c('A', 'Average gain $0.60, average loss $0.40. What is the gain-to-loss ratio?', 'ratio', [0.6, 0.4], 'num1', [0.7, 0.2, 1], ok => `Divide average gain by average loss: 0.60 ÷ 0.40 = ${ok}.`),
    c('A', 'Up moves over 5 days were $0.40, $0.60 and $0.20. What is the total gain?', 'sum', [0.4, 0.6, 0.2], 'usd2', [0.6, 0.4, 0.24], ok => `Add the up moves: $0.40 + $0.60 + $0.20 = ${ok}.`),
    q('A', 'scenario', 'A share’s RSI is 80 after strong results. What does the reading tell you?', 'Recent gains outweighed losses', ['The results were better than forecast', 'The share must fall next week', 'The company’s value has risen 80%'], 'The RSI describes price moves, not the business.'),
    q('A', 'scenario', 'A 5-period RSI swings far more than a 14-period one. Why?', 'Fewer periods react to each move', ['It uses future prices', 'It is calculated weekly', 'It ignores down days'], 'Short look-backs give each new move more weight, so readings jump.'),
    q('N', 'reasoning', 'Why can’t the RSI explain a move?', 'It measures size, not cause', ['It uses only volume', 'It is set each day by analysts', 'It hides recent prices'], 'Only news and the business can explain why prices moved.'),
    q('N', 'reasoning', 'Why do oscillators use fixed limits like 0–100?', 'To compare readings across shares', ['Exchanges require every indicator to use them', 'Prices can’t exceed 100', 'Fixed limits remove lag'], 'A common scale makes different shares comparable.')
  ]
},
{
  title: 'Overbought and Oversold', level: 'Applied', minutes: 6,
  objectives: ['Explain common overbought and oversold labels.', 'Treat thresholds as conventions.', 'Avoid fading strong trends blindly.'],
  intro: 'Traders often call an RSI above 70 “overbought” and below 30 “oversold.” These are common conventions, not facts or rules, and acting on them alone has well-known pitfalls.',
  sections: [
    {h: 'What the labels mean', blocks: [
      {p: '**Overbought** suggests prices have risen quickly and may be stretched; **oversold** suggests they have fallen quickly. The 70 and 30 levels are popular conventions that many charting tools use by default, but different traders pick different levels. The labels describe how fast prices moved, not whether the share is expensive or cheap compared with the business.'},
      {table: {head: ['RSI', 'Common label', 'What it actually shows'], rows: [['Above 70', 'Overbought', 'Gains have strongly outweighed losses'], ['30 to 70', 'Neutral', 'A mix of gains and losses'], ['Below 30', 'Oversold', 'Losses have strongly outweighed gains']]}}
    ]},
    {h: 'The pitfall', blocks: [
      {p: 'In a strong uptrend, the RSI can stay above 70 for weeks while prices keep rising. Selling every time it crosses 70 would mean missing the trend. In a collapse, it can stay below 30 as prices keep falling. That is why many traders treat these levels as a prompt to look closer rather than a signal to act. An oversold share can be oversold because its business is failing.'},
      chk('A share’s RSI has stayed above 70 for six weeks while it kept rising. What does this show?', 'Readings can stay high in strong trends', ['The indicator must be broken', 'The share fell every week since', 'Overbought shares can’t keep rising for long'], ['Long high readings are normal in strong rises.', 'It kept rising, by the question.', 'It rose for six weeks while “overbought”.'], 'Strong trends can keep an oscillator at extreme levels for a long time.')
    ]}
  ],
  terms: [['Overbought', 'A label for a fast rise, often an RSI above 70.'], ['Oversold', 'A label for a fast fall, often an RSI below 30.'], ['Convention', 'A common habit, not a rule or fact.']],
  recap: ['70 and 30 are conventions, not rules.', 'Extreme readings can last in strong trends.', 'Oversold can mean a failing business.'],
  sources: [SRC.risk, SRC.stocks],
  quiz: [
    q('F', 'concept', 'An RSI of 25 is often labelled what?', 'Oversold', ['Overbought', 'Neutral', 'Undervalued'], 'Below 30 is the common oversold convention.'),
    q('F', 'concept', 'What are the 70 and 30 RSI levels?', 'Common conventions', ['Rules set by regulators', 'Exact fair-value markers', 'Limits on daily price moves'], 'They are popular defaults in charting tools, not facts.'),
    c('A', 'An RSI rose from 45 to 72 over two weeks. How many points did it rise?', 'diff', [72, 45], 'num1', [117, 1.6, 30], ok => `Subtract the start reading from the end: 72 − 45 = ${ok} points.`),
    q('A', 'scenario', 'A share is “oversold” after cutting its profit outlook in half. What is wise?', 'Check whether the business is failing', ['Buy at once, since oversold always means cheap', 'Assume a bounce is guaranteed', 'Ignore the profit outlook entirely'], 'A low reading can reflect real bad news.'),
    q('A', 'scenario', 'A trader sells every time the RSI crosses 70 during a long rally. What happens?', 'They miss much of the rally', ['They catch the exact top', 'They avoid every loss', 'Their trades cost nothing'], 'High readings can persist as prices keep rising.'),
    c('A', 'You sold 4 times on “overbought” signals; the price rose afterwards 3 times. What share rose?', 'pctOf', [3, 4], 'pct1', [7.5, 33.3, 1.3], ok => `Divide the rises by the signals: 3 ÷ 4 = ${ok}.`),
    q('N', 'reasoning', 'Why don’t “overbought” and “expensive” mean the same thing?', 'One is about speed, the other value', ['Both measure company profits', 'Both are set by exchanges', 'Expensive shares can’t rise'], 'Fast rises can happen in cheap or dear shares.'),
    q('N', 'reasoning', 'Why treat extreme readings as prompts, not signals?', 'They can last in strong trends', ['They are always wrong', 'They are illegal to trade on', 'They predict news'], 'Looking closer avoids fading strong trends blindly.')
  ]
},
{
  title: 'MACD: Comparing Two Averages', level: 'Applied', minutes: 6,
  objectives: ['Explain the idea behind MACD.', 'Calculate a gap between two averages.', 'Recognize its lag.'],
  intro: 'MACD, short for moving average convergence divergence, tracks the gap between a faster and a slower moving average. When the gap widens, momentum is growing; when it narrows, momentum is fading.',
  sections: [
    {h: 'The gap between averages', blocks: [
      {p: 'A common version subtracts a 26-day exponential average from a 12-day exponential average. If the short average is above the long one, the **MACD line** is positive, meaning recent prices are above longer-run prices. A **signal line**, itself an average of the MACD line, is often drawn alongside it. Crossings of the two lines are watched by many traders, but they inherit all the lag of the averages beneath them.'},
      {table: {head: ['Day', '12-day average', '26-day average', 'MACD (gap)'], rows: [['1', '$50.40', '$49.90', '+$0.50'], ['2', '$50.80', '$50.00', '+$0.80'], ['3', '$50.70', '$50.10', '+$0.60']]}}
    ]},
    {h: 'What it shows', blocks: [
      {p: 'In the table, the gap rose from $0.50 to $0.80 and then fell to $0.60: momentum grew, then faded. That fading can come before a turn in price, or it can simply be a pause in a continuing trend. Because MACD is built from averages of averages, it is smooth but slow. Like other indicators, it describes what prices have done and cannot see the news that will move them next.'},
      chk('The 12-day average is $50.70 and the 26-day average $50.10. What is the MACD value?', '+$0.60', ['+$100.80', '−$0.60', '+$6.00'], ['That adds the averages instead of subtracting.', 'The short average is above the long one, so it is positive.', 'That is ten times too large.'], 'Subtract the long average from the short: 50.70 − 50.10 = $0.60.')
    ]}
  ],
  terms: [['MACD line', 'The short average minus the long average.'], ['Signal line', 'An average of the MACD line.'], ['Convergence', 'Two averages moving closer together.']],
  recap: ['MACD is the gap between two averages.', 'A widening gap shows growing momentum.', 'It is smooth but lags.'],
  sources: [SRC.risk, SRC.stocks],
  quiz: [
    q('F', 'concept', 'A positive MACD line means what?', 'The short average is above the long one', ['The company made more profit this year than last', 'Volume is above its usual level', 'The share has paid a dividend'], 'Positive means recent prices sit above longer-run prices.'),
    q('F', 'concept', 'What is MACD’s signal line?', 'An average of the MACD line', ['The share’s closing price', 'A line set by the exchange', 'The day’s highest price'], 'It is an average that smooths the MACD line itself.'),
    c('A', 'Short average $82.40, long average $83.10. What is the MACD value?', 'diff', [82.4, 83.1], 'usd2', [0.7, 165.5, -7], ok => `Subtract the long average from the short: 82.40 − 83.10 = ${ok}.`),
    q('A', 'scenario', 'The MACD gap shrinks for five days while prices still rise. What fits?', 'Momentum is fading', ['Momentum is growing fast', 'The share has fallen 5%', 'The averages have stopped'], 'A narrowing gap means the short average is slowing.'),
    c('A', 'The MACD gap went from $0.80 to $0.60. By what percent did it shrink?', 'pctChange', [0.8, 0.6], 'pct1', [-0.2, 33.3, -20], ok => `Change divided by the start: (0.60 − 0.80) ÷ 0.80 = ${ok}.`),
    q('A', 'scenario', 'A MACD crossover comes days after a sharp turn in price. Why so late?', 'It is built from averages', ['It is reported weekly', 'Brokers delay it', 'It uses volume only'], 'Averages of averages add extra lag to every signal.'),
    q('N', 'reasoning', 'Why can fading MACD momentum mislead?', 'Trends often pause, then continue', ['MACD can’t fade', 'Fading always means a crash is coming', 'Momentum is never measured'], 'A pause in a trend looks like fading momentum too.'),
    q('N', 'reasoning', 'Why is MACD smooth but slow?', 'It averages averages', ['It uses one price', 'It ignores closes', 'It is drawn by hand'], 'Layers of averaging remove noise and add delay.')
  ]
},
{
  title: 'Bands Around an Average', level: 'Applied', minutes: 6,
  objectives: ['Describe price bands and envelopes.', 'Calculate a simple envelope.', 'Link band width to volatility.'],
  intro: 'Some indicators draw lines above and below a moving average to show a typical range. When prices swing more, the bands widen; when prices calm down, they narrow.',
  sections: [
    {h: 'Envelopes and bands', blocks: [
      {p: 'The simplest version, an **envelope**, draws lines a fixed percentage above and below a moving average, for example 5%. A widely used variation, often called Bollinger Bands, sets the distance using how much prices have been swinging, so the bands widen in volatile periods and narrow in calm ones. Both show where prices have usually traded relative to their average.'},
      {table: {head: ['20-day average', 'Envelope', 'Upper line', 'Lower line'], rows: [['$40', '±5%', '$42', '$38'], ['$40', '±10%', '$44', '$36'], ['$100', '±5%', '$105', '$95']]}}
    ]},
    {h: 'Reading bands', blocks: [
      {p: 'A price touching the upper band has moved well above its recent average; touching the lower band, well below. Some traders treat touches as stretched moves likely to ease; others treat strong moves along a band as signs of a powerful trend. Both happen. Narrow bands show a calm period, which often ends with a larger move, though the direction is unknown. Bands describe volatility; they don’t predict which way prices will break. In TradeQuest you can draw a simple envelope yourself: calculate a 20-day average from the closes, then add and subtract 5% to see where prices have usually stayed.'},
      chk('A 20-day average is $60 with a ±5% envelope. Where is the upper line?', '$63', ['$65', '$60.05', '$57'], ['That adds $5, not 5%.', 'That adds 5 cents, not 5%.', 'That is the lower line.'], 'Add 5% to the average: $60 × 1.05 = $63.')
    ]}
  ],
  terms: [['Envelope', 'Lines a fixed percentage above and below an average.'], ['Volatility bands', 'Bands whose width depends on recent swings.'], ['Band squeeze', 'Narrow bands during a calm period.']],
  recap: ['Bands show a typical range around an average.', 'Wider bands mean bigger swings.', 'Bands don’t predict direction.'],
  sources: [SRC.risk, SRC.stocks],
  quiz: [
    q('F', 'concept', 'What do volatility bands do when prices swing more?', 'They widen', ['They narrow', 'They disappear', 'They stay fixed'], 'Band width tracks how much prices have been moving.'),
    q('F', 'concept', 'How is a simple envelope drawn?', 'A set percent above and below an average', ['Through each day’s high and low', 'Through the highest high and lowest low of the year', 'Wherever the trader prefers'], 'Envelopes use a fixed percentage distance.'),
    c('A', 'A 20-day average is $80 with a ±10% envelope. Where is the lower line?', 'product', [80, 0.9], 'usd2', [70, 88, 8], ok => `Take 10% off the average: $80 × 0.90 = ${ok}.`),
    c('A', 'Bands run from $95 to $105. How wide are they in dollars?', 'diff', [105, 95], 'usd2', [200, 1.11, 5], ok => `Subtract the lower band from the upper: $105 − $95 = ${ok}.`),
    q('A', 'scenario', 'Bands have narrowed to their tightest in a year. What is a fair reading?', 'A calm spell; a bigger move may follow', ['A rise is now certain, as squeezes always break upward', 'A fall is now certain', 'Trading has stopped'], 'Squeezes hint at a move but not its direction.'),
    q('A', 'scenario', 'A share hugs its upper band for weeks in a strong rally. What fits?', 'A powerful trend, not a sell rule', ['A guaranteed reversal', 'A broken indicator', 'Falling volatility'], 'Strong trends can ride a band for a long time.'),
    q('N', 'reasoning', 'Why can’t bands tell you which way prices will break?', 'They measure swings, not direction', ['They use only volume', 'They ignore prices', 'They are fixed by law'], 'Band width reflects volatility only, not direction.'),
    q('N', 'reasoning', 'Why do some traders sell upper-band touches and others buy them?', 'Both reversals and trends happen', ['Only one view is legal', 'Bands give opposite readings', 'Bands are calculated differently'], 'Different markets reward different readings.')
  ]
},
{
  title: 'Volume-Based Indicators', level: 'Applied', minutes: 5,
  objectives: ['Explain on-balance volume.', 'Calculate a running volume total.', 'Compare volume trends with price trends.'],
  intro: 'Volume indicators try to show whether buying or selling pressure has been building. The best known, on-balance volume, keeps a running total of volume on up days minus volume on down days.',
  sections: [
    {h: 'On-balance volume', blocks: [
      {p: '**On-balance volume** (OBV) starts at zero and, each day, adds that day’s volume if the price closed higher, or subtracts it if the price closed lower. The actual number means little; its direction matters. A rising OBV shows that more volume has come on up days than down days. Some traders watch whether OBV rises along with prices or starts to lag behind them.'},
      {table: {head: ['Day', 'Close', 'Volume', 'Running OBV'], rows: [['1', 'Up', '500,000', '+500,000'], ['2', 'Up', '300,000', '+800,000'], ['3', 'Down', '200,000', '+600,000'], ['4', 'Up', '400,000', '+1,000,000']]}}
    ]},
    {h: 'Limits', blocks: [
      {p: 'OBV counts a day’s full volume as buying or selling based only on the close, which is a rough simplification: every share bought was also sold. One huge-volume day, such as an index change, can dominate the total. Use OBV as another way to see the volume patterns you met in earlier units, alongside the plain volume bars, not as a hidden measure of “smart money.” In TradeQuest, add or subtract each day’s volume bar from a running total to build your own OBV for a few weeks.'},
      chk('OBV is 800,000. The next day closes lower on 250,000 shares. What is the new OBV?', '550,000', ['1,050,000', '250,000', '800,000'], ['That adds volume on a down day.', 'That is only the day’s volume.', 'OBV changes every day with a different close.'], 'Down days subtract volume: 800,000 − 250,000 = 550,000.')
    ]}
  ],
  terms: [['On-balance volume', 'A running total adding up-day volume and subtracting down-day volume.'], ['Running total', 'A sum updated each period.'], ['Volume trend', 'The direction of a volume measure over time.']],
  recap: ['OBV adds volume on up days and subtracts it on down days.', 'Its direction matters, not its level.', 'It is a rough simplification.'],
  sources: [SRC.stocks, SRC.risk],
  quiz: [
    q('F', 'concept', 'What happens to OBV on a day the price closes lower?', 'That day’s volume is subtracted', ['That day’s volume is added', 'OBV resets to zero', 'OBV is not updated on any down day'], 'Down closes subtract volume from the running total.'),
    q('F', 'concept', 'For OBV, which matters most?', 'Its direction over time', ['Its exact number', 'Its colour on the chart', 'Its value on day one'], 'The level is arbitrary; the trend is what traders read.'),
    c('A', 'Up days had 500,000, 300,000 and 400,000 shares; one down day had 200,000. What is OBV?', 'sum', [500000, 300000, 400000, -200000], 'int', [1400000, 1200000, 200000], ok => `Add up-day volume and subtract down-day volume: 1,200,000 − 200,000 = ${ok}.`),
    q('A', 'scenario', 'Prices reach a new high but OBV is well below its earlier peak. What might traders note?', 'Volume is not keeping up', ['Volume is surging', 'OBV has been broken', 'Prices must double'], 'A lagging OBV can hint at weaker participation.'),
    q('A', 'scenario', 'One index-change day with huge volume dominates a share’s OBV. What is wise?', 'Treat the OBV move with caution', ['Treat it as a strong signal', 'Assume heavy buying by company insiders that day', 'Ignore all volume data'], 'Single events can swamp a running total.'),
    c('A', 'OBV rose from 1,000,000 to 1,300,000. By what percent?', 'pctChange', [1000000, 1300000], 'pct1', [3, 23.1, 130], ok => `Change divided by the start: (1,300,000 − 1,000,000) ÷ 1,000,000 = ${ok}.`),
    q('N', 'reasoning', 'Why is OBV a rough simplification?', 'It labels all volume by the close', ['It ignores closing prices', 'It counts only the sellers in each trade', 'It uses future volume'], 'Every share traded had a buyer and a seller.'),
    q('N', 'reasoning', 'Why is “smart money” a risky reading of OBV?', 'OBV can’t see who traded', ['OBV names every trader', 'Smart money is illegal', 'OBV is set by funds'], 'Volume totals hide who was buying or selling.')
  ]
},
{
  title: 'Divergence', level: 'Applied', minutes: 6,
  objectives: ['Define divergence between price and an indicator.', 'Spot bearish and bullish divergence.', 'Weigh how often it fails.'],
  intro: 'Divergence happens when price and an indicator disagree, for example when price makes a new high but momentum does not. Traders watch for it as an early hint that a move is tiring.',
  sections: [
    {h: 'When price and indicator disagree', blocks: [
      {p: 'In a **bearish divergence**, price makes a higher high but an indicator such as the RSI makes a lower high: the latest rise came with less momentum. In a **bullish divergence**, price makes a lower low but the indicator makes a higher low: the latest fall came with less force. Divergence suggests the move is slowing, not that it will reverse.'},
      {table: {head: ['', 'First peak', 'Second peak', 'Reading'], rows: [['Price', '$48', '$51', 'Higher high'], ['RSI', '76', '68', 'Lower high'], ['Together', '', '', 'Bearish divergence']]}}
    ]},
    {h: 'Divergence often fails', blocks: [
      {p: 'Strong trends can show divergence several times before they end, or never end at all for a long while. Divergence is also easy to spot looking back and hard to trust in real time, because you don’t know if the next peak will fix it. Treat divergence as one reason to review your plan, not as a reason to bet against a trend. Count how often a divergence you noticed was followed by nothing.'},
      chk('Price made lows of $30 then $28, while the RSI made lows of 22 then 29. What is this?', 'Bullish divergence', ['Bearish divergence', 'No divergence', 'A gap down'], ['Bearish divergence happens at highs, not lows.', 'Price fell lower while the RSI rose, so they disagree.', 'No gap is described.'], 'A lower price low with a higher indicator low is bullish divergence.')
    ]}
  ],
  terms: [['Divergence', 'Price and an indicator moving in different directions.'], ['Bearish divergence', 'Higher price high with a lower indicator high.'], ['Bullish divergence', 'Lower price low with a higher indicator low.']],
  recap: ['Divergence means price and indicator disagree.', 'It hints a move is slowing, not reversing.', 'It often fails in strong trends.'],
  sources: [SRC.risk, SRC.stocks],
  quiz: [
    q('F', 'concept', 'Which describes bearish divergence?', 'Higher price high, lower indicator high', ['Lower price low, higher indicator low', 'Price and indicator making higher highs together', 'A gap up on heavy volume'], 'The latest rise came with less momentum.'),
    q('F', 'concept', 'What does divergence suggest?', 'A move may be slowing', ['A reversal is certain', 'A data error occurred', 'Volume has doubled'], 'It hints that a move is losing force, nothing more.'),
    c('A', 'RSI peaks were 76 and then 68. How many points lower is the second?', 'diff', [76, 68], 'num1', [144, 1.1, 10], ok => `Subtract the second peak from the first: 76 − 68 = ${ok} points.`),
    q('A', 'scenario', 'You spot bearish divergence and short-sell, but the rally runs 20% more. What lesson fits?', 'Divergence can persist in strong trends', ['Divergence always works quickly', 'The RSI was calculated wrongly', 'Rallies must end once any divergence appears'], 'Strong trends can show divergence repeatedly and keep going.'),
    c('A', 'You logged 12 divergences and 5 were followed by a reversal. What share is that?', 'pctOf', [5, 12], 'pct1', [7, 58.3, 2.4], ok => `Divide reversals by divergences: 5 ÷ 12 = ${ok}.`),
    q('A', 'scenario', 'Looking back, divergence appears before every top you check. What should you suspect?', 'Hindsight is hiding the misses', ['Divergence predicts every top', 'The chart is fictional', 'Tops are easy to time'], 'Checking only tops ignores divergences that led nowhere.'),
    q('N', 'reasoning', 'Why is divergence hard to trust in real time?', 'The next peak may erase it', ['It is only shown later', 'It is calculated weekly', 'It needs future prices'], 'You can’t know if price and indicator will realign.'),
    q('N', 'reasoning', 'Why use divergence to review a plan, not to bet against a trend?', 'It often fails as a signal', ['It always reverses trends', 'Betting is illegal', 'Plans ignore indicators'], 'Treating it as a prompt avoids costly early bets.')
  ]
},
{
  title: 'Too Many Indicators', level: 'Applied', minutes: 5,
  objectives: ['Explain indicator redundancy.', 'Choose a small, varied set.', 'Avoid analysis paralysis.'],
  intro: 'It is tempting to add indicator after indicator until a chart is covered in lines. More indicators rarely mean better decisions, because most of them are built from the same few numbers.',
  sections: [
    {h: 'Redundancy', blocks: [
      {p: 'RSI, rate of change and MACD all come from closing prices, so they tend to rise and fall together. Seeing three of them agree feels like strong evidence, but it is really the same evidence counted three times. This is called **redundancy**. A small set that measures different things, such as one trend tool, one momentum tool and volume, gives a clearer picture than many tools of the same kind.'},
      {table: {head: ['Set', 'Indicators', 'Problem'], rows: [['Redundant', 'RSI, ROC, MACD', 'All from closes; all agree'], ['Varied', 'Moving average, RSI, volume', 'Different inputs and views']]}}
    ]},
    {h: 'Analysis paralysis', blocks: [
      {p: 'With many indicators, some will almost always disagree, which can freeze decisions or tempt you to pick whichever supports what you already wanted. That is confirmation bias in another form. A simple, written plan that says which few tools you use and what each one is for keeps decisions consistent. Remember too that for long-term investors, the business usually matters far more than any indicator.'},
      chk('RSI, rate of change and MACD all show strong momentum. How much independent evidence is that?', 'Less than it seems; they share inputs', ['Three fully separate confirmations', 'None, as indicators can’t agree', 'More than a full business review provides'], ['All three are built from closing prices.', 'They can and often do agree.', 'Business facts add information indicators lack.'], 'Indicators built from the same data repeat the same evidence.')
    ]}
  ],
  terms: [['Redundancy', 'Several tools repeating the same information.'], ['Analysis paralysis', 'Being unable to decide because of too many inputs.'], ['Varied set', 'A few tools measuring different things.']],
  recap: ['Many indicators share the same inputs.', 'Agreement between similar tools is weak evidence.', 'Use a small, varied set with a clear purpose.'],
  sources: [SRC.risk, SRC.smartBeta],
  quiz: [
    q('F', 'concept', 'What is indicator redundancy?', 'Tools repeating the same information', ['Indicators that use different data', 'An indicator that never changes its reading', 'Turning indicators off at night'], 'Tools built from the same inputs echo each other.'),
    q('F', 'concept', 'Which set is the least redundant?', 'A moving average, RSI and volume', ['RSI, ROC and MACD', 'Three moving averages', 'Two RSIs with different lengths'], 'It mixes trend, momentum and volume, so each adds something.'),
    c('A', 'You use 6 indicators and 5 come from closing prices. What share is that?', 'pctOf', [5, 6], 'pct1', [1.2, 30, 16.7], ok => `Divide close-based tools by the total: 5 ÷ 6 = ${ok}.`),
    q('A', 'scenario', 'With 10 indicators, you always find one that supports your idea. What is happening?', 'Confirmation bias', ['Strong evidence', 'A broken chart', 'Perfect analysis'], 'Many tools make it easy to pick a supporter.'),
    q('A', 'scenario', 'You can’t decide because indicators disagree. What helps most?', 'A short written plan for a few tools', ['Adding five more indicators', 'Following the latest signal', 'Waiting until every indicator agrees at once'], 'Clear rules for a few tools restore consistency.'),
    c('A', 'You cut your indicators from 9 to 3. By what percent did you reduce them?', 'pctChange', [9, 3], 'pct1', [-6, 200, -33.3], ok => `Change divided by the start: (3 − 9) ÷ 9 = ${ok}.`),
    q('N', 'reasoning', 'Why can three agreeing momentum tools mislead?', 'They count the same evidence', ['Momentum is always wrong', 'Agreement is impossible', 'They use future data'], 'Shared inputs make agreement expected, not informative.'),
    q('N', 'reasoning', 'Why does the business matter more for long-term investors?', 'Value comes from profits over years', ['Indicators are banned', 'Businesses never change', 'Charts are always wrong'], 'Long horizons depend on what the company earns.')
  ]
},
{
  title: 'Practising Indicators by Hand', level: 'Applied', minutes: 6,
  objectives: ['Calculate simple indicators from a fictional chart.', 'Record readings before outcomes.', 'Judge indicators by an honest count.'],
  intro: 'TradeQuest has no built-in oscillators, which is a good thing for learning: working out a few readings by hand shows you exactly what each indicator does and does not capture.',
  sections: [
    {h: 'A practice routine', blocks: [
      {p: 'Open a fictional company’s chart on the 1M range and read the closes by pointing at each candle. Work out a 10-day rate of change. List the up moves and down moves for the last 10 days and find the average gain and average loss, then their ratio. Note whether the latest close sits above or below a 5-day average you calculate. Write the readings in your journal before you look again.'},
      {table: {head: ['Reading', 'Example'], rows: [['10-day ROC', '+6.0%'], ['Average gain ÷ average loss', '1.8'], ['Close vs 5-day average', '+1.5%'], ['Note', 'Momentum positive; no news nearby']]}}
    ]},
    {h: 'An honest count', blocks: [
      {p: 'After a week, record what happened. Over many notes, count how often high momentum continued and how often it faded. You will probably find the results mixed, which is exactly the lesson: indicators describe the past, and their link to the future is weak and changeable. TradeQuest’s prices are simulated, so your count builds judgment, not proof about real markets. Keep the routine short so you actually repeat it, and review your counts every few weeks to see what you have learned.'},
      chk('Over 10 days, up days gained $4.50 in total and down days lost $2.50. What is the gain-to-loss ratio?', '1.8', ['0.6', '2.0', '7.0'], ['That divides losses by gains.', 'That subtracts losses from gains.', 'That adds the two totals.'], 'Divide total gains by total losses: 4.50 ÷ 2.50 = 1.8.')
    ]}
  ],
  terms: [['Hand calculation', 'Working out an indicator yourself from prices.'], ['Reading', 'The value of an indicator at a moment.'], ['Honest count', 'Recording every outcome, not just memorable ones.']],
  recap: ['Calculate a few readings by hand.', 'Record readings before outcomes.', 'Count every result honestly.'],
  sources: [SRC.stocks, SRC.risk],
  quiz: [
    q('F', 'concept', 'Why practise indicators by hand in TradeQuest?', 'To see what each one captures', ['Because hand results are more accurate', 'Because it unlocks Premium features', 'Because indicators are banned in apps'], 'Working them out reveals their inputs and limits.'),
    q('F', 'concept', 'When should you write down an indicator reading?', 'Before seeing what happens next', ['After the outcome is known', 'Only once it has proved to be right', 'Never; memory is enough'], 'Recording first stops hindsight from changing your notes.'),
    c('A', 'A fictional share closed at $25.00 ten days ago and $26.50 today. What is the 10-day ROC?', 'pctChange', [25, 26.5], 'pct1', [1.5, 5.7, 106], ok => `Change divided by the old close: (26.50 − 25.00) ÷ 25.00 = ${ok}.`),
    c('A', 'Your 5-day average is $26.00 and the close is $26.39. How far above in percent?', 'pctChange', [26, 26.39], 'pct1', [0.4, 39, 98.5], ok => `Change divided by the average: (26.39 − 26.00) ÷ 26.00 = ${ok}.`),
    q('A', 'scenario', 'Your notes show high momentum continued about half the time. What fits?', 'Momentum was a weak guide here', ['Momentum is a perfect signal', 'Your notes must contain a calculation error', 'Stop taking notes at once'], 'A coin-flip record shows little predictive power.'),
    c('A', 'You logged 30 readings and 16 matched the next week’s move. What share matched?', 'pctOf', [16, 30], 'pct1', [4.8, 46.7, 1.9], ok => `Divide matches by readings: 16 ÷ 30 = ${ok}.`),
    q('N', 'reasoning', 'Why doesn’t your practice count prove anything about real markets?', 'The prices are simulated', ['Practice data is always wrong', 'Real markets have no momentum', 'Hand maths is unreliable'], 'Simulated prices build skill, not real-world evidence.'),
    q('N', 'reasoning', 'Why keep the practice routine short?', 'So you actually repeat it', ['Long routines are banned', 'Short routines are more accurate', 'It earns extra XP'], 'A habit only helps if you keep doing it.')
  ]
}
];

const exam = [
  x(1, 'F', 'concept', 'Which data are technical indicators built from?', 'Past prices or volume', ['Future results', 'Analyst targets', 'Managers’ forecasts'], 'Indicators are formulas applied to past market data.'),
  x(1, 'N', 'reasoning', 'Why can an indicator never see coming news?', 'It only uses past data', ['It is updated yearly', 'Exchanges hide news from it', 'It only uses volume'], 'Future news is not in past prices or volume.'),
  xc(2, 'A', 'A share went from $60 to $54 over 20 days. What is the 20-day ROC?', 'pctChange', [60, 54], 'pct1', [-6, 11.1, 90], ok => `Change divided by the old close: (54 − 60) ÷ 60 = ${ok}.`),
  x(2, 'A', 'scenario', 'All shares rose about 8% this month, including yours. What does your ROC mainly show?', 'A market-wide move', ['Unique company strength', 'A coming crash', 'A data error'], 'Compare with the market before reading momentum.'),
  xc(3, 'A', 'Average gain $0.75, average loss $0.25. What is the gain-to-loss ratio?', 'ratio', [0.75, 0.25], 'num1', [0.3, 0.5, 1], ok => `Divide average gain by average loss: 0.75 ÷ 0.25 = ${ok}.`),
  x(3, 'F', 'concept', 'A high RSI reading shows what?', 'Recent gains outweighed losses', ['The firm’s profits rose', 'The share is cheap', 'Volume doubled'], 'The RSI compares the size of up and down moves.'),
  x(4, 'F', 'concept', 'An RSI above 70 is commonly labelled what?', 'Overbought', ['Oversold', 'Neutral', 'Undervalued'], 'Above 70 is a common overbought convention.'),
  x(4, 'N', 'reasoning', 'Why can selling at every “overbought” reading be costly?', 'High readings can last in rallies', ['Readings above 70 are illegal', 'Rallies must end once the RSI reaches 70', 'The RSI never reaches 70'], 'Strong trends keep oscillators high for long periods.'),
  xc(5, 'A', 'Short average $41.30, long average $40.80. What is the MACD value?', 'diff', [41.3, 40.8], 'usd2', [82.1, -0.5, 5], ok => `Subtract the long average from the short: 41.30 − 40.80 = ${ok}.`),
  x(5, 'A', 'scenario', 'The MACD gap narrows while prices still rise. What fits?', 'Momentum is fading', ['Momentum is surging', 'Prices are falling', 'MACD is broken'], 'A narrowing gap means the short average is slowing.'),
  xc(6, 'A', 'A 20-day average is $50 with a ±8% envelope. Where is the upper line?', 'product', [50, 1.08], 'usd2', [58, 50.08, 46], ok => `Add 8% to the average: $50 × 1.08 = ${ok}.`),
  x(6, 'N', 'reasoning', 'Why can’t bands predict the direction of a breakout?', 'They measure swings only', ['They track volume, not price', 'They use future prices', 'They are fixed by law'], 'Band width reflects volatility, not direction.'),
  xc(7, 'A', 'OBV is 1,200,000. The next day closes higher on 300,000 shares. What is the new OBV?', 'sum', [1200000, 300000], 'int', [900000, 300000, 1200000], ok => `Up days add volume: 1,200,000 + 300,000 = ${ok}.`),
  x(7, 'N', 'reasoning', 'Why is OBV only a rough guide?', 'It labels all volume by the close', ['It ignores volume', 'It counts only buyers', 'It uses tomorrow’s close to label today'], 'Every trade had both a buyer and a seller.'),
  x(8, 'F', 'concept', 'Which describes bullish divergence?', 'Lower price low, higher indicator low', ['Higher price high, lower indicator high', 'Both rising together', 'A gap up'], 'Price fell lower, but the latest fall came with less force.'),
  x(8, 'A', 'scenario', 'You see divergence before every top you check in hindsight. What is likely?', 'You are ignoring the misses', ['Divergence is perfect', 'Tops are easy to time', 'The chart is fake'], 'Hindsight hides divergences that led nowhere.'),
  x(9, 'F', 'concept', 'Which indicators are most redundant together?', 'RSI, ROC and MACD', ['Moving average, RSI and volume', 'Price and volume bars', 'Volume and news'], 'All three are built from closing prices.'),
  x(9, 'A', 'scenario', 'Ten indicators let you always find one that agrees with you. What is this?', 'Confirmation bias', ['Strong evidence', 'Diversification', 'A broken chart'], 'Many tools make it easy to pick a supporter.'),
  xc(10, 'A', 'You logged 40 readings and 21 matched the next week’s move. What share matched?', 'pctOf', [21, 40], 'pct1', [19, 1.9, 47.5], ok => `Divide matches by readings: 21 ÷ 40 = ${ok}.`),
  x(10, 'N', 'reasoning', 'Why write readings down before outcomes?', 'To keep the count honest', ['To make them come true', 'To change prices', 'It is required by brokers'], 'Advance notes stop hindsight from rewriting them.')
];

module.exports = {unit: 48, tier: 'compact', status: 'complete', title: 'Technical Indicators', lessons, exam, sources: SRC};
