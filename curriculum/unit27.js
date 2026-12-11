/* Unit 27: Cash Flow Statements (compact tier, plain-language standard).
   Facts checked 2026-12-10 against sources already verified for Units 23-26:
   - The cash flow statement shows cash coming in and going out over a period, in three sections: operating,
     investing and financing activities (SEC Beginners' Guide to Financial Statements).
   - Investors compare cash flow with reported profit and use it to judge whether a company can fund itself, pay
     debts and pay dividends (FINRA, Using Financial Statements to Evaluate Investment Opportunities).
   - Free cash flow is not a GAAP measure; companies that report non-GAAP figures must explain them (Investor.gov
     How to Read a 10-K).
   General presentation (the indirect method starting from net income, add-backs for depreciation, working-capital
   changes, capital expenditures) is described in plain terms without citing specific standards.
   All company figures are fictional. */
const {pick} = require('./sources');
const {q, x, c, xc, chk} = require('./compact');
const SRC = pick('finStatements', 'read10k', 'finraStatements');

const lessons = [
{
  title: 'Why Cash and Profit Differ', level: 'Foundational', minutes: 6,
  objectives: ['Explain why profit is not the same as cash.', 'Give everyday examples of the gap.', 'Say why investors track both.'],
  intro: 'A company can report a profit and still run short of money to pay its bills. That sounds strange until you see how profit and cash are counted differently. This lesson makes the gap simple.',
  sections: [
    {h: 'Earned is not the same as received', blocks: [
      {p: 'Profit counts a sale when the company **earns** it, which can be before the customer pays. Cash counts money only when it actually **arrives** or **leaves**.'},
      {p: 'Picture a painter who finishes a $5,000 job in December but gets paid in February. December’s profit includes the $5,000. December’s bank account does not. The same happens with costs: a company may buy a $50,000 van today but spread that cost over several years of profit.'},
      {table: {head: ['Event (fictional)', 'Effect on profit now', 'Effect on cash now'], rows: [['Sale on credit, paid next month', '+ Revenue', 'None yet'], ['Buy a van for cash', 'Small yearly cost', '− Full price'], ['Customer pays a year upfront', 'Earned over the year', '+ All at once']]}}
    ]},
    {h: 'Why both matter', blocks: [
      {p: 'Profit shows whether the business makes money over time. Cash shows whether it can pay staff, suppliers and lenders right now. Companies rarely fail because profit is low for one year; they fail when the cash runs out.'},
      {p: 'That is why the **cash flow statement** exists. It shows exactly where cash came from and where it went during the period, so you can compare it with reported profit.'},
      chk('A painter finishes a job in December and is paid in February. When does December’s cash rise?', 'It doesn’t', ['In December', 'Twice', 'Before the job'], ['The money only arrives in February.', 'Cash rises once, when payment arrives.', 'No cash came in before the work.'], 'Cash rises only when the payment arrives, in February.')
    ]}
  ],
  terms: [['Cash flow statement', 'A report of cash coming in and going out over a period.'], ['Earned', 'Counted as revenue once the work is done, even if unpaid.'], ['Cash shortfall', 'Not enough cash to pay bills when they are due.']],
  recap: ['Profit counts what is earned; cash counts what arrives.', 'Credit sales and big purchases create gaps.', 'Firms fail when cash runs out, so watch both.'],
  sources: [SRC.finStatements],
  quiz: [
    q('F', 'concept', 'When does cash rise from a credit sale?', 'When the customer pays', ['When the sale is made', 'When goods are shipped', 'At year end only'], 'Cash moves only when the payment actually arrives.'),
    q('F', 'concept', 'What does the cash flow statement show?', 'Where cash came from and went', ['Only the total profit for the year', 'Only share prices', 'Only debts owed'], 'It tracks the actual cash coming in and going out over a period.'),
    c('A', 'A firm made $90,000 of sales; $30,000 is still unpaid. How much cash came in?', 'diff', [90000, 30000], 'usd', [120000, 30000, 90000], ok => `Subtract the unpaid part: 90,000 − 30,000 = ${ok}.`),
    c('A', 'A $50,000 van is spread over 5 years of profit. What is the cost each year?', 'ratio', [50000, 5], 'usd', [250000, 5000, 50000], ok => `Divide the price by the years: 50,000 ÷ 5 = ${ok}.`),
    q('A', 'scenario', 'A shop is profitable, but customers pay very late. What problem may it face?', 'Running out of cash', ['Too much idle cash in the bank', 'No profit at all', 'Lower taxes'], 'Profit on paper does not pay bills until customers pay.'),
    q('A', 'scenario', 'A gym sells year-long memberships paid upfront. Which arrives first?', 'Cash', ['Profit', 'Both the same day', 'Neither'], 'Cash arrives at once; profit is earned month by month.'),
    q('N', 'reasoning', 'Why do companies more often fail from lack of cash than lack of profit?', 'Bills need cash now', ['Profit is never reported', 'Cash is optional', 'Taxes are paid in profit'], 'Suppliers, staff and lenders must be paid in cash when due.'),
    q('N', 'reasoning', 'Why compare cash flow with profit?', 'To check profit becomes cash', ['To lower the tax bill for the year', 'To set the price', 'To count shares'], 'Healthy profit should turn into cash over time.')
  ]
},
{
  title: 'Operating Cash Flow, Step by Step', level: 'Foundational', minutes: 7,
  objectives: ['Explain how operating cash flow starts from net income.', 'Add back non-cash costs such as depreciation.', 'Calculate a simple operating cash flow.'],
  intro: 'The first section of the cash flow statement shows the cash the main business brings in. Most companies build it up from net income in a few simple steps, and once you see them it reads like a recipe.',
  sections: [
    {h: 'Start with profit, then fix it', blocks: [
      {p: '**Operating cash flow** is the cash generated by the company’s day-to-day business. Many companies present it by starting from net income and adjusting it. This is called the **indirect method**.'},
      {p: 'The first adjustment adds back **non-cash costs**. Depreciation is the biggest one: it reduces profit, but no cash leaves when it is recorded, because the cash was spent when the asset was bought. Adding it back moves the number closer to real cash.'},
      {calc: {title: 'Worked example: operating cash flow (fictional)', given: ['Net income: $40 million.', 'Depreciation: $15 million.', 'Cash tied up in working capital: $5 million.'], steps: ['Add back depreciation: 40 + 15 = $55 million.', 'Subtract working capital tied up: 55 − 5 = $50 million.'], result: 'Operating cash flow is $50 million.'}}
    ]},
    {h: 'The second adjustment', blocks: [
      {p: 'The second set of adjustments covers **working capital**: changes in receivables, inventory and payables. When more cash gets stuck in unpaid customer bills or unsold stock, operating cash flow goes down. The next lesson looks at those changes in detail.'},
      {p: 'The end result tells you how much cash the business itself produced, before buying new equipment or paying lenders and owners. For a healthy, mature company it is usually close to or above net income.'},
      chk('Why is depreciation added back to net income?', 'No cash left for it now', ['It is a sale', 'It is a tax refund', 'It is new debt'], ['Depreciation is a cost, not a sale.', 'Depreciation is not a payment from the government.', 'No money was borrowed.'], 'The cash was spent when the asset was bought, so this year’s depreciation is not a cash outflow.')
    ]}
  ],
  terms: [['Operating cash flow', 'Cash produced by the day-to-day business.'], ['Indirect method', 'Building operating cash flow up from net income.'], ['Non-cash cost', 'A cost that lowers profit but uses no cash now, such as depreciation.']],
  recap: ['Operating cash flow often starts from net income.', 'Add back non-cash costs like depreciation.', 'Adjust for working capital changes.'],
  sources: [SRC.finStatements],
  quiz: [
    q('F', 'concept', 'Where does the indirect method start?', 'Net income', ['Revenue', 'Cash on hand', 'Total assets'], 'It starts from net income and adjusts it to cash.'),
    q('F', 'concept', 'Which cost is added back as non-cash?', 'Depreciation', ['Wages', 'Rent', 'Interest paid'], 'Depreciation reduces profit but uses no cash in the period.'),
    c('A', 'Net income is $40 million and depreciation $15 million. What is the total after adding it back, in millions?', 'sum', [40, 15], 'num1', [25, 15, 2.7], ok => `Add depreciation back: 40 + 15 = ${ok} million.`),
    c('A', 'Cash flow before working capital is $55M, and $5M gets tied up. What is operating cash flow, in millions?', 'diff', [55, 5], 'num1', [60, 5, 11], ok => `Subtract the cash tied up: 55 − 5 = ${ok} million.`),
    q('A', 'scenario', 'A railway has huge depreciation. How might its cash flow compare with profit?', 'Cash flow is higher', ['Cash flow is lower than profit', 'They must be equal', 'Cash flow is zero'], 'Large non-cash depreciation is added back, lifting cash flow above profit.'),
    q('A', 'scenario', 'Net income is $10M but operating cash flow is −$5M. What should Lin check?', 'Working capital changes', ['The logo and the brand colors', 'The share count', 'The CEO’s salary only'], 'Cash stuck in receivables or inventory can turn profit into negative cash flow.'),
    q('N', 'reasoning', 'Why is operating cash flow often above net income for mature firms?', 'Depreciation is added back', ['They have no costs of any kind', 'They pay no taxes', 'They sell no goods'], 'Mature firms usually have large non-cash depreciation charges.'),
    q('N', 'reasoning', 'Why might investors trust operating cash flow more than profit?', 'Cash is harder to adjust', ['Profit is never checked by auditors', 'Cash includes debt', 'Profit ignores sales'], 'Cash either arrived or did not, so there are fewer estimates.')
  ]
},
{
  title: 'Working Capital and Cash', level: 'Foundational', minutes: 6,
  objectives: ['Explain how receivables, inventory and payables change cash.', 'Predict the direction of each change.', 'Spot cash getting tied up.'],
  intro: 'Three everyday items, money customers owe, goods on shelves and bills owed to suppliers, can move a lot of cash. Knowing which way each one pushes makes the operating section easy to follow.',
  sections: [
    {h: 'Three simple rules', blocks: [
      {p: 'When **receivables rise**, customers owe more, so less cash came in: cash flow goes down. When **inventory rises**, money was spent on stock not yet sold: cash flow goes down. When **payables rise**, the company is taking longer to pay suppliers, so it kept cash: cash flow goes up.'},
      {table: {head: ['Change (fictional, $M)', 'Amount', 'Effect on cash'], rows: [['Receivables up', '+8', '−8'], ['Inventory up', '+6', '−6'], ['Payables up', '+4', '+4'], ['Net effect', '', '−10']]}}
    ]},
    {h: 'Reading the signals', blocks: [
      {p: 'In the table, $10 million more cash was tied up in the business. That is normal when a company is growing quickly, because it needs more stock and has more customers paying on credit.'},
      {p: 'It can also be a warning. If sales are flat but receivables and inventory keep climbing, goods may not be selling and customers may be paying slowly. And a company can boost cash for a while by paying suppliers later, but suppliers will not wait forever, so that trick does not last.'},
      chk('Payables rose by $4 million. What is the effect on cash flow?', '+$4 million', ['−$4 million', 'No effect', '+$8 million'], ['Owing suppliers more means cash was kept, not spent.', 'Paying later keeps cash in the company for now.', 'The change is $4 million, not $8 million.'], 'Paying suppliers later keeps $4 million in the company for now.')
    ]}
  ],
  terms: [['Receivables', 'Money customers owe for past sales.'], ['Payables', 'Money owed to suppliers.'], ['Cash tied up', 'Money stuck in unpaid bills or unsold stock.']],
  recap: ['Receivables or inventory up: cash down.', 'Payables up: cash up, for now.', 'Growth ties up cash; so do slow sales.'],
  sources: [SRC.finStatements, SRC.finraStatements],
  quiz: [
    q('F', 'concept', 'When receivables rise, what happens to cash flow?', 'It goes down', ['It goes up', 'Nothing changes', 'It doubles'], 'More money owed by customers means less cash arrived.'),
    q('F', 'concept', 'When payables rise, what happens to cash flow?', 'It goes up', ['It goes down', 'Nothing changes', 'It turns negative'], 'Paying suppliers later keeps cash in the company for now.'),
    c('A', 'Receivables rose $8M and inventory $6M; payables rose $4M. What is the net cash effect in millions?', 'sum', [-8, -6, 4], 'num1', [18, -18, 10], ok => `Add the effects: −8 − 6 + 4 = ${ok} million.`),
    c('A', 'Inventory fell by $12 million. What is the effect on cash flow in millions?', 'product', [12, 1], 'num1', [-12, 0, 24], ok => `Selling down stock frees cash: +${ok} million.`),
    q('A', 'scenario', 'A fast-growing firm’s receivables jump. Is that always bad?', 'No, growth needs it', ['Yes, it always signals a problem', 'Only for banks', 'Only in winter'], 'More sales on credit naturally raise receivables.'),
    q('A', 'scenario', 'Cash flow rose only because the firm delayed paying suppliers. Is that lasting?', 'No, bills come due', ['Yes, it can last forever', 'It doubles yearly', 'It is required by law'], 'Suppliers eventually need paying, so the boost reverses.'),
    q('N', 'reasoning', 'Why is rising inventory with flat sales a warning?', 'Goods may not be selling', ['It means sales are booming', 'Debt was repaid this year', 'Taxes fell sharply'], 'Stock piling up without more sales ties up cash and may lose value.'),
    q('N', 'reasoning', 'Why does selling down inventory raise cash flow?', 'Stock turns into cash', ['It adds new debt to the books', 'It lowers taxes', 'It issues new shares'], 'Goods sold from existing stock bring cash without new spending.')
  ]
},
{
  title: 'Investing Cash Flow and Capital Spending', level: 'Applied', minutes: 7,
  objectives: ['Explain what investing cash flow covers.', 'Define capital expenditures.', 'Tell spending to maintain from spending to grow.'],
  intro: 'To keep running and to grow, companies buy equipment, buildings and sometimes whole businesses. The investing section of the cash flow statement shows that spending, which profit alone spreads out over many years.',
  sections: [
    {h: 'What goes in this section', blocks: [
      {p: '**Investing cash flow** covers buying and selling long-term assets. The biggest item is usually **capital expenditures**, often called **capex**: cash spent on property and equipment. Buying another company, or investments such as bonds, also goes here. Selling these things brings cash back in.'},
      {p: 'For most companies, investing cash flow is negative, because they spend more on equipment than they sell. That is normal and often healthy.'},
      {table: {head: ['Item (fictional, $M)', 'Amount'], rows: [['Capital expenditures', '−30'], ['Purchase of a small rival', '−20'], ['Sale of an old warehouse', '+5'], ['Investing cash flow', '−45']]}}
    ]},
    {h: 'Maintenance or growth?', blocks: [
      {p: 'Some capex just keeps things running, such as replacing worn machines. This is **maintenance capex**. Other capex builds new stores or factories to grow, called **growth capex**. Companies rarely split the two exactly, but management’s discussion often gives clues.'},
      {p: 'A useful rough check compares capex with depreciation. If capex is far below depreciation for years, the company may be underinvesting and wearing out its assets. If capex is far above, it is probably expanding.'},
      chk('Capex is $30M, a rival costs $20M, and a warehouse sells for $5M. What is investing cash flow?', '−$45 million', ['−$55 million', '+$45 million', '−$50 million'], ['The sale adds $5M back, so it is −45, not −55.', 'Spending more than it receives makes it negative.', '−$50M ignores the warehouse sale.'], 'Add the flows: −30 − 20 + 5 = −$45 million.')
    ]}
  ],
  terms: [['Investing cash flow', 'Cash used for or received from long-term assets and investments.'], ['Capital expenditures (capex)', 'Cash spent on property and equipment.'], ['Maintenance capex', 'Spending to keep existing assets working.']],
  recap: ['Investing cash flow covers long-term assets and acquisitions.', 'Capex is usually the biggest item.', 'Compare capex with depreciation to judge investment.'],
  sources: [SRC.finStatements],
  quiz: [
    q('F', 'concept', 'What are capital expenditures?', 'Cash spent on equipment', ['Cash paid to staff as wages', 'Dividends paid', 'Taxes paid this year'], 'Capex is spending on property, plant and equipment.'),
    q('F', 'concept', 'Is negative investing cash flow usually a problem?', 'No, it is normal', ['Yes, always', 'Only for banks', 'Only in a loss year'], 'Most companies spend more on assets than they sell.'),
    c('A', 'Capex is $30M, an acquisition $20M, and an asset sale brings $5M. What is investing cash flow in millions?', 'sum', [-30, -20, 5], 'num1', [-55, 45, -50], ok => `Add the flows: −30 − 20 + 5 = ${ok} million.`),
    c('A', 'Capex is $12 million and depreciation $20 million. What is capex as a share of depreciation?', 'pctOf', [12, 20], 'pct1', [166.7, 32, 8], ok => `Divide capex by depreciation: 12 ÷ 20 = ${ok}.`),
    q('A', 'scenario', 'A retailer builds 50 new stores. What kind of capex is that?', 'Growth capex', ['Maintenance capex', 'Financing', 'Revenue'], 'New stores expand the business, so it is growth spending.'),
    q('A', 'scenario', 'A firm’s capex has been far below depreciation for years. What may be happening?', 'It is underinvesting', ['It is expanding fast', 'It has no assets', 'It pays no tax'], 'Spending less than assets wear out can leave equipment aging.'),
    q('N', 'reasoning', 'Why does capex show on the cash flow statement in full?', 'Cash leaves at purchase', ['Profit ignores all costs', 'It is counted as a dividend', 'It is always borrowed'], 'Profit spreads the cost out, but the cash goes out when it is bought.'),
    q('N', 'reasoning', 'Why compare capex with depreciation?', 'To see if assets are kept up', ['To set the tax rate', 'To count shares', 'To find revenue'], 'Capex well below depreciation suggests aging assets.')
  ]
},
{
  title: 'Free Cash Flow', level: 'Applied', minutes: 7,
  objectives: ['Calculate free cash flow.', 'Explain what free cash flow can be used for.', 'Know that definitions vary between companies.'],
  intro: 'Free cash flow is the cash left over after a company pays to run and maintain its business. Many investors watch it closely, because it is the money that can reward owners or strengthen the company.',
  sections: [
    {h: 'Cash left over', blocks: [
      {p: 'The simplest definition: **free cash flow (FCF)** = operating cash flow − capital expenditures. It is what the business produces after keeping its equipment and buildings up to date.'},
      {calc: {title: 'Worked example: free cash flow (fictional)', given: ['Operating cash flow: $50 million.', 'Capital expenditures: $30 million.'], steps: ['Free cash flow: 50 − 30 = $20 million.'], result: 'The company has $20 million it can use freely.'}},
      {p: 'That money can pay dividends, buy back shares, repay debt, or fund growth such as buying another company. A company with steady positive free cash flow has many choices.'}
    ]},
    {h: 'Handle the number with care', blocks: [
      {p: 'Free cash flow is not an official accounting figure, so companies can define it in slightly different ways. When a company reports it, read how it was calculated; companies must explain non-standard measures they present.'},
      {p: 'Negative free cash flow is not always bad. A young company building factories may spend more than it earns for years on purpose. What matters is whether the spending is likely to pay off, and whether the company can fund it in the meantime.'},
      chk('Operating cash flow is $50M and capex $30M. What is free cash flow?', '$20 million', ['$80 million', '$30 million', '$50 million'], ['FCF subtracts capex; it does not add it.', '$30M is the capex itself.', '$50M is operating cash flow before capex.'], 'Subtract capex from operating cash flow: 50 − 30 = $20 million.')
    ]}
  ],
  terms: [['Free cash flow', 'Operating cash flow minus capital expenditures.'], ['Non-standard measure', 'A figure not defined by official accounting rules.'], ['Discretionary cash', 'Money a company can choose how to use.']],
  recap: ['FCF = operating cash flow − capex.', 'FCF can fund dividends, buybacks, debt repayment or growth.', 'Definitions vary; read how it was calculated.'],
  sources: [SRC.read10k, SRC.finraStatements],
  quiz: [
    q('F', 'concept', 'What is free cash flow?', 'Operating cash flow − capex', ['Revenue minus taxes paid', 'Net profit plus dividends', 'Total assets minus total debt'], 'It is the cash left after spending to maintain and expand assets.'),
    q('F', 'concept', 'Is free cash flow an official accounting figure?', 'No, definitions vary', ['Yes, always the same', 'Only for banks', 'Only in Europe'], 'It is a non-standard measure, so companies may calculate it differently.'),
    c('A', 'Operating cash flow is $50 million and capex $30 million. What is free cash flow in millions?', 'diff', [50, 30], 'num1', [80, 30, 1.7], ok => `Subtract capex from operating cash flow: 50 − 30 = ${ok} million.`),
    c('A', 'Free cash flow is $20 million and revenue $250 million. What is FCF as a share of revenue?', 'pctOf', [20, 250], 'pct1', [20, 12.5, 25], ok => `Divide free cash flow by revenue: 20 ÷ 250 = ${ok}.`),
    q('A', 'scenario', 'A start-up has negative free cash flow while building factories. Is that always bad?', 'No, if it pays off', ['Yes, it is always bad', 'It means fraud', 'It means no sales yet'], 'Heavy early investment can lead to strong cash flow later.'),
    q('A', 'scenario', 'A firm reports “free cash flow” on its own terms. What should Ava do?', 'Read how it’s calculated', ['Assume it is the official measure', 'Ignore cash flow', 'Add it to revenue'], 'Companies define FCF differently, so check the explanation.'),
    q('N', 'reasoning', 'Why do many investors focus on free cash flow?', 'It can reward owners', ['It is always the largest number', 'It ignores costs', 'It replaces revenue'], 'FCF is the cash available for dividends, buybacks and debt repayment.'),
    q('N', 'reasoning', 'Why can steady positive FCF give a company flexibility?', 'It funds choices without borrowing', ['It removes all risk', 'It fixes the share price', 'It avoids all taxes'], 'Self-generated cash lets a firm invest or pay owners without new debt.')
  ]
},
{
  title: 'Financing Cash Flow', level: 'Applied', minutes: 6,
  objectives: ['Explain what financing cash flow covers.', 'Read borrowing, repayment, dividends and buybacks.', 'Interpret positive and negative financing flows.'],
  intro: 'The last section shows how cash moves between the company and the people who fund it: lenders and shareholders. It tells you whether a company is raising money or handing it back.',
  sections: [
    {h: 'Lenders and owners', blocks: [
      {p: '**Financing cash flow** covers money from or to lenders and owners. Cash comes **in** when the company borrows or sells new shares. Cash goes **out** when it repays loans, pays **dividends** (cash paid to shareholders) or **buys back** its own shares.'},
      {table: {head: ['Item (fictional, $M)', 'Amount'], rows: [['New borrowing', '+25'], ['Loan repayment', '−10'], ['Dividends paid', '−12'], ['Share buybacks', '−8'], ['Financing cash flow', '−5']]}}
    ]},
    {h: 'What the sign tells you', blocks: [
      {p: 'Positive financing cash flow means the company raised more than it returned. Young, growing companies often do this to fund expansion. Negative financing cash flow means it returned more than it raised, which is common for mature companies with steady cash.'},
      {p: 'Watch the combination. A company that borrows heavily every year just to pay its dividend is stretching. Healthy dividends and buybacks are usually paid from free cash flow, not from new debt. Compare the payouts with free cash flow over a few years to see which is true.'},
      chk('A firm borrows $25M, repays $10M, pays $12M in dividends and buys back $8M. What is financing cash flow?', '−$5 million', ['+$5 million', '+$55 million', '−$30 million'], ['Cash out ($30M) is more than cash in ($25M).', '$55M adds everything as if it were cash in.', '−$30M ignores the new borrowing.'], 'Add the flows: 25 − 10 − 12 − 8 = −$5 million.')
    ]}
  ],
  terms: [['Financing cash flow', 'Cash to or from lenders and shareholders.'], ['Dividend', 'Cash a company pays to its shareholders.'], ['Share buyback', 'A company buying its own shares, which uses cash.']],
  recap: ['Borrowing and selling shares bring cash in.', 'Repaying debt, dividends and buybacks send cash out.', 'Payouts funded by new debt are a warning sign.'],
  sources: [SRC.finStatements],
  quiz: [
    q('F', 'concept', 'Which item brings cash in under financing?', 'New borrowing', ['Dividends paid', 'Loan repayment', 'Share buybacks'], 'Borrowing brings cash in from lenders, so it adds to financing cash flow.'),
    q('F', 'concept', 'Where do dividends paid appear?', 'Financing cash flow', ['Operating revenue', 'Investing cash flow', 'Inventory'], 'Dividends are cash paid to owners, a financing activity.'),
    c('A', 'Borrowing is $25M, repayment $10M, dividends $12M and buybacks $8M. What is financing cash flow in millions?', 'sum', [25, -10, -12, -8], 'num1', [5, 55, -30], ok => `Add the flows: 25 − 10 − 12 − 8 = ${ok} million.`),
    c('A', 'Dividends are $12 million and free cash flow $20 million. What share of FCF goes to dividends?', 'pctOf', [12, 20], 'pct1', [166.7, 32, 8], ok => `Divide dividends by FCF: 12 ÷ 20 = ${ok}.`),
    q('A', 'scenario', 'A young firm sells new shares to build a factory. What sign is financing cash flow?', 'Positive', ['Negative', 'Zero', 'It isn’t reported'], 'Selling new shares brings cash in from investors.'),
    q('A', 'scenario', 'A firm borrows each year to keep paying its dividend. What does that suggest?', 'The dividend is stretched', ['It is very healthy', 'It has no debt', 'It has too much cash'], 'Paying owners with borrowed money is not sustainable for long.'),
    q('N', 'reasoning', 'Why is negative financing cash flow common for mature firms?', 'They return cash to owners', ['They cannot borrow', 'They have no profit', 'They hide debt'], 'Steady earners often repay debt and pay dividends and buybacks.'),
    q('N', 'reasoning', 'Where should healthy dividends usually come from?', 'Free cash flow', ['New loans', 'Selling factories', 'Delaying wages'], 'Payouts funded by the business’s own cash can last.')
  ]
},
{
  title: 'Cash Flow Patterns by Life Stage', level: 'Applied', minutes: 7,
  objectives: ['Match cash flow patterns to company life stages.', 'Read the three section signs together.', 'Spot a pattern that signals trouble.'],
  intro: 'Look at the signs of the three sections together and a picture appears. A start-up, a growing firm, a mature firm and a struggling one each leave a typical pattern you can learn to recognize.',
  sections: [
    {h: 'Four common patterns', blocks: [
      {p: 'Each pattern shows the sign of operating, investing and financing cash flow, in that order.'},
      {table: {head: ['Stage', 'Operating', 'Investing', 'Financing', 'What it means'], rows: [['Start-up', '−', '−', '+', 'Burns cash, invests, raises money'], ['Growing', '+', '−', '+', 'Earns cash but borrows more to expand'], ['Mature', '+', '−', '−', 'Earns enough to invest and pay owners'], ['Struggling', '−', '+', '+', 'Sells assets and borrows to survive']]}}
    ]},
    {h: 'Using the patterns', blocks: [
      {p: 'A **mature** company that funds its own investment and still returns cash to owners is in a strong position. A **start-up** burning cash is normal if investors keep backing it and the plan is working.'},
      {p: 'The **struggling** pattern is the one to notice. When the main business loses cash and the company sells assets and borrows to fill the hole, it is buying time. That can work for a while, but it cannot last forever. Patterns are a starting point, not a verdict, so always check the details. One large sale or loan in a single year can flip a sign without changing the real story.'},
      chk('Operating cash flow is negative, investing positive, financing positive. What pattern is that?', 'Struggling', ['Mature', 'Growing', 'Healthy start-up'], ['Mature firms earn cash from operations.', 'Growing firms usually have positive operating cash.', 'Start-ups usually invest, so investing is negative.'], 'Losing cash while selling assets and borrowing is a sign of strain.')
    ]}
  ],
  terms: [['Life stage', 'Where a company is in its growth, from start-up to mature.'], ['Cash burn', 'Spending more cash than the business brings in.'], ['Cash flow pattern', 'The mix of signs across the three sections.']],
  recap: ['Start-up: − − +. Growing: + − +. Mature: + − −.', 'Struggling: − + + (selling assets and borrowing).', 'Patterns guide questions; check the details.'],
  sources: [SRC.finraStatements, SRC.finStatements],
  quiz: [
    q('F', 'concept', 'What is cash burn?', 'Spending more than comes in', ['Paying a dividend to shareholders', 'Selling a factory', 'Earning interest'], 'Cash burn means the business uses up more cash than it brings in.'),
    q('F', 'concept', 'Which pattern fits a mature firm?', '+ operating, − investing, − financing', ['− operating, − investing, + financing', '− operating, + investing, + financing', '+ operating, + investing, + financing'], 'Mature firms earn cash, invest some and return the rest.'),
    c('A', 'Operating cash flow is −$15M, investing +$10M and financing +$8M. What is the net change in cash in millions?', 'sum', [-15, 10, 8], 'num1', [33, -3, 13], ok => `Add the three sections: −15 + 10 + 8 = ${ok} million.`),
    c('A', 'A start-up has $60 million of cash and burns $15 million a year. How many years can it last?', 'ratio', [60, 15], 'num1', [45, 75, 0.3], ok => `Divide cash by yearly burn: 60 ÷ 15 = ${ok} years.`),
    q('A', 'scenario', 'A fast-growing chain earns cash but borrows to open stores. What stage is it?', 'Growing', ['Struggling', 'Mature', 'Closing'], 'Positive operating cash plus borrowing to expand fits the growing pattern.'),
    q('A', 'scenario', 'A firm sells its headquarters to cover operating losses. What does that suggest?', 'It is under strain', ['It is booming and expanding', 'It is mature', 'It has no debt'], 'Selling assets to fund losses buys time but can’t last.'),
    q('N', 'reasoning', 'Why is a start-up’s negative operating cash flow not always alarming?', 'It’s expected early on', ['Start-ups have no costs', 'Cash is never needed', 'It is illegal to profit'], 'Young firms often spend ahead of sales while building the business.'),
    q('N', 'reasoning', 'Why treat patterns as a starting point?', 'Details can change the story', ['Patterns are always wrong', 'Signs never change', 'Cash is never reported'], 'One-off events can flip a sign; the details explain why.')
  ]
},
{
  title: 'Cash Conversion and Quality of Earnings', level: 'Analytical', minutes: 7,
  objectives: ['Calculate cash conversion.', 'Explain what high and low conversion suggest.', 'Use several years rather than one.'],
  intro: 'How much of a company’s profit actually shows up as cash? That simple question, asked every year, is one of the best ways to judge whether reported earnings are solid.',
  sections: [
    {h: 'Cash per dollar of profit', blocks: [
      {p: '**Cash conversion** compares cash with profit. One common version divides operating cash flow by net income. A result near or above 1 means profit is turning into cash. Another version divides free cash flow by net income, which also counts the cost of capex.'},
      {calc: {title: 'Worked example: cash conversion (fictional)', given: ['Net income: $40 million.', 'Operating cash flow: $50 million.', 'Free cash flow: $20 million.'], steps: ['Operating cash to profit: 50 ÷ 40 = 1.25.', 'Free cash to profit: 20 ÷ 40 = 0.5.'], result: 'Profit turns into plenty of operating cash, but heavy capex leaves half as free cash.'}}
    ]},
    {h: 'What to make of it', blocks: [
      {p: 'High conversion year after year suggests **high-quality earnings**: profit backed by real cash. Low conversion for several years is a reason to dig in, for example to check whether customers are paying slowly or stock is piling up.'},
      {p: 'One year can mislead. A big order paid just after year end, or a one-off tax payment, can swing cash flow. Looking at three to five years smooths out these timing effects and shows the real pattern.'},
      chk('Operating cash flow is $50M and net income $40M. What is cash conversion?', '1.25', ['0.8', '90', '10'], ['0.8 divides profit by cash, the wrong way round.', '90 adds the two figures together.', '10 subtracts one figure from the other.'], 'Divide operating cash flow by net income: 50 ÷ 40 = 1.25.')
    ]}
  ],
  terms: [['Cash conversion', 'Cash flow divided by net income.'], ['Quality of earnings', 'How well profit is backed by real cash.'], ['Timing effect', 'A shift in cash between periods with no lasting change.']],
  recap: ['Cash conversion = cash flow ÷ net income.', 'Near or above 1 suggests solid earnings.', 'Judge over several years, not one.'],
  sources: [SRC.finraStatements],
  quiz: [
    q('F', 'concept', 'What does cash conversion compare?', 'Cash flow with profit', ['Sales with shares', 'Debt with assets', 'Price with sales'], 'It measures how much profit shows up as cash.'),
    q('F', 'concept', 'What does conversion near 1 or higher suggest?', 'Profit is turning into cash', ['Profit is fake', 'Sales have stopped', 'Debt is rising'], 'Cash roughly matching profit means earnings are well supported.'),
    c('A', 'Operating cash flow is $50 million and net income $40 million. What is cash conversion?', 'ratio', [50, 40], 'num1', [0.8, 90, 10], ok => `Divide cash flow by net income: 50 ÷ 40 = ${ok}.`),
    c('A', 'Free cash flow is $20 million and net income $40 million. What is free cash conversion?', 'ratio', [20, 40], 'num1', [2, 60, 20], ok => `Divide free cash flow by net income: 20 ÷ 40 = ${ok}.`),
    q('A', 'scenario', 'Conversion has been 0.4 for four years. What should Omar do?', 'Look for where cash is stuck', ['Ignore it', 'Assume fraud', 'Buy more at once'], 'Years of low conversion call for checking receivables and inventory.'),
    q('A', 'scenario', 'Conversion dropped one year because a big customer paid two days late. Is that a trend?', 'No, it’s timing', ['Yes, a crisis', 'Yes, fraud', 'It means no sales'], 'A one-off delay shifts cash between years without a lasting change.'),
    q('N', 'reasoning', 'Why look at conversion over several years?', 'Timing effects even out', ['One year is never reported', 'Profit never changes', 'Cash is always equal'], 'Multi-year figures smooth out payments that land just before or after year end.'),
    q('N', 'reasoning', 'Why can free cash conversion be low for a healthy firm?', 'It invests heavily', ['It has no profit this year', 'It sells nothing', 'It has no costs'], 'Big capex for growth lowers free cash without weak earnings.')
  ]
},
{
  title: 'Can the Dividend Be Paid?', level: 'Analytical', minutes: 7,
  objectives: ['Compare dividends with free cash flow.', 'Calculate a free-cash-flow payout ratio.', 'Spot dividends at risk.'],
  intro: 'A dividend is only as safe as the cash behind it. The cash flow statement lets you check whether a company’s payout is comfortably covered or stretched thin.',
  sections: [
    {h: 'Cover the payout with cash', blocks: [
      {p: 'Divide dividends paid by free cash flow to get the **FCF payout ratio**. Under 100% means the dividend is covered by cash the business produced, with some left over for debt repayment or growth. Over 100% means the company paid out more than it made, so the extra came from savings, asset sales or borrowing.'},
      {table: {head: ['Fictional ($M)', 'Free cash flow', 'Dividends', 'FCF payout'], rows: [['Steady Co.', '50', '25', '50%'], ['Stretched Co.', '20', '30', '150%']]}}
    ]},
    {h: 'Warning signs', blocks: [
      {p: 'One year above 100% can happen, for example during a heavy investment year or a one-off tax bill. Several years above 100%, especially if debt keeps rising or cash keeps falling, suggest the dividend may be cut.'},
      {p: 'A **dividend cut** often hits the share price, because many owners hold the stock for its income. Checking coverage in advance, using several years of cash flow statements, helps you avoid surprises. Remember that buybacks also use cash; add them in if you want the full picture of what is being returned to owners.'},
      chk('Free cash flow is $20M and dividends are $30M. What is the FCF payout ratio?', '150%', ['67%', '50%', '10%'], ['67% divides FCF by dividends, the wrong way round.', '50% would need dividends of $10M.', '10% is not a ratio of these two figures.'], 'Divide dividends by FCF: 30 ÷ 20 = 150%.')
    ]}
  ],
  terms: [['FCF payout ratio', 'Dividends divided by free cash flow.'], ['Covered dividend', 'A dividend paid from cash the business produced.'], ['Dividend cut', 'A reduction in the dividend per share.']],
  recap: ['FCF payout = dividends ÷ free cash flow.', 'Under 100% means covered; over means stretched.', 'Years above 100% with rising debt signal risk.'],
  sources: [SRC.finraStatements, SRC.finStatements],
  quiz: [
    q('F', 'concept', 'What is the FCF payout ratio?', 'Dividends ÷ free cash flow', ['Price ÷ earnings', 'Debt ÷ equity', 'Sales ÷ assets'], 'It shows how much of free cash flow goes to dividends.'),
    q('F', 'concept', 'What does a payout above 100% mean?', 'More paid than produced', ['The dividend is tiny next to profit', 'Debt was repaid', 'Sales doubled'], 'The company paid owners more cash than it generated.'),
    c('A', 'Free cash flow is $50 million and dividends $25 million. What is the FCF payout ratio?', 'pctOf', [25, 50], 'pct1', [200, 75, 25], ok => `Divide dividends by FCF: 25 ÷ 50 = ${ok}.`),
    c('A', 'Free cash flow is $20 million and dividends $30 million. What is the FCF payout ratio?', 'pctOf', [30, 20], 'pct1', [66.7, 50, 10], ok => `Divide dividends by FCF: 30 ÷ 20 = ${ok}.`),
    q('A', 'scenario', 'A firm’s payout has topped 100% for five years as debt grows. What is the risk?', 'A dividend cut', ['A big dividend raise', 'No risk at all', 'Lower taxes'], 'Borrowing to pay owners year after year often ends in a cut.'),
    q('A', 'scenario', 'Payout hit 120% in one heavy investment year, then fell back. Is that alarming?', 'Not by itself', ['Yes, always', 'It means fraud', 'It means no profit'], 'One year above 100% with a clear reason is different from a trend.'),
    q('N', 'reasoning', 'Why might a dividend cut hurt the share price?', 'Many owners want the income', ['Prices are fixed', 'Dividends are taxes', 'Shares disappear'], 'Income-focused investors may sell when the payout is reduced.'),
    q('N', 'reasoning', 'Why add buybacks when judging cash returned to owners?', 'They use cash too', ['They add new revenue', 'They are free to do', 'They lower costs'], 'Buybacks and dividends both send cash to shareholders.')
  ]
},
{
  title: 'Reading a Full Cash Flow Statement', level: 'Analytical', minutes: 8,
  objectives: ['Read a cash flow statement in a fixed order.', 'Pull out the key figures.', 'Write a short, balanced summary.'],
  intro: 'Now put the unit together. You will read one fictional company’s cash flow statement step by step and turn it into a few clear sentences about how it earns and spends its cash.',
  sections: [
    {h: 'A step-by-step read', blocks: [
      {p: 'Use the same order each time. First, **operating cash flow**: compare it with net income. Second, **capex** and **free cash flow**. Third, **financing**: is the company borrowing, repaying, or paying owners? Fourth, the **pattern** of signs. Last, the **change in cash** for the year.'},
      {table: {head: ['Lakeview Outfitters (fictional, $M)', 'This year'], rows: [['Net income', '30'], ['Operating cash flow', '42'], ['Capital expenditures', '−18'], ['Investing cash flow', '−18'], ['New borrowing', '+10'], ['Dividends paid', '−15'], ['Share buybacks', '−12'], ['Financing cash flow', '−17'], ['Change in cash', '+7']]}}
    ]},
    {h: 'Turning numbers into a summary', blocks: [
      {p: 'Lakeview turned $30 million of profit into $42 million of operating cash, a conversion of 1.4. After $18 million of capex, free cash flow was $24 million. It paid $27 million to owners through dividends and buybacks, a little more than its free cash flow, and borrowed $10 million.'},
      {p: 'A balanced summary: Lakeview’s profit is well backed by cash, and it funds its own investment. But it returned more than its free cash flow this year and leaned on new debt to do so. Fine for one year; worth watching if it repeats.'},
      chk('Lakeview’s free cash flow was $24M and it returned $27M to owners. What does that show?', 'It paid out more than it made', ['It returned nothing', 'It repaid all debt', 'It had no capex'], ['It paid $15M in dividends and $12M in buybacks.', 'It borrowed $10M rather than repaying debt.', 'Capex was $18M, so it did invest.'], 'Returning $27M against $24M of FCF means the gap came from borrowing.')
    ]}
  ],
  terms: [['Change in cash', 'Operating + investing + financing cash flow for the period.'], ['Cash return to owners', 'Dividends plus buybacks.'], ['Self-funding', 'Paying for investment from the company’s own cash.']],
  recap: ['Read operating cash, then capex and FCF, then financing.', 'Check the pattern and the change in cash.', 'Sum up in a few balanced sentences.'],
  sources: [SRC.read10k, SRC.finStatements, SRC.finraStatements],
  quiz: [
    q('F', 'concept', 'What three parts make up the change in cash?', 'Operating, investing, financing', ['Revenue, costs, taxes', 'Assets, debt, equity', 'Price, shares, sales'], 'The change in cash is the sum of the three sections.'),
    q('F', 'concept', 'What should you compare operating cash flow with first?', 'Net income', ['Share price', 'Number of staff', 'Office size'], 'Comparing with net income shows whether profit is turning into cash.'),
    c('A', 'Operating cash flow is $42 million and capex $18 million. What is free cash flow in millions?', 'diff', [42, 18], 'num1', [60, 18, 2.3], ok => `Subtract capex from operating cash flow: 42 − 18 = ${ok} million.`),
    c('A', 'Operating is +$42M, investing −$18M and financing −$17M. What is the change in cash in millions?', 'sum', [42, -18, -17], 'num1', [77, -7, 41], ok => `Add the three sections: 42 − 18 − 17 = ${ok} million.`),
    q('A', 'scenario', 'A firm returns more than its free cash flow and borrows the gap. What is fair to say?', 'Fine once, risky if repeated', ['It is bankrupt', 'It has no debt', 'Nothing to note'], 'One year can be fine; a habit of borrowing to pay owners is risky.'),
    q('A', 'scenario', 'Operating cash flow is well above profit. What does that usually suggest?', 'Earnings are well backed', ['Profit is fake', 'Sales stopped', 'Debt doubled'], 'Cash above profit means earnings are turning into real money.'),
    q('N', 'reasoning', 'Why read financing after free cash flow?', 'To see how payouts are funded', ['Financing is never reported', 'FCF includes dividends', 'Debt is always zero'], 'Comparing payouts with FCF shows if they rely on new borrowing.'),
    q('N', 'reasoning', 'Why might a small rise in cash hide a concern?', 'It may come from borrowing', ['Cash is always good', 'Cash never changes', 'Borrowing adds profit'], 'Cash can rise because of new debt rather than strong operations.')
  ]
}
];

