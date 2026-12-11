/* Unit 58: Behavioral Finance and Investor Psychology (compact tier, plain-language standard). Portfolio block (51–60).
   Facts checked 2026-12-11 against sources already verified for earlier units:
   - Diversification, asset allocation and rebalancing, and keeping to a plan (SEC, Beginners’ Guide to Asset
     Allocation, Diversification, and Rebalancing; Investor.gov, Asset Allocation and Diversification).
   - Higher potential return comes with higher risk; investments can lose value (Investor.gov, Risk and return).
   SOURCE GAP: no source in curriculum/sources.js covers behavioral finance research. Biases (loss aversion,
   overconfidence, herding, anchoring, confirmation bias, recency, hindsight, the disposition effect, mental accounting)
   are described qualitatively as common tendencies, with no statistics, study results or named researchers.
   Before launch, add a verified behavioral-finance source (for example an SEC or FINRA investor-education page) and
   recheck the wording. All people, prices and numbers are fictional. */
const {pick} = require('./sources');
const {q, x, c, xc, chk} = require('./compact');
const SRC = pick('guide', 'alloc', 'risk');

const lessons = [
{
  title: 'Why Investors Aren’t Always Rational', level: 'Foundational', minutes: 5,
  objectives: ['Explain what behavioral finance studies.', 'Name the two main sources of investing mistakes.', 'Calculate the cost of buying high and selling low.'],
  intro: 'Textbook models often assume investors weigh every fact calmly. Real people use mental shortcuts and feel strong emotions about money. Behavioral finance studies how those habits shape real investing decisions.',
  sections: [
    {h: 'Shortcuts and feelings', blocks: [
      {p: 'Your brain saves effort by using **mental shortcuts**, sometimes called heuristics. They work well for everyday choices, like picking a familiar brand. With investments, though, a shortcut such as “it went up last year, so it will go up again” can mislead you. Emotions add a second layer. Fear after a drop and excitement after a rally both push you to act quickly. Neither feeling tells you anything reliable about what prices will do next. Behavioral finance gives these patterns names so you can spot them in yourself. Knowing a bias does not remove it, but it helps you pause before acting on it.'},
      {table: {head: ['Source', 'Example', 'Typical result'], rows: [['Mental shortcut', '“Recent winners keep winning”', 'Buying after big rises'], ['Emotion: fear', 'Selling during a sharp drop', 'Locking in losses'], ['Emotion: excitement', 'Piling into a hot story', 'Too much in one idea']]}}
    ]},
    {h: 'The cost of reacting', blocks: [
      {p: 'A common pattern is to buy after prices have already risen, when confidence feels high, and sell after they have fallen, when fear feels high. That turns ordinary ups and downs into real losses. A fund can earn a solid return over ten years while an investor who keeps jumping in and out of it earns much less. The SEC’s beginners’ guide stresses choosing an asset allocation you can stay with, because a plan only works if you follow it in hard moments. The rest of this unit looks at specific biases and at simple habits that keep feelings from running your portfolio.'},
      chk('You buy a fund at $50 after a rally and sell at $40 after a drop. What is your return?', '−20%', ['−10%', '+20%', '−25%'], ['That is the $10 change as dollars, not a percentage of $50.', 'The price fell, so the return is negative, not positive.', 'That divides by the $40 sale price instead of the $50 cost.'], 'Divide the $10 loss by the $50 you paid: −10 ÷ 50 = −20%.')
    ]}
  ],
  terms: [['Behavioral finance', 'The study of how psychology affects money decisions.'], ['Heuristic', 'A mental shortcut that saves effort but can mislead.'], ['Bias', 'A steady tendency to judge in a particular wrong direction.']],
  recap: ['Shortcuts and emotions shape real decisions.', 'Buying high and selling low turns swings into losses.', 'Naming a bias helps you pause before acting.'],
  sources: [SRC.guide, SRC.risk],
  quiz: [
    q('F', 'concept', 'Which field studies how psychology shapes money decisions?', 'Behavioral finance', ['Technical analysis', 'Fundamental analysis', 'Asset allocation'], 'Behavioral finance looks at how shortcuts and emotions affect real investors.'),
    q('F', 'concept', 'A rule of thumb like “recent winners keep winning” is an example of what?', 'A mental shortcut', ['A proven market law', 'A diversification method', 'A tax rule'], 'Shortcuts save effort but can mislead when applied to prices.'),
    q('F', 'concept', 'Which two things drive most investing mistakes in this lesson?', 'Mental shortcuts and emotions', ['Fees and taxes, which outweigh all else', 'Bad luck and weather', 'Broker errors and trading outages'], 'The lesson names shortcuts and feelings as the two main sources.'),
    c('A', 'You buy at $80 and sell in a panic at $60. What is your return?', 'pctChange', [80, 60], 'pct1', [-20, 33.3, -33.3], ok => `Divide the change by the price you paid: (60 − 80) ÷ 80 = ${ok}.`),
    c('A', 'You buy at $40 after a rally and sell at $34. What is your return?', 'pctChange', [40, 34], 'pct1', [-6, 15, -17.6], ok => `Divide the $6 drop by the $40 cost: −6 ÷ 40 = ${ok}.`),
    q('A', 'scenario', 'Prices fall 15% and you feel an urge to sell everything today. What fits best?', 'Pause and check your written plan first', ['Sell at once before it gets worse', 'Buy twice as much right away', 'Ask a friend which way prices will go next'], 'Fear pushes for quick action; a pause lets your plan, not the feeling, decide.'),
    q('N', 'reasoning', 'Why doesn’t knowing about a bias make you immune to it?', 'Biases work automatically, so you still need habits', ['Biases only affect professionals', 'Knowing a bias removes it for good', 'Once you can name a bias, it stops working'], 'Awareness helps you notice a bias, but routines and rules do most of the protecting.'),
    q('N', 'reasoning', 'Why can an investor earn less than the fund they hold?', 'Buying and selling at bad times cuts their return', ['Fund returns include gains that owners never get', 'Investors pay a separate return tax', 'Fund returns are always overstated'], 'Jumping in after rises and out after falls misses part of the fund’s gains.')
  ]
},
{
  title: 'Loss Aversion', level: 'Foundational', minutes: 5,
  objectives: ['Explain loss aversion.', 'See how it leads to holding or selling at bad times.', 'Calculate the gain needed to recover a loss.'],
  intro: 'Losing $100 usually feels worse than gaining $100 feels good. This lopsided reaction is called loss aversion, and it quietly shapes many investing choices, from selling in a panic to refusing to admit a mistake.',
  sections: [
    {h: 'Why losses sting more', blocks: [
      {p: 'People tend to feel a loss more sharply than a gain of the same size. That feeling can protect you from reckless bets, but it can also push you into poor choices. During a market drop, the pain of watching a balance fall can make selling feel like relief, even when your plan says to hold. On the other hand, the same pain can make you refuse to sell a poor investment, because selling would make the loss feel final. Both reactions come from trying to avoid the feeling of loss rather than from judging the investment itself.'},
      {table: {head: ['Situation', 'Loss-averse reaction', 'Plan-based reaction'], rows: [['Market falls 20%', 'Sell to stop the pain', 'Check the plan; rebalance if needed'], ['A share is down 40%', 'Hold until it “gets back to even”', 'Judge it on today’s facts'], ['A safe choice pays less', 'Avoid all risk forever', 'Match risk to the goal']]}}
    ]},
    {h: 'The maths of recovery', blocks: [
      {p: 'Losses also need bigger gains to undo. If $100 falls 50% to $50, it must rise 100% to get back to $100. This is real arithmetic, not a feeling, and it is one reason diversification and position sizing matter. But the maths can also feed loss aversion: investors sometimes hold a falling share only because they want to “get back to even”. The price you paid is history. A better question is whether you would buy this investment today, with what you know now. If not, holding it just to avoid admitting a loss keeps money in an idea you no longer believe in.'},
      chk('A $1,000 holding falls to $750. What percentage gain gets it back to $1,000?', 'About 33%', ['25%', '75%', '50%'], ['That is the size of the fall, not the gain needed to recover.', 'That is the remaining value as a share of the start.', 'That would be needed after a much bigger fall.'], 'Divide the $250 needed by the $750 left: 250 ÷ 750 is about 33.3%.')
    ]}
  ],
  terms: [['Loss aversion', 'Feeling losses more strongly than gains of the same size.'], ['Break-even point', 'The price at which you would get back what you paid.'], ['Recovery gain', 'The percentage rise needed to undo a loss.']],
  recap: ['Losses usually feel bigger than equal gains.', 'It can cause panic selling or stubborn holding.', 'Judge holdings on today’s facts, not your cost.'],
  sources: [SRC.guide, SRC.risk],
  quiz: [
    q('F', 'concept', 'Losing $100 feels worse to you than gaining $100 feels good. What is this tendency?', 'Loss aversion', ['Overconfidence', 'Anchoring', 'Herding'], 'Loss aversion means losses are felt more sharply than gains of the same size.'),
    q('F', 'concept', 'After a 50% fall, what gain is needed to get back to the start?', '100%', ['50%', '25%', '200%'], 'Half the money must double: $50 needs to rise 100% to become $100 again.'),
    q('F', 'concept', 'Which question helps you judge a losing holding fairly?', 'Would I buy it today with what I know?', ['What price did I pay for it?', 'How long have I held it?', 'Has it fallen far enough to be cheap?'], 'The purchase price is history; today’s facts should drive the decision.'),
    c('A', 'A holding falls from $2,000 to $1,600. What gain gets it back to $2,000?', 'pctChange', [1600, 2000], 'pct1', [20, 40, 80], ok => `Divide the $400 needed by the $1,600 left: 400 ÷ 1,600 = ${ok}.`),
    c('A', 'A share drops from $50 to $30. What is the loss in percent?', 'pctChange', [50, 30], 'pct1', [-20, 66.7, -66.7], ok => `Divide the $20 drop by the $50 start: (30 − 50) ÷ 50 = ${ok}.`),
    q('A', 'scenario', 'A share is down 40% and you hold only to “get back to even”. What is the risk?', 'You keep money in an idea you no longer trust', ['The price must return to your cost', 'Selling a loser is never allowed', 'Nothing, since a loss isn’t real until you sell'], 'Waiting for your cost price ignores whether the investment is still a good one.'),
    q('N', 'reasoning', 'Why does loss aversion often lead to selling in a crash?', 'Selling ends the painful feeling, not the risk', ['Selling always protects returns', 'Crashes never recover', 'Selling in a crash always protects your savings'], 'The relief is emotional; selling can lock in a loss the plan expected you to ride out.'),
    q('N', 'reasoning', 'Why do diversification and sizing help with recovery maths?', 'Smaller losses need much smaller gains to undo', ['They guarantee you never lose money', 'Diversified portfolios recover from any loss quickly', 'They make every loss recover quickly'], 'A 10% fall needs about 11% to recover, while a 50% fall needs 100%.')
  ]
},
{
  title: 'Overconfidence', level: 'Applied', minutes: 5,
  objectives: ['Recognise overconfidence in investing.', 'See how it leads to over-trading and concentration.', 'Calculate how trading costs add up.'],
  intro: 'Most people rate their own skills as above average, and investing is no exception. Overconfidence makes us trust our predictions too much, trade too often and put too much money into a single favourite idea.',
  sections: [
    {h: 'How it shows up', blocks: [
      {p: '**Overconfidence** means being more sure of your judgement than the evidence supports. An investor who has a few good trades may decide they have a special talent, when luck played a large part. That belief can lead to trading far more often, because each new idea feels like a sure thing. It can also lead to concentration: putting a large share of savings into one company you feel certain about. A few lucky wins can make this worse, since success feels like proof of skill. Keeping records of every decision, including the reasons, is a simple way to test whether your confidence is earned.'},
      {table: {head: ['Sign', 'What it looks like', 'Check'], rows: [['Frequent trading', 'Many trades a week', 'Count trades and costs'], ['Concentration', 'One share is 40% of savings', 'Apply a position cap'], ['Ignoring risk', '“This one can’t fall”', 'Write down how it could fail']]}}
    ]},
    {h: 'The hidden cost', blocks: [
      {p: 'Every real trade can carry costs, such as commissions, the gap between buying and selling prices, and possible taxes. A single cost may look small, but frequent trading multiplies it. If each trade costs $5 and you trade 20 times a month, that is $100 a month, or $1,200 a year, before any gain or loss. Over-trading also means more chances to act on emotion. Index investors who trade rarely avoid much of this drag. In your TradeQuest practice account trades have no fees, so it helps to note what each trade would cost in real life and count your trades every month.'},
      chk('Each trade costs $5 and you make 20 trades a month. What is the yearly cost?', '$1,200', ['$100', '$240', '$600'], ['That is one month of costs, not a full year.', 'That multiplies $20 by 12 and skips the $5 cost.', 'That assumes only ten trades a month.'], 'Monthly cost is 20 × $5 = $100, and 12 months × $100 = $1,200.')
    ]}
  ],
  terms: [['Overconfidence', 'Being more sure of your judgement than evidence supports.'], ['Over-trading', 'Trading so often that costs and mistakes pile up.'], ['Concentration', 'Holding a large share of money in one investment.']],
  recap: ['Overconfidence makes predictions feel surer than they are.', 'It leads to over-trading and concentration.', 'Records and caps test whether confidence is earned.'],
  sources: [SRC.alloc, SRC.risk],
  quiz: [
    q('F', 'concept', 'An investor sure their picks will beat the market, with little evidence, shows which bias?', 'Overconfidence', ['Loss aversion', 'Mental accounting', 'Recency bias'], 'Overconfidence is trusting your judgement more than the evidence supports.'),
    q('F', 'concept', 'Which habit is a common sign of overconfidence?', 'Trading far more often than planned', ['Rebalancing once a year', 'Using a broad index fund', 'Holding a mix of stocks and bonds'], 'Feeling sure about each new idea leads to frequent trades.'),
    c('A', 'Each trade costs $4 and you make 15 trades a month. What is the monthly cost?', 'product', [4, 15], 'usd', [19, 600, 720], ok => `Multiply trades by the cost of each: 15 × $4 = ${ok} a month.`),
    c('A', 'You trade 30 times a year at $7 a trade. What do trades cost in a year?', 'product', [30, 7], 'usd', [37, 2520, 70], ok => `Multiply the number of trades by the cost of each: 30 × $7 = ${ok} a year.`),
    q('A', 'scenario', 'After three winning trades you plan to put half your savings in one share. What fits?', 'Apply your position cap; three wins may be luck', ['Go ahead, since three wins in a row prove skill', 'Put in all your savings instead', 'Stop keeping records of trades'], 'A short winning streak is weak evidence; caps limit the damage if you are wrong.'),
    q('A', 'scenario', 'Your journal shows most trades lost money after costs. What does this suggest?', 'Your confidence may be higher than your results', ['The journal is probably wrong', 'You should trade even more often', 'Losses are normal, so the results say nothing'], 'Records give an honest test of whether your predictions add value.'),
    q('N', 'reasoning', 'Why can a few early wins make overconfidence worse?', 'Luck can look like proof of skill', ['Early wins guarantee later wins', 'Wins lower future trading costs', 'Early wins show the strategy is tested'], 'A small number of good results cannot separate skill from luck.'),
    q('N', 'reasoning', 'Why write down how an investment could fail before buying?', 'It forces you to weigh the risks you are ignoring', ['It stops the investment failing', 'Brokers require it by law', 'It raises the chance that the investment pays off'], 'Spelling out the downside counters the feeling that an idea “can’t fall”.')
  ]
},
{
  title: 'Herd Behaviour and FOMO', level: 'Applied', minutes: 5,
  objectives: ['Explain herd behaviour.', 'Recognise fear of missing out (FOMO).', 'Calculate the loss from buying at a peak.'],
  intro: 'When everyone around you seems to be buying something, it feels risky to stay out. Following the crowd is natural, but in markets it can mean buying near the top and selling near the bottom.',
  sections: [
    {h: 'Following the crowd', blocks: [
      {p: '**Herd behaviour** is copying what others are doing instead of making your own judgement. It shows up when a share or asset is all over social media and the news, and prices are rising fast. The fear of missing out, often called **FOMO**, adds pressure: you worry that everyone else is getting rich while you watch. By the time an idea is popular enough for everyone to talk about, much of the price rise may already have happened. Crowds also run for the exit together, so herd selling can drive prices down sharply. Regulators warn that hype on social media is a common feature of risky schemes and scams.'},
      {table: {head: ['Stage', 'What the crowd does', 'Plan-based check'], rows: [['Early rise', 'Few people notice', 'Does it fit my plan?'], ['Hype', 'Everyone is talking about it', 'Is the price already stretched?'], ['Sharp fall', 'Many sell at once', 'Has anything really changed?']]}}
    ]},
    {h: 'Buying at the peak', blocks: [
      {p: 'Suppose a fictional share rises from $20 to $60 during a wave of excitement. Someone who buys at $60 because everyone else is buying has a lot of room to lose if the excitement fades. If it falls back to $30, they have lost half their money, even though early buyers still have a gain. A simple defence is to ask three questions before buying: Why do I want this? Would I want it if nobody were talking about it? How much could I lose, and does that fit my position cap? If the honest answer to the second question is no, the decision is probably being driven by the crowd.'},
      chk('You buy a hyped share at $60 and it falls to $30. What is your loss in percent?', '−50%', ['−30%', '−100%', '−25%'], ['That is the dollar drop, not a percentage of $60.', 'That would mean the share fell to $0.', 'That divides by double the purchase price.'], 'Divide the $30 drop by the $60 you paid: −30 ÷ 60 = −50%.')
    ]}
  ],
  terms: [['Herd behaviour', 'Copying what others do instead of judging for yourself.'], ['FOMO', 'Fear of missing out on gains others seem to be making.'], ['Hype', 'Excited attention that can push prices far above value.']],
  recap: ['Crowds tend to buy late and sell together.', 'FOMO pushes you to act without a plan.', 'Ask whether you’d want it if nobody talked about it.'],
  sources: [SRC.alloc, SRC.risk],
  quiz: [
    q('F', 'concept', 'You buy a share mainly because everyone online is buying it. What is this?', 'Herd behaviour', ['Rebalancing', 'Dollar-cost averaging', 'Diversification'], 'Copying the crowd instead of judging for yourself is herd behaviour.'),
    q('F', 'concept', 'What does FOMO stand for in investing?', 'Fear of missing out', ['Fund of many owners', 'Fixed order, market open', 'Fear of market openings'], 'FOMO is the worry that others are gaining while you stay out.'),
    c('A', 'You buy at $45 during hype and it falls to $36. What is your loss in percent?', 'pctChange', [45, 36], 'pct1', [-9, 25, -25], ok => `Divide the $9 drop by the $45 you paid: −9 ÷ 45 = ${ok}.`),
    c('A', 'A share rose from $10 to $35 before you heard of it. How much had it risen in percent?', 'pctChange', [10, 35], 'pct1', [25, 35, 71.4], ok => `Divide the $25 rise by the $10 start: 25 ÷ 10 = ${ok}.`),
    q('A', 'scenario', 'A friend says a coin will “10x by Friday” and everyone is in. What fits?', 'Treat the hype as a warning and check your plan', ['Buy now before it is too late', 'Borrow money to buy more of it', 'Sell your diversified funds so you can join in early'], 'Hype and promises of fast gains are warning signs, not reasons to buy.'),
    q('A', 'scenario', 'Prices fall fast and everyone in a forum is selling. What fits best?', 'Ask whether anything has really changed', ['Sell at once with the crowd', 'Buy as much as possible right now', 'Sell now and buy back when the crowd returns'], 'Herd selling can push prices down further than the news justifies.'),
    q('N', 'reasoning', 'Why might an idea that everyone talks about be riskier to buy?', 'Much of the price rise may already be done', ['Popular ideas never fall', 'Popularity guarantees more gains', 'Popular shares are always overpriced and will fall'], 'Late buyers pay for excitement that may fade, leaving more room to fall.'),
    q('N', 'reasoning', 'Why ask “Would I want this if nobody were talking about it?”', 'It separates your view from crowd pressure', ['It predicts the next price move', 'It tells you whether the share is cheap or not', 'It is a legal requirement'], 'If the answer is no, the crowd rather than your plan is driving the decision.')
  ]
},
{
  title: 'Anchoring', level: 'Applied', minutes: 5,
  objectives: ['Explain anchoring.', 'Spot anchors such as purchase prices and past highs.', 'Calculate how far a price sits from an old high.'],
  intro: 'The first number you see tends to stick. Anchoring is relying too heavily on one reference number, like the price you paid or last year’s high, even when it says little about what something is worth now.',
  sections: [
    {h: 'Sticky numbers', blocks: [
      {p: '**Anchoring** happens when one number takes over your thinking. Common anchors in investing are the price you paid, a share’s all-time high, or a round number like $100. An investor might think a share is “cheap” because it is 40% below its old high, without asking why it fell. The old high might have been driven by hype, or the business might have changed for the worse. Another investor might refuse to sell until the price returns to what they paid, as if the market knows or cares about their cost. In both cases the anchor replaces a fresh look at the business and its value.'},
      {table: {head: ['Anchor', 'Typical thought', 'Better question'], rows: [['Purchase price', '“I’ll sell when it’s back to $50”', 'Is it worth holding today?'], ['Past high', '“It was $90, so $55 is a bargain”', 'Why did it fall?'], ['Round number', '“It must reach $100”', 'What do the earnings support?']]}}
    ]},
    {h: 'Resetting the anchor', blocks: [
      {p: 'A good way to loosen an anchor is to start your analysis from today’s facts. Look at the company’s earnings, its debts, its price compared with earnings, and the reasons for any big move. Ask what you would pay for it if you had never seen its price history. Analysts call this looking at fundamentals instead of the price chart alone, as earlier units on research showed. You can still note old highs, but treat them as history, not as a target the price owes you. Writing your reason for buying in a journal also helps, because you can later check the reason rather than the price you paid.'},
      chk('A share peaked at $90 and now trades at $54. How far below its high is it?', '−40%', ['−36%', '−60%', '+40%'], ['That is the $36 drop in dollars, not a percentage of $90.', 'That is the current price as a share of the high.', 'The price fell from the high, so the change is negative.'], 'Divide the $36 drop by the $90 high: −36 ÷ 90 = −40%.')
    ]}
  ],
  terms: [['Anchoring', 'Relying too heavily on one reference number.'], ['Reference point', 'A number you compare everything else to.'], ['All-time high', 'The highest price an asset has ever traded at.']],
  recap: ['One sticky number can drive a whole decision.', 'Purchase prices and old highs are common anchors.', 'Start from today’s facts, not price history.'],
  sources: [SRC.guide, SRC.risk],
  quiz: [
    q('F', 'concept', 'You think a share is cheap only because it was once much higher. Which bias is this?', 'Anchoring', ['Herd behaviour', 'Loss aversion', 'Mental accounting'], 'Anchoring means one reference number, like an old high, drives your judgement.'),
    q('F', 'concept', 'Which of these is a common anchor in investing?', 'The price you paid for a share', ['A company’s latest earnings report', 'Your target asset mix', 'A fund’s expense ratio'], 'Purchase prices often stick in the mind even though the market ignores them.'),
    c('A', 'A share’s high was $120 and it now trades at $84. How far below its high is it?', 'pctChange', [120, 84], 'pct1', [-36, 42.9, -42.9], ok => `Divide the $36 drop by the $120 high: −36 ÷ 120 = ${ok}.`),
    c('A', 'You paid $25 and the share is now $20. What rise gets it back to $25?', 'pctChange', [20, 25], 'pct1', [5, 20, 80], ok => `Divide the $5 needed by the $20 price now: 5 ÷ 20 = ${ok}.`),
    q('A', 'scenario', 'You won’t sell a weak share until it returns to your $50 cost. What is the problem?', 'The market ignores the price you paid', ['Shares always return to cost', 'Selling below cost is not allowed', 'Your cost is the best guide to what it’s worth'], 'Your cost is personal history; the decision should rest on today’s facts.'),
    q('A', 'scenario', 'A share fell 50% from its high. What is the best next step?', 'Find out why it fell before judging the price', ['Buy at once, since it is half price', 'Assume it will return to the high', 'Ignore the fall completely'], 'A big fall can reflect real problems; the old high is not a promise.'),
    q('N', 'reasoning', 'Why does starting from today’s facts weaken anchoring?', 'It replaces an old number with current evidence', ['It guarantees a correct valuation', 'It removes all price risk', 'It makes past prices meaningless for all investors'], 'Earnings, debts and current value give a fresh view that an anchor can’t.'),
    q('N', 'reasoning', 'Why write your buying reason in a journal?', 'You can later judge the reason, not your cost', ['It locks in a sale price', 'It makes the share rise', 'It sets a price at which you must sell'], 'A written reason gives a better test than the price you happened to pay.')
  ]
},
{
  title: 'Confirmation Bias', level: 'Applied', minutes: 5,
  objectives: ['Explain confirmation bias.', 'See how it shapes research.', 'Use a simple check that looks for disagreement.'],
  intro: 'Once we believe something, we tend to notice facts that support it and skip facts that challenge it. In investing, confirmation bias can turn research into a search for reasons to agree with yourself.',
  sections: [
    {h: 'Seeking agreement', blocks: [
      {p: '**Confirmation bias** is the habit of favouring information that supports what you already think. Suppose you own a company’s shares and like its products. You may read every positive article, follow fans of the company online, and skim past reports of falling sales or rising debt. Each positive story feels like proof, while warnings feel like noise. Over time your view becomes stronger, even though the evidence has not changed. Online feeds can make this worse, because they tend to show you more of what you already click on. The result can be holding an investment long after the facts have turned against it.'},
      {table: {head: ['Biased research', 'Balanced research'], rows: [['Reads only positive news', 'Reads the annual report’s risk section'], ['Follows fans of the company', 'Looks for the strongest critic'], ['Asks “Why am I right?”', 'Asks “What would prove me wrong?”']]}}
    ]},
    {h: 'Looking for the other side', blocks: [
      {p: 'A useful habit is to write down, before buying, what would change your mind. For example: “If sales fall two years in a row, or debt rises above earnings, I will review this holding.” Then, during reviews, look for those signs on purpose. You can also read the risk factors in a company’s annual report, which earlier units showed is a required part of the 10-K filing. Another check is to argue the opposite case out loud or in your journal. If you cannot state a sensible reason someone might sell, you probably have not looked hard enough at the other side.'},
      chk('Before buying, what is the most useful note to write?', 'What would change my mind', ['Every reason I am right', 'The price I hope to reach', 'Who else owns the share'], ['That list feeds the bias instead of testing it.', 'A target price is not a test of your reasoning.', 'Other owners say little about the investment itself.'], 'Writing down what would prove you wrong makes you look for it later.')
    ]}
  ],
  terms: [['Confirmation bias', 'Favouring information that supports what you already think.'], ['Disconfirming evidence', 'Facts that challenge your current view.'], ['Risk factors', 'The section of a 10-K listing major risks.']],
  recap: ['We tend to seek facts that agree with us.', 'Feeds and fans can strengthen the bias.', 'Write down what would change your mind.'],
  sources: [SRC.guide, SRC.risk],
  quiz: [
    q('F', 'concept', 'You read only articles praising a share you own. Which bias is this?', 'Confirmation bias', ['Anchoring', 'Recency bias', 'Overconfidence'], 'Favouring information that supports your view is confirmation bias.'),
    q('F', 'concept', 'Which part of a 10-K helps you see the other side?', 'The risk factors section', ['The cover page', 'The list of directors’ names', 'The share price chart'], 'Risk factors list the major things that could hurt the business.'),
    q('F', 'concept', 'Which question best counters confirmation bias?', 'What would prove me wrong?', ['Why am I right?', 'Who agrees with me?', 'How high can it go?'], 'Asking what would prove you wrong sends you looking for challenging facts.'),
    q('A', 'scenario', 'Your note says “review if sales fall two years running”. Sales just did. What fits?', 'Review the holding as you planned', ['Ignore it, since you still like the products', 'Delete the note', 'Buy more to show confidence'], 'Your own written test has been met, so the plan says to review.'),
    q('A', 'scenario', 'Your feed shows only fans of a company you own. What is a good step?', 'Seek out a well-argued critical view', ['Follow even more fans', 'Stop reading about it at all', 'Assume critics just want the price to fall'], 'Hearing the strongest opposite case gives a more balanced picture.'),
    q('A', 'scenario', 'You can’t think of any reason someone would sell your favourite share. What does this suggest?', 'You may not have looked at the other side', ['The share has no risks at all', 'Your research has already covered every risk', 'It is time to buy much more'], 'Every investment has risks; not seeing any suggests one-sided research.'),
    q('N', 'reasoning', 'Why can confirmation bias grow stronger over time?', 'Each agreeing story feels like new proof', ['Prices always confirm your view', 'Evidence changes to match beliefs', 'New stories always add more real evidence'], 'Collecting only agreeing stories hardens a view without new evidence.'),
    q('N', 'reasoning', 'Why set your “change my mind” test before buying?', 'You judge it before you feel attached', ['It guarantees the share will rise', 'It is needed to place an order', 'It lets you skip reviewing the holding later'], 'Rules set in advance are harder to explain away once you own the share.')
  ]
},
{
  title: 'Recency and Hindsight', level: 'Applied', minutes: 5,
  objectives: ['Explain recency bias.', 'Explain hindsight bias.', 'Compare a recent return with a long average.'],
  intro: 'Recent events feel more important than older ones, and past events feel obvious once we know how they ended. These two biases, recency and hindsight, distort how investors read the market.',
  sections: [
    {h: 'Recency bias', blocks: [
      {p: '**Recency bias** means giving recent events too much weight. After two strong years, investors often expect strong returns to continue and may take on more risk. After a sharp fall, they may expect more falls and avoid investing altogether. Markets do have long stretches of rises and falls, but a short run of results tells you little about the next one. A fictional fund that returned 30% last year may have averaged 7% a year over twenty years. Planning around the 30% would set expectations far too high. Looking at long periods, including bad years, gives a more realistic picture of the risk and return you are signing up for.'},
      {table: {head: ['Recent event', 'Recency reaction', 'Longer view'], rows: [['Two great years', 'Expect more of the same', 'Check long-run averages'], ['A crash', 'Avoid stocks for years', 'Crashes have been followed by recoveries'], ['A calm year', 'Assume risk is low', 'Calm periods don’t last forever']]}}
    ]},
    {h: 'Hindsight bias', blocks: [
      {p: '**Hindsight bias** is the feeling, after something happens, that you “knew it all along”. Once a crash or a rally is over, the causes look obvious, and it is easy to think it was predictable. That feeling can make you overconfident about predicting the next move. It can also make you harsh on yourself for not acting, even though the outcome was uncertain at the time. A journal helps here too. If you wrote down what you expected before an event, you can compare it with what happened, instead of relying on memory, which tends to edit itself to fit the result.'},
      chk('A fund returned 30% last year but averaged 7% over twenty years. Which is better for planning?', 'The 7% long-run average', ['The 30% recent return', 'The average of the two numbers', 'Neither; returns can’t be studied'], ['One year is too short to plan around and invites recency bias.', 'Mixing one year with twenty years gives the year too much weight.', 'Long-run figures still help set realistic expectations.'], 'A long period includes good and bad years, so it suits planning better.')
    ]}
  ],
  terms: [['Recency bias', 'Giving recent events too much weight.'], ['Hindsight bias', 'Feeling that past events were obvious all along.'], ['Long-run average', 'The typical yearly result over many years.']],
  recap: ['Recent results tell you little about the next ones.', 'Past events feel more predictable than they were.', 'Journals record what you expected before events.'],
  sources: [SRC.risk, SRC.guide],
  quiz: [
    q('F', 'concept', 'After two great years you expect a third. Which bias is this?', 'Recency bias', ['Hindsight bias', 'Anchoring', 'Loss aversion'], 'Recency bias gives recent results too much weight in your expectations.'),
    q('F', 'concept', 'After a crash you think “I knew it all along”. Which bias is this?', 'Hindsight bias', ['Recency bias', 'Herd behaviour', 'Mental accounting'], 'Hindsight bias makes past events feel more predictable than they were.'),
    c('A', 'A fund rose 24% last year; its long-run average is 8%. How many points above average is that?', 'diff', [24, 8], 'num1', [32, 3, 8], ok => `Subtract the average from last year’s return: 24 − 8 = ${ok} points.`),
    c('A', 'Your journal predicted 5% and the result was −12%. How far off were you, in points?', 'diff', [5, -12], 'num1', [7, -17, 60], ok => `Subtract the result from the guess: 5 − (−12) = ${ok} points.`),
    q('A', 'scenario', 'After a crash a friend says they will never buy shares again. What is the likely bias?', 'Recency bias from the recent fall', ['Overconfidence in their picks', 'Anchoring to a round number', 'Mental accounting'], 'A fresh painful event can overshadow the longer history of recoveries.'),
    q('A', 'scenario', 'A calm year leads you to raise your stock target sharply. What fits?', 'Base risk on your goals, not one calm year', ['Raise it further next year', 'Assume calm years always follow', 'Raise it, since low swings mean low risk ahead'], 'Calm periods can end suddenly, so one quiet year is a poor guide to risk.'),
    q('N', 'reasoning', 'Why is memory a weak record of what you expected?', 'Memory tends to edit itself to fit the outcome', ['Memory is always accurate', 'Expectations never change', 'Memory is reliable for big events like crashes'], 'Written notes made before an event can’t be rewritten by hindsight.'),
    q('N', 'reasoning', 'Why can hindsight bias lead to overconfidence?', 'Past moves look predictable, so the next seems so too', ['It shows markets are easy to predict', 'It lowers your trading costs', 'It shows the next big move will be just as easy to see'], 'If the past feels obvious, predicting the future can feel easy too.')
  ]
},
{
  title: 'Selling Winners, Keeping Losers', level: 'Applied', minutes: 5,
  objectives: ['Explain the disposition effect.', 'See how it hurts a portfolio over time.', 'Compare two holdings on today’s facts.'],
  intro: 'Many investors sell shares that have risen to lock in a win, and hold shares that have fallen to avoid admitting a loss. This pattern, called the disposition effect, can leave a portfolio full of its weakest ideas.',
  sections: [
    {h: 'The pattern', blocks: [
      {p: 'The **disposition effect** combines several biases you have already met. Selling a winner feels good, because it turns a paper gain into a real one. Selling a loser feels bad, because it makes the loss final, which is loss aversion at work. Anchoring to the purchase price adds to it: the investor waits for the loser to “get back to even”. Over time, this can leave a portfolio holding mostly the shares that disappointed, while the strong performers have been sold early. In a taxable account, it can also be the opposite of what tax planning suggests, since realised losses can often offset gains, a topic Unit 70 covers.'},
      {table: {head: ['Holding', 'Since you bought', 'Biased urge', 'Better test'], rows: [['Share A', '+30%', 'Sell to lock in the win', 'Does it still fit my plan?'], ['Share B', '−25%', 'Hold until back to even', 'Would I buy it today?'], ['Fund C', '+2%', 'Ignore it', 'Is it still the right weight?']]}}
    ]},
    {h: 'A fairer test', blocks: [
      {p: 'A fairer approach is to treat every holding the same way. For each one, ask whether you would buy it today at today’s price, and whether its size still fits your position caps and target mix. Your purchase price is not part of that test. Sometimes the answer will be to trim a winner, because it has grown too large, which is ordinary rebalancing. Sometimes it will be to sell a loser because the reason you bought it no longer holds. The point is that the decision comes from your rules and today’s facts, not from the pleasure of a gain or the pain of a loss.'},
      chk('You need $1,000. A is up 30% and fits your plan; B is down 25% and its story broke. What fits?', 'Sell Share B', ['Sell Share A to lock in the gain', 'Sell half of each, to be fair', 'Borrow the $1,000 instead'], ['Selling the winner just for the good feeling is the disposition effect.', 'Splitting evenly ignores that one holding no longer fits.', 'Borrowing adds cost and avoids the real decision.'], 'Share B fails the “would I buy it today?” test, so it is the one to sell.')
    ]}
  ],
  terms: [['Disposition effect', 'Selling winners too early and holding losers too long.'], ['Paper gain', 'A rise in value that has not been sold yet.'], ['Realised loss', 'A loss that becomes final when you sell.']],
  recap: ['Investors often sell winners and keep losers.', 'It mixes loss aversion with anchoring.', 'Test every holding on today’s facts and your rules.'],
  sources: [SRC.guide, SRC.alloc],
  quiz: [
    q('F', 'concept', 'Selling winners quickly while holding losers too long is called what?', 'The disposition effect', ['Dollar-cost averaging', 'Rebalancing', 'Diversification'], 'The disposition effect is the habit of locking in gains and avoiding final losses.'),
    q('F', 'concept', 'Which earlier bias helps explain holding a loser?', 'Loss aversion', ['Overconfidence', 'Herd behaviour', 'Recency bias'], 'Selling would make the loss final, which loss aversion pushes us to avoid.'),
    c('A', 'You bought at $40 and the share is now $52. What is your paper gain in percent?', 'pctChange', [40, 52], 'pct1', [12, 23.1, 52], ok => `Divide the $12 rise by the $40 cost: 12 ÷ 40 = ${ok}.`),
    c('A', 'You bought at $60 and the share is now $45. What is your paper loss in percent?', 'pctChange', [60, 45], 'pct1', [-15, 33.3, -33.3], ok => `Divide the $15 drop by the $60 cost: −15 ÷ 60 = ${ok}.`),
    q('A', 'scenario', 'A winner has grown to 12% of your portfolio against a 5% cap. What fits?', 'Trim it back toward the cap', ['Sell all of it to lock in the gain', 'Leave it, since it is winning', 'Buy more to ride the trend'], 'Trimming to the cap follows your rules rather than the feeling of a win.'),
    q('A', 'scenario', 'A share is down 30% but its business is still growing as you expected. What fits?', 'Keep it if it still passes your test', ['Sell it only because it is down', 'Double it to get back to even faster', 'Sell it, since any share down 30% has a problem'], 'A fall alone is not a reason to sell; the reason for owning it still holds.'),
    q('N', 'reasoning', 'Why can the disposition effect weaken a portfolio over time?', 'Strong holdings get sold and weak ones stay', ['It always lowers trading costs', 'It makes every holding grow', 'Selling winners early always locks in better returns'], 'Repeatedly selling winners and keeping losers tilts the portfolio to weaker ideas.'),
    q('N', 'reasoning', 'Why leave your purchase price out of a sell decision?', 'It reflects your history, not the investment’s value', ['Your cost is what decides whether a sale makes sense', 'Brokers hide it from you', 'It changes every day'], 'Today’s facts and your rules describe the investment; your cost does not.')
  ]
},
{
  title: 'Mental Accounting', level: 'Applied', minutes: 5,
  objectives: ['Explain mental accounting.', 'See when it helps and when it hurts.', 'Compare money in different “pots” fairly.'],
  intro: 'People tend to sort money into mental pots, such as “house money”, “savings” or “fun money”, and treat each pot differently. This mental accounting can help with budgeting but can also lead to odd investing choices.',
  sections: [
    {h: 'Pots of money', blocks: [
      {p: '**Mental accounting** is treating money differently depending on where it came from or what label it has. A dollar is a dollar, but people often spend a tax refund or a bonus more freely than their salary. Investors sometimes treat gains as “house money” and take bigger risks with it, as if losing it would not count. Some keep cash in a low-interest savings account while carrying a high-interest credit card balance, because the savings feel set aside. Mental pots are not always bad. Separate goals, like an emergency fund and a retirement fund, can make a plan easier to follow. The trouble starts when the labels hide the real costs or risks.'},
      {table: {head: ['Pot', 'Mental-accounting thought', 'Whole-picture check'], rows: [['Past gains', '“It’s house money, so I can gamble it”', 'Gains are your money too'], ['Tax refund', '“It’s a bonus, so spend it all”', 'Does it serve a goal?'], ['Savings plus card debt', '“The savings are untouchable”', 'Compare the two interest rates']]}}
    ]},
    {h: 'Looking at the whole picture', blocks: [
      {p: 'A useful check is to look at all your money together, using your net worth and your goals. Ask whether a choice would make sense if the money had no label. For example, keeping $3,000 earning 1% while owing $3,000 on a card at 22% costs about $630 a year in the gap between the two rates. Paying off the card might make more sense, as long as your emergency fund stays healthy. In investing, a gain should face the same rules as the money you first put in. Your position caps and target mix apply to your whole portfolio, not just to the part you think of as “original” money.'},
      chk('You hold $3,000 earning 1% and owe $3,000 at 22%. What is the yearly gap?', '$630', ['$30', '$660', '$21'], ['That is only the interest you earn, not the gap.', 'That is only the interest you pay, not the gap.', 'That subtracts the rates as dollars, not as percents of $3,000.'], 'You pay $660 and earn $30, so the gap is $660 − $30 = $630 a year.')
    ]}
  ],
  terms: [['Mental accounting', 'Treating money differently because of its label or source.'], ['House money', 'Gains that feel less “real” than money you put in.'], ['Net worth', 'What you own minus what you owe.']],
  recap: ['People sort money into mental pots.', 'Pots help with goals but can hide costs.', 'Check choices as if the money had no label.'],
  sources: [SRC.guide, SRC.alloc],
  quiz: [
    q('F', 'concept', 'Treating a bonus more loosely than salary is an example of what?', 'Mental accounting', ['Diversification', 'Anchoring', 'Recency bias'], 'Mental accounting treats money differently because of its source or label.'),
    q('F', 'concept', 'What does “house money” usually mean for an investor?', 'Past gains that feel less real', ['Money saved for a house deposit', 'Money held by the broker', 'A type of index fund'], 'Investors sometimes risk gains more freely, as if losing them doesn’t count.'),
    c('A', 'You earn 1.5% on $4,000 of savings. How much interest is that in a year?', 'interest', [4000, 1.5], 'usd', [600, 6000, 15], ok => `Multiply the balance by the rate: 4,000 × 1.5% = ${ok}.`),
    c('A', 'You owe $4,000 on a card at 24%. What interest does that cost in a year?', 'interest', [4000, 24], 'usd', [24, 9600, 400], ok => `Multiply the balance by the rate: 4,000 × 24% = ${ok} a year.`),
    q('A', 'scenario', 'Your gains feel like “house money”, so you plan to risk them on one share. What fits?', 'Apply the same caps to gains as to savings', ['Go ahead, since gains don’t count', 'Risk your savings too', 'Move all gains into the same share'], 'Gains are your money; position caps apply to the whole portfolio.'),
    q('A', 'scenario', 'You keep a separate emergency fund and a retirement fund. Is this mental accounting a problem?', 'No; separate goals can make plans easier', ['Yes; all pots are always harmful', 'Yes; emergency funds are not allowed', 'No; it removes all investment risk'], 'Pots that match real goals can help, as long as they don’t hide costs.'),
    q('N', 'reasoning', 'Why can mental pots hide real costs?', 'A label can stop you comparing rates and risks', ['Labels change interest rates', 'Pots are taxed differently by law', 'Separate pots always earn the same interest'], 'Untouchable savings next to costly debt is a common hidden cost.'),
    q('N', 'reasoning', 'Why judge a choice as if the money had no label?', 'A dollar has the same value wherever it came from', ['Money from gains should be treated as less important', 'It makes every choice risk-free', 'It removes the need for goals'], 'Removing the label shows whether the choice makes sense on its own.')
  ]
},
{
  title: 'Building Habits That Beat Bias', level: 'Applied', minutes: 5,
  objectives: ['Build a simple bias checklist.', 'Use cooling-off periods and written rules.', 'Track your own patterns in the practice account.'],
  intro: 'You can’t switch biases off, but you can build habits that catch them. A short checklist, a cooling-off period and a journal in your practice account turn this unit’s ideas into routines you can actually follow.',
  sections: [
    {h: 'A pre-trade checklist', blocks: [
      {p: 'Before any practice trade, run through a short checklist. **Why am I doing this?** If the honest answer is fear, excitement or “everyone is”, stop. **Does it fit my plan?** Check your target mix and position caps. **What would change my mind?** Write it down. **Would I do this if nobody were talking about it?** Then add a **cooling-off period**: wait a set time, such as a day, before acting on any idea that is not part of your plan. Many urges fade within hours. Planned actions, such as scheduled rebalancing, can go ahead without waiting, because they were decided calmly in advance.'},
      {table: {head: ['Question', 'Bias it catches'], rows: [['Why am I doing this?', 'Fear, FOMO, herding'], ['Does it fit my caps and mix?', 'Overconfidence, house money'], ['What would change my mind?', 'Confirmation bias'], ['Would I buy it today?', 'Anchoring, disposition effect']]}}
    ]},
    {h: 'Tracking yourself in TradeQuest', blocks: [
      {p: 'For the next month, log each practice trade in your journal with the date, the reason, how you felt and what would change your mind. Once a week, look back. Count how many trades came from your plan and how many from an urge. Note any trades you made right after a big price move, and how they turned out. You may find that you trade more after rallies, or that you avoid selling losers. Those patterns are your personal biases. Practice money makes this safe to study, though real money will feel stronger. Turn each pattern you find into a new written rule.'},
      chk('In a month you logged 20 practice trades; 8 came from urges, not your plan. What share is that?', '40%', ['8%', '60%', '12%'], ['That treats the count of 8 as a percentage.', 'That is the share of trades that followed the plan.', 'That is 20 minus 8, not a percentage.'], 'Divide urge trades by all trades: 8 ÷ 20 = 40%.')
    ]}
  ],
  terms: [['Checklist', 'A fixed list of questions to answer before acting.'], ['Cooling-off period', 'A set wait before acting on an unplanned idea.'], ['Trading journal', 'A record of each trade, its reason and your feelings.']],
  recap: ['A short checklist catches common biases.', 'A cooling-off period lets urges fade.', 'A journal reveals your personal patterns.'],
  sources: [SRC.guide, SRC.alloc],
  quiz: [
    q('F', 'concept', 'What is a cooling-off period in investing?', 'A set wait before acting on an unplanned idea', ['A pause in trading set by the exchange', 'A break between lessons', 'A fund that holds only cash'], 'Waiting gives urges time to fade before you act.'),
    q('F', 'concept', 'Which checklist question targets confirmation bias?', 'What would change my mind?', ['How high could it go?', 'Who else is buying it?', 'How fast can I sell?'], 'Naming what would prove you wrong sends you looking for the other side.'),
    c('A', 'You logged 25 practice trades; 10 came from urges. What share is that?', 'pctOf', [10, 25], 'pct1', [10, 60, 250], ok => `Divide urge trades by all trades: 10 ÷ 25 = ${ok}.`),
    c('A', 'Of 16 practice trades, 12 followed your plan. What share followed it?', 'pctOf', [12, 16], 'pct1', [12, 25, 133.3], ok => `Divide planned trades by all trades: 12 ÷ 16 = ${ok}.`),
    q('A', 'scenario', 'Your scheduled rebalancing date arrives. Should you wait a day first?', 'No; planned actions can go ahead as set', ['Yes; every trade needs a wait, even planned ones', 'Yes; wait until prices feel calmer', 'No; skip it this time instead'], 'Planned actions were decided calmly, so a cooling-off period isn’t needed.'),
    q('A', 'scenario', 'Your journal shows you trade most right after big rallies. What fits?', 'Add a rule, such as a wait after big moves', ['Trade even more after rallies', 'Nothing; rallies are the best time to trade', 'Ignore it, since practice doesn’t count'], 'Turning a pattern into a rule is how the journal protects you.'),
    q('N', 'reasoning', 'Why might real money feel different from practice?', 'Real gains and losses trigger stronger emotions', ['Real prices move more slowly', 'Practice trades are never recorded', 'Practice trades use slower, simplified prices'], 'Practice makes patterns safe to study, but real stakes feel stronger.'),
    q('N', 'reasoning', 'Why does a checklist work better than willpower?', 'It runs the same checks even when you’re emotional', ['It predicts prices correctly', 'It removes all risk from trades', 'It works best when you skip it in a calm market'], 'A fixed routine doesn’t depend on how you feel in the moment.')
  ]
}
];

