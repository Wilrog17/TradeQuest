/* Unit 66: Breakouts and Reversals (compact tier, plain-language standard). Trading block (61–69).
   Facts checked 2026-12-11 against sources already verified for earlier units:
   - Stop, stop-limit and limit orders, and fills away from the stop in fast markets or gaps (Investor.gov, Types of
     Orders; FINRA, Order Up).
   - Higher potential return comes with higher risk (Investor.gov, Risk and return).
   Chart patterns (ranges, breakouts, retests, double tops and bottoms, head and shoulders) are taught as common
   technical-analysis vocabulary, with the explicit caveat that they often fail; no success rates are quoted.
   Measured-move targets are arithmetic conventions, not predictions. All prices are fictional. */
const {pick} = require('./sources');
const {q, x, c, xc, chk} = require('./compact');
const SRC = pick('orders', 'finraOrders', 'risk');

const lessons = [
{
  title: 'Ranges and Breakouts', level: 'Foundational', minutes: 5,
  objectives: ['Describe a trading range.', 'Define a breakout.', 'Measure the height of a range.'],
  intro: 'Prices often spend long periods moving sideways between a floor and a ceiling. When they finally push through one of those levels, traders call it a breakout. This unit looks at breakouts and at their opposite, reversals.',
  sections: [
    {h: 'The range', blocks: [
      {p: 'A **trading range** forms when a share keeps bouncing between roughly the same high and low. The top acts as **resistance**, where sellers have stepped in, and the bottom as **support**, where buyers have, as Unit 44 explained. Inside the range, buyers and sellers are roughly balanced. The longer a range lasts and the more times its edges are tested, the more traders notice those levels. A **breakout** happens when price moves clearly beyond one edge, suggesting the balance has shifted. An upward breakout above resistance hints that buyers have taken control; a downward one below support hints the opposite.'},
      {table: {head: ['Term', 'Meaning', 'Example'], rows: [['Resistance', 'Top of the range', '$50, tested three times'], ['Support', 'Bottom of the range', '$44, tested twice'], ['Range height', 'Resistance minus support', '$6'], ['Breakout', 'Clear move beyond an edge', 'Close at $51.50']]}}
    ]},
    {h: 'Why breakouts attract traders', blocks: [
      {p: 'Breakouts appeal because they can mark the start of a new trend, and they give a clear level for the stop: if price falls back inside the range, the idea has failed. Many traders watch the same levels, so a breakout can bring a burst of buying, or selling, as orders waiting above resistance or below support are triggered. That same crowd effect can work in reverse. If the breakout fails, those traders may all sell at once, pushing price sharply back into the range. The next lessons cover how traders try to tell real breakouts from false ones, and how to manage the risk either way.'},
      chk('A share has bounced between $28 and $33 for three months. What is the range height?', '$5', ['$61', '$28', '$33'], ['That adds the two edges.', 'That is only the support level.', 'That is only the resistance level.'], 'Subtract support from resistance: 33 − 28 = $5.')
    ]}
  ],
  terms: [['Trading range', 'A period when price moves between a steady high and low.'], ['Breakout', 'A clear move beyond the edge of a range.'], ['Range height', 'The distance from support to resistance.']],
  recap: ['Ranges form when buyers and sellers balance.', 'A breakout moves clearly beyond an edge.', 'Breakouts give clear levels for stops.'],
  sources: [SRC.orders, SRC.risk],
  quiz: [
    q('F', 'concept', 'What is the top of a trading range usually called?', 'Resistance', ['Support at the floor', 'The moving average', 'The opening price'], 'Resistance is where sellers have repeatedly stepped in.'),
    q('F', 'concept', 'A clear move above the top of a range is called what?', 'An upward breakout', ['A pullback within the range', 'A downward reversal', 'A dividend payment'], 'Breaking above resistance suggests buyers have taken control.'),
    q('F', 'concept', 'Why do long-lasting ranges matter to traders?', 'More traders watch their edges', ['They guarantee a breakout within days', 'They have no risk at all', 'They only happen in bonds'], 'Levels tested many times become widely watched.'),
    c('A', 'Support is $62 and resistance is $70. What is the range height?', 'diff', [70, 62], 'usd', [132, 62, 70], ok => `Subtract support from resistance: 70 − 62 = ${ok}.`),
    c('A', 'A range runs from $40 to $46. What is its height as a percentage of support?', 'pctChange', [40, 46], 'pct1', [6, 13, 115], ok => `Divide the $6 height by the $40 support: 6 ÷ 40 = ${ok}.`),
    q('A', 'scenario', 'Price touches resistance for the fourth time and falls back. What does this suggest?', 'Sellers are still defending the level', ['A breakout has been confirmed', 'Support has just broken', 'The range has ended for good'], 'Repeated rejection shows sellers still control that price.'),
    q('N', 'reasoning', 'Why does a breakout give a clear place for a stop?', 'A move back inside means the idea failed', ['Stops can only go at range edges', 'Breakouts never fall back', 'Brokers set breakout stops'], 'If price returns into the range, the breakout thesis is wrong.'),
    q('N', 'reasoning', 'Why can a failed breakout fall sharply?', 'Many breakout buyers may sell together', ['Exchanges halt all failed breakout trades', 'Failed breakouts have no buyers ever', 'Prices can’t stay inside ranges'], 'Crowds that bought the breakout can rush for the exit at once.')
  ]
},
{
  title: 'Confirming a Breakout', level: 'Foundational', minutes: 5,
  objectives: ['Use closing prices to confirm breakouts.', 'Use volume as evidence.', 'Calculate a volume ratio.'],
  intro: 'Many breakouts fail within days. Traders look for confirmation, extra evidence that the move is real, before acting. Closing beyond the level and rising volume are the two most common tests.',
  sections: [
    {h: 'Close beyond the level', blocks: [
      {p: 'During a day, price may poke above resistance and then fall back before the close. Many traders ignore these intraday pokes and wait for a **close** above the level, since the closing price reflects where buyers and sellers settled by the end of the session. Some require the close to be a set distance beyond the level, such as 1%, or ask for two closes in a row. Each extra condition filters out some false breakouts but also means a later entry at a higher price. There is always a trade-off between waiting for proof and getting a good price.'},
      {table: {head: ['Test', 'What it filters', 'Cost'], rows: [['Close above level', 'Intraday pokes', 'Slightly later entry'], ['Close 1% above', 'Marginal breaks', 'Higher entry price'], ['Two closes above', 'One-day spikes', 'Later still']]}}
    ]},
    {h: 'Volume', blocks: [
      {p: '**Volume** is the number of shares traded. A breakout on volume well above the recent average suggests many participants are acting on the move, which some traders see as stronger evidence. A breakout on thin volume may mean few buyers are behind it. Traders often compare breakout-day volume with the average of the last 20 or 50 days; for example, “at least 1.5 times average”. Volume is evidence, not proof. Big-volume breakouts can fail, and quiet ones can succeed. Writing your confirmation rules in advance stops you from relaxing them for a breakout you badly want to trade.'},
      chk('Average daily volume is 400,000 shares. Breakout-day volume is 900,000. What is the volume ratio?', '2.25 times average', ['0.44 times average', '500,000 times', '1.5 times average'], ['That divides average by breakout volume, the wrong way round.', 'That is the extra shares, not a ratio.', 'That would need 600,000 shares.'], 'Divide breakout volume by average: 900,000 ÷ 400,000 = 2.25.')
    ]}
  ],
  terms: [['Confirmation', 'Extra evidence that a move is real.'], ['Volume', 'The number of shares traded in a period.'], ['Volume ratio', 'Today’s volume divided by average volume.']],
  recap: ['Wait for a close beyond the level.', 'Higher volume adds evidence.', 'More proof means a later, higher entry.'],
  sources: [SRC.orders, SRC.risk],
  quiz: [
    q('F', 'concept', 'Why do many traders wait for a close above resistance?', 'Intraday pokes often fall back', ['Closing prices are always the highest', 'Brokers only fill at the close', 'Volume is zero during the day'], 'The close shows where the session settled, filtering brief spikes.'),
    q('F', 'concept', 'What does volume measure?', 'The number of shares traded', ['The size of the day’s price move', 'The gap between bid and ask', 'The company’s total profit'], 'Volume counts how many shares changed hands.'),
    c('A', 'Average volume is 250,000 and breakout volume is 600,000. What is the volume ratio?', 'ratio', [600000, 250000], 'num1', [0.4, 350000, 3.5], ok => `Divide breakout volume by average: 600,000 ÷ 250,000 = ${ok} times.`),
    c('A', 'Resistance is $80 and your rule needs a close 1% above it. What close is needed?', 'product', [80, 1.01], 'usd2', [81, 80.1, 88], ok => `Add 1% to $80: 80 × 1.01 = ${ok}, the close your rule needs.`),
    q('A', 'scenario', 'Price breaks resistance on volume half the usual average. What fits?', 'Treat it with caution', ['Buy double size right away', 'Assume it must succeed', 'Drop your confirmation rules'], 'Thin volume suggests few buyers are behind the move.'),
    q('A', 'scenario', 'You want a breakout so badly that you accept a close below your rule’s 1% margin. What is the risk?', 'Relaxing rules lets in weaker setups', ['Nothing; rules are only loose guides anyway', 'The breakout is now confirmed', 'Your risk has fallen to zero'], 'Rules set in advance protect you from wishful thinking.'),
    q('N', 'reasoning', 'Why is volume evidence but not proof?', 'Big-volume breakouts can still fail', ['Volume figures are usually reported wrong', 'Volume only matters for bonds', 'Brokers fake volume figures'], 'Volume adds weight to a signal but doesn’t guarantee it.'),
    q('N', 'reasoning', 'What is the trade-off of stricter confirmation rules?', 'Fewer false signals but later entries', ['More profit and no downside at all', 'Earlier entries and fewer losses', 'Lower costs with more trades'], 'Each extra test delays entry and raises the price paid.')
  ]
},
{
  title: 'False Breakouts', level: 'Applied', minutes: 5,
  objectives: ['Recognise a false breakout.', 'Explain why they happen.', 'Calculate the loss on a failed breakout.'],
  intro: 'A false breakout moves beyond a level, draws traders in, then reverses back into the range. They are common, and learning to expect and manage them matters as much as finding the real ones.',
  sections: [
    {h: 'Why they happen', blocks: [
      {p: 'A **false breakout** happens when price moves past a level, often triggering buy orders and stops, then quickly falls back. Reasons include: too few new buyers once the first wave of orders is filled; larger traders selling into the burst of demand; or news that briefly excites the market before fading. The pattern is so common that some traders deliberately trade against it, betting that breakouts will fail. For a breakout trader, the key is to accept that many attempts will fail and to make sure each failure costs only a small, planned amount.'},
      {table: {head: ['Day', 'Event'], rows: [['1', 'Close at $50.80, above $50 resistance'], ['2', 'Opens $51.20, then sells off'], ['2 close', '$49.40, back inside the range'], ['Result', 'Stop at $49.60 triggered']]}}
    ]},
    {h: 'Handling them', blocks: [
      {p: 'Put the stop just back inside the range, so a false breakout ends the trade quickly. Keep the size small enough that several failures in a row are survivable. Don’t re-enter the same level again and again out of frustration. And don’t move the stop lower hoping the breakout will “come back”. Some traders also take a partial profit early, because breakouts that work often move fast while false ones stall. Keeping a count of real and false breakouts in your journal gives you your own sense of how often they fail on the shares and time frames you trade.'},
      chk('You bought 120 shares on a breakout at $50.80 and the stop filled at $49.60. What is the loss?', '$144', ['$120', '$1.20', '$6,096'], ['That uses $1 a share.', 'That is the loss per share, not the total.', 'That is the position value.'], 'Loss per share is 50.80 − 49.60 = $1.20; 120 × 1.20 = $144.')
    ]}
  ],
  terms: [['False breakout', 'A break beyond a level that quickly reverses.'], ['Fade', 'Trading against a move, expecting it to fail.'], ['Re-entry', 'Buying the same setup again after a stop.']],
  recap: ['False breakouts are common.', 'Stops inside the range end them quickly.', 'Small sizes make several failures survivable.'],
  sources: [SRC.orders, SRC.finraOrders],
  quiz: [
    q('F', 'concept', 'A move past resistance that quickly falls back inside the range is what?', 'A false breakout', ['A confirmed breakout', 'A successful retest', 'A trend continuation'], 'False breakouts draw traders in, then reverse.'),
    q('F', 'concept', 'Where does a breakout trader usually place the stop?', 'Just back inside the range', ['Far below the range’s support', 'Exactly at the breakout high', 'There is no need for a stop'], 'A return inside the range means the breakout has failed.'),
    c('A', 'You bought at $72.40 and the stop filled at $71.10. What is the loss per share?', 'diff', [72.4, 71.1], 'usd2', [143.5, 71.1, 72.4], ok => `Subtract the fill from the entry: 72.40 − 71.10 = ${ok} a share.`),
    c('A', 'Three false breakouts cost $90 each. What is the total?', 'product', [3, 90], 'usd', [93, 30, 2700], ok => `Multiply failures by the loss: 3 × 90 = ${ok}.`),
    q('A', 'scenario', 'A breakout fails and you want to buy the same level again immediately. What is the risk?', 'Re-entering out of frustration', ['None; a second entry is always safer', 'The second try always works', 'It lowers your total risk'], 'Frustrated re-entries often repeat the same loss.'),
    q('A', 'scenario', 'A breakout stalls just above resistance while volume fades. What might a careful trader do?', 'Tighten the plan or take partial profit', ['Add more shares because the stall is bullish', 'Remove the stop to give room', 'Ignore it; stalls mean nothing'], 'Real breakouts often move fast; stalls can warn of failure.'),
    q('N', 'reasoning', 'Why do some false breakouts happen?', 'Too few new buyers after the first burst', ['Exchanges cancel most breakout orders', 'Resistance can never be broken', 'Brokers reverse the orders'], 'Once waiting orders fill, the move can run out of buyers.'),
    q('N', 'reasoning', 'Why keep your own count of false breakouts?', 'It shows how often they fail for you', ['Brokers need the count for your account', 'It prevents future failures', 'Counts raise your win rate'], 'Your own records give a realistic base rate for your setups.')
  ]
},
{
  title: 'Retests', level: 'Applied', minutes: 5,
  objectives: ['Describe a retest of a broken level.', 'Explain role reversal.', 'Plan an entry on a retest.'],
  intro: 'After a breakout, price often comes back to test the level it broke. If old resistance holds as new support, many traders see that as confirmation. Retests offer a second, often lower-risk, chance to enter.',
  sections: [
    {h: 'Role reversal', blocks: [
      {p: 'When price breaks above resistance, that level sometimes becomes support, as Unit 44 described. Traders who missed the breakout may wait to buy at the old level, and those who sold there before may now regret it. A **retest** is a return to that level after the breakout. If buyers step in and price bounces, the breakout looks more convincing. If price falls back deep into the old range, the breakout has likely failed. Retests don’t always happen; strong breakouts sometimes run without looking back.'},
      {table: {head: ['Step', 'Price', 'Note'], rows: [['Resistance', '$40', 'Tested three times'], ['Breakout', 'Close $41.50', 'Above resistance'], ['Retest', 'Dips to $40.20', 'Holds above old level'], ['Bounce', 'Close $41.80', 'Possible entry']]}}
    ]},
    {h: 'Entering on a retest', blocks: [
      {p: 'A retest entry buys as price bounces off the old level, with a stop just below it. Because the entry is close to the level, the risk per share is often smaller than buying the original breakout. The trade-off is that you may miss breakouts that never retest. Some traders split their plan: a small position on the breakout and a second on the retest. As always, write the rules in advance, size from the stop, and check for events such as earnings before entering. If price slices back through the level without a bounce, stay out.'},
      chk('A retest bounces at $40.20. You enter at $41.00 with a stop at $39.70. What is the risk per share?', '$1.30', ['$0.80', '$0.50', '$39.70'], ['That uses the bounce price, not the stop.', 'That is the gap from the bounce to the stop.', 'That is the stop price itself.'], 'Subtract the stop from the entry: 41.00 − 39.70 = $1.30.')
    ]}
  ],
  terms: [['Retest', 'A return to a broken level after a breakout.'], ['Role reversal', 'Old resistance acting as new support.'], ['Bounce', 'A rise after touching a level.']],
  recap: ['Price often retests a broken level.', 'Old resistance can become support.', 'Retest entries can lower risk but may be missed.'],
  sources: [SRC.orders, SRC.risk],
  quiz: [
    q('F', 'concept', 'Old resistance acting as new support is called what?', 'Role reversal', ['A false breakout', 'A gap fill', 'A crossover'], 'After a breakout, the old ceiling can become a floor.'),
    q('F', 'concept', 'In breakout trading, what does a retest mean?', 'A return to a broken level', ['A second earnings report', 'A broker checking your order', 'A repeat of the same trade'], 'Price comes back to test the level it broke.'),
    c('A', 'Entry $65.50, stop $64.30. What is the risk per share?', 'diff', [65.5, 64.3], 'usd2', [129.8, 64.3, 0.12], ok => `Subtract the stop from the entry: 65.50 − 64.30 = ${ok}.`),
    c('A', 'Your loss limit is $240 and risk per share is $1.20. How many shares fit?', 'ratio', [240, 1.2], 'int', [288, 2000, 24], ok => `Divide the limit by the risk per share: 240 ÷ 1.20 = ${ok} shares.`),
    q('A', 'scenario', 'After a breakout, price falls back deep into the old range. What does this suggest?', 'The breakout has likely failed', ['A perfect retest entry point', 'A stronger breakout to come', 'Support has been confirmed'], 'A deep fall back inside undoes the breakout.'),
    q('A', 'scenario', 'A strong breakout runs 15% without any retest. What happened to your retest plan?', 'You missed this one, as expected', ['You should chase it now at any price', 'The plan was wrong to wait', 'Retests always happen later'], 'Some breakouts never look back; missing them is a known cost.'),
    q('N', 'reasoning', 'Why can a retest entry carry less risk per share?', 'The entry sits close to the level and stop', ['Retests carry no risk of loss at all', 'Brokers discount retest trades', 'Retests always succeed'], 'Buying near the level keeps the stop close.'),
    q('N', 'reasoning', 'Why might traders buy at the old resistance level?', 'Some missed the breakout and wait there', ['It is the lowest price the share can reach', 'Exchanges set it as a floor', 'Dividends are paid there'], 'Missed buyers and regretful sellers can create demand at the level.')
  ]
},
{
  title: 'Signs of a Reversal', level: 'Applied', minutes: 5,
  objectives: ['Recognise weakening trends.', 'Explain momentum divergence.', 'Separate warnings from confirmed reversals.'],
  intro: 'Trends don’t last forever. Before a trend reverses, it often shows signs of tiredness: smaller gains, failed new highs and fading momentum. Spotting these warnings helps traders tighten exits rather than be caught out.',
  sections: [
    {h: 'Warning signs', blocks: [
      {p: 'In an uptrend, warning signs include: new highs that are only slightly above the last; a **lower high**, where a rally fails to reach the previous peak; a break of a rising trend line; and **divergence**, where price makes a new high but a momentum indicator like the RSI from Unit 48 makes a lower high. Rising volume on down days can also hint that sellers are growing stronger. None of these proves a reversal. They are reasons to tighten stops, take partial profits or avoid new entries, not reasons to bet heavily on a turn.'},
      {table: {head: ['Sign', 'What it suggests'], rows: [['Smaller new highs', 'Buying is slowing'], ['Lower high', 'Sellers stepping in earlier'], ['Divergence', 'Momentum fading behind price'], ['Heavy volume on down days', 'Sellers growing stronger']]}}
    ]},
    {h: 'From warning to confirmation', blocks: [
      {p: 'A reversal is usually treated as confirmed only when the trend structure breaks: in an uptrend, a **lower low** below the last swing low, after a lower high. Until then, the trend may just be pausing. Acting too early on warnings is a common mistake: selling short or exiting at the first sign of weakness, only to watch the trend resume. Many traders handle this with a two-step approach. Warnings tighten risk on existing trades; only a confirmed break of structure leads to new trades in the other direction.'},
      chk('In an uptrend, highs were $60 and $66, then $64. Lows were $55, $58, then $56. What has happened?', 'A lower high, then a lower low', ['Two higher highs in a row, so trend is up', 'A confirmed new uptrend', 'Nothing has changed'], ['$64 is below $66, so the last high is lower.', 'Lower highs and lows break the uptrend, not confirm it.', 'Both the high and the low pattern have changed.'], '$64 < $66 is a lower high; $56 < $58 is a lower low, breaking the structure.')
    ]}
  ],
  terms: [['Lower high', 'A peak below the previous peak.'], ['Divergence', 'Price and momentum moving in different directions.'], ['Break of structure', 'A lower low after a lower high in an uptrend.']],
  recap: ['Weakening trends show warning signs.', 'Warnings tighten risk; they don’t prove a turn.', 'A lower low after a lower high confirms more.'],
  sources: [SRC.risk, SRC.orders],
  quiz: [
    q('F', 'concept', 'A rally that fails to reach the previous peak makes what?', 'A lower high', ['A higher high', 'A breakout', 'A gap up'], 'A lower high suggests sellers are stepping in earlier.'),
    q('F', 'concept', 'Price makes a new high but RSI makes a lower high. What is this?', 'Divergence', ['Confirmation', 'A crossover', 'A retest'], 'Momentum fading behind price is called divergence.'),
    c('A', 'The last two swing highs were $84 and $81. How much lower is the latest?', 'diff', [84, 81], 'usd', [165, 81, 84], ok => `Subtract the latest from the earlier high: 84 − 81 = ${ok} lower.`),
    c('A', 'A trend’s gains per swing were $8, then $5, then $2. What is the total?', 'sum', [8, 5, 2], 'usd', [10, 13, 7], ok => `Add the swings: 8 + 5 + 2 = ${ok}, with each swing smaller than the last.`),
    q('A', 'scenario', 'You see divergence on a share you hold in an uptrend. What fits a two-step approach?', 'Tighten your stop or take partial profit', ['Sell short at once with a large position', 'Add more shares at once', 'Ignore it completely'], 'Warnings tighten risk; they don’t justify betting on a reversal.'),
    q('A', 'scenario', 'After a lower high, price makes a lower low below the last swing low. What does this suggest?', 'The uptrend structure has broken', ['The uptrend is stronger than ever', 'A buying signal has appeared', 'Nothing; one low is meaningless'], 'A lower low after a lower high is a break of structure.'),
    q('N', 'reasoning', 'Why is acting on the first warning sign risky?', 'Trends often pause and then resume', ['Warning signs are nearly always false', 'Reversals never happen', 'Brokers block early exits'], 'Selling at the first wobble can mean missing the rest of the trend.'),
    q('N', 'reasoning', 'Why can heavy volume on down days matter?', 'It hints that sellers are growing stronger', ['Volume only matters on the up days', 'It means the trend will rise', 'It shows lower costs'], 'More shares changing hands on falls suggests rising selling pressure.')
  ]
},
{
  title: 'Common Reversal Patterns', level: 'Applied', minutes: 5,
  objectives: ['Describe double tops and bottoms.', 'Describe head and shoulders.', 'Locate a pattern’s trigger level.'],
  intro: 'Chartists give names to shapes that sometimes appear near trend turns. The most common are double tops and bottoms and the head-and-shoulders pattern. They are useful vocabulary, but they fail often and should never be traded alone.',
  sections: [
    {h: 'Double tops and bottoms', blocks: [
      {p: 'A **double top** forms when price rises to a high, falls back, rises again to about the same high and fails a second time. The low between the two peaks is called the **neckline**. A close below the neckline is the usual trigger that the pattern has completed. A **double bottom** is the mirror image at the end of a downtrend: two lows at about the same level with a peak between them, completing on a close above that peak. Until the neckline breaks, the shape is just a possible pattern; many “double tops” turn into ordinary pauses before the trend continues.'},
      {table: {head: ['Pattern', 'Shape', 'Trigger'], rows: [['Double top', 'Two similar peaks', 'Close below the low between them'], ['Double bottom', 'Two similar lows', 'Close above the high between them'], ['Head and shoulders', 'Peak, higher peak, lower peak', 'Close below the neckline']]}}
    ]},
    {h: 'Head and shoulders', blocks: [
      {p: 'A **head and shoulders** top has three peaks: a left shoulder, a higher head, and a right shoulder at about the height of the left. A line joining the lows between them is the neckline. A close below it is the trigger. An inverse version can appear at the bottom of a downtrend. These patterns combine ideas from the last lesson: the right shoulder is a lower high, and the neckline break is a break of structure. Different people can see different patterns on the same chart, so write down exact trigger levels before acting, and always pair the pattern with a stop and a size.'},
      chk('A double top peaks at $92 twice with a low of $85 between. What triggers the pattern?', 'A close below $85', ['A close above $92', 'Any touch of $88', 'A third peak at $92'], ['That would break the top, cancelling the pattern.', 'A midpoint touch isn’t the trigger.', 'A third peak doesn’t complete the double top.'], 'The pattern completes on a close below the neckline, the $85 low.')
    ]}
  ],
  terms: [['Double top', 'Two similar peaks that fail at the same level.'], ['Neckline', 'The line through the lows (or highs) between peaks.'], ['Head and shoulders', 'Three peaks with the middle one highest.']],
  recap: ['Double tops and bottoms complete on a neckline break.', 'Head and shoulders shows a lower high and a break.', 'Patterns fail often; always use stops.'],
  sources: [SRC.risk, SRC.orders],
  quiz: [
    q('F', 'concept', 'Two similar lows with a peak between them form what?', 'A double bottom', ['A double top', 'A head and shoulders', 'A trading gap'], 'Two failed attempts to go lower can mark the end of a downtrend.'),
    q('F', 'concept', 'In a head-and-shoulders top, which peak is highest?', 'The head, in the middle', ['The left shoulder, first', 'The right shoulder', 'All three are equal'], 'The middle peak, the head, is the highest.'),
    c('A', 'A double bottom has lows at $30 and a peak of $36 between. How far is the trigger above the lows?', 'diff', [36, 30], 'usd', [66, 30, 36], ok => `Subtract the lows from the peak: 36 − 30 = ${ok}.`),
    c('A', 'A neckline is at $48. Your rule needs a close 2% below it. What close is needed?', 'product', [48, 0.98], 'usd2', [46, 47.5, 49], ok => `Take 98% of $48: 48 × 0.98 = ${ok} confirms the break.`),
    q('A', 'scenario', 'You see a possible double top, but price hasn’t closed below the neckline. What fits?', 'Wait; the pattern isn’t complete', ['Sell short at once', 'Assume the trend has already turned', 'Buy more to fight the pattern'], 'Until the trigger, it may just be a pause in the trend.'),
    q('A', 'scenario', 'Two analysts see different patterns on the same chart. What helps?', 'Write exact trigger levels in advance', ['Trust whichever analyst sounds more confident', 'Trade both patterns at once', 'Ignore charts altogether'], 'Exact levels make the decision objective, not a matter of interpretation.'),
    q('N', 'reasoning', 'Why shouldn’t chart patterns be traded alone?', 'They fail often and are open to interpretation', ['Regulators ban trading on chart patterns', 'They always work perfectly', 'Brokers forbid pattern trades'], 'Stops, sizing and other evidence are needed alongside a pattern.'),
    q('N', 'reasoning', 'How does the head and shoulders link to earlier ideas?', 'It shows a lower high and a break of structure', ['It is a type of moving average crossover', 'It measures trading volume', 'It is the same as a gap'], 'The right shoulder is a lower high; the neckline break is the structure break.')
  ]
},
{
  title: 'Measured Moves and Targets', level: 'Applied', minutes: 5,
  objectives: ['Project a target from a range height.', 'Check reward against risk.', 'Explain why targets are rough guides.'],
  intro: 'Breakout traders often estimate a first target by projecting the height of the range or pattern beyond the breakout level. This “measured move” is a rough guide for planning, not a prediction of where price will go.',
  sections: [
    {h: 'Projecting the height', blocks: [
      {p: 'A common convention adds the range height to the breakout level. If a range runs from $44 to $50, its height is $6, so an upward breakout above $50 gets a first target near $56. For a double top with peaks at $92 and a neckline at $85, the height is $7, so a downside target sits near $78. Traders use these targets to check reward against risk before entering and to plan where to take some profit. Price may stop short, overshoot, or never move at all. Treat the target as a planning tool, not a promise.'},
      {table: {head: ['Pattern', 'Height', 'Breakout level', 'Measured target'], rows: [['Range $44–$50', '$6', '$50 (up)', '$56'], ['Double top $92/$85', '$7', '$85 (down)', '$78'], ['Range $20–$23', '$3', '$23 (up)', '$26']]}}
    ]},
    {h: 'Checking the trade', blocks: [
      {p: 'Once you have a target, compare it with the risk to your stop. Suppose you buy a breakout at $50.50 with a stop at $48.90 and a measured target of $56. The reward is $5.50 and the risk $1.60, a ratio of about 3.4 to 1. If the target were only $1 away, the trade would offer too little for the risk. Measured targets also help you avoid two opposite mistakes: taking profits far too early out of fear, and holding for unrealistic gains out of greed. Many traders take partial profit near the target and trail a stop on the rest.'},
      chk('A range runs from $72 to $80. Using a measured move, what is the first upside target?', '$88', ['$80', '$96', '$84'], ['That is the breakout level itself.', 'That adds the height twice.', 'That adds only half the height.'], 'Height is 80 − 72 = $8; add it to $80 to get $88.')
    ]}
  ],
  terms: [['Measured move', 'A target found by projecting a pattern’s height.'], ['Projection', 'Extending a distance from a starting level.'], ['First target', 'The first planned exit for some or all of a trade.']],
  recap: ['Add the pattern’s height to the breakout level.', 'Use the target to check reward against risk.', 'Targets are rough guides, not promises.'],
  sources: [SRC.orders, SRC.finraOrders],
  quiz: [
    q('F', 'concept', 'How is a measured-move target usually found?', 'Add the pattern’s height to the breakout', ['Double the current price of the share today', 'Use the company’s earnings forecast', 'Take the average of the last ten closes'], 'The pattern’s height is projected beyond the breakout level.'),
    q('F', 'concept', 'What is a measured-move target best treated as?', 'A rough planning guide', ['A guaranteed price level', 'A legal limit', 'A broker’s order'], 'Price may stop short, overshoot or never move at all.'),
    c('A', 'A range runs from $115 to $124. What is the measured upside target?', 'sum', [124, 9], 'usd', [124, 248, 128], ok => `Height is $9; add it to $124: 124 + 9 = ${ok}.`),
    c('A', 'Entry $40.50, stop $39.30, target $45.30. What is the reward-to-risk ratio?', 'ratio', [4.8, 1.2], 'num1', [0.3, 6, 1.2], ok => `Reward is $4.80 and risk $1.20: 4.80 ÷ 1.20 = ${ok} to 1.`),
    c('A', 'A double top has peaks at $66 and a neckline at $61. What is the downside target?', 'diff', [61, 5], 'usd', [66, 71, 61], ok => `Height is $5; subtract it from $61: 61 − 5 = ${ok}.`),
    q('A', 'scenario', 'A breakout’s measured target is only $0.80 away and the stop is $1.50 away. What fits?', 'Skip it; reward is too small for the risk', ['Take it anyway with a much larger size', 'Remove the stop to improve the ratio', 'Move the target further without reason'], 'A ratio below 1 to 1 rarely justifies the trade.'),
    q('N', 'reasoning', 'How do measured targets help with fear and greed?', 'They give a planned place to take profit', ['They guarantee the price will be reached soon', 'They remove the need for stops', 'They predict exact turning points'], 'A target set in advance curbs both early exits and wild hopes.'),
    q('N', 'reasoning', 'Why do many traders take partial profit near the target?', 'Price may stop there or keep going', ['Targets are always the exact top of a move', 'Brokers require partial sales', 'Partial sales lower all risk'], 'Selling some locks in gain while a trailing stop keeps upside.')
  ]
},
{
  title: 'Catching Falling Knives', level: 'Applied', minutes: 5,
  objectives: ['Explain why buying sharp falls is risky.', 'Wait for evidence of a bottom.', 'Calculate a further fall after an early buy.'],
  intro: 'Buying a share because it has fallen a lot is tempting: it feels cheap. Traders call this catching a falling knife, because a sharp fall can keep going much further than expected. Waiting for evidence of a bottom is usually safer.',
  sections: [
    {h: 'Why it is tempting and risky', blocks: [
      {p: 'After a share drops 40%, buying can feel like a bargain, especially if you anchor to its old price, as Unit 58 warned. But a sharp fall often reflects real news, and selling can continue as more holders give up. A share that has fallen 40% can fall another 40%, leaving it down 64% in total. Trying to buy the exact low is the reversal version of trying to sell the exact top: it rarely works. A trader who repeatedly buys falling shares without a plan can rack up large losses quickly, since there is no clear level where the idea is proven wrong.'},
      {table: {head: ['Step', 'Price', 'From peak'], rows: [['Peak', '$100', '0%'], ['First fall', '$60', '−40%'], ['Further fall', '$36', '−64%'], ['Recovery needed to $100', '+178%', '—']]}}
    ]},
    {h: 'Waiting for evidence', blocks: [
      {p: 'A safer approach waits for signs that selling has exhausted itself. Examples include a **higher low** after the fall, a double bottom confirmed by a close above its peak, or a break above a falling trend line. Each gives a level for the stop and a reason for the trade. The entry will be higher than the exact low, but the risk is defined and the odds may be better. For long-term investors, the same lesson applies differently: a big fall is a reason to research why, not a reason to buy on its own, as Unit 59 explained.'},
      chk('You buy a share at $60 after it fell from $100. It then falls another 30%. What is it worth?', '$42', ['$30', '$70', '$18'], ['That subtracts 30 dollars, not 30%.', 'That is a rise, not a fall.', 'That is the size of the fall, not the price.'], 'A 30% fall leaves 70% of the price: 60 × 0.70 = $42.')
    ]}
  ],
  terms: [['Falling knife', 'A share in a sharp, ongoing fall.'], ['Higher low', 'A dip that stays above the previous low.'], ['Exhaustion', 'Selling pressure running out after a big fall.']],
  recap: ['Big falls can keep going.', 'Buying the exact low rarely works.', 'Wait for a higher low or a confirmed pattern.'],
  sources: [SRC.risk, SRC.orders],
  quiz: [
    q('F', 'concept', 'What does “catching a falling knife” mean?', 'Buying a share in a sharp ongoing fall', ['Selling a share at its exact high point', 'Buying a share after a breakout', 'Holding cash during a rally'], 'It describes buying into a fall that may continue.'),
    q('F', 'concept', 'Which is evidence that a fall may be ending?', 'A higher low after the fall', ['A new lower low on the chart', 'Heavier selling volume', 'A gap down at the open'], 'A higher low suggests buyers are stepping in earlier.'),
    c('A', 'A share falls from $80 to $48. What is the fall in percent?', 'pctChange', [80, 48], 'pct1', [-32, 66.7, -66.7], ok => `Divide the $32 fall by $80: −32 ÷ 80 = ${ok}.`),
    c('A', 'A share at $48 falls another 25%. What is it worth?', 'product', [48, 0.75], 'usd', [23, 12, 60], ok => `A 25% fall leaves 75% of the price: 48 × 0.75 = ${ok}.`),
    q('A', 'scenario', 'A share has halved in two weeks on bad news. You want to buy because it feels cheap. What fits?', 'Wait for evidence of a bottom first', ['Buy now before it bounces back up', 'Buy double since it halved', 'Borrow to buy more of it'], 'Feeling cheap is not evidence; sharp falls can continue.'),
    q('A', 'scenario', 'After a big fall, a double bottom completes with a close above its peak. What does it offer?', 'A defined level for a stop', ['A guaranteed recovery', 'A reason to drop all stops', 'Proof the bad news was false'], 'A confirmed pattern gives a reason and a place to be proven wrong.'),
    q('N', 'reasoning', 'Why is there no clear stop when catching a falling knife?', 'No level has shown buyers stepping in', ['Stops don’t work on shares that are falling', 'Brokers block stops on falls', 'The share can’t fall further'], 'Without a tested low, there is no natural place to be proven wrong.'),
    q('N', 'reasoning', 'Why does a 40% fall followed by another 40% leave −64%?', 'The second fall applies to a smaller price', ['Losses simply add together to make 80%', 'Fees add 24% more', 'Percent falls can’t combine'], 'Remaining 60%, then 60% of that, leaves 36% of the start.')
  ]
},
{
  title: 'Managing Breakout and Reversal Trades', level: 'Applied', minutes: 5,
  objectives: ['Size breakout and reversal trades.', 'Plan exits for both.', 'Track the base rate of your setups.'],
  intro: 'Breakouts and reversals are different ideas, but they share the same needs: a clear trigger, a stop where the idea fails, a sensible size and a plan for exits. This lesson pulls those pieces together.',
  sections: [
    {h: 'A common framework', blocks: [
      {p: 'For any breakout or reversal trade, write down: the **pattern** and its trigger level; the **confirmation** you need, such as a close and volume; the **stop**, where the pattern fails; the **target**, using a measured move or the next level; the **size**, from your loss limit; and **events** in the holding period. Breakouts usually have stops just back inside the range; reversals have stops beyond the extreme of the pattern, such as above a double top’s peaks for a downside trade. Reversal trades go against the old trend, so many traders use smaller sizes for them.'},
      {table: {head: ['Item', 'Breakout', 'Reversal'], rows: [['Trigger', 'Close beyond the range', 'Close through the neckline'], ['Stop', 'Back inside the range', 'Beyond the pattern’s extreme'], ['Target', 'Measured move', 'Measured move or prior level'], ['Size', 'Normal', 'Often smaller']]}}
    ]},
    {h: 'Knowing your base rate', blocks: [
      {p: 'Your **base rate** is how often a setup works for you, measured from your own records. Count each breakout or reversal you take, whether it hit the target, the stop or neither, and its result in R. After enough trades, these numbers show whether a setup is worth your time. They also keep you honest: a pattern that looks convincing on a chart may work far less often than it seems. Until you have a meaningful record, keep sizes small and treat every pattern as an experiment rather than a sure thing.'},
      chk('Of 20 breakouts you traded, 7 reached target, 11 hit the stop and 2 stalled. What share reached target?', '35%', ['7%', '55%', '65%'], ['That counts trades, not a percentage.', 'That is the share that hit the stop.', 'That is the share that did not reach target.'], 'Divide target hits by all trades: 7 ÷ 20 = 35%.')
    ]}
  ],
  terms: [['Base rate', 'How often a setup has worked in your records.'], ['Pattern extreme', 'The highest or lowest point of a pattern.'], ['Experiment', 'A trade taken mainly to learn, at small size.']],
  recap: ['Every trade needs trigger, stop, target, size.', 'Reversal trades often use smaller sizes.', 'Track your own base rate for each setup.'],
  sources: [SRC.orders, SRC.finraOrders],
  quiz: [
    q('F', 'concept', 'How often a setup has worked in your own records is called what?', 'Your base rate', ['Your expense ratio', 'Your dividend rate', 'Your spread'], 'A base rate gives a realistic view of a setup’s odds.'),
    q('F', 'concept', 'Where does a downside double-top trade usually place its stop?', 'Above the pattern’s peaks', ['Below the neckline of the pattern', 'At the measured target', 'At the day’s open'], 'If price rises above the peaks, the pattern has failed.'),
    c('A', 'You took 15 reversal trades and 4 reached target. What share is that?', 'pctOf', [4, 15], 'pct1', [4, 73.3, 375], ok => `Divide target hits by trades: 4 ÷ 15 = ${ok}.`),
    c('A', 'Your loss limit is $300; reversal trades use half size. What is the reversal limit?', 'ratio', [300, 2], 'usd', [600, 302, 30], ok => `Half of the $300 limit is 300 ÷ 2 = ${ok} for reversal trades.`),
    c('A', 'Short entry $84.50 below a neckline; stop above the peaks at $92.20. What is the risk per share?', 'diff', [92.2, 84.5], 'usd2', [176.7, 84.5, 92.2], ok => `Subtract the entry from the stop: 92.20 − 84.50 = ${ok}.`),
    q('A', 'scenario', 'A pattern looks convincing, but your records show it hit target only 2 times in 12. What fits?', 'Trust the record; keep size small or skip it', ['Trust the chart over the records this time', 'Double size since it looks so good', 'Delete the records'], 'Your own base rate is better evidence than how a chart looks.'),
    q('N', 'reasoning', 'Why do many traders use smaller sizes for reversal trades?', 'They trade against the old trend', ['Reversals have no risk', 'Brokers limit reversal sizes', 'Reversals always win'], 'Trading against an established trend carries extra uncertainty.'),
    q('N', 'reasoning', 'Why treat new patterns as experiments?', 'Without records, their odds are unknown', ['Patterns can’t be traded', 'Experiments are always profitable trades', 'Records are not allowed'], 'Small sizes limit the cost of learning a setup’s real base rate.')
  ]
},
{
  title: 'Practice: Breakouts and Reversals', level: 'Applied', minutes: 5,
  objectives: ['Find ranges and patterns on TradeQuest charts.', 'Plan trades with triggers and stops.', 'Record results to start a base rate.'],
  intro: 'In this practice, you will look for ranges, breakouts and reversal patterns on simulated charts in TradeQuest. You will plan trades with written triggers, stops and targets, and start building your own base rate.',
  sections: [
    {h: 'Find and plan', blocks: [
      {p: 'Open several company profiles and look at their charts. Mark any clear ranges, with support, resistance and height. Note any possible double tops, double bottoms or head-and-shoulders shapes. For each, write the trigger level, the confirmation you need, the stop, the measured target and the size from a loss limit of 0.5% to 1% of the practice account. Practice trades are long only and use market orders, so for downside patterns, just record what a short trade would have done rather than placing it. Simulated prices move quickly, so patterns may complete within minutes.'},
      {table: {head: ['Field', 'Example'], rows: [['Pattern', 'Range $44–$50'], ['Trigger', 'Close above $50'], ['Stop', '$48.90'], ['Target', '$56'], ['Size', 'From 1% loss limit'], ['Result', 'Target / stop / stall, in R']]}}
    ]},
    {h: 'Record and review', blocks: [
      {p: 'For each planned trade, record whether the trigger happened, whether you took the trade, and how it ended: target, stop or stall. Add estimated costs of $5 a trade. Track paper results for patterns you didn’t trade, such as short setups, too. After a dozen or so, work out a rough base rate for breakouts and for reversals. The sample will be small and the prices simulated, so treat the numbers as a start, not a conclusion. The most useful habit is writing exact levels before the move, then checking honestly what happened.'},
      chk('Range $31–$35. You buy at $35.40 with a stop at $34.60. What is reward-to-risk to the measured target?', '4.5 to 1', ['5 to 1', '0.2 to 1', '3.6 to 1'], ['That measures reward from $35, not your $35.40 entry.', 'That divides risk by reward, the wrong way round.', 'That uses $3.60 of reward with $1 of risk.'], 'Target is $39; reward 39 − 35.40 = $3.60; risk $0.80; 3.60 ÷ 0.80 = 4.5.')
    ]}
  ],
  terms: [['Paper result', 'What a trade would have done, recorded without placing it.'], ['Long only', 'Only buying, never selling short.'], ['Stall', 'A trade that hits neither target nor stop.']],
  recap: ['Mark ranges and patterns with exact levels.', 'Plan trigger, stop, target and size.', 'Record outcomes to start a base rate.'],
  sources: [SRC.orders, SRC.risk],
  quiz: [
    q('F', 'concept', 'How should you handle downside patterns in TradeQuest practice?', 'Record what a short would have done', ['Place a short sale order in the app', 'Buy the share instead', 'Ignore downside patterns'], 'Practice trades are long only, so record downside ideas on paper.'),
    q('F', 'concept', 'A trade that hits neither its target nor its stop is called what?', 'A stall', ['A breakout', 'A retest', 'A whipsaw'], 'Stalls tie up money and attention without a result.'),
    c('A', 'Your practice account is $100,000 with a 0.5% loss limit. What is the limit?', 'share', [100000, 0.5], 'usd', [5000, 50, 1000], ok => `Take 0.5% of $100,000: 100,000 × 0.005 = ${ok}.`),
    c('A', 'You planned 14 setups and 9 triggered. What share triggered?', 'pctOf', [9, 14], 'pct1', [9, 35.7, 155.6], ok => `Divide triggered setups by planned ones: 9 ÷ 14 = ${ok}.`),
    c('A', 'You placed 9 practice trades at an estimated $5 each. What would costs be?', 'product', [9, 5], 'usd', [14, 450, 59], ok => `Multiply trades by the cost: 9 × $5 = ${ok}.`),
    q('A', 'scenario', 'Price moves above resistance before you wrote down your levels. What fits?', 'Skip it; levels must be set first', ['Write the levels now to fit the move', 'Buy at once to catch up', 'Lower your confirmation rules'], 'Writing levels after the move invites hindsight bias.'),
    q('N', 'reasoning', 'Why is a base rate from a dozen simulated trades only a start?', 'The sample is small and prices are simulated', ['Simulated charts never show any patterns', 'Base rates can’t be measured', 'A dozen trades is proof'], 'Small samples and simulated prices limit what the numbers can show.'),
    q('N', 'reasoning', 'What is the most useful habit from this practice?', 'Writing exact levels before the move', ['Trading every pattern you see', 'Avoiding all records', 'Changing levels as price moves'], 'Pre-set levels keep your review honest and stop hindsight.')
  ]
}
];

