/* Unit 30: Evaluating a Company's Financial Health (compact tier, plain-language standard).
   Facts checked 2026-12-10 against sources already verified for earlier units:
   - The balance sheet lists assets, liabilities and equity; the cash flow statement shows cash from operating,
     investing and financing activities; notes explain items such as debt (Investor.gov / SEC, Beginners' Guide to
     Financial Statements; FINRA, Understanding Financial Statements).
   - The 10-K includes audited statements, risk factors and management's discussion of liquidity and capital
     resources (Investor.gov, How to Read a 10-K).
   Measures used here (runway, net debt, debt-to-cash-flow, maturities, stress tests) are simple arithmetic on
   statement figures. All companies and numbers are fictional. */
const {pick} = require('./sources');
const {q, x, c, xc, chk} = require('./compact');
const SRC = pick('finStatements', 'read10k', 'finraStatements');

const lessons = [
{
  title: 'What Financial Health Means', level: 'Foundational', minutes: 6,
  objectives: ['Define financial health in plain terms.', 'Name the three questions it answers.', 'Know which statements to use.'],
  intro: 'A company can be growing and popular and still run into trouble if it cannot pay its bills. Financial health is about staying power: can the business pay what it owes and keep going through a rough patch?',
  sections: [
    {h: 'Three questions', blocks: [
      {p: '**Financial health** describes how well a company can meet its obligations and keep operating. It comes down to three questions. Can it pay its bills over the next year? Can it carry its debt over the long run? Could it survive a bad year without running out of cash?'},
      {table: {head: ['Question', 'Where to look'], rows: [['Pay bills this year?', 'Balance sheet: cash and current items'], ['Carry its debt?', 'Balance sheet and debt notes'], ['Survive a bad year?', 'Cash flow statement and cost structure']]}}
    ]},
    {h: 'Health is not the same as profit', blocks: [
      {p: 'A profitable company can still be fragile if it has huge debts due soon. A company losing money can be fairly safe if it has years of cash in the bank. That is why you look at health separately from profit.'},
      {p: 'Healthy companies have choices. They can keep investing when times are hard, buy weaker rivals cheaply, and avoid raising money on bad terms. Fragile companies may be forced to sell assets, cut useful spending, or issue new shares at low prices, which shrinks existing owners’ slice.'},
      chk('A firm earns a profit but owes a huge loan next month and has little cash. Is it healthy?', 'Not necessarily', ['Yes, profit proves it', 'Health ignores debt', 'Only sales matter'], ['Profit does not pay a big loan due next month.', 'Debt is central to financial health.', 'Sales alone cannot show whether bills can be paid.'], 'Health depends on cash and debt timing, not only on whether the firm earns a profit.')
    ]}
  ],
  terms: [['Financial health', 'How well a company can pay what it owes and keep operating.'], ['Staying power', 'The ability to survive a rough period.'], ['Obligation', 'Something the company must pay, such as a bill or loan.']],
  recap: ['Health asks: bills this year, debt long term, a bad year.', 'Profit and health are different things.', 'Healthy firms keep their options in hard times.'],
  sources: [SRC.finStatements, SRC.finraStatements],
  quiz: [
    q('F', 'concept', 'What does financial health mainly describe?', 'Ability to pay and keep going', ['How famous the brand is with shoppers', 'How fast prices rise', 'How many staff it has'], 'Health is about meeting obligations and surviving tough times.'),
    q('F', 'concept', 'Which statement best shows cash coming in and out?', 'Cash flow statement', ['The proxy statement for voting', 'Press release', 'Product catalog'], 'The cash flow statement tracks cash from operations, investing and financing.'),
    c('A', 'A firm has $30 million of cash and $12 million of bills due soon. How many times can cash cover them?', 'ratio', [30, 12], 'num1', [0.4, 18, 42], ok => `Divide cash by bills due: 30 ÷ 12 = ${ok} times.`),
    c('A', 'A firm owes $90 million and has $15 million of cash. What share of the debt could cash repay now?', 'pctOf', [15, 90], 'pct1', [600, 75, 83.3], ok => `Divide cash by debt: 15 ÷ 90 = ${ok}, so most of the debt would remain.`),
    q('A', 'scenario', 'A start-up loses money but has 6 years of cash. How fragile is it near term?', 'Fairly safe for now', ['About to fail', 'Certainly profitable', 'Cannot be judged'], 'Plenty of cash gives time, even without profits.'),
    q('A', 'scenario', 'In a downturn, a strong firm buys a weak rival cheaply. What made that possible?', 'Its financial strength', ['Luck alone, nothing else at all', 'Higher taxes', 'A stock split'], 'Healthy firms have cash and choices when others are forced to sell.'),
    q('N', 'reasoning', 'Why judge health separately from profit?', 'Profit can hide cash strain', ['Profit figures are always made up', 'Health ignores cash', 'They are identical'], 'Debt timing and cash can make a profitable firm fragile.'),
    q('N', 'reasoning', 'Why can a fragile firm hurt its owners even if it survives?', 'It may sell new shares cheaply', ['It must pay more tax than other firms', 'It can’t sell products', 'Its shares vanish'], 'Raising money on bad terms shrinks existing owners’ slice.')
  ]
},
{
  title: 'Cash Runway', level: 'Foundational', minutes: 6,
  objectives: ['Define cash burn and runway.', 'Calculate months of runway.', 'Know when runway matters most.'],
  intro: 'Young or struggling companies often spend more cash than they bring in. The key question is how long their money will last. That number is called the runway, and it is easy to work out.',
  sections: [
    {h: 'Burn and runway', blocks: [
      {p: '**Cash burn** is how much cash a company uses up each month when it spends more than it brings in. **Runway** is how many months the cash would last at that rate. Divide cash on hand by monthly burn.'},
      {table: {head: ['Fictional firm: Lumora Bio', 'Amount'], rows: [['Cash on hand', '$120 million'], ['Cash used per month (burn)', '$5 million'], ['Runway', '120 ÷ 5 = 24 months']]}},
      {p: 'You can estimate burn from the cash flow statement: add operating cash flow and capital spending, then divide the yearly total by 12.'}
    ]},
    {h: 'Reading the runway', blocks: [
      {p: 'A runway of several years gives a company time to reach its goals. A runway under a year or so means it will probably need to raise money soon, by borrowing or selling new shares. Selling new shares spreads ownership more thinly, called **dilution**.'},
      {p: 'Runway can change quickly. If burn rises because of new hiring, or cash falls after a costly purchase, the months left shrink. Check whether managers say how they plan to fund the business before the cash runs out; this is often covered in the yearly report’s discussion of liquidity.'},
      chk('Lumora has $120M and burns $5M a month. Burn rises to $8M. What is the new runway?', '15 months', ['24 months', '8 months', '40 months'], ['24 months used the old burn rate.', '8 months confuses burn with runway.', '40 months is far too long at this burn.'], 'Divide cash by the new burn: 120 ÷ 8 = 15 months, so the runway shrinks.')
    ]}
  ],
  terms: [['Cash burn', 'Cash used up each month when spending exceeds income.'], ['Runway', 'Months the cash would last at the current burn.'], ['Dilution', 'Spreading ownership more thinly by issuing new shares.']],
  recap: ['Runway = cash ÷ monthly burn.', 'Short runway often means raising money soon.', 'Rising burn shortens runway fast.'],
  sources: [SRC.finStatements, SRC.read10k],
  quiz: [
    q('F', 'concept', 'In plain words, what is a firm’s cash burn?', 'Cash used up each month', ['Yearly profit after all taxes', 'Cash in a fire', 'Tax paid'], 'Burn is the monthly cash outflow when spending beats income.'),
    q('F', 'concept', 'What does runway measure?', 'Months until cash runs out', ['Yearly sales growth for the firm', 'Distance to the airport', 'Share price growth'], 'Runway is cash on hand divided by the monthly burn.'),
    c('A', 'A firm has $60 million of cash and burns $4 million a month. How many months of runway?', 'ratio', [60, 4], 'num1', [240, 56, 6.7], ok => `Divide cash by burn: 60 ÷ 4 = ${ok} months.`),
    c('A', 'Yearly cash burn is $36 million. What is the monthly burn in millions?', 'ratio', [36, 12], 'num1', [432, 24, 4], ok => `Divide the yearly burn by 12 months: 36 ÷ 12 = ${ok} million.`),
    q('A', 'scenario', 'A firm has 9 months of runway and no profits. What is likely soon?', 'Raising new money', ['Record dividend payments', 'Lower taxes', 'A larger runway'], 'Short runway usually means borrowing or selling new shares.'),
    q('A', 'scenario', 'A firm sells many new shares to extend its runway. What happens to you?', 'Your slice is diluted', ['You receive free shares in it', 'Your shares double', 'Nothing changes'], 'More shares means each existing share owns a smaller part.'),
    q('N', 'reasoning', 'Why is runway most important for money-losing firms?', 'They rely on cash on hand', ['They pay no bills of any kind', 'They have no debt', 'They never raise money'], 'Without profits, the cash pile is what keeps them going.'),
    q('N', 'reasoning', 'Why can a costly purchase cut runway sharply?', 'Cash on hand falls', ['Monthly burn becomes zero', 'Sales double', 'Debt disappears'], 'Less cash at the same burn means fewer months left.')
  ]
},
{
  title: 'Net Debt', level: 'Foundational', minutes: 6,
  objectives: ['Define net debt.', 'Calculate it from the balance sheet.', 'Explain net cash.'],
  intro: 'Debt on its own does not tell the whole story. A company with large debts but even larger cash is in a very different position from one with the same debts and no cash. Net debt captures that difference.',
  sections: [
    {h: 'Debt minus cash', blocks: [
      {p: '**Net debt** is total borrowing minus cash and similar easy-to-sell investments. It shows how much debt would remain if the company used its cash to pay down what it owes. If cash is larger than debt, the company has **net cash**.'},
      {table: {head: ['Fictional firm', 'Debt', 'Cash', 'Net debt'], rows: [['Carrow Tools', '$500M', '$100M', '$400M'], ['Pell Media', '$500M', '$450M', '$50M'], ['Ostra Games', '$100M', '$300M', 'Net cash $200M']]}}
    ]},
    {h: 'Using net debt', blocks: [
      {p: 'Carrow and Pell owe the same amount, but Pell is far safer because its cash almost covers the debt. Ostra could repay all its borrowing and still have money left.'},
      {p: 'Find borrowing on the balance sheet, usually split into short-term debt and long-term debt, and include both. Some cash may be held abroad or set aside for a specific purpose, so read the notes. Net debt is a starting point; next you compare it with how much cash the business earns, which is the next lesson. A firm with net cash rarely faces a debt crisis, though it can still waste that cash. Net debt can change fast, so check it each year.'},
      chk('Debt is $250M and cash is $70M. What is net debt?', '$180M', ['$320M', '$70M', '$250M'], ['$320M adds cash instead of subtracting it.', '$70M is just the cash.', '$250M ignores the cash entirely.'], 'Subtract cash from debt: $250M − $70M = $180M of net debt.')
    ]}
  ],
  terms: [['Net debt', 'Total borrowing minus cash.'], ['Net cash', 'When cash is larger than total borrowing.'], ['Short-term debt', 'Borrowing due within a year.']],
  recap: ['Net debt = debt − cash.', 'Equal debt can mean very different risk.', 'Include short- and long-term debt; check the notes.'],
  sources: [SRC.finStatements, SRC.finraStatements],
  quiz: [
    q('F', 'concept', 'How do you find net debt?', 'Subtract cash from debt', ['Add all cash to total debt', 'Divide debt by sales', 'Multiply debt by two'], 'Net debt is total borrowing less cash and easy-to-sell investments.'),
    q('F', 'concept', 'What does net cash mean?', 'Cash exceeds debt', ['Debt exceeds cash', 'No cash at all', 'Profit after tax'], 'A net cash firm could repay all borrowing and have cash left.'),
    c('A', 'Debt is $800 million and cash is $150 million. What is net debt in millions?', 'diff', [800, 150], 'int', [950, 150, 5], ok => `Subtract cash from debt: 800 − 150 = ${ok} million.`),
    c('A', 'Short-term debt is $40 million and long-term debt $260 million. What is total debt in millions?', 'sum', [40, 260], 'int', [220, 260, 6], ok => `Add both kinds of debt: 40 + 260 = ${ok} million.`),
    q('A', 'scenario', 'Two firms each owe $500M. One has $450M cash, one has $100M. Which is safer?', 'The one with $450M cash', ['The one with $100M', 'They are equal', 'Neither has debt'], 'More cash leaves much less net debt, so the same borrowing is far lighter.'),
    q('A', 'scenario', 'Much of a firm’s cash is held abroad for local needs. What should you do?', 'Read the notes on it', ['Count that cash twice in totals', 'Ignore all debt', 'Assume it’s lost'], 'Cash that is hard to use may not fully offset debt.'),
    q('N', 'reasoning', 'Why is net debt more useful than debt alone?', 'It accounts for cash held', ['It ignores the cash the firm holds', 'It always equals zero', 'It measures sales'], 'Cash can pay down debt, so it changes the real burden.'),
    q('N', 'reasoning', 'Why include short-term debt in net debt?', 'It must be repaid soon', ['It never has to be repaid', 'It is a type of cash', 'It counts as profit'], 'Debt due within a year is still real borrowing, and often urgent.')
  ]
},
{
  title: 'Can Cash Flow Carry the Debt?', level: 'Applied', minutes: 7,
  objectives: ['Compare net debt with cash flow.', 'Estimate years to repay debt.', 'Judge whether a debt load is heavy.'],
  intro: 'Owing $400 million is a lot for a small shop and very little for a global giant. To judge whether debt is heavy, compare it with how much cash the business brings in each year.',
  sections: [
    {h: 'Years to repay', blocks: [
      {p: 'Divide net debt by yearly operating cash flow. The answer is roughly how many years the business would need to pay off its debt if every dollar of operating cash went to lenders. It is a rough guide, since real firms also need cash for equipment and owners.'},
      {table: {head: ['Fictional firm', 'Net debt', 'Operating cash flow', 'Years to repay'], rows: [['Carrow Tools', '$400M', '$200M', '2.0'], ['Brisa Hotels', '$900M', '$150M', '6.0'], ['Pell Media', '$50M', '$100M', '0.5']]}}
    ]},
    {h: 'What counts as heavy', blocks: [
      {p: 'Fewer years means a lighter load. Pell could clear its net debt in about six months of cash flow. Brisa would need about six years, leaving little room if business slows.'},
      {p: 'What is normal varies by industry. Utilities with steady customers often carry more debt comfortably than firms whose sales swing with the economy. So compare a company with its own history and with similar firms. Also check the trend: years to repay rising quickly is a warning even if the level still looks fine. Lenders watch this same figure closely.'},
      chk('Net debt is $600M and yearly operating cash flow is $200M. About how many years to repay?', '3 years', ['0.3 years', '800 years', '6 years'], ['0.3 divides cash flow by debt.', '800 adds the two figures.', '6 years doubles the right answer.'], 'Divide net debt by cash flow: 600 ÷ 200 = 3 years.')
    ]}
  ],
  terms: [['Debt-to-cash-flow', 'Net debt divided by yearly operating cash flow.'], ['Debt load', 'How heavy a company’s borrowing is for its size.'], ['Cyclical business', 'A business whose sales swing with the economy.']],
  recap: ['Divide net debt by operating cash flow for years to repay.', 'Fewer years means a lighter load.', 'Compare with peers and with the trend.'],
  sources: [SRC.finStatements, SRC.read10k],
  quiz: [
    q('F', 'concept', 'What does net debt ÷ operating cash flow estimate?', 'Years to repay the debt', ['Yearly profit after interest', 'Share count', 'Tax rate'], 'It shows roughly how many years of cash flow the debt equals.'),
    q('F', 'concept', 'Is a lower years-to-repay figure better?', 'Yes, it means less strain', ['No, a higher figure is safer', 'It never matters', 'Only for banks'], 'Fewer years means the debt is lighter relative to cash flow.'),
    c('A', 'Net debt is $900 million and operating cash flow $150 million. How many years to repay?', 'ratio', [900, 150], 'num1', [0.2, 750, 1050], ok => `Divide net debt by cash flow: 900 ÷ 150 = ${ok} years.`),
    c('A', 'Net debt is $50 million and operating cash flow $100 million. How many years to repay?', 'ratio', [50, 100], 'num1', [2, 50, 150], ok => `Divide net debt by cash flow: 50 ÷ 100 = ${ok} years.`),
    q('A', 'scenario', 'Years to repay rose from 2 to 5 in three years. What should you note?', 'Debt strain is growing', ['Debt is shrinking each year', 'Profits doubled', 'Nothing changed'], 'A fast-rising figure is a warning even if the level looks fine.'),
    q('A', 'scenario', 'A utility and a car maker both show 5 years to repay. Which is likely safer?', 'The utility', ['The car maker', 'Both are identical', 'Neither has debt'], 'Steady utility customers make the same debt easier to carry.'),
    q('N', 'reasoning', 'Why is years-to-repay only a rough guide?', 'Firms need cash for other uses', ['Cash flow is always zero for firms', 'Debt is never repaid', 'It ignores debt'], 'Equipment and owners also need cash, so repayment takes longer.'),
    q('N', 'reasoning', 'Why compare debt with cash flow instead of just the debt total?', 'Size of the business matters', ['Debt totals are kept secret', 'Cash flow is fixed', 'Debt is not real'], 'The same debt is heavy for a small firm and light for a big one.')
  ]
},
{
  title: 'When Debt Comes Due', level: 'Applied', minutes: 7,
  objectives: ['Read a debt maturity schedule.', 'Spot a maturity wall.', 'Explain refinancing risk.'],
  intro: 'The total amount of debt matters, but so does timing. A company that must repay most of its debt next year faces a very different test from one whose debts are spread over a decade.',
  sections: [
    {h: 'The maturity schedule', blocks: [
      {p: 'Each loan or bond has a **maturity date**, when the amount borrowed must be repaid. Companies usually show how much debt comes due in each of the next several years in the notes to their statements.'},
      {table: {head: ['Year due (fictional: Brisa Hotels)', 'Debt due'], rows: [['Next year', '$50M'], ['Year 2', '$600M'], ['Year 3', '$60M'], ['Year 4', '$90M'], ['Later', '$200M'], ['Total', '$1,000M']]}}
    ]},
    {h: 'Walls and refinancing', blocks: [
      {p: 'Brisa has a **maturity wall**: $600 million, most of its debt, comes due in year 2. It probably cannot repay that from cash flow, so it will need to **refinance**, which means taking a new loan to repay the old one.'},
      {p: 'Refinancing is normal, but it carries risk. If interest rates have risen, the new loan costs more. If business is weak or lenders are nervous, the company may struggle to borrow at all. Spread-out maturities and a long time before big repayments are signs of a healthier position. The debt notes also give each loan’s interest rate, so you can see which repayments are costly and which are cheap.'},
      chk('What share of Brisa’s $1,000M debt is due in year 2?', '60%', ['6%', '40%', '16.7%'], ['6% moves the decimal point.', '40% is the share not due in year 2.', '16.7% divides the wrong way.'], 'Divide the year-2 amount by the total: 600 ÷ 1,000 = 60%.')
    ]}
  ],
  terms: [['Maturity date', 'When borrowed money must be repaid.'], ['Maturity wall', 'A large amount of debt due at about the same time.'], ['Refinance', 'Take a new loan to repay an old one.']],
  recap: ['Notes show how much debt comes due each year.', 'A maturity wall concentrates risk.', 'Refinancing can cost more, or fail, in bad times.'],
  sources: [SRC.finStatements, SRC.read10k],
  quiz: [
    q('F', 'concept', 'What is a maturity date?', 'When debt must be repaid', ['When new shares are issued to buyers', 'When taxes are filed', 'When sales peak'], 'It is the date the borrowed amount comes due.'),
    q('F', 'concept', 'What does refinancing mean?', 'New loan to repay old one', ['Paying no interest on the loan', 'Selling all assets', 'Issuing a dividend'], 'Firms often replace maturing debt with new borrowing.'),
    c('A', 'Debt due over 4 years is $50M, $600M, $60M and $90M. What is the total in millions?', 'sum', [50, 600, 60, 90], 'int', [700, 600, 750], ok => `Add each year: 50 + 600 + 60 + 90 = ${ok} million.`),
    c('A', 'A firm has $120 million of cash and $300 million of debt due next year. What share can cash cover?', 'pctOf', [120, 300], 'pct1', [250, 60, 12], ok => `Divide cash by debt due: 120 ÷ 300 = ${ok}.`),
    q('A', 'scenario', 'Interest rates have risen sharply, and a big loan matures soon. What is the risk?', 'Refinancing costs more', ['The debt simply disappears', 'Sales double', 'Taxes vanish'], 'A new loan at higher rates raises interest costs.'),
    q('A', 'scenario', 'Firm A’s debt is spread over 10 years; Firm B’s is mostly due next year. Which is less risky?', 'Firm A', ['Firm B', 'They are equal', 'Neither has debt'], 'Spread-out maturities avoid a single big test.'),
    q('N', 'reasoning', 'Why does debt timing matter as well as the total?', 'Big repayments need cash at once', ['Timing never matters', 'Totals are hidden', 'Debt is free'], 'A large sum due soon can force a firm to borrow on bad terms.'),
    q('N', 'reasoning', 'Why is a maturity wall riskiest in a downturn?', 'Lenders may refuse to lend', ['Interest rates must always fall', 'Sales always rise', 'Debt is forgiven'], 'Weak markets can make refinancing expensive or impossible.')
  ]
},
{
  title: 'Fixed Costs and Operating Leverage', level: 'Applied', minutes: 7,
  objectives: ['Tell fixed costs from variable costs.', 'Explain operating leverage.', 'See why it raises risk in bad years.'],
  intro: 'Some costs stay the same whether a company sells a lot or a little. When most costs are like that, a small drop in sales can cause a big drop in profit. This lesson shows why.',
  sections: [
    {h: 'Fixed and variable costs', blocks: [
      {p: '**Fixed costs** stay about the same when sales change: rent, salaries, equipment, loan interest. **Variable costs** move with sales: materials, shipping, sales commissions. **Operating leverage** describes how strongly profit reacts to changes in sales, which depends on how much of the cost base is fixed.'},
      {table: {head: ['Fictional firm: Vela Cinemas', 'Normal year', 'Sales fall 10%'], rows: [['Sales', '$100M', '$90M'], ['Variable costs (20% of sales)', '$20M', '$18M'], ['Fixed costs', '$70M', '$70M'], ['Operating profit', '$10M', '$2M']]}}
    ]},
    {h: 'Why it matters for health', blocks: [
      {p: 'A 10% fall in Vela’s sales cut its profit by 80%. High fixed costs work both ways: when sales rise, profit jumps too. But for financial health, the downside matters most, because profit can vanish quickly in a bad year while bills keep arriving.'},
      {p: 'Airlines, hotels and cinemas tend to have high fixed costs. Firms with mostly variable costs, such as some retailers that buy goods only as they sell them, see profit fall more gently. High operating leverage plus heavy debt is a risky mix, because both kinds of fixed bill must be paid in a bad year.'},
      chk('Vela’s profit fell from $10M to $2M. What was the percent change?', '−80%', ['−10%', '−8%', '−20%'], ['−10% is the change in sales, not profit.', '−8% is the dollar drop, not the percent.', '−20% is not supported by the figures.'], 'Percent change in profit: (2 − 10) ÷ 10 = −80%, from just a 10% sales drop.')
    ]}
  ],
  terms: [['Fixed costs', 'Costs that stay about the same as sales change.'], ['Variable costs', 'Costs that rise and fall with sales.'], ['Operating leverage', 'How strongly profit reacts to a change in sales.']],
  recap: ['Fixed costs don’t shrink when sales fall.', 'High operating leverage magnifies profit swings.', 'High fixed costs plus heavy debt is a risky mix.'],
  sources: [SRC.finStatements],
  quiz: [
    q('F', 'concept', 'Which is usually a fixed cost?', 'Rent', ['Shipping per order', 'Raw materials', 'Sales commissions'], 'Rent stays about the same whatever the sales.'),
    q('F', 'concept', 'What is operating leverage?', 'Profit’s sensitivity to sales', ['Borrowing money to buy shares', 'A tax break', 'A type of bond'], 'It describes how much profit swings when sales change.'),
    c('A', 'Operating profit falls from $10 million to $2 million. What is the percent change?', 'pctChange', [10, 2], 'pct1', [-8, -20, 80], ok => `Change ÷ starting value: (2 − 10) ÷ 10 = ${ok}.`),
    c('A', 'Sales are $90M, variable costs $18M and fixed costs $70M. What is operating profit in millions?', 'diff', [90, 88], 'int', [20, 72, 178], ok => `Subtract all costs: 90 − 18 − 70 = ${ok} million.`),
    q('A', 'scenario', 'A hotel chain has mostly fixed costs and sales drop 15%. What happens to profit?', 'Falls much more than 15%', ['Falls by exactly 15% as well', 'Rises', 'Stays the same'], 'Fixed costs don’t shrink, so profit falls faster than sales.'),
    q('A', 'scenario', 'A firm has high fixed costs and heavy debt. How would you describe its risk?', 'High in a downturn', ['Very low in every economy', 'Zero', 'Only upside'], 'Profit can vanish while interest and other fixed bills continue.'),
    q('N', 'reasoning', 'Why does high operating leverage also help in good years?', 'Extra sales add mostly profit', ['Costs vanish when sales grow', 'Taxes fall', 'Debt is repaid'], 'With costs mostly fixed, extra sales flow largely to profit.'),
    q('N', 'reasoning', 'Why is loan interest treated like a fixed cost here?', 'It’s due whatever the sales', ['It rises and falls with sales', 'It is optional', 'It is paid by customers'], 'Interest must be paid in good years and bad.')
  ]
},
{
  title: 'Cash Backing for Profits', level: 'Applied', minutes: 7,
  objectives: ['Compare operating cash flow with net income.', 'Spot profits that do not turn into cash.', 'Explain why this matters for health.'],
  intro: 'Profit is an accounting measure; bills are paid with cash. A healthy company’s profits turn into cash over time. When they do not, it is worth finding out why before trusting the profit figure.',
  sections: [
    {h: 'Cash versus profit over time', blocks: [
      {p: 'Compare **operating cash flow** with **net income** over several years. In a healthy business, the two move together, and cash flow is often a bit higher because some expenses, such as depreciation, use no cash in the year they are recorded.'},
      {table: {head: ['Fictional firm: Tarn Supply', 'Year 1', 'Year 2', 'Year 3'], rows: [['Net income', '$40M', '$50M', '$60M'], ['Operating cash flow', '$38M', '$25M', '$10M'], ['Receivables (owed by customers)', '$60M', '$95M', '$140M']]}}
    ]},
    {h: 'When cash lags', blocks: [
      {p: 'Tarn’s profit rose each year, but its cash flow shrank. The reason shows in receivables: customers owe more and more without paying. The profit is being recorded, but the cash is not arriving.'},
      {p: 'Cash can lag for good reasons, such as a growing firm building stock for new stores. But a gap that keeps widening for several years, especially with rising receivables or inventory, is a warning about the quality of the profits. Healthy finances rest on profit that becomes cash. Comparing three or more years makes the pattern much easier to see than a single year.'},
      chk('Tarn’s Year 3 cash flow was $10M against $60M of profit. What share of profit became cash?', '16.7%', ['600%', '83.3%', '50%'], ['600% divides profit by cash.', '83.3% is the share that did not become cash.', '50% is not supported by the figures.'], 'Divide cash flow by net income: 10 ÷ 60 = 16.7%.')
    ]}
  ],
  terms: [['Net income', 'Profit after all expenses and taxes.'], ['Receivables', 'Money customers owe the company.'], ['Quality of earnings', 'How well reported profit is backed by cash.']],
  recap: ['Profits should turn into cash over time.', 'A widening gap needs an explanation.', 'Rising receivables often explain the gap.'],
  sources: [SRC.finStatements, SRC.finraStatements],
  quiz: [
    q('F', 'concept', 'What are receivables?', 'Money customers still owe', ['Money the firm owes to its banks', 'Cash in the bank', 'Shares held by staff'], 'Receivables are sales recorded but not yet paid for.'),
    q('F', 'concept', 'In a healthy firm, how do profit and operating cash flow move?', 'Roughly together over time', ['In opposite directions', 'Never related', 'Cash always zero'], 'Healthy profits turn into cash over the years.'),
    c('A', 'Net income is $50 million and operating cash flow $25 million. What share of profit became cash?', 'pctOf', [25, 50], 'pct1', [200, 25, 75], ok => `Divide cash flow by net income: 25 ÷ 50 = ${ok}.`),
    c('A', 'Receivables rose from $60 million to $140 million. What is the percent change?', 'pctChange', [60, 140], 'pct1', [80, 42.9, 233.3], ok => `Change ÷ starting value: (140 − 60) ÷ 60 = ${ok}.`),
    q('A', 'scenario', 'Profit rises yearly while cash flow falls and receivables soar. What should you suspect?', 'Customers aren’t paying', ['Perfect financial health overall', 'Lower taxes', 'Debt repaid'], 'Sales are recorded but cash isn’t arriving.'),
    q('A', 'scenario', 'A growing chain’s cash lags profit for one year as it stocks new stores. How worrying?', 'Mild, if it reverses', ['Proof of fraud', 'Certain bankruptcy for the chain', 'Not worth checking'], 'Growth can explain a short gap; a lasting gap is the concern.'),
    q('N', 'reasoning', 'Why does cash backing matter for financial health?', 'Bills are paid with cash', ['Bills can always be paid with profit', 'Cash is optional', 'Taxes use profit only'], 'A firm can show profit and still run short of cash.'),
    q('N', 'reasoning', 'Why is a gap widening for years worse than one bad year?', 'It suggests a lasting problem', ['One year is illegal', 'Gaps always close', 'It raises sales'], 'A persistent gap points to collection or accounting issues.')
  ]
},
{
  title: 'Stress-Testing a Company', level: 'Analytical', minutes: 8,
  objectives: ['Run a simple stress test.', 'See how a bad year hits profit and interest cover.', 'Judge how much bad news a firm can absorb.'],
  intro: 'A stress test asks a simple question: what if things go badly? By trimming sales on paper and following the effect through the numbers, you can see how much room a company has before it gets into trouble.',
  sections: [
    {h: 'A paper bad year', blocks: [
      {p: 'A **stress test** applies an imagined shock, such as a 20% drop in sales, and recalculates key figures. Keep fixed costs the same, shrink variable costs with sales, and see what is left to pay interest.'},
      {table: {head: ['Fictional firm: Holt Freight', 'Normal year', 'Sales −20%'], rows: [['Sales', '$500M', '$400M'], ['Variable costs (60% of sales)', '$300M', '$240M'], ['Fixed costs', '$120M', '$120M'], ['Operating profit', '$80M', '$40M'], ['Interest', '$20M', '$20M'], ['Operating profit ÷ interest', '4.0×', '2.0×']]}}
    ]},
    {h: 'Reading the result', blocks: [
      {p: 'After a 20% sales drop, Holt still earns twice its interest. That is tighter but survivable. If the same shock had pushed profit below interest, Holt would have to use cash, sell assets or borrow just to pay lenders.'},
      {p: 'You can also find the **break point**: how far sales could fall before operating profit just covers interest. Firms that can absorb a deep fall are more robust. Stress tests are rough, because real firms can cut some costs, but they show where the danger starts. Try a mild shock and a severe one to see the range.'},
      chk('In the bad year, Holt’s operating profit is $40M and interest is $20M. How many times is interest covered?', '2.0×', ['0.5×', '20×', '4.0×'], ['0.5× divides interest by profit.', '20× is the dollar gap, not a ratio.', '4.0× is the normal year, not the stressed one.'], 'Divide operating profit by interest: 40 ÷ 20 = 2.0×.')
    ]}
  ],
  terms: [['Stress test', 'Recalculating figures under an imagined bad scenario.'], ['Break point', 'How far sales can fall before profit only covers interest.'], ['Robust', 'Able to absorb shocks without serious trouble.']],
  recap: ['Cut sales on paper; keep fixed costs fixed.', 'Check profit against interest after the shock.', 'Firms that absorb deep falls are more robust.'],
  sources: [SRC.finStatements, SRC.read10k],
  quiz: [
    q('F', 'concept', 'What does a stress test ask?', 'What if things go badly', ['What is the share price', 'Who is the CEO', 'Where is head office'], 'It applies a shock and recalculates key figures.'),
    q('F', 'concept', 'In a simple stress test, what happens to fixed costs?', 'They stay the same', ['They double', 'They disappear', 'They fall with sales'], 'Fixed costs don’t shrink when sales fall.'),
    c('A', 'Normal sales are $500 million. What are sales after a 20% fall, in millions?', 'product', [500, 0.8], 'int', [100, 480, 600], ok => `Multiply by 80%: 500 × 0.8 = ${ok} million.`),
    c('A', 'Stressed operating profit is $30 million and interest $20 million. How many times is interest covered?', 'ratio', [30, 20], 'num1', [0.7, 10, 50], ok => `Divide profit by interest: 30 ÷ 20 = ${ok} times.`),
    q('A', 'scenario', 'A 10% sales drop pushes a firm’s profit below its interest bill. How robust is it?', 'Fragile', ['Very robust', 'Debt-free', 'Unaffected'], 'A small shock leaves it unable to cover interest from profit.'),
    q('A', 'scenario', 'Two firms face a 25% sales drop. One still covers interest 3×, the other 0.8×. Which is safer?', 'The one at 3×', ['The one at 0.8×', 'They are equal', 'Neither has debt'], 'Covering interest three times leaves room to spare.'),
    q('N', 'reasoning', 'Why are simple stress tests only rough?', 'Real firms can cut some costs', ['Sales never fall in real life', 'Interest is optional', 'They use too much data'], 'Managers can trim spending, so reality may be less severe.'),
    q('N', 'reasoning', 'Why is the break point useful?', 'It shows where danger starts', ['It sets the share price', 'It lists products', 'It ends all risk'], 'Knowing how far sales can fall shows the margin of safety.')
  ]
},
{
  title: 'Signs of Financial Distress', level: 'Analytical', minutes: 7,
  objectives: ['List warning signs of distress.', 'Explain going-concern doubt and covenants.', 'Know where to find these signs.'],
  intro: 'Companies rarely collapse without warning. Long before the worst happens, the statements and the yearly report usually show signs of strain. Knowing them helps you avoid nasty surprises.',
  sections: [
    {h: 'Warning signs in the numbers', blocks: [
      {p: 'Common signs include: cash falling year after year, operating cash flow turning negative, debt rising while profit falls, interest barely covered, large debts due soon with little cash, and the dividend being cut or suspended.'},
      {p: 'Watch also for repeated losses that shrink shareholders’ equity, and for frequent sales of new shares just to keep going. One sign alone may have an innocent reason; several at once point to real strain.'},
      {table: {head: ['Warning sign', 'Where to look'], rows: [['Cash falling year after year', 'Balance sheet'], ['Operating cash flow turning negative', 'Cash flow statement'], ['Debt rising while profit falls', 'Balance sheet and income statement'], ['Covenant or liquidity risks', 'Yearly report discussion'], ['Going-concern doubt', 'Auditor’s report']]}}
    ]},
    {h: 'Warning signs in the words', blocks: [
      {p: 'Loan agreements often include **covenants**: promises such as keeping debt below a set multiple of profit. Breaking one can let lenders demand early repayment. Companies discuss covenant risks and their liquidity in the yearly report.'},
      {p: 'The strongest warning is a **going-concern** doubt. If the outside auditor has substantial doubt that the company can keep operating for the next year, the audit report says so. Treat that as a serious red flag and read the explanation in full. Managers usually describe their plans, such as raising money or selling assets, to address the doubt.'},
      chk('Which is the strongest single warning sign here?', 'Auditor’s going-concern doubt', ['A new product launch', 'A small rise in sales', 'A new head office'], ['A product launch is normal business.', 'A small sales rise is not a warning.', 'Moving offices says little about distress.'], 'A going-concern doubt means the auditor questions whether the firm can keep operating.')
    ]}
  ],
  terms: [['Covenant', 'A promise in a loan agreement, such as a debt limit.'], ['Going-concern doubt', 'Auditor doubt that the firm can keep operating for the next year.'], ['Financial distress', 'Serious difficulty paying what is owed.']],
  recap: ['Falling cash, negative cash flow and rising debt are warnings.', 'Covenant breaches can trigger early repayment.', 'A going-concern doubt is a serious red flag.'],
  sources: [SRC.read10k, SRC.finStatements],
  quiz: [
    q('F', 'concept', 'What is a loan covenant?', 'A promise in a loan deal', ['A type of share sold to lenders', 'A tax form', 'A sales target'], 'Covenants are conditions such as keeping debt below a limit.'),
    q('F', 'concept', 'Who raises a going-concern doubt?', 'The outside auditor', ['The marketing team', 'A customer', 'A supplier to the firm'], 'The auditor states it in the audit report when doubt is substantial.'),
    c('A', 'Cash fell from $200 million to $80 million in two years. What is the percent change?', 'pctChange', [200, 80], 'pct1', [-40, 150, -120], ok => `Change ÷ starting value: (80 − 200) ÷ 200 = ${ok}.`),
    c('A', 'A covenant caps debt at 3× profit. Profit is $50M. What is the debt limit in millions?', 'product', [50, 3], 'int', [53, 17, 300], ok => `Multiply profit by the cap: 50 × 3 = ${ok} million.`),
    q('A', 'scenario', 'A firm suspends its dividend and its cash keeps falling. What does it suggest?', 'Possible financial strain', ['Record profits for the year ahead', 'Lower taxes', 'Debt-free status'], 'Cutting the dividend to save cash can signal strain.'),
    q('A', 'scenario', 'A firm may break a covenant next quarter. What might lenders be able to do?', 'Demand early repayment', ['Buy more of its products', 'Lower all of its taxes', 'Pay its staff'], 'A breach can let lenders call in the loan early.'),
    q('N', 'reasoning', 'Why do several warning signs together matter more than one?', 'They suggest real strain', ['One sign alone is against the law', 'Each sign proves fraud', 'They raise sales'], 'Single signs may be innocent; clusters point to genuine trouble.'),
    q('N', 'reasoning', 'Why read the full going-concern explanation?', 'It explains the doubt and plans', ['It sets the price', 'It is always short', 'It lists products'], 'The details show why doubt exists and what managers plan to do.')
  ]
},
{
  title: 'A Financial Health Scorecard', level: 'Analytical', minutes: 7,
  objectives: ['Combine health measures in one scorecard.', 'Apply it to two fictional firms.', 'Write a short health verdict.'],
  intro: 'Bring the unit together. A short scorecard of five measures gives you a quick, balanced read on whether a company can pay its way, carry its debt and survive a bad year.',
  sections: [
    {h: 'Five measures', blocks: [
      {p: 'Score each firm on: net debt (or net cash), years to repay from operating cash flow, debt due in the next two years against cash, how much of profit turns into cash, and interest cover after a 20% sales drop.'},
      {table: {head: ['Measure', 'Fictional: Ostra Games', 'Fictional: Brisa Hotels'], rows: [['Net debt', 'Net cash $200M', '$900M'], ['Years to repay', 'None needed', '6.0'], ['Debt due in 2 years vs cash', 'Covered', '$650M vs $100M cash'], ['Profit turned into cash', '110%', '70%'], ['Interest cover after −20% sales', 'No debt', '0.9×']]}}
    ]},
    {h: 'From scorecard to verdict', blocks: [
      {p: 'Ostra is strong on every measure: it has more cash than debt, and its profits turn fully into cash. Brisa looks fragile: heavy debt, a maturity wall it cannot cover with cash, weak cash backing, and too little profit to pay interest in a bad year.'},
      {p: 'A balanced verdict on Brisa might read: “Brisa’s finances look strained; it depends on refinancing $600 million soon, and a modest downturn would leave interest uncovered.” A weak scorecard does not mean the shares must fall, but it does mean the risk is high and the price should reflect it.'},
      chk('Brisa’s stressed operating profit covers interest 0.9×. What does that mean?', 'Profit falls short of interest', ['Interest is fully covered', 'Brisa has no debt', 'Profit is 9× interest'], ['Below 1.0× means interest is not covered.', 'Brisa has $900M of net debt.', '0.9× is less than one, not nine.'], 'Under 1.0×, operating profit would not cover the interest bill.')
    ]}
  ],
  terms: [['Health scorecard', 'A short list of measures for judging financial strength.'], ['Interest cover', 'Operating profit divided by interest.'], ['Margin of safety', 'Room to absorb bad news before trouble starts.']],
  recap: ['Five measures cover debt, timing, cash backing and stress.', 'Compare firms side by side.', 'A weak scorecard means high risk, not a certain loss.'],
  sources: [SRC.finStatements, SRC.read10k, SRC.finraStatements],
  quiz: [
    q('F', 'concept', 'What does the health scorecard combine?', 'Several health measures', ['Only the share price', 'Only sales', 'Only the logo'], 'It brings debt, timing, cash backing and stress results together.'),
    q('F', 'concept', 'What does interest cover below 1.0× mean?', 'Profit can’t pay interest', ['Interest is tiny', 'No debt exists', 'Profit is huge'], 'Operating profit is smaller than the interest bill.'),
    c('A', 'Profit is $100 million and operating cash flow $110 million. What share of profit became cash?', 'pctOf', [110, 100], 'pct1', [90.9, 10, 210], ok => `Divide cash flow by profit: 110 ÷ 100 = ${ok}.`),
    c('A', 'Debt due in two years is $650 million and cash is $100 million. How many times cash is the debt due?', 'ratio', [650, 100], 'num1', [0.2, 550, 750], ok => `Divide debt due by cash: 650 ÷ 100 = ${ok} times.`),
    q('A', 'scenario', 'A firm has net cash and profits that fully turn into cash. How would you rate it?', 'Financially strong', ['Very fragile', 'In distress', 'Impossible to say'], 'Net cash and strong cash backing signal solid health.'),
    q('A', 'scenario', 'A firm’s scorecard is weak, but its shares are very cheap. What is fair to say?', 'High risk; price may reflect it', ['Risk is zero', 'Shares must fall', 'Ignore the scorecard'], 'Weak health means high risk, which a low price may partly reflect.'),
    q('N', 'reasoning', 'Why compare firms side by side on the same measures?', 'Differences stand out clearly', ['It hides risk', 'It sets prices', 'It is required by law'], 'A shared scorecard makes strong and weak firms easy to tell apart.'),
    q('N', 'reasoning', 'Does a strong health score mean the shares will rise?', 'No, it shows lower risk', ['Yes, always', 'Only for banks', 'Only next year'], 'Health measures staying power, not future share prices.')
  ]
}
];