const exam = [
  x(1, 'F', 'concept', 'Which two things does behavioral finance say shape investing mistakes?', 'Mental shortcuts and emotions', ['Interest rates and inflation', 'Fees and commissions on every trade', 'Earnings and dividends'], 'Shortcuts and feelings can push investors away from their plans.'),
  xc(1, 'A', 'You buy at $70 and sell in fear at $56. What is your return?', 'pctChange', [70, 56], 'pct1', [-14, 25, -25], ok => `Divide the $14 drop by the $70 you paid: −14 ÷ 70 = ${ok}.`),
  x(2, 'F', 'concept', 'Which bias makes a $100 loss feel worse than a $100 gain feels good?', 'Loss aversion', ['Herd behaviour', 'Hindsight bias', 'Anchoring'], 'Loss aversion means losses are felt more sharply than equal gains.'),
  xc(2, 'A', 'A holding falls from $5,000 to $4,000. What gain gets it back to $5,000?', 'pctChange', [4000, 5000], 'pct1', [20, 1000, 80], ok => `Divide the $1,000 needed by the $4,000 left: 1,000 ÷ 4,000 = ${ok}.`),
  xc(3, 'A', 'You make 12 trades a month at $6 each. What is the yearly cost?', 'product', [12, 6, 12], 'usd', [72, 144, 18], ok => `Monthly cost is 12 × $6 = $72; over 12 months that is ${ok}.`),
  x(3, 'N', 'reasoning', 'Why do position caps help against overconfidence?', 'They limit the damage if a sure idea fails', ['They make every idea succeed', 'They let you put more money into your best ideas', 'They predict which ideas will win'], 'Caps keep any single confident bet from sinking the whole portfolio.'),
  x(4, 'F', 'concept', 'Buying mainly because everyone else is buying is called what?', 'Herd behaviour', ['Mental accounting', 'Disposition effect', 'Rebalancing'], 'Herd behaviour means copying the crowd instead of judging for yourself.'),
  x(4, 'A', 'scenario', 'A forum promises a share will “double by next week”. What fits best?', 'Treat it as a warning sign and check your plan', ['Buy before others do', 'Borrow money to buy more of it', 'Sell your index funds to join in'], 'Promises of fast, certain gains are a common warning sign of hype or fraud.'),
  xc(5, 'A', 'A share’s high was $150; it now trades at $105. How far below its high is it?', 'pctChange', [150, 105], 'pct1', [-45, 42.9, -42.9], ok => `Divide the $45 drop by the $150 high: −45 ÷ 150 = ${ok}.`),
  x(5, 'N', 'reasoning', 'Why is an old high a poor guide to what a share is worth?', 'The business or mood may have changed since', ['Old highs always return', 'Shares tend to return to their highest price', 'Prices can’t fall below old highs'], 'An old high is history; current facts decide value.'),
  x(6, 'F', 'concept', 'Favouring news that supports what you already believe is called what?', 'Confirmation bias', ['Recency bias', 'Loss aversion', 'Overconfidence'], 'Confirmation bias filters evidence toward your existing view.'),
  x(6, 'A', 'scenario', 'You wrote “review if debt passes earnings”. Debt now has. What fits?', 'Review the holding as planned', ['Ignore it, since you like the company', 'Rewrite the rule to a higher level', 'Buy more to show confidence'], 'A test set before buying should be honoured when it is met.'),
  x(7, 'F', 'concept', 'Expecting last year’s big return to repeat is an example of what?', 'Recency bias', ['Hindsight bias', 'Mental accounting', 'Herd behaviour'], 'Recency bias gives recent results too much weight.'),
  xc(7, 'A', 'A fund returned −18% last year; its long-run average is 7%. How far below average was it?', 'diff', [7, -18], 'num1', [11, -11, 18], ok => `Subtract last year’s result from the average: 7 − (−18) = ${ok} points.`),
  x(8, 'A', 'scenario', 'You need cash. A winner still fits your plan; a loser’s story has broken. What fits?', 'Sell the loser', ['Sell the winner to lock in a gain', 'Sell half of each', 'Wait until the loser is back to even'], 'The loser fails the “would I buy it today?” test, so it should go first.'),
  x(8, 'N', 'reasoning', 'Which two biases combine in the disposition effect?', 'Loss aversion and anchoring', ['Herding and recency', 'Hindsight and FOMO', 'Overconfidence and mental accounting'], 'Avoiding final losses and fixating on cost both keep losers in place.'),
  xc(9, 'A', 'You owe $2,000 at 20% and hold $2,000 earning 2%. What is the yearly gap?', 'diff', [400, 40], 'usd', [440, 40, 18], ok => `You pay $400 and earn $40, so the gap is $400 − $40 = ${ok}.`),
  x(9, 'N', 'reasoning', 'Why should gains face the same rules as your original money?', 'Gains are your money and can be lost too', ['Gains can’t be lost', 'Gains are taxed at 100%', 'Gains are profit, so you can afford to risk them'], 'Calling gains “house money” invites risks you wouldn’t take with savings.'),
  x(10, 'F', 'concept', 'What does a cooling-off period give an unplanned idea?', 'Time for an urge to fade before acting', ['A guaranteed better price', 'A better chance of buying at the low', 'Approval from your broker'], 'Many urges fade within hours; waiting lets the plan decide.'),
  xc(10, 'A', 'Of 30 practice trades, 21 followed your plan. What share followed it?', 'pctOf', [21, 30], 'pct1', [21, 30, 142.9], ok => `Divide planned trades by all trades: 21 ÷ 30 = ${ok}.`)
];

module.exports = {unit: 57, tier: 'compact', status: 'complete', title: 'Behavioral Finance and Investor Psychology', lessons, exam, sources: SRC};
