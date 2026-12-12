/* Unit 24: Understanding Financial Statements (compact tier).
   Facts checked 2026-12-10:
   - U.S. public companies file annual reports on Form 10-K and quarterly reports on Form 10-Q with the SEC; filings are
     free on the SEC's EDGAR system; the 10-K includes the business description, risk factors, MD&A and audited
     financial statements; the SEC does not vouch for accuracy, but the CEO and CFO must certify the reports; companies
     may present non-GAAP measures, and investors decide how much weight to give them (Investor.gov How to Read a 10-K).
   - The three main statements: income statement, balance sheet, cash flow statement; assets = liabilities + equity
     (SEC Beginners' Guide to Financial Statements).
   All company figures are fictional. */
const {pick} = require('./sources');
const {q, x, c, xc, chk} = require('./compact');
const SRC = pick('finStatements', 'finraStatements', 'read10k');

const lessons = [
{
  title: 'Why Financial Statements Exist', level: 'Foundational', minutes: 8,
  objectives: ['Explain the purpose of financial statements.', 'Name the three main statements.', 'Describe who relies on them.'],
  intro: 'Owners of a business need to know how it is doing, but shareholders of a public company cannot walk into its offices and count the money. Financial statements give everyone the same standardized picture of a company’s performance and position.',
  sections: [
    {h: 'A common language', blocks: [
      {p: '**Financial statements** are formal reports that summarize a company’s financial activity. Public companies in the United States prepare them under **generally accepted accounting principles (GAAP)**, a common set of rules that make reports more consistent and comparable. Investors use them to judge profitability and risk, lenders use them to decide whether to lend, and managers use them to run the business. Without standardized statements, every company could describe its results however it liked.'},
      {table: {head: ['Statement', 'Question it answers', 'Time frame'], rows: [['Income statement', 'Did the company make a profit?', 'Over a period'], ['Balance sheet', 'What does it own and owe?', 'At one point in time'], ['Cash flow statement', 'Where did cash come from and go?', 'Over a period']]}}
    ]},
    {h: 'Three views of one company', blocks: [
      {p: 'Each statement shows a different side. The **income statement** shows revenue, expenses and profit over a quarter or year. The **balance sheet** is a snapshot of assets, liabilities and shareholders’ equity on one date. The **cash flow statement** shows the actual cash coming in and going out. Reading all three together reveals what one alone would hide, such as a profitable company that is running short of cash.'},
      chk('Which statement is a snapshot at one point in time?', 'The balance sheet', ['The income statement', 'The cash flow statement', 'The dividend notice'], ['The income statement covers a period, such as a year.', 'The cash flow statement also covers a period.', 'A dividend notice is not one of the three main statements.'], 'The balance sheet shows what the company owns and owes on a specific date.')
    ]}
  ],
  terms: [['Financial statements', 'Formal reports summarizing a company’s financial activity.'], ['GAAP', 'Generally accepted accounting principles used in the U.S.'], ['Snapshot', 'A view at a single point in time.']],
  recap: ['Statements give a standardized financial picture.', 'Income statement, balance sheet and cash flow statement.', 'Read all three together.'],
  sources: [SRC.finStatements],
  quiz: [
    q('F', 'concept', 'What does GAAP provide?', 'Common accounting rules', ['A forecast of stock prices', 'A tax refund schedule', 'A list of top stocks'], 'GAAP makes company reports more consistent and comparable.'),
    q('F', 'concept', 'Which statement shows revenue, expenses and profit?', 'The income statement', ['The balance sheet', 'The proxy statement', 'The stock ticker list'], 'The income statement reports performance over a period.'),
    q('F', 'concept', 'Which statement tracks actual cash movements?', 'The cash flow statement', ['The income statement', 'The balance sheet', 'The board meeting minutes'], 'It shows the actual cash coming in and going out over a period.'),
    c('A', 'A company’s revenue is $90 million and expenses $78 million. What profit does the income statement show?', 'diff', [90, 78], 'num1', [168, 78, 1.2], ok => `Subtract expenses from revenue: 90 − 78 = ${ok} million.`),
    q('A', 'scenario', 'A bank is deciding whether to lend to a company. What will it likely review?', 'Its financial statements', ['Its logo design', 'Its social media likes and posts', 'Its office décor'], 'Lenders judge ability to repay using financial statements.'),
    q('A', 'scenario', 'A firm shows strong profit but little cash. Which statement reveals the cash problem?', 'The cash flow statement', ['The income statement', 'The yearly press release', 'The ticker tape'], 'Profit alone does not show whether cash is coming in.'),
    q('N', 'reasoning', 'Why do common accounting rules help investors?', 'Reports become comparable', ['Prices become fixed', 'Losses become impossible', 'Taxes disappear for companies'], 'Similar rules let investors compare companies fairly.'),
    q('N', 'reasoning', 'Why read all three statements together?', 'Each reveals what others hide', ['The three statements are identical', 'Only one statement is ever audited', 'Two of the statements are optional'], 'Profit, position and cash each show a different side.')
  ]
},
{
  title: 'Where to Find Company Reports', level: 'Foundational', minutes: 8,
  objectives: ['Identify the 10-K and 10-Q.', 'Find filings on EDGAR.', 'Describe the main sections of a 10-K.'],
  intro: 'U.S. public companies must file regular reports with the SEC, and anyone can read them for free. Knowing which report to open, and which section to start with, saves hours of searching.',
  sections: [
    {h: 'The main filings', blocks: [
      {p: 'Public companies file an annual report on **Form 10-K**, which includes audited financial statements and a detailed description of the business, and quarterly reports on **Form 10-Q**, which include unaudited quarterly statements. Major events between reports, such as a merger or a change of executives, are disclosed on **Form 8-K**. All of these filings are free on the SEC’s **EDGAR** system. Companies often post them on their investor-relations websites too.'},
      {table: {head: ['Filing', 'How often', 'What it contains'], rows: [['Form 10-K', 'Yearly', 'Business, risks, MD&A, audited statements'], ['Form 10-Q', 'Quarterly', 'Unaudited quarterly statements, updates'], ['Form 8-K', 'As events occur', 'Major events such as mergers or leadership changes']]}}
    ]},
    {h: 'Inside a 10-K', blocks: [
      {p: 'A 10-K has standard sections. **Business** describes the company’s products and services and is a good place to start. **Risk Factors** lists the main risks the company faces. **Management’s Discussion and Analysis (MD&A)** gives management’s explanation of results. The **financial statements and notes** contain the audited numbers and details behind them. The SEC does not vouch for the accuracy of these reports, but the company’s chief executive and chief financial officers must certify them.'},
      chk('Which filing contains a company’s audited yearly financial statements?', 'Form 10-K', ['Form 10-Q', 'Form 8-K', 'A press release'], ['10-Q statements are quarterly and unaudited.', '8-Ks report specific events, not full yearly statements.', 'Press releases are not audited filings.'], 'The 10-K is the annual report with audited statements.')
    ]}
  ],
  terms: [['Form 10-K', 'A public company’s annual report filed with the SEC.'], ['Form 10-Q', 'A quarterly report with unaudited statements.'], ['EDGAR', 'The SEC’s free online database of company filings.']],
  recap: ['10-K yearly, 10-Q quarterly, 8-K for major events.', 'Filings are free on EDGAR.', 'Start with Business; read Risk Factors and MD&A.'],
  sources: [SRC.read10k, SRC.finStatements],
  quiz: [
    q('F', 'concept', 'How often is a Form 10-Q filed?', 'Quarterly', ['Once a decade', 'Every day', 'Only after a merger'], 'The 10-Q covers each of the first three fiscal quarters.'),
    q('F', 'concept', 'Where can anyone read SEC filings for free?', 'EDGAR', ['A paid newsletter', 'A trading chat room', 'A tax office'], 'EDGAR is the SEC’s public filing database.'),
    q('F', 'concept', 'Which 10-K section lists the main risks?', 'Risk Factors', ['Exhibits index', 'Cover page', 'Signatures page'], 'Risk Factors describes the significant risks to the company.'),
    c('A', 'A 10-K reports revenue of $480 million versus $400 million the prior year. What is the growth?', 'pctChange', [400, 480], 'pct1', [80, 16.7, 120], ok => `Divide the $80 million rise by $400 million: 80 ÷ 400 = ${ok}.`),
    q('A', 'scenario', 'A company replaces its CEO in March. Where would this likely be disclosed first?', 'A Form 8-K', ['Next year’s 10-K only', 'A tax return', 'Nowhere at all'], '8-Ks report major events between regular reports.'),
    q('A', 'scenario', 'Ana wants to understand what a company sells. Which 10-K section should she read first?', 'Business', ['Exhibits', 'Signatures', 'Cover page'], 'The Business section describes products and services.'),
    q('N', 'reasoning', 'Does SEC filing mean the SEC vouches for the numbers?', 'No', ['Yes, always', 'Only for 10-Qs', 'Only for 8-Ks'], 'The SEC does not guarantee accuracy; executives must certify the reports.'),
    q('N', 'reasoning', 'Why are 10-Q statements less reliable than 10-K statements?', 'They are unaudited', ['They are fictional', 'They are optional', 'They omit revenue'], 'Annual statements are audited by an independent firm; quarterly ones are not.')
  ]
},
{
  title: 'The Income Statement at a Glance', level: 'Foundational', minutes: 8,
  objectives: ['Read the structure of an income statement.', 'Trace revenue to net income.', 'Find earnings per share.'],
  intro: 'The income statement is often the first statement investors read. It tells the story of a period from the top line, revenue, to the bottom line, net income. The previous unit explained each line; here you see how they fit on the page.',
  sections: [
    {h: 'Top to bottom', blocks: [
      {p: 'An income statement starts with **revenue**, subtracts **cost of revenue** to reach **gross profit**, subtracts **operating expenses** to reach **operating income**, then accounts for interest and other items to reach **income before taxes**, subtracts **income tax** and ends at **net income**. Below net income, companies report **earnings per share (EPS)**, net income divided by the average number of shares. Statements usually show three years side by side so readers can see trends.'},
      {table: {head: ['Line (fictional, $ millions)', 'This year', 'Last year'], rows: [['Revenue', '500', '450'], ['Cost of revenue', '300', '275'], ['Gross profit', '200', '175'], ['Operating expenses', '120', '110'], ['Operating income', '80', '65'], ['Interest expense', '10', '10'], ['Income before taxes', '70', '55'], ['Income tax', '14', '11'], ['Net income', '56', '44']]}}
    ]},
    {h: 'Basic and diluted EPS', blocks: [
      {p: '**Basic EPS** divides net income by the weighted average shares outstanding. **Diluted EPS** also counts shares that could be created from stock options and convertible securities, so it is usually a little lower. Investors generally focus on diluted EPS because it reflects the full potential number of shares. A later unit covers EPS growth in depth.'},
      {calc: {title: 'Worked example: EPS (fictional)', given: ['Net income: $56 million. Weighted average shares: 40 million. Diluted shares: 42 million.'], steps: ['Basic EPS: 56 ÷ 40 = $1.40.', 'Diluted EPS: 56 ÷ 42 ≈ $1.33.'], result: 'Potential new shares reduce EPS by about 7 cents.'}},
      chk('Why is diluted EPS usually lower than basic EPS?', 'It counts potential shares', ['It subtracts dividends', 'It adds more taxes', 'It ignores revenue'], ['Dividends are not subtracted in EPS.', 'Taxes are the same in both measures.', 'Both start from the same net income.'], 'Including shares from options and convertibles spreads profit over more shares.')
    ]}
  ],
  terms: [['Top line', 'Revenue, the first line of the income statement.'], ['Bottom line', 'Net income, the last line of the income statement.'], ['Diluted EPS', 'EPS including shares that could be created from options and convertibles.']],
  recap: ['Revenue flows down to net income.', 'EPS = net income ÷ shares.', 'Diluted EPS counts potential shares.'],
  sources: [SRC.finStatements, SRC.read10k],
  quiz: [
    q('F', 'concept', 'What is the top line of the income statement?', 'Revenue', ['Net income', 'Income tax', 'Total assets'], 'Revenue is the first line of the income statement.'),
    q('F', 'concept', 'What does diluted EPS include that basic EPS does not?', 'Potential new shares', ['Extra revenue from new sales', 'Future dividends', 'Unpaid taxes'], 'Diluted EPS counts shares from options and convertibles.'),
    c('A', 'Net income is $56 million on 40 million shares. What is basic EPS?', 'eps', [56, 40], 'usd2', [0.71, 96, 2.24], ok => `Divide net income by shares: 56 ÷ 40 = ${ok}.`),
    c('A', 'Net income grew from $44 million to $56 million. What is the growth?', 'pctChange', [44, 56], 'pct1', [12, 21.4, 127.3], ok => `Divide the $12 million rise by $44 million: 12 ÷ 44 = ${ok}.`),
    c('A', 'Income before taxes is $70 million and income tax $14 million. What is the effective tax rate?', 'pctOf', [14, 70], 'pct1', [5, 56, 14], ok => `Divide tax by pre-tax income: 14 ÷ 70 = ${ok}.`),
    q('A', 'scenario', 'An income statement shows three years. What should Raj look for?', 'Trends across years', ['Only the oldest year', 'Only the logo', 'Only the page count'], 'Comparing years reveals growth or decline.'),
    q('N', 'reasoning', 'Why do investors favor diluted EPS?', 'It reflects all potential shares', ['Diluted EPS is always the higher figure', 'Diluted EPS ignores all expenses', 'Diluted EPS is never audited'], 'It shows profit per share if options and convertibles become shares.'),
    q('N', 'reasoning', 'Why can operating income grow faster than revenue?', 'Expenses grew more slowly', ['Revenue was restated', 'Taxes rose sharply', 'Shares were split in two'], 'If costs rise less than sales, more revenue reaches operating income.')
  ]
},
{
  title: 'The Balance Sheet at a Glance', level: 'Foundational', minutes: 8,
  objectives: ['State the balance sheet equation.', 'Distinguish current and long-term items.', 'Calculate shareholders’ equity.'],
  intro: 'The balance sheet shows everything a company owns and owes on a single date. It always balances, because whatever the company owns was paid for either with borrowed money or with owners’ money.',
  sections: [
    {h: 'The equation', blocks: [
      {p: 'The balance sheet follows one equation: **assets = liabilities + shareholders’ equity**. **Assets** are resources the company controls, such as cash, money owed by customers, inventory, buildings and equipment. **Liabilities** are obligations, such as money owed to suppliers, loans and bonds. **Shareholders’ equity** is what remains for owners after liabilities: the money shareholders invested plus profits kept in the business over time, called **retained earnings**.'},
      {calc: {title: 'Worked example: equity (fictional)', given: ['Total assets: $900 million. Total liabilities: $540 million.'], steps: ['Equity: 900 − 540 = $360 million.'], result: 'Owners’ claim on the company’s assets is $360 million on the balance sheet.'}}
    ]},
    {h: 'Current and long-term', blocks: [
      {p: 'Items are split by timing. **Current assets** are expected to become cash within a year, such as cash, receivables and inventory. **Current liabilities** are due within a year, such as accounts payable and short-term debt. **Long-term** items extend beyond a year, such as factories and long-term bonds. Comparing current assets with current liabilities shows whether a company can pay its near-term bills, a topic a later unit develops.'},
      {table: {head: ['Category', 'Examples'], rows: [['Current assets', 'Cash, accounts receivable, inventory'], ['Long-term assets', 'Property, equipment, patents'], ['Current liabilities', 'Accounts payable, short-term debt'], ['Long-term liabilities', 'Long-term bonds and loans'], ['Equity', 'Paid-in capital, retained earnings']]}},
      chk('Assets are $500 million and equity is $200 million. What are liabilities?', '$300 million', ['$700 million', '$200 million', '$2.5 million'], ['Adding assets and equity breaks the equation.', '$200 million is the equity, not the liabilities.', 'Dividing the figures is the wrong operation.'], 'Liabilities = assets − equity = 500 − 200 = $300 million.')
    ]}
  ],
  terms: [['Assets', 'Resources a company controls.'], ['Liabilities', 'Obligations a company owes.'], ['Shareholders’ equity', 'Assets minus liabilities; the owners’ claim.']],
  recap: ['Assets = liabilities + equity.', 'Current items turn over within a year.', 'Equity includes retained earnings.'],
  sources: [SRC.finStatements],
  quiz: [
    q('F', 'concept', 'What is the balance sheet equation?', 'Assets = liabilities + equity', ['Revenue = assets − costs', 'Equity = revenue × shares', 'Cash = profit + taxes'], 'Everything owned is funded by borrowing or by owners.'),
    q('F', 'concept', 'Which is a current asset?', 'Inventory', ['A factory', 'A 20-year bond owed', 'A patent'], 'Inventory is expected to be sold within a year.'),
    q('F', 'concept', 'What are retained earnings?', 'Profits kept in the business', ['Taxes owed to the IRS this year', 'Loans from banks', 'Customer deposits'], 'Retained earnings are cumulative profits not paid out.'),
    c('A', 'Assets are $1,200 million and liabilities $750 million. What is equity?', 'diff', [1200, 750], 'num1', [1950, 750, 1.6], ok => `Subtract liabilities from assets: 1,200 − 750 = ${ok} million.`),
    c('A', 'Liabilities are $320 million and equity $480 million. What are total assets?', 'sum', [320, 480], 'num1', [160, 480, 1.5], ok => `Add liabilities and equity: 320 + 480 = ${ok} million.`),
    q('A', 'scenario', 'A company owes suppliers $20 million due in 60 days. Where does this appear?', 'Current liabilities', ['Long-term assets', 'Equity', 'Revenue'], 'Amounts due within a year are current liabilities.'),
    q('N', 'reasoning', 'Why must a balance sheet always balance?', 'Every asset is funded by debt or owners', ['Auditors force the totals to match', 'A company’s assets are always zero', 'Revenue always equals total costs'], 'Assets must be paid for with liabilities or equity.'),
    q('N', 'reasoning', 'Why split items into current and long-term?', 'To show near-term obligations', ['To lower the company’s income taxes', 'To raise the revenue figure', 'To hide debt from shareholders'], 'Timing shows whether short-term bills can be paid.')
  ]
},
{
  title: 'The Cash Flow Statement at a Glance', level: 'Foundational', minutes: 8,
  objectives: ['Name the three sections of the cash flow statement.', 'Classify cash flows by section.', 'Calculate the net change in cash.'],
  intro: 'Profit is an accounting measure; cash is what pays the bills. The cash flow statement shows exactly where a company’s cash came from and where it went, grouped into three kinds of activity.',
  sections: [
    {h: 'Three sections', blocks: [
      {p: '**Operating activities** show cash generated by the regular business: cash from customers minus cash paid to suppliers, employees and for taxes. **Investing activities** show cash spent on or received from long-term assets, such as buying equipment or selling a division. **Financing activities** show cash from or to owners and lenders, such as borrowing, repaying debt, issuing shares, buying back shares and paying dividends. Adding the three gives the **net change in cash** for the period.'},
      {calc: {title: 'Worked example: net change in cash (fictional)', given: ['Operating: +$70 million. Investing: −$45 million. Financing: −$15 million.'], steps: ['Net change: 70 − 45 − 15 = +$10 million.'], result: 'The company ended the year with $10 million more cash than it started with.'}}
    ]},
    {h: 'Reading the pattern', blocks: [
      {p: 'A healthy mature company usually generates positive operating cash flow, spends some on investing to maintain and grow, and uses financing to repay debt or reward shareholders. A young growth company may have negative operating cash flow and rely on financing to stay afloat. Persistent negative operating cash flow is a warning sign unless there is a clear path to change it. A later unit examines this statement in detail.'},
      {table: {head: ['Cash flow', 'Section'], rows: [['Cash collected from customers', 'Operating'], ['Buying new equipment', 'Investing'], ['Paying dividends', 'Financing'], ['Borrowing from a bank', 'Financing'], ['Selling a factory', 'Investing']]}},
      chk('A company pays shareholders a dividend. Which section shows it?', 'Financing', ['Operating', 'Investing', 'Revenue'], ['Operating covers the regular business, not payments to owners.', 'Investing covers long-term assets.', 'Revenue is an income statement line, not a cash flow section.'], 'Dividends are cash paid to owners, a financing activity.')
    ]}
  ],
  terms: [['Operating activities', 'Cash flows from regular business operations.'], ['Investing activities', 'Cash flows from buying or selling long-term assets.'], ['Financing activities', 'Cash flows with owners and lenders.']],
  recap: ['Operating, investing and financing sections.', 'The three sum to the net change in cash.', 'Persistent negative operating cash flow is a warning.'],
  sources: [SRC.finStatements, SRC.finraStatements],
  quiz: [
    q('F', 'concept', 'Which section shows buying new equipment?', 'Investing', ['Operating', 'Financing', 'Equity'], 'Purchases of long-term assets are investing activities.'),
    q('F', 'concept', 'Which section shows borrowing from a bank?', 'Financing', ['Investing', 'Operating', 'Revenue'], 'Borrowing and repaying debt are financing activities.'),
    c('A', 'Operating +$50 million, investing −$30 million, financing −$25 million. What is the net change?', 'sum', [50, -30, -25], 'num1', [105, 5, -55], ok => `Add the three sections: 50 − 30 − 25 = ${ok} million.`),
    c('A', 'Cash starts at $40 million and the net change is −$12 million. What is ending cash?', 'sum', [40, -12], 'num1', [52, -12, 3.3], ok => `Add the change to starting cash: 40 − 12 = ${ok} million.`),
    q('A', 'scenario', 'A start-up has negative operating cash flow and raises money by selling shares. What is happening?', 'Financing covers losses', ['Operations fund growth', 'Investing pays bills', 'Nothing unusual at all'], 'Share sales are financing that keep the company running.'),
    q('A', 'scenario', 'A company sells an old factory for cash. Which section shows the cash?', 'Investing', ['Operating', 'Financing', 'Revenue'], 'Selling long-term assets is an investing activity.'),
    q('N', 'reasoning', 'Why is persistent negative operating cash flow worrying?', 'The core business consumes cash', ['It means profits are especially high', 'It lets the company raise dividends', 'Negative cash flow is required by law'], 'A business must eventually generate cash from operations.'),
    q('N', 'reasoning', 'Why can a mature firm have negative financing cash flow?', 'It repays debt or rewards owners', ['It must be going bankrupt soon', 'It has no revenue from customers', 'It stopped operating its business'], 'Paying dividends, buybacks and debt repayment are cash outflows.')
  ]
},
{
  title: 'How the Statements Connect', level: 'Analytical', minutes: 9,
  objectives: ['Trace net income to the balance sheet.', 'Link the cash flow statement to the balance sheet.', 'Explain why the statements must agree.'],
  intro: 'The three statements are not separate stories. They are linked by accounting rules, so a change in one shows up in the others. Seeing those links helps you check that numbers make sense and spot where to look when they do not.',
  sections: [
    {h: 'The main links', blocks: [
      {p: '**Net income** from the income statement flows into **retained earnings** on the balance sheet, after subtracting dividends. Net income is also the starting point of the operating section of the cash flow statement, which then adjusts for non-cash items and changes in working capital. The **net change in cash** on the cash flow statement equals the change in the cash line on the balance sheet from one year to the next. Investing outflows for equipment show up as higher property and equipment on the balance sheet.'},
      {calc: {title: 'Worked example: retained earnings (fictional)', given: ['Retained earnings at the start of the year: $200 million. Net income: $50 million. Dividends: $20 million.'], steps: ['Ending retained earnings: 200 + 50 − 20 = $230 million.'], result: 'Profits kept in the business add $30 million to retained earnings.'}}
    ]},
    {h: 'Why links matter', blocks: [
      {p: 'Because the statements must agree, inconsistencies can point to errors or problems worth investigating. If net income is large but cash barely changes, the cash flow statement explains why: perhaps receivables grew or the company bought equipment. If debt rose on the balance sheet, the financing section should show the borrowing. Tracing these links is how analysts build a complete picture of a company.'},
      {table: {head: ['From', 'To', 'Link'], rows: [['Income statement', 'Balance sheet', 'Net income − dividends adds to retained earnings'], ['Income statement', 'Cash flow statement', 'Net income starts the operating section'], ['Cash flow statement', 'Balance sheet', 'Net change in cash = change in the cash line'], ['Investing section', 'Balance sheet', 'Equipment purchases raise long-term assets']]}},
      chk('Net income is $40 million and dividends $10 million. By how much do retained earnings rise?', '$30 million', ['$50 million', '$40 million', '$10 million'], ['Dividends reduce, not add to, retained earnings.', '$40 million ignores the dividends paid out.', '$10 million is the dividend, not the increase.'], 'Retained earnings rise by net income minus dividends: 40 − 10 = 30.')
    ]}
  ],
  terms: [['Statement links', 'Accounting connections between the three statements.'], ['Working capital', 'Current assets minus current liabilities.'], ['Ending balance', 'The value of an account at the end of a period.']],
  recap: ['Net income − dividends adds to retained earnings.', 'Net income starts the operating cash flow section.', 'Net change in cash matches the balance sheet cash change.'],
  sources: [SRC.finStatements],
  quiz: [
    q('F', 'concept', 'Where does net income start on the cash flow statement?', 'The operating section', ['The investing section', 'The financing section', 'The notes only'], 'Operating cash flow begins with net income and adjusts it.'),
    q('F', 'concept', 'What reduces retained earnings?', 'Dividends', ['Net income', 'New revenue', 'Cash collected'], 'Profits paid out as dividends are no longer retained.'),
    c('A', 'Retained earnings start at $150M; net income is $35M; dividends are $15M. What is the ending balance?', 'sum', [150, 35, -15], 'num1', [200, 130, 185], ok => `Add net income and subtract dividends: 150 + 35 − 15 = ${ok} million.`),
    c('A', 'Cash was $60 million last year and $48 million this year. What was the net change in cash?', 'diff', [48, 60], 'num1', [12, 108, 0.8], ok => `Subtract last year’s cash from this year’s: 48 − 60 = ${ok} million.`),
    q('A', 'scenario', 'Debt on the balance sheet rose $50 million. What should the cash flow statement show?', 'Borrowing in financing', ['Revenue in operating', 'Sales of equipment', 'Nothing at all'], 'New borrowing appears as a financing inflow.'),
    q('A', 'scenario', 'Net income is high but cash barely changed. Where should Tia look first?', 'The cash flow statement', ['The cover page', 'The logo', 'The stock chart'], 'It explains how profit differed from cash.'),
    q('N', 'reasoning', 'Why can inconsistencies between statements be useful?', 'They point to issues to check', ['Any mismatch proves the firm committed fraud', 'Mismatches between statements mean nothing', 'Mismatches raise reported profit'], 'Numbers that do not tie out deserve investigation.'),
    q('N', 'reasoning', 'Why does buying equipment raise long-term assets?', 'Cash becomes a long-lived asset', ['Equipment is revenue', 'Equipment is a liability', 'Cash disappears entirely'], 'The cash spent is converted into property and equipment.')
  ]
},
{
  title: 'Notes, MD&A and the Auditor', level: 'Analytical', minutes: 8,
  objectives: ['Explain the role of the notes.', 'Use MD&A to understand results.', 'Describe what an auditor’s report means.'],
  intro: 'The numbers in financial statements are only part of the story. The notes explain how they were calculated, management explains what drove them, and an independent auditor gives an opinion on whether they are fairly presented.',
  sections: [
    {h: 'The notes and MD&A', blocks: [
      {p: 'The **notes to the financial statements** explain accounting methods and give details behind the numbers: how revenue is recognized, how inventory is valued, the terms of debt, lease commitments, lawsuits and segment results. Important risks often appear only in the notes. **Management’s Discussion and Analysis (MD&A)** is management’s own explanation of results, trends, liquidity and known uncertainties. MD&A is useful context but reflects management’s view, so compare its story with the numbers.'},
      {table: {head: ['Where to look', 'What you find'], rows: [['Notes', 'Accounting methods, debt terms, lawsuits, segments'], ['MD&A', 'Management’s explanation of results and outlook'], ['Auditor’s report', 'Opinion on whether statements are fairly presented'], ['Risk Factors', 'Main risks the company faces']]}}
    ]},
    {h: 'The auditor’s report', blocks: [
      {p: 'Public companies’ annual statements are audited by an **independent registered public accounting firm**. The auditor’s report states an **opinion** on whether the statements fairly present the company’s financial position under GAAP. A clean, or **unqualified**, opinion is the norm. Warnings, such as substantial doubt about the company’s ability to continue as a **going concern**, are serious red flags. An audit provides reasonable assurance, not a guarantee against all errors or fraud.'},
      {calc: {title: 'Worked example: a debt note (fictional)', given: ['A note shows $300 million of debt: $60 million due next year, $240 million due later.'], steps: ['Share due next year: 60 ÷ 300 = 20%.'], result: 'One-fifth of the debt must be repaid or refinanced within a year, a detail found in the notes.'}},
      chk('An auditor doubts a company can continue as a going concern. What does this signal?', 'Serious financial risk', ['A routine clean opinion', 'Guaranteed growth', 'A tax refund'], ['A clean opinion has no such warning.', 'Going-concern doubt is the opposite of strong growth.', 'Audit opinions have nothing to do with tax refunds.'], 'Going-concern doubt means the company may not survive the coming year without changes.')
    ]}
  ],
  terms: [['Notes', 'Explanations and details accompanying financial statements.'], ['MD&A', 'Management’s Discussion and Analysis of results.'], ['Going concern', 'The assumption a company will keep operating.']],
  recap: ['Notes explain methods and hidden details.', 'MD&A gives management’s view; check it against numbers.', 'Auditor opinions give reasonable assurance, not guarantees.'],
  sources: [SRC.read10k, SRC.finStatements],
  quiz: [
    q('F', 'concept', 'Where are debt terms usually detailed?', 'In the notes', ['On the cover page', 'In the ticker', 'In a press photo'], 'Notes give the details behind balance sheet figures.'),
    q('F', 'concept', 'What does a clean audit opinion state?', 'Statements are fairly presented', ['The company’s stock will rise next year', 'There is no risk in owning the shares', 'The company’s taxes were refunded'], 'It is an opinion that statements follow GAAP fairly.'),
    c('A', 'Debt totals $500 million, with $125 million due next year. What share is due next year?', 'pctOf', [125, 500], 'pct1', [400, 75, 12.5], ok => `Divide the near-term amount by total debt: 125 ÷ 500 = ${ok}.`),
    c('A', 'A segment note shows $90 million operating profit on $360 million segment revenue. What is the segment margin?', 'margin', [90, 360], 'pct1', [400, 75, 9], ok => `Divide segment profit by segment revenue to get the margin: 90 ÷ 360 = ${ok}.`),
    q('A', 'scenario', 'MD&A says results were strong, but cash fell sharply. What should Eli do?', 'Check MD&A against the numbers', ['Trust management’s discussion alone', 'Ignore the drop in cash entirely', 'Skip the notes to save time'], 'Management’s story should match what the statements show.'),
    q('A', 'scenario', 'A note discloses a large pending lawsuit. Why does it matter?', 'It could cost money later', ['It raises revenue', 'It is a dividend', 'It means nothing'], 'Lawsuits can lead to large future payments.'),
    q('N', 'reasoning', 'Why does an audit not guarantee accuracy?', 'It gives reasonable assurance', ['Auditors never check any records', 'Audits are optional for public firms', 'Auditors set the stock’s price'], 'Audits test records but cannot catch every error or fraud.'),
    q('N', 'reasoning', 'Why read MD&A with some caution?', 'It reflects management’s view', ['It is fiction', 'It is unaudited fraud', 'It lists tickers'], 'Management may frame results favorably; verify with the numbers.')
  ]
},
{
  title: 'GAAP and Non-GAAP Measures', level: 'Analytical', minutes: 8,
  objectives: ['Distinguish GAAP from non-GAAP measures.', 'Explain why companies report adjusted figures.', 'Evaluate adjustments critically.'],
  intro: 'Many companies report both official GAAP results and their own adjusted figures, often labeled adjusted earnings or EBITDA. Adjusted numbers can be useful, but they can also make results look better than they are.',
  sections: [
    {h: 'Two kinds of numbers', blocks: [
      {p: '**GAAP measures** follow standard accounting rules and appear in the audited statements. **Non-GAAP measures** are company-defined figures that exclude or add back certain items, such as stock-based compensation, restructuring costs or amortization. A common one is **EBITDA**, earnings before interest, taxes, depreciation and amortization. Companies must reconcile non-GAAP measures to the closest GAAP figure, but it is up to investors to decide how much weight to give them.'},
      {calc: {title: 'Worked example: adjusted earnings (fictional)', given: ['GAAP net income: $40 million. The company adds back $25 million of stock-based pay and $15 million of “restructuring” costs.'], steps: ['Adjusted earnings: 40 + 25 + 15 = $80 million.', 'Adjusted figure versus GAAP: 80 ÷ 40 = 2 times.'], result: 'The adjusted figure doubles GAAP profit, so the add-backs deserve scrutiny.'}}
    ]},
    {h: 'Judging adjustments', blocks: [
      {p: 'Ask whether excluded costs are truly unusual. Stock-based compensation is a real cost to shareholders because it dilutes ownership. “Restructuring” costs that appear every year are not one-time. EBITDA ignores the cost of replacing worn-out assets and paying interest, both real uses of cash. A large and growing gap between adjusted and GAAP results is a warning sign. Use non-GAAP figures as a supplement, never a substitute.'},
      chk('A company reports “one-time” restructuring charges five years in a row. How should investors treat them?', 'As recurring costs', ['As truly one-time', 'As revenue', 'As tax refunds'], ['Charges that happen every year are not one-time.', 'Restructuring charges are costs, not revenue.', 'They are expenses, not refunds.'], 'Costs that keep recurring are part of the business’s normal expenses.')
    ]}
  ],
  terms: [['Non-GAAP measure', 'A company-defined figure that adjusts GAAP results.'], ['EBITDA', 'Earnings before interest, taxes, depreciation and amortization.'], ['Reconciliation', 'A table linking a non-GAAP figure to its GAAP equivalent.']],
  recap: ['GAAP figures follow standard, audited rules.', 'Non-GAAP figures adjust them, often upward.', 'Scrutinize add-backs; use non-GAAP as a supplement.'],
  sources: [SRC.read10k, SRC.finraStatements],
  quiz: [
    q('F', 'concept', 'What does EBITDA leave out?', 'Interest, taxes, depreciation and amortization', ['All revenue and all costs together', 'Only the dividends paid to owners', 'Only the cash held in the bank'], 'EBITDA excludes those four items from earnings.'),
    q('F', 'concept', 'Who decides how much weight to give non-GAAP measures?', 'Investors', ['The SEC alone', 'The auditor alone', 'The exchange'], 'Investors judge whether adjustments are reasonable.'),
    c('A', 'GAAP net income is $30 million; add-backs are $18 million. What is adjusted earnings?', 'sum', [30, 18], 'num1', [12, 18, 1.7], ok => `Add the add-backs to GAAP income: 30 + 18 = ${ok} million.`),
    c('A', 'Adjusted earnings are $90 million and GAAP earnings $60 million. How many times larger is adjusted?', 'ratio', [90, 60], 'num1', [0.7, 30, 150], ok => `Divide adjusted by GAAP earnings: 90 ÷ 60 = ${ok}.`),
    q('A', 'scenario', 'A company excludes stock-based pay from adjusted profit. Why might Leo add it back?', 'It dilutes shareholders', ['It is revenue', 'It is a refund', 'It is not paid'], 'Stock pay is a real cost through dilution.'),
    q('A', 'scenario', 'The gap between adjusted and GAAP profit widens each year. What does this signal?', 'A warning sign', ['Better quality', 'Lower risk', 'Nothing'], 'Growing adjustments can hide worsening results.'),
    q('N', 'reasoning', 'Why can EBITDA overstate earning power?', 'It ignores asset replacement', ['It includes all costs', 'It counts taxes twice', 'It excludes revenue'], 'Equipment wears out and must be replaced with real cash.'),
    q('N', 'reasoning', 'Why must non-GAAP figures be reconciled to GAAP?', 'So investors see the adjustments', ['To hide costs from shareholders', 'To set the price of the stock', 'To lower the company’s taxes'], 'A reconciliation shows exactly what was added or removed.')
  ]
},
{
  title: 'Periods and Comparisons', level: 'Analytical', minutes: 8,
  objectives: ['Distinguish fiscal and calendar years.', 'Compare quarters year over year.', 'Calculate trailing twelve-month figures.'],
  intro: 'Financial results always cover a period, and comparing the wrong periods can mislead. Seasonal businesses, unusual fiscal years and quarterly swings all call for careful comparisons.',
  sections: [
    {h: 'Fiscal years and quarters', blocks: [
      {p: 'Companies report on a **fiscal year**, which may differ from the calendar year; a retailer might end its year in late January to include the holiday season. Each fiscal year has four **quarters**. Many businesses are **seasonal**: retailers sell most in the holiday quarter and many travel firms peak in summer. Comparing one quarter with the previous quarter can therefore mislead. Analysts usually compare a quarter with the **same quarter last year**, called **year-over-year** comparison.'},
      {calc: {title: 'Worked example: year-over-year growth (fictional)', given: ['Holiday-quarter revenue: $900 million this year, $820 million last year. Prior quarter this year: $500 million.'], steps: ['Year over year: (900 − 820) ÷ 820 ≈ 9.8%.', 'Quarter over quarter: (900 − 500) ÷ 500 = 80%.'], result: 'The 80% jump is mostly seasonal; the real growth is about 9.8%.'}}
    ]},
    {h: 'Trailing twelve months', blocks: [
      {p: '**Trailing twelve months (TTM)** adds the four most recent quarters to give a full year of results that is more current than the last annual report. TTM figures smooth seasonal swings and are often used in valuation ratios. When comparing companies, make sure the periods match and note any acquisitions, accounting changes or unusual events that affect comparability.'},
      {table: {head: ['Quarter (fictional)', 'Revenue ($ millions)'], rows: [['Q2', '410'], ['Q3', '430'], ['Q4', '520'], ['Q1 (latest)', '440'], ['TTM total', '1,800']]}},
      chk('A toy maker’s sales jump 70% from the third to the fourth quarter. What is the best comparison?', 'Same quarter last year', ['The previous quarter', 'A different industry', 'A single day'], ['Quarter-to-quarter changes mix in seasonal swings.', 'Other industries have different seasons and norms.', 'One day says nothing about quarterly results.'], 'Comparing with last year’s fourth quarter removes the seasonal effect.')
    ]}
  ],
  terms: [['Fiscal year', 'The 12-month period a company uses for reporting.'], ['Year-over-year', 'Comparing a period with the same period a year earlier.'], ['Trailing twelve months', 'The sum of the four most recent quarters.']],
  recap: ['Fiscal years may differ from calendar years.', 'Compare seasonal quarters year over year.', 'TTM gives a current full-year view.'],
  sources: [SRC.finStatements, SRC.read10k],
  quiz: [
    q('F', 'concept', 'What is a fiscal year?', 'A company’s reporting year', ['Always January to December', 'A tax refund period', 'A stock split date'], 'Companies choose a 12-month reporting period that may not match the calendar.'),
    q('F', 'concept', 'What does TTM add together?', 'The last four quarters', ['The last four years', 'The next four quarters', 'The last four months'], 'Trailing twelve months sums the most recent four quarters.'),
    c('A', 'Quarterly revenue is $410M, $430M, $520M and $440M. What is TTM revenue?', 'sum', [410, 430, 520, 440], 'num1', [1360, 450, 2200], ok => `Add the four quarters: 410 + 430 + 520 + 440 = ${ok} million.`),
    c('A', 'A quarter’s revenue is $660 million versus $600 million a year earlier. What is year-over-year growth?', 'pctChange', [600, 660], 'pct1', [60, 9.1, 110], ok => `Divide the $60 million rise by $600 million: 60 ÷ 600 = ${ok}.`),
    q('A', 'scenario', 'A ski resort’s winter quarter is far above its summer quarter. What explains it?', 'Seasonality', ['Fraud', 'A stock split', 'New taxes'], 'Seasonal demand creates predictable quarterly swings.'),
    q('A', 'scenario', 'Two firms have fiscal years ending in January and June. What should Ivy check before comparing?', 'That periods line up', ['Their logos', 'Their tickers', 'Nothing'], 'Mismatched periods can distort comparisons.'),
    q('N', 'reasoning', 'Why is year-over-year better for seasonal firms?', 'It compares like seasons', ['It ignores revenue', 'It is required by law', 'It raises growth'], 'The same quarter last year has the same seasonal pattern.'),
    q('N', 'reasoning', 'Why use TTM rather than the last annual report?', 'It is more current', ['It is audited twice', 'It excludes costs', 'It is always higher'], 'TTM includes the latest quarters not yet in an annual report.')
  ]
},
{
  title: 'A First Read of a Company Report', level: 'Analytical', minutes: 9,
  objectives: ['Follow a step-by-step reading plan.', 'Pull key figures from each statement.', 'Note questions for deeper research.'],
  intro: 'Opening a 10-K for the first time can feel overwhelming: it may run more than a hundred pages. A simple reading plan turns it into a manageable task and builds the skills the next units deepen.',
  sections: [
    {h: 'A reading plan', blocks: [
      {list: ['Read the **Business** section to learn what the company does.', 'Skim **Risk Factors** for the biggest threats.', 'Read **MD&A** for management’s explanation.', 'Scan the **income statement** for revenue, margins and net income trends.', 'Check the **balance sheet** for cash, debt and equity.', 'Review the **cash flow statement** for operating cash flow and spending.', 'Look up anything surprising in the **notes**.']},
      {p: 'Write down three to five key figures and any questions. You do not need to understand every line on the first read; the goal is a clear overall picture and a list of things to investigate.'}
    ]},
    {h: 'A worked first read', blocks: [
      {p: 'Suppose a fictional company, Brightline Tools, reports revenue up 8% to $1.08 billion, operating margin of 14%, net income of $95 million, cash of $120 million, debt of $400 million and operating cash flow of $130 million. A first read suggests a growing, profitable business that turns profit into cash. Questions to research: why debt is more than three times cash, when it comes due, and whether the 14% margin is rising or falling.'},
      {calc: {title: 'Worked example: Brightline’s key ratios (fictional)', given: ['Revenue: $1,080 million. Operating income: $151.2 million. Net income: $95 million. Operating cash flow: $130 million.'], steps: ['Operating margin: 151.2 ÷ 1,080 = 14%.', 'Cash flow to net income: 130 ÷ 95 ≈ 1.37.'], result: 'Operating cash flow exceeds net income, a sign of good profit quality.'}},
      chk('After a first read, what is the most useful output?', 'Key figures and open questions', ['A guaranteed price target', 'An immediate trade', 'A list of logos'], ['No first read produces a guaranteed price.', 'Trading before understanding skips the research.', 'Logos say nothing about the business’s finances.'], 'A summary plus questions guides deeper research.')
    ]}
  ],
  terms: [['Reading plan', 'A step-by-step order for reviewing a report.'], ['Key figures', 'The few numbers that summarize a company’s results.'], ['Open questions', 'Issues to research further.']],
  recap: ['Start with Business, Risk Factors and MD&A.', 'Pull key figures from all three statements.', 'List questions for deeper research.'],
  sources: [SRC.read10k, SRC.finStatements, SRC.finraStatements],
  quiz: [
    q('F', 'concept', 'Which section should a first read usually start with?', 'Business', ['Exhibits', 'Signatures', 'Auditor’s fees'], 'Understanding what the company does comes first.'),
    q('F', 'concept', 'What should you do with surprises in the statements?', 'Look them up in the notes', ['Ignore them', 'Assume fraud', 'Sell immediately'], 'The notes usually explain unusual figures.'),
    c('A', 'Revenue rose 8% to $1.08 billion. What was last year’s revenue?', 'ratio', [1080, 1.08], 'num1', [1166.4, 1072, 86.4], ok => `Divide by 1.08 to undo 8% growth: 1,080 ÷ 1.08 = ${ok} million.`),
    c('A', 'Operating cash flow is $130 million and net income $95 million. What is the ratio?', 'ratio', [130, 95], 'num1', [0.7, 35, 225], ok => `Divide operating cash flow by net income: 130 ÷ 95 = ${ok}.`),
    c('A', 'Debt is $400 million and cash $120 million. How many times cash is debt?', 'ratio', [400, 120], 'num1', [0.3, 280, 520], ok => `Divide total debt by the cash balance: 400 ÷ 120 = ${ok}.`),
    q('A', 'scenario', 'Ben finishes a first read but cannot explain a big jump in receivables. What next?', 'Add it to his questions', ['Ignore it', 'Buy more shares', 'Stop researching'], 'Unexplained changes in the statements are research tasks, not things to ignore.'),
    q('N', 'reasoning', 'Why is it fine not to understand every line on a first read?', 'The goal is the big picture', ['Details never matter', 'Reports are fiction', 'Auditors explain all'], 'A first read builds an overview and a list of questions.'),
    q('N', 'reasoning', 'Why is operating cash flow above net income a good sign?', 'Profits turn into cash', ['Profits are fake', 'Debt is zero', 'Taxes are refunded'], 'Cash backing profit suggests high-quality earnings.')
  ]
}
];

