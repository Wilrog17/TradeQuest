/* Unit 54: Volatility and Market Risk (compact tier, plain-language standard). Portfolio block (51–60).
   Facts checked 2026-12-11 against sources already verified for earlier units:
   - Market-wide circuit breakers pause trading at 7% (Level 1) and 13% (Level 2) falls in the S&P 500 from the prior
     close and halt it for the day at 20% (Level 3) (Investor.gov glossary, as used in Unit 12).
   - All investments carry risk; higher potential return comes with higher risk; asset allocation depends on time
     horizon and risk tolerance (Investor.gov, Risk and return; Asset Allocation and Diversification).
   - The Fed’s policy rate affects borrowing costs across the economy (Federal Reserve, The Fed Explained: Monetary
     Policy).
   Source gap: the 10% “correction” and 20% “bear market” labels are common conventions with no primary source in the
   library, and are taught as conventions. Volatility clustering is described qualitatively. No historical crash
   figures are quoted. Beta is shown on TradeQuest company profiles as a simulated value; portfolio beta is worked by
   hand so no lesson depends on the Premium insights panel. All companies and numbers are fictional. */
const {pick} = require('./sources');
const {q, x, c, xc, chk} = require('./compact');
const SRC = pick('risk', 'alloc', 'circuitBreakers', 'fedPolicy', 'stocks');

