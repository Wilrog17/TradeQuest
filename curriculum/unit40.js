/* Unit 40: Building a Complete Investment Thesis (compact tier, plain-language standard).
   Pulls together Units 30-39: financial health, valuation (P/E, other multiples, DCF), moats and industry analysis.
   Facts checked 2026-12-11 against sources already verified for earlier units:
   - The 10-K covers the business, risk factors and management's discussion (Investor.gov, How to Read a 10-K).
   - The financial statements and how to read them (SEC, Beginners' Guide; FINRA, Using Financial Statements).
   - Stocks can lose value and returns are not guaranteed (Investor.gov, Stocks FAQs).
   "Thesis", "catalyst", "margin of safety" and "pre-mortem" are standard analytical ideas described in general terms.
   All companies and numbers are fictional. Nothing here is advice to buy or sell any real security. */
const {pick} = require('./sources');
const {q, x, c, xc, chk} = require('./compact');
const SRC = pick('read10k', 'finStatements', 'finraStatements', 'stocks');

const lessons = [
{
  title: 'What an Investment Thesis Is', level: 'Foundational', minutes: 6,
  objectives: ['Define an investment thesis.', 'Explain why writing one helps.', 'Name the parts of a complete thesis.'],
  intro: 'Buying a share because it “feels right” makes it hard to know when you were wrong. An investment thesis puts your reasons in writing, so you can test them against what actually happens.',
  sections: [
    {h: 'Reasons in writing', blocks: [
      {p: 'An **investment thesis** is a short, written argument for why an investment may do well, what you think it is worth, and what could prove you wrong. It turns a hunch into a set of claims that can be checked.'},
      {p: 'A complete thesis covers six parts: the business and its industry, its competitive position, its financial health, what will drive growth, what it is worth compared with the price, and the main risks. This unit takes each part in turn, using the tools from earlier units.'},
      {table: {head: ['Part', 'Question it answers', 'Tools from earlier units'], rows: [['Business and industry', 'What does it do, and where?', 'Industry summary'], ['Competitive position', 'Why will it keep winning?', 'Moats, ROIC'], ['Financial health', 'Can it survive bad years?', 'Debt, cash flow'], ['Growth', 'What will make it bigger?', 'Market share'], ['Value', 'Is the price sensible?', 'P/E, DCF'], ['Risks', 'What could go wrong?', 'Risk factors']]}}
    ]},
    {h: 'Why bother', blocks: [
      {p: 'Writing forces clear thinking. Vague ideas like “great company” must become specific claims, such as “margins will stay above 15% because of its brand.” Specific claims can be checked each quarter.'},
      {p: 'A written thesis also guards against changing your story to fit the price. If the reasons you bought no longer hold, the thesis tells you so, whether the share price has risen or fallen.'},
      chk('Which is the most useful thesis statement?', 'Margins stay above 15% because of its brand', ['It is a great company', 'The share price looks low', 'Everyone is talking about it'], ['“Great company” is too vague to check.', 'A low price alone isn’t a reason; it needs a value to compare with.', 'Popularity is not evidence about the business.'], 'A specific claim with a reason can be tested against future results.')
    ]}
  ],
  terms: [['Investment thesis', 'A written argument for an investment, its value and its risks.'], ['Claim', 'A specific statement that results can confirm or disprove.'], ['Evidence', 'Facts and results used to test a claim.']],
  recap: ['A thesis is a written, testable argument.', 'It has six parts, from business to risks.', 'Specific claims beat vague praise.'],
  sources: [SRC.read10k, SRC.stocks],
  quiz: [
    q('F', 'concept', 'What does an investment thesis put in writing?', 'Why it may work and what could go wrong', ['A guarantee that the share price will rise', 'The broker’s fees and account rules', 'Only the latest share price and ticker'], 'It records reasons, value and risks so they can be tested.'),
    q('F', 'concept', 'Why should thesis claims be specific?', 'So results can confirm or disprove them', ['So the thesis sounds more impressive to other investors', 'Because vague claims are illegal', 'So it never needs updating'], 'Specific claims can be checked against future results.'),
    q('A', 'scenario', 'Which claim is easiest to test?', 'Sales will grow 10% a year for three years', ['The company has a bright future', 'Management seems smart and experienced in every interview', 'The brand feels strong'], 'A number with a time frame can be checked.'),
    q('A', 'scenario', 'A share falls 20%, but every thesis claim still holds. What does the thesis help you see?', 'The reasons haven’t changed', ['You must sell at once, whatever the reasons say', 'The thesis was wrong', 'The firm is bankrupt'], 'Price moves alone don’t disprove the reasons.'),
    q('A', 'scenario', 'Which part of a thesis uses P/E and DCF?', 'Value', ['Risks', 'Industry', 'Growth drivers'], 'Valuation tools estimate what the business is worth.'),
    c('A', 'A thesis has six parts and you have written four. What share is done?', 'pctOf', [4, 6], 'pct1', [40, 150, 33.3], ok => `Divide parts done by total parts: 4 ÷ 6 = ${ok} of the thesis.`),
    q('N', 'reasoning', 'Why does a thesis guard against changing your story?', 'It records the original reasons', ['It fixes the share price at the level you paid', 'It removes all risk', 'It predicts the future'], 'You can compare events with what you wrote at the start.'),
    q('N', 'reasoning', 'Why include risks in a thesis for buying?', 'To know what would prove you wrong', ['To make the thesis longer and look more thorough', 'Because risks never happen', 'So you can ignore them'], 'Naming risks makes the thesis honest and testable.')
  ]
},
{
  title: 'The Business and Its Industry', level: 'Foundational', minutes: 6,
  objectives: ['Describe a business in two sentences.', 'Place it in its industry.', 'Explain how it makes money.'],
  intro: 'The first part of a thesis is simple but often skipped: can you explain what the company does, who pays it, and what kind of industry it competes in? If not, everything after rests on sand.',
  sections: [
    {h: 'The two-sentence test', blocks: [
      {p: 'Write what the company sells, to whom, and how it makes money, in two plain sentences. For example: “Pellan Foods makes packaged snacks sold through supermarkets. It earns money on each pack sold, and its brands let it charge a little more than store brands.”'},
      {p: 'The 10-K’s business section is the best starting point. Look for the main products, the biggest customers, and how revenue splits across segments and regions.'},
      {table: {head: ['Fictional firm', 'Segment', 'Share of revenue'], rows: [['Pellan Foods', 'Salty snacks', '60%'], ['Pellan Foods', 'Sweet snacks', '30%'], ['Pellan Foods', 'Drinks', '10%']]}}
    ]},
    {h: 'Adding the industry', blocks: [
      {p: 'Next, attach the industry summary from Unit 39: its life-cycle stage, whether demand is cyclical or defensive, how strong the competitive forces are, and its normal margins. This tells you what “normal” looks like for this company.'},
      {p: 'If the business is too complex to explain simply, that is useful information too. Complexity makes results harder to predict, which should make you more cautious about how much you think you know.'},
      chk('Which is the best two-sentence business description?', 'It sells snacks to supermarkets and earns on each pack', ['It is a leading global innovator', 'It has a strong culture', 'Its share price rose last year'], ['Slogans don’t say what is sold or who pays.', 'Culture matters but doesn’t describe the business.', 'Price history says nothing about how it earns money.'], 'A good description says what is sold, to whom, and how money is made.')
    ]}
  ],
  terms: [['Business description', 'A plain summary of what a firm sells, to whom, and how it earns money.'], ['Segment', 'A part of a business reported separately.'], ['Revenue mix', 'How sales split across products or regions.']],
  recap: ['Explain the business in two plain sentences.', 'Use the 10-K’s business section.', 'Attach the industry backdrop.'],
  sources: [SRC.read10k, SRC.finStatements],
  quiz: [
    q('F', 'concept', 'Where is the best place to start describing a business?', 'The 10-K business section', ['A social media post about the stock', 'The latest share price chart', 'An advert for the company’s product'], 'The filing describes products, customers and segments.'),
    q('F', 'concept', 'What is a revenue mix?', 'How sales split across products or regions', ['The order in which the company pays its bills each month', 'The mix of shareholders by age', 'How the stock price changes daily'], 'It shows where the money comes from, and which parts matter most.'),
    c('A', 'Salty snacks bring $600M of Pellan’s $1,000M sales. What share is that?', 'pctOf', [600, 1000], 'pct1', [6, 40, 166.7], ok => `Divide segment sales by total sales: 600 ÷ 1,000 = ${ok}.`),
    q('A', 'scenario', 'You can’t explain how a firm makes money after reading its 10-K. What should you do?', 'Be more cautious or pass', ['Buy more shares so you learn about it faster', 'Assume it’s simple', 'Ignore the 10-K'], 'If you can’t explain it, you can’t judge it well.'),
    q('A', 'scenario', 'One customer brings 40% of a firm’s sales. Why note it in the thesis?', 'Losing it would hurt badly', ['It guarantees growth for as long as they stay a customer', 'It lowers taxes', 'It doesn’t matter'], 'Relying on one customer is a key risk: losing it would cut sales sharply.'),
    c('A', 'Drinks sales rose from $100M to $120M. What was the growth?', 'pctChange', [100, 120], 'pct1', [2, 120, 16.7], ok => `Growth is the change divided by the start: 20 ÷ 100 = ${ok}.`),
    q('N', 'reasoning', 'Why attach the industry backdrop to the business?', 'It shows what normal looks like', ['It replaces the financial statements', 'It sets the share price', 'It removes competition'], 'You can then see if the firm is better or worse than normal.'),
    q('N', 'reasoning', 'Why is complexity a reason for caution?', 'Results are harder to predict', ['Complex firms never earn profits', 'Complex firms pay no tax', 'Complexity is illegal'], 'More moving parts mean more ways to be wrong.')
  ]
},
{
  title: 'Competitive Position', level: 'Applied', minutes: 7,
  objectives: ['State the firm’s main edge.', 'Back it with numbers.', 'Judge whether it will last.'],
  intro: 'A business can be easy to understand and still be a poor investment if rivals can copy it. This part of the thesis asks why this company will keep winning customers and earning good returns.',
  sections: [
    {h: 'Name the edge', blocks: [
      {p: 'State the edge in one line: a brand that allows higher prices, lower costs from scale, customers who find switching hard, or a network that grows more useful with each user. These are the moat sources from Units 22 and 38.'},
      {p: 'Then back it with evidence. A real edge usually shows up as returns on invested capital above peers for many years, steady or rising market share, and margins that hold up in bad years.'},
      {table: {head: ['Evidence', 'Pellan Foods', 'Peer average'], rows: [['ROIC, 5-year average', '16%', '11%'], ['Operating margin', '14%', '10%'], ['Market share trend', 'Rising', 'Flat']]}}
    ]},
    {h: 'Will it last?', blocks: [
      {p: 'Ask what could wear the edge down: store brands copying products, a big retailer demanding lower prices, or tastes shifting. List the most likely threat and what early sign would show it happening.'},
      {p: 'Be honest when the evidence is thin. “No clear edge” is a valid finding; it simply means you need a lower price to make up for the extra risk.'},
      chk('Pellan’s ROIC is 16% against a peer average of 11% for five years. What does this support?', 'A lasting edge over peers', ['A guaranteed future return', 'Higher debt than peers', 'No edge at all'], ['Past returns support an edge but guarantee nothing.', 'ROIC doesn’t measure debt levels.', 'Five years above peers is evidence of an edge.'], 'Returns above peers for years are evidence the edge is real.')
    ]}
  ],
  terms: [['Competitive edge', 'What lets a firm win customers and earn good returns.'], ['Evidence of an edge', 'High ROIC, steady share and margins that hold up.'], ['Threat', 'Something that could wear the edge down.']],
  recap: ['Name the edge in one line.', 'Back it with ROIC, margins and share.', 'Name the threat and its early sign.'],
  sources: [SRC.finStatements, SRC.read10k],
  quiz: [
    q('F', 'concept', 'Which is evidence of a real competitive edge?', 'ROIC above peers for many years', ['A large advertising budget this year', 'A rising share price last month', 'A new logo and slogan'], 'Lasting high returns show the edge is working.'),
    q('F', 'concept', 'What should a thesis do if the edge is unclear?', 'Say so and demand a lower price', ['Assume a wide moat anyway and value it on that basis', 'Skip the risks section', 'Raise the value estimate'], 'Thin evidence means more risk, which needs a lower price.'),
    c('A', 'ROIC is 16% and the peer average 11%. How many points higher is the firm?', 'diff', [16, 11], 'num1', [27, 1.5, 11], ok => `Subtract the peer average: 16 − 11 = ${ok} percentage points.`),
    q('A', 'scenario', 'A firm’s margins fell in a recession but stayed above peers. What does this suggest?', 'Its edge held up under stress', ['It has no edge', 'Its edge is widening faster than any rival’s', 'Peers have a wider moat'], 'Holding above peers in bad years supports a real edge.'),
    q('A', 'scenario', 'Store brands are copying a snack maker’s best sellers. Where does this go in the thesis?', 'As a threat to the edge', ['As a growth driver', 'As a reason to raise value', 'Nowhere'], 'Copying is a direct threat to a brand edge.'),
    c('A', 'Margins are 14% at the firm and 10% at peers. How much higher, in percent?', 'pctChange', [10, 14], 'pct1', [4, 140, 28.6], ok => `Compare with peers: (14 − 10) ÷ 10 = ${ok} higher.`),
    q('N', 'reasoning', 'Why state an early warning sign for each threat?', 'So you notice the edge eroding', ['So the thesis looks longer and more detailed to readers', 'Because signs are always wrong', 'To avoid reading results'], 'A named sign makes erosion easier to spot in time.'),
    q('N', 'reasoning', 'Why does a weak edge call for a lower price?', 'More risk needs more margin for error', ['Weak edges raise profits because rivals ignore the firm', 'Price never matters', 'It lowers taxes'], 'A bigger discount helps make up for uncertainty.')
  ]
},
{
  title: 'Checking Financial Health', level: 'Applied', minutes: 7,
  objectives: ['Check debt, cash and cash flow.', 'Judge whether a firm can survive a bad year.', 'Flag warning signs.'],
  intro: 'A good business with too much debt can still fail in a downturn. This part of the thesis asks a simple question: if the next two years go badly, will the company still be standing?',
  sections: [
    {h: 'Three quick checks', blocks: [
      {p: 'First, **debt compared with profit**: how many years of operating profit would it take to repay debt? Second, **cash flow**: does the firm turn its profits into real cash? Third, **interest cover**: how many times does operating profit cover interest payments?'},
      {table: {head: ['Check', 'Pellan Foods', 'Comfortable range'], rows: [['Debt ÷ operating profit', '1.5 years', 'Under 3 years'], ['Operating cash flow ÷ net income', '1.1', 'About 1 or higher'], ['Interest cover', '12 times', 'Above 5 times']]}}
    ]},
    {h: 'Warning signs', blocks: [
      {p: 'Warning signs include debt rising faster than profit, profits that never turn into cash, large debts due within a year, and interest cover falling year after year. Any one can be explained; several together deserve a closer look. Read the notes to the statements for debts coming due soon.'},
      {p: 'The comfortable ranges above are rough guides, not rules. Stable businesses can carry more debt than cyclical ones, so compare with peers and think about how bad a bad year could be. A firm that could not pay its interest after a 30% fall in profit is fragile.'},
      chk('Operating profit is $120M and interest is $10M. What is the interest cover?', '12 times', ['1.2 times', '110 times', '0.08 times'], ['1.2 moves the decimal point the wrong way.', '110 subtracts instead of dividing.', '0.08 divides interest by profit, the wrong way round.'], 'Interest cover is operating profit ÷ interest: 120 ÷ 10 = 12 times.')
    ]}
  ],
  terms: [['Interest cover', 'Operating profit divided by interest payments.'], ['Cash conversion', 'How much of profit becomes real cash.'], ['Leverage', 'How much debt a firm uses compared with its size or profit.']],
  recap: ['Check debt, cash conversion and interest cover.', 'Several warning signs together need a closer look.', 'Cyclical firms need more cushion than stable ones.'],
  sources: [SRC.finStatements, SRC.finraStatements],
  quiz: [
    q('F', 'concept', 'What does interest cover measure?', 'How many times profit covers interest', ['How much interest a bank pays savers', 'The share of debt paid off each year', 'The interest rate on new loans'], 'Higher cover means interest is easier to pay.'),
    q('F', 'concept', 'Why check cash flow, not just profit?', 'Profits must turn into real cash', ['Cash flow is never reported in the financial statements', 'Profit and cash are always equal', 'Cash flow sets the share price'], 'A firm pays bills with cash, not accounting profit.'),
    c('A', 'Debt is $300M and operating profit $100M. How many years of profit is the debt?', 'ratio', [300, 100], 'num1', [0.3, 200, 30], ok => `Divide debt by operating profit: 300 ÷ 100 = ${ok} years.`),
    c('A', 'Operating cash flow is $88M and net income $80M. What is the ratio?', 'ratio', [88, 80], 'num1', [0.9, 8, 168], ok => `Divide cash flow by net income: 88 ÷ 80 = ${ok}, so profit is turning into cash.`),
    q('A', 'scenario', 'Debt doubled while profit stayed flat. What should the thesis note?', 'Rising leverage as a warning sign', ['Improving financial health, since more debt means more cash', 'Nothing important', 'A reason to raise value'], 'Debt growing faster than profit increases risk.'),
    q('A', 'scenario', 'A cyclical firm and a utility have the same debt. Which needs more care?', 'The cyclical firm', ['The utility', 'Neither firm', 'Both are equally safe'], 'Cyclical profits can fall sharply, making debt harder to carry.'),
    q('N', 'reasoning', 'Why can a good business fail in a downturn?', 'Too much debt to carry when profits fall', ['Good businesses never fail, whatever their debt levels are', 'Downturns raise all profits', 'Debt disappears in recessions'], 'Fixed debt payments continue when profits shrink.'),
    q('N', 'reasoning', 'Why are the comfortable ranges only rough guides?', 'Safe debt levels differ by business', ['They are set by law for every company in every industry', 'They never apply', 'They guarantee safety'], 'Stable firms can carry more than cyclical ones.')
  ]
},
{
  title: 'Growth Drivers', level: 'Applied', minutes: 7,
  objectives: ['Name the sources of growth.', 'Split growth into market and share.', 'Judge whether growth plans are realistic.'],
  intro: 'Most investment theses assume some growth. This part spells out where it will come from, so you can see whether the assumption is reasonable or just hopeful.',
  sections: [
    {h: 'Where growth comes from', blocks: [
      {p: 'Sales can grow from four main sources: the **market** growing, the firm **winning share**, **raising prices**, or **entering new products or regions**. Profit can also grow faster than sales if margins improve.'},
      {table: {head: ['Driver', 'Pellan Foods estimate', 'Evidence'], rows: [['Market growth', '3% a year', 'Industry has grown 3–4% for years'], ['Share gain', '2% a year', 'Share rose in each of the last 4 years'], ['Price', '1% a year', 'Small rises held without losing volume'], ['Total', 'About 6% a year', 'Sum of the drivers']]}}
    ]},
    {h: 'Is it realistic?', blocks: [
      {p: 'Check each driver against history and the industry. A firm in a mature market that plans 20% growth needs a very large share gain or a new business, and the thesis should explain which.'},
      {p: 'Growth also costs money. New plants, stores or marketing need investment. Growth only adds value when the return on that investment beats the cost of capital, as Unit 38 showed.'},
      chk('A mature market grows 3% a year. A firm plans 15% growth with no new products. What is fair?', 'It needs huge share gains, so be skeptical', ['It is easily achievable', 'The market must grow 15% too', 'Growth plans need no evidence'], ['15% in a 3% market is far from easy.', 'The market’s growth is the given 3%.', 'Every growth claim needs evidence.'], 'Most of the growth would have to come from rivals, which is hard to do.')
    ]}
  ],
  terms: [['Growth driver', 'A source of sales or profit growth.'], ['Organic growth', 'Growth from the existing business, not from buying other firms.'], ['Pricing power', 'The ability to raise prices without losing many customers.']],
  recap: ['Growth comes from market, share, price or new areas.', 'Check each driver against history.', 'Growth adds value only if returns beat the cost of capital.'],
  sources: [SRC.read10k, SRC.finStatements],
  quiz: [
    q('F', 'concept', 'Which is a source of sales growth?', 'Winning market share', ['Cutting the number of shares', 'Paying a larger dividend', 'Changing the ticker symbol'], 'Taking customers from rivals adds sales.'),
    q('F', 'concept', 'What is organic growth?', 'Growth from the existing business', ['Growth that comes from buying other firms outright', 'Growth from selling more shares', 'Growth in the share price only'], 'It excludes growth bought through acquisitions.'),
    c('A', 'Market growth 3%, share gain 2% and price 1%. What is the rough total?', 'sum', [3, 2, 1], 'pct1', [5, 2, 3], ok => `Add the three drivers: 3 + 2 + 1 = ${ok} a year, roughly.`),
    c('A', 'Sales of $500M grow 6% for a year. What are next year’s sales in millions?', 'product', [500, 1.06], 'int', [506, 560, 470], ok => `Multiply by one plus growth: 500 × 1.06 = ${ok} million.`),
    q('A', 'scenario', 'A firm raised prices 5% and sold 8% fewer units. What does this suggest?', 'Weak pricing power', ['Strong pricing power', 'No change in demand', 'A widening moat'], 'Losing many customers after a price rise shows limited power.'),
    q('A', 'scenario', 'Growth will need $200M of new plants earning less than the cost of capital. What follows?', 'The growth may destroy value', ['The growth surely adds value because sales will rise', 'Plants never matter', 'The cost of capital falls'], 'Growth below the cost of capital lowers value.'),
    q('N', 'reasoning', 'Why split growth into separate drivers?', 'Each can be checked against evidence', ['It makes the company’s growth higher than it would be', 'Regulators require it', 'Drivers never change'], 'Separate claims are easier to test than one big number.'),
    q('N', 'reasoning', 'Why is 20% growth in a mature market a red flag?', 'It needs very large share gains', ['Mature markets grow 20%', 'Growth is always easy for a well-known company', 'Share can’t change'], 'The market alone won’t provide it, so most must come from rivals.')
  ]
},
{
  title: 'Value and Margin of Safety', level: 'Applied', minutes: 7,
  objectives: ['Estimate value with two methods.', 'Compare value with price.', 'Apply a margin of safety.'],
  intro: 'A great business at too high a price can still be a poor investment. This part of the thesis turns everything so far into an estimate of value and compares it with today’s price.',
  sections: [
    {h: 'Two estimates', blocks: [
      {p: 'Use at least two methods so one weak assumption doesn’t decide everything. A **multiple** method applies a sensible P/E, often near peers, to normal earnings. A **cash flow** method, like the DCF from Unit 35, values future cash. If the two land far apart, find out why. Give the result as a range, not a single exact figure, since every input is an estimate.'},
      {table: {head: ['Method', 'Inputs', 'Value per share'], rows: [['P/E', 'Normal EPS $4.00 × fair P/E 18', '$72'], ['DCF', 'Cash flows grow 6%, 9% discount rate', '$78'], ['Midpoint', 'Average of the two', '$75']]}}
    ]},
    {h: 'Margin of safety', blocks: [
      {p: 'A **margin of safety** is the gap between your value estimate and the price, as a share of value. Buying at $60 against a $75 value gives a 20% margin. The margin protects you because estimates are often wrong.'},
      {p: 'Require a bigger margin when the business is harder to predict, the edge is unclear, or debt is high. A narrow margin on a risky business leaves little room for error. A steady, well-understood business can justify a smaller margin.'},
      chk('Value is $75 and the price $60. What is the margin of safety?', '20%', ['25%', '15%', '80%'], ['25% divides the gap by the price, not the value.', '15% is the dollar gap, not a percentage.', '80% is price ÷ value, the wrong measure.'], 'Margin = (value − price) ÷ value = 15 ÷ 75 = 20%.')
    ]}
  ],
  terms: [['Margin of safety', 'The gap between value and price, as a share of value.'], ['Normal earnings', 'Profit in a typical year, not a peak or trough.'], ['Value range', 'A spread of estimates instead of one exact number.']],
  recap: ['Use at least two valuation methods.', 'Margin = (value − price) ÷ value.', 'Riskier firms need bigger margins.'],
  sources: [SRC.finStatements, SRC.stocks],
  quiz: [
    q('F', 'concept', 'In a thesis, what does the margin of safety measure?', 'The gap between value and price', ['The gap between profit and sales', 'A fee charged by the exchange', 'A guaranteed minimum return'], 'It protects you if your value estimate is too high.'),
    q('F', 'concept', 'Why use two valuation methods?', 'So one weak assumption doesn’t decide', ['Because one method is always wrong and must be thrown out', 'To raise the value', 'Regulators require two'], 'Comparing methods exposes weak assumptions.'),
    c('A', 'Normal EPS is $4.00 and a fair P/E is 18. What is the value per share?', 'product', [4, 18], 'usd2', [22, 4.5, 180], ok => `Multiply normal EPS by the fair P/E: $4.00 × 18 = ${ok}.`),
    c('A', 'Value is $80 and the price is $64. What is the margin of safety?', 'pctOf', [16, 80], 'pct1', [25, 16, 80], ok => `Divide the gap by value: (80 − 64) ÷ 80 = ${ok}.`),
    c('A', 'Two methods give $72 and $78. What is the midpoint?', 'weighted', [[[1, 72], [1, 78]]], 'usd2', [6, 150, 72], ok => `Add and divide by two: (72 + 78) ÷ 2 = ${ok}.`),
    q('A', 'scenario', 'A hard-to-predict firm trades 5% below your value. What is fair?', 'The margin is probably too thin', ['It is a clear bargain at any price below your value', 'Value must be wrong', 'Margins never matter'], 'Uncertain firms need a bigger cushion between value and price.'),
    q('N', 'reasoning', 'Why use normal earnings instead of the latest year?', 'The latest year may be unusual', ['Normal earnings are always higher', 'Latest figures are secret', 'It removes all risk'], 'A peak or trough year can distort value.'),
    q('N', 'reasoning', 'Why can a great business be a poor investment?', 'Its price may already be too high', ['Great businesses always lose money in the long run', 'Quality never matters', 'Price and value are equal'], 'Paying too much leaves no room for return.')
  ]
},
{
  title: 'Key Risks and the Pre-mortem', level: 'Analytical', minutes: 7,
  objectives: ['List the main risks clearly.', 'Use a pre-mortem to find hidden ones.', 'Rank risks by likelihood and impact.'],
  intro: 'Every thesis can be wrong. The best investors spend as much time asking “how could I lose money?” as “how could I make it?” This lesson gives you a simple tool for doing that well.',
  sections: [
    {h: 'The pre-mortem', blocks: [
      {p: 'A **pre-mortem** imagines it is three years from now and the investment has lost 40%. You then write the most likely reasons why. Thinking backwards from failure surfaces risks that optimism hides.'},
      {p: 'Typical answers: a key customer left, a rival cut prices, debt became a burden in a recession, management made a costly purchase, or you simply paid too much. Each becomes a risk in the thesis.'},
      {table: {head: ['Risk', 'Likelihood', 'Impact', 'Early sign'], rows: [['Store brands take share', 'Medium', 'High', 'Share falls two quarters in a row'], ['Big retailer cuts prices paid', 'Medium', 'Medium', 'Gross margin drops'], ['Costly acquisition', 'Low', 'High', 'Debt jumps after a deal']]}}
    ]},
    {h: 'Ranking risks', blocks: [
      {p: 'Rank risks by how likely they are and how much damage they would do. A likely, high-impact risk deserves the most attention and may reduce your value estimate. An unlikely, low-impact one can be noted and left.'},
      {p: 'For each major risk, write the early sign that would show it is happening. This links the risks section to the monitoring plan later in the unit.'},
      chk('Which risk deserves the most attention?', 'Likely and high impact', ['Unlikely and low impact', 'Likely but tiny impact', 'Unlikely and well understood'], ['Unlikely, small risks can be noted and left.', 'A tiny impact limits the damage, even if likely.', 'Being well understood doesn’t make a risk important.'], 'Risks that are both likely and damaging matter most.')
    ]}
  ],
  terms: [['Pre-mortem', 'Imagining an investment failed, then listing why.'], ['Likelihood', 'How probable a risk is.'], ['Impact', 'How much damage a risk would do.']],
  recap: ['Imagine failure, then list the causes.', 'Rank by likelihood and impact.', 'Name an early sign for each big risk.'],
  sources: [SRC.read10k, SRC.stocks],
  quiz: [
    q('F', 'concept', 'What is a pre-mortem?', 'Imagining failure, then listing causes', ['Checking the price every day for signs of trouble', 'A review after selling a share', 'A forecast of next year’s profit'], 'Working backwards from failure surfaces hidden risks.'),
    q('F', 'concept', 'Which two things rank a risk?', 'Likelihood and impact', ['Price and volume', 'Age and size', 'Ticker and sector'], 'Risks that are both likely and damaging matter most.'),
    q('A', 'scenario', 'A pre-mortem says “we paid too much.” What part of the thesis does this test?', 'The value and margin of safety', ['The business description and its list of products', 'The ticker symbol', 'The dividend date'], 'Overpaying is a valuation risk, so it tests value and margin of safety.'),
    q('A', 'scenario', 'A risk is likely and would cut profits in half. What should you do?', 'Reflect it in value and watch it', ['Ignore it', 'Raise your value', 'Remove it from the thesis because it is unpleasant'], 'Big, likely risks should change your estimate.'),
    c('A', 'A 40% fall takes a $50 share to what price?', 'product', [50, 0.6], 'usd2', [20, 10, 49.6], ok => `A 40% fall leaves 60%: $50 × 0.6 = ${ok}.`),
    q('A', 'scenario', 'Which early sign best fits “store brands take share”?', 'Market share falls two quarters', ['The CEO gives a speech about the brand’s history', 'The stock splits', 'The dividend date changes'], 'Share loss is the direct evidence of that risk.'),
    q('N', 'reasoning', 'Why think backwards from failure?', 'It reveals risks optimism hides', ['It guarantees the investment will succeed in the end', 'It replaces valuation', 'Failures never happen'], 'Imagining loss pushes you to find weak points.'),
    q('N', 'reasoning', 'Why link each risk to an early sign?', 'So you can spot it in time', ['So the listed risks never actually happen', 'To lengthen the thesis', 'Regulators require it'], 'Named signs turn risks into things you can watch.')
  ]
},
{
  title: 'Catalysts and Time Horizon', level: 'Analytical', minutes: 6,
  objectives: ['Define a catalyst.', 'Set a realistic time horizon.', 'Avoid relying on events you can’t predict.'],
  intro: 'Even if a share is worth more than its price, the gap can last a long time. This part of the thesis asks what might help close the gap, and how long you are willing to wait.',
  sections: [
    {h: 'Catalysts', blocks: [
      {p: 'A **catalyst** is an event that could make other investors see the value you see, such as a new product launch, a turnaround in a weak segment, or results that beat expectations. Catalysts can speed things up, but they are never certain.'},
      {p: 'A thesis should not depend on one catalyst happening on time. If the business keeps growing its value, the price usually follows eventually, with or without a headline event.'},
      {table: {head: ['Fictional catalyst', 'Timing', 'Certainty'], rows: [['New snack line launch', 'Next 12 months', 'Planned, but sales unknown'], ['Drinks unit sold off', 'Unknown', 'Rumored only'], ['Margin recovery', '1–2 years', 'Depends on costs']]}}
    ]},
    {h: 'Time horizon', blocks: [
      {p: 'State how long you expect to hold, often three to five years for a business thesis. A short horizon makes you depend on market mood; a longer one lets business results matter more.'},
      {p: 'The horizon also tells you when to review the thesis in depth. If nothing has gone as expected by then, that is a strong signal to rethink, even if the price has not moved.'},
      chk('A thesis depends entirely on a rumored sale happening next month. What is the problem?', 'The rumor may never happen', ['Rumors are always correct', 'Sales can’t happen', 'Catalysts don’t exist'], ['Many rumors never come true.', 'Companies do sell divisions; it just isn’t certain.', 'Catalysts exist but aren’t guaranteed.'], 'A thesis built on one uncertain event is fragile.')
    ]}
  ],
  terms: [['Catalyst', 'An event that could help close the gap between value and price.'], ['Time horizon', 'How long you expect to hold the investment.'], ['Turnaround', 'A weak business or segment returning to health.']],
  recap: ['Catalysts can help but are never certain.', 'Don’t build a thesis on one event.', 'State a horizon and review at its end.'],
  sources: [SRC.stocks, SRC.read10k],
  quiz: [
    q('F', 'concept', 'What is a catalyst in a thesis?', 'An event that may close the value gap', ['A fee paid to the broker on each trade', 'A type of bond issued by the firm', 'The firm’s yearly dividend date'], 'Catalysts can help the price move toward value.'),
    q('F', 'concept', 'In a thesis, what does the time horizon state?', 'How long you expect to hold', ['How long a trade takes to settle', 'The firm’s age in years', 'Hours the exchange is open'], 'It sets expectations and tells you when to review in depth.'),
    q('A', 'scenario', 'A launch is planned, but its sales are unknown. How should the thesis treat it?', 'As a possible catalyst, not a certainty', ['As guaranteed profit to add to this year’s value', 'As a reason to ignore risks', 'As irrelevant'], 'Planned events can still disappoint, so they are possible, not certain.'),
    c('A', 'Value grows 7% a year from $75. What is it after one year?', 'product', [75, 1.07], 'usd2', [82, 7, 70], ok => `Multiply by one plus growth: $75 × 1.07 = ${ok}.`),
    q('A', 'scenario', 'After four years nothing in the thesis has happened. What is sensible?', 'Rethink the thesis in depth', ['Hold forever without checking', 'Buy much more at once', 'Ignore the results'], 'The end of the horizon is a review point.'),
    q('A', 'scenario', 'Why does a longer horizon reduce reliance on market mood?', 'Business results have time to show', ['Prices stop moving', 'Mood is fixed by law over long periods of time', 'Taxes fall to zero'], 'Over years, results tend to matter more than sentiment.'),
    q('N', 'reasoning', 'Why shouldn’t a thesis depend on one catalyst?', 'Single events are uncertain', ['Catalysts always happen on the date that was planned', 'Value never changes', 'It lowers fees'], 'Relying on one event makes the thesis fragile.'),
    q('N', 'reasoning', 'Why can a value gap last a long time?', 'Other investors may not see it yet', ['Prices are fixed', 'Value is always known exactly by every investor', 'Gaps close instantly'], 'Markets can take time to recognize value.')
  ]
},
{
  title: 'Monitoring the Thesis', level: 'Analytical', minutes: 6,
  objectives: ['Set milestones to track.', 'Write clear “thesis broken” conditions.', 'Separate price moves from business changes.'],
  intro: 'A thesis is not finished once you buy. It becomes a checklist you return to each quarter, so you know whether your reasons still hold, whatever the share price is doing.',
  sections: [
    {h: 'Milestones and break points', blocks: [
      {p: '**Milestones** are things you expect to see if the thesis is right, such as market share rising or margins staying above 13%. **Break points** are conditions that would mean the thesis is wrong, such as share falling for a full year or debt passing three years of profit.'},
      {table: {head: ['Thesis claim', 'Milestone', 'Break point'], rows: [['Brand supports pricing', 'Margin ≥ 13%', 'Margin < 11% for a year'], ['Share gains continue', 'Share up each year', 'Share down 4 quarters'], ['Balance sheet stays safe', 'Debt < 2 years of profit', 'Debt > 3 years of profit']]}}
    ]},
    {h: 'Business versus price', blocks: [
      {p: 'Review the business results, not just the price. A falling price with every milestone met may be an opportunity; a rising price while break points are hit is a warning.'},
      {p: 'When a break point is hit, don’t explain it away. Either the thesis is wrong, or it needs to be rewritten with new evidence. Writing break points in advance makes this decision easier and more honest.'},
      chk('The price rose 30% but market share fell four quarters in a row, a break point. What now?', 'Treat the thesis as broken and reassess', ['Ignore it, because the price rose and that is what counts', 'Buy more at once', 'Delete the break point'], ['A rising price doesn’t fix a broken reason.', 'Buying more ignores the warning.', 'Moving the goalposts defeats the purpose.'], 'Break points are about the business, whatever the price is doing.')
    ]}
  ],
  terms: [['Milestone', 'A result you expect if the thesis is right.'], ['Break point', 'A condition that would show the thesis is wrong.'], ['Review', 'A regular check of results against the thesis.']],
  recap: ['Set milestones and break points in advance.', 'Judge the business, not just the price.', 'When a break point hits, reassess honestly.'],
  sources: [SRC.finStatements, SRC.read10k],
  quiz: [
    q('F', 'concept', 'What is a break point in a thesis?', 'A condition showing the thesis is wrong', ['A price where the stock always rebounds', 'The day a company reports results', 'A fee for closing an account'], 'It names the evidence that would disprove your view.'),
    q('F', 'concept', 'How often should a thesis be reviewed?', 'Regularly, such as each quarter', ['Only when the price falls sharply in a single day', 'Never after buying', 'Every minute of the day'], 'Each set of new results is the natural time to check the thesis.'),
    q('A', 'scenario', 'The price fell 15% but every milestone was met. What might this be?', 'A possible opportunity', ['Proof the thesis is broken', 'A reason to delete the thesis', 'A break point'], 'Price falls with intact reasons can create value.'),
    c('A', 'Margin was 14% and is now 10.5%. How many points did it fall?', 'diff', [14, 10.5], 'num1', [24.5, 1.3, 25], ok => `Subtract: 14 − 10.5 = ${ok} percentage points, below the 11% break point.`),
    c('A', 'Debt is $330M and operating profit $100M. How many years of profit is that?', 'ratio', [330, 100], 'num1', [0.3, 230, 33], ok => `Divide debt by operating profit: 330 ÷ 100 = ${ok} years.`),
    q('A', 'scenario', 'A break point is hit and you are tempted to move it. What is the risk?', 'Explaining away real warnings', ['Improving the accuracy of the thesis over time', 'Lowering taxes', 'None at all'], 'Moving goalposts hides that the thesis failed.'),
    q('N', 'reasoning', 'Why write break points before buying?', 'Decisions are more honest in advance', ['They guarantee profits if you follow them exactly', 'Prices follow break points', 'They are legally required'], 'Before buying, you aren’t biased by owning the share.'),
    q('N', 'reasoning', 'Why can a rising price hide a broken thesis?', 'Prices can rise for unrelated reasons', ['Prices only rise on good news about the business itself', 'Break points move with price', 'Rising prices fix businesses'], 'Market mood can lift a weakening business for a while.')
  ]
},
{
  title: 'Writing the One-Page Thesis', level: 'Analytical', minutes: 7,
  objectives: ['Assemble all parts on one page.', 'Keep it short and balanced.', 'Use it to make a clear decision.'],
  intro: 'The final step is to put it all on one page. If you can’t fit the case on a page, it probably isn’t clear yet. The page then guides every decision you make about the investment.',
  sections: [
    {h: 'The one-page template', blocks: [
      {p: 'Use short headings: Business, Industry, Edge, Financial health, Growth, Value and margin of safety, Risks, Catalysts and horizon, Milestones and break points, Decision. Two to four lines under each is enough.'},
      {table: {head: ['Heading', 'Fictional Pellan Foods summary'], rows: [['Edge', 'Brands; ROIC 16% vs peers 11%'], ['Value', '$72–78 range; midpoint $75'], ['Price and margin', '$60; margin of safety 20%'], ['Top risk', 'Store brands take share'], ['Break point', 'Share down 4 quarters'], ['Decision', 'Reasonable at $60; reassess above $70']]}}
    ]},
    {h: 'Making the decision', blocks: [
      {p: 'The decision line should follow from the page: is the margin of safety big enough for the risks you listed? If yes, the thesis supports buying at that price. If no, write the price at which it would.'},
      {p: 'Practice this with the fictional companies in TradeQuest’s simulated market. Write a page, place a practice trade, and check your milestones as the simulated results come in. Practice results don’t predict real ones, but the habit carries over.'},
      chk('Value is $75, the price is $72 and risks are high. What should the decision line say?', 'Wait for a lower price', ['Buy now; the business is great', 'Sell everything you own', 'Ignore the risks'], ['A great business still needs a sensible price.', 'Nothing here calls for selling other holdings.', 'Listed risks should shape the decision.'], 'A 4% margin is too thin for high risks, so name a lower buy price.')
    ]}
  ],
  terms: [['One-page thesis', 'The whole investment case on a single page.'], ['Decision line', 'The conclusion that follows from the page.'], ['Practice trade', 'A simulated trade used to test a thesis.']],
  recap: ['Fit the whole case on one page.', 'Let the decision follow from value, margin and risks.', 'Practice with simulated trades.'],
  sources: [SRC.read10k, SRC.finStatements, SRC.stocks],
  quiz: [
    q('F', 'concept', 'Why limit a thesis to one page?', 'It forces the case to be clear', ['Longer theses are illegal', 'One page guarantees better returns than a long report', 'Readers ignore numbers'], 'If it doesn’t fit, the argument probably isn’t clear yet.'),
    q('F', 'concept', 'What should the decision line follow from?', 'Value, margin of safety and risks', ['Yesterday’s price move alone, since it is the latest data', 'What friends are buying', 'The length of the thesis'], 'The conclusion should come from the analysis.'),
    c('A', 'Value is $75 and the price $72. What is the margin of safety?', 'pctOf', [3, 75], 'pct1', [96, 3, 4.2], ok => `Divide the gap by value: (75 − 72) ÷ 75 = ${ok}, a thin margin.`),
    c('A', 'You want a 20% margin on a $75 value. What is the highest price to pay?', 'product', [75, 0.8], 'usd2', [15, 55, 90], ok => `A 20% margin means paying at most 80% of value: $75 × 0.8 = ${ok}.`),
    q('A', 'scenario', 'Your page has no risks section. What should you do before deciding?', 'Add the main risks', ['Decide anyway', 'Add more praise', 'Raise the value'], 'A thesis without risks isn’t complete, so add them before deciding.'),
    q('A', 'scenario', 'A practice trade on a simulated stock goes well. What does it show?', 'Your process, not real results', ['Guaranteed returns when you trade with real money later', 'The real market’s future', 'That risks don’t matter'], 'Simulated results build habits but don’t predict real ones.'),
    q('N', 'reasoning', 'Why write the price at which you would buy?', 'It turns “not now” into a clear plan', ['It guarantees the price falls to your chosen level', 'It sets the market price', 'It removes risk'], 'A target price makes the decision concrete.'),
    q('N', 'reasoning', 'Why should the decision follow from the page?', 'So reasons, not mood, drive it', ['Mood is more reliable than analysis for most investors', 'Pages are always right', 'It lowers fees'], 'Linking the decision to analysis avoids impulse.')
  ]
}
];

