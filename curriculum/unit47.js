/* Unit 47: Support and Resistance (compact tier, plain-language standard). Technical-analysis block (46–50).
   Facts checked 2026-12-11 against sources already verified for earlier units:
   - Limit and stop orders, and the risk that stops fill beyond their price in fast markets or gaps (Investor.gov,
     Types of Orders; FINRA, Order Up).
   - Prices rise and fall and returns are not guaranteed (Investor.gov, Stocks FAQs; Risk and return).
   Source gap: no primary source in the library covers support and resistance. The ideas are taught as common
   descriptions traders use, with the explicit caveat that levels are subjective and often fail; no success rates
   are quoted. All companies and numbers are fictional. */
const {pick} = require('./sources');
const {q, x, c, xc, chk} = require('./compact');
const SRC = pick('orders', 'finraOrders', 'stocks', 'risk');

const lessons = [
{
  title: 'Floors and Ceilings', level: 'Foundational', minutes: 5,
  objectives: ['Define support and resistance.', 'Spot them on a simple price history.', 'Explain them in plain words.'],
  intro: 'Traders often notice that a price seems to stop falling near one level and stop rising near another. They call these levels support and resistance, a floor and a ceiling drawn from past trading.',
  sections: [
    {h: 'Two kinds of level', blocks: [
      {p: '**Support** is a price area where falls have tended to pause or turn up, because buyers stepped in there before. **Resistance** is a price area where rises have tended to pause or turn down, because sellers appeared there before. Both are drawn from history: they describe where the price reacted in the past, not where it must react in the future.'},
      {table: {head: ['Week', 'Low', 'High'], rows: [['1', '$40.10', '$45.80'], ['2', '$40.30', '$46.00'], ['3', '$39.90', '$45.90'], ['4', '$40.20', '$46.10']]}},
      {p: 'In this table, the price kept turning near $40 and near $46. A trader might call about $40 support and about $46 resistance.'}
    ]},
    {h: 'Areas, not exact lines', blocks: [
      {p: 'Prices rarely turn at exactly the same cent twice, so levels are better thought of as zones, such as $39.90 to $40.30, rather than single lines. Different people will draw slightly different zones from the same chart. That is normal: support and resistance are ways of describing a chart, not facts printed by the exchange. Treating them as rough areas keeps expectations realistic.'},
      chk('A share fell to about $40 four times and bounced each time. What might traders call $40?', 'A support area', ['A resistance area above the price', 'The share’s official fair value', 'A price limit set by the exchange'], ['Resistance sits above, where rises stall.', 'Past bounces don’t set fair value.', 'Exchanges don’t set floors for shares.'], 'Repeated bounces near one price describe support.')
    ]}
  ],
  terms: [['Support', 'A price area where falls have tended to pause.'], ['Resistance', 'A price area where rises have tended to pause.'], ['Zone', 'A range of prices rather than one exact level.']],
  recap: ['Support is a past floor; resistance a past ceiling.', 'Levels are zones, not exact lines.', 'They describe history, not certainties.'],
  sources: [SRC.stocks, SRC.risk],
  quiz: [
    q('F', 'concept', 'Which description fits support?', 'An area where falls have tended to pause', ['A price the exchange promises to defend', 'An area where rises have tended to stall', 'The highest price of the past year only'], 'Support is a past floor where buyers stepped in.'),
    q('F', 'concept', 'Which description fits resistance?', 'An area where rises have tended to pause', ['A price below which the share can’t fall', 'A company’s official target price', 'The average price over a full year'], 'Resistance is a past ceiling where sellers appeared.'),
    c('A', 'Support is near $40 and resistance near $46. How wide is the range between them?', 'diff', [46, 40], 'usd2', [86, 1.15, 4], ok => `Subtract support from resistance: $46 − $40 = ${ok}.`),
    q('A', 'scenario', 'Two traders draw support at $39.90 and $40.20 on the same chart. What is true?', 'Both are reasonable; levels are zones', ['One of them must be breaking a rule', 'The exchange will decide which is right', 'Neither is allowed to draw levels'], 'Levels are rough areas, so small differences are normal.'),
    c('A', 'A share bounced from lows of $40.10, $40.30, $39.90 and $40.20. What is the average low?', 'weighted', [[[1, 40.1], [1, 40.3], [1, 39.9], [1, 40.2]]], 'usd2', [160.5, 40.3, 39.9], ok => `Add the lows and divide by four: $160.50 ÷ 4 = ${ok}.`),
    q('A', 'scenario', 'A share turned down near $46 three times. What might traders call that area?', 'Resistance', ['Support', 'A gap', 'A doji'], 'Repeated stalls near one price describe resistance.'),
    q('N', 'reasoning', 'Why describe levels as zones rather than lines?', 'Prices rarely turn at the exact same cent', ['Exchanges require levels to be zones', 'Lines are harder for charting apps to draw on screen', 'Zones always predict the next turn'], 'Rough areas match how prices actually behave.'),
    q('N', 'reasoning', 'Why are support and resistance not certainties?', 'They describe past reactions only', ['They are set by regulators each week', 'They are printed in company reports', 'Prices can never pass them'], 'History doesn’t bind future trading, which brings new orders and news.')
  ]
},
{
  title: 'Why Levels Can Matter', level: 'Foundational', minutes: 5,
  objectives: ['Explain why traders watch past levels.', 'Link levels to memory and orders.', 'Describe the self-fulfilling idea.'],
  intro: 'Why would a price care where it turned last month? It doesn’t, but people do. Memory, regret and waiting orders can make some levels matter for a while.',
  sections: [
    {h: 'Memory and regret', blocks: [
      {p: 'Investors remember prices. Someone who bought at $46 and watched the price fall may be keen to sell once it climbs back to $46, just to break even. That adds selling near $46, which can make resistance there. Someone who missed buying at $40 may place an order to buy if it returns, adding buying near $40, which can make support.'},
      {table: {head: ['Person', 'Memory', 'Likely action near the level'], rows: [['Bought at $46, now losing', 'Wants to break even', 'Sells near $46'], ['Missed buying at $40', 'Regrets missing it', 'Buys near $40'], ['Many traders watching', 'Same chart', 'Place orders near levels']]}}
    ]},
    {h: 'Self-fulfilling, for a while', blocks: [
      {p: 'Because many traders look at the same charts, orders can cluster near obvious levels. That clustering can make a level work, at least for a time: a **self-fulfilling** effect. But it can also make the level fragile. When the price finally pushes through a crowded level, many orders trigger at once and the move can speed up. Levels matter because of people, so they can change as people change their minds.'},
      chk('Many owners bought at $46 and are now losing. What might happen as the price climbs back to $46?', 'Extra selling from those wanting to break even', ['Extra buying from owners who regret selling', 'No change, since memories don’t affect orders', 'A trading halt until owners are repaid'], ['Owners who are losing tend to sell, not buy, near cost.', 'Investors’ memories do influence orders.', 'Halts don’t depend on owners’ costs.'], 'Owners keen to break even can add selling near their cost.')
    ]}
  ],
  terms: [['Break-even selling', 'Selling once the price returns to what you paid.'], ['Order clustering', 'Many orders sitting near the same price.'], ['Self-fulfilling', 'Working partly because many people expect it to.']],
  recap: ['Memory and regret can create levels.', 'Orders can cluster near obvious prices.', 'Crowded levels can work, then break sharply.'],
  sources: [SRC.orders, SRC.risk],
  quiz: [
    q('F', 'concept', 'Why can a past high act as resistance?', 'Earlier buyers may sell to break even there', ['Companies cap their prices at past highs', 'Exchanges forbid trades above old highs', 'Past highs are always the fair value'], 'People who bought high may sell when the price returns.'),
    q('F', 'concept', 'What does self-fulfilling mean here?', 'A level works partly because many expect it to', ['A level is guaranteed by the exchange', 'A level is set by the company’s board', 'A level never changes over time'], 'Shared expectations can bring orders to the same price.'),
    q('A', 'scenario', 'Many traders place buy orders just above $40. What might that do?', 'Strengthen support near $40', ['Weaken support near $40', 'Create resistance at $40', 'Stop all trading near $40 until the orders are filled'], 'Clustered buy orders add demand near the level.'),
    c('A', '1,200 owners bought near $46 with 100 shares each. How many shares might be offered near $46?', 'product', [1200, 100], 'int', [1300, 12, 46000], ok => `Multiply owners by shares each: 1,200 × 100 = ${ok} shares.`),
    q('A', 'scenario', 'The price pushes through a level where many stop orders sit. What can happen?', 'The move can speed up as stops trigger', ['The move must stop at the level', 'Stops are cancelled automatically', 'The price returns at once by rule'], 'Many orders triggering at once add to the move.'),
    c('A', 'A trader bought at $46 and the price is now $41. What gain is needed to break even?', 'pctChange', [41, 46], 'pct1', [5, 10.9, 112.2], ok => `Change divided by today’s price: (46 − 41) ÷ 41 = ${ok}.`),
    q('N', 'reasoning', 'Why can crowded levels be fragile?', 'Many orders can trigger at once when breached', ['Crowds always defend levels forever', 'Crowded levels are banned', 'Orders vanish near levels'], 'A break can cascade through clustered orders.'),
    q('N', 'reasoning', 'Why can levels change over time?', 'They depend on people’s memories and plans', ['Exchanges reset them monthly', 'They are fixed by law', 'Company profits set them each quarter, so they change'], 'As traders move on, old levels may stop mattering.')
  ]
},
{
  title: 'Finding Levels on a Chart', level: 'Applied', minutes: 6,
  objectives: ['Identify levels from repeated turns.', 'Judge a level’s strength.', 'Use more than one timeframe.'],
  intro: 'Spotting levels is a matter of looking for places where the price turned more than once. Some levels look strong, some weak. A few simple checks help you judge which is which.',
  sections: [
    {h: 'Looking for turns', blocks: [
      {p: 'Scan a chart for **swing highs**, peaks where the price turned down, and **swing lows**, troughs where it turned up. When several swing lows sit near one price, that area may be support; when several swing highs line up, it may be resistance. Levels on longer timeframes, such as weekly charts, are often watched by more people than levels on five-minute charts.'},
      {table: {head: ['Check', 'Stronger level', 'Weaker level'], rows: [['Number of touches', 'Several', 'One'], ['Timeframe', 'Weekly or daily', 'Minutes'], ['Recency', 'Recent', 'Years ago'], ['Volume at the turns', 'Heavy', 'Light']]}}
    ]},
    {h: 'A careful approach', blocks: [
      {p: 'Draw zones, not lines, and note how many times the price reacted. Check the same chart on a longer range to see if the level still stands out. Remember that every touch can also weaken a level, as waiting orders get used up. In TradeQuest you can switch ranges to see whether a level you spotted on the 1M range still matters on 6M or 1Y. Writing the zone in your journal helps you judge it honestly later.'},
      chk('A level was touched once, two years ago, on a five-minute chart. How strong does it look?', 'Weak, by every simple check', ['Strong, since it is very old', 'Strong, since short charts are best', 'Impossible to judge at all'], ['Age alone doesn’t make a level strong.', 'Short timeframes tend to carry less weight.', 'The checks give a clear answer here.'], 'One old touch on a short timeframe is a weak level.')
    ]}
  ],
  terms: [['Swing high', 'A peak where the price turned down.'], ['Swing low', 'A trough where the price turned up.'], ['Touch', 'A time the price reached and reacted at a level.']],
  recap: ['Levels come from repeated turns.', 'More touches, longer timeframes and volume add weight.', 'Check levels across ranges.'],
  sources: [SRC.stocks, SRC.risk],
  quiz: [
    q('F', 'concept', 'What is a swing low?', 'A trough where the price turned up', ['A peak where the price turned down', 'The lowest price ever recorded', 'A day with very low volume'], 'Swing lows are local bottoms where buyers turned the price up.'),
    q('F', 'concept', 'Which usually makes a level look stronger?', 'Several touches on a longer timeframe', ['One touch on a one-minute chart', 'A touch from many years ago', 'A touch on very light volume'], 'Repeated reactions on watched charts add weight.'),
    c('A', 'Swing highs were $72.10, $71.80 and $72.40. What is their average?', 'weighted', [[[1, 72.1], [1, 71.8], [1, 72.4]]], 'usd2', [216.3, 72.4, 71.8], ok => `Add the highs and divide by three: $216.30 ÷ 3 = ${ok}.`),
    q('A', 'scenario', 'A level stands out on the 1M range but disappears on the 1Y range. What is fair?', 'It is a short-term level only', ['It is the strongest level possible', 'The 1Y chart must be wrong', 'It will hold forever'], 'Levels that only show on short ranges carry less weight.'),
    q('A', 'scenario', 'A support area has been touched five times in a month. What might the latest touches suggest?', 'Waiting buy orders may be getting used up', ['The level is now guaranteed', 'The share must rise next', 'Support can’t be touched again'], 'Each test can absorb the buyers that held it.'),
    c('A', 'A zone runs from $39.80 to $40.40. How wide is it?', 'diff', [40.4, 39.8], 'usd2', [80.2, 0.06, 1.5], ok => `Subtract the bottom from the top: $40.40 − $39.80 = ${ok}.`),
    q('N', 'reasoning', 'Why do longer-timeframe levels often matter more?', 'More people watch daily and weekly charts', ['Short charts are banned', 'Long charts show the future more clearly than short ones', 'Exchanges only use weekly data'], 'Widely watched levels attract more orders.'),
    q('N', 'reasoning', 'Why write your level in a journal before the price returns?', 'To judge it honestly afterwards', ['To make the level hold', 'To change the price', 'Because brokers require it'], 'Recording first prevents hindsight from rewriting it.')
  ]
},
{
  title: 'Round Numbers and Past Extremes', level: 'Applied', minutes: 5,
  objectives: ['Explain why round numbers attract attention.', 'Use 52-week highs and lows as reference points.', 'Avoid over-trusting famous numbers.'],
  intro: 'Some levels come not from chart turns but from numbers people naturally notice: round prices like $50 or $100, and the highest and lowest prices of the past year.',
  sections: [
    {h: 'Round numbers', blocks: [
      {p: 'People like round numbers. Investors often set targets at $50 or $100 rather than $49.37, and many limit orders land on round prices. That can make round numbers act as rough support or resistance. Index levels such as a round thousand can also become talking points in the news, drawing extra attention.'},
      {table: {head: ['Reference point', 'Why people notice it'], rows: [['$50, $100', 'Easy to remember and set as targets'], ['52-week high', 'Headlines and screens highlight it'], ['52-week low', 'Signals stress, attracts bargain hunters'], ['All-time high', 'No past sellers above it']]}}
    ]},
    {h: 'Past extremes', blocks: [
      {p: 'A **52-week high** is the highest price in the past year; a **52-week low** is the lowest. Screens and news often highlight shares near these points, which can draw orders. Above an **all-time high**, there are no past buyers sitting on losses waiting to break even, which is why some traders say such shares face less overhead selling. None of these points guarantees a reaction; they simply attract attention.'},
      chk('A share approaches $100 for the first time in a year. Why might traders watch it closely?', 'Round numbers often attract orders', ['$100 is a legal price cap for shares', 'Companies must split at $100', 'Prices can’t rise past round numbers'], ['No law caps share prices at $100.', 'Splits are a company choice, not a rule.', 'Prices pass round numbers all the time.'], 'Many targets and limit orders sit on round prices.')
    ]}
  ],
  terms: [['Round number', 'A price like $50 or $100 that people notice.'], ['52-week high', 'The highest price in the past year.'], ['All-time high', 'The highest price ever recorded for a share.']],
  recap: ['Round numbers attract orders and attention.', '52-week highs and lows are watched reference points.', 'Attention is not a guarantee.'],
  sources: [SRC.stocks, SRC.orders],
  quiz: [
    q('F', 'concept', 'Why do round numbers often attract orders?', 'People set targets at easy-to-remember prices', ['Exchanges only accept round prices', 'Companies require round prices', 'Odd prices like $49.37 are illegal to trade'], 'Targets and limit orders tend to cluster on round prices.'),
    q('F', 'concept', 'What is a 52-week low?', 'The lowest price in the past year', ['The lowest price ever recorded', 'The average price over a year', 'The price exactly one year ago today'], 'It marks the bottom of the past year’s range.'),
    c('A', 'A share trades at $94 and its 52-week high is $100. How far below the high is it?', 'pctChange', [100, 94], 'pct1', [6, -94, 6.4], ok => `Change divided by the high: (94 − 100) ÷ 100 = ${ok}.`),
    q('A', 'scenario', 'A share breaks above its all-time high. Why do some traders expect less selling overhead?', 'No past buyers are waiting to break even', ['Selling is banned above old highs', 'All owners must hold for a year', 'Prices above highs can’t fall'], 'Nobody bought higher, so no break-even sellers wait above.'),
    c('A', 'A share sits at $61.50 and its 52-week low is $60. How far above the low is it?', 'pctChange', [60, 61.5], 'pct1', [1.5, 97.6, 2.4], ok => `Change divided by the low: (61.50 − 60) ÷ 60 = ${ok}.`),
    q('A', 'scenario', 'News headlines highlight a share hitting a 52-week low. What might follow?', 'More attention and orders, either way', ['A guaranteed bounce the next day', 'A guaranteed further fall', 'No change in trading'], 'Headlines draw traders but don’t fix the direction.'),
    q('N', 'reasoning', 'Why shouldn’t you trust round numbers too much?', 'Prices pass them all the time', ['Round numbers are always exact support', 'They are set by regulators', 'They change each day by rule'], 'Attention is not the same as a reliable floor or ceiling.'),
    q('N', 'reasoning', 'Why can a 52-week low attract buyers?', 'Some see bargains after big falls', ['Low prices are always good value', 'Lows are fixed by companies', 'Exchanges buy shares at lows to support their prices'], 'Bargain hunters may step in, though value isn’t guaranteed.')
  ]
},
{
  title: 'When Levels Break', level: 'Applied', minutes: 6,
  objectives: ['Describe a breakout and a breakdown.', 'Recognize a false break.', 'Use closes and volume to judge breaks.'],
  intro: 'Levels don’t hold forever. When the price moves clearly through resistance it is called a breakout; through support, a breakdown. Telling a real break from a brief poke is hard, and mistakes are common.',
  sections: [
    {h: 'Breakouts and breakdowns', blocks: [
      {p: 'A **breakout** happens when the price rises clearly above resistance, and a **breakdown** when it falls clearly below support. Traders watch them because a break suggests the balance of buyers and sellers has shifted. Many judge a break by where the period closed, not just where it briefly traded, and by whether volume was heavier than usual.'},
      {table: {head: ['Day', 'High', 'Close', 'Volume vs normal', 'Reading'], rows: [['A', '$46.40', '$45.70', '0.8×', 'Poked above, closed below'], ['B', '$47.20', '$47.00', '2.5×', 'Closed above on heavy volume']]}}
    ]},
    {h: 'False breaks', blocks: [
      {p: 'A **false break** happens when the price moves through a level and then quickly returns. False breaks are common: stop orders can trigger, a burst of buying fades and the price slides back. That is why many traders wait for a close beyond the level, or a second day of follow-through, and keep positions small. Even then, some breaks fail. No rule removes that risk, so plan your exit before you buy.'},
      chk('Resistance is $46. A share hits $46.40 but closes at $45.70 on light volume. How might traders read it?', 'A possible false break', ['A confirmed, powerful breakout', 'A breakdown below support', 'A guaranteed rise tomorrow'], ['It closed back below the level on light volume.', 'Support is below; this was at resistance.', 'No break guarantees what follows.'], 'A poke above that closes back below is a classic false break.')
    ]}
  ],
  terms: [['Breakout', 'A clear move above resistance.'], ['Breakdown', 'A clear move below support.'], ['False break', 'A move through a level that quickly reverses.']],
  recap: ['Breaks suggest the balance has shifted.', 'Closes and volume help judge breaks.', 'False breaks are common; size positions carefully.'],
  sources: [SRC.orders, SRC.risk],
  quiz: [
    q('F', 'concept', 'What is a breakdown?', 'A clear move below support', ['A clear move above resistance', 'A day with no trading at all', 'A rise in company profits'], 'Breakdowns cut clearly through the floor formed by support.'),
    q('F', 'concept', 'Which describes a false break?', 'A move through a level that quickly reverses', ['A break confirmed by heavy volume', 'A level that was never touched', 'A move that continues for months'], 'False breaks return to the old side of the level.'),
    c('A', 'Resistance is $46 and the share closes at $47.00. How far above is the close in percent?', 'pctChange', [46, 47], 'pct1', [1, 2.1, 97.9], ok => `Change divided by the level: (47 − 46) ÷ 46 = ${ok}.`),
    q('A', 'scenario', 'A share closes above resistance on 3× normal volume. How might traders view it?', 'A more convincing breakout', ['A clear false break', 'A breakdown below support', 'A guaranteed doubling'], 'A close beyond the level on heavy volume adds weight.'),
    q('A', 'scenario', 'You bought a breakout, and the next day it falls back below the old level. What fits a careful plan?', 'Follow your pre-set exit for a failed break', ['Buy much more to average down', 'Ignore it, since breaks never fail', 'Remove your exit to avoid a loss'], 'Planned exits limit damage when breaks fail.'),
    c('A', 'Of 20 breakouts you tracked, 8 failed. What share failed?', 'pctOf', [8, 20], 'pct1', [60, 2.5, 12], ok => `Divide failures by the total: 8 ÷ 20 = ${ok}.`),
    q('N', 'reasoning', 'Why do many traders wait for a close beyond a level?', 'Brief pokes often reverse', ['Closes are set by the company', 'Intraday prices aren’t real', 'Brokers only fill at the close'], 'A close shows where the period settled after any brief pokes.'),
    q('N', 'reasoning', 'Why keep breakout positions small?', 'Some breaks fail even with every check', ['Breakouts always succeed', 'Small positions earn more', 'Large positions are illegal when buying breakouts'], 'Size limits the damage from failed breaks.')
  ]
},
{
  title: 'Old Ceilings, New Floors', level: 'Applied', minutes: 5,
  objectives: ['Explain role reversal.', 'Link it to traders’ memory.', 'Treat it as a tendency, not a rule.'],
  intro: 'A common idea in chart reading is that a broken ceiling can later act as a floor, and a broken floor as a ceiling. Traders call this role reversal, and it explains why old levels can stay on their radar long after a break.',
  sections: [
    {h: 'How role reversal works', blocks: [
      {p: 'Suppose a share struggles at $46 for months, then breaks out to $50. If it later dips back toward $46, traders who missed the breakout may buy there, and those who sold at $46 may regret it and buy back. That can turn old resistance into new **support**. The reverse also happens: broken support can become resistance as trapped buyers sell to escape near their cost.'},
      {table: {head: ['Before', 'Event', 'Afterwards, often watched as'], rows: [['Resistance at $46', 'Breakout to $50', 'Support near $46'], ['Support at $40', 'Breakdown to $36', 'Resistance near $40']]}}
    ]},
    {h: 'A tendency, not a rule', blocks: [
      {p: 'Role reversal is a description of how traders often behave, not a law of markets. Sometimes the price slices straight back through the old level. The idea is most useful for planning: if you buy after a breakout, the old level gives a natural place to ask, “If it falls back well below here, was I wrong?” That question, decided in advance, matters more than any pattern.'},
      chk('Support at $40 broke and the price fell to $35. It now rises back toward $40. What do traders often watch for?', 'Selling near $40 as old support turns resistance', ['Certain buying at $40 as support returns', 'A trading halt once the price hits $40', 'No reaction, since levels reset after breaks'], ['Broken support often acts as a ceiling, not a floor.', 'Halts don’t depend on chart levels.', 'Many traders still remember the old level.'], 'Trapped buyers near $40 may sell to escape near their cost.')
    ]}
  ],
  terms: [['Role reversal', 'Old resistance acting as support, or old support as resistance.'], ['Trapped buyer', 'Someone who bought before a fall and is now losing.'], ['Retest', 'A return to a broken level.']],
  recap: ['Broken resistance can become support.', 'Broken support can become resistance.', 'Use it for planning, not prediction.'],
  sources: [SRC.risk, SRC.stocks],
  quiz: [
    q('F', 'concept', 'What does role reversal describe?', 'Broken levels switching roles', ['A company swapping its two chief executives', 'A share moving to a new exchange', 'Buyers and sellers swapping brokers'], 'Old ceilings can become floors, and floors ceilings.'),
    q('F', 'concept', 'What is a retest?', 'A return to a broken level', ['A second audit of company accounts', 'A repeat of yesterday’s exact prices', 'A new listing of the same shares'], 'Retests check whether the old level now acts in reverse.'),
    q('A', 'scenario', 'A share broke above $46 to $52 and now dips to $46.50. What might traders watch?', 'Buying near $46 as old resistance turns support', ['Certain collapse below $40', 'A ban on trading near $46', 'Automatic return to $52'], 'Old resistance is often watched as new support.'),
    c('A', 'A share broke out at $46, rose to $52 and fell back to $46.50. How much of the gain was lost?', 'diff', [52, 46.5], 'usd2', [98.5, 0.5, 6], ok => `Subtract the current price from the high: $52 − $46.50 = ${ok}.`),
    q('A', 'scenario', 'Your breakout buy falls well below the old level and stays there. What does your plan say?', 'You may have been wrong; follow your exit', ['Nothing, since levels never matter', 'Buy more to lower your cost', 'Wait for a guaranteed recovery'], 'Deciding the “wrong” point in advance guides the exit.'),
    c('A', 'You bought at $47 with an exit at $44.50. What is the planned loss per share?', 'diff', [47, 44.5], 'usd2', [91.5, 0.25, 4], ok => `Subtract the exit from the buy price: $47 − $44.50 = ${ok}.`),
    q('N', 'reasoning', 'Why can broken support become resistance?', 'Trapped buyers sell near their cost', ['Exchanges flip the levels', 'Companies set new ceilings', 'Support turns into a gap that the price can’t cross'], 'Those losing may sell to break even once the price returns.'),
    q('N', 'reasoning', 'Why is role reversal a tendency, not a law?', 'Prices often cut straight through old levels', ['It works every single time', 'It is written into exchange rules', 'Levels never change roles'], 'Behavior varies, so the pattern often fails.')
  ]
},
{
  title: 'Volume at Key Levels', level: 'Applied', minutes: 6,
  objectives: ['Read volume during tests of a level.', 'Link heavy volume to commitment.', 'Avoid relying on volume alone.'],
  intro: 'Volume helps judge what happens at a level. A bounce or a break on heavy volume involves many traders; one on light volume involves few. Combining the two gives a richer picture.',
  sections: [
    {h: 'What volume adds', blocks: [
      {p: 'When a share bounces off support on heavy volume, many buyers acted there, which suggests real demand. When it breaks resistance on heavy volume, many participants pushed through, which can make the break more convincing. A break on light volume involved few traders and is more often followed by a return. Volume doesn’t prove anything, but it shows how widely a move was shared.'},
      {table: {head: ['Event', 'Volume', 'Common reading'], rows: [['Bounce off support', 'Heavy', 'Many buyers stepped in'], ['Bounce off support', 'Light', 'Weak, may not last'], ['Break of resistance', 'Heavy', 'More convincing'], ['Break of resistance', 'Light', 'Higher risk of false break']]}}
    ]},
    {h: 'Fading volume on repeated tests', blocks: [
      {p: 'If a share tests resistance several times on falling volume each time, some traders read it as fading interest. If volume rises with each test, more people are pushing. These are common readings, not rules, and plenty of moves contradict them. Always check for news that might explain a volume burst, such as results or an index change, before reading too much into the chart.'},
      chk('A share breaks resistance on 0.6× normal volume. How might a cautious trader view this break?', 'With extra caution about a false break', ['As the strongest possible breakout signal', 'As proof that the share is undervalued', 'As a sign the exchange made an error'], ['Light volume is a weaker sign, not a stronger one.', 'Volume doesn’t measure value.', 'Light volume isn’t an error.'], 'Breaks on light volume involve few traders and fail more easily.')
    ]}
  ],
  terms: [['Test', 'A move that reaches a level and reacts.'], ['Commitment', 'How many traders take part in a move.'], ['Fading volume', 'Falling volume over successive moves.']],
  recap: ['Heavy volume at a level shows broad action.', 'Light-volume breaks involve few traders and fail more easily.', 'Check news before reading volume.'],
  sources: [SRC.risk, SRC.stocks],
  quiz: [
    q('F', 'concept', 'A bounce off support comes on heavy volume. What does that suggest?', 'Many buyers acted at that level', ['Few traders took part that day', 'The company issued new shares', 'The exchange set a new floor'], 'Heavy volume shows broad participation by many buyers.'),
    q('F', 'concept', 'Which break is more likely to be false?', 'One on light volume', ['One on very heavy volume', 'One with a close far beyond the level', 'One followed by a second strong day'], 'Few participants make breaks less convincing.'),
    c('A', 'A break traded 3,000,000 shares versus 1,200,000 normal. What is the relative volume?', 'ratio', [3000000, 1200000], 'num1', [0.4, 1800000, 3.6], ok => `Divide break-day volume by normal: 3,000,000 ÷ 1,200,000 = ${ok}.`),
    q('A', 'scenario', 'Each test of resistance comes on lower volume. What is a common reading?', 'Interest may be fading', ['A breakout is certain', 'Volume data is broken', 'The level no longer exists'], 'Falling participation suggests less push.'),
    q('A', 'scenario', 'A heavy-volume break happens on the day a share joins an index. What should you consider?', 'Index funds may explain the volume', ['The break must be permanent', 'The company changed overnight', 'Volume is irrelevant here'], 'Index changes create heavy trading unrelated to the chart.'),
    c('A', 'Volume on three tests was 2.0M, 1.5M and 0.9M. By what percent did it fall from first to last?', 'pctChange', [2, 0.9], 'pct1', [-1.1, 55, -122.2], ok => `Change divided by the first: (0.9 − 2.0) ÷ 2.0 = ${ok}.`),
    q('N', 'reasoning', 'Why does volume add to a level reading?', 'It shows how widely a move was shared', ['It sets the level exactly', 'It predicts the company’s profits for next quarter', 'It replaces price data, so levels are no longer needed'], 'Participation helps judge how committed traders were to a move.'),
    q('N', 'reasoning', 'Why check news before reading volume at a level?', 'News can explain bursts unrelated to the level', ['News never moves volume', 'Charts include all news', 'Levels cause the news'], 'Events like results drive volume on their own.')
  ]
},
{
  title: 'Levels and Order Placement', level: 'Applied', minutes: 6,
  objectives: ['Use levels to plan entries and exits.', 'Place stops beyond levels, not on them.', 'Account for gaps and slippage.'],
  intro: 'One practical use of levels is planning orders. They give natural places to consider buying, taking profits or admitting a trade was wrong, as long as you remember their limits.',
  sections: [
    {h: 'Planning with levels', blocks: [
      {p: 'A trader who buys near support might place a stop a little below the support zone, not right on it, since prices often dip briefly into a zone before bouncing. A seller might set a limit order a little below resistance, since prices often stall just short of it. The gap between entry and stop defines the risk per share, which helps decide how many shares to buy.'},
      {table: {head: ['Plan item', 'Example'], rows: [['Buy near support', '$40.50'], ['Stop below the zone', '$38.90'], ['Risk per share', '$1.60'], ['Target below resistance', '$45.60']]}}
    ]},
    {h: 'Remember the limits', blocks: [
      {p: 'A stop order becomes a market order once triggered, so in a gap or fast fall it can fill well below the stop price. Obvious levels also attract many stops, so a break can bring a rush of selling. Plan for slippage by sizing positions so that even a worse fill would not seriously hurt you. Levels make planning easier; they don’t make trading safe. Writing the entry, stop and target before you trade keeps emotion out of these decisions later.'},
      chk('You buy at $40.50 with a stop at $38.90. How much do you risk per share before slippage?', '$1.60', ['$79.40', '$0.16', '$2.40'], ['That adds the prices.', 'That is ten times too small.', 'That doesn’t match the gap.'], 'Subtract the stop from the entry: $40.50 − $38.90 = $1.60.')
    ]}
  ],
  terms: [['Stop placement', 'Where you set a stop order relative to a level.'], ['Risk per share', 'Entry price minus stop price.'], ['Target', 'A planned price to take profits.']],
  recap: ['Place stops beyond zones, not on them.', 'Risk per share guides position size.', 'Gaps and slippage can make losses bigger.'],
  sources: [SRC.orders, SRC.finraOrders],
  quiz: [
    q('F', 'concept', 'Why place a stop a little beyond a support zone?', 'Prices often dip briefly into zones', ['Stops on levels are banned', 'Zones never get touched', 'Brokers move stops for you to the best nearby level'], 'A little room avoids being stopped by a brief dip.'),
    q('F', 'concept', 'What sets the risk per share in a plan?', 'Entry price minus stop price', ['Target price plus entry price', 'The share’s yearly dividend', 'The number of shares owned'], 'The gap to the stop is the planned loss per share.'),
    c('A', 'You will risk $240 with $1.60 risk per share. How many shares?', 'ratio', [240, 1.6], 'int', [384, 24, 238], ok => `Divide total risk by risk per share: $240 ÷ $1.60 = ${ok} shares.`),
    c('A', 'Entry $40.50, target $45.60. What is the planned gain per share?', 'diff', [45.6, 40.5], 'usd2', [86.1, 0.51, 4.5], ok => `Subtract entry from target: $45.60 − $40.50 = ${ok}.`),
    q('A', 'scenario', 'Your stop is at $38.90 but the share gaps from $40 to $36. Where is the fill likely?', 'Near $36', ['At exactly $38.90', 'At $40', 'Nowhere'], 'A triggered stop sells at the next available price.'),
    q('A', 'scenario', 'Resistance is $46. Where might a seller set a limit to take profits?', 'A little below $46', ['Well above $46', 'At $0', 'At the support level'], 'Prices often stall just short of resistance.'),
    q('N', 'reasoning', 'Why can obvious levels bring sudden selling when broken?', 'Many stops cluster just beyond them', ['Exchanges sell at levels', 'Levels cancel orders', 'Companies sell at levels'], 'A break can trigger a rush of clustered stops.'),
    q('N', 'reasoning', 'Why size positions with slippage in mind?', 'Fills can be worse than the stop', ['Slippage never happens', 'Stops guarantee prices', 'Sizing removes all risk from gaps and fast markets'], 'Planning for worse fills keeps losses bearable.')
  ]
},
{
  title: 'The Limits of Levels', level: 'Applied', minutes: 6,
  objectives: ['Explain why levels are subjective.', 'Recognize hindsight in level drawing.', 'Keep levels in their place.'],
  intro: 'Support and resistance are popular because they are easy to see. But that ease is also the trap: levels are easy to draw after the fact and much harder to use before it.',
  sections: [
    {h: 'Subjective and easy in hindsight', blocks: [
      {p: 'Two people can draw different levels on the same chart, and both can seem right. Looking back, it is easy to pick the levels that “worked” and skip the ones that didn’t. In real time, you don’t know whether a level will hold or break. Studies of chart levels show mixed results, and whatever edge exists can vanish once trading costs are included.'},
      {p: 'Levels also ignore the business. A firm that cuts its outlook can fall straight through support; one that wins a major contract can blast through resistance. Fundamental changes overrule chart lines.'}
    ]},
    {h: 'Keeping levels in their place', blocks: [
      {p: 'Use levels as a planning tool: places to set limit orders, to decide in advance where a trade is wrong and to describe what the chart shows. Don’t use them as promises. Keep a record of every level you drew before the price got there, and count how often it held. That honest count, including costs, is the only way to know whether levels help your decisions at all.'},
      {table: {head: ['Use levels to…', 'Avoid using levels to…'], rows: [['Plan stops and targets', 'Predict exact turns'], ['Describe the chart', 'Override business news'], ['Size positions', 'Justify oversized bets']]}},
      chk('A share falls straight through support after cutting its outlook. What does that show?', 'Business news can overrule chart levels', ['Support levels always hold in the end', 'The chart must have been drawn wrongly', 'Outlook cuts never move share prices'], ['No level always holds.', 'The level may have been fine before the news.', 'Outlook cuts often move prices sharply.'], 'Fundamental changes can break any chart level.')
    ]}
  ],
  terms: [['Subjective', 'Depending on personal judgment.'], ['Hindsight bias', 'Seeing past events as more predictable than they were.'], ['Honest count', 'Recording every prediction, hits and misses.']],
  recap: ['Levels are subjective and easy in hindsight.', 'Business news can overrule any level.', 'Count every level you draw, including misses.'],
  sources: [SRC.risk, SRC.stocks],
  quiz: [
    q('F', 'concept', 'What does hindsight bias mean?', 'Seeing past events as more predictable', ['Checking predictions fairly in advance', 'Recording every miss and hit', 'Asking for a second opinion'], 'Looking back makes outcomes seem obvious.'),
    q('F', 'concept', 'Which is a good use of support and resistance?', 'Planning stops and targets', ['Predicting exact turning points', 'Ignoring company news', 'Justifying very large bets'], 'Levels help plan orders and exits, not predict turns.'),
    c('A', 'You drew 30 levels in advance and 14 held. What share held?', 'pctOf', [14, 30], 'pct1', [53.3, 2.1, 16], ok => `Divide held levels by the total: 14 ÷ 30 = ${ok}.`),
    q('A', 'scenario', 'A share bursts through resistance after winning a huge contract. What explains it best?', 'The business news', ['The level was drawn too high', 'A rule ended resistance', 'The chart reversed roles'], 'Fundamental changes can overrule levels.'),
    q('A', 'scenario', 'Looking back at a chart, every level you see seems to have held. What should you suspect?', 'You are noticing only the levels that worked', ['Levels always hold', 'The chart is fictional', 'Nothing at all'], 'Hindsight hides the levels that failed and keeps the winners.'),
    c('A', 'Level trades gained $1,500 but cost $1,800 in spreads and fees. What is the net?', 'diff', [1500, 1800], 'usd', [3300, 300, 0], ok => `Subtract costs from gains: $1,500 − $1,800 = ${ok}.`),
    q('N', 'reasoning', 'Why record levels before the price reaches them?', 'To test them honestly', ['To make them hold', 'To change the price', 'Because brokers require it'], 'Advance records avoid hindsight bias when you check results.'),
    q('N', 'reasoning', 'Why include costs when judging levels?', 'Costs can erase any edge', ['Costs are always tiny', 'Levels remove costs', 'Costs only apply to investors'], 'A small edge before costs may vanish after them.')
  ]
},
{
  title: 'Practising Levels in TradeQuest', level: 'Applied', minutes: 5,
  objectives: ['Mark levels on fictional charts.', 'Plan a practice trade around a level.', 'Review results honestly.'],
  intro: 'TradeQuest’s fictional companies give you a safe place to practise spotting and using levels. The aim is to build careful habits, not to prove that levels work.',
  sections: [
    {h: 'A practice routine', blocks: [
      {p: 'Open a fictional company’s chart on the 3M range. Note one possible support zone and one possible resistance zone, with the number of touches for each. Switch to 1Y to see whether they still stand out. Write the zones in your journal before checking again over the next few days. Then record whether each level held, broke or was ignored.'},
      {table: {head: ['Journal field', 'Example'], rows: [['Company', 'Kestrel Robotics (fictional)'], ['Support zone', '$39.80–$40.30, 3 touches'], ['Resistance zone', '$45.70–$46.10, 4 touches'], ['Outcome after a week', 'Held / broke / ignored']]}}
    ]},
    {h: 'Planning a practice trade', blocks: [
      {p: 'If you place a practice trade near a level, write the entry, a stop beyond the zone and the risk per share before you confirm. Keep the position a small part of your practice portfolio. Afterwards, judge the decision by whether you followed the plan, not only by profit. Remember that TradeQuest’s fills don’t include spreads or slippage, so real results would be somewhat worse.'},
      chk('Your practice journal shows 6 of 15 levels held. What is the most useful conclusion?', 'Levels were unreliable in this sample', ['Levels always work if drawn carefully', 'The journal must be wrong', 'Stop recording levels at once'], ['Fewer than half held here.', 'Honest records are the point.', 'Keep recording to build a bigger sample.'], 'An honest count shows how often levels actually helped.')
    ]}
  ],
  terms: [['Practice journal', 'A written record of levels, plans and outcomes.'], ['Sample', 'The set of examples you have recorded.'], ['Outcome', 'Whether a level held, broke or was ignored.']],
  recap: ['Mark zones before the price returns.', 'Plan entry, stop and risk in advance.', 'Judge by your plan and an honest count.'],
  sources: [SRC.stocks, SRC.orders],
  quiz: [
    q('F', 'concept', 'When should you write a level in your journal?', 'Before the price returns to it', ['After you see whether it held', 'Only when it works out', 'Never, memory is enough'], 'Writing first avoids hindsight changing what you think you saw.'),
    q('F', 'concept', 'What real cost do TradeQuest practice fills leave out?', 'Spreads and slippage', ['Your own reasoning time', 'The share’s price changes', 'Your position size'], 'Practice fills use the simulated price directly.'),
    c('A', 'A practice portfolio is $100,000 and you risk 1% on a trade. How much is that?', 'share', [100000, 1], 'usd', [100, 10000, 99000], ok => `Take 1% of the portfolio: 1% × $100,000 = ${ok}.`),
    c('A', 'You risk $1,000 with $2.50 risk per share. How many shares?', 'ratio', [1000, 2.5], 'int', [2500, 40, 997], ok => `Divide total risk by risk per share: $1,000 ÷ $2.50 = ${ok} shares.`),
    q('A', 'scenario', 'A practice trade hit its stop, but you followed your plan exactly. How should you judge it?', 'A well-run trade that lost', ['A failure of discipline', 'Proof levels never work', 'A reason to drop stops'], 'Following a sound plan is good practice even in a loss.'),
    q('A', 'scenario', 'You moved your stop lower to avoid a loss, and the loss grew. What lesson fits?', 'Stick to the stop you planned', ['Always move stops lower', 'Remove stops entirely so losses never get locked in', 'Double the position'], 'Moving stops to avoid losses usually makes them bigger.'),
    q('N', 'reasoning', 'Why judge practice trades by the plan, not just profit?', 'Profit can come from luck', ['Plans never matter once a trade is placed', 'Profit is always skill', 'Losses are always errors that a better plan would avoid'], 'Process quality separates skill from luck.'),
    q('N', 'reasoning', 'Why keep practice positions small?', 'It builds habits you’d use with real money', ['Small trades earn bonus XP', 'Large trades are blocked', 'Practice money is limited by law to small trades only'], 'Realistic sizing makes practice transfer to real decisions.')
  ]
}
];