const lessons = [
{
  title: 'What Market Volatility Is', level: 'Foundational', minutes: 5,
  objectives: ['Define market volatility.', 'Separate market and company volatility.', 'Describe normal ups and downs.'],
  intro: 'Market volatility is how much the whole market swings, rather than one company. Some swings are normal every year, and knowing that in advance makes them easier to sit through.',
  sections: [
    {h: 'Swings of the whole market', blocks: [
      {p: 'When people say “the market fell 2% today,” they usually mean a broad index of many companies. **Market volatility** describes how big and how frequent those moves are. A single company can swing for its own reasons, but market volatility comes from forces that affect most companies together. That is the market risk from the previous units: it cannot be removed by owning more shares.'},
      {table: {head: ['Day', 'Broad index', 'What it means'], rows: [['Calm day', '±0.3%', 'Ordinary trading'], ['Busy day', '±1.5%', 'News moving many shares'], ['Stormy day', '±4%', 'Widespread fear or surprise']]}}
    ]},
    {h: 'Normal, not rare', blocks: [
      {p: 'Over a typical year, a stock market has many down days and some sizeable falls, even in years that end higher. Prices of shares rise and fall, as the SEC’s investor pages remind readers. Expecting volatility helps you avoid treating every dip as a crisis. The fictional TradeQuest market also has whole-market moves: news marked “Whole market” on a company page moves all fictional companies at once.'},
      chk('A broad index falls 1.5% on a day of mixed economic news. What is the best description?', 'A normal market swing', ['A crash that requires selling everything at once', 'A single company’s problem', 'A trading error'], ['A 1.5% day is ordinary, not a crash.', 'A broad index covers many companies.', 'Normal news-driven moves are not errors.'], 'Moves of this size happen often in ordinary years.')
    ]}
  ],
  terms: [['Market volatility', 'How much the whole market swings.'], ['Broad index', 'A measure of many companies’ prices together.'], ['Market-wide news', 'Events that affect most companies at once.']],
  recap: ['Market volatility is whole-market swinging.', 'It can’t be removed by owning more shares.', 'Swings are normal in most years.'],
  sources: [SRC.stocks, SRC.risk],
  quiz: [
    q('F', 'concept', 'What does market volatility describe?', 'How much the whole market swings', ['How one company’s profits change from year to year', 'A fund’s fees', 'A share’s dividend'], 'It refers to broad, market-wide moves, not one company’s swings.'),
    q('F', 'concept', 'Can owning more shares remove market volatility?', 'No', ['Yes, with twenty or more different shares', 'Only with bonds', 'Only for one day'], 'Market-wide forces affect nearly all shares.'),
    c('A', 'An index was 4,000 and fell to 3,940. What was the change?', 'pctChange', [4000, 3940], 'pct1', [-60, 1.5, -15], ok => `Change divided by the start: (3,940 − 4,000) ÷ 4,000 = ${ok}.`),
    q('A', 'scenario', 'Your fund fell on a day when almost every share fell. What does this show?', 'Market risk at work', ['Your fund made a serious mistake in its choices', 'Company risk only', 'A trading error'], 'Broad falls hit diversified funds too, because nearly all shares drop.'),
    c('A', 'An index rose from 3,200 to 3,520 over a year. What was the change?', 'pctChange', [3200, 3520], 'pct1', [32, 9.1, 110], ok => `Change divided by the start: (3,520 − 3,200) ÷ 3,200 = ${ok}.`),
    q('A', 'scenario', 'A year ends 8% higher but had several falls of 5% along the way. What fits?', 'Swings are normal even in good years', ['The year must have been a bad one overall', 'The data is wrong', 'Falls only happen in bad years'], 'Up years usually still contain sizeable dips.'),
    q('N', 'reasoning', 'Why does expecting volatility help?', 'Dips feel less like emergencies', ['It prevents the dips', 'It raises returns', 'It lowers fees'], 'Knowing swings are normal reduces panic selling.'),
    q('N', 'reasoning', 'Why does whole-market news move every company?', 'It affects the economy they share', ['Exchanges set all prices', 'Companies copy each other', 'It is a display glitch'], 'Rates, growth and mood affect nearly all firms.')
  ]
},
{
  title: 'What Moves the Whole Market', level: 'Foundational', minutes: 5,
  objectives: ['Name common causes of market-wide moves.', 'Link interest rates to prices.', 'See the role of surprise.'],
  intro: 'Market-wide moves usually come from big-picture forces: interest rates, inflation, economic growth, major events and shifts in investor mood. Surprises matter most.',
  sections: [
    {h: 'Big-picture drivers', blocks: [
      {p: '**Interest rates** matter because they affect borrowing costs and how investors value future profits; the Federal Reserve’s policy rate influences rates across the economy. **Inflation** affects costs, profits and the Fed’s choices. **Economic growth** shapes company sales. **Major events**, such as wars, pandemics or financial failures, can hit many companies at once. **Investor mood** can swing between optimism and fear, amplifying all of these.'},
      {table: {head: ['Driver', 'Example', 'Typical effect'], rows: [['Interest rates', 'Rates rise faster than expected', 'Shares often fall'], ['Inflation', 'Prices rise faster than forecast', 'Pressure on profits and rates'], ['Growth', 'A recession begins', 'Sales and profits fall'], ['Events', 'A sudden crisis', 'Fear spreads widely']]}}
    ]},
    {h: 'Surprise is the key', blocks: [
      {p: 'Markets react mostly to news that differs from what was expected. If everyone expects a rate rise and it happens, the move may be small. If rates rise much more than expected, prices can move sharply. This is the same idea as earnings surprises, applied to the whole economy. It is why nobody can reliably predict market moves just from knowing the news is “good” or “bad.”'},
      chk('Everyone expected a rate rise, and it happened exactly as forecast. What is the likely market reaction?', 'A small move', ['A huge crash right after the announcement', 'Markets close for a week', 'All shares double'], ['Expected news is largely priced in.', 'Markets don’t close for expected news.', 'Expected news rarely moves prices much.'], 'Prices move most on surprises, not on what was already expected.')
    ]}
  ],
  terms: [['Interest rate', 'The cost of borrowing money.'], ['Recession', 'A broad, lasting fall in economic activity.'], ['Surprise', 'News that differs from expectations.']],
  recap: ['Rates, inflation, growth, events and mood move markets.', 'Surprises matter more than the news itself.', 'Nobody predicts these moves reliably.'],
  sources: [SRC.fedPolicy, SRC.risk],
  quiz: [
    q('F', 'concept', 'Why do interest rates affect share prices?', 'They change borrowing costs and valuations', ['They set each company’s dividend', 'They fix share prices', 'They only affect banks'], 'Higher rates raise costs and lower the value of future profits.'),
    q('F', 'concept', 'What usually moves markets most?', 'News that differs from expectations', ['News that everyone already expected', 'Weekends', 'Company logos'], 'Expected news is largely already in prices.'),
    c('A', 'A rate was expected to rise to 4.25% but rose to 4.75%. How big was the surprise?', 'diff', [4.75, 4.25], 'num1', [9, 1.1, 0.25], ok => `Subtract the expected rate from the actual: 4.75 − 4.25 = ${ok} points.`),
    q('A', 'scenario', 'Inflation comes in far above forecasts. What might investors expect next?', 'Higher interest rates', ['Lower interest rates right away', 'No change in anything', 'Shares to double'], 'High inflation often leads to higher policy rates.'),
    q('A', 'scenario', 'A recession begins. Which effect is most likely for companies?', 'Lower sales and profits', ['Higher sales at almost every company', 'No change', 'Fixed share prices'], 'Recessions reduce spending across the economy.'),
    c('A', 'An index fell 3% on a surprise rate rise. Your fund is $25,000 and moved with it. How much did it lose?', 'share', [25000, 3], 'usd', [75, 7500, 8333], ok => `Take 3% of $25,000: 25,000 × 0.03 = ${ok}.`),
    q('N', 'reasoning', 'Why can’t you predict markets from whether news is “good”?', 'Prices react to surprises', ['Good news always lowers prices', 'News is secret', 'Markets ignore news'], 'Expected good news may already be priced in.'),
    q('N', 'reasoning', 'Why does investor mood amplify moves?', 'Fear and optimism spread', ['Mood sets interest rates', 'Mood is measured exactly', 'Mood never changes'], 'Shared emotions push many investors the same way.')
  ]
},
{
  title: 'Corrections and Bear Markets', level: 'Applied', minutes: 5,
  objectives: ['Use common labels for market falls.', 'Treat the labels as conventions.', 'Keep falls in perspective.'],
  intro: 'Market commentators often label a fall of about 10% from a high a “correction” and a fall of about 20% a “bear market.” These are common conventions, not official rules.',
  sections: [
    {h: 'Common labels', blocks: [
      {p: 'A **correction** is commonly described as a fall of roughly 10% from a recent high. A **bear market** is commonly described as a fall of roughly 20% or more. A **bull market** is a long period of rising prices. These labels have no official definition, and people apply them differently. They are useful shorthand for talking about falls, but the label itself doesn’t tell you what happens next.'},
      {table: {head: ['Fall from high', 'Common label'], rows: [['Under 5%', 'A dip or pullback'], ['About 10%', 'Correction'], ['About 20% or more', 'Bear market'], ['Long rise', 'Bull market']]}}
    ]},
    {h: 'Perspective', blocks: [
      {p: 'Corrections and bear markets have happened many times, and broad markets have historically recovered from many of them, though recoveries can take years and past patterns aren’t guaranteed. Individual shares may never recover. The practical lesson is to set your mix so that a 20% or larger fall in shares won’t force you to sell. In TradeQuest, use the 1Y or ALL chart to find the high and low and work out the size of each fall yourself.'},
      chk('An index fell from 5,000 to 3,900. Which label would commentators commonly use?', 'Bear market', ['A small dip', 'Correction only', 'Bull market'], ['A 22% fall is far bigger than a dip.', 'It is past the usual 20% bear market mark.', 'A bull market is a rise, not a fall.'], 'The fall is 22%, past the common 20% convention.')
    ]}
  ],
  terms: [['Correction', 'Commonly, a fall of about 10% from a high.'], ['Bear market', 'Commonly, a fall of about 20% or more.'], ['Bull market', 'A long period of rising prices.']],
  recap: ['10% and 20% labels are conventions.', 'Labels don’t predict what comes next.', 'Set your mix to survive large falls.'],
  sources: [SRC.risk, SRC.stocks],
  quiz: [
    q('F', 'concept', 'Are “correction” and “bear market” official terms?', 'No; they are common conventions', ['Yes, set by law for every exchange', 'Yes, set by the Fed', 'Only for bonds'], 'They are widely used shorthand without an official definition.'),
    q('F', 'concept', 'What does a bull market describe?', 'A long period of rising prices', ['A sharp fall of 20% or more in a few weeks', 'A trading halt', 'A fee rise'], 'A bull market is an extended period of rising prices.'),
    c('A', 'An index fell from 4,800 to 4,320. How big was the fall?', 'pctChange', [4800, 4320], 'pct1', [-480, 11.1, -90], ok => `Change from the high: (4,320 − 4,800) ÷ 4,800 = ${ok}.`),
    c('A', 'After a 20% fall, what gain returns the index to its high?', 'pctChange', [80, 100], 'pct1', [20, 80, 16.7], ok => `Rise from 80 back to 100: (100 − 80) ÷ 80 = ${ok}.`),
    q('A', 'scenario', 'A commentator says “we’re in a bear market, so it will fall further.” What is a fair reply?', 'The label doesn’t predict the next move', ['Bear markets always fall another 20%', 'The label is set by law', 'Sell everything today'], 'Labels describe past falls, not future ones.'),
    q('A', 'scenario', 'Your mix would force you to sell if shares fell 25%. What fits?', 'Reduce risk to survive large falls', ['Add more risk to win back losses faster', 'Ignore it', 'Large falls never happen'], 'Large falls are a normal part of share investing.'),
    q('N', 'reasoning', 'Why do some single shares never recover?', 'The company itself may fail', ['Recoveries are banned', 'Shares can’t rise', 'Indexes block them'], 'Unlike a broad index, one company can collapse permanently.'),
    q('N', 'reasoning', 'Why are recoveries not guaranteed?', 'Past patterns may not repeat', ['They are illegal', 'Markets never rise', 'Prices are fixed'], 'History is a guide, not a promise about the next recovery.')
  ]
},
{
  title: 'Beta: Sensitivity to the Market', level: 'Applied', minutes: 6,
  objectives: ['Define beta.', 'Estimate a share’s move from beta.', 'Know beta’s limits.'],
  intro: 'Beta measures how much a share has tended to move compared with the overall market. It is a quick way to describe how sensitive a holding is to market-wide swings.',
  sections: [
    {h: 'Reading beta', blocks: [
      {p: 'A share with a **beta** of 1.0 has tended to move about as much as the market. A beta of 1.5 suggests it has moved about one and a half times as much: if the market fell 10%, it might have fallen about 15%. A beta of 0.5 suggests about half as much. Beta is estimated from past prices, and it only describes the market-related part of a share’s moves. Company news adds moves beta can’t capture.'},
      {table: {head: ['Beta', 'If the market falls 10%', 'Description'], rows: [['0.5', 'About −5%', 'Less sensitive'], ['1.0', 'About −10%', 'Moves with the market'], ['1.5', 'About −15%', 'More sensitive'], ['2.0', 'About −20%', 'Very sensitive']]}}
    ]},
    {h: 'Limits', blocks: [
      {p: 'Beta is a rough guide. It changes over time, depends on the period measured and ignores company-specific shocks. A share with a low beta can still fall sharply on its own bad news. TradeQuest company profiles show a **simulated beta** and a typical yearly swing for each fictional company, so you can compare how sensitive different practice holdings are to whole-market news.'},
      chk('A share has a beta of 1.4. If the market falls 10%, roughly how much might it fall?', '14%', ['10%', '4%', '1.4%'], ['That ignores the share’s beta.', 'That is only the extra part above the market.', 'That is ten times too small.'], 'Multiply beta by the market move: 1.4 × 10% = 14%.')
    ]}
  ],
  terms: [['Beta', 'How much a share has tended to move with the market.'], ['Sensitivity', 'How strongly something reacts to a change.'], ['Simulated beta', 'TradeQuest’s beta for a fictional company.']],
  recap: ['Beta 1.0 moves with the market.', 'Above 1 is more sensitive; below 1 less.', 'Beta ignores company-specific shocks.'],
  sources: [SRC.risk, SRC.stocks],
  quiz: [
    q('F', 'concept', 'A beta of 1.0 means a share has tended to do what?', 'Move about as much as the market', ['Never move when the market moves', 'Move twice as much', 'Pay a dividend'], 'Beta 1.0 matches the market’s typical moves.'),
    q('F', 'concept', 'What does beta not capture?', 'Company-specific shocks', ['Market-wide moves and their typical size', 'Past prices', 'Sensitivity'], 'It describes only the market-related part of moves.'),
    c('A', 'A share has a beta of 0.6 and the market rises 8%. Roughly how much might it rise?', 'product', [0.6, 8], 'num1', [8, 13.3, 2.4], ok => `Multiply beta by the market move: 0.6 × 8 = about ${ok}%.`),
    c('A', 'A share has a beta of 1.8 and the market falls 5%. Roughly how much might it fall?', 'product', [1.8, 5], 'num1', [5, 6.8, 2.8], ok => `Multiply beta by the market move: 1.8 × 5 = about ${ok}%.`),
    q('A', 'scenario', 'A low-beta share fell 25% on a failed product. What does this show?', 'Beta ignores company news', ['Its beta must have been calculated wrongly', 'The market fell 25%', 'Low beta prevents falls'], 'Company-specific shocks lie outside beta.'),
    q('A', 'scenario', 'Two practice shares: beta 0.7 and beta 1.6. Whole-market bad news arrives. Which likely falls more?', 'The beta 1.6 share', ['The beta 0.7 share, since it is calmer', 'Both fall the same', 'Neither'], 'Higher beta means more sensitivity to market moves.'),
    q('N', 'reasoning', 'Why does beta change over time?', 'It is estimated from changing past data', ['It is set by law each year', 'It never changes', 'Companies choose it'], 'Different periods give different estimates.'),
    q('N', 'reasoning', 'Why is beta only a rough guide?', 'It depends on past periods', ['It predicts exact moves', 'It includes all news', 'It is always 1.0'], 'Past sensitivity may not match future behaviour.')
  ]
},
{
  title: 'Your Portfolio’s Market Exposure', level: 'Applied', minutes: 6,
  objectives: ['Calculate a weighted portfolio beta.', 'Include cash in the calculation.', 'Estimate a portfolio’s move in a market fall.'],
  intro: 'You can estimate your whole portfolio’s sensitivity to the market by combining each holding’s beta with its weight. Cash has a beta of zero, so holding cash lowers the total.',
  sections: [
    {h: 'Weighted beta', blocks: [
      {p: 'Multiply each holding’s weight by its beta, then add them up. Cash counts with a beta of zero. If 50% is in a share with beta 1.2, 30% in one with beta 0.8 and 20% in cash, the portfolio beta is 0.5 × 1.2 + 0.3 × 0.8 + 0.2 × 0 = 0.84. A portfolio beta of 0.84 suggests it might fall about 8.4% if the market fell 10%, before any company-specific news.'},
      {table: {head: ['Holding', 'Weight', 'Beta', 'Weight × beta'], rows: [['Share A', '50%', '1.2', '0.60'], ['Share B', '30%', '0.8', '0.24'], ['Cash', '20%', '0', '0.00'], ['Portfolio', '100%', '', '0.84']]}}
    ]},
    {h: 'Using the estimate', blocks: [
      {p: 'Multiply your portfolio beta by a market fall and by your total value to estimate the dollar loss. With $20,000 and a beta of 0.84, a 10% market fall suggests a loss of about $1,680. This is a rough estimate for learning, not a forecast: real falls hit companies differently. You can do this by hand using the simulated betas on TradeQuest company profiles and the weights from your free Portfolio page. Cash counts as zero.'},
      chk('A portfolio is 60% in a share with beta 1.5 and 40% cash. What is the portfolio beta?', '0.9', ['1.5', '0.6', '1.9'], ['That ignores the cash.', 'That is just the share’s weight.', 'That adds weight and beta.'], 'Weight × beta: 0.6 × 1.5 + 0.4 × 0 = 0.9.')
    ]}
  ],
  terms: [['Portfolio beta', 'The weighted average of holdings’ betas.'], ['Market exposure', 'How much a portfolio tends to move with the market.'], ['Beta of cash', 'Zero; cash doesn’t move with the market.']],
  recap: ['Portfolio beta = Σ weight × beta.', 'Cash has a beta of zero.', 'Beta × fall × value gives a rough loss estimate.'],
  sources: [SRC.risk, SRC.alloc],
  quiz: [
    q('F', 'concept', 'What beta does cash have?', 'Zero', ['One, the same as the market', 'Two', 'It varies daily'], 'Cash doesn’t move with the share market.'),
    q('F', 'concept', 'How is a portfolio beta found?', 'Weight each beta and add them', ['Take the single highest beta in the portfolio', 'Count the holdings', 'Use the share prices'], 'It is a weighted average of the holdings’ betas.'),
    c('A', 'Holdings: 60% with beta 1.0 and 40% with beta 0.5. What is the portfolio beta?', 'weighted', [[[60, 1], [40, 0.5]]], 'num1', [1.5, 0.5, 1], ok => `Weight each beta: 0.6 × 1.0 + 0.4 × 0.5 = ${ok}.`),
    c('A', 'A $30,000 portfolio has a beta of 0.8. Roughly how much might it lose if the market falls 10%?', 'product', [30000, 0.8, 0.1], 'usd', [3000, 24000, 800], ok => `Beta × fall × value: 0.8 × 0.10 × $30,000 = ${ok}.`),
    q('A', 'scenario', 'You want less market exposure without selling your shares’ businesses entirely. What helps?', 'Hold more cash or lower-beta assets', ['Buy shares with a higher beta than now', 'Ignore beta', 'Borrow to buy more'], 'Lower-beta holdings reduce the weighted total.'),
    c('A', 'Holdings: 40% beta 1.5, 40% beta 1.0, 20% cash. What is the portfolio beta?', 'weighted', [[[40, 1.5], [40, 1], [20, 0]]], 'num1', [2.5, 1.25, 0.8], ok => `Weight each beta: 0.4 × 1.5 + 0.4 × 1.0 + 0.2 × 0 = ${ok}.`),
    q('N', 'reasoning', 'Why is the loss estimate only rough?', 'Real falls hit companies differently', ['Beta is always exact', 'Cash moves with markets', 'Falls are fixed'], 'Company news and changing betas create gaps.'),
    q('N', 'reasoning', 'Why does adding cash lower portfolio beta?', 'Cash has a beta of zero', ['Cash has the highest beta', 'Cash raises fees', 'Cash removes all risk'], 'Zero-beta weight pulls the average down.')
  ]
},
{
  title: 'Calm and Stormy Periods', level: 'Applied', minutes: 5,
  objectives: ['Describe how volatility comes in spells.', 'Avoid assuming calm will last.', 'Prepare before storms.'],
  intro: 'Market volatility isn’t steady. Calm periods and stormy periods often come in spells: big moves tend to be followed by more big moves for a while, and calm can last for long stretches.',
  sections: [
    {h: 'Volatility in spells', blocks: [
      {p: 'After a shock, markets often stay jumpy for weeks or months, with large moves in both directions. Then they may settle into a long calm spell. This pattern, sometimes called **volatility clustering**, means the swings of the last few weeks say something about the next few weeks, but not much about the next few years. Large daily rises often appear in stormy periods too, close to the large falls.'},
      {table: {head: ['Period', 'Typical day', 'Investor mood'], rows: [['Calm spell', 'Small moves', 'Confident'], ['Stormy spell', 'Big moves both ways', 'Fearful and jumpy'], ['Settling', 'Moves shrinking', 'Cautious']]}}
    ]},
    {h: 'Preparing in calm times', blocks: [
      {p: 'Long calm spells can make risk feel smaller than it is, tempting investors to take more risk just before conditions change. The best time to check that your mix can survive a storm is during a calm period, not in the middle of one. Because big rises often come close to big falls, selling in a storm can also mean missing the rebound. In TradeQuest, compare a calm week with a week full of market-wide news on the 1M chart.'},
      chk('Markets have been calm for two years, and you feel risk has disappeared. What is wise?', 'Check your mix can survive a storm', ['Add as much risk as possible while it is calm', 'Assume calm lasts forever', 'Sell everything now'], ['Long calm can tempt too much risk.', 'Calm spells end without warning.', 'Selling everything is a prediction, not a plan.'], 'Calm periods are the best time to prepare for stormy ones.')
    ]}
  ],
  terms: [['Volatility clustering', 'Big moves tending to follow big moves for a while.'], ['Calm spell', 'A stretch of small market moves.'], ['Rebound', 'A rise after a fall.']],
  recap: ['Volatility comes in spells.', 'Long calm can make risk feel smaller than it is.', 'Prepare in calm times.'],
  sources: [SRC.risk, SRC.alloc],
  quiz: [
    q('F', 'concept', 'What is volatility clustering?', 'Big moves often follow big moves', ['Prices that never change at all for a long time', 'Many funds in one sector', 'A fee schedule'], 'Stormy periods tend to last a while before settling.'),
    q('F', 'concept', 'When is the best time to check your mix?', 'During calm periods', ['In the middle of a crash, when risk is clear', 'Never', 'Only after losses'], 'Preparing calmly avoids rushed decisions.'),
    c('A', 'Daily moves in a calm week averaged 0.4%; in a stormy week 2.2%. How many times larger?', 'ratio', [2.2, 0.4], 'num1', [1.8, 0.2, 8.8], ok => `Divide stormy by calm: 2.2 ÷ 0.4 = ${ok} times.`),
    q('A', 'scenario', 'You sold in a storm and the market jumped 5% two days later. What does this show?', 'Big rises often come near big falls', ['Storms only bring falls, never rises', 'Selling was perfectly timed', 'Prices were fixed'], 'Rebounds often happen during stormy spells.'),
    q('A', 'scenario', 'After a shock, markets keep making big moves for weeks. What fits?', 'A stormy spell, as is common', ['A permanent new state for the market', 'A data error', 'Calm has returned'], 'Volatility often stays high for a while after a shock.'),
    c('A', 'A $50,000 portfolio swings 2.2% in a day. How many dollars is that?', 'share', [50000, 2.2], 'usd', [110, 22727, 11000], ok => `Take 2.2% of $50,000: 50,000 × 0.022 = ${ok}.`),
    q('N', 'reasoning', 'Why can long calm spells be risky?', 'They tempt too much risk-taking', ['Calm periods have high fees', 'Calm lasts forever', 'Prices can’t fall then'], 'Feeling safe can lead to bigger bets before a storm.'),
    q('N', 'reasoning', 'Why can selling in a storm backfire?', 'You may miss the rebound', ['Storms never end', 'It raises the price', 'Selling is illegal then'], 'Large rises often arrive close to large falls.')
  ]
},
{
  title: 'Circuit Breakers and Halts', level: 'Applied', minutes: 5,
  objectives: ['Recall market-wide circuit breaker levels.', 'Explain why markets pause.', 'Know what a halt doesn’t do.'],
  intro: 'In extreme falls, U.S. markets pause trading for everyone. These circuit breakers are designed to slow panic and give investors time to absorb information.',
  sections: [
    {h: 'The three levels', blocks: [
      {p: 'According to Investor.gov, market-wide circuit breakers are triggered by falls in the S&P 500 index from the previous day’s close. A 7% fall (**Level 1**) or a 13% fall (**Level 2**) pauses trading for a short time, depending on when it happens. A 20% fall (**Level 3**) halts trading for the rest of the day. Individual shares can also be paused when they move very sharply in a short time.'},
      {table: {head: ['Level', 'S&P 500 fall from prior close', 'Effect'], rows: [['Level 1', '7%', 'Temporary pause'], ['Level 2', '13%', 'Temporary pause'], ['Level 3', '20%', 'Trading halted for the day']]}}
    ]},
    {h: 'What a pause does and doesn’t do', blocks: [
      {p: 'A pause gives everyone time to think, find information and avoid orders placed in panic. It does not stop prices from falling further after trading resumes, and it doesn’t protect any particular investment. For a long-term investor, the most useful response to a day bad enough to trigger a circuit breaker is usually to check the plan rather than rush to trade. TradeQuest’s simulated market has no circuit breakers; this lesson describes real markets.'},
      chk('The S&P 500 falls 8% from the prior close early in the day. What happens?', 'A Level 1 pause', ['Trading halts for the rest of the day', 'Nothing happens', 'A Level 3 halt'], ['A full-day halt needs a 20% fall.', 'A 7% fall triggers a pause.', 'Level 3 needs a 20% fall.'], 'A fall past 7% triggers the Level 1 circuit breaker.')
    ]}
  ],
  terms: [['Circuit breaker', 'A rule that pauses trading after a large fall.'], ['Level 3', 'A 20% fall that halts trading for the day.'], ['Trading halt', 'A stop in trading for a market or a share.']],
  recap: ['7% and 13% falls pause trading; 20% halts it for the day.', 'Pauses slow panic.', 'They don’t prevent further falls.'],
  sources: [SRC.circuitBreakers, SRC.stocks],
  quiz: [
    q('F', 'concept', 'What fall in the S&P 500 halts trading for the rest of the day?', '20%', ['7%', '13%', '5%'], 'A Level 3 fall of 20% stops trading for the day.'),
    q('F', 'concept', 'What is the purpose of a circuit breaker?', 'To slow panic and allow time to think', ['To guarantee prices go back up afterwards', 'To set interest rates', 'To pay dividends'], 'Pauses give investors time to absorb information.'),
    c('A', 'The S&P 500 closed at 5,000. Roughly what level would trigger Level 1?', 'product', [5000, 0.93], 'int', [4000, 4350, 4993], ok => `A 7% fall leaves 93% of the close: 5,000 × 0.93 = ${ok}.`),
    c('A', 'The S&P 500 closed at 6,000. Roughly what level would trigger Level 2?', 'product', [6000, 0.87], 'int', [5580, 4800, 5987], ok => `A 13% fall leaves 87% of the close: 6,000 × 0.87 = ${ok}.`),
    q('A', 'scenario', 'After a Level 1 pause, prices keep falling when trading resumes. What does this show?', 'Pauses don’t stop further falls', ['The circuit breaker failed and broke the rules', 'Trading should never resume', 'Prices are fixed'], 'A pause slows trading; it doesn’t set prices.'),
    q('A', 'scenario', 'A circuit breaker triggers and you feel the urge to sell everything. What fits best?', 'Check your plan first', ['Sell everything as soon as trading resumes', 'Borrow to buy more', 'Ignore your plan'], 'Extreme days are when a written plan helps most.'),
    q('N', 'reasoning', 'Why pause the whole market rather than single shares?', 'Panic can spread across everything', ['Single shares can’t be paused', 'It saves fees', 'It is random'], 'Market-wide falls call for market-wide pauses.'),
    q('N', 'reasoning', 'Why does TradeQuest not show circuit breakers?', 'Its market is a simplified simulation', ['They don’t exist in real markets', 'They are secret', 'It has no prices'], 'The simulation leaves out many real-market rules.')
  ]
},
{
  title: 'Staying Invested Through Swings', level: 'Applied', minutes: 6,
  objectives: ['Explain the cost of panic selling.', 'Describe tools for staying invested.', 'Separate plan changes from panic.'],
  intro: 'Market falls are when many investors do the most damage to their own results, by selling in fear and buying back later at higher prices. Preparing for that moment is part of managing market risk.',
  sections: [
    {h: 'The panic cycle', blocks: [
      {p: 'A fall triggers fear. Selling feels like relief. Later, prices recover, and buying back feels safe only after much of the rebound has happened. The result is selling low and buying high, the opposite of the goal. Because big rises often come close to big falls, being out of the market for even a short stretch can mean missing some of the best days. Nobody can reliably time the exit and the return.'},
      {table: {head: ['Step', 'Feeling', 'Action', 'Result'], rows: [['Fall', 'Fear', 'Sell', 'Loss locked in'], ['Bottom', 'Relief at being out', 'Wait', 'Miss early rebound'], ['Recovery', 'Confidence returns', 'Buy back', 'Pay a higher price']]}}
    ]},
    {h: 'Tools that help', blocks: [
      {p: 'A mix that suits your risk capacity, a cash buffer for near-term needs, a written plan, and a habit of not checking prices constantly all make falls easier to sit through. Automatic regular investing can also help, since it keeps buying through falls without a decision each time. Changing your plan for a real reason, such as a new goal, is fine; changing it because prices dropped is usually panic. TradeQuest lets you practise noticing that urge safely.'},
      chk('You sold after a 15% fall and bought back after a 12% rebound from the low. What happened?', 'You sold low and bought higher', ['You timed both moves perfectly', 'You avoided all losses', 'Nothing changed'], ['You bought back above the low.', 'The 15% loss was locked in.', 'You paid more to get back in.'], 'Selling in the fall and buying after the rebound locks in losses.')
    ]}
  ],
  terms: [['Panic selling', 'Selling because of fear during a fall.'], ['Automatic investing', 'Investing a set amount on a schedule.'], ['Best days', 'The largest daily rises, often near large falls.']],
  recap: ['Panic selling often means selling low, buying high.', 'Big rises often come near big falls.', 'A plan and buffer help you stay invested.'],
  sources: [SRC.alloc, SRC.risk],
  quiz: [
    q('F', 'concept', 'What usually happens in the panic cycle?', 'Selling low and buying back higher', ['Buying low and selling high every time', 'Avoiding all losses', 'Paying no fees'], 'Fear and relief lead to poorly timed trades.'),
    q('F', 'concept', 'How does automatic investing help in falls?', 'It keeps buying without a decision', ['It stops all losses before they happen', 'It sells at the top', 'It removes fees'], 'Regular investing continues through falls without panic choices.'),
    c('A', 'You sold at $80 after a fall and bought back at $92. How much more did you pay per share?', 'diff', [92, 80], 'usd2', [172, 1.15, 8], ok => `Subtract the sale price: $92 − $80 = ${ok} per share.`),
    c('A', 'A $40,000 portfolio fell 20%. If you sell now, how much have you lost?', 'share', [40000, 20], 'usd', [800, 32000, 2000], ok => `Take 20% of $40,000: 40,000 × 0.20 = ${ok}.`),
    q('A', 'scenario', 'You change your plan because your goal date moved closer. What is this?', 'A plan change for a real reason', ['Panic selling dressed up as a careful plan change', 'Market timing', 'Ignoring risk'], 'A real change in goals justifies a new plan.'),
    q('A', 'scenario', 'You check prices hourly in a fall and feel worse each time. What helps?', 'Check less often, per your plan', ['Check prices every minute instead', 'Sell to stop the feeling', 'Borrow more'], 'Constant checking feeds fear and invites panic trades.'),
    q('N', 'reasoning', 'Why can missing a few days hurt long-run returns?', 'Big rises often come near big falls', ['Markets close after falls', 'Fees rise on those days', 'Prices are fixed then'], 'Being out during a stormy spell can miss sharp rebounds.'),
    q('N', 'reasoning', 'Why does a cash buffer help you stay invested?', 'You don’t have to sell in a fall', ['Cash rises when shares fall', 'It removes risk', 'It raises returns'], 'Money for near-term needs avoids forced selling.')
  ]
},
{
  title: 'Volatility and Your Time Horizon', level: 'Applied', minutes: 5,
  objectives: ['Link volatility to time horizon.', 'Explain why longer periods smooth results.', 'Match money to the right horizon.'],
  intro: 'Volatility feels very different depending on when you need the money. Over a few months, swings dominate. Over many years, they tend to matter less, though they never disappear.',
  sections: [
    {h: 'Short and long periods', blocks: [
      {p: 'Over one year, a stock portfolio can easily be up or down by a large amount. Over many years, ups and downs tend to partly offset, so the range of average yearly returns narrows. That doesn’t mean long periods are risk-free: a long period can still end badly, and the total dollar swings can be large. But the longer your horizon, the more time you have to recover from any single fall.'},
      {table: {head: ['Money needed in', 'Suitable for big swings?', 'Why'], rows: [['Under 1 year', 'No', 'No time to recover'], ['3–5 years', 'Some', 'Some time to recover'], ['10+ years', 'More', 'Many years to recover'], ['Any time (emergency)', 'No', 'Must be available']]}}
    ]},
    {h: 'Bucketing your money', blocks: [
      {p: 'One practical idea is to split money by when you need it. Money for the next year or two stays in cash or similar. Money for several years out can be in a balanced mix. Money for decades can take more volatility. This “bucket” approach links each part of your money to a suitable horizon, which makes volatility in the long-term part easier to tolerate. It is a way to organise thinking, not a guarantee.'},
      chk('Money for a car in eight months is invested in a volatile share fund. What is the problem?', 'A fall may leave no time to recover', ['There is no problem with that at all', 'Funds can’t fall', 'Eight months is a long horizon'], ['Short-term money is exposed to swings.', 'Funds can and do fall.', 'Eight months is short for volatile assets.'], 'Short horizons can’t absorb large falls.')
    ]}
  ],
  terms: [['Time horizon', 'When you will need the money.'], ['Bucket approach', 'Splitting money by when it is needed.'], ['Range of outcomes', 'How spread out possible results are.']],
  recap: ['Swings dominate short periods.', 'Longer horizons give time to recover.', 'Match each part of your money to its horizon.'],
  sources: [SRC.alloc, SRC.risk],
  quiz: [
    q('F', 'concept', 'Why do long horizons handle volatility better?', 'There is more time to recover', ['Volatility disappears completely over time', 'Fees vanish', 'Prices only rise'], 'More years allow a portfolio to recover from falls.'),
    q('F', 'concept', 'What is the bucket approach?', 'Splitting money by when it is needed', ['Putting all money in one fund for simplicity', 'A type of share', 'A tax rule'], 'Each bucket gets a mix suited to its horizon.'),
    c('A', 'You have $30,000: $6,000 needed within a year. What share is short-term money?', 'pctOf', [6000, 30000], 'pct1', [6, 80, 50], ok => `Divide short-term money by the total: 6,000 ÷ 30,000 = ${ok}.`),
    q('A', 'scenario', 'A 40-year-old’s retirement money fell 15% this year. How worrying is it for that money?', 'Less, given decades to recover', ['Very, as it can never recover now', 'Not at all, falls don’t matter', 'They must sell'], 'A long horizon gives that money decades to recover.'),
    c('A', 'A $10,000 car fund fell 18% just before purchase. How much is left?', 'product', [10000, 0.82], 'usd', [1800, 9982, 11800], ok => `An 18% fall keeps 82% of the value: 10,000 × 0.82 = ${ok}.`),
    q('A', 'scenario', 'You put tuition due next term into a share fund. What fits?', 'Move it to cash or similar', ['Keep it there for higher growth this term', 'Add more shares', 'Ignore it'], 'Near-term needs shouldn’t face market swings.'),
    q('N', 'reasoning', 'Why aren’t long periods risk-free?', 'They can still end badly', ['Long periods have no swings', 'Shares can’t fall over decades', 'Fees are refunded'], 'Narrower ranges of returns are still not zero risk.'),
    q('N', 'reasoning', 'Why does bucketing make volatility easier to tolerate?', 'Near-term needs are protected', ['It removes all swings', 'It doubles returns', 'It is required by law'], 'Knowing short-term money is safe makes long-term swings easier.')
  ]
},
{
  title: 'Market Risk in TradeQuest', level: 'Applied', minutes: 6,
  objectives: ['Spot whole-market news in TradeQuest.', 'Compare holdings’ simulated betas.', 'Estimate a practice portfolio’s market exposure.'],
  intro: 'TradeQuest’s fictional market has a market-wide factor that moves all companies together, plus company news. This makes it a good place to practise thinking about market risk.',
  sections: [
    {h: 'What to look for', blocks: [
      {p: 'On a company page, news items labelled **Whole market** move every fictional company; others affect one company. Each company profile shows a **simulated beta** and a typical yearly swing. On the chart, whole-market news shows as N markers on many companies at the same time. Compare how a high-beta and a low-beta practice share moved on the same whole-market news day.'},
      {table: {head: ['Company', 'Simulated beta', 'Move on a −3% market day'], rows: [['Low-beta firm', '0.6', 'About −1.8%'], ['Average firm', '1.0', 'About −3%'], ['High-beta firm', '1.6', 'About −4.8%']]}}
    ]},
    {h: 'A practice exercise', blocks: [
      {p: 'Write down your practice holdings, their weights from the Portfolio page and their simulated betas from each profile. Work out your portfolio beta by hand, counting cash as zero. Then, the next time a whole-market news item appears, compare your estimate with what your portfolio actually did. The gap will come from company-specific moves, which beta cannot capture. Repeat this on a few different news days and note whether your estimates get closer. Remember the market is simulated: results build intuition, not proof about real markets.'},
      chk('Your practice portfolio is 50% in a beta-1.6 share and 50% cash. What is its beta?', '0.8', ['1.6', '0.5', '2.1'], ['That ignores the cash.', 'That is the weight only.', 'That adds weight and beta.'], 'Weight × beta: 0.5 × 1.6 + 0.5 × 0 = 0.8.')
    ]}
  ],
  terms: [['Whole market news', 'A TradeQuest news item that moves every company.'], ['Market factor', 'The shared part of all companies’ simulated moves.'], ['Estimate gap', 'The difference between estimated and actual moves.']],
  recap: ['Whole-market news moves every company.', 'Profiles show simulated beta.', 'Estimate portfolio beta by hand and compare.'],
  sources: [SRC.risk, SRC.alloc],
  quiz: [
    q('F', 'concept', 'In TradeQuest, which news moves every fictional company?', 'Whole market news', ['News about one company’s new product launch', 'Your own trades', 'Lesson updates'], 'Items labelled Whole market affect all companies.'),
    q('F', 'concept', 'Where can you find a company’s simulated beta?', 'On its company profile', ['On the lesson map', 'In your XP history', 'In the settings menu'], 'Profiles show simulated beta and typical yearly swing.'),
    c('A', 'A share with simulated beta 1.3 on a −2% whole-market day. Roughly how much might it fall?', 'product', [1.3, 2], 'num1', [2, 3.3, 1.5], ok => `Multiply beta by the market move: 1.3 × 2 = about ${ok}%.`),
    c('A', 'Holdings: 30% beta 1.4, 50% beta 0.8, 20% cash. What is the portfolio beta?', 'weighted', [[[30, 1.4], [50, 0.8], [20, 0]]], 'num1', [2.2, 1.1, 0.7], ok => `Weight each beta: 0.3 × 1.4 + 0.5 × 0.8 + 0.2 × 0 = ${ok}.`),
    q('A', 'scenario', 'Your estimate said −2.4%, but your portfolio fell 4%. What explains the gap?', 'Company-specific moves', ['Beta must be useless for every purpose', 'Cash fell', 'The market rose'], 'Company news adds moves that beta doesn’t capture.'),
    q('A', 'scenario', 'Two practice shares fell on the same day after Whole market news. What fits?', 'Market risk hit both', ['Both companies had separate bad news that day', 'A display error', 'Nothing happened'], 'Whole-market news moves all companies together.'),
    q('N', 'reasoning', 'Why compare your estimate with what actually happened?', 'To learn what beta misses', ['To change the prices', 'To earn fees', 'It is required'], 'The gap shows the role of company-specific moves.'),
    q('N', 'reasoning', 'What can your TradeQuest beta exercise show you?', 'Intuition, not proof about real markets', ['Exact real-world betas for listed firms', 'Future prices', 'Your tax bill'], 'The market is simulated, so it builds intuition, not real-world evidence.')
  ]
}
];