const exam = [
  x(1, 'F', 'concept', 'Which statement covers a period, such as a year?', 'The income statement', ['The balance sheet', 'A stock certificate', 'A ticker list'], 'The income statement reports performance over a period.'),
  x(1, 'N', 'reasoning', 'Why are standardized statements valuable?', 'They allow fair comparisons', ['They fix stock prices', 'They remove all risk', 'They replace audits'], 'Common rules let investors compare companies on similar terms.'),
  x(2, 'F', 'concept', 'Which form is a public company’s annual report?', 'Form 10-K', ['Form 10-Q', 'Form 8-K', 'Form W-2'], 'The 10-K is filed yearly with audited statements.'),
  x(2, 'A', 'scenario', 'Zoe wants a company’s filings for free. Where should she go?', 'SEC EDGAR', ['A paid tip line', 'A trading forum', 'A tax preparer'], 'EDGAR provides free public access to SEC filings.'),
  xc(3, 'A', 'Net income is $72 million on 48 million shares. What is basic EPS?', 'eps', [72, 48], 'usd2', [0.67, 120, 3.46], ok => `Divide net income by shares: 72 ÷ 48 = ${ok}.`),
  x(3, 'N', 'reasoning', 'Why is diluted EPS usually below basic EPS?', 'More potential shares', ['Lower revenue', 'Higher taxes', 'Fewer shares'], 'Counting option and convertible shares spreads profit thinner.'),
  xc(4, 'A', 'Assets are $750 million and liabilities $450 million. What is equity?', 'diff', [750, 450], 'num1', [1200, 450, 1.7], ok => `Subtract liabilities from assets: 750 − 450 = ${ok} million.`),
  x(4, 'F', 'concept', 'Which is a current liability?', 'Accounts payable', ['A factory', 'A patent', 'Retained earnings'], 'Amounts owed to suppliers are usually due within a year.'),
  xc(5, 'A', 'Operating +$80 million, investing −$50 million, financing −$40 million. What is the net change in cash?', 'sum', [80, -50, -40], 'num1', [170, 10, -90], ok => `Add the three sections: 80 − 50 − 40 = ${ok} million.`),
  x(5, 'F', 'concept', 'Which section shows buying back shares?', 'Financing', ['Operating', 'Investing', 'Revenue'], 'Buybacks are cash paid to owners, a financing activity.'),
  xc(6, 'A', 'Retained earnings start at $90M; net income is $25M; dividends are $10M. What is the ending balance?', 'sum', [90, 25, -10], 'num1', [125, 75, 115], ok => `Add net income and subtract dividends: 90 + 25 − 10 = ${ok} million.`),
  x(6, 'N', 'reasoning', 'Why should the net change in cash match the balance sheet?', 'The statements are linked', ['It is a coincidence', 'Cash flow ignores the balance sheet', 'Cash is optional'], 'The cash flow statement explains the change in the balance sheet’s cash.'),
  x(7, 'F', 'concept', 'What does the auditor’s report give?', 'An opinion on fair presentation', ['A buy or sell rating on the stock', 'A copy of the company’s tax return', 'A forecast of next year’s sales'], 'Auditors state whether statements fairly follow GAAP.'),
  x(7, 'A', 'scenario', 'A 10-K mentions going-concern doubt. How should Max react?', 'Treat it as a red flag', ['Ignore it', 'Buy more', 'Assume it is routine'], 'Going-concern doubt signals the company may not survive.'),
  xc(8, 'A', 'GAAP income is $50 million and adjusted income $85 million. How much was added back?', 'diff', [85, 50], 'num1', [135, 50, 1.7], ok => `Subtract GAAP from adjusted income: 85 − 50 = ${ok} million.`),
  x(8, 'N', 'reasoning', 'Why can stock-based pay be a real cost even if excluded?', 'It dilutes shareholders', ['It is revenue', 'It is a refund', 'It is never paid'], 'Issuing shares to employees reduces existing owners’ stakes.'),
  xc(9, 'A', 'A quarter’s revenue is $315 million versus $300 million a year earlier. What is year-over-year growth?', 'pctChange', [300, 315], 'pct1', [15, 0.5, 105], ok => `Divide the $15 million rise by $300 million: 15 ÷ 300 = ${ok}.`),
  x(9, 'F', 'concept', 'Why do retailers often end fiscal years after the holidays?', 'To capture the holiday season', ['To avoid all taxes', 'Because laws require it', 'To skip audits'], 'A year ending after the holidays includes the busiest season fully.'),
  x(10, 'A', 'scenario', 'After a first read, debt is triple cash. What should Kai research?', 'When the debt is due', ['The logo history', 'The ticker meaning', 'Nothing more'], 'Debt timing shows whether repayment could strain the company.'),
  x(10, 'F', 'concept', 'What is a good goal for a first read of a 10-K?', 'A clear overview and questions', ['A guaranteed forecast', 'An instant trade', 'Memorizing every line'], 'A first read builds understanding and a research list.')
];

module.exports = {unit: 23, tier: 'compact', status: 'complete', title: 'Understanding Financial Statements', lessons, exam, sources: SRC};
