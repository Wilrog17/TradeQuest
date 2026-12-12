/* Unit 33: Price-to-Earnings Ratios (compact tier, plain-language standard).
   Facts checked 2026-12-10 against sources already verified for earlier units:
   - EPS is reported on the income statement (SEC, Beginners' Guide to Financial Statements; FINRA, Using
     Financial Statements to Evaluate Investment Opportunities).
   - Stock prices move with investor expectations; there is no guaranteed return (Investor.gov, Stocks FAQs).
   P/E = price / EPS, earnings yield = EPS / price, and PEG = P/E / growth rate are standard arithmetic definitions.
   The link between interest rates and valuations is described in general terms only, with no specific market
   levels. All companies and numbers are fictional. */
const {pick} = require('./sources');
const {q, x, c, xc, chk} = require('./compact');
const SRC = pick('finStatements', 'finraStatements', 'stocks', 'read10k');

const lessons = [
{
  title: 'What the P/E Ratio Tells You', level: 'Foundational', minutes: 6,
  objectives: ['Calculate the price-to-earnings ratio.', 'Explain P/E as dollars paid per dollar of profit.', 'Know why a P/E alone is not a verdict.'],
  intro: 'The price-to-earnings ratio is the most quoted valuation number in investing. It turns a share price into something you can compare: how much you pay for each dollar of yearly profit.',
  sections: [
    {h: 'Price per dollar of profit', blocks: [
      {p: 'The **price-to-earnings ratio (P/E)** is the share price divided by earnings per share. A P/E of 20 means you pay $20 for each $1 of yearly profit the company earns per share.'},
      {table: {head: ['Fictional firm', 'Price', 'EPS', 'P/E'], rows: [['Arden Foods', '$45', '$3.00', '15'], ['Tamsin Software', '$96', '$2.00', '48'], ['Ironvale Steel', '$20', '$2.50', '8']]}},
      {p: 'You can also find P/E for the whole company: market cap divided by net income gives the same answer, because both price and profit are scaled up by the share count.'}
    ]},
    {h: 'What a P/E does and does not say', blocks: [
      {p: 'A higher P/E means investors are paying more for today’s profit, usually because they expect profit to grow, or see the business as safer. A lower P/E means they pay less, often because they expect slower growth or more risk.'},
      {p: 'So a low P/E is not automatically a bargain, and a high P/E is not automatically too expensive. Tamsin’s P/E of 48 might be fair if profit grows very fast; Ironvale’s P/E of 8 might be fair if its profit is at a cyclical peak. The rest of this unit shows how to read P/E in context.'},
      chk('A share trades at $60 and EPS is $4. What is the P/E?', '15', ['240', '0.07', '64'], ['240 multiplies instead of dividing.', '0.07 divides EPS by price.', '64 adds price and EPS.'], 'Divide price by EPS: $60 ÷ $4 = 15, so you pay $15 per $1 of profit.')
    ]}
  ],
  terms: [['Price-to-earnings ratio (P/E)', 'Share price divided by earnings per share.'], ['Valuation', 'An estimate of what something is worth.'], ['Multiple', 'A ratio of price to a business figure, such as P/E.']],
  recap: ['P/E = price ÷ EPS.', 'It shows dollars paid per dollar of profit.', 'High or low P/E needs context before judging.'],
  sources: [SRC.finStatements, SRC.stocks],
  quiz: [
    q('F', 'concept', 'What does a P/E of 20 mean?', '$20 paid per $1 of profit', ['The firm carries $20 of debt per share', '20% growth', '20 shares owned'], 'P/E shows how many dollars you pay for each dollar of yearly profit.'),
    q('F', 'concept', 'What usually explains a high P/E?', 'Expected fast growth', ['Sales that are falling quickly', 'Huge debts', 'No customers'], 'Investors pay more when they expect profit to grow.'),
    c('A', 'A share costs $96 and EPS is $2. What is the P/E?', 'pe', [96, 2], 'num1', [192, 98, 0.02], ok => `Divide price by EPS: $96 ÷ $2 = ${ok}, the P/E ratio.`),
    c('A', 'Market cap is $3 billion and net income $150 million. What is the P/E?', 'ratio', [3000, 150], 'num1', [2, 200, 450], ok => `Divide market cap by net income: 3,000 ÷ 150 = ${ok}.`),
    q('A', 'scenario', 'A share has a P/E of 6. Is it a sure bargain?', 'Not necessarily', ['Yes, a low P/E is always a bargain', 'It must double', 'It has no risk'], 'A low P/E can reflect high risk or falling profits.'),
    q('A', 'scenario', 'A fast-growing firm has a P/E of 45. Is it surely overpriced?', 'Not necessarily', ['Yes, always', 'It must crash', 'It has no profit'], 'Strong expected growth can justify a higher P/E.'),
    q('N', 'reasoning', 'Why does market cap ÷ net income equal price ÷ EPS?', 'Both scale by share count', ['It never does, they always differ', 'Net income is price', 'EPS is market cap'], 'Multiplying price and EPS by shares leaves the ratio unchanged.'),
    q('N', 'reasoning', 'Why is P/E useful for comparing companies?', 'It adjusts price for profit', ['It leaves profit out of the picture', 'It sets prices', 'It removes risk'], 'It puts firms of different sizes and prices on a common scale.')
  ]
},
{
  title: 'Trailing and Forward P/E', level: 'Foundational', minutes: 6,
  objectives: ['Tell trailing P/E from forward P/E.', 'Calculate each one.', 'Know the strengths and weaknesses of each.'],
  intro: 'A P/E depends on which earnings you use. Past earnings are certain but old; expected earnings are current but uncertain. Knowing which one you are looking at avoids confusing comparisons.',
  sections: [
    {h: 'Two versions', blocks: [
      {p: '**Trailing P/E** uses EPS from the past 12 months, which has already been reported. **Forward P/E** uses expected EPS for the next 12 months or the coming year, usually based on analysts’ estimates.'},
      {table: {head: ['Fictional firm: Ravel Retail (price $50)', 'EPS', 'P/E'], rows: [['Past 12 months (trailing)', '$2.00', '25'], ['Next 12 months, expected (forward)', '$2.50', '20']]}}
    ]},
    {h: 'Which to use', blocks: [
      {p: 'Trailing P/E rests on real results, so it is reliable but can be out of date, especially if the business is changing quickly. Forward P/E looks ahead, which is what investors care about, but it depends on forecasts that may be too hopeful or too gloomy.'},
      {p: 'When a company is growing, its forward P/E will be lower than its trailing P/E, as with Ravel. If forward P/E is much higher than trailing, analysts expect earnings to fall. Always check which version a website or report is quoting, and compare like with like: trailing with trailing, forward with forward. It is also wise to look at how accurate past forecasts for the company have been.'},
      chk('Ravel trades at $50, with expected EPS of $2.50. What is its forward P/E?', '20', ['25', '125', '52.5'], ['25 uses the trailing EPS of $2.00.', '125 multiplies price by EPS.', '52.5 adds price and EPS.'], 'Divide price by expected EPS: $50 ÷ $2.50 = 20.')
    ]}
  ],
  terms: [['Trailing P/E', 'P/E using the past 12 months of EPS.'], ['Forward P/E', 'P/E using expected EPS for the coming year.'], ['Like-for-like', 'Comparing figures built the same way.']],
  recap: ['Trailing P/E uses past EPS; forward uses expected EPS.', 'Forward below trailing suggests expected growth.', 'Compare like with like.'],
  sources: [SRC.finStatements, SRC.stocks],
  quiz: [
    q('F', 'concept', 'What earnings does trailing P/E use?', 'The past 12 months', ['Next year’s forecast EPS', 'Ten years ago', 'Only dividends'], 'Trailing P/E is based on reported results.'),
    q('F', 'concept', 'What is the main weakness of forward P/E?', 'It relies on forecasts', ['It is always based on old data', 'It ignores price', 'It uses dividends'], 'Expected EPS may be too hopeful or too gloomy.'),
    c('A', 'A share is $72 and trailing EPS is $3. What is the trailing P/E?', 'pe', [72, 3], 'num1', [216, 75, 0.04], ok => `Divide price by past EPS: $72 ÷ $3 = ${ok}.`),
    c('A', 'A share is $72 and expected EPS is $4. What is the forward P/E?', 'pe', [72, 4], 'num1', [24, 288, 76], ok => `Divide price by expected EPS: $72 ÷ $4 = ${ok}.`),
    q('A', 'scenario', 'A firm’s forward P/E is much higher than its trailing P/E. What is expected?', 'Earnings to fall', ['Earnings to soar', 'A dividend', 'A share split'], 'A higher forward P/E means expected EPS is lower than past EPS.'),
    q('A', 'scenario', 'Site A quotes a P/E of 18 and Site B says 24. What might explain it?', 'Trailing versus forward', ['One of the two sites is not allowed', 'Prices differ by law', 'Shares vanished'], 'Different sites may use different earnings for the ratio.'),
    q('N', 'reasoning', 'Why compare like with like?', 'Versions use different EPS', ['All P/E versions are always equal', 'It lowers taxes', 'It sets prices'], 'Mixing trailing and forward P/Es gives a false comparison.'),
    q('N', 'reasoning', 'Why check how accurate past forecasts were?', 'To judge forward P/E’s reliability', ['Forecasts are always right', 'It sets the price', 'It raises EPS'], 'A record of missed forecasts makes forward P/E less trustworthy.')
  ]
},
{
  title: 'Earnings Yield', level: 'Foundational', minutes: 6,
  objectives: ['Calculate earnings yield.', 'Relate it to P/E.', 'Compare it with other returns, carefully.'],
  intro: 'Flip the P/E upside down and you get the earnings yield. It shows profit as a percent of the price, which makes it easier to compare with returns from savings or bonds.',
  sections: [
    {h: 'P/E turned around', blocks: [
      {p: '**Earnings yield** is EPS divided by the share price, shown as a percent. It is simply 1 divided by the P/E. A P/E of 20 gives an earnings yield of 5%: each $100 invested buys $5 of yearly profit.'},
      {table: {head: ['P/E', 'Earnings yield'], rows: [['10', '10%'], ['20', '5%'], ['25', '4%'], ['50', '2%']]}}
    ]},
    {h: 'Using it wisely', blocks: [
      {p: 'Because it is a percent, earnings yield is handy for rough comparisons with a savings rate or a bond yield. If a share’s earnings yield is 4% and a safe government bond pays 4%, the share must grow its profit to justify the extra risk.'},
      {p: 'Be careful, though. Earnings are not paid to you in cash unless the company pays dividends, and profits can grow or shrink, while a bond’s interest is fixed. Earnings yield is a starting point for thinking about whether a price is reasonable, not a promise of return. A higher yield means a cheaper price relative to profit, which can signal value or trouble. Check which one before acting.'},
      chk('A share has a P/E of 25. What is its earnings yield?', '4%', ['25%', '2.5%', '0.25%'], ['25% confuses the P/E with a yield.', '2.5% divides 1 by 40, not 25.', '0.25% moves the decimal point.'], 'Earnings yield = 1 ÷ 25 = 0.04, or 4% of the price each year.')
    ]}
  ],
  terms: [['Earnings yield', 'EPS divided by price, as a percent.'], ['Bond yield', 'Yearly interest as a percent of a bond’s price.'], ['Risk premium', 'Extra return investors want for taking more risk.']],
  recap: ['Earnings yield = EPS ÷ price = 1 ÷ P/E.', 'It allows rough comparison with bond yields.', 'Earnings aren’t cash in hand and can change.'],
  sources: [SRC.stocks, SRC.finStatements],
  quiz: [
    q('F', 'concept', 'How is earnings yield calculated?', 'EPS divided by price', ['Price divided by EPS', 'Price times EPS', 'Sales minus costs'], 'It is profit per share as a percent of the price.'),
    q('F', 'concept', 'How does earnings yield relate to P/E?', 'It is 1 ÷ P/E', ['It equals P/E', 'It is P/E × 100', 'It is unrelated'], 'Earnings yield is the P/E turned upside down.'),
    c('A', 'EPS is $3 and the share price is $60. What is the earnings yield?', 'pctOf', [3, 60], 'pct1', [20, 3, 0.5], ok => `Divide EPS by price: 3 ÷ 60 = ${ok}, the earnings yield.`),
    c('A', 'A share has a P/E of 12.5. What is its earnings yield?', 'pctOf', [1, 12.5], 'pct1', [12.5, 1.3, 80], ok => `Divide 1 by the P/E: 1 ÷ 12.5 = ${ok}, the earnings yield.`),
    q('A', 'scenario', 'A share yields 3% in earnings; a safe bond pays 5%. What must the share do?', 'Grow profit meaningfully', ['Nothing at all, it is already ahead', 'Cut its dividend', 'Issue more shares'], 'Without growth, the riskier share earns less than the safe bond.'),
    q('A', 'scenario', 'A firm’s earnings yield is 15%. What might that signal?', 'Value or trouble', ['Guaranteed gains', 'No risk', 'A share split'], 'A very cheap price can mean a bargain or expected problems.'),
    q('N', 'reasoning', 'Why isn’t earnings yield the same as bond interest?', 'Earnings change and aren’t paid out', ['Bonds have no interest', 'Earnings are fixed', 'They are identical'], 'Profits vary and are often kept, unlike fixed bond coupons.'),
    q('N', 'reasoning', 'Why does a percent help comparisons?', 'It matches how rates are quoted', ['Percent figures are always exact', 'It removes risk', 'It sets prices'], 'Savings and bond returns are quoted as yearly percents too.')
  ]
},
{
  title: 'Comparing P/Es Across Peers', level: 'Applied', minutes: 7,
  objectives: ['Compare a firm’s P/E with its peers.', 'Explain premiums and discounts.', 'Ask why a P/E differs.'],
  intro: 'A P/E becomes more meaningful when you compare it with similar companies. A firm trading well above or below its peers is telling you something, and your job is to find out what.',
  sections: [
    {h: 'Premiums and discounts', blocks: [
      {p: 'If a firm’s P/E is above the peer average, it trades at a **premium**; below the average, at a **discount**. The size of the gap is often shown as a percent of the peer average.'},
      {table: {head: ['Fictional grocers', 'P/E', 'EPS growth', 'Return on equity'], rows: [['Fenwick Foods', '20', '8%', '18%'], ['Peer A', '14', '4%', '12%'], ['Peer B', '16', '5%', '14%'], ['Peer average', '15', '4.5%', '13%']]}}
    ]},
    {h: 'Is the premium deserved?', blocks: [
      {p: 'Fenwick trades at a premium of about 33% to its peers. Its faster growth and better returns may justify some of that. The question is whether the premium is too large, about right, or not large enough.'},
      {p: 'A premium can be deserved when a firm grows faster, earns higher returns, has steadier profits or carries less debt. A discount can be deserved when it has weaker results or extra risks. Trouble comes when investors pay a premium for a story that the numbers don’t support. Make sure the peers are truly comparable, and use the same kind of P/E (trailing or forward) for all of them.'},
      chk('Fenwick’s P/E is 20 and the peer average is 15. What premium is that?', '33.3%', ['5%', '25%', '133%'], ['5 is the gap in P/E points, not a percent.', '25% divides the gap by Fenwick’s P/E.', '133% is the ratio, not the premium.'], 'Premium = (20 − 15) ÷ 15 = 33.3% above the peer average.')
    ]}
  ],
  terms: [['Premium', 'Trading at a higher multiple than peers.'], ['Discount', 'Trading at a lower multiple than peers.'], ['Peer average P/E', 'The typical P/E of comparable firms.']],
  recap: ['Compare P/E with similar firms.', 'Premiums need better growth, returns or safety.', 'Use the same kind of P/E for all peers.'],
  sources: [SRC.finraStatements, SRC.read10k],
  quiz: [
    q('F', 'concept', 'What does trading at a premium mean?', 'P/E above peers', ['P/E below peers', 'No earnings', 'A dividend cut'], 'A premium means investors pay more per dollar of profit than for peers.'),
    q('F', 'concept', 'Which can justify a premium P/E?', 'Faster growth', ['More debt', 'Falling sales', 'Weaker returns'], 'Investors pay more for firms expected to grow faster.'),
    c('A', 'Peer P/Es are 14, 16 and 15. What is the average?', 'weighted', [[[1, 14], [1, 16], [1, 15]]], 'num1', [45, 16, 14], ok => `Add and divide by three: (14 + 16 + 15) ÷ 3 = ${ok}.`),
    c('A', 'A firm’s P/E is 12 and the peer average is 16. What discount is that?', 'pctChange', [16, 12], 'pct1', [-33.3, 4, 25], ok => `Change ÷ peer average: (12 − 16) ÷ 16 = ${ok}.`),
    q('A', 'scenario', 'A firm trades at a big premium but grows no faster than peers. What is fair?', 'The premium looks hard to justify', ['It is a bargain', 'It must rise', 'Peers are irrelevant'], 'Without better results, a high premium may not hold.'),
    q('A', 'scenario', 'A firm trades at a discount because of a lawsuit. What should you do?', 'Weigh the lawsuit’s risk', ['Ignore it, lawsuits never matter', 'Buy at once', 'Assume it’s fake'], 'A discount may be deserved if the risk is serious.'),
    q('N', 'reasoning', 'Why use the same kind of P/E for all peers?', 'Mixing versions misleads', ['All P/E versions are always equal', 'It sets prices', 'It raises growth'], 'Trailing and forward P/Es use different earnings.'),
    q('N', 'reasoning', 'Why is a premium based only on a story risky?', 'Numbers may not support it', ['Stories never matter for prices', 'It lowers taxes', 'It removes debt'], 'If results don’t follow, the premium can disappear quickly.')
  ]
},
{
  title: 'P/E and Growth: the PEG Ratio', level: 'Applied', minutes: 7,
  objectives: ['Calculate the PEG ratio.', 'Use it to compare firms that grow at different speeds.', 'Know its limits.'],
  intro: 'A high P/E can be reasonable for a fast grower. The PEG ratio tries to account for that by dividing the P/E by the expected growth rate, so firms that grow at different speeds can be compared more fairly.',
  sections: [
    {h: 'Adding growth to P/E', blocks: [
      {p: 'The **PEG ratio** is the P/E divided by the expected yearly EPS growth rate, written as a whole number (12% growth is 12). A PEG around 1 is often described as a rough sign of a fair price for growth; well above 1 means you pay more for each point of growth.'},
      {table: {head: ['Fictional firm', 'P/E', 'Expected growth', 'PEG'], rows: [['Tamsin Software', '48', '24%', '2.0'], ['Corvo Parts', '18', '12%', '1.5'], ['Brook Outdoor', '15', '15%', '1.0']]}}
    ]},
    {h: 'Using PEG carefully', blocks: [
      {p: 'By P/E alone, Tamsin looks three times as expensive as Brook. By PEG, it is twice as expensive for each point of growth: closer, but still pricier.'},
      {p: 'PEG has limits. It depends on a growth forecast, which may be wrong. It treats growth for one or two years the same as growth for ten. It ignores risk and debt, and it breaks down for firms with very low or negative growth. Use PEG as a quick screen to spot growth firms worth a closer look, not as a final answer. A rule like “PEG of 1 is fair” is a rough guide, not a law.'},
      chk('Corvo has a P/E of 18 and expected growth of 12%. What is its PEG?', '1.5', ['216', '0.7', '30'], ['216 multiplies P/E by growth.', '0.7 divides growth by P/E.', '30 adds P/E and growth.'], 'PEG = P/E ÷ growth = 18 ÷ 12 = 1.5, above the rough fair mark of 1.')
    ]}
  ],
  terms: [['PEG ratio', 'P/E divided by the expected EPS growth rate.'], ['Growth forecast', 'An estimate of how fast EPS will grow.'], ['Screen', 'A quick filter to find ideas worth studying.']],
  recap: ['PEG = P/E ÷ expected growth.', 'It helps compare fast and slow growers.', 'It relies on forecasts and ignores risk.'],
  sources: [SRC.finStatements, SRC.stocks],
  quiz: [
    q('F', 'concept', 'What does PEG divide P/E by?', 'Expected EPS growth', ['The dividend paid each year', 'Total debt', 'The share count'], 'PEG adjusts the P/E for how fast earnings are expected to grow.'),
    q('F', 'concept', 'What does a PEG well above 1 suggest?', 'Paying more per point of growth', ['A sure bargain', 'No growth at all', 'No debt'], 'A high PEG means the price is rich relative to growth.'),
    c('A', 'A share has a P/E of 30 and expected growth of 20%. What is its PEG?', 'ratio', [30, 20], 'num1', [600, 0.7, 50], ok => `Divide the P/E by growth: 30 ÷ 20 = ${ok}, the PEG ratio.`),
    c('A', 'A share has a P/E of 14 and expected growth of 7%. What is its PEG?', 'ratio', [14, 7], 'num1', [98, 0.5, 21], ok => `Divide the P/E by growth: 14 ÷ 7 = ${ok}, the PEG ratio.`),
    q('A', 'scenario', 'A firm’s PEG looks low only because growth is forecast at 40% a year. What’s the risk?', 'The forecast may be too high', ['No risk, forecasts are reliable', 'Growth is certain', 'P/E is fixed'], 'PEG is only as good as the growth forecast behind it.'),
    q('A', 'scenario', 'A firm expects 1% growth and has a P/E of 10. Is PEG useful here?', 'Not very', ['Yes, very', 'It shows a bargain', 'It shows no risk'], 'With tiny growth, PEG becomes huge and loses meaning.'),
    q('N', 'reasoning', 'Why can PEG mislead about risk?', 'It ignores debt and risk', ['It already counts every risk', 'It sets prices', 'It uses dividends'], 'Two firms with the same PEG may carry very different risks.'),
    q('N', 'reasoning', 'Why use PEG as a screen, not a verdict?', 'It leaves out key factors', ['It is always exactly right', 'It is illegal', 'It replaces research'], 'Duration of growth, risk and debt still need checking.')
  ]
},
{
  title: 'Why P/E Ratios Differ', level: 'Applied', minutes: 7,
  objectives: ['List the main drivers of a P/E.', 'Explain how growth, risk and quality move P/E.', 'Use the drivers to judge a P/E.'],
  intro: 'Why does one company trade at 10 times earnings and another at 40? The answer comes down to a few drivers. Understanding them helps you decide whether a P/E makes sense.',
  sections: [
    {h: 'Three main drivers', blocks: [
      {p: 'P/Es are driven mainly by **growth** (faster expected growth supports a higher P/E), **risk** (more uncertainty or debt pushes P/E down), and **quality** (steady, cash-backed profits from a strong business support a higher P/E). Interest rates also matter, which a later lesson covers.'},
      {table: {head: ['Fictional firm', 'Growth', 'Risk', 'Quality', 'P/E'], rows: [['Halden Utility', 'Low', 'Low', 'Steady', '17'], ['Tamsin Software', 'High', 'Medium', 'Strong', '48'], ['Corlan Rail', 'Low', 'High debt', 'Uneven', '9']]}}
    ]},
    {h: 'Reading a P/E through the drivers', blocks: [
      {p: 'Halden’s modest growth would suggest a low P/E, but its very steady profits support a middle one. Tamsin’s fast growth and strong position support a high P/E. Corlan’s heavy debt and uneven profits pull its P/E down.'},
      {p: 'When you see a P/E, ask: does the growth, risk and quality picture explain it? If a firm has slow growth, high debt and a high P/E, something looks off: either the market expects a change you haven’t spotted, or the price is too hopeful. If a high-quality grower has a low P/E, look for the risk the market is worried about. Either way, the P/E is a question, not an answer.'},
      chk('A firm has slow growth, high debt and a P/E of 40. What is the fair reaction?', 'Ask why the P/E is so high', ['It must be a bargain', 'Debt doesn’t matter', 'Growth doesn’t matter'], ['Slow growth and high debt don’t support a bargain view.', 'High debt usually lowers a fair P/E.', 'Slow growth usually lowers a fair P/E too.'], 'The drivers don’t explain a high P/E, so look for what the market expects or whether it is too hopeful.')
    ]}
  ],
  terms: [['P/E driver', 'A factor that pushes a P/E up or down.'], ['Quality', 'How steady and cash-backed profits are.'], ['Risk', 'The chance results differ from expectations.']],
  recap: ['Growth, risk and quality drive P/E.', 'Steady quality can lift P/E even with low growth.', 'A P/E that the drivers don’t explain needs a closer look.'],
  sources: [SRC.finStatements, SRC.finraStatements],
  quiz: [
    q('F', 'concept', 'How does higher risk usually affect P/E?', 'Pushes it down', ['Pushes it up', 'No effect at all on it', 'Doubles it'], 'Investors pay less for profits that are less certain.'),
    q('F', 'concept', 'How do steady, cash-backed profits affect P/E?', 'Support a higher P/E', ['They force a lower P/E', 'They have no effect at all', 'They remove the P/E'], 'Reliable profits are worth more per dollar.'),
    c('A', 'A share is $85 and EPS is $5. What is the P/E?', 'pe', [85, 5], 'num1', [425, 90, 0.06], ok => `Divide price by EPS: $85 ÷ $5 = ${ok}, the P/E ratio.`),
    c('A', 'A firm’s P/E rose from 12 to 18 with no change in EPS. By what percent did the price rise?', 'pctChange', [12, 18], 'pct1', [6, 33.3, 150], ok => `With EPS fixed, price moves with P/E: (18 − 12) ÷ 12 = ${ok}.`),
    q('A', 'scenario', 'A utility grows slowly but has a middling P/E. What may support it?', 'Very steady profits', ['Huge debt on its books', 'Wild swings', 'No customers'], 'Reliability can justify a higher P/E than growth alone suggests.'),
    q('A', 'scenario', 'A strong, fast-growing firm has a low P/E. What should you look for?', 'A risk the market fears', ['Nothing at all, just buy', 'A guaranteed gain', 'Only a data error'], 'A surprisingly low P/E often reflects a worry worth finding.'),
    q('N', 'reasoning', 'Why treat a P/E as a question, not an answer?', 'It needs explaining', ['A P/E is always wrong', 'It sets the price', 'A P/E ignores the price'], 'You need to see whether growth, risk and quality justify it.'),
    q('N', 'reasoning', 'Why does debt tend to lower a fair P/E?', 'It adds risk to profits', ['It raises sales for the firm', 'It lowers taxes', 'It removes risk'], 'Heavy debt makes earnings more fragile in bad times.')
  ]
},
{
  title: 'When P/E Misleads', level: 'Applied', minutes: 7,
  objectives: ['Spot situations where P/E fails.', 'Adjust P/E for one-offs and cycles.', 'Know when to use other measures.'],
  intro: 'P/E is simple and useful, but in some situations it gives a misleading or meaningless answer. Knowing those situations stops you from mistaking a quirk in the numbers for a bargain or a bubble.',
  sections: [
    {h: 'Common traps', blocks: [
      {p: 'P/E misleads when: earnings are negative (a firm with losses has no meaningful P/E); earnings are tiny (P/E becomes huge); earnings include a one-off gain or loss; or earnings are at a cyclical peak or bottom.'},
      {table: {head: ['Fictional case', 'Problem', 'Better approach'], rows: [['Lumora Bio: losses', 'No meaningful P/E', 'Use sales-based measures'], ['Selby Group: land sale', 'EPS inflated', 'Use core EPS'], ['Ironvale Steel: peak year', 'P/E looks low', 'Use average EPS over a cycle']]}}
    ]},
    {h: 'Fixing the P/E', blocks: [
      {p: 'For one-offs, recalculate P/E using core EPS. If Selby’s price is $42, its P/E on reported EPS of $2.10 is 20, but on core EPS of $1.65 it is about 25.5. For cyclical firms, divide the price by average EPS across a cycle.'},
      {p: 'For companies with losses or very small profits, P/E is not the right tool. The next unit covers measures based on sales and cash flow that work better in those cases. Accounting choices also affect EPS, so two firms with the same P/E may not be equally cheap. Always check what the “E” in a P/E really contains.'},
      chk('Selby trades at $42 with core EPS of $1.65. What is its P/E on core EPS?', '25.5', ['20', '69.3', '43.7'], ['20 uses reported EPS with the one-off gain.', '69.3 multiplies price by EPS.', '43.7 adds price and EPS.'], 'Divide price by core EPS: $42 ÷ $1.65 ≈ 25.5, higher than it first looked.')
    ]}
  ],
  terms: [['Negative earnings', 'A loss, which makes P/E meaningless.'], ['Core EPS', 'EPS without one-off items.'], ['Cyclically adjusted P/E', 'Price divided by average EPS over a cycle.']],
  recap: ['P/E fails with losses, tiny profits, one-offs and cycle peaks.', 'Use core or average EPS to fix it.', 'Use other measures when P/E doesn’t fit.'],
  sources: [SRC.finStatements, SRC.read10k],
  quiz: [
    q('F', 'concept', 'Why does a firm with losses lack a useful P/E?', 'Its earnings are negative', ['Its price is zero', 'It has no shares', 'It pays no tax'], 'Dividing by a loss gives a meaningless number.'),
    q('F', 'concept', 'What fixes a P/E distorted by a one-off gain?', 'Using core EPS', ['Ignoring EPS', 'Doubling the price', 'Adding the gain twice'], 'Core EPS leaves out items that won’t repeat.'),
    c('A', 'Price is $40; average EPS over a cycle is $2.50. What is the cyclically adjusted P/E?', 'pe', [40, 2.5], 'num1', [100, 42.5, 8], ok => `Divide price by average EPS: $40 ÷ $2.50 = ${ok}.`),
    c('A', 'Price is $40 and peak-year EPS is $5. What is the P/E on peak earnings?', 'pe', [40, 5], 'num1', [200, 45, 0.1], ok => `Divide price by peak EPS: $40 ÷ $5 = ${ok}, which flatters the share.`),
    q('A', 'scenario', 'A firm earned just $0.10 a share, giving a P/E of 300. What is fair?', 'P/E isn’t meaningful here', ['It is wildly overpriced', 'It is a bargain', 'It has no shares'], 'Tiny earnings make P/E huge and uninformative.'),
    q('A', 'scenario', 'A steel maker looks cheap at a P/E of 5 in a boom year. What should you do?', 'Use average EPS instead', ['Buy at once while it is cheap', 'Ignore the cycle', 'Use next week’s EPS'], 'Peak earnings make the P/E look lower than it really is.'),
    q('N', 'reasoning', 'Why check what the “E” contains?', 'One-offs can distort it', ['The E is always clean and core', 'It sets the price', 'It is the share count'], 'Unusual items or accounting choices can inflate or shrink EPS.'),
    q('N', 'reasoning', 'Why might two firms with equal P/Es differ in value?', 'Earnings quality differs', ['A P/E is always exact', 'Prices are fixed by law', 'Equal P/Es mean equal debt'], 'The same P/E can hide very different earnings quality.')
  ]
},
{
  title: 'A Company’s Own P/E History', level: 'Analytical', minutes: 7,
  objectives: ['Compare a P/E with its own history.', 'Explain when the past range still applies.', 'Avoid the trap of a changed business.'],
  intro: 'Besides peers, you can compare a company with its own past. If a firm usually trades between 15 and 25 times earnings and is now at 12, that is worth noticing, as long as the business hasn’t changed.',
  sections: [
    {h: 'The historical range', blocks: [
      {p: 'Look at the P/E over the past 5 to 10 years: the average, the high and the low. A P/E well below the usual range may signal an opportunity; well above may signal high expectations.'},
      {table: {head: ['Fictional firm: Arden Foods', 'P/E'], rows: [['10-year high', '24'], ['10-year average', '18'], ['10-year low', '12'], ['Today', '14']]}}
    ]},
    {h: 'Has the business changed?', blocks: [
      {p: 'Arden trades below its 10-year average. Before calling that a bargain, ask whether the business is still the same. Has growth slowed for good? Has a new rival arrived? Has debt risen? If so, a lower P/E may be the new normal.'},
      {p: 'The past range is most useful for stable businesses whose growth, risk and quality haven’t changed much. It is much less useful for firms that have transformed, such as a company that has moved from fast growth to slow growth. Combine the history check with a peer comparison and with your own view of the drivers. If all three point the same way, you can be more confident.'},
      chk('Arden’s P/E is 14 and its 10-year average is 18. How far below average is it?', '22.2%', ['4%', '28.6%', '77.8%'], ['4 is the gap in points, not a percent.', '28.6% divides the gap by today’s P/E.', '77.8% is today’s P/E as a share of the average.'], 'Change ÷ average: (14 − 18) ÷ 18 = −22.2%, so 22.2% below.')
    ]}
  ],
  terms: [['Historical range', 'A firm’s past high, average and low P/E.'], ['Mean reversion', 'The tendency for a measure to drift back toward its average.'], ['New normal', 'A lasting change that resets the usual level.']],
  recap: ['Compare today’s P/E with the firm’s past range.', 'A changed business may have a new normal.', 'Combine history, peers and drivers.'],
  sources: [SRC.finStatements, SRC.stocks],
  quiz: [
    q('F', 'concept', 'What does a historical P/E range show?', 'Past high, average and low', ['Next year’s expected EPS', 'Total debt', 'The CEO’s pay'], 'It shows where the P/E has usually traded.'),
    q('F', 'concept', 'What is mean reversion?', 'Drifting back to average', ['Prices always rising over time', 'Always falling', 'A tax rule'], 'Some measures tend to move back toward their long-run average.'),
    c('A', 'Past P/Es were 15, 18, 21 and 18. What is the average?', 'weighted', [[[1, 15], [1, 18], [1, 21], [1, 18]]], 'num1', [72, 21, 15], ok => `Add and divide by four: (15 + 18 + 21 + 18) ÷ 4 = ${ok}.`),
    c('A', 'A firm’s P/E is 30 and its 10-year average is 20. How far above average is it?', 'pctChange', [20, 30], 'pct1', [10, 33.3, 150], ok => `Change ÷ average: (30 − 20) ÷ 20 = ${ok}.`),
    q('A', 'scenario', 'A firm trades far below its past P/E after a new rival took share. What is fair?', 'A lower P/E may be the new normal', ['It must bounce back', 'It is a sure bargain', 'History always repeats'], 'If the business has changed, its old range may no longer apply.'),
    q('A', 'scenario', 'A stable firm is below its usual P/E with no change in its business. What might it be?', 'A possible opportunity', ['A sure loss for every buyer', 'Fraud', 'A share split'], 'For an unchanged business, a low P/E versus history may signal value.'),
    q('N', 'reasoning', 'Why is P/E history less useful for transformed firms?', 'The drivers have changed', ['History is always wrong about P/E', 'It sets prices', 'It lowers taxes'], 'New growth, risk or quality levels reset the fair P/E.'),
    q('N', 'reasoning', 'Why combine history, peers and drivers?', 'Agreement builds confidence', ['One measure is always enough', 'They never agree', 'It removes risk'], 'When all three agree, the conclusion is more reliable.')
  ]
},
{
  title: 'Interest Rates and P/E', level: 'Analytical', minutes: 7,
  objectives: ['Explain why interest rates affect P/Es.', 'Compare earnings yield with bond yields.', 'Avoid treating market P/E levels as rules.'],
  intro: 'The same company can deserve a different P/E when interest rates change. This lesson explains why, and why comparing earnings yields with bond yields can help, but only as a rough guide.',
  sections: [
    {h: 'Why rates matter', blocks: [
      {p: 'When safe investments such as government bonds pay more interest, investors need a better return from shares to take the extra risk. To get that, they pay less for each dollar of profit, so P/Es tend to fall. When interest rates fall, the reverse tends to happen and P/Es often rise.'},
      {p: 'Rates also matter because future profits are worth less today when rates are high. This hits fast-growing firms hardest, since more of their value comes from profits far in the future. The unit on discounted cash flow explains this in more detail.'}
    ]},
    {h: 'A rough comparison', blocks: [
      {table: {head: ['Fictional setting', 'Safe bond yield', 'Share earnings yield', 'P/E'], rows: [['Low rates', '2%', '5%', '20'], ['Higher rates', '5%', '6.7%', '15']]}},
      {p: 'In this simple example, as bond yields rise, investors demand a higher earnings yield, which means a lower P/E. Real markets are messier: growth expectations, inflation and moods all play a part, and the link can be weak for long stretches. Treat any “normal” market P/E as a loose reference, not a rule. The key lesson is that a P/E that looked fair when rates were low may look high when rates rise.'},
      chk('Investors move from wanting a 5% earnings yield to 6.7%. What happens to a fair P/E?', 'It falls from 20 to about 15', ['It rises to 30', 'It stays at 20', 'It drops to 5'], ['A higher required yield means a lower P/E.', 'A higher required yield must change the P/E.', '5 would mean a 20% yield.'], 'P/E = 1 ÷ earnings yield: 1 ÷ 0.05 = 20, and 1 ÷ 0.067 ≈ 15.')
    ]}
  ],
  terms: [['Interest rate', 'The cost of borrowing or the return on saving.'], ['Required return', 'The return investors want before they will invest.'], ['Long-duration firm', 'A firm whose value depends on far-future profits.']],
  recap: ['Higher rates tend to lower P/Es.', 'Fast growers are most sensitive to rates.', 'Market P/E levels are references, not rules.'],
  sources: [SRC.stocks, SRC.finStatements],
  quiz: [
    q('F', 'concept', 'How do higher interest rates tend to affect P/Es?', 'They push P/Es down', ['They push P/Es up', 'No effect ever on them', 'They double EPS'], 'Investors want higher returns from shares when bonds pay more.'),
    q('F', 'concept', 'Which firms are most sensitive to rates?', 'Fast growers', ['Firms with no growth', 'Firms with no shares', 'Firms with no sales'], 'More of their value comes from profits far in the future.'),
    c('A', 'Investors want an 8% earnings yield. What P/E does that imply?', 'ratio', [100, 8], 'num1', [8, 0.1, 92], ok => `P/E = 100 ÷ yield: 100 ÷ 8 = ${ok}, the implied P/E.`),
    c('A', 'Investors want a 4% earnings yield. What P/E does that imply?', 'ratio', [100, 4], 'num1', [4, 0.04, 96], ok => `P/E = 100 ÷ yield: 100 ÷ 4 = ${ok}, the implied P/E.`),
    q('A', 'scenario', 'Rates rise sharply; a fast-growing firm’s P/E falls more than a utility’s. Why?', 'Its value lies further ahead', ['It has no profit', 'Utilities have no debt', 'Utilities have more shares'], 'Distant profits lose more value when rates rise.'),
    q('A', 'scenario', 'Someone says “a market P/E above 20 is always too high.” What is fair?', 'Levels depend on conditions', ['It’s a strict law', 'P/Es never change', 'Rates don’t matter'], 'Rates, growth and inflation all change what is reasonable.'),
    q('N', 'reasoning', 'Why might a P/E that looked fair become high?', 'Interest rates rose', ['EPS doubled in a year', 'Shares split in two', 'Taxes fell for the firm'], 'Higher rates raise the return investors require from shares.'),
    q('N', 'reasoning', 'Why is the rate–P/E link only a rough guide?', 'Many factors also matter', ['It always holds exactly', 'Rates never change at all', 'P/E is fixed'], 'Growth expectations, inflation and moods also move P/Es.')
  ]
},
{
  title: 'A P/E Checklist', level: 'Analytical', minutes: 7,
  objectives: ['Apply a step-by-step P/E checklist.', 'Use it on a fictional company.', 'Write a balanced view on a P/E.'],
  intro: 'Bring the unit together. A short checklist helps you read any P/E with care, so you don’t mistake a quirk in the numbers for a bargain, or overpay for an exciting story.',
  sections: [
    {h: 'Six steps', blocks: [
      {p: 'Check: 1) Which EPS? Trailing or forward, reported or core. 2) Are earnings meaningful? No losses, one-offs or cycle peaks. 3) Peer comparison. 4) Own history. 5) PEG and the growth outlook. 6) Risks and interest rates.'},
      {table: {head: ['Step (fictional: Brook Outdoor, price $45)', 'Finding'], rows: [['EPS used', 'Trailing core EPS $3.00, P/E 15'], ['Meaningful?', 'Yes: steady, no big one-offs'], ['Peers', 'Peer average 17'], ['History', '10-year average 16'], ['PEG', 'Growth 12%, PEG 1.25'], ['Risks', 'Fashion shifts; a new online rival']]}}
    ]},
    {h: 'From checklist to view', blocks: [
      {p: 'Brook trades slightly below peers and its own history, with reasonable growth and clean earnings. A balanced view: “At 15 times core earnings, Brook looks modestly priced against peers (17) and its history (16). The main risk is the online rival; the P/E doesn’t seem to assume heroic growth.”'},
      {p: 'Notice what the checklist does not do: it doesn’t give a precise value. It helps you decide whether the P/E looks reasonable, cheap or demanding, and why. For a fuller estimate, combine it with other ratios and with cash-flow methods covered in the coming units. In TradeQuest, you can practice by writing a short P/E view before placing a simulated trade.'},
      chk('Brook has a P/E of 15 and expected growth of 12%. What is its PEG?', '1.25', ['180', '0.8', '27'], ['180 multiplies P/E by growth.', '0.8 divides growth by P/E.', '27 adds P/E and growth.'], 'PEG = P/E ÷ growth: 15 ÷ 12 = 1.25, a little above the rough mark of 1.')
    ]}
  ],
  terms: [['P/E checklist', 'Steps for reading a P/E with care.'], ['Demanding valuation', 'A price that assumes strong future results.'], ['Modestly priced', 'A price that assumes little beyond the present.']],
  recap: ['Check the EPS, its quality, peers, history, growth and risks.', 'A checklist gives a view, not a precise value.', 'Combine P/E with other methods.'],
  sources: [SRC.finStatements, SRC.finraStatements, SRC.read10k],
  quiz: [
    q('F', 'concept', 'What is the first step in the P/E checklist?', 'Know which EPS is used', ['Buy the shares straight away', 'Check the logo', 'Ask a friend'], 'Trailing, forward, reported or core EPS give different P/Es.'),
    q('F', 'concept', 'Does the checklist give a precise value?', 'No, it gives a view', ['Yes, it always gives an exact value', 'Only for banks', 'Only in a boom'], 'It helps judge whether a P/E looks cheap, fair or demanding.'),
    c('A', 'Brook’s price is $45 and core EPS is $3.00. What is the P/E?', 'pe', [45, 3], 'num1', [135, 48, 0.07], ok => `Divide price by core EPS: $45 ÷ $3.00 = ${ok}.`),
    c('A', 'A firm’s P/E is 15 and the peer average 17. How far below peers is it?', 'pctChange', [17, 15], 'pct1', [-2, 13.3, -13.3], ok => `Change ÷ peer average: (15 − 17) ÷ 17 = ${ok}.`),
    q('A', 'scenario', 'A firm looks cheap at a P/E of 8, but EPS includes a big one-off gain. What next?', 'Recalculate on core EPS', ['Buy at once while it’s cheap', 'Ignore the gain', 'Double the P/E'], 'Removing the one-off shows the real P/E.'),
    q('A', 'scenario', 'A P/E is above peers and history, and growth is average. How would you describe it?', 'Demanding', ['Cheap', 'Meaningless', 'Guaranteed'], 'Paying above peers and history without extra growth is demanding.'),
    q('N', 'reasoning', 'Why check several angles on a P/E?', 'Each can mislead alone', ['One angle is always enough', 'They never agree', 'It sets prices'], 'Peers, history and growth together give a fuller picture.'),
    q('N', 'reasoning', 'Why write a P/E view before a trade?', 'It keeps decisions reasoned', ['It is required by market rules', 'It sets the price', 'It removes risk'], 'Writing your reasons helps you avoid impulsive choices.')
  ]
}
];