const exam = [
  x(1, 'F', 'concept', 'Which describes resistance?', 'An area where rises have tended to stall', ['A floor where falls always end', 'A price limit set by law', 'The company’s fair value'], 'Resistance is a past ceiling where sellers appeared.'),
  xc(1, 'A', 'Support is near $28 and resistance near $33. How wide is the range?', 'diff', [33, 28], 'usd2', [61, 1.18, 0.5], ok => `Subtract support from resistance: $33 − $28 = ${ok}.`),
  x(2, 'N', 'reasoning', 'Why can a past high become resistance?', 'Earlier buyers may sell to break even', ['Exchanges cap prices there', 'Companies forbid higher prices', 'Past highs are the fair values that analysts publish'], 'Owners who bought high may sell when the price returns.'),
  x(2, 'A', 'scenario', 'Many stop orders sit just below a support zone. What can happen if it breaks?', 'Selling can speed up', ['The price must bounce', 'Stops are cancelled', 'Trading halts by rule'], 'Triggered stops add to the selling as the price falls through.'),
  x(3, 'F', 'concept', 'Which feature usually makes a level look stronger?', 'Several touches on a daily or weekly chart', ['One touch on a one-minute chart', 'A touch long ago', 'A touch on light volume'], 'Repeated reactions on watched charts add weight.'),
  x(3, 'N', 'reasoning', 'Why can each new test weaken a level?', 'Waiting orders get used up', ['Tests are banned', 'Levels expire weekly', 'Charts erase old touches after each new test of a level'], 'Buyers or sellers holding the level can run out.'),
  x(4, 'F', 'concept', 'Why do round numbers draw attention?', 'People set targets at easy prices', ['They are legal limits', 'Exchanges require them', 'Companies set them as official share price targets'], 'Targets and limit orders tend to cluster on round prices.'),
  xc(4, 'A', 'A share trades at $47 and its 52-week high is $50. How far below the high is it?', 'pctChange', [50, 47], 'pct1', [3, 6.4, -47], ok => `Change divided by the high: (47 − 50) ÷ 50 = ${ok}.`),
  x(5, 'F', 'concept', 'What is a false break?', 'A move through a level that quickly reverses', ['A confirmed breakout', 'A level never touched', 'A data error in the chart that should be ignored'], 'The price returns to the old side of the level.'),
  x(5, 'A', 'scenario', 'A share closes above resistance on heavy volume. How might traders see it?', 'As a more convincing breakout', ['As a sure false break', 'As a breakdown', 'As meaningless, since volume never matters at levels'], 'Closing beyond the level on heavy volume adds weight.'),
  x(6, 'F', 'concept', 'Old resistance at $46 later acts as support. What is this called?', 'Role reversal', ['A false breakout above resistance', 'A breakdown below support', 'A gap up'], 'Old resistance can act as support, and vice versa.'),
  x(6, 'N', 'reasoning', 'Why is role reversal not a law?', 'Prices often cut straight through old levels', ['It always works', 'Exchanges enforce it', 'Levels never change once a breakout has happened'], 'Trader behavior varies, so the tendency often fails.'),
  xc(7, 'A', 'A break traded 2,400,000 shares versus 800,000 normal. What is relative volume?', 'ratio', [2400000, 800000], 'num1', [0.3, 1600000, 2.4], ok => `Divide break-day volume by normal: 2,400,000 ÷ 800,000 = ${ok}.`),
  x(7, 'A', 'scenario', 'A break of resistance comes on very light volume. What is wise?', 'Extra caution about a false break', ['Treat it as certain', 'Buy as much as possible', 'Assume an error in the exchange’s volume data'], 'Light-volume breaks involve few traders and fail more easily.'),
  xc(8, 'A', 'Entry $55.20, stop $53.40. What is the risk per share?', 'diff', [55.2, 53.4], 'usd2', [108.6, 0.18, 2.2], ok => `Subtract the stop from the entry: $55.20 − $53.40 = ${ok}.`),
  x(8, 'N', 'reasoning', 'Why can a stop fill below its price?', 'It becomes a market order when triggered', ['Stops are cancelled overnight', 'Brokers ignore stops', 'Stops sell at the day’s high by design'], 'Gaps and fast falls lead to lower fills.'),
  x(9, 'F', 'concept', 'Which is a sound use of levels?', 'Planning stops and targets', ['Predicting the exact day a price will turn', 'Ignoring business news that conflicts with them', 'Justifying a huge bet on one share'], 'Levels are tools for planning orders, not for predicting turns.'),
  x(9, 'A', 'scenario', 'A share falls through support after an outlook cut. What does that show?', 'Business news can overrule levels', ['Levels always hold', 'The chart is wrong', 'Outlooks don’t matter'], 'Fundamental changes can break any level.'),
  xc(10, 'A', 'You drew 25 levels in advance and 11 held. What share held?', 'pctOf', [11, 25], 'pct1', [56, 2.3, 14], ok => `Divide held levels by the total: 11 ÷ 25 = ${ok}.`),
  x(10, 'N', 'reasoning', 'Why write levels down before the price returns?', 'It avoids hindsight bias', ['It makes them hold', 'It changes prices', 'It is required by brokers before trading near levels'], 'Advance records allow an honest count of hits and misses.')
];

module.exports = {unit: 46, tier: 'compact', status: 'complete', title: 'Support and Resistance', lessons, exam, sources: SRC};
