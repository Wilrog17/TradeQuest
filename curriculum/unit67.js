/* Unit 67: Trading Plans and Rules (compact tier, plain-language standard). Trading block (61–69).
   Facts checked 2026-12-11 against sources already verified for earlier units:
   - Market, limit and stop orders, and fills away from the stop in fast markets (Investor.gov, Types of Orders;
     FINRA, Order Up).
   - Higher potential return comes with higher risk; know your goals and risk tolerance (Investor.gov, Risk and
     return; Investor.gov, Beginners' Guide to Asset Allocation).
   Expectancy, R multiples, loss limits and checklists are arithmetic and planning conventions, not rules set by any
   regulator; no success rates are quoted. All accounts, prices and results are fictional. */
const {pick} = require('./sources');
const {q, x, c, xc, chk} = require('./compact');
const SRC = pick('orders', 'finraOrders', 'risk', 'guide');

const lessons = [
{
  title: 'What a Trading Plan Is', level: 'Foundational', minutes: 5,
  objectives: ['Define a trading plan.', 'List the main parts of a plan.', 'Explain why plans are written before trading.'],
  intro: 'A trading plan is a written set of rules that says what you trade, when you enter, when you exit and how much you risk. This unit shows how to build one, test it on paper and keep it honest over time.',
  sections: [
    {h: 'Rules written in calm moments', blocks: [
      {p: 'A **trading plan** is a document you write before you trade, while you are calm. It answers the questions you would otherwise answer on the spot, under pressure: which markets and setups you trade, what must happen before you enter, where you get out if you are wrong, where you take profit, how much of the account each trade may risk, and when you stop for the day. Units 61 to 66 described styles and setups. A plan turns those ideas into **rules** specific enough that someone else could follow them and reach the same decision. “Buy strong shares” is a wish; “buy on a close above a 3-month range on 1.5 times average volume” is a rule.'},
      {table: {head: ['Part', 'Question it answers', 'Example'], rows: [['Market', 'What do I trade?', 'Large US shares only'], ['Setup', 'What am I looking for?', 'Range breakouts'], ['Entry', 'When do I buy?', 'Close above resistance'], ['Exit', 'When do I sell?', 'Stop or target'], ['Size', 'How much do I risk?', '1% of the account'], ['Limits', 'When do I stop?', 'After a 3% losing day']]}}
    ]},
    {h: 'Why write it down', blocks: [
      {p: 'Memory bends under stress. After a loss, it is easy to “remember” that you planned a wider stop; after a win, it is easy to believe you planned to hold longer. A written plan gives you something fixed to check against. It also lets you test ideas: if every trade follows the same rules, your records show whether the rules work. If you change the rules trade by trade, your records only show how you felt that day. A plan does not need to be long. One page that you actually follow is worth more than ten pages you ignore. In this unit, all examples use the TradeQuest practice account, where trades are simulated.'},
      chk('A plan risks 1% of a $40,000 account on each trade. What is the most a single trade may lose?', '$400', ['$4,000', '$40', '$1,000'], ['That would be 10% of the account.', 'That would be 0.1% of the account.', 'That is 2.5%, not 1%.'], 'Take 1% of $40,000: 40,000 × 0.01 = $400 per trade at most.')
    ]}
  ],
  terms: [['Trading plan', 'Written rules for what, when and how much you trade.'], ['Rule', 'A condition specific enough to give the same answer every time.'], ['Setup', 'The pattern or situation a plan looks for.']],
  recap: ['A plan answers key questions before trading.', 'Rules must be specific enough to repeat.', 'Following one plan makes your records useful.'],
  sources: [SRC.orders, SRC.risk],
  quiz: [
    q('F', 'concept', 'What is a trading plan?', 'Written rules for entries, exits and size', ['A list of shares friends recommend', 'A broker’s written guarantee of future profit', 'A forecast of next month’s prices'], 'A plan fixes your decisions in writing before pressure arrives.'),
    q('F', 'concept', 'Which of these is written as a usable rule?', 'Sell if the close is below $42.50', ['Sell when things start to look bad', 'Sell whenever you feel uneasy about it', 'Sell if the news seems a bit negative'], 'A rule names an exact condition, so it gives the same answer each time.'),
    c('A', 'A plan risks 0.5% of a $60,000 account per trade. What is the limit per trade?', 'share', [60000, 0.5], 'usd', [3000, 30, 600], ok => `Take 0.5% of $60,000: 60,000 × 0.005 = ${ok} per trade at most.`),
    c('A', 'A plan allows 4 open trades, each risking $250. What is the most at risk at once?', 'product', [4, 250], 'usd', [254, 62.5, 2500], ok => `Multiply open trades by risk each: 4 × $250 = ${ok} at risk at once.`),
    q('A', 'scenario', 'Your plan says large US shares only. A friend tips a tiny overseas share. What fits?', 'Pass; it is outside your written plan', ['Buy a little, since tips are often right', 'Change the plan to fit this one trade', 'Buy it but leave it out of your records'], 'A plan only works if you trade what it covers and nothing else.'),
    q('A', 'scenario', 'After a loss, you recall planning a wider stop, but the plan says $2. What fits?', 'Trust the written plan, not your memory', ['Trust your memory, since you wrote it fast', 'Rewrite the plan to show the wider stop', 'Ignore both and decide case by case'], 'Writing rules down protects them from memory that bends after a loss.'),
    q('N', 'reasoning', 'Why does following the same rules make your trade records useful?', 'Results then show whether the rules work', ['Records are only ever needed for tax filing', 'Identical rules guarantee identical wins', 'Brokers ask to see each trader’s rules'], 'Consistent rules turn your records into a test of the plan itself.'),
    q('N', 'reasoning', 'Why is a short plan you follow better than a long one you ignore?', 'Only rules you follow shape results', ['Longer plans are banned by most brokers', 'Short plans always make more money', 'Long plans can’t include stop levels'], 'A plan only matters through the decisions it actually changes.')
  ]
},
{
  title: 'Goals and Limits', level: 'Foundational', minutes: 5,
  objectives: ['Set process goals instead of profit targets.', 'Set daily and weekly loss limits.', 'Calculate limits from account size.'],
  intro: 'Before rules for single trades, a plan sets the bigger boundaries: what you are trying to achieve and how much you can lose in a day, a week or overall before you stop and review.',
  sections: [
    {h: 'Process goals', blocks: [
      {p: 'Many new traders set goals like “make $500 a week”. The market does not care about your target, and a fixed profit goal can push you into forcing trades when nothing fits your plan. **Process goals** work better: “follow my entry rules on every trade”, “record every trade the same day”, “never move a stop further away”. You control these fully, and they tend to produce better results over time. Your plan should also say why you are trading at all. In TradeQuest the honest answer is to learn, so a good goal is to finish a set number of planned practice trades and review each one, whatever the profit.'},
      {table: {head: ['Goal type', 'Example', 'Under your control?'], rows: [['Profit goal', 'Make $500 this week', 'No'], ['Process goal', 'Follow every rule', 'Yes'], ['Learning goal', 'Review 20 trades', 'Yes'], ['Limit', 'Stop after a 2% losing day', 'Yes']]}}
    ]},
    {h: 'Loss limits', blocks: [
      {p: 'A **daily loss limit** says: if the account falls by this much in a day, stop trading until tomorrow. A **weekly limit** does the same for the week, and a **maximum drawdown** limit says when to stop altogether and review the whole plan. Limits are usually set as a percentage of the account, such as 2% a day, 5% a week and 15% overall. They exist because losses affect judgement; after a bad run, many traders take bigger, worse trades to win it back. A limit set in advance takes that decision away from the frustrated version of you. When a limit is hit, the right response is to stop, not to argue with it.'},
      chk('Your account is $25,000 with a 2% daily loss limit. You are down $420 today. How much more may you lose?', '$80', ['$500', '$420', '$2,080'], ['That is the full limit, ignoring today’s loss.', 'That is what you have already lost.', 'That uses a 10% limit.'], 'The limit is 2% of $25,000 = $500; 500 − 420 = $80 left today.')
    ]}
  ],
  terms: [['Process goal', 'A goal about actions you control, such as following rules.'], ['Daily loss limit', 'The loss at which you stop trading for the day.'], ['Maximum drawdown limit', 'The total fall that triggers a full plan review.']],
  recap: ['Prefer process goals to profit targets.', 'Set daily, weekly and overall loss limits.', 'When a limit is hit, stop.'],
  sources: [SRC.risk, SRC.guide],
  quiz: [
    q('F', 'concept', 'Which is a process goal rather than a profit goal?', 'Record every trade on the same day', ['Make $500 profit by the end of the week', 'Double the account by the end of the year', 'Beat a friend’s returns this month'], 'Process goals cover actions you control fully, whatever the market does.'),
    q('F', 'concept', 'What does a daily loss limit tell you to do?', 'Stop trading once the day’s loss reaches it', ['Double the size of the next trade you take to recover', 'Move every open stop further away', 'Switch to a different share at once'], 'The limit ends the day before losses start to cloud judgement.'),
    c('A', 'Your account is $30,000 with a 5% weekly loss limit. What is the limit in dollars?', 'share', [30000, 5], 'usd', [150, 15000, 6000], ok => `Take 5% of $30,000: 30,000 × 0.05 = ${ok} for the week.`),
    c('A', 'A $50,000 account has a 15% maximum drawdown limit. At what value do you stop?', 'share', [50000, 85], 'usd', [7500, 35000, 57500], ok => `Stop at 85% of the start: 50,000 × 0.85 = ${ok}.`),
    q('A', 'scenario', 'You hit your daily limit at 11 a.m., then see a perfect setup. What fits?', 'Skip it; the limit ends trading today', ['Take it, since it fits all the other rules', 'Take it at double size to win back the day', 'Raise today’s limit just this once'], 'A limit works only if it holds even when a tempting trade appears.'),
    q('A', 'scenario', 'Your goal is $1,000 a month. It is the 28th and you are at $300. What is the danger?', 'Forcing poor trades to reach the target', ['Nothing; goals always help traders focus', 'The broker may close your account', 'The target will reset itself next week'], 'Fixed profit targets can push you to take trades your plan rejects.'),
    q('N', 'reasoning', 'Why are loss limits set before trading starts?', 'Losses can weaken judgement in the moment', ['Brokers require them to be filed before the open', 'Limits set later cost more in fees', 'Markets only open after limits are set'], 'Deciding in advance removes the choice from the frustrated version of you.'),
    q('N', 'reasoning', 'Why do process goals tend to help results over time?', 'Good habits repeat across many trades', ['They guarantee that every single trade will win', 'They let you skip using stops at all', 'Brokers reward traders who set them'], 'Consistent good actions add up even when single trades lose.')
  ]
},
{
  title: 'Entry Rules', level: 'Applied', minutes: 5,
  objectives: ['Write precise entry conditions.', 'Use a checklist before entering.', 'Avoid entries outside the plan.'],
  intro: 'Entry rules say exactly what must be true before you buy. Good ones are specific, checkable and few enough to apply every time without guessing, so two people reading them would make the same call.',
  sections: [
    {h: 'Making entries checkable', blocks: [
      {p: 'An **entry rule** lists the conditions that must all be true before you buy. Each condition should be checkable with a yes or no: “price closed above the 50-day average”, “volume at least 1.5 times average”, “no earnings report in the next 5 days”, “reward-to-risk at least 2 to 1”. If any answer is no, there is no trade. Keep the list short; three to five conditions is common. Too few and you will take weak setups; too many and almost nothing will qualify, so you will be tempted to skip some. The rule should also say which order type you use, since a market order fills quickly but a limit order controls the price.'},
      {table: {head: ['Condition', 'Check', 'Today'], rows: [['Close above range top', 'Yes/No', 'Yes'], ['Volume ≥ 1.5× average', 'Yes/No', 'Yes'], ['No earnings within 5 days', 'Yes/No', 'No'], ['Reward-to-risk ≥ 2', 'Yes/No', 'Yes'], ['Decision', 'All yes?', 'No trade']]}}
    ]},
    {h: 'When there is no setup', blocks: [
      {p: 'Most days, most shares will not meet your entry rules. That is normal and is part of the plan working. The hardest skill is doing nothing when nothing qualifies. Traders who feel they must always be in a trade start to bend the rules: a close just under the level, volume a little low, an earnings date ignored. Each bend seems small, but together they turn the plan into guesswork. A useful habit is to write down the setups you *almost* took, and what happened next. Over time this shows whether your rules are filtering out bad trades or missing good ones, which is much better evidence than a feeling in the moment.'},
      chk('Your rule needs volume at least 1.5 times the 400,000 average. Today’s volume is 520,000. Is it met?', 'No, it needs 600,000', ['Yes, it is above average', 'Yes, it is 1.3 times average', 'No, it needs 800,000'], ['Above average is not the same as 1.5 times it.', '1.3 times is below the 1.5 times the rule needs.', 'That would be 2 times average.'], '1.5 × 400,000 = 600,000; 520,000 is only 1.3 times average.')
    ]}
  ],
  terms: [['Entry rule', 'Conditions that must all be true before you buy.'], ['Checklist', 'A yes-or-no list checked before each trade.'], ['Near miss', 'A setup that almost met the rules, recorded for review.']],
  recap: ['Write entry conditions as yes-or-no checks.', 'Any no means no trade.', 'Record near misses instead of bending rules.'],
  sources: [SRC.orders, SRC.finraOrders],
  quiz: [
    q('F', 'concept', 'How should each entry condition be written?', 'As a check with a yes or no answer', ['As a general feeling about the market', 'As a long paragraph of opinions', 'As a guess about where price will go'], 'Yes-or-no checks give the same answer whoever applies them.'),
    q('F', 'concept', 'One of your four entry conditions is not met. What does the rule say?', 'No trade, since every condition must pass', ['Trade at full size since most conditions pass', 'Trade anyway if the chart looks strong', 'Wait an hour, then trade it regardless'], 'An entry rule only works if a single no means no trade.'),
    c('A', 'Average volume is 800,000 and your rule needs 1.5 times. What volume is needed?', 'product', [800000, 1.5], 'int', [800001.5, 533333, 1500000], ok => `Multiply average by 1.5: 800,000 × 1.5 = ${ok} shares.`),
    c('A', 'Entry $40, stop $38.50, target $43. What is the reward-to-risk ratio?', 'ratio', [3, 1.5], 'num1', [0.5, 4.5, 3], ok => `Reward is $3 and risk $1.50: 3 ÷ 1.50 = ${ok} to 1.`),
    q('A', 'scenario', 'A setup meets every rule except an earnings report due in two days. What fits?', 'Skip it, as the rule says', ['Take it, as three out of four is enough', 'Take it and hope the report is good', 'Remove the earnings rule for now'], 'Rules apply in full; event risk is exactly what that rule guards against.'),
    q('A', 'scenario', 'You haven’t traded in four days because nothing qualified. What fits?', 'Keep waiting; that is the plan working', ['Relax the rules a little so trades appear again', 'Take the closest setup to stay active', 'Double size on the next trade you find'], 'Quiet periods are normal, and bending rules to end them adds weak trades.'),
    q('N', 'reasoning', 'Why can too many entry conditions be a problem?', 'Almost nothing qualifies, tempting you to skip some', ['Brokers reject orders with many rules', 'Long lists make every trade a winner', 'Extra rules always raise trading costs'], 'A rule set nothing passes invites quietly dropping the inconvenient parts.'),
    q('N', 'reasoning', 'Why record setups you almost took?', 'They show whether rules filter well or miss trades', ['They must be reported to the exchange', 'They raise your trading account’s value', 'They replace the need for real records'], 'Near misses give evidence about the rules beyond your feelings at the time.')
  ]
},
{
  title: 'Exit Rules', level: 'Applied', minutes: 5,
  objectives: ['Write stop, target and time exits.', 'Decide exits before entering.', 'Avoid moving stops away from price.'],
  intro: 'Every trade ends with an exit, so a plan needs rules for all of them: when you are wrong, when you are right and when nothing much happens. Exits are planned before entry, not during the trade.',
  sections: [
    {h: 'Three kinds of exit', blocks: [
      {p: 'A complete plan covers three exits. The **stop** exit says where the idea is wrong; it is placed where the setup fails, such as back inside a range, not at a round number you hope will hold. The **target** exit says where you take some or all profit, often from a measured move or the next resistance level. The **time** exit says how long you will wait: if a swing trade has gone nowhere after, say, ten trading days, you close it and free the money for better setups. Some plans add a **trailing stop** rule, which raises the stop as price rises, locking in part of a gain. Each rule should be written before you enter.'},
      {table: {head: ['Exit', 'Purpose', 'Example rule'], rows: [['Stop', 'Limit loss if wrong', 'Close below $48.80'], ['Target', 'Take profit if right', 'Sell half at $55'], ['Time', 'Free stuck money', 'Close after 10 days'], ['Trailing stop', 'Protect gains', 'Raise stop to each new swing low']]}}
    ]},
    {h: 'The one-way stop', blocks: [
      {p: 'The most common exit mistake is moving a stop further away when price approaches it, to “give the trade more room”. This turns a planned small loss into an unplanned larger one, and it breaks the link between your size and your risk. Many plans include a firm rule: a stop may move toward profit, never away from it. Remember that a stop order becomes a market order when triggered, so in a fast fall or a gap the fill may be worse than the stop price; your size should allow for that. Targets can be flexible, such as selling half and trailing the rest, but those choices also belong in the written plan.'},
      chk('You bought at $50 with a stop at $48 and 150 shares. You move the stop to $46. How much has your risk grown?', '$300', ['$600', '$150', '$2'], ['That is the new total risk, not the increase.', 'That is a $1 move on 150 shares.', 'That is the per-share increase only.'], 'Risk rises from $2 to $4 per share; the extra $2 × 150 = $300.')
    ]}
  ],
  terms: [['Time exit', 'Closing a trade that hasn’t moved within a set period.'], ['Trailing stop', 'A stop that is raised as price moves in your favour.'], ['One-way stop rule', 'Stops may move toward profit, never away.']],
  recap: ['Plan stop, target and time exits in advance.', 'Stops go where the setup fails.', 'Never move a stop further away.'],
  sources: [SRC.orders, SRC.finraOrders],
  quiz: [
    q('F', 'concept', 'What is a time exit?', 'Closing a trade that hasn’t moved in a set period', ['Selling every share at exactly 4 p.m. each day', 'Waiting until a loss has disappeared', 'Holding a trade until the year ends'], 'Time exits free money stuck in trades that aren’t working.'),
    q('F', 'concept', 'Under a one-way stop rule, which way may a stop move?', 'Only toward profit', ['Only away from the price', 'Either way, as you see fit', 'Never, even toward profit'], 'Moving stops toward profit protects gains without adding risk.'),
    c('A', 'You hold 300 shares. You sell half at the target. How many shares remain?', 'ratio', [300, 2], 'int', [300, 600, 298], ok => `Half of 300 is 300 ÷ 2 = ${ok} shares still held.`),
    c('A', 'Entry $64, stop raised from $61 to $63.50. How much risk per share is left?', 'diff', [64, 63.5], 'usd2', [3, 2.5, 127.5], ok => `Subtract the new stop from the entry: 64 − 63.50 = ${ok}.`),
    q('A', 'scenario', 'Price nears your stop and you want to lower it “to give it room”. What fits?', 'Keep the stop; it marks where the idea fails', ['Lower it, since the trade just needs time', 'Remove it until price turns back up', 'Lower it and double the number of shares you hold'], 'Moving a stop away turns a planned small loss into an unplanned big one.'),
    q('A', 'scenario', 'A swing trade has gone sideways for 12 days; your time exit is 10. What fits?', 'Close it, as the time rule says', ['Hold it, since it hasn’t hit the stop', 'Add more shares while it is quiet', 'Extend the time rule to 30 days'], 'The time rule frees money from trades that aren’t doing what you planned.'),
    q('N', 'reasoning', 'Why should exits be planned before entering a trade?', 'Decisions during a trade are swayed by emotion', ['Brokers need all exits filed before any entry', 'Exits can’t be changed after entry', 'Planned exits guarantee a profit'], 'Before entry you can judge calmly; during a trade, fear and hope interfere.'),
    q('N', 'reasoning', 'Why should size allow for a fill below the stop price?', 'Stops become market orders and can gap through', ['Stop orders always fill above the stop price', 'Brokers charge extra for stop fills', 'Sizes can’t change once a stop is set'], 'In fast markets the fill may be worse, so a buffer keeps the loss near plan.')
  ]
},
{
  title: 'Position-Sizing Rules', level: 'Applied', minutes: 5,
  objectives: ['Size trades from a fixed risk percentage.', 'Cap position size as a share of the account.', 'Adjust size after losing runs.'],
  intro: 'Position sizing turns your loss limit into a number of shares. A sizing rule makes sure every trade risks a similar amount, whatever the share price or stop distance.',
  sections: [
    {h: 'Fixed-percentage risk', blocks: [
      {p: 'The most common sizing rule is **fixed-percentage risk**: each trade risks the same percentage of the account, such as 1%. The steps are: work out the dollar risk (account × percentage), work out the risk per share (entry minus stop), then divide the first by the second to get the number of shares, rounding down. A wide stop means fewer shares; a tight stop means more. This keeps every loss roughly the same size, so no single trade can do serious damage. Because the percentage applies to the current account, size shrinks a little after losses and grows a little after gains, which slows the damage in a losing run.'},
      {table: {head: ['Step', 'Example'], rows: [['Account', '$20,000'], ['Risk 1%', '$200'], ['Entry − stop', '$45.00 − $43.40 = $1.60'], ['Shares', '200 ÷ 1.60 = 125'], ['Position value', '125 × $45 = $5,625']]}}
    ]},
    {h: 'Caps and cool-downs', blocks: [
      {p: 'A very tight stop can produce a huge position. With a $0.10 stop, a $200 risk means 2,000 shares, which might be most of the account in one share. So many plans add a **position cap**, such as no single position above 20% of the account. Gaps can jump past any stop, and a cap limits that damage. Some plans also include a **cool-down** rule: after, say, three losses in a row, halve the risk per trade until the next win. This guards against the urge to size up to win back losses. Whatever rules you choose, write them down and apply them to every trade, including the ones you feel most sure about.'},
      chk('A $20,000 account caps any position at 20%. A share costs $40. What is the most shares you may hold?', '100 shares', ['500 shares', '80 shares', '400 shares'], ['That would be the whole account.', 'That uses 16% of the account.', 'That would be 80% of the account.'], 'The cap is 20% of $20,000 = $4,000; 4,000 ÷ 40 = 100 shares.')
    ]}
  ],
  terms: [['Fixed-percentage risk', 'Risking the same share of the account on each trade.'], ['Position cap', 'A maximum share of the account in one position.'], ['Cool-down rule', 'Reducing size after a run of losses.']],
  recap: ['Shares = dollar risk ÷ risk per share.', 'Cap positions as a share of the account.', 'Cut size after losing runs, not before.'],
  sources: [SRC.risk, SRC.orders],
  quiz: [
    q('F', 'concept', 'Under fixed-percentage risk, what stays the same from trade to trade?', 'The share of the account at risk', ['The number of shares you buy', 'The distance from the entry to the stop', 'The price of the share you buy'], 'Size changes so the dollar risk stays a set share of the account.'),
    q('F', 'concept', 'What does a position cap limit?', 'How much of the account sits in one share', ['How many trades you may take in each calendar year', 'How high a share’s price can rise', 'How much the broker charges per trade'], 'A cap keeps a gap in one share from doing serious damage.'),
    c('A', 'You risk $240 with a stop $1.60 below entry. How many shares fit?', 'ratio', [240, 1.6], 'int', [384, 238, 1500], ok => `Divide dollar risk by risk per share: 240 ÷ 1.60 = ${ok} shares.`),
    c('A', 'A $45,000 account risks 1% per trade. What is the dollar risk?', 'share', [45000, 1], 'usd', [4500, 45, 900], ok => `Take 1% of $45,000: 45,000 × 0.01 = ${ok} per trade.`),
    c('A', 'After three losses, a cool-down halves your $300 risk. What is the new risk?', 'ratio', [300, 2], 'usd', [600, 297, 100], ok => `Half of $300 is 300 ÷ 2 = ${ok} per trade until the next win.`),
    q('A', 'scenario', 'A tight $0.10 stop gives a size worth 70% of the account. Your cap is 20%. What fits?', 'Cut the size down to the cap', ['Take the full size, as risk is still 1%', 'Widen the cap for this setup only', 'Use margin to buy even more shares'], 'The cap protects against gaps that jump straight past tight stops.'),
    q('N', 'reasoning', 'Why does a wider stop mean fewer shares under fixed-percentage risk?', 'Each share can lose more before the stop', ['Wide stops are charged higher fees', 'Brokers limit shares on wide stops', 'Wide stops make prices rise faster'], 'Dividing the same dollar risk by a bigger per-share risk gives fewer shares.'),
    q('N', 'reasoning', 'Why do cool-down rules cut size after losses rather than raise it?', 'Raising size to recover deepens a losing run', ['A run of losses always means the next trade wins', 'Smaller size guarantees the next win', 'Brokers lower limits after losses'], 'Sizing up to win back losses is a common way small drawdowns become big ones.')
  ]
},
{
  title: 'Routines and Checklists', level: 'Applied', minutes: 5,
  objectives: ['Build a pre-trading routine.', 'Use a pre-trade checklist.', 'End the day with a short review.'],
  intro: 'Rules only help if you apply them the same way every time. Routines and checklists turn a plan into habits, so you rely less on willpower when markets move fast.',
  sections: [
    {h: 'Before and during trading', blocks: [
      {p: 'A **pre-trading routine** might take 15 minutes: check the calendar for earnings reports and economic releases, review open positions and their stops, check how close you are to your loss limits, and list the few shares that might trigger today with their exact levels. During the session, a **pre-trade checklist** is the last gate before an order: are all entry conditions met, are the stop and target written, is the size calculated from the rule, is the position under the cap, and is there any event in the holding period? Pilots and surgeons use checklists for the same reason traders do: skilled people still skip steps under pressure.'},
      {table: {head: ['When', 'Task', 'Time'], rows: [['Before', 'Calendar and events', '5 min'], ['Before', 'Open trades and limits', '5 min'], ['Before', 'Watchlist with levels', '5 min'], ['Each trade', 'Pre-trade checklist', '1 min'], ['After', 'Journal and review', '10 min']]}}
    ]},
    {h: 'After trading', blocks: [
      {p: 'An end-of-day routine closes the loop. Record every trade in your journal while the details are fresh. Mark any rule you broke, even if the trade made money; a profitable rule break is still a rule break and tends to cost money later. Check total risk for the next day and whether any limit was approached. Finally, note one thing to do better tomorrow. The whole routine might take ten minutes. Routines feel slow at first, but they become quicker with practice, and they make your behaviour consistent enough that your records really test the plan rather than your mood.'},
      chk('Your routine has 3 tasks of 5 minutes before trading and a 10-minute review after. What is the daily total?', '25 minutes', ['15 minutes', '20 minutes', '18 minutes'], ['That leaves out the review.', 'That counts only two morning tasks.', 'That adds 3, 5 and 10.'], 'Morning tasks take 3 × 5 = 15 minutes; add the 10-minute review for 25.')
    ]}
  ],
  terms: [['Pre-trading routine', 'Fixed steps completed before the session.'], ['Pre-trade checklist', 'The final yes-or-no list before placing an order.'], ['Rule break', 'Any trade that did not follow the written plan.']],
  recap: ['Prepare with a short fixed routine.', 'Check every order against a checklist.', 'Review each day and mark rule breaks.'],
  sources: [SRC.orders, SRC.risk],
  quiz: [
    q('F', 'concept', 'When is a pre-trade checklist used?', 'Just before placing each order', ['Once a year when filing taxes', 'Only after a trade has closed', 'Only when a trade has lost money'], 'The checklist is the last gate between the plan and the order.'),
    q('F', 'concept', 'Which task belongs in a pre-trading routine?', 'Checking the calendar for earnings dates', ['Placing all orders before reading any of the news', 'Raising loss limits for the day ahead', 'Deleting yesterday’s journal entries'], 'Knowing upcoming events helps avoid trades with hidden event risk.'),
    c('A', 'Your checklist has 6 items and takes 10 seconds each. How many seconds is that?', 'product', [6, 10], 'int', [16, 600, 66], ok => `Multiply items by time each: 6 × 10 = ${ok} seconds per trade.`),
    c('A', 'You followed every rule on 17 of 20 trades. What share followed the rules?', 'pctOf', [17, 20], 'pct1', [17, 15, 117.6], ok => `Divide rule-following trades by all trades: 17 ÷ 20 = ${ok}.`),
    q('A', 'scenario', 'A trade broke your size rule but made $400. How should the review record it?', 'As a rule break, despite the profit', ['As a success, since it made money', 'Leave it out to keep records clean', 'As proof the size rule is too strict'], 'Profitable rule breaks still erode the habits that protect you later.'),
    q('A', 'scenario', 'You are rushed and want to skip the checklist for one obvious trade. What fits?', 'Use it anyway; rushed moments need it most', ['Skip it, since the trade is so obvious', 'Do the checklist later, after the order has filled', 'Skip it and halve the size instead'], 'Checklists exist because skilled people skip steps under pressure.'),
    q('N', 'reasoning', 'Why do professions like flying use checklists despite skilled staff?', 'Skilled people still skip steps under pressure', ['Checklists are only for beginners', 'Regulators ban skilled staff from memory', 'Checklists make tasks take no time'], 'Checklists guard against lapses that skill alone cannot prevent.'),
    q('N', 'reasoning', 'How do routines make your records a better test of the plan?', 'They keep behaviour consistent day to day', ['They make every recorded trade profitable', 'They let you skip writing a journal', 'They remove all randomness from prices'], 'With consistent behaviour, results reflect the rules rather than your mood.')
  ]
},
{
  title: 'Expectancy', level: 'Applied', minutes: 5,
  objectives: ['Define expectancy.', 'Calculate expectancy from win rate and average results.', 'Explain why win rate alone misleads.'],
  intro: 'A plan can lose more often than it wins and still make money, or win most of the time and still lose. Expectancy combines how often you win with how much you win and lose, to show what a plan earns per trade on average.',
  sections: [
    {h: 'The calculation', blocks: [
      {p: '**Expectancy** is the average result per trade. It is found as: (win rate × average win) − (loss rate × average loss). Suppose a plan wins 40% of trades with an average win of $300, and loses 60% with an average loss of $150. Expectancy is 0.40 × 300 − 0.60 × 150 = 120 − 90 = $30 per trade. Over 100 similar trades that would be about $3,000 before costs, though real results vary a lot around the average. Expectancy can also be written in **R**, where 1R is the planned risk per trade: with wins averaging 2R and losses 1R, the same plan earns 0.40 × 2 − 0.60 × 1 = 0.2R per trade.'},
      {table: {head: ['Plan', 'Win rate', 'Avg win', 'Avg loss', 'Expectancy'], rows: [['A', '40%', '$300', '$150', '+$30'], ['B', '70%', '$100', '$300', '−$20'], ['C', '50%', '$200', '$200', '$0 before costs']]}}
    ]},
    {h: 'Why win rate misleads', blocks: [
      {p: 'Plan B in the table wins 70% of the time, which feels great, but its losses are three times its wins, so it loses $20 per trade on average. Plan A loses more often than it wins, which feels bad, but it makes money. This is why many plans cut losses quickly and let some winners run. Costs matter too: Plan C breaks even before costs, so with $10 of costs per trade it loses money. Expectancy from a small sample is very uncertain; ten trades can easily show a positive number for a losing plan. Treat early figures as rough, and keep collecting results under the same rules.'},
      chk('A plan wins 50% of trades, with average wins of $240 and average losses of $160. What is the expectancy?', '$40 per trade', ['$80 per trade', '$200 per trade', '−$40 per trade'], ['That is the gap between win and loss sizes, not weighted.', 'That averages win and loss sizes, ignoring the sign of losses.', 'That swaps the win and loss sizes.'], '0.5 × 240 − 0.5 × 160 = 120 − 80 = $40 per trade on average.')
    ]}
  ],
  terms: [['Expectancy', 'The average result per trade over many trades.'], ['Win rate', 'The share of trades that make money.'], ['R', 'The planned risk on a trade, used as a unit.']],
  recap: ['Expectancy = win rate × avg win − loss rate × avg loss.', 'High win rates can still lose money.', 'Small samples give uncertain expectancy.'],
  sources: [SRC.risk],
  quiz: [
    q('F', 'concept', 'In a trading plan, what does expectancy tell you?', 'The average result per trade over many trades', ['The share of trades that make any profit at all', 'The largest single win you have made', 'The total fees paid in the past year'], 'Expectancy combines how often you win with how much wins and losses are.'),
    q('F', 'concept', 'Can a plan that wins only 40% of trades make money?', 'Yes, if its wins are much larger than losses', ['No, a plan must win most of its trades', 'No, a 40% win rate always loses money', 'Yes, but only if it trades every single day of the year'], 'Large wins can outweigh frequent small losses.'),
    c('A', 'A plan wins 60% of trades with an average win of $200. What is the win part of expectancy?', 'product', [0.6, 200], 'usd', [260, 80, 333], ok => `Multiply win rate by average win: 0.60 × 200 = ${ok}.`),
    c('A', 'The win part is $150 and the loss part is $110. What is the expectancy per trade?', 'diff', [150, 110], 'usd', [260, 130, 110], ok => `Subtract the loss part from the win part: 150 − 110 = ${ok} per trade.`),
    c('A', 'A plan earns 0.25R per trade and 1R is $200. What is expectancy in dollars?', 'product', [0.25, 200], 'usd', [800, 225, 25], ok => `Multiply R expectancy by the size of 1R: 0.25 × 200 = ${ok} per trade.`),
    q('A', 'scenario', 'A plan wins 75% of trades but loses $20 a trade on average. What is happening?', 'Its losses are much bigger than its wins', ['The win rate must have been worked out wrongly', 'Expectancy can’t be negative at 75%', 'The broker is charging the wrong fees'], 'A high win rate can hide a few large losses that outweigh many small wins.'),
    q('N', 'reasoning', 'Why can ten trades show positive expectancy for a losing plan?', 'Small samples vary widely by chance', ['Ten trades always give exact results', 'Losing plans can’t show any profit', 'Expectancy ignores the trades taken'], 'A few lucky trades can swing a small sample, hiding the plan’s real average.'),
    q('N', 'reasoning', 'Why does a break-even plan before costs lose money in practice?', 'Costs on every trade push it below zero', ['Costs are only charged on wins', 'Break-even plans earn interest', 'Costs are always refunded later'], 'Fees and spreads are paid on every trade, so zero before costs is negative after.')
  ]
},
{
  title: 'Keeping a Trading Journal', level: 'Applied', minutes: 5,
  objectives: ['Record the key fields for each trade.', 'Note reasons and emotions as well as numbers.', 'Use the journal to find patterns.'],
  intro: 'A trading journal is the record that tells you whether your plan works and whether you follow it. It turns each trade, win or loss, into information you can learn from.',
  sections: [
    {h: 'What to record', blocks: [
      {p: 'For every trade, record the **numbers**: date, share, setup, entry, stop, target, size, exit, result in dollars and in R, and costs. Then record the **reasons**: why the trade met your rules, and a screenshot or note of the chart. Finally, record the **behaviour**: did you follow every rule, and how did you feel before, during and after? The last part may seem soft, but it is often the most useful. Many traders find that their worst trades share a mood, such as boredom, frustration after a loss or overconfidence after a big win. Writing it down soon after the trade, not days later, keeps it honest.'},
      {table: {head: ['Field', 'Example'], rows: [['Setup', 'Range breakout'], ['Entry / stop / target', '$45.20 / $43.90 / $49'], ['Result', '+$380, +1.9R'], ['Rules followed?', 'Yes'], ['Mood before', 'Calm'], ['Note', 'Took half at target, trailed rest']]}}
    ]},
    {h: 'Finding patterns', blocks: [
      {p: 'After 20 or 30 trades, the journal starts to show patterns. Sort by setup to see which one has the best expectancy. Sort by rule-following to compare trades that kept the rules with those that broke them; for many traders, rule breaks have clearly worse results. Sort by time of day or mood. These patterns are clues, not proof, since samples are small, but they point to what to change. A journal also protects against selective memory: big wins are easy to recall, while the many small losses fade. In TradeQuest, the trade history gives you the numbers; add reasons and feelings in your own notes.'},
      chk('12 rule-following trades averaged +0.4R; 8 rule breaks averaged −0.6R. What is the total?', '0R', ['−0.2R', '+4.8R', '−4.8R'], ['That averages the two figures, ignoring how many trades each has.', 'That counts only the rule-following trades.', 'That counts only the rule breaks.'], '12 × 0.4 = 4.8R and 8 × −0.6 = −4.8R; together they total 0R.')
    ]}
  ],
  terms: [['Trading journal', 'A record of each trade’s numbers, reasons and behaviour.'], ['R multiple', 'A result divided by the planned risk.'], ['Selective memory', 'Recalling wins more easily than losses.']],
  recap: ['Record numbers, reasons and behaviour.', 'Write entries soon after each trade.', 'Sort the journal to find patterns.'],
  sources: [SRC.risk, SRC.orders],
  quiz: [
    q('F', 'concept', 'Which three kinds of information belong in a trading journal?', 'Numbers, reasons and behaviour', ['Only the dollar result of each trade', 'Only the trades that made a profit', 'Only the news stories from the day'], 'All three are needed to judge both the plan and how you followed it.'),
    q('F', 'concept', 'When is the best time to write a journal entry?', 'Soon after the trade, while details are fresh', ['At the end of the year, all at once in one sitting', 'Only after a big win or a big loss', 'Before the trade, guessing the result'], 'Prompt entries avoid memory bending the reasons and feelings.'),
    c('A', 'A trade made $450 with planned risk of $150. What is the result in R?', 'ratio', [450, 150], 'num1', [0.3, 300, 600], ok => `Divide the result by the planned risk: 450 ÷ 150 = ${ok}R.`),
    c('A', 'You lost $90 on a trade with planned risk of $120. What share of 1R did you lose?', 'pctOf', [90, 120], 'pct1', [133.3, 30, 90], ok => `Divide the loss by the planned risk: 90 ÷ 120 = ${ok} of 1R.`),
    q('A', 'scenario', 'Your journal shows most big losses came after two earlier losses that day. What fits?', 'Add a rule to stop after two losses a day', ['Ignore it, since losses are random', 'Trade bigger after two losses to recover the money', 'Stop keeping the journal for a while'], 'The journal has found a pattern a simple rule can address.'),
    q('A', 'scenario', 'You remember last month as great, but the journal shows a small loss. What fits?', 'Trust the journal over your memory', ['Trust your memory, since it felt great', 'Delete the losing trades from the journal', 'Assume the journal has an error in it'], 'Selective memory favours big wins; the journal counts every trade.'),
    q('N', 'reasoning', 'Why record your mood for each trade?', 'Bad trades often share a mood you can spot', ['Brokers ask for mood on every trade', 'Moods can predict share prices', 'It replaces recording the numbers'], 'Patterns such as frustration or boredom often explain rule breaks.'),
    q('N', 'reasoning', 'Why are journal patterns from 20 trades clues rather than proof?', 'Small samples can show patterns by chance', ['Twenty trades are always enough to prove a pattern', 'Journals can’t be sorted by setup', 'Patterns only appear after a year'], 'Chance plays a big role in small samples, so patterns need more data.')
  ]
},
{
  title: 'Reviewing and Changing Rules', level: 'Applied', minutes: 5,
  objectives: ['Schedule regular plan reviews.', 'Change one rule at a time.', 'Separate bad luck from bad rules.'],
  intro: 'A plan should improve over time, but changing rules after every loss makes it impossible to learn anything. This lesson covers when and how to change a plan carefully.',
  sections: [
    {h: 'Scheduled reviews', blocks: [
      {p: 'Review the plan on a **schedule**, such as monthly or every 30 trades, not after each painful loss. At the review, look at the journal: expectancy by setup, how often each rule was followed, and how results differed when it wasn’t. Ask two separate questions. First, did I follow the plan? If not, the fix is discipline, not new rules. Second, when I did follow it, did it work? Only that question tells you about the rules themselves. A single loss, or even several, can happen with a good plan, just as a coin can land tails five times in a row. Judge rules by many trades, not by the last one.'},
      {table: {head: ['Finding', 'Likely cause', 'Response'], rows: [['Rules often broken', 'Discipline', 'Simplify, add checklist'], ['Rules followed, poor results over many trades', 'Weak rules', 'Change one rule'], ['A few recent losses', 'Normal variation', 'Keep going'], ['Hit maximum drawdown', 'Plan or market shift', 'Stop and full review']]}}
    ]},
    {h: 'One change at a time', blocks: [
      {p: 'When a change is justified, make **one change at a time** and write it down with the date. If you change the entry rule, the stop and the size together, you cannot tell which change helped or hurt. After the change, collect another batch of trades before judging it. Some traders test a new rule on paper first, recording what it would have done alongside their real trades. Keep an archive of old versions of the plan, so you can see how it has developed. Avoid changes that simply fit the last few trades; a rule tuned to recent losses often fails on the next ones.'},
      chk('30 trades earned +0.1R each; 30 under a new stop rule earned +0.25R each. What is the total gain?', '4.5R', ['0.15R', '7.5R', '3R'], ['That is the per-trade change, not the total.', 'That is the new total, not the gain.', 'That is the old total.'], 'Old total 30 × 0.1 = 3R; new 30 × 0.25 = 7.5R; gain 7.5 − 3 = 4.5R.')
    ]}
  ],
  terms: [['Scheduled review', 'A plan check at set times, not after each loss.'], ['Normal variation', 'Swings in results that happen by chance.'], ['Plan version', 'A dated copy of the rules in use.']],
  recap: ['Review on a schedule, not after each loss.', 'Separate discipline problems from rule problems.', 'Change one rule at a time and date it.'],
  sources: [SRC.risk, SRC.guide],
  quiz: [
    q('F', 'concept', 'When should a trading plan usually be reviewed?', 'On a set schedule, such as monthly', ['Right after every single losing trade', 'Only after a very large win', 'Whenever the market feels risky'], 'Scheduled reviews judge rules on many trades, not one painful loss.'),
    q('F', 'concept', 'Why change only one rule at a time?', 'So you can tell what the change did', ['Brokers allow only one change a year', 'Several changes always cancel out', 'Rules can only be changed one way'], 'Changing several rules at once hides which change caused the result.'),
    c('A', 'You followed your rules on 21 of 30 trades. What share is that?', 'pctOf', [21, 30], 'pct1', [21, 9, 142.9], ok => `Divide rule-following trades by all trades: 21 ÷ 30 = ${ok}.`),
    c('A', 'Your review is every 30 trades and you have done 18. How many remain until review?', 'diff', [30, 18], 'int', [48, 18, 30], ok => `Subtract trades done from the review point: 30 − 18 = ${ok} trades.`),
    q('A', 'scenario', 'You lost three trades in a row while following every rule. What fits?', 'Keep going; check it at the scheduled review', ['Rewrite the entry rule straight away', 'Change the entry, stop and size rules all at once', 'Double size to win the losses back'], 'A short losing run is normal variation, not proof the rules are wrong.'),
    q('A', 'scenario', 'Your review shows rules were broken on 40% of trades. What is the likely fix?', 'Better discipline, such as a simpler checklist', ['Brand new rules to replace every one of the old ones', 'Bigger sizes to make the rules pay off', 'Fewer journal entries to save time'], 'If rules aren’t followed, the problem is behaviour, not rule design.'),
    q('N', 'reasoning', 'Why is a rule tuned to the last few losses risky?', 'It fits chance events that may not repeat', ['Rules can only be tuned once a year', 'Recent losses always repeat exactly', 'Tuning makes rules impossible to follow'], 'Fitting rules to a small recent sample often fails on the next trades.'),
    q('N', 'reasoning', 'Why keep dated versions of your plan?', 'To link results to the rules in use then', ['Regulators audit old trading plans', 'Old versions earn extra interest', 'Dates make rules legally binding'], 'Versions let you compare periods and see what each change did.')
  ]
},
{
  title: 'Practice: Write Your Plan', level: 'Applied', minutes: 5,
  objectives: ['Write a one-page plan for practice trading.', 'Follow it for a set of practice trades.', 'Review results and rule-following.'],
  intro: 'In this practice, you will write a one-page trading plan for the TradeQuest practice account, follow it for a batch of simulated trades and review what happened, using the tools from this unit.',
  sections: [
    {h: 'Write the plan', blocks: [
      {p: 'Write one page covering: your goal (for example, “follow the plan on 20 practice trades”); the shares you will trade; one setup, such as range breakouts; entry conditions as yes-or-no checks; stop, target and time exits; risk of 0.5% to 1% of the practice account per trade; a position cap; a daily loss limit; a maximum number of trades per day; and a pause rule after losses. Practice trades in TradeQuest are long only and use market orders, so write your stop and target as levels you will act on yourself. Date the plan and keep it where you can see it while trading.'},
      {table: {head: ['Section', 'Your rule'], rows: [['Goal', 'Follow the plan on 20 trades'], ['Setup', 'Range breakout'], ['Entry', 'Close above range + volume ≥ 1.5×'], ['Exits', 'Stop in range, target, 10-day limit'], ['Size', '1% risk, cap 20%'], ['Limits', '2% daily loss, 3 trades a day']]}}
    ]},
    {h: 'Trade and review', blocks: [
      {p: 'Take the next 20 practice trades that meet the plan, and only those. For each, journal the numbers, reasons and behaviour, and mark whether every rule was followed. Add estimated costs of $5 a trade. At the end, work out your rule-following rate, the expectancy in R for rule-following trades, and the same for any rule breaks. Then hold a review: is the main problem discipline or the rules? Change at most one rule, date the new version and start the next batch. Simulated prices move quickly and samples are small, so the aim is to practise the process, not to judge a strategy.'},
      chk('After 20 practice trades, 14 wins averaged +1.2R and 6 losses averaged −1R. What is the expectancy per trade?', '+0.54R', ['+0.2R', '+1.08R', '+0.84R'], ['That subtracts the average loss from the average win.', 'That totals wins and losses, then divides by 10.', 'That leaves out the losses.'], 'Win part 0.7 × 1.2 = 0.84R; loss part 0.3 × 1 = 0.3R; 0.84 − 0.3 = +0.54R.')
    ]}
  ],
  terms: [['One-page plan', 'A short written plan you can follow and check.'], ['Batch', 'A fixed set of trades judged together.'], ['Rule-following rate', 'The share of trades that kept every rule.']],
  recap: ['Write one dated page of rules.', 'Trade a batch under the same rules.', 'Review discipline first, then the rules.'],
  sources: [SRC.orders, SRC.risk],
  quiz: [
    q('F', 'concept', 'What is a batch of practice trades?', 'A fixed set of trades judged together', ['A single trade split into smaller orders', 'A group of shares bought on one day', 'A list of trades the broker suggests'], 'Judging a batch reduces the noise of single results.'),
    q('F', 'concept', 'How should exits be handled in TradeQuest practice?', 'Write levels and act on them yourself', ['Place stop orders inside the app', 'Ask the app to sell automatically at your target', 'Skip exits since trades are simulated'], 'Practice trades use market orders, so you carry out the written exits.'),
    c('A', 'A practice account of $100,000 risks 0.75% per trade. What is the dollar risk?', 'share', [100000, 0.75], 'usd', [7500, 75, 1333], ok => `Take 0.75% of $100,000: 100,000 × 0.0075 = ${ok}.`),
    c('A', 'You made 20 practice trades at an estimated $5 each. What would costs total?', 'product', [20, 5], 'usd', [25, 4, 1000], ok => `Multiply trades by the cost: 20 × $5 = ${ok} in total.`),
    c('A', 'You kept every rule on 16 of 20 practice trades. What is your rule-following rate?', 'pctOf', [16, 20], 'pct1', [16, 20, 125], ok => `Divide rule-following trades by all trades: 16 ÷ 20 = ${ok}.`),
    q('A', 'scenario', 'Halfway through the batch, you want to change your stop rule after two losses. What fits?', 'Finish the batch, then review at the end', ['Change it now and keep counting the batch', 'Change every rule to start completely fresh', 'Drop the two losses from the records'], 'Changing rules mid-batch mixes two plans in one set of results.'),
    q('N', 'reasoning', 'Why is the aim of this practice the process, not the profit?', 'Simulated prices and small samples say little', ['Profits in practice trading are always exactly zero', 'Processes are graded by the broker', 'Profit can’t be measured in practice'], 'A small simulated batch tests habits far better than it tests a strategy.'),
    q('N', 'reasoning', 'Why compare results of rule-following trades and rule breaks?', 'It shows what breaking rules costs you', ['Rule breaks are always more profitable', 'The app requires the comparison', 'Rule breaks can’t be measured in R'], 'Seeing the gap in results is a strong reason to keep the rules.')
  ]
}
];