const exam = [
  xc(1, 'A', 'A share costs $54 and EPS is $3. What is the P/E?', 'pe', [54, 3], 'num1', [162, 57, 0.06], ok => `Divide price by EPS: $54 ÷ $3 = ${ok}, the P/E ratio.`),
  x(1, 'N', 'reasoning', 'Why isn’t a low P/E always a bargain?', 'It may reflect risk', ['Low P/Es never fall', 'P/E is always right', 'It means no debt'], 'Investors may pay less because they expect trouble.'),
  x(2, 'F', 'concept', 'What does forward P/E use?', 'Expected EPS', ['Past EPS', 'Dividends paid', 'Total sales for the year'], 'Forward P/E divides price by forecast earnings.'),
  x(2, 'A', 'scenario', 'Trailing P/E is 30, forward P/E is 20. What does that suggest?', 'Earnings are expected to grow', ['Earnings will fall', 'Shares will split', 'Nothing at all'], 'A lower forward P/E means higher expected EPS.'),
  xc(3, 'A', 'EPS is $2 and the price is $50. What is the earnings yield?', 'pctOf', [2, 50], 'pct1', [25, 2, 0.4], ok => `Divide EPS by price: 2 ÷ 50 = ${ok}, the earnings yield.`),
  x(3, 'N', 'reasoning', 'Why compare earnings yield with bond yields?', 'Both are yearly percents', ['They are identical', 'Bonds have no risk at all', 'It sets prices'], 'Both are expressed as a yearly percent, allowing rough comparison.'),
  xc(4, 'A', 'A firm’s P/E is 24 and the peer average is 20. What premium is that?', 'pctChange', [20, 24], 'pct1', [4, 16.7, 120], ok => `Change ÷ peer average: (24 − 20) ÷ 20 = ${ok}.`),
  x(4, 'F', 'concept', 'What is a P/E discount?', 'Trading below peers', ['Trading above peers', 'A coupon', 'A tax break'], 'A discount means a lower P/E than comparable firms.'),
  xc(5, 'A', 'A share has a P/E of 36 and expected growth of 18%. What is its PEG?', 'ratio', [36, 18], 'num1', [648, 0.5, 54], ok => `Divide the P/E by growth: 36 ÷ 18 = ${ok}, the PEG ratio.`),
  x(5, 'N', 'reasoning', 'What is a key weakness of the PEG ratio?', 'It relies on forecasts', ['It ignores the P/E entirely', 'It uses past prices', 'It counts all risk'], 'If the growth forecast is wrong, the PEG is too.'),
  x(6, 'F', 'concept', 'Which factor usually lifts a P/E?', 'Faster expected growth', ['Higher debt on the books', 'More risk', 'Uneven profits'], 'Investors pay more for profits expected to grow quickly.'),
  x(6, 'A', 'scenario', 'A slow-growing, debt-heavy firm has a high P/E. What should you do?', 'Find out why', ['Buy at once', 'Ignore debt', 'Assume it’s cheap'], 'When drivers don’t explain a P/E, dig deeper.'),
  x(7, 'F', 'concept', 'When does P/E become meaningless?', 'When earnings are negative', ['When sales rise', 'When debt falls', 'When shares split'], 'You can’t divide price by a loss meaningfully.'),
  xc(7, 'A', 'Price is $60 and average EPS over a cycle is $4. What is the cyclically adjusted P/E?', 'pe', [60, 4], 'num1', [240, 64, 0.07], ok => `Divide price by average EPS: $60 ÷ $4 = ${ok}.`),
  x(8, 'A', 'scenario', 'A stable firm’s P/E sits well below its 10-year range. What might it be?', 'A possible opportunity', ['A sure loss for buyers', 'Proof of fraud', 'Meaningless data'], 'For an unchanged business, a low P/E versus history can signal value.'),
  x(8, 'N', 'reasoning', 'Why can a firm’s past P/E range stop applying?', 'The business has changed', ['History never matters at all', 'P/E is fixed', 'Past P/Es are always wrong'], 'New growth, risk or quality levels reset the fair P/E.'),
  x(9, 'F', 'concept', 'What tends to happen to P/Es when rates rise?', 'They tend to fall', ['They tend to rise', 'They never change', 'They double'], 'Higher bond yields raise the return investors want from shares.'),
  xc(9, 'A', 'Investors want a 5% earnings yield. What P/E does that imply?', 'ratio', [100, 5], 'num1', [5, 0.05, 95], ok => `P/E = 100 ÷ yield: 100 ÷ 5 = ${ok}, the implied P/E.`),
  x(10, 'A', 'scenario', 'A P/E is below peers and history, with clean earnings. How might you describe it?', 'Modestly priced', ['Demanding', 'Meaningless', 'Guaranteed to rise'], 'Below peers and history, with clean EPS, suggests a modest price.'),
  x(10, 'N', 'reasoning', 'Why combine the P/E checklist with other methods?', 'P/E alone gives a partial view', ['P/E is always exact', 'Other methods are illegal', 'It sets prices'], 'Sales, cash-flow and value methods add what P/E misses.')
];

module.exports = {unit: 32, tier: 'compact', status: 'complete', title: 'Price-to-Earnings Ratios', lessons, exam, sources: SRC};
