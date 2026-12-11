/* Unit 50: Combining Technical and Fundamental Analysis (compact tier, plain-language standard). Closes the
   technical-analysis block (46–50).
   Facts checked 2026-12-11 against sources already verified for earlier units:
   - Financial statements (income statement, balance sheet, cash flow) and what they show (SEC, Beginners’ Guide to
     Financial Statements; FINRA, Using Financial Statements to Evaluate Investment Opportunities).
   - The 10-K is the annual report public companies file, with audited statements and risk factors (Investor.gov,
     How to Read a 10-K).
   - Prices rise and fall; past performance does not guarantee future results (Investor.gov, Stocks FAQs; Risk and
     return).
   Source gap: no primary source in the library compares technical and fundamental approaches or measures how well
   either works. Both are taught as ways of organising information, with no success rates claimed. All companies
   and numbers are fictional; calculations use pe, eps, margin, pctChange, diff, ratio and pctOf from
   tools/formulas.js. */
const {pick} = require('./sources');
const {q, x, c, xc, chk} = require('./compact');
const SRC = pick('finStatements', 'finraStatements', 'read10k', 'stocks', 'risk');

const lessons = [
{
  title: 'Two Ways to Look at a Share', level: 'Foundational', minutes: 5,
  objectives: ['Define fundamental and technical analysis.', 'Name the questions each one answers.', 'See why many investors use both.'],
  intro: 'Fundamental analysis studies the business behind a share. Technical analysis studies the share’s price and volume. They ask different questions, and each has blind spots the other can partly cover.',
  sections: [
    {h: 'Two questions', blocks: [
      {p: '**Fundamental analysis** asks: is this a good business, and is the price reasonable for what it earns? It uses sales, profits, debts and cash flow from financial statements. **Technical analysis** asks: how have buyers and sellers behaved, and what is the price trend? It uses charts, volume and indicators. One looks at the company; the other looks at the market’s reaction to the company.'},
      {table: {head: ['', 'Fundamental', 'Technical'], rows: [['Main data', 'Financial statements', 'Price and volume'], ['Main question', 'What is it worth?', 'How is it trading?'], ['Typical horizon', 'Years', 'Days to months'], ['Big blind spot', 'Timing and mood', 'The business itself']]}}
    ]},
    {h: 'Why combine them', blocks: [
      {p: 'A great business can still be bought at a poor price or during a long slide. A strong chart can belong to a weak business carried by excitement. Using both can help you avoid some obvious mistakes, such as buying a falling share without checking whether the business is failing. Neither approach removes risk, and neither can predict prices. In TradeQuest, the company profile gives you fictional fundamentals and the chart gives you price history, so you can practise both.'},
      chk('Which question does technical analysis mainly try to answer?', 'How is the share trading?', ['Is the firm’s debt load safe for its size?', 'How much profit did it make last year?', 'Who sits on the company’s board?'], ['Debt comes from the balance sheet, a fundamental source.', 'Profit is a fundamental figure from the income statement.', 'Board membership is company information, not trading data.'], 'Technical analysis studies price and volume, which show how a share is trading.')
    ]}
  ],
  terms: [['Fundamental analysis', 'Judging a share by the business behind it.'], ['Technical analysis', 'Judging a share by its price and volume.'], ['Blind spot', 'Something a method cannot see.']],
  recap: ['Fundamentals study the business.', 'Technicals study price and volume.', 'Each has blind spots; neither predicts prices.'],
  sources: [SRC.finStatements, SRC.stocks],
  quiz: [
    q('F', 'concept', 'Which data does fundamental analysis mainly use?', 'Financial statements', ['Candlestick patterns on daily charts', 'Volume bars', 'Moving averages'], 'Fundamentals come from a company’s sales, profits, debts and cash.'),
    q('F', 'concept', 'What is a blind spot of technical analysis?', 'The business itself', ['Recent price trends and turning points', 'Trading volume', 'Price momentum'], 'Charts show how a share trades, not how the business is doing.'),
    q('A', 'scenario', 'A share has a strong chart but the firm loses more money each year. What fits?', 'Check if excitement is driving it', ['Trust the chart, since losses never matter', 'Assume the losses will end', 'Ignore both views'], 'A strong chart can come from excitement about a weak business.'),
    c('A', 'A fictional firm earned $30 million with 10 million shares. What is its EPS?', 'eps', [30000000, 10000000], 'usd2', [0.3, 30, 300], ok => `Earnings divided by shares: $30m ÷ 10m = ${ok} per share.`),
    q('A', 'scenario', 'A great business has fallen 40% in a long slide. What does combining views suggest?', 'Check why before buying', ['Buy at once, because the business is great', 'Sell, as charts beat business', 'Wait for the share to double'], 'A good business can still slide for a reason worth knowing.'),
    c('A', 'A share trades at $45 and its EPS is $3. What is its P/E?', 'pe', [45, 3], 'num1', [135, 0.1, 42], ok => `Price divided by earnings per share: 45 ÷ 3 = ${ok}.`),
    q('N', 'reasoning', 'Why can’t combining both methods remove risk?', 'Neither can predict prices', ['Combining doubles the risk', 'Regulators forbid using both', 'Charts and statements always agree'], 'Both describe the past and present; the future stays uncertain.'),
    q('N', 'reasoning', 'Why do the two methods often suit different horizons?', 'They answer different questions', ['One is newer than the other', 'Only one uses real data', 'Brokers set the horizons'], 'Value plays out over years; trading behaviour over days and months.')
  ]
},
{
  title: 'What the Business Tells You', level: 'Foundational', minutes: 5,
  objectives: ['Recall key fundamental measures.', 'Calculate margin and growth.', 'Find these figures in a filing.'],
  intro: 'Fundamental analysis starts with a few core numbers: sales, profit, margins, debt and cash flow. You met them in earlier units; here they become one half of a combined view.',
  sections: [
    {h: 'The core numbers', blocks: [
      {p: 'The **income statement** shows sales (revenue) and profit. The **balance sheet** shows what the company owns and owes. The **cash flow statement** shows cash coming in and going out. Public companies file these in their annual 10-K report, which also lists risk factors. A quick fundamental check asks: are sales growing, is the firm profitable, can it handle its debts, and does it produce cash?'},
      {table: {head: ['Measure', 'Where to find it', 'What it shows'], rows: [['Revenue growth', 'Income statement', 'Is the business growing?'], ['Profit margin', 'Income statement', 'How much of each sale is kept'], ['Debt', 'Balance sheet', 'What it owes'], ['Operating cash flow', 'Cash flow statement', 'Cash made by the business']]}}
    ]},
    {h: 'Reading trends, not one number', blocks: [
      {p: 'A single year can mislead. One unusual sale or cost can make profit jump or slump. Look at several years together: steady growth in sales and cash flow often says more than one big profit figure. Compare the company with similar firms too, since a normal margin in one industry would be poor in another. These checks describe the business; they don’t tell you when the share price will move.'},
      chk('A firm’s sales rose from $200 million to $230 million. What was the growth?', '15%', ['30%', '13%', '115%'], ['That is the dollar rise written as a percent.', 'That divides by the new figure, not the old.', 'That is the new figure as a share of the old.'], 'Divide the rise by the start: (230 − 200) ÷ 200 = 15%.')
    ]}
  ],
  terms: [['Revenue', 'Money from sales before costs.'], ['Profit margin', 'Profit as a percentage of revenue.'], ['10-K', 'The annual report a public company files with the SEC.']],
  recap: ['Use revenue, margin, debt and cash flow.', 'Look at several years, not one.', 'Fundamentals don’t time the price.'],
  sources: [SRC.finStatements, SRC.read10k, SRC.finraStatements],
  quiz: [
    q('F', 'concept', 'Which statement shows what a company owns and owes?', 'Balance sheet', ['Income statement', 'Cash flow statement', 'Proxy statement'], 'The balance sheet lists assets and liabilities at a point in time.'),
    q('F', 'concept', 'Where do U.S. public companies publish yearly audited statements?', 'In the 10-K', ['On the price chart', 'In press interviews', 'On social media'], 'The annual 10-K includes audited financial statements and risk factors.'),
    c('A', 'Profit was $18 million on revenue of $120 million. What is the margin?', 'margin', [18, 120], 'pct1', [6.7, 1.8, 18], ok => `Profit divided by revenue: 18 ÷ 120 = ${ok}.`),
    c('A', 'Operating cash flow fell from $50 million to $40 million. What was the change?', 'pctChange', [50, 40], 'pct1', [-10, 25, -25], ok => `Change divided by the start: (40 − 50) ÷ 50 = ${ok}.`),
    q('A', 'scenario', 'Profit doubled in one year after the firm sold a building. What is wise?', 'Separate the one-off from normal profit', ['Expect profit to double again', 'Treat it as normal growth from the core business', 'Ignore the sale entirely'], 'A one-off sale can make a single year look far better than usual.'),
    q('A', 'scenario', 'A grocer’s 3% margin looks tiny next to a software firm’s 30%. What fits?', 'Compare with similar firms', ['The grocer is failing', 'Software is always better', 'Margins don’t matter'], 'Normal margins differ a lot between industries.'),
    q('N', 'reasoning', 'Why look at several years of figures?', 'One year can be unusual', ['Filings are only correct every few years', 'Older years are always better', 'Regulators require it of investors'], 'Trends smooth out one-off gains and losses.'),
    q('N', 'reasoning', 'Why don’t strong fundamentals tell you when to buy?', 'Prices can ignore them for a while', ['Fundamentals change hourly', 'Charts set the fundamentals', 'They are always a year out of date by filing time'], 'The market can take a long time to reflect business results, or never fully do so.')
  ]
},
{
  title: 'What the Chart Tells You', level: 'Foundational', minutes: 5,
  objectives: ['Recall key technical observations.', 'Describe what a chart adds to fundamentals.', 'Keep chart claims modest.'],
  intro: 'The chart shows how other investors have reacted to the business and to news. That reaction can confirm, ignore or contradict what the fundamentals suggest.',
  sections: [
    {h: 'Useful chart facts', blocks: [
      {p: 'From earlier units you can read the **trend** (rising, falling or sideways), where prices have often paused (**support** and **resistance** zones), how **volume** has changed and how fast prices have moved (**momentum**). These facts describe the market’s behaviour. A fundamental investor might use them to notice that a share is in a steep slide, which is a reason to look for news before acting.'},
      {table: {head: ['Chart fact', 'What it can add'], rows: [['Long downtrend', 'Others may know something; check the news'], ['Heavy volume on a drop', 'Many traders reacted strongly'], ['Price near a recent high', 'Expectations may already be high'], ['Calm sideways range', 'Little new information lately']]}}
    ]},
    {h: 'Modest claims', blocks: [
      {p: 'A chart can show that a share is falling; it cannot tell you why, or whether the fall is over. Labels like support, overbought or breakout are conventions that fail often. The honest use of a chart for a long-term investor is as a prompt to ask questions, not as an answer. For a shorter-term trader, the chart is the main tool, but the business still matters when big news arrives. TradeQuest’s chart shows fictional news markers that make this link easy to see.'},
      chk('A share you like has fallen for six months on heavy volume. What is the best first step?', 'Look for news that explains it', ['Buy more at once, since it must be cheaper now', 'Sell, as charts are never wrong', 'Ignore the chart'], ['A falling price is not proof of value.', 'Charts are often wrong about what comes next.', 'The chart gives a useful prompt to investigate.'], 'A long, heavy slide is a reason to find out what others may know.')
    ]}
  ],
  terms: [['Trend', 'The general direction of prices.'], ['Market reaction', 'How investors respond to news, shown in price and volume.'], ['Prompt', 'A sign to look closer, not a signal to act.']],
  recap: ['Charts show the market’s reaction.', 'They show what, not why.', 'Use chart facts as prompts to ask questions.'],
  sources: [SRC.stocks, SRC.risk],
  quiz: [
    q('F', 'concept', 'What does a price chart mainly show?', 'How investors have reacted', ['Why a company’s profits changed', 'What the firm owes', 'The firm’s future sales'], 'Charts record price and volume, the market’s reaction.'),
    q('F', 'concept', 'What is a chart fact best used as for a long-term investor?', 'A prompt to ask questions', ['A full answer on value', 'A guarantee of direction', 'A replacement for statements'], 'Charts raise questions that business facts can help answer.'),
    c('A', 'A share fell from $64 to $48 over six months. By what percent?', 'pctChange', [64, 48], 'pct1', [-16, 33.3, 75], ok => `Change divided by the start: (48 − 64) ÷ 64 = ${ok}.`),
    q('A', 'scenario', 'Volume tripled on the day a share dropped 12%. What fits?', 'Many traders reacted to something', ['Nothing happened', 'The drop was a display error in the chart feed', 'The firm doubled its profit'], 'Heavy volume on a big move shows a strong reaction.'),
    c('A', 'Usual volume is 400,000 shares; today 1,200,000 traded. How many times usual?', 'ratio', [1200000, 400000], 'num1', [0.3, 8, 4], ok => `Divide today’s volume by the usual: 1,200,000 ÷ 400,000 = ${ok} times.`),
    q('A', 'scenario', 'A share sits near its all-time high before results. What might that suggest?', 'Expectations may already be high', ['Results will certainly beat forecasts', 'The firm has no debt', 'It can’t fall'], 'High prices often mean much good news is already expected.'),
    q('N', 'reasoning', 'Why can’t a chart tell you a fall is over?', 'It only shows the past', ['Charts stop at lows', 'Falls are always short', 'Exchanges hide lows'], 'Future news can extend a fall at any time.'),
    q('N', 'reasoning', 'Why does the business still matter to short-term traders?', 'Big news can move prices sharply', ['Traders must read every 10-K', 'Charts ignore all news', 'Business facts set chart colours'], 'Results and announcements can overwhelm chart patterns in a day.')
  ]
},
{
  title: 'Your Time Horizon Sets the Mix', level: 'Applied', minutes: 5,
  objectives: ['Link time horizon to method.', 'Explain why long-term investors lean on fundamentals.', 'Explain why traders lean on charts.'],
  intro: 'How long you plan to hold a share shapes which method matters most. Over many years, the business tends to dominate. Over days, the market’s mood often dominates.',
  sections: [
    {h: 'Short and long horizons', blocks: [
      {p: 'Over a few days, prices move mostly on news, mood and trading flows, so traders focus on charts and volume. Over many years, a share’s return depends much more on how the business grows its profits and cash, so long-term investors focus on fundamentals. Many people sit in between, using fundamentals to choose what to own and a glance at the chart to avoid buying during an obvious panic or frenzy.'},
      {table: {head: ['Horizon', 'Main tool', 'Supporting tool'], rows: [['Days to weeks', 'Charts and volume', 'News and results dates'], ['Months', 'Both', 'Both'], ['Years', 'Business fundamentals', 'Chart for context']]}}
    ]},
    {h: 'Match the tool to the plan', blocks: [
      {p: 'Problems start when the tool and the plan don’t match. A long-term investor who sells after a scary week of chart action is acting like a trader. A trader who holds a losing position “because the company is good” is acting like an investor without having done the research. Write down your horizon before you buy, and use the method that fits it. If your horizon changes, update your reasons too. TradeQuest’s practice portfolio lets you try both horizons without real money at risk.'},
      chk('You plan to hold a share for 10 years. Which should matter most to you?', 'The business fundamentals', ['Yesterday’s candlestick pattern and its exact shape', 'This week’s RSI', 'Today’s volume'], ['A single candle says little about a decade.', 'Short-term momentum says little about ten years.', 'One day’s volume says little about long-run value.'], 'Over long horizons, how the business performs tends to dominate returns.')
    ]}
  ],
  terms: [['Time horizon', 'How long you plan to hold an investment.'], ['Plan drift', 'Changing horizon without changing your reasons.'], ['Context', 'Background that helps interpret the main evidence.']],
  recap: ['Short horizons lean on charts.', 'Long horizons lean on fundamentals.', 'Match your method to your plan.'],
  sources: [SRC.risk, SRC.stocks],
  quiz: [
    q('F', 'concept', 'Over a few days, prices move mainly on what?', 'News, mood and trading', ['Ten-year growth in company profits', 'Audit reports', 'Board elections'], 'Short moves are dominated by news and sentiment.'),
    q('F', 'concept', 'Your time horizon for a share is what?', 'How long you plan to hold', ['The time markets are open', 'The age of a company', 'How fast an order fills'], 'It is the planned length of an investment.'),
    q('A', 'scenario', 'A 10-year investor sells after one scary week on the chart. What happened?', 'They acted like a trader', ['They followed their plan', 'They read the 10-K', 'They diversified'], 'Selling on short-term moves does not fit a long horizon.'),
    q('A', 'scenario', 'A trader holds a loser “because the company is good” but never researched it. What fits?', 'Their reasons don’t match their plan', ['A sound long-term plan based on the company', 'Careful research', 'A risk-free trade'], 'Switching horizons without new research is plan drift.'),
    c('A', 'A share returned 9% a year for 10 years. Starting at $1,000, what is it worth?', 'fv', [1000, 0.09, 10], 'usd', [1900, 1090, 9000], ok => `Grow $1,000 at 9% for 10 years: 1,000 × 1.09¹⁰ = ${ok}.`),
    c('A', 'A firm’s profit grew from $10 million to $25 million in 10 years. What yearly rate is that?', 'cagr', [10, 25, 10], 'pct1', [15, 2.5, 150], ok => `Compound annual growth from 10 to 25 over 10 years = ${ok} a year.`),
    q('N', 'reasoning', 'Why do fundamentals dominate over many years?', 'Returns track profit growth over time', ['Old chart patterns are erased by each new year', 'Mood never changes', 'Prices stop moving'], 'Over long periods, business results tend to outweigh mood swings.'),
    q('N', 'reasoning', 'Why write your horizon down before buying?', 'To keep your method consistent', ['To lock the price in place', 'Brokers require it', 'It guarantees a profit'], 'A written horizon helps you notice plan drift.')
  ]
},
{
  title: 'Choosing with One, Checking with the Other', level: 'Applied', minutes: 6,
  objectives: ['Describe a simple combined approach.', 'Use the chart as a check, not a trigger.', 'Avoid treating either method as proof.'],
  intro: 'One common way to combine the methods is to use fundamentals to decide what is worth owning, then use the chart as a check on the timing and the market’s mood. This is one approach among many, not a proven formula.',
  sections: [
    {h: 'A two-step routine', blocks: [
      {p: 'Step one: build a short list of businesses that pass your fundamental checks, such as growing sales, steady profit and manageable debt. Step two: look at each chart. Is the share in a steep slide or a wild spike? Did something just happen? The chart doesn’t pick the business; it helps you notice when the market is reacting strongly so you can find out why before you buy. Some investors also spread purchases over time instead of trying to time a single entry.'},
      {table: {head: ['Step', 'Question', 'Tool'], rows: [['1. Choose', 'Is this a sound business at a fair price?', 'Statements, P/E, margins'], ['2. Check', 'Is the market reacting to something?', 'Trend, volume, news markers'], ['3. Decide', 'Does it fit my plan and risk?', 'Written plan']]}}
    ]},
    {h: 'Limits of the routine', blocks: [
      {p: 'Neither step guarantees a good result. A sound business can disappoint, and a calm chart can turn quickly. The routine’s value is that it slows you down and makes you look at more than one kind of evidence. It also helps you notice when you are about to buy only because a price is moving fast. Keep notes on each decision so you can review whether the routine actually helped. Over time, your notes are more useful than any single rule.'},
      chk('In this routine, what is the chart’s main job?', 'A check on mood and timing', ['To pick which business to own', 'To prove the business is sound', 'To replace your plan entirely'], ['Fundamentals do the choosing in this routine.', 'Charts can’t prove anything about the business.', 'The written plan still makes the final decision.'], 'The chart is used to spot strong market reactions, not to choose the business.')
    ]}
  ],
  terms: [['Short list', 'Businesses that pass your first checks.'], ['Entry', 'The point at which you buy.'], ['Spreading purchases', 'Buying in parts over time.']],
  recap: ['Fundamentals choose; the chart checks.', 'Neither step guarantees results.', 'Notes show whether the routine helps.'],
  sources: [SRC.finraStatements, SRC.risk],
  quiz: [
    q('F', 'concept', 'In the routine, what picks the businesses?', 'Fundamental checks', ['Volume spikes over the past week', 'The RSI', 'Candle colours'], 'Business quality is judged from statements and valuation.'),
    q('F', 'concept', 'What does spreading purchases over time mean?', 'Buying in parts, not all at once', ['Selling on a schedule', 'Holding cash forever', 'Buying several different shares in a single day'], 'It avoids betting everything on one entry point.'),
    c('A', 'You plan to invest $1,200 in four equal parts. How much is each part?', 'ratio', [1200, 4], 'usd', [4800, 1196, 400], ok => `Divide the total by the parts: $1,200 ÷ 4 = ${ok}.`),
    q('A', 'scenario', 'A short-listed share spiked 25% in two days on no news you can find. What fits?', 'Pause and look for a reason', ['Buy before it rises more', 'Assume the business doubled', 'Remove all other shares'], 'Strong moves without a clear reason call for caution.'),
    c('A', 'You bought 10 shares at $40 and 10 at $34. What is your average cost?', 'weighted', [[[10, 40], [10, 34]]], 'usd2', [74, 36, 40], ok => `Average the two equal purchases: (40 + 34) ÷ 2 = ${ok}.`),
    q('A', 'scenario', 'A share passes your checks and its chart is calm. What is still true?', 'It can still disappoint', ['It is now risk-free', 'It must rise this year', 'No notes are needed'], 'Passing both steps lowers some risks but removes none.'),
    q('N', 'reasoning', 'Why does a two-step routine help?', 'It slows you down', ['It removes risk', 'It predicts prices', 'It is required by law'], 'Looking at two kinds of evidence prevents rushed decisions.'),
    q('N', 'reasoning', 'Why keep notes on each decision?', 'To see if the routine helps', ['To raise your returns', 'To share with regulators', 'Notes change prices'], 'Records let you judge your process honestly.')
  ]
},
{
  title: 'When the Two Disagree', level: 'Applied', minutes: 6,
  objectives: ['Recognize conflicts between business and chart.', 'Ask what the market might know.', 'Decide calmly when signals clash.'],
  intro: 'Often the fundamentals look good while the chart looks bad, or the reverse. These conflicts are normal, and they are useful: they point to the questions you most need to answer.',
  sections: [
    {h: 'Two common conflicts', blocks: [
      {p: '**Good business, falling price:** the market may expect weaker results ahead, may be reacting to news you haven’t seen, or may simply be in a broad sell-off. **Weak business, rising price:** the market may expect a turnaround, or the move may be excitement that fades. In both cases, the conflict tells you that other investors see the situation differently from your analysis. That doesn’t make them right, but it is worth understanding.'},
      {table: {head: ['Business', 'Chart', 'Questions to ask'], rows: [['Strong', 'Falling', 'What news? Whole market falling? Risk factors changed?'], ['Weak', 'Rising', 'Turnaround plan? Hype? Short-lived news?'], ['Strong', 'Rising', 'Is the price now too high for the profits?'], ['Weak', 'Falling', 'Is the business failing?']]}}
    ]},
    {h: 'Deciding calmly', blocks: [
      {p: 'When the two disagree, you don’t have to act. Waiting is a decision too. If you do act, keep the position small, write down which evidence you are trusting and why, and set a point at which you would admit you were wrong. Over time, your notes show whether you tend to trust the chart or the business too much. In TradeQuest, compare the news markers on the chart with the company profile to practise reading conflicts.'},
      chk('A profitable firm’s share has fallen 30% while the whole market fell 28%. What is the likely main cause?', 'The broad market fall', ['A sudden problem at the firm itself', 'A chart error', 'A stock split'], ['The firm fell about as much as everything else.', 'The fall matches the market, so it is real.', 'A split changes share count, not value.'], 'When a share moves with the whole market, the cause is often market-wide.')
    ]}
  ],
  terms: [['Conflict', 'When business evidence and chart evidence point different ways.'], ['Broad sell-off', 'Many shares falling together.'], ['Turnaround', 'A struggling business recovering.']],
  recap: ['Conflicts are normal and useful.', 'Ask what the market might know.', 'Waiting is a valid decision.'],
  sources: [SRC.read10k, SRC.risk, SRC.stocks],
  quiz: [
    q('F', 'concept', 'What can a strong business with a falling price suggest?', 'Others may see risks you don’t', ['The chart is broken', 'The business is certainly failing', 'A stock split'], 'A conflict signals that others view the situation differently.'),
    q('F', 'concept', 'When business and chart disagree, which choice is always available?', 'Waiting', ['Buying with borrowed money', 'Selling every share you own', 'Ignoring all evidence'], 'You don’t have to act when the evidence is mixed.'),
    c('A', 'A share fell 30% while its sector fell 10%. By how many points did it trail?', 'diff', [-30, -10], 'num1', [40, 3, 20], ok => `Subtract the sector’s change: −30 − (−10) = ${ok} points.`),
    q('A', 'scenario', 'A loss-making firm’s share doubled after a celebrity post. What is a fair question?', 'Is this hype that may fade?', ['Has the firm become profitable?', 'Is a dividend certain?', 'Has its debt vanished?'], 'Excitement can lift weak businesses for a while.'),
    q('A', 'scenario', 'A strong firm’s share rose 80% in a year while profit rose 10%. What should you ask?', 'Is the price now too high?', ['Is the firm failing?', 'Did profit fall?', 'Is the chart broken?'], 'Prices rising far faster than profits can stretch valuation.'),
    c('A', 'That share’s P/E went from 20 to 33. By what percent did it rise?', 'pctChange', [20, 33], 'pct1', [13, 39.4, 165], ok => `Change divided by the start: (33 − 20) ÷ 20 = ${ok}.`),
    q('N', 'reasoning', 'Why keep a position small when evidence conflicts?', 'It limits the cost of being wrong', ['It makes you right', 'It removes all risk', 'It is the only choice allowed in a practice account'], 'Smaller positions reduce damage from uncertain calls.'),
    q('N', 'reasoning', 'Why record which evidence you trusted?', 'To learn your own biases', ['To change future prices', 'It is required for taxes', 'To make the trade succeed'], 'Notes show whether you lean too much on one method.')
  ]
},
{
  title: 'Earnings Reports and Price Reactions', level: 'Applied', minutes: 6,
  objectives: ['Explain why prices react to results.', 'Compare results with expectations.', 'Read the reaction on a chart.'],
  intro: 'Results days are where business and chart meet most clearly. The price often moves sharply, not because results were good or bad, but because they were better or worse than expected.',
  sections: [
    {h: 'Expectations matter', blocks: [
      {p: 'Before results, investors already hold views about likely profit and sales. Those views are partly built into the price. If results beat what was expected, the price may rise; if they fall short, it may drop, even when profit grew. A firm can report record profit and still fall because investors hoped for more. This is why the chart reaction and the business numbers must be read together.'},
      {table: {head: ['Result', 'Expected EPS', 'Actual EPS', 'Typical reaction'], rows: [['Beat', '$1.00', '$1.15', 'Often up'], ['In line', '$1.00', '$1.00', 'Often small'], ['Miss', '$1.00', '$0.90', 'Often down'], ['Record but miss', '$2.00', '$1.90', 'Can fall despite growth']]}}
    ]},
    {h: 'Reading the reaction', blocks: [
      {p: 'On the chart, look for a gap or a large candle on the results day, and for heavy volume. Then check the numbers yourself rather than relying on headlines. Sometimes the first reaction reverses over following days as investors read the details. Reactions are not verdicts on the business; they are the market changing its mind about expectations. In TradeQuest, fictional results appear as news markers you can line up with the price move.'},
      chk('Expected EPS was $1.50 and actual EPS was $1.65. By what percent did the firm beat?', '10%', ['15%', '9.1%', '110%'], ['That is the cents difference written as a percent.', 'That divides by the actual figure, not the expected.', 'That is actual as a share of expected.'], 'Divide the beat by the expected figure: (1.65 − 1.50) ÷ 1.50 = 10%.')
    ]}
  ],
  terms: [['Earnings report', 'A company’s announcement of its results.'], ['Beat or miss', 'Results above or below expectations.'], ['Expectations', 'What investors think results will be.']],
  recap: ['Prices react to results versus expectations.', 'Record profit can still disappoint.', 'Check the numbers, not just the headline.'],
  sources: [SRC.finStatements, SRC.stocks, SRC.risk],
  quiz: [
    q('F', 'concept', 'Why can a share fall after record profit?', 'Investors expected even more', ['Record profits are illegal', 'Profit always lowers prices', 'Exchanges cut the price'], 'Prices react to results compared with expectations.'),
    q('F', 'concept', 'A firm reports results below forecasts. What is that called?', 'An earnings miss', ['An earnings beat', 'A late filing', 'A cancelled dividend'], 'A miss means results fell short of what investors expected.'),
    c('A', 'Expected EPS $2.00, actual $1.90. By what percent did the firm miss?', 'pctChange', [2, 1.9], 'pct1', [-10, 5.3, -0.1], ok => `Change divided by the expected figure: (1.90 − 2.00) ÷ 2.00 = ${ok}.`),
    c('A', 'A share closed at $50 and opened at $56 after results. How big was the gap?', 'pctChange', [50, 56], 'pct1', [6, 10.7, 112], ok => `Change divided by the prior close: (56 − 50) ÷ 50 = ${ok}.`),
    q('A', 'scenario', 'A share jumps 8% on results, then gives it all back over three days. What fits?', 'Investors rethought the details', ['The company withdrew and reissued its results', 'The chart is wrong', 'Volume was zero'], 'First reactions can reverse as people read the full report.'),
    q('A', 'scenario', 'Headlines say “profit soars,” but sales fell and a one-off gain explains the rise. What fits?', 'Check the numbers yourself', ['Trust the headline', 'Buy before the open', 'Ignore the sales figure'], 'Headlines can miss what drives the result.'),
    q('N', 'reasoning', 'Why are results days where the methods meet?', 'Business news moves the chart', ['Charts stop on those days', 'Fundamentals are hidden then', 'Only traders read results'], 'Results change expectations, which the price reflects quickly.'),
    q('N', 'reasoning', 'Why isn’t a price reaction a verdict on the business?', 'It reflects changed expectations', ['It is set by the company', 'It never lasts a day', 'It uses future prices'], 'The move shows how views changed, not the business’s true worth.')
  ]
},
{
  title: 'Valuation and Momentum Together', level: 'Applied', minutes: 6,
  objectives: ['Compare valuation and momentum views.', 'Explain the risk of each extreme.', 'Use P/E with trend context.'],
  intro: 'Valuation asks whether a share is cheap or expensive relative to profits. Momentum asks whether it has been rising or falling. Looking at both helps you avoid two classic traps.',
  sections: [
    {h: 'Two traps', blocks: [
      {p: 'The **value trap** is a share that looks cheap on P/E but keeps falling because the business is shrinking. The low P/E reflects real problems. The **momentum trap** is a share that keeps rising until its price runs far ahead of its profits, then falls hard when excitement fades. Checking momentum can warn of a value trap; checking valuation can warn of a momentum trap. Neither check is reliable on its own.'},
      {table: {head: ['Share', 'P/E', '6-month trend', 'Possible risk'], rows: [['Pine Co', '7', 'Falling 30%', 'Value trap?'], ['Glow Inc', '85', 'Rising 120%', 'Momentum trap?'], ['Rivet Ltd', '16', 'Rising 8%', 'Neither extreme']]}}
    ]},
    {h: 'Using both carefully', blocks: [
      {p: 'A low P/E plus a falling chart calls for a closer look at the business: are profits about to drop? A high P/E plus a soaring chart calls for a closer look at expectations: what growth is already priced in? Middle cases are often the least dramatic. None of this sets a fair price; it only tells you what to investigate. In TradeQuest, compare the profile’s P/E with the 6M chart for a quick practice.'},
      chk('A share has a P/E of 6 and has fallen 40% as its sales shrink. What is the main risk?', 'A value trap', ['A momentum trap', 'A stock split', 'A dividend cut'], ['Momentum traps involve soaring prices, not falls.', 'Splits don’t change value.', 'A dividend cut may happen, but the main risk is the shrinking business.'], 'Cheap-looking shares can stay cheap when the business is shrinking.')
    ]}
  ],
  terms: [['Value trap', 'A share that looks cheap but keeps falling for real reasons.'], ['Momentum trap', 'A share that rises far ahead of its profits, then falls.'], ['Priced in', 'Already reflected in the share price.']],
  recap: ['Low P/E can hide a shrinking business.', 'Soaring prices can outrun profits.', 'Each check warns of the other’s trap.'],
  sources: [SRC.finraStatements, SRC.risk],
  quiz: [
    q('F', 'concept', 'Which share best fits the idea of a value trap?', 'Low P/E, shrinking sales, falling price', ['A high P/E share with fast-rising sales and profit', 'A low-fee index fund', 'A rising share with no debt'], 'Low valuations can reflect real business problems.'),
    q('F', 'concept', 'What does “priced in” mean?', 'Already reflected in the price', ['Set by the exchange', 'Paid as a dividend', 'Hidden from investors'], 'Expected news is often already in today’s price.'),
    c('A', 'Glow Inc trades at $170 with EPS of $2. What is its P/E?', 'pe', [170, 2], 'num1', [340, 0.01, 168], ok => `Price divided by earnings per share: 170 ÷ 2 = ${ok}.`),
    c('A', 'Pine Co’s EPS fell from $2.00 to $1.40. By what percent?', 'pctChange', [2, 1.4], 'pct1', [-0.6, 42.9, -60], ok => `Change divided by the start: (1.40 − 2.00) ÷ 2.00 = ${ok}.`),
    q('A', 'scenario', 'A share’s price rose 120% while its profit rose 10%. Which check matters most now?', 'Valuation', ['Volume only', 'Candle colour', 'The ticker symbol'], 'Prices outrunning profits raise valuation questions.'),
    q('A', 'scenario', 'A P/E of 7 looks cheap, but analysts of the firm’s filings see falling sales. What fits?', 'Investigate the business first', ['Buy, since low P/E means value', 'Ignore the filings', 'Assume sales will rebound'], 'A low P/E plus shrinking sales is a classic value-trap warning.'),
    q('N', 'reasoning', 'Why don’t these checks set a fair price?', 'They only show what to investigate', ['Fair prices are published by the exchange each day', 'P/E is always correct', 'Momentum sets value'], 'They raise questions; they don’t answer what a share is worth.'),
    q('N', 'reasoning', 'Why can momentum warn of a value trap?', 'A falling trend shows others selling', ['Momentum measures the firm’s profit growth directly', 'Momentum is always right', 'Value traps always rise'], 'Persistent selling can reflect problems the P/E hides.')
  ]
},
{
  title: 'Avoiding Story-Fitting', level: 'Applied', minutes: 5,
  objectives: ['Recognize story-fitting.', 'Separate evidence from explanation.', 'Use pre-written reasons.'],
  intro: 'With two kinds of evidence, it becomes easy to pick whichever piece supports the story you already like. This story-fitting feels like analysis but is really confirmation bias.',
  sections: [
    {h: 'How it happens', blocks: [
      {p: 'Suppose you love a company. If the chart rises, you say momentum confirms it. If the chart falls, you say the fundamentals are what really matter. Either way, the evidence “supports” your view, which means it isn’t really testing anything. Story-fitting also happens after the fact: explaining every move with whichever method seems to fit best, which makes both methods look more powerful than they are.'},
      {table: {head: ['Situation', 'Story-fitting response', 'Honest response'], rows: [['Price up', '“Momentum confirms it!”', 'Note it; check if anything changed'], ['Price down', '“Only fundamentals matter.”', 'Ask what others may know'], ['Results miss', '“Just short-term noise.”', 'Check if your view still holds']]}}
    ]},
    {h: 'Pre-written reasons', blocks: [
      {p: 'The best defence is to write your reasons before you buy, including what evidence would change your mind. For example: “I own this for sales growth. If sales fall two years running, I will reconsider.” Then the evidence can actually challenge you. Review your notes when results arrive, not only when the price moves. Asking someone else to argue the opposite case is another simple check against fitting the story to the data.'},
      chk('You praised momentum when your share rose, then said “only fundamentals matter” when it fell. What is this?', 'Story-fitting', ['Careful use of both methods together', 'Diversification', 'Rebalancing'], ['Switching methods to keep your view is not careful.', 'Diversification spreads money across holdings.', 'Rebalancing restores target weights.'], 'Picking whichever method supports your view is story-fitting.')
    ]}
  ],
  terms: [['Story-fitting', 'Choosing evidence to fit a view you already hold.'], ['Pre-written reasons', 'Reasons and exit conditions written before buying.'], ['Opposite case', 'The best argument against your view.']],
  recap: ['Two methods make story-fitting easy.', 'Write reasons and exit conditions first.', 'Let evidence challenge your view.'],
  sources: [SRC.risk, SRC.read10k],
  quiz: [
    q('F', 'concept', 'What is story-fitting?', 'Picking evidence to fit your view', ['Reading every page of a 10-K before deciding', 'Spreading money across shares', 'Writing a plan first'], 'Story-fitting is a form of confirmation bias, not analysis.'),
    q('F', 'concept', 'What should pre-written reasons include?', 'What would change your mind', ['Only reasons to buy', 'A price you are sure of', 'A friend’s tips'], 'Stating exit conditions lets evidence test your view.'),
    q('A', 'scenario', 'Results miss badly and you call it “short-term noise” without checking. What fits?', 'You may be story-fitting', ['You followed your plan', 'You did careful research', 'Results never matter'], 'Dismissing evidence without checking protects a story, not your money.'),
    c('A', 'Your notes list 8 reasons to buy and 2 risks. What share of the points are risks?', 'pctOf', [2, 10], 'pct1', [2, 25, 80], ok => `Divide risks by all points: 2 ÷ 10 = ${ok}.`),
    q('A', 'scenario', 'Your rule: “reconsider if sales fall two years running.” Sales fell twice. What now?', 'Reconsider, as you planned', ['Change the rule to three years', 'Ignore it, the chart is up', 'Buy more at once'], 'Following your own exit condition is the point of writing it.'),
    c('A', 'Sales fell from $90 million to $81 million. By what percent?', 'pctChange', [90, 81], 'pct1', [-9, 11.1, 90], ok => `Change divided by the start: (81 − 90) ÷ 90 = ${ok}.`),
    q('N', 'reasoning', 'Why does evidence that always supports you test nothing?', 'No result could prove you wrong', ['It proves you are right', 'Supporting evidence is always the most accurate kind', 'Evidence never matters'], 'A view that can’t fail can’t be checked.'),
    q('N', 'reasoning', 'Why ask someone to argue the opposite case?', 'It exposes weak points', ['It makes prices rise', 'It is required by brokers', 'It removes risk'], 'Hearing the best counterargument tests your reasoning.')
  ]
},
{
  title: 'A Combined Checklist in TradeQuest', level: 'Applied', minutes: 6,
  objectives: ['Build a short combined checklist.', 'Apply it to a fictional company.', 'Review results honestly.'],
  intro: 'A short checklist turns this unit into a habit. Use it in TradeQuest’s practice portfolio, where mistakes cost nothing and every price and company is fictional.',
  sections: [
    {h: 'A six-line checklist', blocks: [
      {p: 'Open a fictional company’s profile and chart. Answer six questions in your journal: (1) Are sales growing over several years? (2) Is the firm profitable, and what is its margin? (3) What is the P/E, and how does it compare with similar firms? (4) What is the 6M trend? (5) Any recent news markers or heavy-volume days? (6) What is my horizon, and what would change my mind? Then decide, or decide to wait.'},
      {table: {head: ['Line', 'Example answer'], rows: [['Sales growth', '+12% a year for 3 years'], ['Margin', '14%'], ['P/E', '22 vs similar firms near 20'], ['6M trend', 'Rising 10%, steady volume'], ['News', 'Results beat last month'], ['Horizon and exit', '3 years; reconsider if sales fall twice']]}}
    ]},
    {h: 'Review honestly', blocks: [
      {p: 'After a few weeks, review every checklist you filled in, not only the winners. Did shares that passed all six lines do better or worse than others? Which line did you skip most often? Because TradeQuest’s prices are simulated, your results build judgment and discipline, not proof about real markets. Remember that practice trades fill at the simulated price without spreads or slippage, so real trading costs would be higher. Keep the checklist short enough that you actually use it.'},
      chk('Which checklist line covers the business side?', 'Sales growth over several years', ['The 6M trend', 'Heavy-volume days recently', 'Recent news markers on the chart'], ['The trend is a chart fact.', 'Volume is a chart fact.', 'News markers sit on the chart and show reactions.'], 'Sales growth comes from financial statements, the business side.')
    ]}
  ],
  terms: [['Checklist', 'A short list of questions answered before deciding.'], ['Journal', 'Your written record of decisions and reasons.'], ['Slippage', 'The difference between expected and actual fill price.']],
  recap: ['Answer six lines before deciding.', 'Review every checklist, not just winners.', 'Practice results build judgment, not proof.'],
  sources: [SRC.finStatements, SRC.stocks, SRC.risk],
  quiz: [
    q('F', 'concept', 'Which checklist line is a chart fact?', 'The 6M trend', ['Sales growth over several years', 'Profit margin', 'Your exit condition'], 'Trend comes from price history on the chart.'),
    q('F', 'concept', 'Why review every checklist, not just winners?', 'To judge the method fairly', ['Winners are less accurate', 'Losers are deleted anyway', 'It earns bonus XP'], 'Only reviewing winners hides what didn’t work.'),
    c('A', 'A fictional firm’s sales grew from $40 million to $56 million in 3 years. What yearly rate is that?', 'cagr', [40, 56, 3], 'pct1', [40, 13.3, 5.3], ok => `Compound annual growth from 40 to 56 over 3 years = ${ok} a year.`),
    c('A', 'Its profit is $7.84 million on sales of $56 million. What is the margin?', 'margin', [7.84, 56], 'pct1', [7.8, 0.1, 48.2], ok => `Profit divided by sales: 7.84 ÷ 56 = ${ok}.`),
    q('A', 'scenario', 'You often skip the “what would change my mind” line. What does that risk?', 'Story-fitting later', ['Higher fees', 'A stock split', 'Lower volume'], 'Without an exit condition, any evidence can be explained away.'),
    c('A', 'You filled in 20 checklists and skipped the news line 6 times. What share is that?', 'pctOf', [6, 20], 'pct1', [3.3, 14, 0.3], ok => `Divide skipped checklists by the total: 6 ÷ 20 = ${ok}.`),
    q('N', 'reasoning', 'Why would real trading costs be higher than in TradeQuest?', 'Practice fills skip spreads and slippage', ['Real shares cost less', 'TradeQuest adds fees', 'Real orders always fill at a better price than practice'], 'Simulated fills ignore costs that real trades face.'),
    q('N', 'reasoning', 'Why keep the checklist short?', 'So you actually use it', ['Long lists are banned', 'Short lists are more accurate', 'It lowers prices'], 'A habit you keep beats a perfect list you skip.')
  ]
}
];

