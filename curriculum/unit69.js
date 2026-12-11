/* Unit 69: Trading Psychology and Discipline (compact tier, plain-language standard). Trading block (61–69).
   Facts checked 2026-12-11 against sources already verified for earlier units:
   - Higher potential return comes with higher risk; know your risk tolerance (Investor.gov, Risk and return;
     Investor.gov, Beginners' Guide to Asset Allocation).
   - Stop orders become market orders when triggered (Investor.gov, Types of Orders).
   Source gap: no behavioural-finance or trading-psychology source is in the library (see Unit 58). Emotions such as
   fear, greed, FOMO and tilt are taught qualitatively as common experiences, with practical safeguards; no study
   results or statistics about traders are quoted. Probability examples are simple arithmetic. All figures are
   fictional. */
const {pick} = require('./sources');
const {q, x, c, xc, chk} = require('./compact');
const SRC = pick('risk', 'guide', 'orders');

const lessons = [
{
  title: 'Emotions and Trading', level: 'Foundational', minutes: 5,
  objectives: ['Explain why emotions affect trading decisions.', 'Name the emotions traders feel most.', 'Notice emotions without acting on them.'],
  intro: 'Trading mixes money, uncertainty and fast feedback, which stirs strong feelings. This unit looks at how emotions push traders away from their plans, and at practical ways to stay disciplined.',
  sections: [
    {h: 'Why trading feels so intense', blocks: [
      {p: 'When money is at risk and prices change every second, your body reacts as if to a threat: heart rate rises, attention narrows and decisions speed up. That reaction is useful for running from danger, but not for weighing probabilities. The emotions traders report most are **fear** of losing, **greed** for more gain, **hope** that a losing trade will come back, **regret** over missed or closed trades, and **frustration** after losses. None of these is wrong to feel. The problem comes when they decide what you do, instead of your plan. Unit 58 covered biases in investing; this unit focuses on the short-term pressures of active trading.'},
      {table: {head: ['Emotion', 'Typical urge', 'Plan-based response'], rows: [['Fear', 'Sell too early', 'Follow the exit rules'], ['Greed', 'Size up, hold too long', 'Fixed risk, planned targets'], ['Hope', 'Remove the stop', 'Stops only move toward profit'], ['Regret', 'Chase a missed move', 'Wait for the next setup'], ['Frustration', 'Trade to win it back', 'Pause after losses']]}}
    ]},
    {h: 'Noticing, not obeying', blocks: [
      {p: 'A useful skill is simply **noticing** an emotion and naming it: “I feel scared this will keep falling” or “I want to win back that loss”. Naming a feeling creates a small gap between the feeling and the action, which is where your plan can step in. Many traders rate their emotional state from 1 to 5 before each session and before each trade, and record it in their journal. Over time this shows which states lead to good or bad decisions. The aim is not to become emotionless, which is impossible, but to make sure decisions come from rules written in a calm moment.'},
      chk('Of 10 rated trades, the 4 rated “frustrated” lost $520 in total. What was their average loss?', '$130', ['$52', '$520', '$208'], ['That divides by all 10 trades, not the 4.', 'That is the total, not the average.', 'That divides by 2.5 instead of 4.'], 'Divide the total loss by the 4 frustrated trades: 520 ÷ 4 = $130.')
    ]}
  ],
  terms: [['Fear', 'The urge to escape a possible loss, often by exiting early.'], ['Greed', 'The urge for more gain, often by sizing up or holding too long.'], ['Noticing', 'Naming a feeling before acting on it.']],
  recap: ['Money and uncertainty trigger strong feelings.', 'Emotions are normal; obeying them is the risk.', 'Name feelings so the plan can step in.'],
  sources: [SRC.risk, SRC.guide],
  quiz: [
    q('F', 'concept', 'Which emotion most often leads traders to remove a stop on a losing trade?', 'Hope', ['Boredom about the market', 'Calm confidence in the plan', 'Satisfaction after a win'], 'Hope that a loser will come back tempts traders to drop their stops.'),
    q('F', 'concept', 'What is the aim of managing emotions in trading?', 'Decisions come from the plan, not feelings', ['Feeling no emotions at all while you are trading', 'Trading only on days you feel happy', 'Letting strong feelings guide each trade'], 'Feelings are normal; the goal is to keep them from overriding rules.'),
    c('A', 'You rated 20 trades; 6 were rated “anxious”. What share is that?', 'pctOf', [6, 20], 'pct1', [6, 14, 333.3], ok => `Divide anxious trades by all trades: 6 ÷ 20 = ${ok}.`),
    c('A', 'Trades rated “calm” earned $900 over 12 trades. What is the average per trade?', 'ratio', [900, 12], 'usd', [912, 10800, 888], ok => `Divide the total by the trades: 900 ÷ 12 = ${ok} per trade.`),
    q('A', 'scenario', 'A trade drops toward your stop and you feel panic. What fits?', 'Name the feeling and let the stop do its job', ['Sell everything at once before the stop is hit', 'Cancel the stop until the panic passes', 'Buy more to lower your average price'], 'The stop was set calmly; panic is a poor guide to a better exit.'),
    q('A', 'scenario', 'Your journal shows bad trades cluster on days you rated yourself “stressed”. What fits?', 'Trade smaller or not at all on those days', ['Trade more on stressed days to help yourself relax', 'Stop rating your mood in the journal', 'Ignore it, since moods are random'], 'If a state predicts poor decisions, reduce exposure when it appears.'),
    q('N', 'reasoning', 'Why does naming an emotion help a trader?', 'It creates a gap where the plan can step in', ['It makes the emotion vanish at once', 'It changes the share price slightly in your favour', 'It replaces the need for a trading plan'], 'A short pause between feeling and acting lets written rules take over.'),
    q('N', 'reasoning', 'Why do fast price changes make emotions stronger?', 'Rapid feedback feels like an urgent threat', ['Fast-moving prices are always falling prices', 'Brokers add pressure on fast days', 'Slow prices have no risk of loss'], 'Quick swings in money at risk trigger a stress response that speeds decisions.')
  ]
},
{
  title: 'Fear and Greed', level: 'Foundational', minutes: 5,
  objectives: ['Describe how fear and greed distort exits.', 'Link fear and greed to cutting winners and holding losers.', 'Use planned exits to counter both.'],
  intro: 'Fear and greed pull in opposite directions, but they often combine into the same costly habit: taking small profits quickly and letting losses grow. Planned exits are the main defence against both.',
  sections: [
    {h: 'How they distort exits', blocks: [
      {p: 'With a winning trade, **fear** says “take it before it disappears”, so traders sell at the first small gain, well before the target. With a losing trade, **hope** and the dislike of admitting a loss say “wait, it will come back”, so they hold past the stop. **Greed** can also show up on winners, by holding far past the target hoping for more, or by adding to a position that has already run. The combined result is small wins and large losses, which can make a plan with a good win rate lose money overall, as the expectancy lesson in Unit 67 showed.'},
      {table: {head: ['Situation', 'Emotional urge', 'Planned action'], rows: [['Small gain', 'Grab it now', 'Hold to target or trailing stop'], ['Near stop', 'Give it room', 'Let the stop fill'], ['Past target', 'Hold for more', 'Take planned partial profit'], ['Big run', 'Add more', 'Only if the plan allows']]}}
    ]},
    {h: 'Pre-commitment', blocks: [
      {p: 'The best defence is **pre-commitment**: deciding exits before entering and, where possible, placing the orders straight away. A stop order and a limit order at the target mean the exits happen without a fresh decision under pressure. Where a plan uses trailing stops or partial exits, write the exact rule, such as “sell half at the target and trail the rest under each new swing low”. Then, during the trade, your only job is to check that the orders are in place. Many traders find it helps to look at open trades less often, since each glance invites a new emotional decision.'},
      chk('You planned a $3 target but sold at +$1 out of fear on 200 shares. How much planned profit did you give up?', '$400', ['$200', '$600', '$800'], ['That is the profit you took, not what you gave up.', 'That is the full planned profit.', 'That uses a $4 gap per share.'], 'You gave up $2 a share: 3 − 1 = $2; 2 × 200 = $400.')
    ]}
  ],
  terms: [['Pre-commitment', 'Deciding and placing exits before emotions arise.'], ['Cutting winners', 'Selling gains early out of fear.'], ['Holding losers', 'Keeping losing trades past the stop out of hope.']],
  recap: ['Fear cuts winners; hope holds losers.', 'Small wins and big losses can sink a plan.', 'Place exit orders when you enter.'],
  sources: [SRC.orders, SRC.risk],
  quiz: [
    q('F', 'concept', 'What does fear often make traders do with a winning trade?', 'Sell well before the target', ['Hold it far past the planned target', 'Add more shares at higher prices', 'Remove the stop order from the trade'], 'Fear of losing a gain leads to taking small profits too early.'),
    q('F', 'concept', 'What is pre-commitment in trading?', 'Deciding and placing exits before entering', ['Promising a friend you will make money', 'Paying a broker in advance before placing any order', 'Agreeing to trade every single day'], 'Exits decided in advance remove choices made under pressure.'),
    c('A', 'You planned a $4 target but sold at +$1.50 on 100 shares. What profit did you give up?', 'product', [2.5, 100], 'usd', [150, 400, 550], ok => `You gave up $2.50 a share: 2.50 × 100 = ${ok}.`),
    c('A', 'Your stop was $1.50 below entry but you held to a $4 loss on 150 shares. What was the extra loss?', 'product', [2.5, 150], 'usd', [225, 600, 375.5], ok => `The extra loss was $2.50 a share: 2.50 × 150 = ${ok}.`),
    q('A', 'scenario', 'A trade is up $0.40 toward a $3 target and you feel the urge to sell. What fits?', 'Let the target and stop orders work', ['Sell now to lock in something before it fades', 'Move the target closer to $0.50 instead', 'Cancel the stop since the trade is up'], 'Acting on the urge would cut the winner far short of the plan.'),
    q('A', 'scenario', 'You keep checking an open trade every minute and feel more anxious each time. What fits?', 'Check the orders are in, then look less often', ['Keep watching closely so you can catch every move', 'Close the trade to end the anxiety now', 'Add to the trade to feel more in control'], 'Each glance invites a new emotional decision the plan has already made.'),
    q('N', 'reasoning', 'Why can a plan with a high win rate still lose money when fear and hope take over?', 'Wins get cut small while losses grow large', ['High win rates always guarantee a profit overall', 'Fear only affects losing trades', 'Hope makes losses smaller over time'], 'Expectancy depends on the size of wins and losses as well as how often you win.'),
    q('N', 'reasoning', 'Why do orders placed at entry help more than intentions?', 'They act without a new decision under stress', ['Orders always guarantee the exact fill price you want', 'Intentions are banned by brokers', 'Orders stop prices from moving'], 'An order in place doesn’t depend on willpower when the moment comes.')
  ]
},
{
  title: 'FOMO and Chasing', level: 'Applied', minutes: 5,
  objectives: ['Define FOMO.', 'Explain how chasing raises risk.', 'Set rules for missed moves.'],
  intro: 'Fear of missing out, or FOMO, is the urge to jump into a move because others seem to be profiting. It leads traders to chase prices far beyond their planned entry, where risk is higher and reward lower.',
  sections: [
    {h: 'What chasing costs', blocks: [
      {p: '**FOMO** often starts with a share that has already risen sharply, perhaps with excited talk online. Buying it now, well above any planned entry, is called **chasing**. Chasing worsens the trade in two ways. First, if the stop stays at the same logical level, such as just below the breakout, the distance from entry to stop grows, so either the size must shrink or the risk grows. Second, the room to a sensible target shrinks, so reward-to-risk falls. A setup that was 3 to 1 at the planned entry can easily become worse than 1 to 1 after a chase.'},
      {table: {head: ['', 'Planned entry', 'Chased entry'], rows: [['Entry', '$50.40', '$53.00'], ['Stop', '$49.20', '$49.20'], ['Risk per share', '$1.20', '$3.80'], ['Target', '$54.00', '$54.00'], ['Reward-to-risk', '3 to 1', '0.26 to 1']]}}
    ]},
    {h: 'Rules for missed moves', blocks: [
      {p: 'Write a rule for missed moves, such as “if price is more than 1% beyond my trigger, I don’t enter; I wait for a retest or the next setup”. Accept that you will miss some big moves; every trader does, and the market offers new setups every week. Seeing other people’s gains online is a poor guide, since people share wins far more than losses. A helpful habit is to record missed moves in the journal with a note of what the plan said. Over time this shows that skipping chases costs less than it feels, and that the chases you did take often ended badly.'},
      chk('Planned entry $40.50, stop $39.60. You chase to $42.30. How much has risk per share grown?', '$1.80', ['$2.70', '$0.90', '$42.30'], ['That is the new total risk per share.', 'That is the original risk per share.', 'That is the chased price itself.'], 'Risk rose from $0.90 to $2.70 per share, an increase of 2.70 − 0.90 = $1.80.')
    ]}
  ],
  terms: [['FOMO', 'Fear of missing out on a move others seem to profit from.'], ['Chasing', 'Buying well beyond the planned entry after a move.'], ['Missed-move rule', 'A rule for what to do when price runs past your trigger.']],
  recap: ['Chasing widens risk and shrinks reward.', 'Set a maximum distance from the trigger.', 'Missing moves is normal and affordable.'],
  sources: [SRC.risk, SRC.orders],
  quiz: [
    q('F', 'concept', 'What is chasing in trading?', 'Buying well beyond the planned entry', ['Selling a share exactly at the target', 'Waiting patiently for a planned retest', 'Placing a stop order below the entry'], 'Chasing follows a move after it has happened, at a worse price.'),
    q('F', 'concept', 'What does FOMO stand for?', 'Fear of missing out', ['Fund of many options', 'First order, market open', 'Fixed order, managed online'], 'FOMO is the urge to join a move others seem to be profiting from.'),
    c('A', 'Entry $30.60, stop $29.80. You chase to $32.20. What is the new risk per share?', 'diff', [32.2, 29.8], 'usd2', [0.8, 1.6, 62], ok => `Subtract the stop from the chased entry: 32.20 − 29.80 = ${ok}.`),
    c('A', 'A chased trade has $2.40 risk and $1.20 reward per share. What is reward-to-risk?', 'ratio', [1.2, 2.4], 'num1', [2, 3.6, 1.2], ok => `Divide reward by risk: 1.20 ÷ 2.40 = ${ok} to 1.`),
    q('A', 'scenario', 'A share you watched broke out and is now 6% past your trigger. Your rule allows 1%. What fits?', 'Skip it and wait for a retest or next setup', ['Buy now at full size before it goes even higher', 'Buy now but move your stop much lower', 'Raise your rule’s limit to 6% for today'], 'The missed-move rule protects reward-to-risk from FOMO.'),
    q('A', 'scenario', 'Online posts show people making big gains on a share you don’t follow. What fits?', 'Ignore it unless it fits your plan', ['Buy some at once so you don’t miss out', 'Buy it and copy their exact trades', 'Buy double, since many people agree'], 'Shared gains are a biased sample and not a setup from your plan.'),
    q('N', 'reasoning', 'Why can online gains be a poor guide to a trade?', 'People share wins far more than losses', ['Online posts are all checked by market regulators', 'Every post shows exact trade details', 'Gains online are always made up'], 'The sample you see is tilted toward success stories.'),
    q('N', 'reasoning', 'Why does chasing usually shrink reward-to-risk?', 'Risk grows while room to the target shrinks', ['Chased trades have no stop at all', 'Targets rise automatically as you chase higher', 'Brokers charge more for chasing'], 'A higher entry moves you away from the stop and toward the target.')
  ]
},
{
  title: 'Revenge Trading and Tilt', level: 'Applied', minutes: 5,
  objectives: ['Define tilt.', 'Recognise early signs of revenge trading.', 'Use circuit breakers to stop the spiral.'],
  intro: 'After a painful loss, many traders feel an urgent need to win it back. This state, often called tilt, leads to rushed, oversized trades and can turn a bad day into a disastrous one.',
  sections: [
    {h: 'How the spiral works', blocks: [
      {p: '**Tilt** is a state where frustration or anger takes over decision-making. It often starts with a loss that feels unfair, such as a stop hit just before price turns, or a gap through a stop. The trader then wants to “get it back” quickly, which is **revenge trading**: taking trades that don’t fit the plan, often at bigger size. Each new loss deepens the frustration and the urge, and the spiral can wipe out weeks of careful gains in an afternoon. Early signs include trading faster than usual, skipping the checklist, raising size, and focusing on the money lost rather than the setup in front of you.'},
      {table: {head: ['Early sign', 'What it looks like'], rows: [['Speed', 'Several trades in minutes'], ['Skipped steps', 'No checklist, no written stop'], ['Size creep', 'Each trade bigger than the last'], ['Money focus', 'Thinking about the loss, not the setup'], ['Physical', 'Tense, hot, restless']]}}
    ]},
    {h: 'Circuit breakers', blocks: [
      {p: 'Because tilt clouds judgement, the defence must be mechanical, set in advance. Common **circuit breakers** are: a daily loss limit, after which trading stops; a rule to stop after a set number of losses in a row, such as three; a pause of 30 minutes or more after any loss larger than planned; and a rule that size can never rise after a loss. Some traders also write a short note to themselves for tilt moments, such as “The plan works over many trades. Today is one day. Stop.” Walking away from the screen is a valid strategy; the market will still be there tomorrow.'},
      chk('After a $200 loss, you double size twice and lose each time, at $400 then $800. What is the day’s total loss?', '$1,400', ['$800', '$1,200', '$600'], ['That is only the last trade.', 'That leaves out the first loss.', 'That leaves out the last trade.'], 'Add the three losses: 200 + 400 + 800 = $1,400, seven times the first loss.')
    ]}
  ],
  terms: [['Tilt', 'A state where frustration takes over decisions.'], ['Revenge trading', 'Trading to win back a loss quickly.'], ['Circuit breaker', 'A pre-set rule that stops trading.']],
  recap: ['Tilt starts with a loss that feels unfair.', 'Watch for speed, skipped steps and size creep.', 'Use mechanical stops for the trader, not just trades.'],
  sources: [SRC.risk],
  quiz: [
    q('F', 'concept', 'What is tilt in trading?', 'Frustration taking over your decisions', ['A chart pattern with a sloping trend line', 'A share price that slowly drifts higher', 'An order type for volatile markets'], 'Tilt describes an emotional state, not a market condition.'),
    q('F', 'concept', 'What is a trading circuit breaker?', 'A pre-set rule that stops your trading', ['An exchange rule that cancels all orders', 'A tool that guarantees each trade’s profit', 'A broker’s fee for trading too often'], 'Personal circuit breakers stop the trader before tilt causes more damage.'),
    c('A', 'Your rule is to stop after 3 losses in a row. You have lost 2. How many more losses before you stop?', 'diff', [3, 2], 'int', [5, 2, 3], ok => `Subtract losses so far from the limit: 3 − 2 = ${ok} more.`),
    c('A', 'You lost $150, then doubled size and lost $300. What is the total loss?', 'sum', [150, 300], 'usd', [150, 300, 600], ok => `Add the two losses: 150 + 300 = ${ok} for the day.`),
    q('A', 'scenario', 'Your stop was hit by a few cents before price shot up. You feel cheated. What fits?', 'Pause before any new trade', ['Buy back in at once at a larger size', 'Remove stops from your next trades', 'Trade a different share right away'], 'A loss that feels unfair is a classic start to a tilt spiral.'),
    q('A', 'scenario', 'You notice you have placed four trades in ten minutes and skipped the checklist. What fits?', 'Stop trading for the day', ['Speed up to make the most of the day', 'Use the checklist again from now on', 'Raise size so fewer trades are needed'], 'Speed and skipped steps are early signs of tilt; stopping ends the spiral.'),
    q('N', 'reasoning', 'Why must defences against tilt be set in advance?', 'Tilt clouds the judgement you’d need in the moment', ['Brokers require rules on file', 'Advance rules always make money', 'Tilt only lasts a few seconds'], 'A rule made calmly works even when you can no longer think clearly.'),
    q('N', 'reasoning', 'Why can doubling size after losses turn a bad day into a disaster?', 'Each loss is larger, so they add up fast', ['Doubling always wins back the earlier losses quickly', 'Brokers refund doubled positions', 'Losses shrink as size increases'], 'Doubling grows losses geometrically: 1, 2, 4, 8 times the first.')
  ]
},
{
  title: 'Overconfidence After Wins', level: 'Applied', minutes: 5,
  objectives: ['Recognise overconfidence after a winning run.', 'Separate skill from luck in short runs.', 'Keep size rules fixed through streaks.'],
  intro: 'Losses get most of the attention, but winning runs carry their own danger. After several wins, traders often feel they have cracked the market, size up and relax their rules, just as luck turns.',
  sections: [
    {h: 'The winning-run trap', blocks: [
      {p: 'A run of wins feels like proof of skill. Sometimes it is, but short runs happen by chance all the time. With a plan that wins half its trades, five wins in a row will happen surprisingly often over a year of trading. **Overconfidence** after a run shows up as bigger positions, looser entry rules, skipping stops or trading new markets you haven’t studied. The danger is timing: the first big loss often arrives at the largest size, wiping out the run and more. Many traders have their worst day straight after their best week.'},
      {table: {head: ['Sign', 'Risk'], rows: [['Size creeping up', 'Next loss is larger'], ['Looser entries', 'Weaker trades'], ['Skipping stops', 'Unlimited losses'], ['New markets', 'No tested edge'], ['Talking about “never losing”', 'Ignoring risk']]}}
    ]},
    {h: 'Staying level', blocks: [
      {p: 'Keep **fixed-percentage risk** through winning runs; the account grows, so size grows slowly and automatically, which is enough. Judge your skill on large samples, not streaks. Some traders even take a short break after a very good run, just as they would after a bad one, to reset. It also helps to review winning trades as carefully as losing ones: did the plan earn the win, or did luck save a poor decision? A win from a rule break is a warning, not a success. Staying emotionally level in both directions is a large part of discipline.'},
      chk('A plan wins 50% of trades. What is the chance of 4 wins in a row, by chance alone?', '6.25%', ['50%', '12.5%', '200%'], ['That is the chance of one win.', 'That is the chance of three wins in a row.', 'That multiplies 50 by 4.'], 'Multiply 0.5 four times: 0.5 × 0.5 × 0.5 × 0.5 = 0.0625, or 6.25%.')
    ]}
  ],
  terms: [['Overconfidence', 'Believing your skill is greater than the evidence shows.'], ['Streak', 'A run of results in the same direction.'], ['Staying level', 'Keeping rules fixed through good and bad runs.']],
  recap: ['Winning runs can happen by chance.', 'Keep fixed-percentage risk through streaks.', 'Review wins as carefully as losses.'],
  sources: [SRC.risk, SRC.guide],
  quiz: [
    q('F', 'concept', 'What is a common sign of overconfidence after a winning run?', 'Positions creeping larger than the rules allow', ['Writing every single trade in the journal right away', 'Keeping the same size as before', 'Taking a short break to reset'], 'Size creep after wins means the next loss is larger than planned.'),
    q('F', 'concept', 'How should size rules change during a winning run?', 'They should stay the same', ['They should double after each win', 'They should be dropped until a loss', 'They should rise by 10% each day'], 'Fixed-percentage risk already lets size grow slowly with the account.'),
    c('A', 'A plan wins 50% of trades. What is the chance of 3 wins in a row by chance alone?', 'product', [0.5, 25], 'pct1', [50, 25, 150], ok => `0.5 × 0.5 × 0.5 = 0.125, which is ${ok}.`),
    c('A', 'After a run, you raised risk from $200 to $500 and then lost. How much bigger was the loss?', 'diff', [500, 200], 'usd', [700, 200, 2.5], ok => `Subtract the normal risk from the raised one: 500 − 200 = ${ok} extra.`),
    q('A', 'scenario', 'After 6 wins, you want to try a market you have never studied. What fits?', 'Stick to the markets in your plan', ['Try it at full size while you are hot', 'Try it with borrowed money for a bigger win', 'Try it without a stop to give it room'], 'A streak in one market says nothing about an untested one.'),
    q('A', 'scenario', 'Your best trade this month came from breaking a size rule. How should you see it?', 'As a warning, not a success', ['As proof the size rule is too strict', 'As a reason to raise size for good', 'As luck that will keep repeating'], 'Rewarded rule breaks tend to be repeated until they cause a big loss.'),
    q('N', 'reasoning', 'Why is a short winning streak weak evidence of skill?', 'Short runs happen often by chance', ['Streaks only happen to skilled traders', 'Chance can’t produce several wins', 'Brokers decide when streaks happen'], 'Even a coin produces runs of heads; skill shows only over many trades.'),
    q('N', 'reasoning', 'Why do many traders have a bad day just after a great week?', 'They size up and relax rules after the run', ['Markets deliberately punish traders who have just won', 'Good weeks always follow bad ones', 'Brokers raise fees after big wins'], 'Overconfidence raises size just before the next normal loss arrives.')
  ]
},
{
  title: 'Thinking in Probabilities', level: 'Applied', minutes: 5,
  objectives: ['Treat each trade as one of many.', 'Expect losing runs.', 'Calculate the chance of a losing run.'],
  intro: 'No setup works every time. Thinking in probabilities means accepting that any single trade can lose, and judging your plan over many trades. It makes losses easier to accept and rules easier to follow.',
  sections: [
    {h: 'One trade of many', blocks: [
      {p: 'If a plan has a positive expectancy, its edge only shows up over many trades. Any single trade is mostly chance: a good setup can lose and a bad one can win. Traders who think this way stop treating each trade as a test of whether they are right. Instead, they ask: did I follow the plan? If yes, the trade was a success whatever the result, because the plan’s edge comes from repeating it many times. This view takes the sting out of each loss. It also explains why skipping trades after losses can hurt: you may skip the very winners that would have made up the losses.'},
      {table: {head: ['Win rate', 'Chance of 3 losses in a row', 'Chance of 5 losses in a row'], rows: [['60%', '6.4%', '1.0%'], ['50%', '12.5%', '3.1%'], ['40%', '21.6%', '7.8%']]}}
    ]},
    {h: 'Expecting losing runs', blocks: [
      {p: 'Losing runs are certain over enough trades. With a 40% win rate, the chance of five losses in a row starting at any given trade is 0.6 multiplied five times, about 7.8%, so over a few hundred trades several such runs are almost certain. A trader who knows this can plan for it: size small enough that a run of ten losses is uncomfortable but not damaging, and decide in advance not to change the plan in the middle of a run. When a run arrives, it is a reminder of the maths, not a sign the plan is broken. Review at the scheduled time instead.'},
      chk('A plan wins 40% of trades. What is the chance that the next 2 trades both lose?', '36%', ['60%', '16%', '120%'], ['That is the chance of one loss.', 'That is the chance of two wins.', 'That adds the loss rate twice.'], 'The loss rate is 60%: 0.6 × 0.6 = 0.36, or 36%.')
    ]}
  ],
  terms: [['Probabilistic thinking', 'Judging a plan over many trades, not one.'], ['Losing run', 'A series of losses in a row.'], ['Sample', 'The set of trades used to judge a plan.']],
  recap: ['Any single trade is mostly chance.', 'Losing runs are certain over many trades.', 'Size for runs and don’t change plans mid-run.'],
  sources: [SRC.risk],
  quiz: [
    q('F', 'concept', 'When does a positive-expectancy plan’s edge show up?', 'Over many trades', ['On every single trade', 'Only on the first trade of a day', 'Only when markets are rising'], 'Single results are mostly chance; the edge emerges with repetition.'),
    q('F', 'concept', 'Under probabilistic thinking, what makes a trade a success?', 'Following the plan, whatever the result', ['Making a profit on that one particular trade', 'Beating a friend’s result that day', 'Closing the trade before lunchtime'], 'A well-executed trade is a success even if it loses this time.'),
    c('A', 'A plan loses 50% of trades. What is the chance of 2 losses in a row?', 'product', [0.5, 50], 'pct1', [50, 100, 75], ok => `Multiply the loss chance twice: 0.5 × 0.5 = 0.25, which is ${ok}.`),
    c('A', 'You risk $100 a trade and plan for 10 losses in a row. How much could that cost?', 'product', [100, 10], 'usd', [110, 10, 100], ok => `Multiply risk by losses: 100 × 10 = ${ok} in a worst-case run.`),
    q('A', 'scenario', 'After four losses, you want to skip the next valid setup. What is the risk?', 'You may skip the winner that repairs the run', ['None; skipping a trade always prevents more losses', 'The next trade is sure to lose too', 'Skipping makes the plan more robust'], 'Skipping after losses removes trades at random, including the winners.'),
    q('A', 'scenario', 'A good setup loses, and you followed every rule. How should you judge it?', 'As a well-run trade that lost this time', ['As proof the setup no longer works in this market', 'As a mistake you must never repeat', 'As a reason to change the rules today'], 'Good process can lose on any single trade; the edge shows over many.'),
    q('N', 'reasoning', 'Why does thinking in probabilities make losses easier to accept?', 'Each loss is expected as part of the plan', ['It makes every trade a winner', 'It removes losses from the records', 'It means losses don’t cost money'], 'Losses become a known cost of the edge, not a personal failure.'),
    q('N', 'reasoning', 'Why should you size so ten losses in a row are bearable?', 'Long runs are likely over many trades', ['Ten losses in a row can never happen', 'Brokers require this size rule', 'Smaller sizes always win more often'], 'Planning for long runs keeps them from forcing you out of the plan.')
  ]
},
{
  title: 'Process Over Outcome', level: 'Applied', minutes: 5,
  objectives: ['Separate decision quality from results.', 'Grade trades on process.', 'Learn from good and bad results alike.'],
  intro: 'A good decision can have a bad result, and a bad decision can have a good one. Judging trades by how well you followed your process, not just by profit, is how traders learn the right lessons.',
  sections: [
    {h: 'Four kinds of trade', blocks: [
      {p: 'Every trade falls into one of four boxes. A **good process with a good result** is the aim. A **good process with a bad result** is bad luck; nothing needs fixing. A **bad process with a good result** is the most dangerous, because the reward teaches you to repeat the mistake. A **bad process with a bad result** is a clear lesson. Judging only by profit puts the second and third boxes the wrong way round: you punish good decisions and reward bad ones. Over time, this slowly trains bad habits. Grading process separately from result fixes that.'},
      {table: {head: ['', 'Good result', 'Bad result'], rows: [['Good process', 'Well earned', 'Bad luck; keep going'], ['Bad process', 'Lucky; warning sign', 'Clear lesson']]}}
    ]},
    {h: 'Grading your trades', blocks: [
      {p: 'A simple method is to give each trade a **process grade** from A to C before looking at the result. A means every rule was followed; B means a minor slip, such as a late journal entry; C means a real rule break, such as a moved stop or a chased entry. Then compare results by grade over many trades. Most traders find that A trades perform best over time, which strengthens the motivation to follow the plan. The grade also gives you something to improve every day that doesn’t depend on the market: you can’t control results, but you can raise your share of A trades.'},
      chk('Over 40 trades, 26 were graded A. What share of trades followed every rule?', '65%', ['26%', '35%', '154%'], ['That uses the count as a percentage.', 'That is the share not graded A.', 'That divides 40 by 26.'], 'Divide A trades by all trades: 26 ÷ 40 = 0.65, or 65%.')
    ]}
  ],
  terms: [['Process grade', 'A score for how well a trade followed the plan.'], ['Outcome', 'The profit or loss of a trade.'], ['Lucky rule break', 'A rule break that happened to make money.']],
  recap: ['Good process can lose; bad process can win.', 'Grade process before looking at results.', 'Raise your share of fully rule-following trades.'],
  sources: [SRC.risk, SRC.guide],
  quiz: [
    q('F', 'concept', 'Which kind of trade is most dangerous for learning?', 'A bad process with a good result', ['A good process with a good result', 'A good process with a bad result', 'A trade with no result at all yet'], 'Rewarded mistakes teach you to repeat them.'),
    q('F', 'concept', 'What does a process grade measure?', 'How well a trade followed the plan', ['How much money a trade made or lost', 'How quickly the order was filled', 'How many shares the trade involved'], 'Process grades separate the quality of decisions from luck.'),
    c('A', 'Over 30 trades, 21 were graded A. What share is that?', 'pctOf', [21, 30], 'pct1', [21, 30, 142.9], ok => `Divide A trades by all trades: 21 ÷ 30 = ${ok}.`),
    c('A', 'Your 12 C-grade trades lost a total of $1,080. What is the average per trade?', 'ratio', [1080, 12], 'usd', [1092, 12960, 1068], ok => `Divide the total by the trades: 1,080 ÷ 12 = ${ok} lost per trade.`),
    q('A', 'scenario', 'You chased an entry and the trade made $600. What grade fits?', 'C, since a rule was broken', ['A, since the trade made good money', 'B, since profit makes up for the slip', 'No grade, since profits need no review'], 'Process grades ignore the result; the chase was a real rule break.'),
    q('A', 'scenario', 'You followed every rule and lost $200. What should you change?', 'Nothing, unless reviews show a pattern', ['Rewrite the stop rule straight away after the loss', 'Change the setup you trade at once', 'Raise size to win the money back'], 'A good process with a bad result is bad luck, not a flaw.'),
    q('N', 'reasoning', 'Why does judging only by profit train bad habits over time?', 'It rewards lucky mistakes and punishes good choices', ['Profit is never a useful measure', 'Profits are always caused by skill', 'Habits can’t be changed by results'], 'Mixing luck with skill leads you to learn the wrong lessons.'),
    q('N', 'reasoning', 'Why is raising your share of A trades a useful daily goal?', 'It is fully within your control', ['It guarantees a profit every day', 'The app awards cash for A trades', 'A trades never lose any money'], 'You can’t control results, but you can control how you follow the plan.')
  ]
},
{
  title: 'Stress, Rest and Limits', level: 'Applied', minutes: 5,
  objectives: ['Recognise how tiredness and stress affect decisions.', 'Set personal trading limits.', 'Know when not to trade.'],
  intro: 'Decisions get worse when you are tired, stressed or distracted. Good traders treat their own state as part of risk management, with limits on when, how long and how often they trade.',
  sections: [
    {h: 'Your state is part of the risk', blocks: [
      {p: 'Fatigue, poor sleep, illness, money worries and big life events all reduce attention and self-control. Long screen sessions do too: after hours of watching prices, many people become more impulsive. Traders often set **personal limits** alongside their loss limits: a maximum session length, breaks every hour, no trading when unwell or upset, and no trading money needed for bills. It also helps to trade at times you are naturally alert and to avoid trading in short gaps between other tasks, when you can’t give the plan full attention. None of this is about weakness; it is about protecting decisions.'},
      {table: {head: ['Limit', 'Example'], rows: [['Session length', 'No more than 2 hours'], ['Breaks', '10 minutes every hour'], ['Health', 'No trading when ill or exhausted'], ['Money', 'Only risk money you can afford to lose'], ['Life events', 'Pause during major stress']]}}
    ]},
    {h: 'When to step back', blocks: [
      {p: 'Sometimes the right decision is a longer break. Warning signs include losing sleep over trades, checking prices constantly, hiding results from people close to you, feeling unable to stop, or trading with money meant for essentials. These suggest that trading has moved from a skill you practise to a source of harm. Stepping back for days or weeks, returning to paper trading, or talking to someone you trust are all sensible responses. Where gambling-like urges appear, specialist support services exist and can help. TradeQuest’s simulated account exists partly so you can build habits without real money at risk.'},
      chk('Your limit is 2 hours a session, with a 10-minute break each hour. What is the most screen time?', '100 minutes', ['120 minutes', '110 minutes', '80 minutes'], ['That ignores the breaks.', 'That takes off only one break.', 'That takes off four breaks.'], 'Two hours is 120 minutes; subtract two 10-minute breaks: 120 − 20 = 100.')
    ]}
  ],
  terms: [['Personal limit', 'A rule about when and how long you trade.'], ['Fatigue', 'Tiredness that reduces attention and self-control.'], ['Stepping back', 'Pausing trading to protect decisions or wellbeing.']],
  recap: ['Tiredness and stress worsen decisions.', 'Set limits on session length and conditions.', 'Step back when trading causes harm.'],
  sources: [SRC.risk, SRC.guide],
  quiz: [
    q('F', 'concept', 'Which is a sensible personal trading limit?', 'No trading when ill or exhausted', ['Trade longer on days you feel tired', 'Trade with money meant for bills', 'Skip breaks to watch every move'], 'Your condition affects decisions, so it belongs in the plan.'),
    q('F', 'concept', 'Which is a warning sign that trading is causing harm?', 'Losing sleep and hiding results', ['Keeping a detailed trading journal', 'Taking regular breaks from screens', 'Following a written trading plan'], 'Sleep loss and secrecy suggest trading has become a source of harm.'),
    c('A', 'You trade 3 sessions a week of 90 minutes each. How many minutes is that?', 'product', [3, 90], 'int', [93, 30, 2700], ok => `Multiply sessions by minutes: 3 × 90 = ${ok} minutes a week.`),
    c('A', 'Your account is $12,000, and you’ll only risk money you can afford to lose: $3,000. What share is that?', 'pctOf', [3000, 12000], 'pct1', [3, 40, 400], ok => `Divide the affordable amount by the account: 3,000 ÷ 12,000 = ${ok}.`),
    q('A', 'scenario', 'You slept badly and feel irritable, but a setup may trigger today. What fits?', 'Skip trading or trade much smaller today', ['Trade at full size to make the day worth it', 'Trade more often to stay alert', 'Remove stops so you need to check less'], 'Fatigue and irritability reduce the self-control the plan relies on.'),
    q('A', 'scenario', 'You realise you check prices dozens of times a day and feel unable to stop. What fits?', 'Step back and consider talking to someone', ['Check even more often to stay on top of it all', 'Trade bigger to make it worthwhile', 'Hide it so nobody worries about you'], 'Compulsive checking is a warning sign; stepping back protects you.'),
    q('N', 'reasoning', 'Why can long screen sessions lead to worse decisions?', 'Attention and self-control fade over time', ['Prices always move much less late in the day', 'Brokers slow orders after two hours', 'Long sessions always mean more profit'], 'Fatigue builds quietly and makes impulsive choices more likely.'),
    q('N', 'reasoning', 'Why is trading with money needed for bills especially risky?', 'Pressure to win distorts every decision', ['Bill money can’t legally be invested', 'It always earns lower returns', 'Brokers charge extra on such money'], 'Needing a result makes fear and desperation drive the trades.')
  ]
},
{
  title: 'Building Discipline', level: 'Applied', minutes: 5,
  objectives: ['Describe discipline as a set of habits.', 'Make good behaviour easy and bad behaviour hard.', 'Track discipline over time.'],
  intro: 'Discipline is less about willpower and more about habits and design. Traders who follow their plans usually make the right behaviour easy and the wrong behaviour hard, then track how they are doing.',
  sections: [
    {h: 'Design, not willpower', blocks: [
      {p: 'Willpower runs out, especially under stress. So disciplined traders **design** their environment. They place stops as soon as they enter, so there is no moment to hesitate. They keep the checklist next to the order screen. They set alerts at trigger levels instead of watching prices all day. They use a daily loss limit that ends the session automatically in their own routine. They remove temptations, such as muting chat groups that encourage chasing. The principle is to make the right action the easy default and the wrong one awkward, so that good behaviour doesn’t depend on how you feel.'},
      {table: {head: ['Make easy', 'Make hard'], rows: [['Placing the stop with every entry', 'Moving stops away'], ['Using alerts at levels', 'Watching every tick'], ['Writing the journal right away', 'Skipping reviews'], ['Stopping at the loss limit', 'Trading past it']]}}
    ]},
    {h: 'Tracking discipline', blocks: [
      {p: 'What gets measured tends to improve. Track a simple **discipline score**: the share of trades graded A, the number of days you kept every limit, and the number of rule breaks by type. Review it weekly alongside your results. Set small goals, such as raising A trades from 70% to 80% over a month. Celebrate improvement in the score even in weeks when results were poor; that is when discipline matters most. Discipline compounds: each rule kept makes the next one easier, and each rule broken makes the next break easier too. Over months, these small habits matter far more than any single trade.'},
      chk('Last month 28 of 40 trades were graded A; this month it was 34 of 40. By how many points did the share rise?', '15 points', ['6 points', '85 points', '70 points'], ['That is the change in trades, not percentage points.', 'That is this month’s share.', 'That is last month’s share.'], 'From 28 ÷ 40 = 70% to 34 ÷ 40 = 85%: a rise of 15 points.')
    ]}
  ],
  terms: [['Discipline', 'Consistently following your plan.'], ['Environment design', 'Arranging tools so the right action is easy.'], ['Discipline score', 'A measure of how often you follow your rules.']],
  recap: ['Design beats willpower.', 'Make good actions easy and bad ones hard.', 'Track and celebrate discipline, not just profit.'],
  sources: [SRC.risk, SRC.orders],
  quiz: [
    q('F', 'concept', 'What is environment design in trading?', 'Arranging tools so the right action is easy', ['Choosing a calm room with nice furniture to trade in', 'Buying the fastest computer available', 'Trading only from home on weekdays'], 'Design removes the need for willpower at the key moment.'),
    q('F', 'concept', 'What does a discipline score track?', 'How often you follow your rules', ['How much money you made this week', 'How many shares you bought in total', 'How quickly your orders were filled'], 'Measuring discipline makes it something you can improve.'),
    c('A', 'You kept every limit on 17 of 20 trading days. What share is that?', 'pctOf', [17, 20], 'pct1', [17, 3, 117.6], ok => `Divide days with all limits kept by all days: 17 ÷ 20 = ${ok}.`),
    c('A', 'You aim to raise A trades from 70% to 80% over 4 weeks. How many points a week is that?', 'ratio', [10, 4], 'num1', [40, 6, 20], ok => `Divide the 10-point gain by 4 weeks: 10 ÷ 4 = ${ok} points a week.`),
    q('A', 'scenario', 'You keep moving stops when you see them on screen. Which design change helps?', 'Place stop orders at entry and hide the P&L', ['Watch the screen even more closely all day long', 'Remind yourself to try harder next time', 'Use mental stops instead of orders'], 'Removing the trigger and the chance to act beats relying on willpower.'),
    q('A', 'scenario', 'A losing week had your best discipline score yet. How should you view it?', 'As real progress, despite the result', ['As a failure, since money was lost during the week', 'As proof discipline doesn’t matter', 'As a reason to loosen the rules'], 'Discipline in losing weeks is exactly what protects you over time.'),
    q('N', 'reasoning', 'Why does design work better than willpower for discipline?', 'Willpower fades under stress; design doesn’t', ['Good design guarantees that every trade wins', 'Willpower is banned by most brokers', 'Design removes all market risk'], 'A well-designed setup works even when you are tired or upset.'),
    q('N', 'reasoning', 'What does it mean that discipline compounds?', 'Each rule kept makes the next easier', ['Discipline earns interest each month', 'Rules double in number every year', 'Broken rules fix themselves in time'], 'Habits reinforce themselves, in both good and bad directions.')
  ]
},
{
  title: 'Practice: A Discipline Review', level: 'Applied', minutes: 5,
  objectives: ['Grade a batch of practice trades on process.', 'Find emotional patterns in your journal.', 'Set one discipline goal.'],
  intro: 'In this practice, you will review a batch of TradeQuest practice trades for discipline, not profit. You will grade each trade, look for emotional patterns and choose one change to make next.',
  sections: [
    {h: 'Grade the batch', blocks: [
      {p: 'Take your last 20 practice trades, or make 20 new ones under your written plan. For each, record a process grade (A, B or C), your mood rating from 1 to 5 before the trade, and any rule broken. Then add the result in R. Sort the trades by grade and by mood. Look for patterns: do C trades cluster after losses, late in sessions or at certain moods? Do A trades do better than C trades over the batch? Remember that the prices are simulated and the batch is small, so look for clear, repeated patterns rather than small differences.'},
      {table: {head: ['Trade', 'Grade', 'Mood', 'Rule broken', 'Result'], rows: [['1', 'A', '4', '—', '+1.5R'], ['2', 'C', '2', 'Chased entry', '−1.8R'], ['3', 'A', '3', '—', '−1R'], ['4', 'B', '3', 'Late journal', '+0.6R']]}}
    ]},
    {h: 'Choose one change', blocks: [
      {p: 'From the patterns, choose **one** discipline goal for the next batch, with a design change that supports it. For example: “C trades mostly came after two losses, so I will stop for the day after two losses”, or “I chased three times, so I will set alerts at trigger levels and skip any entry more than 1% past them.” Write the goal and the design change at the top of your plan, with the date. At the end of the next batch, measure the same things again. This cycle of grading, finding patterns and making one change is how discipline improves, steadily and measurably.'},
      chk('In a batch, 14 A trades totalled +7R and 6 C trades totalled −6R. What was the average R of the C trades?', '−1R', ['+0.5R', '−6R', '+0.05R'], ['That is the A-trade average.', 'That is the C-trade total.', 'That averages the whole batch.'], 'Divide the C-trade total by their count: −6 ÷ 6 = −1R per trade.')
    ]}
  ],
  terms: [['Mood rating', 'A 1-to-5 score of your state before a trade.'], ['Pattern', 'A repeated link between conditions and behaviour.'], ['Discipline goal', 'One specific habit to improve next batch.']],
  recap: ['Grade every trade on process.', 'Sort by grade and mood to find patterns.', 'Make one dated change with a design fix.'],
  sources: [SRC.risk, SRC.guide],
  quiz: [
    q('F', 'concept', 'In this practice review, what is graded first?', 'How well each trade followed the plan', ['How much profit each trade made in dollars', 'How fast each order was filled', 'How many shares each trade had'], 'The review focuses on discipline, not profit.'),
    q('F', 'concept', 'How many discipline goals should you set for the next batch?', 'One clear goal', ['As many as you can think of', 'None until profits improve', 'One for every single trade'], 'One change at a time shows clearly whether it helped.'),
    c('A', 'In 20 practice trades, 5 were graded C. What share is that?', 'pctOf', [5, 20], 'pct1', [5, 15, 400], ok => `Divide C trades by all trades: 5 ÷ 20 = ${ok}.`),
    c('A', 'Your 14 A trades totalled +8.4R. What is their average?', 'ratio', [8.4, 14], 'num1', [5.6, 22.4, 117.6], ok => `Divide the total by the trades: 8.4 ÷ 14 = ${ok}R per trade.`),
    q('A', 'scenario', 'Most of your C trades came after two losses in a row. What goal fits?', 'Stop for the day after two losses', ['Trade faster after two losses', 'Double size after two losses', 'Skip journaling after two losses'], 'A circuit breaker targets the exact condition behind the rule breaks.'),
    q('A', 'scenario', 'Your batch shows A and C trades with similar results. What fits?', 'Keep grading; 20 trades is a small sample', ['Stop following the rules, since they don’t matter', 'Grade only the trades that make money', 'Assume C trades are better in the long run'], 'Small samples are noisy; the habit matters more than one batch.'),
    q('N', 'reasoning', 'Why pair each discipline goal with a design change?', 'Design makes the goal work without willpower', ['Goals without design changes are against the app’s rules', 'Design changes guarantee profits', 'The app requires a design change'], 'A goal backed by a changed setup is far more likely to stick.'),
    q('N', 'reasoning', 'Why use simulated trades for a discipline review?', 'Habits can be built without real money at risk', ['Simulated results predict real markets', 'Real trades can’t be graded', 'Simulated trades never lose'], 'Practice lets you build and test habits before money is on the line.')
  ]
}
];

