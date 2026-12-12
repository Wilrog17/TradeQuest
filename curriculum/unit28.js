/* Unit 28: Financial Ratios and Business Performance (compact tier, plain-language standard).
   Facts checked 2026-12-10 against sources already verified for Units 23-27:
   - Investors use ratios built from the income statement, balance sheet and cash flow statement to compare a company
     with its own past and with similar companies (FINRA, Using Financial Statements to Evaluate Investment
     Opportunities; SEC Beginners' Guide to Financial Statements).
   Ratio formulas (return on equity, return on assets, current and quick ratios, interest coverage, asset and
   inventory turnover, days sales outstanding, the three-part return-on-equity breakdown) are standard arithmetic and
   are stated in plain terms. All company figures are fictional. */
const {pick} = require('./sources');
const {q, x, c, xc, chk} = require('./compact');
const SRC = pick('finraStatements', 'finStatements', 'read10k');

const lessons = [
{
  title: 'What Ratios Do', level: 'Foundational', minutes: 6,
  objectives: ['Explain why ratios beat raw numbers for comparisons.', 'Name the main families of ratios.', 'Choose a fair benchmark.'],
  intro: 'Is $10 million of profit good? It depends: for a corner shop it is enormous, for a global bank it is tiny. Ratios turn raw numbers into comparisons that mean something, whatever the company’s size.',
  sections: [
    {h: 'Numbers in relation to each other', blocks: [
      {p: 'A **financial ratio** divides one figure by another, such as profit by sales. That removes the effect of size, so you can compare a small company with a large one, or this year with five years ago.'},
      {p: 'Most ratios fall into a few families. **Profitability** ratios ask how much the company earns. **Liquidity** ratios ask whether it can pay near-term bills. **Leverage** ratios ask how much it relies on debt. **Efficiency** ratios ask how well it uses its assets. You have already met some: margins, working capital and debt-to-equity.'},
      {table: {head: ['Family', 'Question it answers', 'Example'], rows: [['Profitability', 'How much does it earn?', 'Return on equity'], ['Liquidity', 'Can it pay this year’s bills?', 'Current ratio'], ['Leverage', 'How much debt does it use?', 'Interest coverage'], ['Efficiency', 'How well does it use assets?', 'Asset turnover']]}}
    ]},
    {h: 'Compare with the right thing', blocks: [
      {p: 'A ratio on its own says little. Compare it with the same company in earlier years, and with similar companies in the same industry. A grocery chain and a software firm have very different normal margins, so comparing them directly would mislead you.'},
      {p: 'Also remember that ratios are built from accounting figures, which involve estimates. Use them to ask good questions, not as final answers.'},
      chk('Which is the fairest benchmark for a grocery chain’s margin?', 'Other grocery chains', ['A software firm', 'A bank', 'The whole stock market average'], ['Software firms have very different costs.', 'Banks earn money in a different way.', 'A market-wide average mixes industries with very different margins.'], 'Similar businesses face similar costs, so their ratios are comparable.')
    ]}
  ],
  terms: [['Financial ratio', 'One financial figure divided by another.'], ['Benchmark', 'What you compare a ratio with, such as past years or peers.'], ['Peer group', 'Similar companies in the same industry.']],
  recap: ['Ratios remove the effect of size.', 'Families: profitability, liquidity, leverage, efficiency.', 'Compare with past years and similar companies.'],
  sources: [SRC.finraStatements],
  quiz: [
    q('F', 'concept', 'Why use ratios instead of raw numbers?', 'They remove size differences', ['They are always higher than raw figures', 'They avoid all estimates', 'They replace statements'], 'Dividing one figure by another makes companies of any size comparable.'),
    q('F', 'concept', 'Which family asks if a firm can pay near-term bills?', 'Liquidity', ['Profitability', 'Efficiency', 'Valuation'], 'Liquidity ratios compare short-term assets with short-term bills.'),
    c('A', 'Profit is $10 million on sales of $200 million. What is profit as a share of sales?', 'pctOf', [10, 200], 'pct1', [20, 0.5, 50], ok => `Divide profit by sales: 10 ÷ 200 = ${ok}.`),
    c('A', 'A shop earns $50,000 on sales of $250,000. What is profit as a share of sales?', 'pctOf', [50000, 250000], 'pct1', [50, 2, 25], ok => `Divide profit by sales: 50,000 ÷ 250,000 = ${ok}.`),
    q('A', 'scenario', 'Jay compares a software firm’s margin with a supermarket’s. What is the problem?', 'Different industries', ['Different share prices', 'Same industry', 'No problem at all'], 'Normal margins differ a lot between industries.'),
    q('A', 'scenario', 'A firm’s ratio improved every year for five years. What does that show?', 'A positive trend', ['Likely fraud in the books', 'No information', 'A share split'], 'Steady improvement against its own past is a useful sign.'),
    q('N', 'reasoning', 'Why use ratios to ask questions, not give answers?', 'They rest on estimates', ['Ratios are always wrong or misleading', 'They are illegal', 'They never change'], 'Accounting figures involve judgment, so ratios point where to look.'),
    q('N', 'reasoning', 'Why compare with past years as well as peers?', 'It shows direction', ['Peers never report', 'Past years are fake', 'It lowers taxes'], 'A company’s own history shows whether it is improving or slipping.')
  ]
},
{
  title: 'Return on Equity', level: 'Foundational', minutes: 6,
  objectives: ['Calculate return on equity.', 'Explain what it says about owners’ money.', 'Know why high debt can inflate it.'],
  intro: 'If you put money into a business, you want to know how hard that money is working. Return on equity measures exactly that: how much profit the company earns on the money owners have in it.',
  sections: [
    {h: 'Profit on owners’ money', blocks: [
      {p: '**Return on equity (ROE)** is net income divided by shareholders’ equity. It shows the profit earned for each dollar of owners’ money in the business.'},
      {calc: {title: 'Worked example: ROE (fictional)', given: ['Net income: $30 million.', 'Shareholders’ equity: $200 million.'], steps: ['ROE: 30 ÷ 200 = 15%.'], result: 'The company earns 15 cents a year on each dollar of equity.'}},
      {p: 'Many analysts use the average of equity at the start and end of the year, because equity changes as the year goes on. Either way, compare ROE with peers and with the company’s own past.'}
    ]},
    {h: 'The debt catch', blocks: [
      {p: 'ROE can be pushed up by borrowing. If a company replaces owners’ money with debt, equity shrinks, so the same profit gives a higher ROE. The business is no better; it simply carries more risk.'},
      {p: 'So when you see a high ROE, check the debt-to-equity ratio too. A high ROE with modest debt is impressive. A high ROE that depends on heavy debt is much less so. A later lesson breaks ROE into parts to show where it comes from.'},
      chk('Net income is $30M and equity $200M. What is ROE?', '15%', ['6.7%', '170%', '30%'], ['6.7% divides equity by profit, the wrong way round.', '170% subtracts instead of dividing.', '30% is just the profit figure, not a ratio.'], 'Divide net income by equity: 30 ÷ 200 = 15%.')
    ]}
  ],
  terms: [['Return on equity (ROE)', 'Net income divided by shareholders’ equity.'], ['Average equity', 'Equity at the start and end of the year, averaged.'], ['Leverage effect', 'Debt raising ROE by shrinking equity.']],
  recap: ['ROE = net income ÷ equity.', 'It shows profit on owners’ money.', 'High debt can inflate ROE; check leverage too.'],
  sources: [SRC.finraStatements],
  quiz: [
    q('F', 'concept', 'What does ROE measure?', 'Profit on owners’ money', ['Sales earned per worker each year', 'Debt per share', 'Cash per day'], 'ROE shows how much profit each dollar of equity earns.'),
    q('F', 'concept', 'Why do some analysts use average equity?', 'Equity changes during the year', ['It always raises the ROE figure', 'It is required by law', 'It removes debt'], 'Averaging start and end equity matches profit earned over the year.'),
    c('A', 'Net income is $30 million and equity $200 million. What is ROE?', 'pctOf', [30, 200], 'pct1', [6.7, 170, 30], ok => `Divide net income by equity: 30 ÷ 200 = ${ok}.`),
    c('A', 'Equity was $180 million at the start and $220 million at the end. What is average equity in millions?', 'weighted', [[[1, 180], [1, 220]]], 'num1', [400, 40, 220], ok => `Average the two: (180 + 220) ÷ 2 = ${ok} million.`),
    q('A', 'scenario', 'Two firms have ROE of 20%. One has no debt, one has heavy debt. Which is more impressive?', 'The one with no debt', ['The one with heavy debt', 'They are identical', 'Neither'], 'Reaching 20% without borrowing shows a stronger business.'),
    q('A', 'scenario', 'A firm borrows to buy back shares. Profit is flat. What happens to ROE?', 'It rises', ['It falls', 'It stays the same', 'It turns negative'], 'Buybacks shrink equity, so the same profit gives a higher ROE.'),
    q('N', 'reasoning', 'Why check debt when ROE is high?', 'Debt can inflate ROE', ['Debt lowers sales', 'ROE ignores profit', 'Debt is never reported'], 'Less equity from more borrowing raises ROE without a better business.'),
    q('N', 'reasoning', 'Why is ROE hard to read when equity is very small?', 'Small equity exaggerates it', ['Profit becomes zero when equity is small', 'Sales disappear', 'Taxes rise'], 'Dividing by a tiny equity gives a huge ROE that says little.')
  ]
},
{
  title: 'Return on Assets', level: 'Foundational', minutes: 6,
  objectives: ['Calculate return on assets.', 'Compare ROA with ROE.', 'Use ROA across industries carefully.'],
  intro: 'Return on equity looks at owners’ money only. Return on assets looks at everything the company uses, whether it was paid for by owners or lenders. It shows how productive the whole business is.',
  sections: [
    {h: 'Profit on everything used', blocks: [
      {p: '**Return on assets (ROA)** is net income divided by total assets. It answers: how much profit does the company make from all the resources it controls?'},
      {calc: {title: 'Worked example: ROA (fictional)', given: ['Net income: $30 million.', 'Total assets: $500 million.'], steps: ['ROA: 30 ÷ 500 = 6%.'], result: 'Each dollar of assets earns 6 cents of profit a year.'}},
      {p: 'Because assets include what was bought with debt, ROA is not pushed up by borrowing the way ROE can be.'}
    ]},
    {h: 'Reading ROA and ROE together', blocks: [
      {p: 'If ROE is much higher than ROA, the company uses a lot of debt. In the example, ROE was 15% and ROA is 6%: equity is only part of the money behind the assets.'},
      {p: 'ROA varies a lot by industry. Banks hold huge amounts of assets, so an ROA around 1% can be normal for them. Software companies need few physical assets, so their ROA can be much higher. As always, compare within an industry and across years.'},
      chk('ROE is 15% and ROA is 6%. What does the gap suggest?', 'The firm uses debt', ['It has no debt', 'It has no assets', 'It made a loss'], ['With no debt, ROE and ROA would be close.', 'ROA can only be calculated with assets.', 'Both ratios are positive, so it made a profit.'], 'Debt funds part of the assets, so ROE is higher than ROA.')
    ]}
  ],
  terms: [['Return on assets (ROA)', 'Net income divided by total assets.'], ['Asset-heavy', 'Needing many assets, such as factories or loans.'], ['Asset-light', 'Needing few physical assets, such as software.']],
  recap: ['ROA = net income ÷ total assets.', 'ROE far above ROA means heavy use of debt.', 'Normal ROA differs widely by industry.'],
  sources: [SRC.finraStatements, SRC.finStatements],
  quiz: [
    q('F', 'concept', 'What does ROA divide net income by?', 'Total assets', ['Shareholders’ equity', 'Revenue', 'Share count'], 'ROA compares profit with all the assets the company uses.'),
    q('F', 'concept', 'Why is ROA less affected by debt than ROE?', 'Assets include debt-funded ones', ['ROA ignores profit', 'Debt is not an asset', 'ROA uses revenue'], 'Borrowing adds assets, so ROA isn’t boosted by shrinking equity.'),
    c('A', 'Net income is $30 million and total assets $500 million. What is ROA?', 'pctOf', [30, 500], 'pct1', [16.7, 60, 3], ok => `Divide net income by total assets: 30 ÷ 500 = ${ok}.`),
    c('A', 'A bank earns $12 million on assets of $1,200 million. What is its ROA?', 'pctOf', [12, 1200], 'pct1', [10, 100, 0.1], ok => `Divide net income by total assets: 12 ÷ 1,200 = ${ok}.`),
    q('A', 'scenario', 'A bank has ROA of 1%. Is that necessarily weak?', 'No, it can be normal', ['Yes, it is always weak', 'It means a loss', 'It means no assets'], 'Banks hold huge assets, so low ROA is typical.'),
    q('A', 'scenario', 'ROE and ROA are almost equal. What does that suggest?', 'Little or no debt', ['Very heavy use of debt', 'No profit', 'No equity'], 'Without debt, equity funds nearly all assets, so the two match.'),
    q('N', 'reasoning', 'Why compare ROA only within an industry?', 'Asset needs differ by industry', ['ROA is always 10% in every field', 'Assets are never reported', 'Profit is the same everywhere'], 'Asset-heavy and asset-light businesses have very different normal ROA.'),
    q('N', 'reasoning', 'Why read ROE and ROA together?', 'The gap shows debt use', ['They are always identical figures', 'One is illegal', 'They ignore profit'], 'A large gap between them reveals how much borrowing lifts ROE.')
  ]
},
{
  title: 'Liquidity Ratios', level: 'Applied', minutes: 7,
  objectives: ['Calculate the current ratio.', 'Calculate the quick ratio.', 'Explain why inventory is left out of the quick ratio.'],
  intro: 'Working capital showed the short-term cushion in dollars. Liquidity ratios show it as a ratio, which makes it easy to compare companies. Two simple ratios cover most needs.',
  sections: [
    {h: 'Current ratio', blocks: [
      {p: 'The **current ratio** is current assets divided by current liabilities. A ratio of 2 means the company has $2 of short-term assets for each $1 of bills due within a year.'},
      {p: 'A ratio below 1 means short-term bills are larger than short-term assets. That can be fine for some businesses, as you saw with fast-food chains, but for most it is worth a closer look. A very high ratio is not perfect either: it can mean cash or stock is sitting idle instead of being put to work.'}
    ]},
    {h: 'Quick ratio', blocks: [
      {p: 'Inventory can be slow to sell, and might have to be sold cheaply in a hurry. The **quick ratio** leaves it out: cash plus receivables (plus short-term investments) divided by current liabilities. It asks whether the company could pay its bills without selling stock.'},
      {calc: {title: 'Worked example: current and quick ratios (fictional)', given: ['Cash: $30M. Receivables: $40M. Inventory: $50M.', 'Current liabilities: $60M.'], steps: ['Current ratio: (30 + 40 + 50) ÷ 60 = 2.0.', 'Quick ratio: (30 + 40) ÷ 60 ≈ 1.17.'], result: 'Even without selling inventory, the company covers its bills.'}},
      chk('Current assets: $120M, with $50M inventory. Current liabilities: $60M. What is the quick ratio?', '1.2', ['2.0', '0.8', '2.8'], ['2.0 is the current ratio, which keeps inventory.', '0.8 would mean the bills are not covered.', '2.8 adds inventory again instead of removing it.'], 'Remove inventory: (120 − 50) ÷ 60 ≈ 1.17, about 1.2.')
    ]}
  ],
  terms: [['Current ratio', 'Current assets divided by current liabilities.'], ['Quick ratio', 'Cash, receivables and short-term investments divided by current liabilities.'], ['Liquidity', 'How easily a company can meet near-term bills.']],
  recap: ['Current ratio = current assets ÷ current liabilities.', 'Quick ratio leaves out inventory.', 'Below 1 calls for a closer look, depending on the business.'],
  sources: [SRC.finraStatements],
  quiz: [
    q('F', 'concept', 'What is the current ratio?', 'Current assets ÷ current liabilities', ['Revenue ÷ assets', 'Debt ÷ equity', 'Price ÷ earnings'], 'It compares short-term assets with bills due within a year.'),
    q('F', 'concept', 'What does the quick ratio leave out?', 'Inventory', ['Cash', 'Receivables', 'Current liabilities'], 'Inventory may be slow to sell, so it is excluded.'),
    c('A', 'Current assets are $120 million and current liabilities $60 million. What is the current ratio?', 'ratio', [120, 60], 'num1', [0.5, 60, 180], ok => `Divide current assets by current liabilities: 120 ÷ 60 = ${ok}.`),
    c('A', 'Cash is $30M, receivables $40M, current liabilities $60M. What is the quick ratio?', 'ratio', [70, 60], 'num1', [0.9, 10, 2], ok => `Add cash and receivables, then divide: 70 ÷ 60 ≈ ${ok}.`),
    q('A', 'scenario', 'A firm’s current ratio is 2.5 but its quick ratio is 0.6. What stands out?', 'It relies on inventory', ['It holds far too much cash', 'It has no bills', 'It has no stock'], 'Most short-term assets are stock that must be sold to pay bills.'),
    q('A', 'scenario', 'A burger chain’s current ratio is 0.7. Is that always a warning?', 'Not for that business', ['Yes, it is always a warning', 'It means bankruptcy', 'It means no sales'], 'Fast-food chains collect cash at once and pay suppliers later.'),
    q('N', 'reasoning', 'Why can a very high current ratio be a problem?', 'Cash may sit idle', ['It means no assets', 'It means huge debt', 'It means no customers'], 'Too much in cash or stock can mean resources are not being used well.'),
    q('N', 'reasoning', 'Why is inventory left out of the quick ratio?', 'It may sell slowly or cheaply', ['It never counts as an asset at all', 'It is always worthless', 'It counts as debt'], 'In a hurry, stock may fetch less than its book value.')
  ]
},
{
  title: 'Interest Coverage', level: 'Applied', minutes: 6,
  objectives: ['Calculate interest coverage.', 'Explain what low coverage means.', 'Connect coverage to the risk of debt.'],
  intro: 'Debt is only dangerous when a company struggles to pay the interest. Interest coverage shows how comfortably profits cover that cost, and it is one of the first numbers lenders look at.',
  sections: [
    {h: 'How many times over', blocks: [
      {p: '**Interest coverage** is operating income divided by interest expense. It tells you how many times over the business could pay its interest from its operating profit.'},
      {calc: {title: 'Worked example: interest coverage (fictional)', given: ['Operating income: $60 million.', 'Interest expense: $8 million.'], steps: ['Coverage: 60 ÷ 8 = 7.5 times.'], result: 'Operating profit covers interest 7.5 times over.'}},
      {p: 'Higher is safer. If coverage is 7.5, operating income could fall a lot before interest became hard to pay.'}
    ]},
    {h: 'When coverage gets thin', blocks: [
      {p: 'Coverage near 1 means almost all operating profit goes to interest, leaving little room for a bad year. Below 1 means operating profit does not even cover interest, so the company must use cash reserves or borrow more.'},
      {p: 'Watch the trend as well as the level. Coverage that falls year after year, because profits drop or debt grows, is a warning even if today’s number still looks fine. Rising interest rates can also squeeze coverage when a company refinances its debt.'},
      chk('Operating income is $10M and interest $8M. What does coverage of 1.25 mean?', 'Little room for a bad year', ['Very safe', 'No debt at all', 'Interest is unpaid'], ['Coverage of 1.25 is thin, not very safe.', 'Interest of $8M means there is debt.', 'Coverage above 1 means interest can be paid for now.'], 'Most operating profit goes to interest, so a small drop could cause trouble.')
    ]}
  ],
  terms: [['Interest coverage', 'Operating income divided by interest expense.'], ['Refinancing', 'Replacing old debt with new debt, often at a new rate.'], ['Thin coverage', 'Profit only just covering interest.']],
  recap: ['Coverage = operating income ÷ interest expense.', 'Higher is safer; near or below 1 is risky.', 'Watch the trend and rising rates.'],
  sources: [SRC.finraStatements],
  quiz: [
    q('F', 'concept', 'What is interest coverage?', 'Operating income ÷ interest', ['Interest paid ÷ total revenue each year', 'Debt ÷ equity', 'Cash ÷ assets'], 'It shows how many times profit covers interest.'),
    q('F', 'concept', 'What does coverage below 1 mean?', 'Profit doesn’t cover interest', ['The firm has no debt', 'Interest is tiny', 'Profit is huge'], 'Operating income is smaller than the interest bill.'),
    c('A', 'Operating income is $60 million and interest expense $8 million. What is interest coverage?', 'ratio', [60, 8], 'num1', [0.1, 52, 68], ok => `Divide operating income by interest: 60 ÷ 8 = ${ok} times.`),
    c('A', 'Operating income is $10 million and interest expense $8 million. What is interest coverage?', 'ratio', [10, 8], 'num1', [0.8, 2, 18], ok => `Divide operating income by interest: 10 ÷ 8 ≈ ${ok} times.`),
    q('A', 'scenario', 'Coverage fell from 9 to 3 over four years. What should Rosa note?', 'Debt risk is rising', ['Debt risk is falling', 'Nothing changed', 'Taxes fell'], 'Falling coverage means less room to pay interest.'),
    q('A', 'scenario', 'A firm must refinance its debt as rates rise. What may happen to coverage?', 'It may fall', ['It must rise', 'It stays fixed', 'It disappears'], 'Higher rates mean higher interest, which lowers coverage.'),
    q('N', 'reasoning', 'Why do lenders care about interest coverage?', 'It shows ability to pay', ['It sets the share price', 'It counts customers', 'It measures inventory'], 'Coverage shows how safely profit can meet interest payments.'),
    q('N', 'reasoning', 'Why can coverage look fine but still worry you?', 'It may be falling fast', ['It is never reported by firms', 'It ignores interest', 'It is always 10'], 'A steady decline warns of trouble before the level looks bad.')
  ]
},
{
  title: 'Asset Turnover', level: 'Applied', minutes: 6,
  objectives: ['Calculate asset turnover.', 'Explain what it says about efficiency.', 'Compare turnover across business types.'],
  intro: 'Some companies sell a lot with few assets; others need huge factories for every dollar of sales. Asset turnover measures how hard a company’s assets work to bring in revenue.',
  sections: [
    {h: 'Sales per dollar of assets', blocks: [
      {p: '**Asset turnover** is revenue divided by total assets. A turnover of 2 means the company brings in $2 of sales for every $1 of assets.'},
      {calc: {title: 'Worked example: asset turnover (fictional)', given: ['Revenue: $800 million.', 'Total assets: $400 million.'], steps: ['Asset turnover: 800 ÷ 400 = 2.0.'], result: 'Each dollar of assets supports $2 of sales.'}},
      {p: 'Rising turnover usually means the company is getting more from what it owns. Falling turnover can mean it bought assets that are not yet producing, or that sales are slowing. Look at what changed: the sales line, the assets line, or both.'}
    ]},
    {h: 'Different models, different turnover', blocks: [
      {p: 'Discount retailers and grocers often have high turnover with thin margins: they sell a lot, quickly, with modest stores. Utilities and telecoms have low turnover with higher margins: they need huge networks but earn steady prices.'},
      {p: 'Neither model is better. What matters is the combination of turnover and margin. A business can do well with either, but it struggles if both are low. A later lesson shows that margin times turnover gives ROA, which explains how two very different businesses can earn similar returns.'},
      chk('Revenue is $800M and total assets $400M. What is asset turnover?', '2.0', ['0.5', '400', '1,200'], ['0.5 divides assets by revenue, the wrong way round.', '400 subtracts one figure from the other.', '1,200 adds the two figures together.'], 'Divide revenue by total assets: 800 ÷ 400 = 2.0.')
    ]}
  ],
  terms: [['Asset turnover', 'Revenue divided by total assets.'], ['High-turnover model', 'Selling a lot with few assets, often at thin margins.'], ['Capital-intensive', 'Needing large investment in assets to operate.']],
  recap: ['Asset turnover = revenue ÷ total assets.', 'Higher means assets work harder.', 'Compare within an industry; business models differ.'],
  sources: [SRC.finraStatements],
  quiz: [
    q('F', 'concept', 'What is asset turnover?', 'Revenue ÷ total assets', ['Net profit ÷ shareholders’ equity', 'Debt ÷ assets', 'Cash ÷ sales'], 'It shows how much revenue each dollar of assets supports.'),
    q('F', 'concept', 'What does rising asset turnover usually mean?', 'Assets are working harder', ['Debt is rising faster than sales', 'Profit is falling', 'Shares are rising'], 'More sales from the same assets shows better use of them.'),
    c('A', 'Revenue is $800 million and total assets $400 million. What is asset turnover?', 'ratio', [800, 400], 'num1', [0.5, 400, 1200], ok => `Divide revenue by total assets: 800 ÷ 400 = ${ok}.`),
    c('A', 'A utility has revenue of $300 million and assets of $1,000 million. What is its asset turnover?', 'ratio', [300, 1000], 'num1', [3.3, 700, 30], ok => `Divide revenue by total assets: 300 ÷ 1,000 = ${ok}.`),
    q('A', 'scenario', 'A discount store has high turnover and thin margins. Is that a bad model?', 'No, it’s a common model', ['Yes, thin margins are always bad', 'It means fraud', 'It means no sales'], 'Selling high volume with modest assets can earn good returns.'),
    q('A', 'scenario', 'Turnover fell after a firm built a new factory not yet running. Is that alarming?', 'Not yet; check later', ['Yes, the firm is failing', 'It means no assets', 'It means no debt'], 'New assets add to the total before they produce sales.'),
    q('N', 'reasoning', 'Why can a telecom have low turnover and still do well?', 'Higher margins make up for it', ['It has no assets on its books', 'It pays no tax', 'It sells nothing'], 'Steady prices on big networks can offset slow asset turnover.'),
    q('N', 'reasoning', 'Why compare turnover only with similar firms?', 'Asset needs differ by model', ['Turnover is always 1', 'Revenue is never reported', 'Assets are always equal'], 'Grocers and utilities need very different amounts of assets.')
  ]
},
{
  title: 'Inventory Turnover and Days', level: 'Applied', minutes: 7,
  objectives: ['Calculate inventory turnover.', 'Turn it into days of inventory.', 'Spot stock moving more slowly.'],
  intro: 'For any company that sells goods, how fast stock moves off the shelves matters. Slow-moving stock ties up cash and risks going out of date. Two simple measures show the speed.',
  sections: [
    {h: 'How often stock is sold', blocks: [
      {p: '**Inventory turnover** is cost of goods sold divided by inventory. It shows roughly how many times the company sells through its stock in a year. We use cost of goods sold, not revenue, because inventory is recorded at cost.'},
      {calc: {title: 'Worked example: inventory turnover (fictional)', given: ['Cost of goods sold: $480 million.', 'Inventory: $60 million.'], steps: ['Inventory turnover: 480 ÷ 60 = 8 times.', 'Days of inventory: 365 ÷ 8 ≈ 46 days.'], result: 'Stock sits on the shelves for about 46 days on average.'}}
    ]},
    {h: 'Days are easier to picture', blocks: [
      {p: 'Dividing 365 by turnover gives **days of inventory**: the average number of days an item waits before it is sold. A grocer might turn stock in a couple of weeks, while a furniture maker might take months. Both can be normal for their business, so compare with similar companies.'},
      {p: 'What matters is the change. If days of inventory climb from 46 to 70 while sales are flat, goods are selling more slowly. The company may have to cut prices to clear them, which hurts margins. Old stock can also go out of date and need writing down.'},
      chk('Inventory turnover is 8. About how many days does stock wait?', '46 days', ['8 days', '365 days', '2,920 days'], ['8 is the turnover, not days.', '365 days would mean turnover of 1.', '2,920 multiplies instead of dividing.'], 'Divide 365 by turnover: 365 ÷ 8 ≈ 46 days.')
    ]}
  ],
  terms: [['Inventory turnover', 'Cost of goods sold divided by inventory.'], ['Days of inventory', '365 divided by inventory turnover.'], ['Slow-moving stock', 'Goods that take longer than usual to sell.']],
  recap: ['Inventory turnover = cost of goods sold ÷ inventory.', 'Days of inventory = 365 ÷ turnover.', 'Rising days with flat sales is a warning.'],
  sources: [SRC.finraStatements],
  quiz: [
    q('F', 'concept', 'Why use cost of goods sold for inventory turnover?', 'Inventory is recorded at cost', ['It is always the larger number', 'Revenue is secret', 'It removes taxes'], 'Matching cost with cost gives a fair measure.'),
    q('F', 'concept', 'What do days of inventory show?', 'How long stock waits to sell', ['How long staff work', 'Days until payday', 'Days to file taxes'], 'It is the average time goods sit before being sold.'),
    c('A', 'Cost of goods sold is $480 million and inventory $60 million. What is inventory turnover?', 'ratio', [480, 60], 'num1', [0.1, 420, 540], ok => `Divide cost of goods sold by inventory: 480 ÷ 60 = ${ok} times.`),
    c('A', 'Inventory turnover is 5 times a year. How many days of inventory is that?', 'ratio', [365, 5], 'num1', [5, 1825, 360], ok => `Divide 365 by turnover: 365 ÷ 5 = ${ok} days.`),
    q('A', 'scenario', 'Days of inventory rose from 46 to 70 while sales were flat. What does it suggest?', 'Goods sell more slowly', ['Goods are selling much faster now', 'Prices doubled', 'Debt was repaid'], 'Stock waiting longer with no sales growth means slower selling.'),
    q('A', 'scenario', 'A grocer holds stock 12 days; a furniture maker 90. Is the furniture maker failing?', 'Not necessarily', ['Yes, clearly', 'It means fraud', 'It means no sales'], 'Different products naturally move at different speeds.'),
    q('N', 'reasoning', 'Why can slow-moving stock hurt margins?', 'Prices may need cutting', ['Taxes rise on goods held longer', 'Shares split', 'Debt vanishes'], 'Clearing old stock often means selling at a discount.'),
    q('N', 'reasoning', 'Why does faster inventory turnover help cash?', 'Less money sits in stock', ['It adds new debt to the firm', 'It raises costs', 'It lowers sales'], 'Selling stock quickly turns it into cash sooner.')
  ]
},
{
  title: 'Collecting from Customers', level: 'Analytical', minutes: 7,
  objectives: ['Calculate days sales outstanding.', 'Explain what slower collection means.', 'Link collection speed to cash flow.'],
  intro: 'A sale only turns into cash when the customer pays. Days sales outstanding measures how long that takes on average, and a sudden change can warn you about trouble before profits do.',
  sections: [
    {h: 'Days to get paid', blocks: [
      {p: '**Days sales outstanding (DSO)** estimates how many days, on average, customers take to pay. Divide receivables by revenue, then multiply by 365.'},
      {calc: {title: 'Worked example: DSO (fictional)', given: ['Receivables: $40 million.', 'Yearly revenue: $400 million.'], steps: ['Share of a year’s sales unpaid: 40 ÷ 400 = 0.1.', 'DSO: 0.1 × 365 = 36.5 days.'], result: 'Customers take about 36 days to pay, on average.'}},
      {p: 'Many businesses give customers 30 to 60 days to pay, so a DSO in that range is common. Shops paid at the till have almost no receivables at all.'}
    ]},
    {h: 'What changes in DSO tell you', blocks: [
      {p: 'If DSO rises from 36 to 55 days, customers are paying more slowly, or the company is offering easier terms to win sales. Either way, more cash is stuck in unpaid bills.'},
      {p: 'A rising DSO can also be a warning about how sales are recorded. If a company pushes extra goods onto customers near the end of a period, sales and receivables both jump, but the cash may never come. Compare DSO with operating cash flow; if both point the wrong way, read the notes.'},
      chk('Receivables are $40M and yearly revenue $400M. What is DSO?', '36.5 days', ['10 days', '3,650 days', '365 days'], ['10 is the revenue-to-receivables ratio, not days.', '3,650 multiplies by 365 the wrong way round.', '365 days would mean a whole year unpaid.'], 'Divide receivables by revenue, then multiply by 365: 0.1 × 365 = 36.5.')
    ]}
  ],
  terms: [['Days sales outstanding (DSO)', 'Receivables ÷ revenue × 365.'], ['Payment terms', 'How long customers are given to pay.'], ['Channel stuffing', 'Pushing extra goods to customers to boost reported sales.']],
  recap: ['DSO = receivables ÷ revenue × 365.', 'Rising DSO means slower collection or looser terms.', 'Check DSO against operating cash flow.'],
  sources: [SRC.finraStatements, SRC.read10k],
  quiz: [
    q('F', 'concept', 'What does days sales outstanding estimate?', 'Days customers take to pay', ['Days to make a product', 'Days stock waits', 'Days to file a report'], 'DSO measures the average time to collect from customers.'),
    q('F', 'concept', 'Why do shops paid at the till have almost no receivables?', 'Customers pay at once', ['They give customers long terms', 'They sell nothing', 'They have no cash'], 'Cash and card sales are collected immediately.'),
    c('A', 'Receivables are $40 million and yearly revenue $400 million. What is DSO in days?', 'ratio', [14600, 400], 'num1', [10, 3650, 365], ok => `Receivables ÷ revenue × 365: 40 ÷ 400 × 365 = ${ok} days.`),
    c('A', 'Receivables are $60 million and yearly revenue $365 million. What is DSO in days?', 'ratio', [21900, 365], 'num1', [6.1, 0.2, 305], ok => `Receivables ÷ revenue × 365: 60 ÷ 365 × 365 = ${ok} days.`),
    q('A', 'scenario', 'DSO rose from 36 to 55 days. What might be happening?', 'Customers pay more slowly', ['Customers are paying much faster', 'Sales stopped', 'Debt was repaid'], 'More days to collect means slower payment or looser terms.'),
    q('A', 'scenario', 'Sales and receivables both jumped in the last week of the year. What should Max check?', 'Whether cash follows', ['Only the logo', 'Nothing', 'The share count'], 'A late rush of sales that never turns into cash is a red flag.'),
    q('N', 'reasoning', 'Why is rising DSO a cash flow concern?', 'More cash is stuck', ['It adds extra revenue', 'It lowers taxes', 'It removes debt'], 'Unpaid bills mean sales are not yet cash.'),
    q('N', 'reasoning', 'Why compare DSO with operating cash flow?', 'Both show if sales become cash', ['They are identical', 'One is illegal', 'Cash ignores sales'], 'Rising DSO and weak cash flow together point to collection problems.')
  ]
},
{
  title: 'Breaking Down Return on Equity', level: 'Analytical', minutes: 8,
  objectives: ['Split ROE into margin, turnover and leverage.', 'Find what drives a company’s ROE.', 'Compare two firms with the same ROE.'],
  intro: 'Two companies can both earn a 15% return on equity for completely different reasons. Splitting ROE into three simple parts shows whether it comes from profit, efficiency or debt.',
  sections: [
    {h: 'Three parts multiplied', blocks: [
      {p: 'ROE can be written as three ratios multiplied together. **Net margin** (net income ÷ revenue) shows profitability. **Asset turnover** (revenue ÷ assets) shows efficiency. The **equity multiplier** (assets ÷ equity) shows leverage: the higher it is, the more debt is used.'},
      {p: 'Multiply them and revenue and assets cancel out, leaving net income ÷ equity, which is ROE. This breakdown is often called the **DuPont analysis**, after the company that popularized it.'},
      {calc: {title: 'Worked example: ROE in three parts (fictional)', given: ['Net margin: 5%.', 'Asset turnover: 1.5.', 'Equity multiplier: 2.0.'], steps: ['ROE: 5% × 1.5 × 2.0 = 15%.'], result: 'Modest margins, decent turnover and moderate debt combine to a 15% ROE.'}}
    ]},
    {h: 'Same ROE, different stories', blocks: [
      {p: 'Firm A has a 15% margin, turnover of 0.5 and a multiplier of 2.0: ROE 15%. Firm B has a 3% margin, turnover of 2.5 and a multiplier of 2.0: also 15%. Firm A earns a lot on each sale; Firm B sells a lot.'},
      {p: 'Now imagine Firm C with a 3% margin, turnover of 1.0 and a multiplier of 5.0: ROE 15% again, but mostly from debt. Of the three, C is the riskiest, even though the headline number is the same. The breakdown shows you that at a glance.'},
      chk('A firm has a 3% margin, turnover of 1.0 and multiplier of 5.0. What mostly drives its ROE?', 'Debt', ['High margins', 'Fast turnover', 'Low debt'], ['A 3% margin is thin.', 'Turnover of 1.0 is ordinary.', 'A multiplier of 5.0 means heavy debt, not low debt.'], 'A high equity multiplier means borrowing supplies most of the return.')
    ]}
  ],
  terms: [['Net margin', 'Net income divided by revenue.'], ['Equity multiplier', 'Total assets divided by equity, a measure of leverage.'], ['DuPont analysis', 'Splitting ROE into margin, turnover and leverage.']],
  recap: ['ROE = net margin × asset turnover × equity multiplier.', 'The parts show profit, efficiency and leverage.', 'Same ROE can hide very different risks.'],
  sources: [SRC.finraStatements, SRC.finStatements],
  quiz: [
    q('F', 'concept', 'What does the equity multiplier measure?', 'Leverage', ['Profitability', 'Efficiency', 'Liquidity'], 'Assets ÷ equity rises as a company uses more debt.'),
    q('F', 'concept', 'Which three parts multiply to give ROE?', 'Margin, turnover, multiplier', ['Price, shares, sales', 'Cash, debt, tax', 'Assets, stock, staff'], 'Net margin × asset turnover × equity multiplier equals ROE.'),
    c('A', 'Net margin is 5%, asset turnover 1.5 and equity multiplier 2.0. What is ROE?', 'product', [5, 1.5, 2], 'pct1', [8.5, 7.5, 3.3], ok => `Multiply the three parts: 5% × 1.5 × 2.0 = ${ok}.`),
    c('A', 'Total assets are $600 million and equity $200 million. What is the equity multiplier?', 'ratio', [600, 200], 'num1', [0.3, 400, 800], ok => `Divide total assets by equity: 600 ÷ 200 = ${ok}.`),
    q('A', 'scenario', 'Two firms each have 15% ROE. One has a 15% margin, one a 3% margin. How can both be 15%?', 'Turnover or debt differ', ['It’s impossible', 'They have the same costs', 'Margins don’t matter'], 'A thin margin can be offset by faster turnover or more leverage.'),
    q('A', 'scenario', 'A firm’s ROE rose only because its equity multiplier jumped. What changed?', 'It took on more debt', ['Its profit margins improved', 'Turnover improved', 'Taxes fell'], 'A higher multiplier means more assets funded by debt.'),
    q('N', 'reasoning', 'Why is ROE driven by debt riskier than ROE from margins?', 'Debt must be repaid', ['Margins are illegal', 'Debt raises sales', 'Margins vary less'], 'Interest and repayments are due even when business slows.'),
    q('N', 'reasoning', 'Why break ROE into parts at all?', 'To see what drives it', ['To make the ROE figure bigger', 'To remove debt', 'To avoid taxes'], 'The parts reveal whether returns come from profit, efficiency or debt.')
  ]
},
{
  title: 'A Ratio Scorecard', level: 'Analytical', minutes: 8,
  objectives: ['Build a simple scorecard from several ratios.', 'Compare a company with a peer.', 'Write a short, balanced verdict.'],
  intro: 'No single ratio tells the whole story. A short scorecard, a handful of ratios from each family side by side, gives a quick and fair picture of how a business is performing.',
  sections: [
    {h: 'Pick one or two from each family', blocks: [
      {p: 'A useful scorecard has about six ratios: net margin and ROE for profitability, the current ratio for liquidity, debt-to-equity and interest coverage for leverage, and asset turnover for efficiency. Put the company next to a similar peer and next to its own last year.'},
      {table: {head: ['Ratio (fictional)', 'Northway', 'Peer', 'Northway last year'], rows: [['Net margin', '8%', '6%', '9%'], ['ROE', '18%', '12%', '17%'], ['Current ratio', '1.1', '1.6', '1.4'], ['Debt-to-equity', '1.4', '0.6', '1.0'], ['Interest coverage', '4.0', '12.0', '6.0'], ['Asset turnover', '1.0', '1.0', '1.0']]}}
    ]},
    {h: 'From numbers to a verdict', blocks: [
      {p: 'Northway looks more profitable than its peer: a higher margin and ROE. But look closer. Its margin slipped from 9% to 8%, while ROE rose. That rise came from more debt: debt-to-equity jumped from 1.0 to 1.4, and coverage fell from 6 to 4. Its current ratio also dropped.'},
      {p: 'A balanced verdict: Northway is profitable, but its higher return is increasingly borrowed. It is less able to handle a bad year than its peer. That is the kind of short, honest summary a scorecard should produce.'},
      chk('Northway’s ROE rose while its margin fell. What explains it?', 'More debt', ['Higher margins', 'Faster turnover', 'Lower debt'], ['Margins fell, from 9% to 8%.', 'Turnover stayed at 1.0.', 'Debt-to-equity rose, not fell.'], 'With margin down and turnover flat, rising leverage lifted ROE.')
    ]}
  ],
  terms: [['Scorecard', 'A short table of key ratios side by side.'], ['Peer comparison', 'Comparing ratios with a similar company.'], ['Verdict', 'A brief, balanced conclusion from the numbers.']],
  recap: ['Use one or two ratios from each family.', 'Compare with a peer and with last year.', 'Look for what drives changes, then sum up.'],
  sources: [SRC.finraStatements, SRC.read10k],
  quiz: [
    q('F', 'concept', 'Why use several ratios instead of one?', 'One ratio misses the story', ['Ratios are always equal', 'One ratio is illegal', 'More ratios lower risk'], 'Each family shows a different side of performance.'),
    q('F', 'concept', 'What two comparisons make a scorecard useful?', 'A peer and last year', ['The CEO and the logo', 'Price and volume', 'Taxes and wages'], 'Peers show relative strength; last year shows direction.'),
    c('A', 'Northway’s coverage fell from 6.0 to 4.0. What is the change in percent?', 'pctChange', [6, 4], 'pct1', [-50, 33.3, -2], ok => `Divide the 2-point fall by 6: −2 ÷ 6 = ${ok}.`),
    c('A', 'Net margin is 8%, asset turnover 1.0 and equity multiplier 2.25. What is ROE?', 'product', [8, 1, 2.25], 'pct1', [11.3, 10.3, 3.6], ok => `Multiply the three parts: 8% × 1.0 × 2.25 = ${ok}.`),
    q('A', 'scenario', 'A firm beats its peer on ROE but has double the debt. What is fair to say?', 'Higher return, more risk', ['It is clearly the better firm', 'Clearly failing', 'No difference'], 'Extra debt boosts returns but makes bad years harder.'),
    q('A', 'scenario', 'Every ratio improved on last year and beats the peer. What is a fair verdict?', 'Strong and improving', ['Weak and slipping', 'Too risky to judge', 'Nothing to note'], 'Better than both its past and a peer is a clearly positive sign.'),
    q('N', 'reasoning', 'Why can a rising ROE hide weakening business?', 'Debt may be driving it', ['ROE ignores debt', 'ROE is always fake', 'Margins never change'], 'Leverage can lift ROE even as margins fall.'),
    q('N', 'reasoning', 'Why keep the verdict short and balanced?', 'It notes strengths and risks', ['Long ones are illegal', 'Ratios are enough alone', 'Risks never matter'], 'A clear summary helps you remember both sides of the picture.')
  ]
}
];