const exam = [
  x(1, 'F', 'concept', 'Which counts money only when it actually arrives?', 'Cash flow', ['Revenue', 'Net income', 'Book value'], 'Cash flow records money when it comes in or goes out.'),
  x(1, 'N', 'reasoning', 'A firm is profitable but can’t pay its rent. How is that possible?', 'Customers haven’t paid yet', ['Profit is always cash', 'Rent isn’t a cost', 'It has no sales'], 'Sales on credit count as profit before the cash arrives.'),
  xc(2, 'A', 'Net income is $25 million and depreciation $10 million. What is the total after adding it back, in millions?', 'sum', [25, 10], 'num1', [15, 10, 2.5], ok => `Add depreciation back to net income: 25 + 10 = ${ok} million.`),
  x(2, 'F', 'concept', 'What is the indirect method?', 'Building cash flow from net income', ['Counting every receipt', 'Adding up share prices', 'Estimating next year'], 'It starts with net income and adjusts it to cash.'),
  x(3, 'A', 'scenario', 'Inventory rose $5M with flat sales. What is the effect on operating cash flow?', 'It falls $5 million', ['It rises $5 million', 'No effect', 'It doubles'], 'Cash was spent on stock that has not been sold.'),
  x(3, 'N', 'reasoning', 'Why can paying suppliers later only boost cash for a while?', 'The bills still come due', ['Suppliers never ask', 'It creates revenue', 'It lowers taxes'], 'Delayed payments must eventually be made, reversing the boost.'),
  xc(4, 'A', 'Capex is $40 million and an old plant sells for $6 million. What is investing cash flow in millions?', 'sum', [-40, 6], 'num1', [-46, 34, 46], ok => `Add the capex outflow and the sale inflow: −40 + 6 = ${ok} million.`),
  x(4, 'F', 'concept', 'What is maintenance capex?', 'Spending to keep assets working', ['Spending to open new stores', 'Paying dividends', 'Repaying debt'], 'It replaces and repairs existing equipment.'),
  xc(5, 'A', 'Operating cash flow is $80 million and capex $35 million. What is free cash flow in millions?', 'diff', [80, 35], 'num1', [115, 35, 2.3], ok => `Subtract capex from operating cash flow: 80 − 35 = ${ok} million.`),
  x(5, 'N', 'reasoning', 'Why check how a company defines free cash flow?', 'Definitions vary', ['It is always official', 'It equals revenue', 'It is never reported'], 'FCF is not an official measure, so methods differ.'),
  x(6, 'F', 'concept', 'Which uses cash in financing?', 'Repaying a loan', ['New borrowing', 'Selling new shares', 'Customer payments'], 'Repaying lenders sends cash out, so it is a financing outflow.'),
  xc(6, 'A', 'A firm borrows $30M, pays $10M in dividends and repays $5M. What is financing cash flow in millions?', 'sum', [30, -10, -5], 'num1', [45, -15, 25], ok => `Add the flows: 30 − 10 − 5 = ${ok} million.`),
  x(7, 'A', 'scenario', 'Operating +, investing −, financing −. Which stage fits best?', 'Mature', ['Start-up', 'Struggling', 'Brand new'], 'Earning cash, investing in assets and paying owners fits a mature firm.'),
  x(7, 'N', 'reasoning', 'Why is − operating, + investing, + financing a concern?', 'It sells assets to survive', ['It is growing fast', 'It is very mature', 'It has no debt'], 'Losing cash while selling assets and borrowing signals strain.'),
  xc(8, 'A', 'Operating cash flow is $36 million and net income $30 million. What is cash conversion?', 'ratio', [36, 30], 'num1', [0.8, 66, 6], ok => `Divide operating cash flow by net income: 36 ÷ 30 = ${ok}.`),
  x(8, 'N', 'reasoning', 'What do years of low cash conversion suggest?', 'Earnings may be weak', ['Earnings are perfect', 'Debt is zero', 'Sales doubled'], 'Profit that rarely becomes cash deserves a closer look.'),
  xc(9, 'A', 'Free cash flow is $40 million and dividends $30 million. What is the FCF payout ratio?', 'pctOf', [30, 40], 'pct1', [133.3, 10, 70], ok => `Divide dividends by FCF: 30 ÷ 40 = ${ok}.`),
  x(9, 'A', 'scenario', 'A dividend has needed new debt for years. What might happen?', 'The dividend may be cut', ['It will surely rise', 'Debt will vanish', 'Taxes will fall'], 'Borrowing to pay owners can’t continue forever.'),
  x(10, 'F', 'concept', 'What is the last line to check on a cash flow statement?', 'The change in cash', ['The CEO’s name', 'The share price', 'The auditor’s fee'], 'It sums the three sections for the period.'),
  x(10, 'N', 'reasoning', 'Strong operating cash, steady capex and payouts below FCF. What is the best summary?', 'Solid and self-funding', ['In serious trouble', 'Borrowing to survive', 'No cash at all'], 'The firm funds investment and payouts from its own cash.')
];

module.exports = {unit: 26, tier: 'compact', status: 'complete', title: 'Cash Flow Statements', lessons, exam, sources: SRC};