const exam = [
  x(1, 'F', 'concept', 'What is the bottom of a trading range usually called?', 'Support', ['Resistance', 'The neckline', 'The target'], 'Support is where buyers have repeatedly stepped in.'),
  xc(1, 'A', 'Support is $18.50 and resistance is $21.00. What is the range height?', 'diff', [21, 18.5], 'usd2', [39.5, 18.5, 21], ok => `Subtract support from resistance: 21.00 − 18.50 = ${ok}.`),
  xc(2, 'A', 'Average volume is 300,000 and breakout volume is 750,000. What is the volume ratio?', 'ratio', [750000, 300000], 'num1', [0.4, 450000, 1.5], ok => `Divide breakout volume by average: 750,000 ÷ 300,000 = ${ok} times.`),
  x(2, 'N', 'reasoning', 'Why do stricter confirmation rules mean later entries?', 'Each test waits for more evidence', ['Brokers delay strict orders', 'Strict rules lower prices', 'Confirmation is instant'], 'Waiting for a close, a margin or volume means buying after more of the move.'),
  x(3, 'F', 'concept', 'What is a false breakout?', 'A break beyond a level that quickly reverses', ['A breakout that keeps going', 'A gap in price at the open', 'A rise in the dividend'], 'False breakouts draw traders in, then fall back inside the range.'),
  xc(3, 'A', 'You bought 200 shares at $33.60 and the stop filled at $32.90. What is the loss?', 'product', [200, 0.7], 'usd', [700, 70, 6720], ok => `Loss per share is $0.70; 200 × 0.70 = ${ok}.`),
  x(4, 'A', 'scenario', 'After a breakout above $60, price dips to $60.30 and bounces. What might this be?', 'A successful retest', ['A failed breakout', 'A double top', 'A falling knife'], 'Holding above the old level suggests role reversal.'),
  xc(4, 'A', 'Your loss limit is $210 and risk per share is $1.40. How many shares fit?', 'ratio', [210, 1.4], 'int', [294, 1500, 21], ok => `Divide the limit by the risk per share: 210 ÷ 1.40 = ${ok} shares.`),
  x(5, 'F', 'concept', 'In an uptrend, which event more strongly confirms a reversal?', 'A lower low after a lower high', ['A single small down day', 'One day of low volume', 'A new higher high'], 'A break of structure is stronger evidence than a single warning.'),
  x(5, 'N', 'reasoning', 'Why do warning signs justify tightening risk but not betting on a turn?', 'Trends often pause and then continue', ['Warnings are never right', 'Reversals can be timed exactly', 'Tightening risk costs nothing'], 'Warnings raise the odds of a turn but don’t prove it.'),
  x(6, 'F', 'concept', 'What usually completes a double top?', 'A close below the low between the peaks', ['A third peak at the same level', 'A close above both peaks', 'Any small dip after the second peak'], 'The neckline break is the usual trigger.'),
  x(6, 'A', 'scenario', 'You think you see a head and shoulders, but price is still above the neckline. What fits?', 'Wait for the trigger', ['Sell short now', 'Buy more shares', 'Assume it has completed'], 'An unfinished pattern may simply be a pause.'),
  xc(7, 'A', 'A range runs from $54 to $60. What is the measured upside target?', 'sum', [60, 6], 'usd', [60, 114, 63], ok => `Height is $6; add it to $60: 60 + 6 = ${ok}.`),
  xc(7, 'A', 'Entry $60.40, stop $59.20, target $66. What is the reward-to-risk ratio?', 'ratio', [5.6, 1.2], 'num1', [0.2, 6.8, 5.6], ok => `Reward is $5.60 and risk $1.20: 5.60 ÷ 1.20 = ${ok} to 1.`),
  xc(8, 'A', 'A share falls from $120 to $72, then another 20%. What is it worth?', 'product', [72, 0.8], 'usd2', [52, 96, 14.4], ok => `A 20% fall leaves 80% of the price: 72 × 0.80 = ${ok}.`),
  x(8, 'N', 'reasoning', 'Why is buying a share only because it fell a lot risky?', 'Sharp falls can keep going', ['Falls always reverse next day', 'Cheap shares can’t fall', 'Brokers refund such losses'], 'A big fall often reflects real problems that can deepen.'),
  xc(9, 'A', 'Of 25 breakouts, 9 reached target. What is the base rate?', 'pctOf', [9, 25], 'pct1', [9, 64, 277.8], ok => `Divide target hits by trades: 9 ÷ 25 = ${ok}.`),
  x(9, 'A', 'scenario', 'Your records show a setup rarely works, but today’s chart looks perfect. What fits?', 'Follow the records; size small or skip', ['Follow the chart; size up', 'Ignore records from now on', 'Trade it with no stop'], 'Your base rate is better evidence than one attractive chart.'),
  x(10, 'F', 'concept', 'When should you write the trigger and stop levels for a practice pattern?', 'Before the move happens', ['After the move completes', 'Only if it works', 'At the end of the week'], 'Levels written in advance prevent hindsight from shaping the review.'),
  x(10, 'N', 'reasoning', 'Why record paper results for setups you didn’t trade?', 'They add to your base rate without risk', ['They change your real results', 'They are required by the app', 'They guarantee future wins'], 'Every recorded setup improves your sense of how often it works.')
];

module.exports = {unit: 65, tier: 'compact', status: 'complete', title: 'Breakouts and Reversals', lessons, exam, sources: SRC};