const exam = [
  x(1, 'F', 'concept', 'Which ratio family asks how well assets are used?', 'Efficiency', ['Liquidity', 'Leverage', 'Profitability'], 'Efficiency ratios such as asset turnover show how hard assets work.'),
  x(1, 'N', 'reasoning', 'Why is comparing a bank’s ratios with a retailer’s misleading?', 'Their businesses differ', ['Banks never report', 'Retailers have no assets', 'Ratios are equal'], 'Different industries have very different normal ratios.'),
  xc(2, 'A', 'Net income is $45 million and equity $300 million. What is ROE?', 'pctOf', [45, 300], 'pct1', [6.7, 255, 45], ok => `Divide net income by equity: 45 ÷ 300 = ${ok}.`),
  x(2, 'N', 'reasoning', 'Why can buybacks raise ROE without a better business?', 'They shrink equity', ['They raise sales', 'They cut costs', 'They lower taxes'], 'Less equity means the same profit gives a higher ROE.'),
  xc(3, 'A', 'Net income is $20 million and total assets $400 million. What is ROA?', 'pctOf', [20, 400], 'pct1', [20, 0.5, 2], ok => `Divide net income by total assets: 20 ÷ 400 = ${ok}.`),
  x(3, 'F', 'concept', 'What does a big gap between ROE and ROA suggest?', 'Heavy use of debt', ['No debt', 'No profit', 'No assets'], 'Debt funds assets, lifting ROE above ROA.'),
  xc(4, 'A', 'Current assets are $90 million and current liabilities $60 million. What is the current ratio?', 'ratio', [90, 60], 'num1', [0.7, 30, 150], ok => `Divide current assets by current liabilities: 90 ÷ 60 = ${ok}.`),
  x(4, 'F', 'concept', 'Which asset does the quick ratio exclude?', 'Inventory', ['Cash', 'Receivables', 'Short-term investments'], 'Inventory is left out because it may be slow to sell.'),
  xc(5, 'A', 'Operating income is $36 million and interest expense $9 million. What is interest coverage?', 'ratio', [36, 9], 'num1', [0.3, 27, 45], ok => `Divide operating income by interest: 36 ÷ 9 = ${ok} times.`),
  x(5, 'N', 'reasoning', 'Why can rising interest rates hurt coverage?', 'Interest costs go up', ['Sales always fall', 'Debt disappears', 'Taxes vanish'], 'Refinancing at higher rates raises interest expense.'),
  xc(6, 'A', 'Revenue is $900 million and total assets $600 million. What is asset turnover?', 'ratio', [900, 600], 'num1', [0.7, 300, 1500], ok => `Divide revenue by total assets: 900 ÷ 600 = ${ok}.`),
  x(6, 'A', 'scenario', 'A grocer has turnover of 3 and a 2% margin. What model is that?', 'High volume, thin margin', ['Low volume, high margin', 'No sales at all', 'Mostly debt'], 'Selling a lot with modest assets is typical for grocers.'),
  xc(7, 'A', 'Inventory turnover is 10 times a year. How many days of inventory is that?', 'ratio', [365, 10], 'num1', [10, 3650, 355], ok => `Divide 365 by turnover: 365 ÷ 10 = ${ok} days.`),
  x(7, 'N', 'reasoning', 'Why do rising inventory days worry analysts?', 'Goods may need discounting', ['Sales are booming', 'Debt was repaid', 'Prices rose'], 'Slow-moving stock often has to be sold cheaply.'),
  x(8, 'F', 'concept', 'How is days sales outstanding calculated?', 'Receivables ÷ revenue × 365', ['Revenue ÷ receivables', 'Inventory ÷ sales', 'Cash ÷ debt × 12'], 'It converts unpaid bills into days of sales.'),
  x(8, 'A', 'scenario', 'DSO jumped but sales were flat. What should Ivy check?', 'Collection and cash flow', ['Only the logo', 'The share count', 'Nothing'], 'Slower collection may mean customers are struggling to pay.'),
  xc(9, 'A', 'Net margin is 10%, asset turnover 0.8 and equity multiplier 2.5. What is ROE?', 'product', [10, 0.8, 2.5], 'pct1', [13.3, 8, 25], ok => `Multiply the three parts: 10% × 0.8 × 2.5 = ${ok}.`),
  x(9, 'N', 'reasoning', 'Two firms have equal ROE. Which is riskier?', 'The one with a higher multiplier', ['The one with higher margins', 'The one with less debt', 'They are equally risky'], 'A higher equity multiplier means more reliance on debt.'),
  x(10, 'A', 'scenario', 'A firm’s margins and coverage fell, but ROE rose. What is the best read?', 'Returns are more borrowed', ['Business is stronger', 'Debt fell', 'Nothing changed'], 'Rising leverage lifted ROE while the business weakened.'),
  x(10, 'N', 'reasoning', 'Why compare a company with both a peer and its own past?', 'To see level and direction', ['To avoid all risk', 'To set the price', 'To find the CEO'], 'Peers show how good it is; its past shows where it is heading.')
];

module.exports = {unit: 27, tier: 'compact', status: 'complete', title: 'Financial Ratios and Business Performance', lessons, exam, sources: SRC};