const exam = [
  x(1, 'F', 'concept', 'Which emotion often follows a painful loss and drives rushed trades?', 'Frustration', ['Boredom', 'Calm', 'Contentment'], 'Frustration after losses is a common trigger for revenge trading.'),
  xc(1, 'A', 'You rated 25 trades; 10 were rated “calm”. What share is that?', 'pctOf', [10, 25], 'pct1', [10, 15, 250], ok => `Divide calm trades by all trades: 10 ÷ 25 = ${ok}.`),
  x(2, 'F', 'concept', 'What combined habit do fear and hope often create?', 'Small wins and large losses', ['Large wins and small losses', 'Fewer trades and lower costs', 'Steady gains every single week'], 'Fear cuts winners short while hope lets losers run.'),
  xc(2, 'A', 'You planned a $2.50 target but sold at +$1 on 120 shares. What profit did you give up?', 'product', [1.5, 120], 'usd', [120, 300, 121.5], ok => `You gave up $1.50 a share: 1.50 × 120 = ${ok}.`),
  xc(3, 'A', 'Entry $25.30, stop $24.70. You chase to $26.50. What is the new risk per share?', 'diff', [26.5, 24.7], 'usd2', [0.6, 1.2, 51.2], ok => `Subtract the stop from the chased entry: 26.50 − 24.70 = ${ok}.`),
  x(3, 'N', 'reasoning', 'Why is a missed-move rule useful against FOMO?', 'It decides in advance not to chase', ['It guarantees you never miss a move', 'It lets you buy at any price later', 'It removes the need for a stop'], 'A pre-set limit keeps reward-to-risk intact when urges are strongest.'),
  x(4, 'F', 'concept', 'What is revenge trading?', 'Trading quickly to win back a loss', ['Selling a share you no longer like the look of', 'Copying a rival trader’s positions', 'Holding shares through a dividend'], 'Revenge trades are driven by the loss, not by the plan.'),
  xc(4, 'A', 'You lost $250, then $500 on a doubled trade. What is the total?', 'sum', [250, 500], 'usd', [250, 500, 1000], ok => `Add the losses: 250 + 500 = ${ok} for the day.`),
  x(5, 'A', 'scenario', 'After eight straight wins, you plan to triple your size. What fits?', 'Keep the same risk percentage', ['Triple it, since the streak proves skill', 'Triple it but trade fewer shares', 'Drop the stop to let winners run'], 'Streaks are weak evidence; fixed risk protects against the next loss.'),
  xc(5, 'A', 'A plan wins 50% of trades. What is the chance of 5 wins in a row by chance?', 'product', [0.5, 6.25], 'pct2', [50, 10, 2.5], ok => `0.5 multiplied five times is 0.03125, which is ${ok}.`),
  x(6, 'N', 'reasoning', 'Why is a single trade a poor test of a plan?', 'Any one result is mostly chance', ['Plans only work on single trades', 'Single trades always lose money', 'Brokers report only one trade'], 'A plan’s edge shows only over many trades.'),
  xc(6, 'A', 'A plan wins 40% of trades. What is the chance the next 3 trades all lose?', 'product', [0.6, 36], 'pct1', [60, 6.4, 180], ok => `0.6 × 0.6 × 0.6 = 0.216, which is ${ok}.`),
  x(7, 'F', 'concept', 'A trade followed every rule but lost. How is it best described?', 'Good process, bad result', ['Bad process, bad result', 'Bad process, good result', 'A trade that broke the plan'], 'Losing despite good process is bad luck, not a mistake.'),
  x(7, 'A', 'scenario', 'You skipped your checklist and the trade made $300. What grade fits?', 'C, as a rule was broken', ['A, as it made a profit', 'B, as profit offsets it', 'No grade is needed'], 'Process grades ignore the result; a skipped checklist is a real break.'),
  x(8, 'F', 'concept', 'Which money should never be used for trading?', 'Money needed for bills and essentials', ['Money set aside for practice trades in a simulator', 'Money you can afford to lose', 'Money in a simulated account'], 'Needing a result makes fear and desperation drive decisions.'),
  xc(8, 'A', 'Your limit is 2.5 hours a session, 4 sessions a week. How many hours a week at most?', 'product', [2.5, 4], 'num1', [6.5, 0.6, 1.5], ok => `Multiply hours by sessions: 2.5 × 4 = ${ok} hours a week.`),
  x(9, 'N', 'reasoning', 'Why do disciplined traders set alerts instead of watching every tick?', 'Constant watching invites impulsive choices', ['Alerts guarantee a profitable fill', 'Brokers charge for watching prices', 'Ticks are hidden from small traders'], 'Fewer glances mean fewer emotional decisions outside the plan.'),
  xc(9, 'A', 'You kept every limit on 18 of 24 days. What share is that?', 'pctOf', [18, 24], 'pct1', [18, 6, 133.3], ok => `Divide days with all limits kept by all days: 18 ÷ 24 = ${ok}.`),
  x(10, 'F', 'concept', 'What is a mood rating in a trading journal?', 'A 1-to-5 score of your state before a trade', ['A rating of the market’s direction', 'A broker’s monthly rating of your trading account', 'A score for each company you trade'], 'Mood ratings help link emotional states to decisions.'),
  x(10, 'N', 'reasoning', 'Why make only one discipline change per batch?', 'So you can see what that change did', ['More changes are against the rules', 'One change always fixes everything', 'Batches can only hold one rule'], 'Several changes at once hide which one made the difference.')
];

module.exports = {unit: 68, tier: 'compact', status: 'complete', title: 'Trading Psychology and Discipline', lessons, exam, sources: SRC};