const exam = [
  x(1, 'F', 'concept', 'Which question does financial health ask?', 'Can it pay what it owes?', ['Is the logo popular?', 'Is the CEO famous?', 'Is the office large?'], 'Health is about meeting obligations and surviving rough patches.'),
  x(1, 'N', 'reasoning', 'Why can a profitable firm still be fragile?', 'Big debts may fall due soon', ['Profit is always fake', 'Taxes are zero', 'Sales are too high'], 'Debt timing and cash can matter more than profit in the short run.'),
  xc(2, 'A', 'A firm has $90 million of cash and burns $6 million a month. How many months of runway?', 'ratio', [90, 6], 'num1', [540, 84, 6.7], ok => `Divide cash by monthly burn: 90 ÷ 6 = ${ok} months.`),
  x(2, 'A', 'scenario', 'A money-losing firm with 6 months of runway sells many new shares. Why?', 'To extend its runway', ['To pay a dividend', 'To lower taxes', 'To cut sales'], 'New money buys time, at the cost of diluting existing owners.'),
  xc(3, 'A', 'Debt is $300 million and cash $420 million. What is net debt in millions (negative = net cash)?', 'diff', [300, 420], 'int', [120, 720, -300], ok => `Subtract cash from debt: 300 − 420 = ${ok} million, so the firm has net cash.`),
  x(3, 'F', 'concept', 'How is net debt worked out?', 'Borrowing minus cash', ['Borrowing plus cash', 'Sales minus costs', 'Profit after tax'], 'Net debt shows the debt left if cash were used to repay it.'),
  xc(4, 'A', 'Net debt is $480 million and operating cash flow $120 million. How many years to repay?', 'ratio', [480, 120], 'num1', [0.3, 360, 600], ok => `Divide net debt by cash flow: 480 ÷ 120 = ${ok} years.`),
  x(4, 'N', 'reasoning', 'Why can utilities often carry more debt than car makers?', 'Their cash flow is steadier', ['They pay no interest', 'They have no customers', 'Their debt is free'], 'Steady demand makes the same debt easier to service.'),
  x(5, 'F', 'concept', 'What is a maturity wall?', 'Lots of debt due at once', ['A tall office building', 'A share split', 'A tax deadline'], 'It is a large amount of debt coming due around the same time.'),
  x(5, 'A', 'scenario', 'A firm must refinance $1 billion just as rates jump. What is the likely effect?', 'Higher interest costs', ['Lower interest costs', 'Debt vanishes', 'Sales double'], 'New borrowing at higher rates raises the interest bill.'),
  xc(6, 'A', 'Operating profit falls from $50 million to $20 million. What is the percent change?', 'pctChange', [50, 20], 'pct1', [-30, 150, -250], ok => `Change ÷ starting value: (20 − 50) ÷ 50 = ${ok}.`),
  x(6, 'N', 'reasoning', 'Why do high fixed costs raise risk in a downturn?', 'Costs stay while sales fall', ['Costs fall faster than sales', 'Sales always rise', 'Debt is repaid'], 'Fixed costs keep coming, so profit shrinks faster than sales.'),
  xc(7, 'A', 'Net income is $80 million and operating cash flow $20 million. What share became cash?', 'pctOf', [20, 80], 'pct1', [400, 75, 60], ok => `Divide cash flow by net income: 20 ÷ 80 = ${ok}.`),
  x(7, 'A', 'scenario', 'Receivables keep climbing much faster than sales. What may it mean?', 'Customers are slow to pay', ['Cash is pouring in', 'Debt is falling', 'Taxes are lower'], 'Money is owed but not collected, so profit isn’t turning into cash.'),
  x(8, 'F', 'concept', 'In a stress test, what do you change first?', 'Sales, by an imagined shock', ['The company name', 'The tax law', 'The share count'], 'You cut sales on paper and follow the effect through.'),
  xc(8, 'A', 'After a shock, operating profit is $18 million and interest $12 million. What is the cover?', 'ratio', [18, 12], 'num1', [0.7, 6, 30], ok => `Divide profit by interest: 18 ÷ 12 = ${ok} times.`),
  x(9, 'N', 'reasoning', 'Why is a going-concern doubt so serious?', 'The auditor doubts survival', ['It is routine', 'It raises sales', 'It cuts taxes'], 'It means the auditor questions whether the firm can keep operating.'),
  x(9, 'A', 'scenario', 'A firm cuts its dividend, burns cash and nears a covenant limit. What is fair?', 'Signs of real strain', ['Signs of great health', 'No signs at all', 'A tax benefit'], 'Several warning signs together point to genuine distress.'),
  x(10, 'A', 'scenario', 'One firm has net cash, the other 6 years of debt and a maturity wall. Which is healthier?', 'The net-cash firm', ['The indebted firm', 'They are equal', 'Impossible to say'], 'Net cash and no refinancing need mean much more staying power.'),
  x(10, 'N', 'reasoning', 'What does a weak health scorecard tell an investor?', 'Risk is high', ['Shares must fall', 'Profit is fake', 'Taxes will rise'], 'It signals high risk, which the price may or may not reflect.')
];

module.exports = {unit: 29, tier: 'compact', status: 'complete', title: 'Evaluating a Company\'s Financial Health', lessons, exam, sources: SRC};
