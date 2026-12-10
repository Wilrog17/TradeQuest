/* Unit 23: Revenue, Expenses, and Profit (compact tier).
   Standard accounting concepts: revenue is recognized when earned, gross profit, operating profit, net income,
   depreciation spreads an asset's cost over its useful life, gross/operating/net margins. All companies and figures
   are fictional. Checked 2026-12-10. */
const {pick} = require('./sources');
const {q, x, c, xc, chk} = require('./compact');
const SRC = pick('finStatements', 'finraStatements', 'stocks');

const lessons = [
{
  title: 'Revenue and When It Counts', level: 'Foundational', minutes: 8,
  objectives: ['Explain when revenue is recorded.', 'Distinguish cash received from revenue earned.', 'Describe deferred revenue.'],
  intro: 'Revenue looks simple: money from customers. But accountants record revenue when it is earned, which is not always when cash arrives. That timing difference explains many puzzles in company reports.',
  sections: [
    {h: 'Earned, not just received', blocks: [
      {p: 'Under the accounting rules used by U.S. public companies, revenue is generally recorded, or **recognized**, when the company delivers the goods or services it promised, not simply when cash changes hands. A store that sells a shirt records revenue at the sale. A software firm paid $1,200 up front for a year of service records about $100 of revenue each month as it provides the service. The unearned part sits on the balance sheet as **deferred revenue**, an obligation to deliver later.'},
      {calc: {title: 'Worked example: a prepaid subscription (fictional)', given: ['A customer pays $1,200 on January 1 for 12 months of service.'], steps: ['Revenue each month: 1,200 ÷ 12 = $100.', 'Revenue by March 31: 3 × 100 = $300.', 'Deferred revenue left: 1,200 − 300 = $900.'], result: 'Cash arrived all at once, but revenue is earned month by month.'}}
    ]},
    {h: 'Why timing matters', blocks: [
      {p: 'Matching revenue to delivery gives a truer picture of how a business performed in a period. It also means revenue and cash can differ: a company selling on credit records revenue before collecting cash, while a subscription business collects cash before recording revenue. Investors look at both. Aggressive or improper revenue recognition, such as booking sales before delivery, has been behind many accounting scandals, so unusual revenue jumps deserve a careful look.'},
      chk('A customer pays in December for a service delivered in February. When is the revenue recognized?', 'In February', ['In December', 'Never', 'Split evenly over the year'], ['Cash came in December, but nothing was delivered yet.', 'The revenue is recognized once the service is delivered.', 'Revenue follows delivery, not an even split.'], 'Revenue is recorded when the promised service is delivered.')
    ]}
  ],
  terms: [['Revenue recognition', 'Recording revenue when goods or services are delivered.'], ['Deferred revenue', 'Cash received for goods or services not yet delivered.'], ['Sales on credit', 'Sales where customers pay later.']],
  recap: ['Revenue is recorded when earned through delivery.', 'Cash and revenue can arrive at different times.', 'Deferred revenue is an obligation to deliver later.'],
  sources: [SRC.finStatements],
  quiz: [
    q('F', 'concept', 'When is revenue generally recognized?', 'When goods or services are delivered', ['Only when a sales contract is signed', 'Only on the last day of the fiscal year', 'Only when the company’s stock price rises'], 'Revenue follows delivery of what was promised.'),
    q('F', 'concept', 'What is deferred revenue?', 'Cash for service not yet delivered', ['Revenue that was lost and never earned', 'Income taxes the firm has not yet paid', 'A loan the company made to its bank'], 'It is an obligation to deliver goods or services later.'),
    c('A', 'A $2,400 yearly plan is paid up front. How much revenue is recognized per month?', 'ratio', [2400, 12], 'usd', [2400, 240, 120], ok => `Spread the payment evenly over 12 months: 2,400 ÷ 12 = ${ok}.`),
    c('A', 'A $2,400 yearly plan is paid up front. How much is still deferred after 5 months?', 'diff', [2400, 1000], 'usd', [1000, 2000, 480], ok => `Earned so far is 5 × $200 = $1,000; deferred is 2,400 − 1,000 = ${ok}.`),
    q('A', 'scenario', 'A firm ships goods in June but the customer pays in August. When is revenue recorded?', 'In June', ['In August only', 'Never at all', 'Half in each month'], 'Revenue is recognized on delivery, even before payment.'),
    q('A', 'scenario', 'A company books a big sale before shipping anything. What should Lee suspect?', 'Improper recognition', ['Strong pricing power', 'A normal practice everywhere', 'Deferred revenue rules'], 'Recording revenue before delivery breaks recognition rules.'),
    q('N', 'reasoning', 'Why can a subscription firm report less revenue than cash collected?', 'Cash arrives before delivery', ['It hides revenue illegally', 'Customers pay twice', 'Taxes reduce its revenue'], 'Up-front payments become revenue only as service is provided.'),
    q('N', 'reasoning', 'Why do investors scrutinize sudden revenue jumps?', 'Recognition can be abused', ['Revenue never changes', 'Jumps are always fraud', 'Jumps lower taxes'], 'Some scandals involved booking revenue too early.')
  ]
},
{
  title: 'Cost of Goods Sold and Gross Profit', level: 'Foundational', minutes: 8,
  objectives: ['Define cost of goods sold.', 'Calculate gross profit.', 'Explain what gross profit shows.'],
  intro: 'The first cost subtracted from revenue is the direct cost of what was sold. What remains, gross profit, shows how much a company earns on its products before paying for everything else it does.',
  sections: [
    {h: 'Direct costs', blocks: [
      {p: '**Cost of goods sold (COGS)**, also called cost of sales or cost of revenue, includes the direct costs of producing what was sold: materials, factory labor and production overhead for a manufacturer, or the purchase cost of goods for a retailer. Service and software companies report similar direct costs, such as hosting or support staff. Costs of items still sitting in inventory are not included until those items are sold.'},
      {calc: {title: 'Worked example: gross profit (fictional)', given: ['Revenue: $5,000,000. Cost of goods sold: $3,100,000.'], steps: ['Gross profit: 5,000,000 − 3,100,000 = $1,900,000.', 'Gross margin: 1,900,000 ÷ 5,000,000 = 38%.'], result: 'The company keeps 38 cents of each sales dollar after direct costs.'}}
    ]},
    {h: 'What gross profit shows', blocks: [
      {p: '**Gross profit** is revenue minus COGS. It shows how profitable the products themselves are, before selling, administrative and research costs. A high gross margin suggests pricing power or efficient production; a low one leaves little room for other expenses. Gross margins vary greatly by industry: software often has high gross margins, while grocery stores have low ones. Changes over time can reveal rising input costs or price pressure.'},
      chk('A retailer buys a jacket for $60 and sells it for $100. What is its gross profit on the jacket?', '$40', ['$100', '$60', '$160'], ['$100 is the revenue, not the profit.', '$60 is the cost of the jacket.', '$160 adds cost and price instead of subtracting.'], 'Gross profit is the $100 price minus the $60 cost.')
    ]}
  ],
  terms: [['Cost of goods sold', 'Direct costs of producing or buying what was sold.'], ['Gross profit', 'Revenue minus cost of goods sold.'], ['Gross margin', 'Gross profit divided by revenue.']],
  recap: ['COGS are the direct costs of items sold.', 'Gross profit = revenue − COGS.', 'Gross margins vary widely by industry.'],
  sources: [SRC.finStatements, SRC.finraStatements],
  quiz: [
    q('F', 'concept', 'Which cost is part of COGS for a manufacturer?', 'Raw materials', ['Headquarters rent', 'Television advertising', 'Interest on its loans'], 'Materials are a direct cost of producing goods.'),
    q('F', 'concept', 'How is gross profit calculated?', 'Revenue minus COGS', ['Revenue minus all taxes', 'COGS minus advertising', 'Net income plus interest'], 'Gross profit subtracts only the direct costs of sales.'),
    c('A', 'Revenue is $8 million and COGS $5.2 million. What is gross profit?', 'diff', [8, 5.2], 'num1', [13.2, 5.2, 1.5], ok => `Subtract COGS from revenue: 8 − 5.2 = ${ok} million.`),
    c('A', 'Revenue is $8 million and gross profit $2.8 million. What is the gross margin?', 'margin', [2.8, 8], 'pct1', [65, 28, 286], ok => `Divide gross profit by revenue to get the margin: 2.8 ÷ 8 = ${ok}.`),
    c('A', 'A grocer earns $1.2 million gross profit on $5 million revenue. What is its gross margin?', 'margin', [1.2, 5], 'pct1', [76, 12, 41.7], ok => `Divide gross profit by revenue to get the margin: 1.2 ÷ 5 = ${ok}.`),
    q('A', 'scenario', 'Material costs jump 20% and prices stay the same. What happens to gross margin?', 'It falls', ['It rises sharply', 'It stays exactly the same', 'It doubles overnight'], 'Higher direct costs with flat prices shrink gross profit.'),
    q('N', 'reasoning', 'Why are unsold goods not in COGS yet?', 'Costs match the sales they produce', ['Unsold goods cost the company nothing', 'Inventory is treated as a kind of tax', 'Accounting rules ignore inventory entirely'], 'Costs move to COGS when the related items are sold.'),
    q('N', 'reasoning', 'What can a high gross margin suggest?', 'Pricing power or efficiency', ['Huge advertising budgets', 'Heavy debt payments', 'Low revenue overall'], 'Selling well above direct cost points to a strong product position.')
  ]
},
{
  title: 'Operating Expenses', level: 'Foundational', minutes: 8,
  objectives: ['Identify the main operating expenses.', 'Calculate expense ratios.', 'Explain why operating expenses are watched.'],
  intro: 'After direct costs, a company still pays to sell its products, run the organization and develop new ones. These operating expenses can make the difference between a product that sells well and a business that makes money.',
  sections: [
    {h: 'The main categories', blocks: [
      {p: '**Operating expenses** are the costs of running the business that are not part of COGS. The largest categories are usually **selling, general and administrative (SG&A)** costs, which include sales staff, marketing, office rent and corporate salaries, and **research and development (R&D)**, the cost of creating new products. Companies may also report depreciation and amortization separately. These costs support the whole business rather than any single unit sold.'},
      {table: {head: ['Expense', 'Examples'], rows: [['Selling', 'Sales commissions, advertising, promotions'], ['General and administrative', 'Executive pay, accounting, legal, office rent'], ['Research and development', 'Engineers, labs, product design'], ['Depreciation and amortization', 'Spreading the cost of long-lived assets']]}}
    ]},
    {h: 'Watching expenses', blocks: [
      {p: 'Investors often compare operating expenses with revenue. If SG&A grows faster than revenue for several years, the company may be losing efficiency. High R&D spending can be a sign of investment in future growth or of spending that is not paying off; the results show over time. Comparing these ratios with similar companies helps reveal whether a business is lean or bloated.'},
      {calc: {title: 'Worked example: expense ratios (fictional)', given: ['Revenue: $40 million. SG&A: $9 million. R&D: $4 million.'], steps: ['SG&A ratio: 9 ÷ 40 = 22.5%.', 'R&D ratio: 4 ÷ 40 = 10%.'], result: 'Operating expenses take 32.5 cents of each sales dollar.'}},
      chk('Which is a research and development expense?', 'Engineers designing new products', ['Factory materials for current goods', 'Interest on a bank loan', 'Income taxes paid to the government'], ['Materials for current goods are part of COGS.', 'Interest is a financing cost, not an operating one.', 'Taxes are subtracted later, not part of R&D.'], 'R&D covers the cost of creating new products.')
    ]}
  ],
  terms: [['Operating expenses', 'Costs of running the business other than COGS.'], ['SG&A', 'Selling, general and administrative expenses.'], ['R&D', 'Research and development spending on new products.']],
  recap: ['Operating expenses include SG&A and R&D.', 'Compare expenses with revenue over time.', 'Rising expense ratios can signal lost efficiency.'],
  sources: [SRC.finStatements],
  quiz: [
    q('F', 'concept', 'What does SG&A stand for?', 'Selling, general and administrative', ['Sales growth and total assets', 'Stock gains and customer accounts', 'Shares given to staff annually'], 'SG&A covers selling and general running costs.'),
    q('F', 'concept', 'Which is an operating expense?', 'Advertising', ['Raw materials sold', 'Income tax', 'Loan interest'], 'Advertising is a selling cost within operating expenses.'),
    c('A', 'Revenue is $60 million and SG&A $15 million. What is the SG&A ratio?', 'pctOf', [15, 60], 'pct1', [400, 45, 15], ok => `Divide SG&A by revenue: 15 ÷ 60 = ${ok}.`),
    c('A', 'Revenue is $60 million and R&D $7.2 million. What is the R&D ratio?', 'pctOf', [7.2, 60], 'pct1', [8.3, 72, 52.8], ok => `Divide R&D by revenue: 7.2 ÷ 60 = ${ok}.`),
    c('A', 'SG&A is $9 million and R&D $4.5 million. What are total operating expenses?', 'sum', [9, 4.5], 'num1', [4.5, 2, 40.5], ok => `Add the two categories: 9 + 4.5 = ${ok} million.`),
    q('A', 'scenario', 'Revenue grows 5% but SG&A grows 15% for three years. What should Nia notice?', 'Falling efficiency', ['Rising efficiency', 'No change at all', 'Lower costs overall'], 'Expenses outpacing revenue squeeze profits over time.'),
    q('N', 'reasoning', 'Why can high R&D be good or bad?', 'It depends on results', ['R&D is always wasted', 'R&D always pays off', 'R&D is a tax'], 'Spending creates value only if it produces successful products.'),
    q('N', 'reasoning', 'Why compare expense ratios with similar firms?', 'Norms differ by industry', ['All firms are identical', 'Ratios never change', 'Laws set ratios'], 'Peers show whether a company is lean or bloated for its industry.')
  ]
},
{
  title: 'Operating Profit', level: 'Analytical', minutes: 8,
  objectives: ['Calculate operating profit.', 'Explain what operating profit measures.', 'Calculate operating margin.'],
  intro: 'Operating profit shows how much a company earns from its main business, after all the costs of making and selling its products but before interest and taxes. It is one of the clearest views of how well the core business performs.',
  sections: [
    {h: 'From gross to operating', blocks: [
      {p: '**Operating profit**, often called **operating income**, equals gross profit minus operating expenses. It reflects the results of the company’s core activities, without the effects of how it is financed (interest) or taxed. Because it leaves out financing, it helps compare companies with different amounts of debt. **Operating margin** divides operating profit by revenue.'},
      {calc: {title: 'Worked example: operating profit (fictional)', given: ['Revenue: $50 million. COGS: $30 million. Operating expenses: $12 million.'], steps: ['Gross profit: 50 − 30 = $20 million.', 'Operating profit: 20 − 12 = $8 million.', 'Operating margin: 8 ÷ 50 = 16%.'], result: 'The core business keeps 16 cents of each sales dollar before interest and taxes.'}}
    ]},
    {h: 'Reading it', blocks: [
      {p: 'A business can have a healthy gross margin but weak operating profit if its operating expenses are high. Rising operating margins usually mean the company is gaining efficiency or pricing power; falling margins can mean rising costs or competition. Some companies report adjusted operating figures that exclude certain items; read what was excluded and why before relying on them.'},
      chk('Gross profit is $30 million and operating expenses are $34 million. What is operating profit?', 'A $4 million loss', ['A $64 million profit', 'A $30 million profit', 'Exactly zero'], ['Adding the two numbers is the wrong operation.', 'Operating expenses must be subtracted from gross profit.', 'The expenses exceed gross profit by $4 million.'], '30 − 34 = −4, an operating loss of $4 million.')
    ]}
  ],
  terms: [['Operating profit', 'Gross profit minus operating expenses.'], ['Operating margin', 'Operating profit divided by revenue.'], ['Adjusted figure', 'A company-defined measure that excludes certain items.']],
  recap: ['Operating profit = gross profit − operating expenses.', 'It excludes interest and taxes.', 'Operating margin = operating profit ÷ revenue.'],
  sources: [SRC.finStatements, SRC.finraStatements],
  quiz: [
    q('F', 'concept', 'What does operating profit leave out?', 'Interest and taxes', ['Cost of goods sold', 'Selling expenses', 'Research spending'], 'It measures the core business before financing and taxes.'),
    q('F', 'concept', 'How is operating margin calculated?', 'Operating profit ÷ revenue', ['Revenue ÷ total assets', 'Net income ÷ shares', 'COGS ÷ operating profit'], 'It shows operating profit per dollar of sales.'),
    c('A', 'Gross profit is $22 million and operating expenses $14 million. What is operating profit?', 'diff', [22, 14], 'num1', [36, 14, 1.6], ok => `Subtract operating expenses from gross profit: 22 − 14 = ${ok} million.`),
    c('A', 'Operating profit is $9 million on $75 million revenue. What is the operating margin?', 'margin', [9, 75], 'pct1', [8.3, 66, 9], ok => `Divide operating profit by revenue to get the margin: 9 ÷ 75 = ${ok}.`),
    c('A', 'Revenue is $100 million, COGS $55 million, operating expenses $31 million. What is operating profit?', 'diff', [45, 31], 'num1', [45, 76, 24], ok => `Gross profit is 100 − 55 = 45; less operating expenses: 45 − 31 = ${ok} million.`),
    q('A', 'scenario', 'Two firms have equal operating profit but one has much more debt. Which measure compares them fairly?', 'Operating profit', ['Net income alone', 'Interest expense', 'Share count'], 'Operating profit is unaffected by financing choices.'),
    q('N', 'reasoning', 'Why check what adjusted figures exclude?', 'Exclusions can flatter results', ['Adjusted figures are audited every day', 'Adjusted figures include every cost', 'Adjusted figures set the stock price'], 'Removing costs can make performance look better than it is.'),
    q('N', 'reasoning', 'Why can a high gross margin still mean low operating profit?', 'Operating expenses are high', ['COGS is too low', 'Taxes are zero', 'Revenue is fixed'], 'Heavy selling, admin or R&D costs can absorb gross profit.')
  ]
},
{
  title: 'Interest, Taxes and Net Income', level: 'Foundational', minutes: 8,
  objectives: ['Move from operating profit to net income.', 'Calculate pre-tax income and taxes.', 'Explain why net income is called the bottom line.'],
  intro: 'Operating profit is not what owners finally earn. Interest on debt and income taxes come next. What remains is net income, the bottom line that belongs to shareholders.',
  sections: [
    {h: 'The last steps', blocks: [
      {p: 'From operating profit, a company subtracts **interest expense** on its debt and adds any interest income, giving **pre-tax income**. It then subtracts **income tax expense**. What remains is **net income**, often called the **bottom line** because it is the last line of the income statement. Net income can be paid out as dividends, used to buy back shares or kept in the business. Dividing net income by shares outstanding gives earnings per share.'},
      {calc: {title: 'Worked example: to the bottom line (fictional)', given: ['Operating profit: $8 million. Interest expense: $1 million. Tax rate: 25%.'], steps: ['Pre-tax income: 8 − 1 = $7 million.', 'Taxes: 0.25 × 7 = $1.75 million.', 'Net income: 7 − 1.75 = $5.25 million.'], result: 'Shareholders’ profit is $5.25 million.'}}
    ]},
    {h: 'What affects it', blocks: [
      {p: 'Two companies with the same operating profit can have different net income because of debt levels and taxes. Heavy borrowing raises interest expense and lowers net income. Tax rates differ by country and can vary from year to year because of credits, losses carried forward or one-time items. Net income also includes non-operating gains or losses, such as selling an investment, which may not repeat.'},
      chk('Why is net income called the bottom line?', 'It is the last line', ['It is always the smallest', 'It is set by the IRS', 'It equals revenue'], ['Net income is not always the smallest figure in a report.', 'The IRS does not set a company’s net income.', 'Net income is what remains after all costs, not revenue.'], 'Net income appears at the bottom of the income statement.')
    ]}
  ],
  terms: [['Pre-tax income', 'Income after interest but before income taxes.'], ['Net income', 'Profit left after all expenses, interest and taxes.'], ['Interest expense', 'The cost of borrowing money.']],
  recap: ['Operating profit − interest = pre-tax income.', 'Pre-tax income − taxes = net income.', 'Debt and taxes explain gaps between firms.'],
  sources: [SRC.finStatements],
  quiz: [
    q('F', 'concept', 'What comes right after subtracting interest from operating profit?', 'Pre-tax income', ['Gross profit', 'Revenue', 'COGS'], 'Operating profit less interest gives income before taxes.'),
    q('F', 'concept', 'What can a company do with net income?', 'Pay dividends or reinvest', ['Only pay suppliers', 'Only pay interest', 'Nothing at all'], 'Net income belongs to shareholders and can be paid out or kept.'),
    c('A', 'Operating profit is $12 million and interest expense $2 million. What is pre-tax income?', 'diff', [12, 2], 'num1', [14, 2, 6], ok => `Subtract interest from operating profit: 12 − 2 = ${ok} million.`),
    c('A', 'Pre-tax income is $10 million taxed at 21%. What is the tax?', 'share', [10, 21], 'num1', [7.9, 21, 0.5], ok => `Multiply pre-tax income by the rate: 21% × 10 = ${ok} million.`),
    c('A', 'Pre-tax income is $10 million and taxes $2.1 million. What is net income?', 'diff', [10, 2.1], 'num1', [12.1, 2.1, 4.8], ok => `Subtract taxes from pre-tax income: 10 − 2.1 = ${ok} million.`),
    q('A', 'scenario', 'Firm A borrows heavily; Firm B has no debt. Both earn $20 million operating profit. Which has higher net income?', 'Firm B', ['Firm A', 'They are equal', 'Neither has any'], 'Without interest expense, more operating profit reaches the bottom line.'),
    q('N', 'reasoning', 'Why can tax expense vary from year to year?', 'Credits and one-time items', ['Tax is fixed by law', 'Taxes are optional', 'Revenue never changes'], 'Credits, past losses and unusual items change the effective rate.'),
    q('N', 'reasoning', 'Why check net income for non-operating gains?', 'They may not repeat', ['They always repeat', 'They are illegal', 'They are revenue'], 'Gains like selling an investment can inflate one year’s results.')
  ]
},
{
  title: 'Depreciation and Amortization', level: 'Analytical', minutes: 9,
  objectives: ['Explain why long-lived asset costs are spread out.', 'Calculate straight-line depreciation.', 'Explain why depreciation is a non-cash expense.'],
  intro: 'A delivery truck bought today will be used for years. Charging its whole cost to one year would make that year look terrible and later years look too good. Depreciation spreads the cost over the years the asset helps earn revenue.',
  sections: [
    {h: 'Spreading the cost', blocks: [
      {p: '**Depreciation** allocates the cost of a physical asset, such as machinery, vehicles or buildings, over its **useful life**. The simplest method, **straight-line depreciation**, charges an equal amount each year: the cost minus any expected **salvage value**, divided by the useful life. **Amortization** does the same for certain intangible assets, such as patents or software purchased by the company. Land is generally not depreciated.'},
      {calc: {title: 'Worked example: straight-line depreciation (fictional)', given: ['A machine costs $100,000, will last 8 years and is expected to sell for $20,000 at the end.'], steps: ['Amount to depreciate: 100,000 − 20,000 = $80,000.', 'Yearly depreciation: 80,000 ÷ 8 = $10,000.'], result: 'The income statement shows $10,000 of depreciation each year for 8 years.'}}
    ]},
    {h: 'A non-cash expense', blocks: [
      {p: 'The cash for the machine left the company when it was bought. Depreciation in later years reduces reported profit but does not use cash that year, so it is called a **non-cash expense**. That is one reason profit and cash flow differ, which a later unit covers. Depreciation still reflects a real cost: assets wear out and must eventually be replaced, so a business that ignores replacement spending overstates its true earning power.'},
      chk('A company buys a $50,000 truck expected to last 5 years with no salvage value. What is yearly straight-line depreciation?', '$10,000', ['$50,000', '$5,000', '$250,000'], ['Charging the full cost in one year is not straight-line.', '$5,000 would spread the cost over 10 years.', '$250,000 multiplies instead of divides.'], 'Divide the cost by the useful life: 50,000 ÷ 5 years = $10,000 a year.')
    ]}
  ],
  terms: [['Depreciation', 'Spreading a physical asset’s cost over its useful life.'], ['Amortization', 'Spreading certain intangible assets’ costs over time.'], ['Salvage value', 'What an asset is expected to be worth at the end of its life.']],
  recap: ['Depreciation spreads asset costs over useful life.', 'Straight-line = (cost − salvage) ÷ life.', 'It is non-cash but reflects real wear.'],
  sources: [SRC.finStatements],
  quiz: [
    q('F', 'concept', 'What does depreciation spread over time?', 'A physical asset’s cost', ['A company’s revenue', 'Its dividend payments', 'Its income taxes'], 'Depreciation allocates asset costs across their useful life.'),
    q('F', 'concept', 'Which asset is generally not depreciated?', 'Land', ['Machinery', 'Delivery trucks', 'Office computers'], 'Land is not considered to wear out, so it is not depreciated.'),
    c('A', 'Equipment costs $72,000, lasts 6 years and has no salvage value. What is yearly depreciation?', 'ratio', [72000, 6], 'usd', [432000, 72000, 6000], ok => `Divide cost by useful life: 72,000 ÷ 6 = ${ok}.`),
    c('A', 'A $45,000 machine has $5,000 salvage and a 10-year life. What is yearly depreciation?', 'ratio', [40000, 10], 'usd', [4500, 5000, 400000], ok => `Depreciate cost minus salvage: (45,000 − 5,000) ÷ 10 = ${ok}.`),
    c('A', 'A $45,000 machine depreciates $4,000 a year. What is its book value after 3 years?', 'diff', [45000, 12000], 'usd', [12000, 41000, 57000], ok => `Subtract 3 years of depreciation: 45,000 − 3 × 4,000 = ${ok}.`),
    q('A', 'scenario', 'A firm reports high profit but its old equipment needs costly replacement soon. What is overstated?', 'True earning power', ['Its revenue', 'Its tax rate', 'Its share count'], 'Ignoring replacement needs overstates what the business really earns.'),
    q('N', 'reasoning', 'Why is depreciation called non-cash?', 'Cash left at purchase', ['It is never paid', 'It is a tax refund', 'It is a type of revenue'], 'The cash was spent when the asset was bought, not each year.'),
    q('N', 'reasoning', 'Why spread asset costs instead of expensing them at once?', 'To match costs with revenue', ['To hide all costs', 'To raise taxes', 'To avoid audits'], 'The asset helps earn revenue for years, so its cost is spread too.')
  ]
},
{
  title: 'Profit Margins', level: 'Analytical', minutes: 9,
  objectives: ['Calculate gross, operating and net margins.', 'Interpret what each margin reveals.', 'Use margins to locate cost problems.'],
  intro: 'Margins turn dollar figures into percentages, so you can compare a company across years or against rivals of any size. Looking at three margins together shows where in the business profits are made or lost.',
  sections: [
    {h: 'Three margins', blocks: [
      {p: '**Gross margin** is gross profit divided by revenue and shows product-level profitability. **Operating margin** is operating profit divided by revenue and shows the core business after running costs. **Net margin** is net income divided by revenue and shows what reaches shareholders after interest and taxes. Each step down includes more costs, so margins normally get smaller from gross to net.'},
      {table: {head: ['Line (fictional)', 'Amount', 'Margin'], rows: [['Revenue', '$200 million', '100%'], ['Gross profit', '$90 million', '45%'], ['Operating profit', '$30 million', '15%'], ['Net income', '$20 million', '10%']]}}
    ]},
    {h: 'Finding the problem', blocks: [
      {p: 'Comparing the margins shows where costs bite. If gross margin is healthy but operating margin is thin, operating expenses are heavy. If operating margin is fine but net margin is thin, interest or taxes are large. Tracking all three over several years reveals whether problems come from product pricing, overhead or financing. Margins should be compared with similar companies, since industries differ widely.'},
      {calc: {title: 'Worked example: diagnosing margins (fictional)', given: ['Revenue: $80 million. Gross profit: $40 million. Operating profit: $4 million. Net income: $1 million.'], steps: ['Gross margin: 40 ÷ 80 = 50%.', 'Operating margin: 4 ÷ 80 = 5%.', 'Net margin: 1 ÷ 80 = 1.25%.'], result: 'The big drop from 50% to 5% points to heavy operating expenses.'}},
      chk('Gross margin is 60% but operating margin is 3%. Where are most costs?', 'Operating expenses', ['Cost of goods sold', 'Income taxes', 'Interest payments'], ['A 60% gross margin means COGS is modest.', 'Taxes come after operating profit, so they do not explain this gap.', 'Interest also comes after operating profit.'], 'The gap between gross and operating margin is operating expenses.')
    ]}
  ],
  terms: [['Net margin', 'Net income divided by revenue.'], ['Margin analysis', 'Comparing margins to locate costs.'], ['Peer comparison', 'Comparing a company with similar firms.']],
  recap: ['Gross, operating and net margins step down.', 'Gaps between margins locate costs.', 'Compare margins over time and with peers.'],
  sources: [SRC.finStatements, SRC.finraStatements],
  quiz: [
    q('F', 'concept', 'Which margin shows what reaches shareholders?', 'Net margin', ['Gross margin', 'Operating margin', 'Contribution margin'], 'Net margin uses net income, after interest and taxes.'),
    q('F', 'concept', 'Which margin is normally the largest?', 'Gross margin', ['Net margin', 'Operating margin', 'Tax margin'], 'Gross margin subtracts the fewest costs.'),
    c('A', 'Net income is $6 million on $120 million revenue. What is the net margin?', 'margin', [6, 120], 'pct1', [20, 0.05, 6], ok => `Divide net income by revenue to get the margin: 6 ÷ 120 = ${ok}.`),
    c('A', 'Gross profit is $54 million on $120 million revenue. What is the gross margin?', 'margin', [54, 120], 'pct1', [22.2, 54, 66], ok => `Divide gross profit by revenue to get the margin: 54 ÷ 120 = ${ok}.`),
    c('A', 'Operating margin is 14% and net margin 9%. How many points go to interest and taxes?', 'diff', [14, 9], 'num1', [23, 1.6, 9], ok => `Subtract net margin from operating margin: 14 − 9 = ${ok} points.`),
    q('A', 'scenario', 'Operating margin is strong but net margin is thin. What should Sam check?', 'Interest and taxes', ['Product prices', 'Material costs', 'Sales staff'], 'Costs below operating profit explain the gap.'),
    q('N', 'reasoning', 'Why convert dollar profits into margins?', 'To compare firms of any size', ['To raise profits', 'To hide costs', 'To lower taxes'], 'Percentages make firms of different sizes comparable.'),
    q('N', 'reasoning', 'Why track margins over several years?', 'Trends reveal changes', ['Margins never change', 'One year is enough', 'Trends are illegal'], 'Multi-year trends show whether costs or pricing are shifting.')
  ]
},
{
  title: 'Comparing Margins Across Companies', level: 'Analytical', minutes: 8,
  objectives: ['Compare margins among peers.', 'Explain why industries have different margins.', 'Combine margin and volume to judge profit.'],
  intro: 'A 5% net margin can be excellent for a supermarket and poor for a software company. Margins only make sense in context: the industry, the business model and the volume of sales behind them.',
  sections: [
    {h: 'Industry differences', blocks: [
      {p: 'Industries with high competition and simple products, such as groceries or fuel retail, usually have thin margins but high sales volume. Industries with strong brands, patents or software usually have higher margins. A low-margin business can still be very profitable if it sells huge volumes efficiently. So margins should be compared mainly with direct competitors, and alongside measures of how much is sold relative to the assets used.'},
      {table: {head: ['Business type (fictional)', 'Typical net margin', 'Sales volume'], rows: [['Supermarket', '2%', 'Very high'], ['Restaurant chain', '6%', 'High'], ['Branded consumer goods', '12%', 'Medium'], ['Software firm', '25%', 'Medium']]}}
    ]},
    {h: 'Margin times volume', blocks: [
      {p: 'Profit equals margin times revenue. A company with a 2% margin on $50 billion of sales earns $1 billion; one with a 20% margin on $2 billion earns $400 million. Higher margins are not automatically better if they come with tiny volume. Investors compare both the margin and the scale, and watch whether a company’s margins are above or below its peers and moving in the right direction.'},
      {calc: {title: 'Worked example: margin and volume (fictional)', given: ['Firm A: 3% net margin on $30 billion revenue. Firm B: 18% on $4 billion.'], steps: ['A: 0.03 × 30 = $0.9 billion.', 'B: 0.18 × 4 = $0.72 billion.'], result: 'The low-margin firm earns more because of its larger volume.'}},
      chk('A supermarket’s net margin is 2.5% while rivals average 1.8%. How does it compare?', 'Above its peers', ['Far below its peers', 'Equal to software firms', 'Impossible to judge'], ['2.5% is higher than the 1.8% peer average.', 'Software firms are not its peers.', 'Comparing with direct rivals makes judging possible.'], 'Compared with other supermarkets, 2.5% is a strong margin.')
    ]}
  ],
  terms: [['Peer group', 'Companies in the same industry with similar models.'], ['Sales volume', 'The amount of goods or revenue sold.'], ['Industry norm', 'Typical results for companies in an industry.']],
  recap: ['Margins vary widely by industry.', 'Compare margins with direct peers.', 'Profit = margin × revenue, so volume matters.'],
  sources: [SRC.finraStatements],
  quiz: [
    q('F', 'concept', 'Which industry usually has thin margins and high volume?', 'Supermarkets', ['Software firms', 'Patent-holding drug makers', 'Luxury brands'], 'Groceries compete heavily on price and sell huge volumes.'),
    q('F', 'concept', 'Who should a company’s margins mainly be compared with?', 'Its direct peers', ['Any random firm', 'Only the largest firm', 'Government agencies'], 'Peers share similar models and cost structures.'),
    c('A', 'A firm has a 4% net margin on $25 billion revenue. What is its net income?', 'share', [25, 4], 'num1', [100, 6.3, 4], ok => `Multiply revenue by the margin: 4% × 25 = ${ok} billion.`),
    c('A', 'A firm has a 22% net margin on $3 billion revenue. What is its net income?', 'share', [3, 22], 'num1', [66, 13.6, 2.2], ok => `Multiply revenue by the margin: 22% × 3 = ${ok} billion.`),
    q('A', 'scenario', 'A restaurant’s 6% margin is compared with a software firm’s 25%. What is the flaw?', 'Different industries', ['Different tickers', 'Different years only', 'Nothing at all'], 'Industry norms differ, so cross-industry comparisons mislead.'),
    q('A', 'scenario', 'A grocer’s margin rose from 1.6% to 2.2% while peers stayed flat. What does this suggest?', 'Improving efficiency', ['Falling sales', 'Rising taxes', 'Lost customers'], 'Beating flat peers suggests better pricing or cost control.'),
    q('N', 'reasoning', 'Why can a low-margin firm earn more than a high-margin one?', 'Volume can be much larger', ['Margins are fake', 'Taxes are lower', 'Costs are zero'], 'Profit equals margin times revenue, so a huge revenue base can offset a thin margin.'),
    q('N', 'reasoning', 'Why are thin margins riskier?', 'Small cost rises erase profit', ['Thin margins always guarantee losses', 'Thin margins are illegal for public firms', 'Thin margins force prices higher'], 'With little cushion, a small cost increase can wipe out profit.')
  ]
},
{
  title: 'What Moves Margins', level: 'Analytical', minutes: 8,
  objectives: ['Identify drivers of margin changes.', 'Calculate margin effects of price and cost changes.', 'Distinguish temporary from lasting margin shifts.'],
  intro: 'Margins rise and fall for reasons: prices, input costs, product mix, scale and competition. Understanding the drivers helps you tell whether a margin change is a one-time blip or a lasting shift.',
  sections: [
    {h: 'Common drivers', blocks: [
      {list: ['**Pricing**: raising or cutting prices.', '**Input costs**: materials, energy, wages, shipping.', '**Product mix**: selling more high-margin or low-margin products.', '**Scale**: spreading fixed costs over more sales.', '**Competition**: rivals forcing price cuts.']},
      {p: 'A margin can change even when nothing about the product changes. If a company sells more of its premium line and less of its basic line, its average margin rises. If wages and shipping rise faster than prices, margins fall. Management usually explains the main drivers in its quarterly and annual reports.'}
    ]},
    {h: 'Temporary or lasting?', blocks: [
      {p: 'Some margin moves are temporary: a spike in fuel costs, a one-time discount campaign or a short supply shortage. Others are lasting: a new competitor, a permanent shift to lower-priced products or a successful cost-cutting program. Investors ask what caused the change and whether it is likely to reverse.'},
      {calc: {title: 'Worked example: a price rise and a cost rise (fictional)', given: ['Price: $40. Cost: $28 (30% margin). Price rises 5%; cost rises 10%.'], steps: ['New price: 40 × 1.05 = $42.', 'New cost: 28 × 1.10 = $30.80.', 'New margin: (42 − 30.80) ÷ 42 ≈ 26.7%.'], result: 'Costs rising faster than prices cut the margin by about 3.3 points.'}},
      chk('A company sells more of its high-margin premium line. What happens to its average margin?', 'It rises', ['It falls', 'It stays fixed', 'It becomes zero'], ['Shifting toward high-margin products lifts the average.', 'Mix changes do move average margins.', 'Nothing here eliminates profit.'], 'A richer product mix raises the overall margin.')
    ]}
  ],
  terms: [['Product mix', 'The combination of products a company sells.'], ['Input costs', 'Costs of materials, energy and labor.'], ['Margin pressure', 'Forces pushing margins down.']],
  recap: ['Prices, costs, mix, scale and competition move margins.', 'Ask what caused a change.', 'Separate temporary blips from lasting shifts.'],
  sources: [SRC.finStatements, SRC.finraStatements],
  quiz: [
    q('F', 'concept', 'What is product mix?', 'The combination of products sold', ['A company’s yearly tax bracket', 'The ratio used in a stock split', 'The schedule for paying dividends'], 'Mix describes how sales split among products.'),
    q('F', 'concept', 'Which usually lowers margins?', 'Rising input costs', ['Rising prices', 'Lower wages', 'Cheaper materials'], 'Higher costs with steady prices shrink margins.'),
    c('A', 'Price is $50 and cost $35. Price rises to $52 with cost unchanged. What is the new margin?', 'margin', [17, 52], 'pct1', [30, 17, 48.6], ok => `Divide the $17 profit by the $52 price to get the margin: 17 ÷ 52 = ${ok}.`),
    c('A', 'Price is $50 and cost rises from $35 to $38. What is the new margin?', 'margin', [12, 50], 'pct1', [30, 12, 31.6], ok => `Divide the $12 profit by the $50 price to get the margin: 12 ÷ 50 = ${ok}.`),
    q('A', 'scenario', 'Fuel costs spike for one quarter, then return to normal. What kind of margin change is this?', 'Temporary', ['Lasting', 'Permanent', 'Structural'], 'A short-lived cost spike is likely to reverse.'),
    q('A', 'scenario', 'A strong new rival forces lasting price cuts. What kind of margin change is this?', 'Lasting', ['Temporary', 'One-time', 'Seasonal'], 'Permanent competition keeps pressure on prices.'),
    q('N', 'reasoning', 'Why can margins change when the product does not?', 'Costs and mix shift', ['Products change by themselves', 'Margins are random', 'Laws set margins'], 'Input costs and the mix of products sold move margins.'),
    q('N', 'reasoning', 'Why ask whether a margin change is temporary?', 'It affects future profits', ['It sets the stock price', 'It changes taxes', 'It is required by law'], 'Lasting shifts change long-term earnings; blips do not.')
  ]
},
{
  title: 'The Quality of Profits', level: 'Analytical', minutes: 9,
  objectives: ['Explain what makes profits high quality.', 'Remove one-time items from results.', 'Recognize when profits and cash diverge.'],
  intro: 'Not all profits are equally trustworthy. Profits that repeat, come from the core business and turn into cash are worth more than profits from one-time gains or optimistic accounting. Judging profit quality is the bridge to reading full financial statements.',
  sections: [
    {h: 'Signs of quality', blocks: [
      {p: 'High-quality profits are **recurring**, come from the **core business** and are backed by **cash**. Low-quality profits rely on one-time gains, such as selling a building, accounting changes, aggressive revenue recognition or cutting essential spending like maintenance and research just to hit a target. Investors look at whether profits would hold without those items and whether cash flow from operations roughly keeps pace with net income over time.'},
      {calc: {title: 'Worked example: removing a one-time gain (fictional)', given: ['Net income: $30 million, including a $12 million after-tax gain from selling a warehouse.'], steps: ['Core net income: 30 − 12 = $18 million.', 'One-time share: 12 ÷ 30 = 40%.'], result: 'Forty percent of the year’s profit will not repeat.'}}
    ]},
    {h: 'Profit versus cash', blocks: [
      {p: 'A company can report profits while cash drains away, for example when customers are slow to pay or inventory piles up. Persistent gaps between reported profit and operating cash flow can be an early warning. The coming units on financial statements show where to find these figures: the income statement for profit, the balance sheet for what is owned and owed, and the cash flow statement for actual cash.'},
      chk('A company’s profit rises every year while its operating cash flow keeps falling. What does this suggest?', 'Profit quality may be low', ['Profit quality is excellent', 'Cash does not matter', 'The firm has no costs'], ['Excellent quality would show cash keeping pace with profit.', 'Cash is how bills, dividends and growth are paid.', 'Every firm has costs; this gap is about cash.'], 'Profits that do not turn into cash deserve a closer look.')
    ]}
  ],
  terms: [['Profit quality', 'How reliable and repeatable reported profits are.'], ['Core earnings', 'Profit from the main business, excluding one-time items.'], ['Operating cash flow', 'Cash generated by a company’s regular operations.']],
  recap: ['Quality profits are recurring, core and backed by cash.', 'Remove one-time items to see core earnings.', 'Watch for profit and cash moving apart.'],
  sources: [SRC.finStatements, SRC.finraStatements],
  quiz: [
    q('F', 'concept', 'Which profit is usually higher quality?', 'Recurring core profit', ['A one-time asset sale gain', 'An accounting change boost', 'A lawsuit settlement'], 'Profit that repeats from the main business is more reliable.'),
    q('F', 'concept', 'What are core earnings?', 'Profit without one-time items', ['Revenue before any costs are paid', 'The taxes paid in the current year', 'The dividends paid out to owners'], 'Core earnings exclude unusual gains and losses.'),
    c('A', 'Net income is $45 million including a $15 million one-time gain. What are core earnings?', 'diff', [45, 15], 'num1', [60, 15, 3], ok => `Subtract the one-time gain from net income: 45 − 15 = ${ok} million.`),
    c('A', 'A $15 million one-time gain is part of $45 million net income. What share is one-time?', 'pctOf', [15, 45], 'pct1', [300, 66.7, 15], ok => `Divide the one-time gain by net income: 15 ÷ 45 = ${ok}.`),
    c('A', 'Net income is $50 million and operating cash flow $20 million. What is cash flow as a percent of profit?', 'pctOf', [20, 50], 'pct1', [250, 30, 70], ok => `Divide operating cash flow by net income: 20 ÷ 50 = ${ok}.`),
    q('A', 'scenario', 'A firm hits its profit target by cutting all research for a year. What should Ann think?', 'Profit quality fell', ['Profit quality rose', 'Nothing changed', 'Research never matters'], 'Cutting essential spending can boost profit now and hurt later.'),
    q('N', 'reasoning', 'Why can profits rise while cash falls?', 'Customers pay slowly or inventory grows', ['Profit always equals cash', 'Cash is not real', 'Taxes vanish'], 'Revenue booked on credit and unsold stock tie up cash.'),
    q('N', 'reasoning', 'Why read all three financial statements?', 'Each shows a different side', ['They are identical', 'Only one matters', 'They set the stock price'], 'Profit, financial position and cash each reveal different things.')
  ]
}
];