const exam = [
  x(1, 'F', 'concept', 'Which method judges a share mainly by its price and volume?', 'Technical analysis', ['Fundamental analysis', 'Auditing', 'Asset allocation'], 'Technical analysis studies how a share has traded.'),
  xc(1, 'A', 'A share trades at $36 with EPS of $2.40. What is its P/E?', 'pe', [36, 2.4], 'num1', [86.4, 0.1, 33.6], ok => `Price divided by earnings per share: 36 ÷ 2.40 = ${ok}.`),
  xc(2, 'A', 'Profit was $9 million on revenue of $75 million. What is the margin?', 'margin', [9, 75], 'pct1', [8.3, 0.1, 9], ok => `Profit divided by revenue: 9 ÷ 75 = ${ok}.`),
  x(2, 'N', 'reasoning', 'Why can one year’s profit mislead?', 'One-off items can distort it', ['Profit is never reported yearly', 'Filings are always wrong', 'Profit can’t change'], 'Unusual gains or costs can make one year look unusual.'),
  x(3, 'F', 'concept', 'What can a chart show that statements can’t?', 'How investors reacted', ['What the firm owes', 'The firm’s sales', 'Its audit opinion'], 'Price and volume show the market’s response.'),
  x(3, 'A', 'scenario', 'A share you like slid for months on heavy volume. What should you do first?', 'Find out what others may know', ['Buy more, since lower is always better', 'Sell all shares', 'Ignore it'], 'A long, heavy slide is a prompt to investigate.'),
  x(4, 'F', 'concept', 'For a 10-year holder, what usually matters most?', 'The business', ['This week’s candle shapes and colours', 'Today’s volume', 'The RSI'], 'Over long horizons, business results tend to dominate.'),
  x(4, 'N', 'reasoning', 'Why is selling a 10-year holding after one bad week a mismatch?', 'It uses a trader’s tool', ['It lowers risk', 'It follows the plan', 'It is required'], 'Short-term moves don’t fit a long-horizon plan.'),
  x(5, 'F', 'concept', 'In the two-step routine, what is the chart used for?', 'Checking mood and timing', ['Choosing the business', 'Proving value', 'Setting the dividend'], 'Fundamentals choose; the chart checks for strong reactions.'),
  xc(5, 'A', 'You bought 20 shares at $25 and 20 at $31. What is your average cost?', 'weighted', [[[20, 25], [20, 31]]], 'usd2', [56, 25, 31], ok => `Average the two equal purchases: (25 + 31) ÷ 2 = ${ok}.`),
  x(6, 'A', 'scenario', 'A strong firm’s share fell about as much as the whole market. What is the likely cause?', 'A market-wide fall', ['A problem at the firm', 'A chart error', 'A split'], 'Matching the market points to a broad cause.'),
  x(6, 'N', 'reasoning', 'Why is waiting a reasonable choice when evidence conflicts?', 'You don’t have to act', ['Waiting removes all risk', 'Prices freeze', 'It is the law'], 'Mixed evidence is a fair reason to hold off.'),
  xc(7, 'A', 'Expected EPS $0.80, actual $0.92. By what percent did the firm beat?', 'pctChange', [0.8, 0.92], 'pct1', [12, 13, 115], ok => `Change divided by the expected figure: (0.92 − 0.80) ÷ 0.80 = ${ok}.`),
  x(7, 'A', 'scenario', 'Profit hit a record but the share fell 6%. What is the likely reason?', 'Investors expected more', ['The profit was fake', 'The chart is broken', 'Profit lowers prices'], 'Prices react to results versus expectations.'),
  x(8, 'F', 'concept', 'What is a momentum trap?', 'A price running far ahead of profits', ['A cheap-looking share that keeps falling for real reasons', 'A fund with high fees', 'A split'], 'Excitement can lift prices beyond what profits support.'),
  xc(8, 'A', 'A share trades at $132 with EPS of $1.65. What is its P/E?', 'pe', [132, 1.65], 'num1', [217.8, 130.4, 8], ok => `Price divided by earnings per share: 132 ÷ 1.65 = ${ok}.`),
  x(9, 'A', 'scenario', 'You credit momentum when up and fundamentals when down. What is this?', 'Story-fitting', ['Diversifying', 'Rebalancing', 'Hedging'], 'Choosing whichever method supports you is confirmation bias.'),
  x(9, 'N', 'reasoning', 'What does writing an exit condition in advance let evidence do?', 'Test your view', ['Guarantee a profit', 'Change the price', 'Satisfy your broker'], 'Exit conditions let evidence challenge you.'),
  x(10, 'F', 'concept', 'Which checklist line comes from the business side?', 'Profit margin', ['6M trend', 'Volume days', 'News markers'], 'Margins come from the income statement, the business side.'),
  x(10, 'N', 'reasoning', 'Why don’t TradeQuest results prove anything about real markets?', 'Prices are simulated', ['Real markets are random', 'Checklists are wrong', 'Real shares never move'], 'Simulated prices build skill, not real-world evidence.')
];

module.exports = {unit: 49, tier: 'compact', status: 'complete', title: 'Combining Technical and Fundamental Analysis', lessons, exam, sources: SRC};