const exam = [
  x(1, 'F', 'concept', 'Which question does the size part of a trading plan answer?', 'How much may this trade risk?', ['Which shares are worth watching?', 'When should I enter the trade?', 'What do friends think of it?'], 'The size section sets how much of the account each trade may lose.'),
  xc(1, 'A', 'A plan risks 1% of an $80,000 account per trade. What is the limit per trade?', 'share', [80000, 1], 'usd', [8000, 80, 1600], ok => `Take 1% of $80,000: 80,000 × 0.01 = ${ok} per trade.`),
  xc(2, 'A', 'Your account is $35,000 with a 2% daily loss limit. What is the limit in dollars?', 'share', [35000, 2], 'usd', [70, 7000, 3500], ok => `Take 2% of $35,000: 35,000 × 0.02 = ${ok} for the day.`),
  x(2, 'N', 'reasoning', 'Why can a fixed profit target hurt a trader’s results?', 'It can push you into trades the plan rejects', ['Profit targets are banned by brokers', 'Targets make prices fall on purpose', 'Targets stop you from using stops'], 'Chasing a number leads to forcing trades when nothing fits the rules.'),
  x(3, 'F', 'concept', 'What should happen if any entry condition is not met?', 'No trade is taken', ['A smaller trade is taken', 'The condition is ignored', 'The trade waits one hour'], 'Entry rules work only when a single no means no trade.'),
  xc(3, 'A', 'Entry $52, stop $50.40, target $56.80. What is the reward-to-risk ratio?', 'ratio', [4.8, 1.6], 'num1', [0.3, 6.4, 4.8], ok => `Reward is $4.80 and risk $1.60: 4.80 ÷ 1.60 = ${ok} to 1.`),
  x(4, 'F', 'concept', 'What does a trailing stop do?', 'Rises as price moves in your favour', ['Falls further down whenever the price drops', 'Stays fixed at the entry price', 'Sells at a set time each day'], 'Trailing stops lock in part of a gain as the trade moves your way.'),
  x(4, 'A', 'scenario', 'Price is near your stop and you feel sure it will bounce. What does your plan say?', 'Leave the stop where it is', ['Lower the stop a little further', 'Cancel the stop until it bounces', 'Buy more shares near the stop'], 'Stops move only toward profit under a one-way stop rule.'),
  xc(5, 'A', 'You risk $180 with a stop $1.20 below entry. How many shares fit?', 'ratio', [180, 1.2], 'int', [216, 179, 1500], ok => `Divide dollar risk by risk per share: 180 ÷ 1.20 = ${ok} shares.`),
  xc(5, 'A', 'A $40,000 account caps positions at 25%. What is the largest position value?', 'share', [40000, 25], 'usd', [1000, 30000, 4000], ok => `Take 25% of $40,000: 40,000 × 0.25 = ${ok} in one share at most.`),
  x(6, 'F', 'concept', 'What is the purpose of an end-of-day review?', 'To record trades and mark any rule breaks', ['To place tomorrow’s orders at random', 'To raise the next day’s loss limit after a bad day', 'To delete trades that lost money'], 'Daily reviews close the loop while details are still fresh.'),
  x(6, 'N', 'reasoning', 'Why mark a profitable trade that broke a rule as a rule break?', 'Rewarded rule breaks tend to repeat and cost later', ['Profits must be reported as breaks', 'Rule breaks never make money', 'The app deletes profitable breaks'], 'Treating it as success trains the habit the rule was meant to stop.'),
  xc(7, 'A', 'A plan wins 45% of trades with an average win of $400. What is the win part of expectancy?', 'product', [0.45, 400], 'usd', [445, 220, 889], ok => `Multiply win rate by average win: 0.45 × 400 = ${ok}.`),
  x(7, 'N', 'reasoning', 'Why can a plan that wins 70% of trades still lose money?', 'Its few losses may be much larger than its wins', ['A 70% win rate always makes money over time', 'Wins are taxed more than losses', 'Losses don’t count after a win'], 'Expectancy depends on sizes as well as how often you win.'),
  xc(8, 'A', 'A trade made $360 with planned risk of $120. What is the result in R?', 'ratio', [360, 120], 'num1', [0.3, 240, 480], ok => `Divide the result by the planned risk: 360 ÷ 120 = ${ok}R.`),
  x(8, 'A', 'scenario', 'Your journal shows most rule breaks happened late in the day. What fits?', 'Add a rule to stop trading earlier', ['Trade more late in the day to practise', 'Ignore it, as timing can’t matter', 'Stop writing the time of each trade'], 'A journal pattern can point to a simple, targeted rule.'),
  x(9, 'F', 'concept', 'In a plan review, what should you check first?', 'Whether you actually followed the plan', ['Whether the market went up overall', 'Whether friends made more money', 'Whether fees could be avoided'], 'If rules weren’t followed, results say nothing about the rules.'),
  xc(9, 'A', 'You followed your rules on 27 of 30 trades. What share is that?', 'pctOf', [27, 30], 'pct1', [27, 10, 111.1], ok => `Divide rule-following trades by all trades: 27 ÷ 30 = ${ok}.`),
  x(10, 'F', 'concept', 'In practice trading, what should you do before changing a rule?', 'Finish the batch and review it', ['Change it after the next loss', 'Change all the rules together', 'Change it whenever you feel unsure'], 'Finishing the batch keeps each set of results tied to one plan.'),
  x(10, 'N', 'reasoning', 'Why judge a practice plan on a full batch, not single trades?', 'One trade’s result is mostly chance', ['Single trades can’t be journaled in TradeQuest', 'Batches always show a profit', 'The app only counts batches'], 'A batch of trades under one plan gives steadier evidence than any single result.')
];

module.exports = {unit: 66, tier: 'compact', status: 'complete', title: 'Trading Plans and Rules', lessons, exam, sources: SRC};