const exam = [
  x(1, 'F', 'concept', 'When does a store record revenue on a sale?', 'At the sale', ['When it orders stock', 'At year end only', 'When it pays taxes'], 'Revenue is recognized when the goods are delivered to the buyer.'),
  xc(1, 'A', 'A $600 six-month plan is prepaid. How much revenue is recognized per month?', 'ratio', [600, 6], 'usd', [600, 3600, 60], ok => `Spread the payment evenly over 6 months: 600 ÷ 6 = ${ok}.`),
  xc(2, 'A', 'Revenue is $12 million and COGS $7.8 million. What is the gross margin?', 'margin', [4.2, 12], 'pct1', [65, 42, 4.2], ok => `Gross profit is 12 − 7.8 = 4.2; divide by revenue to get the margin: 4.2 ÷ 12 = ${ok}.`),
  x(2, 'N', 'reasoning', 'Why do gross margins differ between software and groceries?', 'Direct costs differ greatly', ['Taxes are identical', 'Prices are set by law', 'Neither has costs'], 'Software has low direct costs per sale; groceries have high ones.'),
  x(3, 'F', 'concept', 'Which belongs in SG&A?', 'Executive salaries', ['Raw materials', 'Factory labor', 'Income tax'], 'Executive pay is a general and administrative cost.'),
  xc(3, 'A', 'Revenue is $90 million and SG&A $18 million. What is the SG&A ratio?', 'pctOf', [18, 90], 'pct1', [500, 72, 18], ok => `Divide SG&A by revenue: 18 ÷ 90 = ${ok}.`),
  xc(4, 'A', 'Gross profit is $40 million and operating expenses $26 million. What is operating profit?', 'diff', [40, 26], 'num1', [66, 26, 1.5], ok => `Subtract operating expenses from gross profit: 40 − 26 = ${ok} million.`),
  x(4, 'N', 'reasoning', 'Why does operating profit help compare firms with different debt?', 'It excludes interest', ['It includes interest', 'It excludes revenue', 'It equals net income'], 'Leaving out financing costs puts firms on equal footing.'),
  xc(5, 'A', 'Pre-tax income is $16 million taxed at 25%. What is net income?', 'product', [16, 0.75], 'num1', [4, 20, 16.25], ok => `Keep 75% after tax: 16 × 0.75 = ${ok} million.`),
  x(5, 'F', 'concept', 'What is net income?', 'Profit after all costs and taxes', ['Revenue before any costs are taken out', 'The cash a company has in the bank', 'Gross profit before operating costs'], 'Net income is the bottom line belonging to shareholders.'),
  xc(6, 'A', 'A $90,000 asset has $10,000 salvage and an 8-year life. What is yearly depreciation?', 'ratio', [80000, 8], 'usd', [11250, 8000, 640000], ok => `Depreciate cost minus salvage: (90,000 − 10,000) ÷ 8 = ${ok}.`),
  x(6, 'N', 'reasoning', 'Why does depreciation still matter though it is non-cash?', 'Assets must be replaced', ['It is a tax refund', 'It raises revenue', 'It is optional'], 'Worn-out assets eventually require real cash to replace.'),
  xc(7, 'A', 'Operating profit is $18 million on $150 million revenue. What is the operating margin?', 'margin', [18, 150], 'pct1', [8.3, 18, 132], ok => `Divide operating profit by revenue to get the margin: 18 ÷ 150 = ${ok}.`),
  x(7, 'A', 'scenario', 'Gross margin is 55% but net margin is 2%. What should Kim investigate?', 'Costs below gross profit', ['Product prices only', 'Raw materials only', 'Nothing more'], 'Operating expenses, interest or taxes explain the big drop.'),
  x(8, 'F', 'concept', 'Which comparison is fairest for a supermarket’s margin?', 'Other supermarkets', ['Software firms', 'Drug makers', 'Luxury brands'], 'Peers in the same industry share similar margin norms.'),
  xc(8, 'A', 'A firm has a 2% margin on $40 billion revenue. What is its net income?', 'share', [40, 2], 'num1', [20, 8, 2], ok => `Multiply revenue by the margin: 2% × 40 = ${ok} billion.`),
  x(9, 'A', 'scenario', 'A company sells more low-margin basic items and fewer premium ones. What happens to its margin?', 'It falls', ['It rises', 'It stays fixed', 'It doubles'], 'A shift toward low-margin products lowers the average margin.'),
  x(9, 'N', 'reasoning', 'Why does the cause of a margin change matter?', 'It shows if it will last', ['It sets the tax rate', 'It is required by law', 'Causes never matter'], 'Temporary causes reverse; lasting ones change future profits.'),
  x(10, 'F', 'concept', 'Which signals lower profit quality?', 'Large one-time gains', ['Recurring core profit', 'Strong cash flow', 'Steady margins'], 'One-time gains do not repeat in future years.'),
  x(10, 'A', 'scenario', 'Profits grow but cash flow shrinks for years. What should Max do?', 'Investigate the gap', ['Ignore it', 'Buy more shares', 'Assume all is fine'], 'Persistent gaps can signal low-quality profits.')
];

module.exports = {unit: 22, tier: 'compact', status: 'complete', title: 'Revenue, Expenses, and Profit', lessons, exam, sources: SRC};