const exam = [
  x(1, 'F', 'concept', 'What makes a thesis testable?', 'Specific claims', ['Vague praise', 'A long length', 'A popular stock'], 'Specific claims can be checked against results.'),
  x(1, 'N', 'reasoning', 'Why does a written thesis help after a price fall?', 'It shows whether the reasons still hold', ['It stops prices falling', 'It guarantees a rebound', 'It removes losses'], 'You compare events with your original reasons.'),
  x(2, 'F', 'concept', 'What should a business description say?', 'What is sold, to whom, and how money is made', ['The stock’s history', 'The CEO’s hobbies', 'A slogan'], 'A plain description shows how the firm earns money.'),
  xc(2, 'A', 'One customer buys $240M of a firm’s $600M sales. What share is that?', 'pctOf', [240, 600], 'pct1', [2.5, 24, 60], ok => `Divide that customer’s sales by the total: 240 ÷ 600 = ${ok}.`),
  x(3, 'A', 'scenario', 'Margins held above peers in a recession. What does this support?', 'A real competitive edge', ['No edge at all', 'Rising debt', 'Falling share'], 'Holding up in bad years is strong evidence.'),
  xc(3, 'A', 'ROIC is 18% and the peer average 12%. How many points higher?', 'diff', [18, 12], 'num1', [30, 1.5, 12], ok => `Subtract the peer average: 18 − 12 = ${ok} points.`),
  xc(4, 'A', 'Operating profit is $90M and interest $15M. What is interest cover?', 'ratio', [90, 15], 'num1', [0.2, 75, 105], ok => `Divide operating profit by interest: 90 ÷ 15 = ${ok} times.`),
  x(4, 'N', 'reasoning', 'Why does a cyclical firm need a stronger balance sheet?', 'Its profits can fall sharply', ['Its profits never change', 'It pays no interest', 'It has no debt'], 'Debt is harder to carry when profits swing.'),
  x(5, 'F', 'concept', 'Which is a growth driver?', 'Raising prices without losing customers', ['A share split', 'A new ticker', 'A board meeting'], 'Pricing power adds sales without needing more customers.'),
  x(5, 'N', 'reasoning', 'When does growth add value?', 'When returns beat the cost of capital', ['Always', 'Never', 'Only in recessions'], 'Growth below the cost of capital destroys value.'),
  xc(6, 'A', 'Value is $90 and the price $72. What is the margin of safety?', 'pctOf', [18, 90], 'pct1', [25, 18, 80], ok => `Divide the gap by value: (90 − 72) ÷ 90 = ${ok}.`),
  x(6, 'A', 'scenario', 'Your P/E and DCF values differ by 40%. What should you do?', 'Find which assumption drives the gap', ['Pick the higher one', 'Ignore both', 'Average without thinking'], 'A big gap between methods points to a weak assumption worth finding.'),
  x(7, 'F', 'concept', 'What does a pre-mortem start by imagining?', 'That the investment has failed', ['That it doubled', 'That prices are fixed', 'That risks vanished'], 'Working back from failure finds hidden risks.'),
  x(7, 'A', 'scenario', 'A risk is unlikely and would barely affect profit. How should you treat it?', 'Note it and move on', ['Make it the top risk', 'Sell at once', 'Double your value'], 'Small, unlikely risks need little attention.'),
  x(8, 'F', 'concept', 'Which best describes a catalyst for a share?', 'An event that may help close the value gap', ['A broker fee', 'A tax form', 'A trading hour'], 'Catalysts can speed recognition of value.'),
  x(8, 'N', 'reasoning', 'Why is a thesis built on one rumor fragile?', 'The rumor may never happen', ['Rumors always come true', 'Value never changes', 'Prices are fixed'], 'Relying on one uncertain event is risky.'),
  x(9, 'A', 'scenario', 'Every milestone is met but the price fell. What might this be?', 'A possible opportunity', ['A broken thesis', 'A break point', 'A reason to quit'], 'Intact reasons with a lower price can mean more value.'),
  x(9, 'N', 'reasoning', 'Why judge the business, not just the price?', 'Prices can move for unrelated reasons', ['Prices always reflect value', 'Business results never matter', 'Prices never move'], 'The thesis is about the business; prices can move for other reasons.'),
  xc(10, 'A', 'You want a 25% margin on an $80 value. What is the highest price?', 'product', [80, 0.75], 'usd2', [20, 100, 55], ok => `A 25% margin means paying at most 75% of value: $80 × 0.75 = ${ok}.`),
  x(10, 'N', 'reasoning', 'Why write a buy price in the decision line?', 'It makes the plan concrete', ['It sets the market price', 'It guarantees profit', 'It removes all risk'], 'A clear buy price turns a general view into a concrete plan.')
];

module.exports = {unit: 39, tier: 'compact', status: 'complete', title: 'Building a Complete Investment Thesis', lessons, exam, sources: SRC};