const exam = [
  x(1, 'F', 'concept', 'Which kind of volatility can’t be removed by owning more shares?', 'Market volatility', ['Company volatility from one firm’s news', 'Fee volatility', 'Dividend volatility'], 'Market-wide forces affect nearly all shares.'),
  xc(1, 'A', 'An index fell from 5,200 to 5,096. What was the change?', 'pctChange', [5200, 5096], 'pct1', [-104, 2, -20], ok => `Change divided by the start: (5,096 − 5,200) ÷ 5,200 = ${ok}.`),
  x(2, 'A', 'scenario', 'Rates rise much more than expected. What is a likely reaction?', 'Shares fall', ['Shares rise sharply on the good news', 'No change', 'Markets close'], 'Unexpected rate rises often weigh on share prices.'),
  x(2, 'N', 'reasoning', 'Why does expected news often move markets little?', 'It is already priced in', ['Markets ignore all news', 'It is secret', 'It is illegal'], 'Prices react mostly to surprises, not to expected news.'),
  xc(3, 'A', 'An index fell from 6,000 to 4,680. How big was the fall?', 'pctChange', [6000, 4680], 'pct1', [-1320, 28.2, -78], ok => `Change from the high: (4,680 − 6,000) ÷ 6,000 = ${ok}.`),
  x(3, 'F', 'concept', 'A fall of about 10% from a high is commonly called what?', 'A correction', ['A bear market of the most serious kind', 'A bull market', 'A circuit breaker'], 'About 10% is the common correction convention.'),
  xc(4, 'A', 'A share has a beta of 1.2. The market falls 15%. Roughly how much might it fall?', 'product', [1.2, 15], 'num1', [15, 12.5, 16.2], ok => `Multiply beta by the market move: 1.2 × 15 = about ${ok}%.`),
  x(4, 'N', 'reasoning', 'Why can a low-beta share still fall sharply?', 'Company news is outside beta', ['Beta is always wrong', 'Low beta means high risk', 'Markets set it'], 'Beta covers only the market-related part of moves.'),
  xc(5, 'A', 'Holdings: 60% beta 1.0, 40% cash. What is the portfolio beta?', 'weighted', [[[60, 1], [40, 0]]], 'num1', [1, 0.4, 1.4], ok => `Weight each beta: 0.6 × 1.0 + 0.4 × 0 = ${ok}.`),
  xc(5, 'A', 'A $50,000 portfolio has a beta of 0.9. Roughly how much might it lose in a 20% market fall?', 'product', [50000, 0.9, 0.2], 'usd', [10000, 4500, 45000], ok => `Beta × fall × value: 0.9 × 0.20 × $50,000 = ${ok}.`),
  x(6, 'F', 'concept', 'After a shock, how does market volatility usually behave?', 'It stays high for a while', ['It returns to calm the very next day', 'It drops to zero', 'It is fixed'], 'Stormy spells tend to last before settling.'),
  x(6, 'A', 'scenario', 'Calm has lasted years and you want to double your risk. What is wise?', 'Check your mix can survive a storm', ['Double your risk now while it is calm', 'Assume calm is permanent', 'Ignore your plan'], 'Long calm spells can hide how much risk you carry.'),
  x(7, 'F', 'concept', 'What S&P 500 fall triggers a Level 1 pause?', '7%', ['20%', '13%', '3%'], 'Level 1 is a 7% fall from the prior close.'),
  x(7, 'N', 'reasoning', 'Does a circuit breaker stop further falls?', 'No; it only pauses trading', ['Yes, prices are frozen at that level', 'Yes, for a week', 'Only for funds'], 'Prices can keep falling once trading resumes.'),
  x(8, 'A', 'scenario', 'You sell in a fall and buy back after a rebound. What usually results?', 'Selling low, buying higher', ['Perfect timing on both trades', 'No losses at all', 'Lower fees'], 'Panic trades lock in losses and pay more to get back in.'),
  xc(8, 'A', 'You sold at $45 and bought back at $52. How much more did you pay per share?', 'diff', [52, 45], 'usd2', [97, 1.16, 45], ok => `Subtract the sale price: $52 − $45 = ${ok} per share.`),
  x(9, 'F', 'concept', 'Which money suits big swings best?', 'Money for decades away', ['Money needed within a year for a purchase', 'Emergency money', 'Next month’s rent'], 'Long horizons give money time to recover from falls.'),
  xc(9, 'A', 'You have $40,000; $10,000 is needed this year. What share is short-term money?', 'pctOf', [10000, 40000], 'pct1', [10, 75, 40], ok => `Divide short-term money by the total: 10,000 ÷ 40,000 = ${ok}.`),
  x(10, 'F', 'concept', 'In TradeQuest, what do Whole market news items do?', 'Move every company', ['Move only one company’s price', 'Change your XP', 'Close the market'], 'They act on the shared market factor, moving every company.'),
  xc(10, 'A', 'Holdings: 50% beta 1.2, 30% beta 1.0, 20% cash. What is the portfolio beta?', 'weighted', [[[50, 1.2], [30, 1], [20, 0]]], 'num1', [2.2, 1.1, 0.6], ok => `Weight each beta: 0.5 × 1.2 + 0.3 × 1.0 + 0.2 × 0 = ${ok}.`)
];

module.exports = {unit: 53, tier: 'compact', status: 'complete', title: 'Volatility and Market Risk', lessons, exam, sources: SRC};
