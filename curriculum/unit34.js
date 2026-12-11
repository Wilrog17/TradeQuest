/* Unit 34: Price-to-Sales and Other Valuation Ratios (compact tier, plain-language standard).
   Facts checked 2026-12-10 against sources already verified for earlier units:
   - Revenue, operating income, net income, book value (equity) and cash flows come from the income statement,
     balance sheet and cash flow statement (SEC, Beginners' Guide to Financial Statements; FINRA, Using Financial
     Statements to Evaluate Investment Opportunities).
   - The 10-K contains the audited statements and notes (Investor.gov, How to Read a 10-K).
   P/S, P/B, EV/operating profit, EV/EBITDA, price-to-free-cash-flow and FCF yield are standard arithmetic ratios.
   Industry habits are described in general terms only. All companies and numbers are fictional. */
const {pick} = require('./sources');
const {q, x, c, xc, chk} = require('./compact');
const SRC = pick('finStatements', 'finraStatements', 'read10k', 'stocks');

const lessons = [
{
  title: 'Why Look Beyond P/E', level: 'Foundational', minutes: 6,
  objectives: ['Explain the gaps in P/E.', 'Name the main alternative ratios.', 'Know that each ratio answers a different question.'],
  intro: 'P/E is useful, but it has blind spots. It fails when profits are negative, it ignores debt, and it can be bent by accounting choices. Other ratios fill those gaps, each by comparing price with a different part of the business.',
  sections: [
    {h: 'Gaps in P/E', blocks: [
      {p: 'P/E struggles in three common cases. Companies with losses have no meaningful P/E. Companies with lots of debt can look cheap on P/E even though a buyer would also take on that debt. And net income can be pushed up or down by one-off items, tax effects and accounting choices.'},
      {table: {head: ['Ratio', 'Compares price with…', 'Helps when…'], rows: [['Price-to-sales (P/S)', 'Revenue', 'Profits are negative or tiny'], ['Price-to-book (P/B)', 'Equity on the balance sheet', 'Assets drive the business, as at banks'], ['EV to operating profit', 'Profit before interest and tax', 'Debt levels differ'], ['Price to free cash flow', 'Cash left after investment', 'Profit and cash differ']]}}
    ]},
    {h: 'One business, several views', blocks: [
      {p: 'Each ratio answers a different question. P/S asks how much you pay for each dollar of sales. P/B asks how much you pay compared with what the accounts say owners have put in and kept. EV ratios ask what the whole business costs, debt included. Cash flow ratios ask how much real cash you get for your money.'},
      {p: 'No single ratio is best. Good analysts use several, choose the ones that suit the business, and look for a consistent story. If one ratio says cheap and three say expensive, find out why before deciding.'},
      chk('A young company has growing sales but no profit yet. Which ratio is most useful?', 'Price-to-sales', ['P/E', 'Dividend yield', 'Earnings yield'], ['P/E needs positive earnings.', 'It likely pays no dividend.', 'Earnings yield also needs positive earnings.'], 'P/S still works when profit is negative, because sales are positive.')
    ]}
  ],
  terms: [['Valuation ratio', 'A ratio comparing price with a business figure.'], ['Price-to-sales (P/S)', 'Market cap divided by yearly revenue.'], ['Price-to-book (P/B)', 'Market cap divided by shareholders’ equity.']],
  recap: ['P/E fails with losses, ignores debt and can be bent.', 'Other ratios compare price with sales, book value, operating profit or cash.', 'Use several ratios and look for a consistent story.'],
  sources: [SRC.finStatements, SRC.finraStatements],
  quiz: [
    q('F', 'concept', 'Which is a blind spot of P/E?', 'It ignores debt', ['It uses the share price', 'It uses EPS', 'It is a ratio of two numbers'], 'P/E looks only at equity price and net income, not borrowing.'),
    q('F', 'concept', 'What does price-to-book compare price with?', 'Shareholders’ equity', ['Yearly sales for the whole firm', 'Cash flow', 'Dividends'], 'P/B compares market value with equity on the balance sheet.'),
    c('A', 'Market cap is $2 billion and revenue $4 billion. What is P/S?', 'ratio', [2, 4], 'num1', [2, 8, 6], ok => `Divide market cap by revenue: 2 ÷ 4 = ${ok}, so you pay 50 cents per dollar of sales.`),
    c('A', 'Market cap is $6 billion and equity is $3 billion. What is P/B?', 'ratio', [6, 3], 'num1', [0.5, 18, 3], ok => `Divide market cap by equity: 6 ÷ 3 = ${ok}, twice the book value.`),
    q('A', 'scenario', 'Two firms have the same P/E, but one carries big debts. Which ratio shows the gap?', 'EV to operating profit', ['The plain P/E ratio itself', 'Dividend yield', 'Share price'], 'EV ratios include debt, so they reveal the difference.'),
    q('A', 'scenario', 'One ratio says cheap and three say expensive. What should you do?', 'Find out why they differ', ['Trust the single cheap ratio only', 'Ignore all ratios', 'Buy at once'], 'Conflicting ratios point to something worth understanding.'),
    q('N', 'reasoning', 'Why use several valuation ratios?', 'Each sees a different part', ['One ratio is always enough to decide', 'They are identical', 'It sets prices'], 'Sales, assets, operating profit and cash each tell part of the story.'),
    q('N', 'reasoning', 'Why can net income be less reliable than sales?', 'Accounting choices affect it', ['Sales figures are always made up', 'Income is never reported', 'Sales include debt'], 'One-offs, taxes and estimates shape net income more than revenue.')
  ]
},
{
  title: 'Price-to-Sales', level: 'Foundational', minutes: 6,
  objectives: ['Calculate price-to-sales.', 'Explain when P/S is useful.', 'Know why P/S alone can mislead.'],
  intro: 'Sales are harder to manipulate than profit and are positive even for companies that are losing money. That makes price-to-sales a handy ratio for young or struggling firms, as long as you remember its big weakness.',
  sections: [
    {h: 'Price per dollar of sales', blocks: [
      {p: '**Price-to-sales (P/S)** is market cap divided by yearly revenue, or share price divided by revenue per share. A P/S of 2 means investors pay $2 for each $1 of yearly sales.'},
      {table: {head: ['Fictional firm', 'Market cap', 'Revenue', 'P/S', 'Net margin'], rows: [['Lumora Bio', '$3.0B', '$0.5B', '6.0', 'Loss'], ['Juno Retail', '$10.0B', '$20.0B', '0.5', '3%'], ['Tamsin Software', '$24.0B', '$4.0B', '6.0', '25%']]}}
    ]},
    {h: 'The weakness: profit is ignored', blocks: [
      {p: 'P/S ignores how much of each sale becomes profit. Lumora and Tamsin both trade at a P/S of 6, but Tamsin keeps 25 cents of every sales dollar as profit while Lumora loses money. Paying 6 times sales is far easier to justify for Tamsin.'},
      {p: 'So use P/S mainly to compare firms with similar business models and margins, or to value firms whose profits are temporarily negative. For a money-losing firm, ask what margin it might reach when mature, and whether today’s P/S makes sense at that margin. A low P/S, like Juno’s 0.5, is normal for low-margin businesses such as many retailers, and does not by itself mean a bargain.'},
      chk('Juno has a $10B market cap and $20B of revenue. What is its P/S?', '0.5', ['2.0', '30', '200'], ['2.0 divides revenue by market cap.', '30 adds the two figures.', '200 multiplies them.'], 'Divide market cap by revenue: $10B ÷ $20B = 0.5 times sales.')
    ]}
  ],
  terms: [['Revenue', 'Money a company takes in from sales.'], ['Revenue per share', 'Revenue divided by the number of shares.'], ['Mature margin', 'The profit margin a firm may reach once fully grown.']],
  recap: ['P/S = market cap ÷ revenue.', 'Useful for loss-makers and similar business models.', 'P/S ignores margins, so compare with care.'],
  sources: [SRC.finStatements, SRC.stocks],
  quiz: [
    q('F', 'concept', 'What does a P/S of 3 mean?', '$3 paid per $1 of sales', ['The firm earns $3 of profit per share', '3% growth', '3 years to repay'], 'P/S shows how much you pay for each dollar of yearly revenue.'),
    q('F', 'concept', 'Why is P/S useful for loss-making firms?', 'Sales are still positive', ['Losses count as positive numbers', 'It uses profit', 'It ignores price'], 'Revenue stays positive even when the firm is losing money.'),
    c('A', 'A share costs $30 and revenue per share is $12. What is P/S?', 'ratio', [30, 12], 'num1', [0.4, 360, 42], ok => `Divide price by revenue per share: $30 ÷ $12 = ${ok} times sales.`),
    c('A', 'Market cap is $24 billion and revenue is $4 billion. What is P/S?', 'ratio', [24, 4], 'num1', [0.2, 96, 28], ok => `Divide market cap by revenue: 24 ÷ 4 = ${ok} times sales.`),
    q('A', 'scenario', 'Two firms trade at 6× sales; one has a 25% margin, one loses money. Which P/S is easier to justify?', 'The profitable one', ['The one that loses money', 'They are equal', 'Neither'], 'Each sales dollar is worth more when much of it becomes profit.'),
    q('A', 'scenario', 'A grocer trades at 0.4× sales. Is that clearly a bargain?', 'Not by itself', ['Yes, always', 'It must double', 'It has no risk'], 'Low-margin businesses normally trade at low P/S ratios.'),
    q('N', 'reasoning', 'Why compare P/S mainly among similar firms?', 'Margins differ by industry', ['Sales are identical in every field', 'It sets prices', 'Debt is ignored'], 'A fair P/S depends on how much profit each sale brings.'),
    q('N', 'reasoning', 'Why is revenue harder to bend than net income?', 'Fewer estimates affect it', ['Revenue is never checked by auditors', 'It includes debt', 'It is always zero'], 'Net income depends on many more accounting choices.')
  ]
},
{
  title: 'Linking P/S, Margin and P/E', level: 'Foundational', minutes: 6,
  objectives: ['Connect P/S with P/E through margin.', 'Use a target margin to judge a P/S.', 'Spot P/S ratios that need heroic margins.'],
  intro: 'Price-to-sales and P/E are closely related. The link between them is the profit margin. Understanding that link lets you check whether a P/S makes sense for the margins a company can realistically earn.',
  sections: [
    {h: 'The link', blocks: [
      {p: 'Because net income is revenue times the net margin, P/S equals P/E times the net margin. Put another way, P/E equals P/S divided by the margin. A firm at 2 times sales with a 10% net margin has a P/E of 20.'},
      {table: {head: ['P/S', 'Net margin', 'Implied P/E'], rows: [['2.0', '10%', '20'], ['2.0', '5%', '40'], ['6.0', '25%', '24'], ['6.0', '10%', '60']]}}
    ]},
    {h: 'Testing a P/S', blocks: [
      {p: 'This link gives you a quick test for money-losing or fast-growing firms. Suppose Lumora trades at 6 times sales. If it eventually reaches a 10% net margin, the price would equal 60 times those earnings; at a 25% margin, 24 times.'},
      {p: 'Ask what margin similar mature companies earn. If the P/S only makes sense with a margin far above what any peer has achieved, the price relies on a heroic assumption. This test does not give a precise value, but it quickly shows whether a high P/S is plausible or stretched. Remember that margins take years to build, so revenue growth must also continue for the math to work.'},
      chk('A firm trades at 3× sales with a 10% net margin. What is its implied P/E?', '30', ['0.3', '13', '300'], ['0.3 multiplies P/S by margin.', '13 adds P/S and margin.', '300 forgets to convert 10% to 0.10.'], 'P/E = P/S ÷ margin: 3 ÷ 0.10 = 30 times earnings.')
    ]}
  ],
  terms: [['Net margin', 'Net income as a share of revenue.'], ['Implied P/E', 'The P/E that a P/S and margin together suggest.'], ['Heroic assumption', 'An estimate far more hopeful than peers have achieved.']],
  recap: ['P/S = P/E × net margin.', 'Use a realistic margin to test a P/S.', 'A P/S that needs an unheard-of margin is stretched.'],
  sources: [SRC.finStatements, SRC.finraStatements],
  quiz: [
    q('F', 'concept', 'What links P/S and P/E?', 'The net profit margin', ['The number of shares in issue', 'The tax rate', 'The dividend'], 'P/S equals P/E times the net margin, so margin is the bridge.'),
    q('F', 'concept', 'With the same P/S, how does a lower margin affect P/E?', 'It raises the P/E', ['It lowers the P/E', 'No effect', 'It removes the P/E'], 'Less profit per sale means paying more per dollar of profit.'),
    c('A', 'A firm trades at 2× sales with a 5% net margin. What is its implied P/E?', 'ratio', [2, 0.05], 'num1', [10, 0.1, 7], ok => `Divide P/S by margin: 2 ÷ 0.05 = ${ok} times earnings.`),
    c('A', 'A firm’s P/E is 25 and its net margin is 8%. What is its P/S?', 'product', [25, 0.08], 'num1', [200, 3.1, 33], ok => `Multiply P/E by margin: 25 × 0.08 = ${ok} times sales.`),
    q('A', 'scenario', 'A P/S makes sense only at a 40% margin; peers earn about 10%. What does that suggest?', 'The price looks stretched', ['A clear bargain at today’s price', 'No risk at all', 'Peers don’t matter'], 'Relying on a margin far above peers is a heroic assumption.'),
    q('A', 'scenario', 'A software firm at 8× sales could reach a 30% margin like mature peers. Implied P/E?', 'About 27', ['About 2.4', 'About 38', 'About 240'], 'Divide 8 by 0.30 to get an implied P/E of about 27.'),
    q('N', 'reasoning', 'Why test a P/S with a target margin?', 'To see if the price is plausible', ['To raise the firm’s sales', 'To lower taxes', 'To set the margin'], 'It shows what earnings the price is really assuming.'),
    q('N', 'reasoning', 'Why must growth also continue for a high P/S to work?', 'Margins take years to build', ['Growth never matters for value', 'Sales are fixed', 'It is required by law'], 'A firm usually needs both scale and margin to justify the price.')
  ]
},
{
  title: 'Price-to-Book', level: 'Applied', minutes: 7,
  objectives: ['Calculate price-to-book.', 'Explain when book value is meaningful.', 'Relate P/B to return on equity.'],
  intro: 'Book value is what the balance sheet says belongs to shareholders. Comparing price with book value is most useful for businesses whose assets are mostly financial or physical, and less useful for firms built on ideas and brands.',
  sections: [
    {h: 'Price versus book', blocks: [
      {p: '**Price-to-book (P/B)** is market cap divided by shareholders’ equity, or price per share divided by book value per share. A P/B of 1 means the market values the company at exactly its accounting equity.'},
      {table: {head: ['Fictional firm', 'Market cap', 'Equity', 'P/B', 'Return on equity'], rows: [['Harbor Bank', '$9B', '$10B', '0.9', '8%'], ['Merit Bank', '$18B', '$10B', '1.8', '16%'], ['Tamsin Software', '$24B', '$2B', '12.0', '40%']]}}
    ]},
    {h: 'When it works, and the ROE link', blocks: [
      {p: 'P/B works best for banks and insurers, whose assets are mostly loans and investments recorded close to their worth. It works poorly for software or brand-led firms, whose most valuable assets, such as code, customer loyalty and know-how, often aren’t on the balance sheet at all. That is why Tamsin’s P/B is 12.'},
      {p: 'P/B is closely tied to **return on equity (ROE)**. A business that earns high returns on its equity deserves a higher P/B than one earning low returns. Merit earns twice Harbor’s ROE, so its higher P/B makes sense. A P/B below 1 can be a bargain, or a sign that investors doubt the book value or expect poor returns.'},
      chk('Harbor Bank’s market cap is $9B and its equity $10B. What is its P/B?', '0.9', ['1.1', '19', '90'], ['1.1 divides equity by market cap.', '19 adds the two figures.', '90 confuses the ratio with a percent.'], 'Divide market cap by equity: $9B ÷ $10B = 0.9, a little below book value.')
    ]}
  ],
  terms: [['Book value', 'Shareholders’ equity on the balance sheet.'], ['Return on equity (ROE)', 'Net income as a share of shareholders’ equity.'], ['Intangible value', 'Worth from ideas, brands and know-how, often not on the books.']],
  recap: ['P/B = market cap ÷ equity.', 'Best for banks and asset-heavy firms.', 'Higher ROE supports a higher P/B.'],
  sources: [SRC.finStatements, SRC.finraStatements],
  quiz: [
    q('F', 'concept', 'What does a P/B of 1 mean?', 'Price equals book value', ['The share price has fallen to zero', 'No equity', 'No debt'], 'The market values the firm at its accounting equity.'),
    q('F', 'concept', 'For which firms is P/B most useful?', 'Banks and insurers', ['Software makers', 'Brand-led firms', 'Start-ups with no assets'], 'Their assets are mostly loans and investments near fair value.'),
    c('A', 'Price is $45 and book value per share is $30. What is P/B?', 'ratio', [45, 30], 'num1', [0.7, 75, 15], ok => `Divide price by book value per share: $45 ÷ $30 = ${ok} times book.`),
    c('A', 'Market cap is $18 billion and equity $10 billion. What is P/B?', 'ratio', [18, 10], 'num1', [0.6, 28, 8], ok => `Divide market cap by equity: 18 ÷ 10 = ${ok} times book.`),
    q('A', 'scenario', 'Two banks: one earns 16% ROE, the other 8%. Which deserves the higher P/B?', 'The 16% ROE bank', ['The bank with the 8% ROE', 'They are equal', 'Neither'], 'Higher returns on equity make each dollar of book worth more.'),
    q('A', 'scenario', 'A software firm trades at 12× book. Is it obviously overpriced?', 'Not necessarily', ['Yes, always', 'It must crash', 'It has no assets'], 'Much of its value comes from assets not shown on the books.'),
    q('N', 'reasoning', 'Why can a P/B below 1 be a warning?', 'Book value may be doubted', ['It is always a bargain to buy', 'It lowers taxes', 'It means no debt'], 'Investors may expect write-downs or poor future returns.'),
    q('N', 'reasoning', 'Why is P/B weak for brand-led firms?', 'Key assets aren’t on the books', ['They have no equity', 'Brands are illegal', 'They have no shares'], 'Brands and know-how usually aren’t recorded as assets.')
  ]
},
{
  title: 'EV to Operating Profit', level: 'Applied', minutes: 7,
  objectives: ['Calculate EV to operating profit.', 'Explain why it handles debt fairly.', 'Compare firms with different debt levels.'],
  intro: 'P/E compares share price with profit after interest. Enterprise value ratios compare the price of the whole business, debt included, with profit before interest. That makes them fairer when firms borrow very different amounts.',
  sections: [
    {h: 'Whole business, whole profit', blocks: [
      {p: 'Recall that **enterprise value (EV)** is market cap plus net debt. **Operating profit**, sometimes called **EBIT** (earnings before interest and taxes), is profit from the business before lenders and the tax office are paid. EV divided by operating profit shows what the whole business costs per dollar of operating profit.'},
      {table: {head: ['Fictional firm', 'Market cap', 'Net debt', 'EV', 'Operating profit', 'P/E', 'EV/operating profit'], rows: [['Corlan Rail', '$4B', '$3B', '$7B', '$0.7B', '10', '10'], ['Plume Apps', '$4B', '$0B', '$4B', '$0.5B', '10', '8']]}}
    ]},
    {h: 'Why it is fairer', blocks: [
      {p: 'Corlan and Plume share a P/E of 10, but a buyer of Corlan would also take on $3 billion of debt. On EV to operating profit, Corlan costs 10 times and Plume only 8. The EV ratio shows that Plume is cheaper once debt is counted.'},
      {p: 'Matching matters: EV includes both owners and lenders, so it is paired with operating profit, which is earned for both. Market cap belongs to owners only, so it is paired with net income, which is left for owners. Mixing them, such as dividing market cap by operating profit, gives a misleading answer. EV ratios are popular for comparing firms across an industry because debt levels often vary widely.'},
      chk('A firm’s EV is $7B and operating profit $0.7B. What is EV to operating profit?', '10', ['4.9', '0.1', '7.7'], ['4.9 multiplies the two figures.', '0.1 divides profit by EV instead.', '7.7 adds the two figures together.'], 'Divide EV by operating profit: $7B ÷ $0.7B = 10 times.')
    ]}
  ],
  terms: [['Operating profit (EBIT)', 'Profit before interest and taxes.'], ['EV/operating profit', 'Enterprise value divided by operating profit.'], ['Capital structure', 'The mix of debt and equity a firm uses.']],
  recap: ['EV/operating profit prices the whole business.', 'It treats firms with different debt fairly.', 'Pair EV with operating profit, market cap with net income.'],
  sources: [SRC.finStatements, SRC.finraStatements],
  quiz: [
    q('F', 'concept', 'What does EBIT stand for?', 'Earnings before interest and taxes', ['Equity before income tax', 'Earnings by investors today', 'Expenses before interest total'], 'EBIT is another name for operating profit.'),
    q('F', 'concept', 'Why pair EV with operating profit?', 'Both cover owners and lenders', ['Both leave out all of the debt', 'Both are dividends', 'Both are taxes'], 'EV and operating profit both relate to the whole business.'),
    c('A', 'EV is $12 billion and operating profit $1.5 billion. What is EV to operating profit?', 'ratio', [12, 1.5], 'num1', [18, 0.1, 13.5], ok => `Divide EV by operating profit: 12 ÷ 1.5 = ${ok} times.`),
    c('A', 'Market cap is $5B and net debt $1B; operating profit is $0.6B. What is EV to operating profit?', 'ratio', [6, 0.6], 'num1', [8.3, 3.6, 6.6], ok => `EV is 5 + 1 = $6B, and 6 ÷ 0.6 = ${ok} times.`),
    q('A', 'scenario', 'Two firms share a P/E, but one has heavy debt. On EV ratios, which looks pricier?', 'The indebted firm', ['The debt-free firm', 'They are equal', 'Neither'], 'Debt raises EV, so the indebted firm costs more per dollar of profit.'),
    q('A', 'scenario', 'Kim divides market cap by operating profit. What is wrong?', 'It mixes owners and lenders', ['Nothing at all, that is correct', 'It ignores sales', 'It uses EPS'], 'Market cap is owners only; operating profit is for owners and lenders.'),
    q('N', 'reasoning', 'Why are EV ratios popular for industry comparisons?', 'Debt levels vary widely', ['All firms have equal debt', 'They ignore profit', 'They set prices'], 'EV ratios neutralize differences in borrowing.'),
    q('N', 'reasoning', 'Why can P/E make an indebted firm look cheap?', 'It leaves out the debt', ['It counts the firm’s debt twice', 'It ignores price', 'It uses sales'], 'P/E only prices equity, not the borrowing a buyer takes on.')
  ]
},
{
  title: 'EV/EBITDA and Its Cautions', level: 'Applied', minutes: 7,
  objectives: ['Define EBITDA.', 'Calculate EV/EBITDA.', 'Explain why EBITDA can flatter capital-heavy firms.'],
  intro: 'EV/EBITDA is one of the most widely quoted ratios in professional investing. It is useful, but EBITDA leaves out real costs, so it needs care, especially for businesses that spend heavily on equipment.',
  sections: [
    {h: 'What EBITDA is', blocks: [
      {p: '**EBITDA** stands for earnings before interest, taxes, depreciation and amortization. It is operating profit with depreciation and amortization added back. **Depreciation** spreads the cost of equipment and buildings over their useful lives; **amortization** does the same for some intangible assets.'},
      {table: {head: ['Fictional firm: Corlan Rail', 'Amount'], rows: [['Operating profit', '$0.7B'], ['Plus depreciation and amortization', '$0.3B'], ['EBITDA', '$1.0B'], ['EV', '$7.0B'], ['EV/EBITDA', '7.0']]}}
    ]},
    {h: 'The caution', blocks: [
      {p: 'EBITDA is popular because it is close to the cash the business generates before investment, and it is not affected by differences in depreciation methods. But depreciation reflects a real cost: trains, trucks and machines wear out and must be replaced. A railway or airline that ignores this can look far more profitable than it is.'},
      {p: 'So compare EV/EBITDA mainly among similar firms, and for capital-heavy businesses also check EV to operating profit, or compare EBITDA with capital spending. If a company keeps highlighting EBITDA while its free cash flow is weak, be cautious. Corlan looks cheap at 7 times EBITDA, but at 10 times operating profit its price is less of a bargain.'},
      chk('Operating profit is $0.7B and depreciation and amortization $0.3B. What is EBITDA?', '$1.0B', ['$0.4B', '$0.21B', '$0.7B'], ['$0.4B subtracts instead of adding.', '$0.21B multiplies the figures.', '$0.7B leaves out the add-back.'], 'EBITDA adds depreciation and amortization back: $0.7B + $0.3B = $1.0B.')
    ]}
  ],
  terms: [['EBITDA', 'Earnings before interest, taxes, depreciation and amortization.'], ['Depreciation', 'Spreading the cost of physical assets over their lives.'], ['Capital-heavy business', 'A firm that must spend a lot on equipment.']],
  recap: ['EBITDA = operating profit + depreciation and amortization.', 'It ignores the real cost of replacing equipment.', 'Check operating profit and free cash flow too.'],
  sources: [SRC.finStatements, SRC.read10k],
  quiz: [
    q('F', 'concept', 'What does EBITDA add back to operating profit?', 'Depreciation and amortization', ['Interest and dividends', 'Taxes and wages', 'Sales and costs'], 'EBITDA is operating profit before those non-cash charges.'),
    q('F', 'concept', 'Why is depreciation a real cost?', 'Equipment must be replaced', ['It is never a real cost at all', 'It is a tax', 'It is a dividend'], 'Assets wear out, and replacing them costs real money.'),
    c('A', 'EV is $9 billion and EBITDA $1.5 billion. What is EV/EBITDA?', 'ratio', [9, 1.5], 'num1', [13.5, 0.2, 10.5], ok => `Divide EV by EBITDA: 9 ÷ 1.5 = ${ok} times.`),
    c('A', 'Operating profit is $400M and depreciation $250M. What is EBITDA in millions?', 'sum', [400, 250], 'int', [150, 1000, 250], ok => `Add depreciation back to operating profit: 400 + 250 = ${ok} million.`),
    q('A', 'scenario', 'An airline highlights EBITDA while its free cash flow is weak. What is fair?', 'Be cautious', ['It is very healthy', 'Ignore cash flow', 'Buy at once'], 'EBITDA ignores the heavy cost of replacing aircraft.'),
    q('A', 'scenario', 'A firm looks cheap on EV/EBITDA but pricey on EV/operating profit. Why?', 'Large depreciation', ['It has no debt on its books', 'High dividends', 'Few shares'], 'Big depreciation makes EBITDA much larger than operating profit.'),
    q('N', 'reasoning', 'Why is EBITDA popular with analysts?', 'It’s close to pre-investment cash', ['It includes all costs', 'It is always lower', 'It sets prices'], 'It removes non-cash charges and depreciation-method differences.'),
    q('N', 'reasoning', 'Why compare EV/EBITDA mainly among similar firms?', 'Capital needs differ widely', ['EBITDA is fixed', 'All firms are equal', 'It ignores EV'], 'Firms that spend more on equipment need lower EV/EBITDA to be equally cheap.')
  ]
},
{
  title: 'Price to Free Cash Flow', level: 'Applied', minutes: 7,
  objectives: ['Calculate price to free cash flow.', 'Calculate free cash flow yield.', 'Explain why cash-based ratios are valued.'],
  intro: 'Profit is an accounting figure; cash is what a business can actually use to pay debts, invest and reward owners. Ratios based on free cash flow show how much real cash you get for the price you pay.',
  sections: [
    {h: 'Cash for your money', blocks: [
      {p: '**Free cash flow (FCF)** is operating cash flow minus capital spending. **Price to free cash flow** is market cap divided by FCF. **FCF yield** turns it around: FCF divided by market cap, as a percent. A 5% FCF yield means each $100 of market value produces $5 of free cash a year.'},
      {table: {head: ['Fictional firm', 'Market cap', 'Free cash flow', 'Price/FCF', 'FCF yield'], rows: [['Brook Outdoor', '$1.2B', '$80M', '15', '6.7%'], ['Tarn Supply', '$1.2B', '$20M', '60', '1.7%']]}}
    ]},
    {h: 'Why cash ratios matter', blocks: [
      {p: 'Brook and Tarn have the same market cap, but Brook produces four times the free cash. Brook could repay debt, pay dividends or buy back shares; Tarn has little spare cash. Cash ratios often reveal problems that profit-based ratios hide, such as profits stuck in unpaid customer bills.'},
      {p: 'FCF can swing from year to year, for example when a firm makes a large one-time investment. Use an average over several years for a fairer view. Also note that a young firm investing heavily for growth can show weak FCF for good reasons; the question is whether that investment will pay off. For mature firms, a steady FCF yield well above peers can point to value.'},
      chk('Brook’s market cap is $1.2B and free cash flow $80M. What is its FCF yield?', '6.7%', ['15%', '0.7%', '1.5%'], ['15 is price-to-FCF, not the yield.', '0.7% moves the decimal point.', '1.5% is not supported by the figures.'], 'Divide FCF by market cap: $80M ÷ $1,200M = 6.7% a year.')
    ]}
  ],
  terms: [['Free cash flow (FCF)', 'Operating cash flow minus capital spending.'], ['Price to free cash flow', 'Market cap divided by free cash flow.'], ['FCF yield', 'Free cash flow divided by market cap, as a percent.']],
  recap: ['Price/FCF = market cap ÷ free cash flow.', 'FCF yield shows cash produced per $100 of value.', 'Average FCF over several years.'],
  sources: [SRC.finStatements, SRC.finraStatements],
  quiz: [
    q('F', 'concept', 'How is free cash flow calculated?', 'Operating cash minus capex', ['Total sales minus all taxes', 'Profit plus debt', 'Price times shares'], 'FCF is the cash left after paying for investment.'),
    q('F', 'concept', 'What does a higher FCF yield mean?', 'More cash per dollar paid', ['Less cash for each dollar you pay', 'More debt', 'No profit'], 'A higher yield means the price buys more free cash.'),
    c('A', 'Market cap is $1.2 billion and FCF is $20 million. What is price to FCF?', 'ratio', [1200, 20], 'num1', [24, 1.7, 1220], ok => `Divide market cap by FCF: 1,200 ÷ 20 = ${ok} times.`),
    c('A', 'Operating cash flow is $150M and capital spending $70M. What is FCF in millions?', 'diff', [150, 70], 'int', [220, 70, 2], ok => `Subtract capital spending: 150 − 70 = ${ok} million of free cash.`),
    q('A', 'scenario', 'A young firm has weak FCF because it is building new factories. What is the key question?', 'Will the investment pay off?', ['Is the logo nice?', 'Is FCF illegal?', 'Nothing matters'], 'Heavy investment can be good if it earns strong future returns.'),
    q('A', 'scenario', 'A firm’s FCF jumped one year after it delayed equipment repairs. What is fair?', 'Use a multi-year average', ['Trust the jump as the new normal', 'Double the FCF', 'Ignore cash'], 'Delayed spending inflates FCF temporarily.'),
    q('N', 'reasoning', 'Why can cash ratios reveal what P/E hides?', 'Profit may not become cash', ['Cash is always equal to profit', 'P/E counts cash', 'It sets prices'], 'Profits tied up in unpaid bills don’t show in cash.'),
    q('N', 'reasoning', 'Why is FCF useful to owners?', 'It funds debt, dividends and buybacks', ['It pays taxes only', 'It is a loan', 'It is a share split'], 'Free cash is what the firm can use for owners and lenders.')
  ]
},
{
  title: 'Matching Ratios to Industries', level: 'Analytical', minutes: 7,
  objectives: ['Choose suitable ratios for different industries.', 'Explain why industries favor certain ratios.', 'Avoid using the wrong tool.'],
  intro: 'Different businesses earn money in different ways, so some ratios fit them better than others. Using the right ratio for the industry avoids comparisons that look precise but mean little.',
  sections: [
    {h: 'Common pairings', blocks: [
      {p: 'Analysts tend to favor certain ratios by industry. The pairings below are common habits, not rules, and you will see variations.'},
      {table: {head: ['Type of business', 'Commonly used ratios', 'Why'], rows: [['Banks and insurers', 'P/B, P/E', 'Assets are financial and near fair value'], ['Young software firms', 'EV/sales, P/S', 'Profits are often small or negative'], ['Mature consumer firms', 'P/E, FCF yield', 'Steady profits and cash'], ['Railways, utilities, telecoms', 'EV/EBITDA, EV/operating profit', 'Heavy debt and equipment'], ['Cyclical firms', 'P/E on average EPS, P/B', 'Profits swing with the cycle']]}}
    ]},
    {h: 'Choosing well', blocks: [
      {p: 'Start by asking how the business makes money and what drives its value. If its assets are mostly financial, book value matters. If it has heavy debt, use EV ratios. If profits are not yet positive, use sales. If profits are steady and cash-backed, P/E and FCF yield work well.'},
      {p: 'Misusing a ratio can give confident-sounding nonsense. P/B for a software firm tells you little, and P/E for a firm with losses tells you nothing. When you compare firms across industries, use broad measures such as FCF yield with care, and remember that normal levels differ greatly by industry. Within an industry, using the same ratio for every peer keeps comparisons fair.'},
      chk('Which ratio fits a heavily indebted utility best?', 'EV/operating profit', ['P/S alone', 'P/B for software', 'P/E on losses'], ['P/S ignores debt and margins.', 'Book value matters less for a non-financial firm.', 'P/E fails when there are losses.'], 'EV ratios include the debt that dominates a utility’s finances.')
    ]}
  ],
  terms: [['Industry habit', 'A ratio commonly used for a type of business.'], ['Fit', 'How well a ratio matches what drives a firm’s value.'], ['Cross-industry comparison', 'Comparing firms in different industries.']],
  recap: ['Choose ratios that match how a business makes money.', 'Banks: P/B; debt-heavy firms: EV ratios; young firms: sales ratios.', 'Use the same ratio for all peers.'],
  sources: [SRC.finStatements, SRC.finraStatements],
  quiz: [
    q('F', 'concept', 'Which ratio is commonly used for banks?', 'Price-to-book', ['EV/EBITDA', 'P/S', 'Only the PEG ratio'], 'Bank assets are mostly financial and near fair value.'),
    q('F', 'concept', 'Which ratios suit young software firms with losses?', 'Sales-based ratios', ['Price-to-earnings (P/E)', 'Earnings yield', 'Dividend yield'], 'Sales stay positive even when profits are negative or tiny.'),
    c('A', 'EV is $30 billion and EBITDA $4 billion for a telecom. What is EV/EBITDA?', 'ratio', [30, 4], 'num1', [120, 0.1, 34], ok => `Divide EV by EBITDA: 30 ÷ 4 = ${ok} times.`),
    c('A', 'A bank’s market cap is $14B and equity $20B. What is its P/B?', 'ratio', [14, 20], 'num1', [1.4, 34, 6], ok => `Divide market cap by equity: 14 ÷ 20 = ${ok} times book.`),
    q('A', 'scenario', 'Rosa uses P/B to value a software firm. What is the problem?', 'Key assets aren’t on the books', ['P/B is illegal', 'Software has no shares', 'Nothing at all'], 'Code and customer loyalty usually aren’t recorded as assets.'),
    q('A', 'scenario', 'A steel maker is at a cycle peak. Which approach fits better?', 'P/E on average EPS', ['P/E on peak EPS', 'P/S only', 'Dividend yield only'], 'Averaging earnings across the cycle avoids a flattering P/E.'),
    q('N', 'reasoning', 'Why do industries favor different ratios?', 'Value drivers differ', ['Ratios are picked at random', 'Rules require it', 'All firms are alike'], 'Each ratio fits a different way of making money.'),
    q('N', 'reasoning', 'Why use the same ratio for every peer?', 'It keeps comparisons fair', ['It raises your returns over time', 'It sets prices', 'It removes risk'], 'Mixing ratios makes firms look different for no real reason.')
  ]
},
{
  title: 'Using Ratios Together', level: 'Analytical', minutes: 7,
  objectives: ['Combine several ratios into one view.', 'Explain conflicting signals.', 'Avoid cherry-picking ratios.'],
  intro: 'Each ratio is one camera angle on a business. Looking through several at once gives a sturdier view, and when they disagree, the disagreement itself is often the most useful clue.',
  sections: [
    {h: 'Several angles on one firm', blocks: [
      {p: 'Compare a firm with its peers on four or five ratios at once. If most point the same way, the conclusion is sturdier. If they disagree, ask what difference in the business explains it.'},
      {table: {head: ['Fictional firm: Vela Cinemas vs peers', 'Vela', 'Peer average'], rows: [['P/E', '9', '15'], ['EV/EBITDA', '8', '8'], ['P/S', '0.8', '1.2'], ['FCF yield', '3%', '6%'], ['Net debt / EBITDA', '4.0', '1.5']]}}
    ]},
    {h: 'Reading the disagreement', blocks: [
      {p: 'Vela looks cheap on P/E and P/S, but average on EV/EBITDA and weak on FCF yield. The reason is debt: Vela borrows far more than its peers, which inflates EV and eats cash through interest. Once debt is counted, Vela is not cheap at all.'},
      {p: 'Beware **cherry-picking**: choosing whichever ratio supports the conclusion you already want. To avoid it, decide which ratios you will use before looking at the numbers, and report all of them. A firm that looks cheap on every suitable ratio, with no obvious hidden problem, deserves a closer look. A firm that looks cheap on only one deserves a question.'},
      chk('Vela looks cheap on P/E but average on EV/EBITDA. What explains it?', 'Heavy debt', ['No debt', 'Very high growth', 'A share split'], ['Vela has far more debt than peers.', 'Growth doesn’t explain the EV gap.', 'A split doesn’t change these ratios.'], 'Debt raises EV, so EV ratios look less cheap than P/E.')
    ]}
  ],
  terms: [['Cherry-picking', 'Choosing only the facts that support your view.'], ['Conflicting signals', 'Ratios that point in different directions.'], ['Sturdy conclusion', 'A view supported by several measures.']],
  recap: ['Use several ratios against peers.', 'Disagreements reveal differences such as debt.', 'Pick ratios in advance to avoid cherry-picking.'],
  sources: [SRC.finStatements, SRC.finraStatements],
  quiz: [
    q('F', 'concept', 'What is cherry-picking?', 'Choosing only supportive facts', ['Picking fruit', 'Using every ratio', 'A tax rule'], 'It means selecting the ratio that fits what you already think.'),
    q('F', 'concept', 'What makes a valuation view sturdier?', 'Several ratios agreeing', ['Relying on one ratio only', 'Ignoring peers', 'Guessing'], 'Agreement across angles builds confidence.'),
    c('A', 'A firm’s FCF yield is 3% and the peer average 6%. How many points lower is it?', 'diff', [6, 3], 'num1', [9, 2, 0.5], ok => `Subtract: 6 − 3 = ${ok} percentage points below peers.`),
    c('A', 'Net debt is $2 billion and EBITDA $0.5 billion. What is net debt to EBITDA?', 'ratio', [2, 0.5], 'num1', [1, 0.3, 2.5], ok => `Divide net debt by EBITDA: 2 ÷ 0.5 = ${ok} times.`),
    q('A', 'scenario', 'A firm looks cheap on P/E only, and expensive on three others. What next?', 'Find what P/E misses', ['Trust the P/E and ignore the rest', 'Buy at once', 'Ignore the rest'], 'Disagreement often reveals debt, one-offs or weak cash.'),
    q('A', 'scenario', 'Ben picks ratios after seeing which ones make his favorite stock look cheap. What is this?', 'Cherry-picking', ['Good discipline', 'A peer study', 'Diversification'], 'Choosing ratios after the fact biases the result.'),
    q('N', 'reasoning', 'Why choose your ratios before looking at the numbers?', 'To avoid bias', ['It is required by law', 'It sets the price', 'It raises returns'], 'Fixing the method first stops you from bending it.'),
    q('N', 'reasoning', 'Why is a disagreement between ratios useful?', 'It points to a hidden difference', ['Ratios never disagree', 'It means fraud', 'It lowers taxes'], 'Explaining the gap usually reveals something important.')
  ]
},
{
  title: 'A Valuation Dashboard', level: 'Analytical', minutes: 7,
  objectives: ['Build a simple valuation dashboard.', 'Apply it to a fictional firm and peers.', 'Write a balanced valuation view.'],
  intro: 'Bring the unit together with a dashboard: a short table of the ratios that fit the business, compared with peers and the firm’s own history. It gives a clear, honest picture of whether a price looks cheap, fair or demanding.',
  sections: [
    {h: 'Building the dashboard', blocks: [
      {p: 'Pick four or five ratios that suit the business. Show the firm, its peer average and its own five-year average side by side. Add one line on debt so that cheapness caused by borrowing is not missed.'},
      {table: {head: ['Fictional: Brook Outdoor', 'Brook', 'Peer average', 'Brook 5-yr average'], rows: [['P/E (core)', '15', '17', '16'], ['EV/operating profit', '11', '13', '12'], ['P/S', '1.3', '1.4', '1.3'], ['FCF yield', '6.7%', '5.5%', '6.0%'], ['Net debt / EBITDA', '0.8', '1.2', '0.9']]}}
    ]},
    {h: 'Writing the view', blocks: [
      {p: 'Brook looks slightly cheaper than peers on every ratio, close to its own history, and carries less debt. A balanced view: “Brook trades at a modest discount to peers across earnings, sales and cash measures, with lower debt. The price doesn’t seem to assume much growth; the main risk is a new online rival.”'},
      {p: 'A dashboard does not produce a single “right” value. It shows where the price sits compared with peers and history, and whether the ratios agree. The next unit adds a different approach, estimating value directly from future cash flows, which you can then compare with what the dashboard suggests. In TradeQuest, try building a dashboard before each simulated purchase.'},
      chk('Brook’s P/E is 15 and the peer average 17. What discount is that?', '11.8%', ['2%', '13.3%', '88.2%'], ['2 is the gap in points, not a percent.', '13.3% divides by Brook’s P/E.', '88.2% is Brook’s P/E as a share of peers.'], 'Discount = (17 − 15) ÷ 17 = 11.8% below the peer average.')
    ]}
  ],
  terms: [['Valuation dashboard', 'A table of ratios compared with peers and history.'], ['Discount to peers', 'How far below peer ratios a firm trades.'], ['Balanced view', 'A conclusion that weighs value and risk.']],
  recap: ['Pick ratios that fit; compare with peers and history.', 'Include a debt line.', 'A dashboard shows position, not one exact value.'],
  sources: [SRC.finStatements, SRC.finraStatements, SRC.read10k],
  quiz: [
    q('F', 'concept', 'What does a valuation dashboard compare a firm with?', 'Peers and its own history', ['Only the weather this season', 'Only its logo', 'Only one rival’s CEO'], 'It shows ratios side by side with peers and past averages.'),
    q('F', 'concept', 'Why include a debt line on the dashboard?', 'To catch debt-driven cheapness', ['Debt never matters', 'To raise sales', 'To lower taxes'], 'A firm can look cheap simply because it borrows heavily.'),
    c('A', 'A firm’s EV/operating profit is 11 and the peer average 13. What discount is that?', 'pctChange', [13, 11], 'pct1', [-2, 18.2, -18.2], ok => `Change ÷ peer average: (11 − 13) ÷ 13 = ${ok}.`),
    c('A', 'A firm’s FCF yield is 6.7% and the peer average 5.5%. How many points higher is it?', 'diff', [6.7, 5.5], 'num1', [12.2, 0.8, 21.8], ok => `Subtract: 6.7 − 5.5 = ${ok} percentage points above peers.`),
    q('A', 'scenario', 'A firm is cheaper than peers on all ratios and has less debt. What is fair?', 'It may be modestly priced', ['It must double in price soon', 'It’s risk-free', 'Ratios are useless'], 'Consistent signals with low debt suggest a modest price, not a sure gain.'),
    q('A', 'scenario', 'A firm looks cheap only on P/E and has twice the peers’ debt. What is fair?', 'Debt may explain it', ['It is a clear bargain', 'Debt doesn’t matter', 'Sell everything'], 'Borrowing can make P/E look cheap while EV ratios do not.'),
    q('N', 'reasoning', 'Why doesn’t a dashboard give one exact value?', 'It shows relative position', ['It always gives one exact value', 'It ignores price', 'It sets the price'], 'Ratios compare prices, rather than estimating value directly.'),
    q('N', 'reasoning', 'Why compare dashboard results with cash-flow methods?', 'Different methods check each other', ['They always agree', 'Cash flow is illegal', 'It lowers risk to zero'], 'Agreement between methods builds confidence in a view.')
  ]
}
];

const exam = [
  x(1, 'F', 'concept', 'Why can P/E fail for a firm with losses?', 'Earnings are negative', ['The share price is zero', 'Sales are zero', 'It has no debt at all'], 'Dividing price by a loss gives a meaningless result.'),
  x(1, 'N', 'reasoning', 'Why do analysts use several valuation ratios?', 'Each shows a different angle', ['One always wins', 'They are identical', 'It removes all risk'], 'Sales, assets, operating profit and cash each reveal something.'),
  xc(2, 'A', 'Market cap is $8 billion and revenue $2 billion. What is P/S?', 'ratio', [8, 2], 'num1', [0.3, 16, 10], ok => `Divide market cap by revenue: 8 ÷ 2 = ${ok} times sales.`),
  x(2, 'A', 'scenario', 'A retailer trades at 0.3× sales. Is that clearly cheap?', 'Not by itself', ['Yes, always', 'It must rise', 'It has no risk'], 'Low-margin businesses normally have low P/S ratios.'),
  xc(3, 'A', 'A firm trades at 4× sales with a 20% net margin. What is its implied P/E?', 'ratio', [4, 0.2], 'num1', [0.8, 80, 5], ok => `Divide P/S by margin: 4 ÷ 0.20 = ${ok} times earnings.`),
  x(3, 'N', 'reasoning', 'Why test a P/S with a realistic margin?', 'To check the price is plausible', ['To raise sales', 'To lower taxes', 'To set dividends'], 'It shows the earnings the price really assumes.'),
  xc(4, 'A', 'Price is $24 and book value per share is $30. What is P/B?', 'ratio', [24, 30], 'num1', [1.3, 54, 6], ok => `Divide price by book value per share: $24 ÷ $30 = ${ok} times book.`),
  x(4, 'F', 'concept', 'What supports a higher P/B for a bank?', 'Higher return on equity', ['More bad loans on its books', 'Lower profits', 'More risk'], 'Earning more on equity makes each dollar of book worth more.'),
  xc(5, 'A', 'EV is $10 billion and operating profit $0.8 billion. What is EV to operating profit?', 'ratio', [10, 0.8], 'num1', [8, 0.1, 10.8], ok => `Divide EV by operating profit: 10 ÷ 0.8 = ${ok} times.`),
  x(5, 'A', 'scenario', 'Two firms share a P/E of 12; one has heavy debt. On EV ratios, which is pricier?', 'The indebted firm', ['The debt-free firm', 'Equal', 'Neither'], 'Debt adds to EV, raising the cost of the whole business.'),
  x(6, 'F', 'concept', 'What is EBITDA?', 'Operating profit before D&A', ['Net income after tax', 'Sales minus tax', 'Cash in the bank'], 'EBITDA adds depreciation and amortization back to operating profit.'),
  x(6, 'N', 'reasoning', 'Why can EBITDA flatter an airline?', 'It ignores aircraft replacement', ['It counts all costs', 'Airlines have no assets', 'It lowers sales'], 'Depreciation reflects real wear on expensive equipment.'),
  xc(7, 'A', 'Market cap is $2 billion and FCF is $150 million. What is the FCF yield?', 'pctOf', [150, 2000], 'pct1', [13.3, 0.8, 75], ok => `Divide FCF by market cap: 150 ÷ 2,000 = ${ok} a year.`),
  x(7, 'A', 'scenario', 'Two firms have equal market caps; one produces 4× the free cash. Which is cheaper on FCF?', 'The higher-FCF firm', ['The lower-FCF firm', 'They are equal on FCF', 'Neither'], 'More free cash for the same price means a higher FCF yield.'),
  x(8, 'F', 'concept', 'Which ratio fits young loss-making software firms?', 'EV/sales or P/S', ['P/E ratio', 'P/B', 'Earnings yield on profit'], 'Sales-based ratios still work when profits are negative.'),
  x(8, 'N', 'reasoning', 'Why is P/B weak for software firms?', 'Key assets aren’t recorded', ['They have no equity', 'Software is illegal', 'Prices are fixed'], 'Code and customer loyalty rarely appear on the balance sheet.'),
  x(9, 'A', 'scenario', 'A firm is cheap on P/E but average on EV/EBITDA and weak on FCF. Likely cause?', 'Heavy debt', ['No debt', 'Fast growth', 'A share split'], 'Debt inflates EV and drains cash through interest.'),
  x(9, 'F', 'concept', 'How can you avoid cherry-picking ratios?', 'Choose them in advance', ['Pick the cheapest one you find', 'Use one ratio', 'Ignore peers'], 'Fixing your method first prevents biased selection.'),
  xc(10, 'A', 'A firm’s P/S is 1.3 and the peer average 1.4. What discount is that?', 'pctChange', [1.4, 1.3], 'pct1', [-0.1, 7.7, -1.3], ok => `Change ÷ peer average: (1.3 − 1.4) ÷ 1.4 = ${ok}.`),
  x(10, 'N', 'reasoning', 'What does a valuation dashboard show best?', 'Price relative to peers and history', ['One exact value', 'Future prices', 'Guaranteed returns'], 'It places the price in context rather than giving a precise value.')
];

module.exports = {unit: 33, tier: 'compact', status: 'complete', title: 'Price-to-Sales and Other Valuation Ratios', lessons, exam, sources: SRC};
