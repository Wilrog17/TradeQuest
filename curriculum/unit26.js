/* Unit 26: Balance Sheets (compact tier, plain-language standard).
   Facts checked 2026-12-10 against sources already verified for Units 23-25:
   - The balance sheet shows assets, liabilities and shareholders' equity at a point in time; assets = liabilities +
     shareholders' equity; current items are expected to turn into cash or be paid within a year (SEC Beginners'
     Guide to Financial Statements).
   - Investors use the balance sheet to judge financial strength and debt (FINRA, Using Financial Statements to
     Evaluate Investment Opportunities); the notes in the 10-K explain the figures (Investor.gov How to Read a 10-K).
   General accounting presentation (historical cost, depreciation, goodwill from acquisitions, deferred revenue,
   treasury stock) is described in plain terms without citing specific standards.
   All company figures are fictional. */
const {pick} = require('./sources');
const {q, x, c, xc, chk} = require('./compact');
const SRC = pick('finStatements', 'read10k', 'finraStatements');

const lessons = [
{
  title: 'What a Company Owns: Assets', level: 'Foundational', minutes: 6,
  objectives: ['Name the main kinds of assets.', 'Sort assets into current and long-term.', 'Explain why the order of assets matters.'],
  intro: 'The top half of a balance sheet lists what a company owns. Knowing the main kinds of assets helps you see how much is cash, how much is tied up, and how quickly it could pay its bills.',
  sections: [
    {h: 'The main kinds of assets', blocks: [
      {p: 'An **asset** is something a company owns or controls that should bring it money in the future. Assets are listed roughly from the easiest to turn into cash to the hardest.'},
      {p: '**Cash** comes first, including money in short-term, very safe investments. Next is **accounts receivable**: money customers owe for things already sold. Then **inventory**: goods waiting to be sold. These are **current assets**, expected to become cash within a year.'},
      {table: {head: ['Asset (fictional, $ millions)', 'Amount', 'Type'], rows: [['Cash', '40', 'Current'], ['Accounts receivable', '30', 'Current'], ['Inventory', '50', 'Current'], ['Property and equipment', '160', 'Long-term'], ['Total assets', '280', '']]}}
    ]},
    {h: 'Long-term assets', blocks: [
      {p: '**Long-term assets** are used for many years. The biggest group is usually **property and equipment**: buildings, machines, trucks and computers. Some companies also own patents, brands or software, which a later lesson covers.'},
      {p: 'The mix tells you about the business. A shop has lots of inventory. A railway has huge long-term assets. A software firm may have mostly cash and receivables. Knowing which kind you are looking at makes the rest of the balance sheet easier to judge.'},
      chk('Which asset is usually the easiest to turn into cash?', 'Cash itself', ['Buildings', 'Machines', 'Inventory'], ['Selling a building takes months.', 'Machines must be sold to raise cash.', 'Inventory must be sold to customers first.'], 'Cash is already cash, so it is listed first.')
    ]}
  ],
  terms: [['Asset', 'Something a company owns that should bring it money later.'], ['Current asset', 'An asset expected to become cash within a year.'], ['Property and equipment', 'Long-lived physical assets such as buildings and machines.']],
  recap: ['Assets are listed from most to least easily turned into cash.', 'Cash, receivables and inventory are current assets.', 'Property and equipment are long-term assets.'],
  sources: [SRC.finStatements],
  quiz: [
    q('F', 'concept', 'What is an asset?', 'Something owned that has value', ['A bill the firm owes to others', 'A cost paid to make products', 'A tax charged on yearly profit'], 'An asset is a resource the company controls that should bring money later.'),
    q('F', 'concept', 'Which is a long-term asset?', 'A factory', ['Cash', 'Inventory', 'Accounts receivable'], 'A factory is used for many years, so it is long-term.'),
    c('A', 'Cash is $40M, receivables $30M and inventory $50M. What are current assets in millions?', 'sum', [40, 30, 50], 'num1', [70, 90, 280], ok => `Add the three current assets: 40 + 30 + 50 = ${ok} million.`),
    c('A', 'Current assets are $120 million of $280 million in total assets. What share is that?', 'pctOf', [120, 280], 'pct1', [85.8, 57.1, 12], ok => `Divide current assets by total assets: 120 ÷ 280 = ${ok}.`),
    q('A', 'scenario', 'A grocery chain’s balance sheet shows a lot of one current asset. Which?', 'Inventory', ['Patents', 'Railway tracks', 'Mines'], 'A grocer holds large stocks of goods waiting to be sold.'),
    q('A', 'scenario', 'A customer bought on credit and will pay next month. What asset is that?', 'Accounts receivable', ['Inventory held for sale', 'Prepaid expenses', 'Cash and equivalents'], 'Money customers owe for past sales is accounts receivable.'),
    q('N', 'reasoning', 'Why are assets listed from most to least liquid?', 'To show how fast cash is available', ['To hide debts from the readers', 'Because the law bans other orders', 'To make the firm look larger'], 'The order helps readers see what could pay near-term bills.'),
    q('N', 'reasoning', 'Why can two healthy firms have very different asset mixes?', 'Their businesses differ', ['One of them must be failing', 'Asset mixes are set by law', 'Assets are listed at random'], 'A shop, a railway and a software firm need different assets.')
  ]
},
{
  title: 'What a Company Owes: Liabilities', level: 'Foundational', minutes: 6,
  objectives: ['Name the main kinds of liabilities.', 'Tell current from long-term liabilities.', 'Explain deferred revenue in plain terms.'],
  intro: 'Below assets, the balance sheet lists what the company owes. Some bills are due next month and some in twenty years. Knowing which is which shows how much pressure the company faces.',
  sections: [
    {h: 'Bills due soon', blocks: [
      {p: 'A **liability** is money or service a company owes to someone else. **Current liabilities** are due within a year. The most common is **accounts payable**: bills from suppliers that the company has not paid yet. Others are wages owed to staff, taxes owed, and loans that must be repaid this year.'},
      {p: 'One surprising current liability is **deferred revenue**. When a customer pays upfront, say for a one-year subscription, the company owes them a year of service. Until it delivers, that money is a liability, not yet revenue.'},
      {table: {head: ['Liability (fictional, $ millions)', 'Amount', 'Type'], rows: [['Accounts payable', '35', 'Current'], ['Deferred revenue', '15', 'Current'], ['Long-term debt', '90', 'Long-term'], ['Total liabilities', '140', '']]}}
    ]},
    {h: 'Bills due later', blocks: [
      {p: '**Long-term liabilities** are due after more than a year. The biggest is usually **long-term debt**, such as bank loans and bonds. Leases for offices or stores often appear here too.'},
      {p: 'Long-term debt is not bad by itself. Many strong companies borrow to build factories or stores. What matters is whether the business earns enough to pay the interest and repay on time, which later lessons show how to check.'},
      chk('A gym member pays $600 upfront for a year. What does the gym record first?', 'Deferred revenue', ['Accounts payable', 'Inventory', 'Long-term debt'], ['Payables are bills the gym owes suppliers.', 'Inventory is goods for sale.', 'The gym did not borrow this money.'], 'The gym owes a year of service, so the payment starts as a liability.')
    ]}
  ],
  terms: [['Liability', 'Money or service a company owes to others.'], ['Accounts payable', 'Unpaid bills from suppliers.'], ['Deferred revenue', 'Cash received for goods or services not yet delivered.']],
  recap: ['Current liabilities are due within a year.', 'Deferred revenue is owed service, not yet revenue.', 'Long-term debt is due after a year.'],
  sources: [SRC.finStatements],
  quiz: [
    q('F', 'concept', 'What is a liability?', 'Something the firm owes', ['Something the firm owns', 'A type of sale', 'A share of stock'], 'A liability is an obligation to pay money or provide service.'),
    q('F', 'concept', 'What are accounts payable?', 'Unpaid supplier bills', ['Money customers still owe the firm', 'Cash in the bank', 'Shares bought back'], 'Payables are bills the company owes its suppliers.'),
    c('A', 'Payables are $35M, deferred revenue $15M and long-term debt $90M. What are total liabilities in millions?', 'sum', [35, 15, 90], 'num1', [50, 105, 125], ok => `Add all three: 35 + 15 + 90 = ${ok} million.`),
    c('A', 'Current liabilities are $50 million of $140 million in total. What share is that?', 'pctOf', [50, 140], 'pct1', [50, 64.3, 28], ok => `Divide current liabilities by the total: 50 ÷ 140 = ${ok}.`),
    q('A', 'scenario', 'A software firm collects a year’s fees upfront. Where does that cash first appear?', 'Deferred revenue', ['Revenue in full', 'Inventory on hand', 'Retained earnings'], 'Fees for service not yet delivered are deferred revenue.'),
    q('A', 'scenario', 'A loan must be repaid in five years. Where is it listed?', 'Long-term liabilities', ['Current liabilities (due this year)', 'Shareholders’ equity', 'Accounts payable'], 'Debt due after more than a year is a long-term liability.'),
    q('N', 'reasoning', 'Why is deferred revenue often a good sign?', 'Customers paid in advance', ['The firm owes a big bank loan', 'Sales have stopped for good', 'Suppliers gave longer terms'], 'Upfront payments show demand and give the firm cash early.'),
    q('N', 'reasoning', 'Is long-term debt always a bad sign?', 'No, if the firm can repay', ['Yes, all debt is a warning', 'Only if the firm is large', 'Only if it is held by banks'], 'Borrowing to grow is normal when earnings cover the payments.')
  ]
},
{
  title: 'Shareholders’ Equity', level: 'Foundational', minutes: 6,
  objectives: ['Explain what shareholders’ equity represents.', 'Name its main parts.', 'Show how profits and buybacks change it.'],
  intro: 'After everything a company owes is taken away from what it owns, what remains belongs to the owners. That remainder is shareholders’ equity, and it changes every year.',
  sections: [
    {h: 'The owners’ share', blocks: [
      {p: '**Shareholders’ equity** is assets minus liabilities. Think of a home: if it is worth $300,000 and the mortgage is $200,000, your equity is $100,000. A company works the same way.'},
      {p: 'Equity has a few main parts. **Paid-in capital** is the money shareholders put in when they bought newly issued shares. **Retained earnings** are profits the company kept over the years instead of paying out as dividends. **Treasury stock** is the company’s own shares that it bought back; it reduces equity.'},
      {table: {head: ['Equity part (fictional, $ millions)', 'Amount'], rows: [['Paid-in capital', '60'], ['Retained earnings', '100'], ['Treasury stock', '−20'], ['Total shareholders’ equity', '140']]}}
    ]},
    {h: 'What makes equity change', blocks: [
      {p: 'Profit kept in the business raises retained earnings. Dividends paid out lower them. A loss lowers them too. Selling new shares raises paid-in capital, and buying back shares adds to treasury stock, which lowers total equity.'},
      {p: 'Equity can even turn negative. That happens when losses pile up, or when a company spends heavily on buybacks and dividends. Negative equity is a reason to look closer, not automatic proof of trouble.'},
      chk('A company earns $30M and pays $10M in dividends. How do retained earnings change?', 'Up $20 million', ['Up $40 million', 'Down $10 million', 'No change'], ['Dividends are subtracted, not added.', 'The profit is larger than the dividend.', 'Kept profit always changes retained earnings.'], 'Profit kept is 30 − 10 = $20 million, added to retained earnings.')
    ]}
  ],
  terms: [['Shareholders’ equity', 'Assets minus liabilities: the owners’ share.'], ['Retained earnings', 'Past profits kept in the business.'], ['Treasury stock', 'Shares a company bought back from investors.']],
  recap: ['Equity = assets − liabilities.', 'Main parts: paid-in capital, retained earnings, treasury stock.', 'Profits raise equity; losses, dividends and buybacks lower it.'],
  sources: [SRC.finStatements],
  quiz: [
    q('F', 'concept', 'Which part of equity holds past profits kept?', 'Retained earnings', ['Paid-in capital from share sales', 'Treasury stock', 'Deferred revenue'], 'Retained earnings are past profits not paid out as dividends.'),
    q('F', 'concept', 'What is treasury stock?', 'Shares the firm bought back', ['Government bonds the firm holds', 'Unsold inventory', 'Taxes owed to the state'], 'Treasury stock is the company’s own shares it repurchased.'),
    c('A', 'Assets are $280 million and liabilities $140 million. What is shareholders’ equity in millions?', 'diff', [280, 140], 'num1', [420, 2, 280], ok => `Subtract liabilities from assets: 280 − 140 = ${ok} million.`),
    c('A', 'Profit is $30 million and dividends $10 million. By how much do retained earnings rise, in millions?', 'diff', [30, 10], 'num1', [40, 10, 3], ok => `Subtract dividends from profit: 30 − 10 = ${ok} million.`),
    q('A', 'scenario', 'A firm buys back $20 million of its shares. What happens to equity?', 'It falls', ['It rises', 'It doubles', 'It can’t change'], 'Buybacks add to treasury stock, which lowers total equity.'),
    q('A', 'scenario', 'A company reports a loss and pays no dividend. What happens to retained earnings?', 'They fall', ['They rise', 'They stay the same', 'They turn into debt'], 'A loss is subtracted from retained earnings.'),
    q('N', 'reasoning', 'Why can a profitable firm have negative equity?', 'Large buybacks and dividends', ['It owns no assets of any kind at all', 'It has no paying customers', 'It pays no income taxes'], 'Returning more cash than equity on the books can push equity below zero.'),
    q('N', 'reasoning', 'How is shareholders’ equity like home equity?', 'Value minus what is owed', ['Rent paid minus repairs', 'Home price times number of rooms', 'Income left after taxes'], 'Both are what is left for the owner after debts.')
  ]
},
{
  title: 'Working Capital', level: 'Applied', minutes: 6,
  objectives: ['Calculate working capital.', 'Explain what it says about paying bills.', 'Know why too much can also be a problem.'],
  intro: 'Can a company pay the bills due this year with what it has on hand? Working capital gives a quick first answer, using just two lines from the balance sheet.',
  sections: [
    {h: 'Current assets minus current liabilities', blocks: [
      {p: '**Working capital** is current assets minus current liabilities. It shows the cushion a company has for its short-term bills.'},
      {calc: {title: 'Worked example: working capital (fictional)', given: ['Current assets: $120 million.', 'Current liabilities: $50 million.'], steps: ['Working capital: 120 − 50 = $70 million.'], result: 'The company has $70 million more in short-term assets than short-term bills.'}},
      {p: 'Positive working capital usually means the company can cover near-term bills. Negative working capital means short-term bills are larger than short-term assets, which can mean it needs more cash soon, perhaps by borrowing.'}
    ]},
    {h: 'Context matters', blocks: [
      {p: 'Negative working capital is not always a warning. Some businesses, such as fast-food chains, get paid by customers right away but pay suppliers weeks later. They can run safely with little or negative working capital.'},
      {p: 'Too much working capital can be a problem too. Piles of unsold inventory or slow-paying customers tie up money that could be used to grow. A good check is how working capital changes over time compared with sales. If it grows much faster than sales, ask where the money is stuck.'},
      chk('Current assets are $40M and current liabilities $55M. What is working capital?', '−$15 million', ['$15 million', '$95 million', '$55 million'], ['The liabilities are larger, so the result is negative.', 'Working capital subtracts liabilities; it does not add them.', '$55 million is just the liabilities.'], 'Working capital is 40 − 55 = −$15 million.')
    ]}
  ],
  terms: [['Working capital', 'Current assets minus current liabilities.'], ['Short-term cushion', 'Assets available to cover bills due within a year.'], ['Tied-up cash', 'Money stuck in inventory or unpaid customer bills.']],
  recap: ['Working capital = current assets − current liabilities.', 'Positive usually means bills can be covered.', 'Some healthy firms run negative; too much can mean tied-up cash.'],
  sources: [SRC.finraStatements, SRC.finStatements],
  quiz: [
    q('F', 'concept', 'What is working capital?', 'Current assets − current liabilities', ['Revenue minus all costs', 'Total assets plus total debt', 'Share price times shares'], 'It compares short-term assets with short-term bills.'),
    q('F', 'concept', 'What does positive working capital usually suggest?', 'Near-term bills can be paid', ['The firm carries no debt', 'Profits will rise next year', 'The share price will climb'], 'More current assets than current bills gives a short-term cushion.'),
    c('A', 'Current assets are $120 million and current liabilities $50 million. What is working capital in millions?', 'diff', [120, 50], 'num1', [170, 2.4, 50], ok => `Subtract current liabilities: 120 − 50 = ${ok} million.`),
    c('A', 'Current assets are $40 million and current liabilities $55 million. What is working capital in millions?', 'diff', [40, 55], 'num1', [15, 95, 55], ok => `Subtract current liabilities: 40 − 55 = ${ok} million.`),
    q('A', 'scenario', 'A burger chain has negative working capital. Is that always a danger sign?', 'No, it may be normal', ['Yes, it always is', 'Only if it pays dividends', 'Only in a recession'], 'Customers pay at once while suppliers are paid later, so it can be safe.'),
    q('A', 'scenario', 'Working capital grew fast because unsold stock piled up. What is the concern?', 'Cash is tied up', ['Debt was repaid', 'Sales doubled', 'Taxes fell'], 'Money stuck in inventory can’t be used elsewhere.'),
    q('N', 'reasoning', 'Why compare working capital with sales over time?', 'To see if cash gets tied up', ['Sales are never reported in filings', 'It removes all the costs', 'It sets the share price'], 'Working capital rising much faster than sales can signal waste.'),
    q('N', 'reasoning', 'Why can negative working capital be safe for some firms?', 'Customers pay before suppliers', ['They have no bills to pay', 'They own no assets at all', 'All of their debts are long-term loans'], 'Collecting quickly and paying later lets them fund daily needs.')
  ]
},
{
  title: 'Inventory and Receivables', level: 'Applied', minutes: 7,
  objectives: ['Explain why inventory and receivables need watching.', 'Compare their growth with sales.', 'Recognize slow-moving stock and slow payers.'],
  intro: 'Inventory and money owed by customers are assets, but they are not cash yet. If they grow much faster than sales, the company may have trouble selling goods or collecting payment.',
  sections: [
    {h: 'Not cash yet', blocks: [
      {p: '**Inventory** only becomes cash when it is sold. If products go out of style or spoil, the company may have to sell them cheaply or throw them away and record a loss.'},
      {p: '**Accounts receivable** only become cash when customers pay. Some customers pay late, and some never pay. Companies set aside an estimate for bills they do not expect to collect, called an **allowance for doubtful accounts**.'},
      {table: {head: ['Fictional ($M)', 'Last year', 'This year', 'Growth'], rows: [['Sales', '400', '420', '5%'], ['Inventory', '50', '65', '30%'], ['Accounts receivable', '40', '52', '30%']]}}
    ]},
    {h: 'Compare with sales', blocks: [
      {p: 'In a steady business, inventory and receivables grow roughly in line with sales. In the table, sales rose 5% but both rose 30%. That gap is worth asking about.'},
      {p: 'Maybe the company is stocking up for a big launch, which is fine. Or maybe products are not selling and customers are paying slowly. The notes and management’s discussion often explain. If the gap continues for several periods, treat it as a warning sign.'},
      chk('Sales rose 5% but inventory rose 30%. What is one possible concern?', 'Products aren’t selling', ['Sales are booming', 'Debt was repaid', 'Taxes fell'], ['Booming sales would rise faster than 5%.', 'Inventory has nothing to do with repaying debt.', 'Taxes are not shown by inventory.'], 'Stock piling up faster than sales can mean goods are hard to sell.')
    ]}
  ],
  terms: [['Inventory', 'Goods a company holds to sell.'], ['Allowance for doubtful accounts', 'An estimate of customer bills that will not be paid.'], ['Write-down', 'Lowering an asset’s value on the books after it loses value.']],
  recap: ['Inventory and receivables are not cash until sold or paid.', 'Compare their growth with sales growth.', 'A lasting gap is a warning sign; check the notes.'],
  sources: [SRC.finraStatements],
  quiz: [
    q('F', 'concept', 'When does inventory become cash?', 'When it is sold', ['When it is made', 'When it is counted', 'When it is insured'], 'Goods turn into cash only after a customer buys them.'),
    q('F', 'concept', 'What is the allowance for doubtful accounts?', 'Expected unpaid customer bills', ['Unpaid bills owed to suppliers', 'Extra stock held in storage', 'Taxes the firm expects to owe'], 'It is an estimate of receivables the company will not collect.'),
    c('A', 'Inventory rose from $50 million to $65 million. What is the growth rate?', 'pctChange', [50, 65], 'pct1', [15, 23.1, 130], ok => `Divide the $15 million rise by $50 million: 15 ÷ 50 = ${ok}.`),
    c('A', 'Receivables are $52 million and sales $420 million. What share of sales is still unpaid?', 'pctOf', [52, 420], 'pct1', [52, 8.1, 42], ok => `Divide receivables by sales: 52 ÷ 420 = ${ok}.`),
    q('A', 'scenario', 'A fashion brand holds last season’s clothes. What may happen to their value?', 'It may be written down', ['It will double by next season', 'It can’t change', 'It becomes cash'], 'Out-of-style goods may sell only at a discount, so value is cut.'),
    q('A', 'scenario', 'Receivables grew 30% while sales grew 5%. What might it mean?', 'Customers pay more slowly', ['Customers are paying early', 'Sales actually doubled', 'Costs fell sharply this year'], 'Unpaid bills piling up faster than sales suggests slower collection.'),
    q('N', 'reasoning', 'Why is stocking up before a launch not a warning sign?', 'There’s a clear reason', ['Inventory is always cash', 'Launches have no costs', 'Sales never matter'], 'A temporary build-up with a known cause is different from goods not selling.'),
    q('N', 'reasoning', 'Why watch receivables even when sales look strong?', 'Sales may not become cash', ['They raise the tax rate', 'They count as debt', 'They lower the share count'], 'Sales on credit only help if customers actually pay.')
  ]
},
{
  title: 'Long-Lived Assets and Book Value', level: 'Applied', minutes: 7,
  objectives: ['Explain how long-lived assets are recorded.', 'Calculate net book value after depreciation.', 'Know why book value can differ from market value.'],
  intro: 'A factory bought twenty years ago is still on the balance sheet, but probably not at what it would sell for today. Understanding how these assets are recorded stops you from misreading their value.',
  sections: [
    {h: 'Cost minus wear', blocks: [
      {p: 'Long-lived assets, such as buildings and machines, are usually recorded at what the company paid, called **historical cost**. Each year, part of that cost is spread out as **depreciation**, reflecting wear and age. Land is the exception: it is not depreciated.'},
      {p: 'The total depreciation so far is called **accumulated depreciation**. Cost minus accumulated depreciation is the **net book value**, the amount shown on the balance sheet.'},
      {calc: {title: 'Worked example: net book value (fictional)', given: ['Machine cost: $10 million.', 'Accumulated depreciation: $6 million.'], steps: ['Net book value: 10 − 6 = $4 million.'], result: 'The machine appears on the balance sheet at $4 million.'}}
    ]},
    {h: 'Book value is not market value', blocks: [
      {p: 'The balance sheet does not show what assets would sell for today. A building bought decades ago may be worth far more than its book value, especially if property prices rose. A machine may be worth less if newer technology replaced it.'},
      {p: 'So treat book values as a record of cost, not a price tag. When the difference matters, such as with land or old buildings, the notes and management’s discussion may give more detail.'},
      chk('A warehouse bought for $5M in 1995 is shown at $2M. What can you say about its market value?', 'It may differ a lot', ['It is exactly $2M', 'It is exactly $5M', 'It must be zero'], ['Book value is cost minus depreciation, not price.', 'Cost was the price in 1995, not today.', 'Buildings rarely become worthless.'], 'Book value records old cost minus depreciation; today’s price could be higher or lower.')
    ]}
  ],
  terms: [['Historical cost', 'The price originally paid for an asset.'], ['Accumulated depreciation', 'All depreciation recorded on an asset so far.'], ['Net book value', 'Cost minus accumulated depreciation.']],
  recap: ['Long-lived assets are recorded at cost.', 'Net book value = cost − accumulated depreciation.', 'Book value is not the market price.'],
  sources: [SRC.finStatements, SRC.read10k],
  quiz: [
    q('F', 'concept', 'Which long-lived asset is not depreciated?', 'Land', ['Trucks', 'Computers', 'Machines'], 'Land does not wear out, so it is not depreciated.'),
    q('F', 'concept', 'What is net book value?', 'Cost − accumulated depreciation', ['Share price times shares', 'Revenue minus total costs', 'Total assets plus all debt'], 'It is what remains of an asset’s cost after depreciation so far.'),
    c('A', 'A $10 million machine has $6 million of accumulated depreciation. What is its book value in millions?', 'diff', [10, 6], 'num1', [16, 6, 1.7], ok => `Subtract depreciation from cost: 10 − 6 = ${ok} million.`),
    c('A', 'Equipment costs $8 million and loses $1 million a year. What is its book value after 3 years, in millions?', 'diff', [8, 3], 'num1', [3, 11, 7], ok => `Three years cost $3 million in depreciation: 8 − 3 = ${ok} million.`),
    q('A', 'scenario', 'A hotel bought in 1980 shows a low book value. Could it sell for much more?', 'Yes, quite possibly', ['No, never', 'Only if it is new', 'Only if land is depreciated'], 'Book value reflects old cost; property may now be worth far more.'),
    q('A', 'scenario', 'A factory’s machines are outdated. How might their market value compare with book value?', 'It may be lower', ['It must be higher', 'It is always equal', 'It is always zero'], 'Outdated machines can sell for less than their remaining book value.'),
    q('N', 'reasoning', 'Why don’t balance sheets show long-lived assets at market value?', 'Cost is reliable and checkable', ['Market value is not allowed by any law', 'These assets have no value', 'Their prices never change'], 'Historical cost is a fact that can be verified; market value is an estimate.'),
    q('N', 'reasoning', 'Why can an old company’s book value understate its worth?', 'Old assets may have gained value', ['Old firms report no assets', 'Depreciation adds to value', 'Its equity is always zero'], 'Land and buildings bought long ago may be worth much more than cost.')
  ]
},
{
  title: 'Intangible Assets and Goodwill', level: 'Applied', minutes: 7,
  objectives: ['Name common intangible assets.', 'Explain where goodwill comes from.', 'Know why intangibles are hard to value.'],
  intro: 'Some of a company’s most valuable assets cannot be touched: brands, patents, software and customer lists. Some appear on the balance sheet and many do not, which matters when you judge what a company is worth.',
  sections: [
    {h: 'Assets you can’t touch', blocks: [
      {p: 'An **intangible asset** has no physical form but still brings in money. Examples are **patents** (legal rights to an invention), trademarks and brand names, licenses and software.'},
      {p: 'Here is the catch: a brand a company builds itself usually is not recorded as an asset at all. Its advertising is counted as an expense. Intangibles mostly appear on the balance sheet when a company buys them, for example by buying another company.'}
    ]},
    {h: 'Goodwill', blocks: [
      {p: 'When one company buys another for more than the value of its separate assets minus its debts, the extra amount is recorded as **goodwill**. It stands for things like the bought company’s reputation, staff and customer relationships.'},
      {calc: {title: 'Worked example: goodwill (fictional)', given: ['Purchase price: $500 million.', 'Value of the bought company’s assets minus its debts: $380 million.'], steps: ['Goodwill: 500 − 380 = $120 million.'], result: 'The buyer records $120 million of goodwill.'}},
      {p: 'Goodwill is checked regularly. If the bought business does worse than hoped, the company writes goodwill down, which shows up as an impairment loss. A large write-down often means the company paid too much.'},
      chk('A firm pays $300M for a company whose assets minus debts are worth $240M. What is goodwill?', '$60 million', ['$540 million', '$240 million', '$300 million'], ['Goodwill is the difference, not the sum.', '$240 million is the value of the separate assets.', '$300 million is the full price paid.'], 'Goodwill is the price paid above the net assets: 300 − 240 = $60 million.')
    ]}
  ],
  terms: [['Intangible asset', 'A valuable asset with no physical form, such as a patent.'], ['Goodwill', 'The price paid for a company above its net assets.'], ['Patent', 'A legal right to an invention for a set period.']],
  recap: ['Patents, brands and software are intangibles.', 'Self-built brands are usually not on the balance sheet.', 'Goodwill = price paid − net assets bought; write-downs signal overpaying.'],
  sources: [SRC.read10k, SRC.finStatements],
  quiz: [
    q('F', 'concept', 'Which is an intangible asset?', 'A patent', ['A warehouse', 'A delivery van', 'Cash'], 'A patent is a legal right with no physical form.'),
    q('F', 'concept', 'When is goodwill recorded?', 'When buying another company', ['When opening a new store or office', 'When paying yearly taxes', 'When paying a dividend'], 'Goodwill arises when the price paid exceeds the net assets bought.'),
    c('A', 'A firm pays $500 million for a company with net assets of $380 million. What is goodwill in millions?', 'diff', [500, 380], 'num1', [880, 380, 1.3], ok => `Subtract net assets from the price: 500 − 380 = ${ok} million.`),
    c('A', 'Goodwill is $120 million and total assets $600 million. What share of assets is goodwill?', 'pctOf', [120, 600], 'pct1', [12, 50, 5], ok => `Divide goodwill by total assets: 120 ÷ 600 = ${ok}.`),
    q('A', 'scenario', 'A famous soda brand was built over 100 years. Is it on the balance sheet?', 'Usually not', ['Yes, at market value', 'Yes, at double cost', 'Only as debt'], 'Brands a company builds itself are generally not recorded as assets.'),
    q('A', 'scenario', 'A firm writes off half its goodwill. What does that suggest?', 'It overpaid for a purchase', ['Its sales doubled this year', 'It repaid all of its debt', 'Its brand just got stronger'], 'A goodwill write-down means the bought business is worth less than paid.'),
    q('N', 'reasoning', 'Why can a large goodwill balance be risky?', 'It may be written down', ['It earns interest each year', 'It is counted as cash on hand', 'It lowers taxes'], 'If the bought business disappoints, goodwill is cut and profit falls.'),
    q('N', 'reasoning', 'Why can a software firm’s balance sheet understate its value?', 'Self-built assets aren’t recorded', ['It owns too many trucks', 'Its cash is kept off the books', 'Its debts are not listed'], 'Code and brands built in-house mostly appear as past expenses, not assets.')
  ]
},
{
  title: 'Debt and Leverage', level: 'Analytical', minutes: 7,
  objectives: ['Calculate the debt-to-equity ratio.', 'Explain how debt raises both risk and return.', 'Compare debt levels within an industry.'],
  intro: 'Borrowing lets a company grow faster than it could with owners’ money alone. It also adds risk, because loans must be repaid in good years and bad. The balance sheet shows how much a company relies on debt.',
  sections: [
    {h: 'Measuring debt', blocks: [
      {p: '**Leverage** means using borrowed money. A common measure is the **debt-to-equity ratio**: total debt divided by shareholders’ equity. A ratio of 1 means the company has borrowed as much as owners have put in and kept.'},
      {calc: {title: 'Worked example: debt-to-equity (fictional)', given: ['Total debt: $90 million.', 'Shareholders’ equity: $140 million.'], steps: ['Debt-to-equity: 90 ÷ 140 ≈ 0.64.'], result: 'The company has about 64 cents of debt for each dollar of equity.'}},
      {p: 'Some analysts subtract cash from debt first, called **net debt**, because cash could repay part of the loans. A company with more cash than debt has negative net debt, often described as a net cash position.'}
    ]},
    {h: 'Double-edged', blocks: [
      {p: 'Debt magnifies results. When business is good, borrowed money can earn more than its interest cost, so owners get bigger returns. When business is bad, interest still has to be paid, and losses grow faster.'},
      {p: 'What counts as “a lot” depends on the industry. Utilities with steady income often carry high debt safely. A young tech company with uneven sales may struggle with even modest debt. Compare a company with similar businesses, and watch how its ratio changes over time. A ratio that climbs year after year deserves a closer look.'},
      chk('Debt is $200M and equity $100M. What is debt-to-equity?', '2.0', ['0.5', '300', '100'], ['0.5 divides equity by debt, the wrong way round.', '300 adds the two numbers.', '100 subtracts equity from debt.'], 'Divide total debt by shareholders’ equity: 200 ÷ 100 = 2.0.')
    ]}
  ],
  terms: [['Leverage', 'Using borrowed money to fund a business.'], ['Debt-to-equity ratio', 'Total debt divided by shareholders’ equity.'], ['Net debt', 'Debt minus cash.']],
  recap: ['Debt-to-equity = debt ÷ equity.', 'Debt boosts returns in good times and losses in bad times.', 'Compare within an industry and over time.'],
  sources: [SRC.finraStatements],
  quiz: [
    q('F', 'concept', 'What is leverage?', 'Using borrowed money', ['Selling inventory at a discount', 'Paying dividends', 'Cutting prices'], 'Leverage means funding a business partly with debt.'),
    q('F', 'concept', 'What is net debt?', 'Debt minus cash', ['Debt plus equity', 'Cash minus sales', 'Assets minus cash'], 'Net debt subtracts cash that could repay part of the loans.'),
    c('A', 'Debt is $90 million and equity $140 million. What is the debt-to-equity ratio?', 'ratio', [90, 140], 'num1', [1.6, 230, 50], ok => `Divide total debt by shareholders’ equity: 90 ÷ 140 ≈ ${ok}.`),
    c('A', 'Debt is $150 million and cash $40 million. What is net debt in millions?', 'diff', [150, 40], 'num1', [190, 3.8, 40], ok => `Subtract cash from debt: 150 − 40 = ${ok} million.`),
    q('A', 'scenario', 'Sales drop sharply at a firm with heavy debt. What happens to its risk?', 'It rises', ['It falls', 'It vanishes', 'It stays fixed'], 'Interest must still be paid even when income falls.'),
    q('A', 'scenario', 'A utility has debt-to-equity of 1.5. Is that unusual for utilities?', 'Not necessarily', ['Yes, always fatal', 'It means no debt', 'It means no equity'], 'Steady income lets many utilities carry high debt safely.'),
    q('N', 'reasoning', 'How can debt raise owners’ returns?', 'It earns more than it costs', ['It removes the tax bill for good', 'It adds free cash to sales', 'It lowers the share count'], 'If borrowed money earns more than its interest, owners keep the extra.'),
    q('N', 'reasoning', 'Why compare debt levels within one industry?', 'Normal debt differs by industry', ['All industries carry the same debt', 'Debt isn’t always reported', 'Equity is the same everywhere'], 'Stable industries can safely carry more debt than volatile ones.')
  ]
},
{
  title: 'Book Value per Share', level: 'Analytical', minutes: 7,
  objectives: ['Calculate book value per share.', 'Compare it with the share price.', 'Know when book value is useful and when it is not.'],
  intro: 'Book value per share tells you how much equity sits behind each share. Comparing it with the share price shows how much investors pay above, or below, what the balance sheet records.',
  sections: [
    {h: 'Equity per share', blocks: [
      {p: '**Book value per share** is shareholders’ equity divided by the number of shares. If equity is $140 million and there are 20 million shares, book value per share is $7.'},
      {p: 'The **price-to-book ratio** compares the share price with book value per share. A share trading at $21 with a book value of $7 has a price-to-book of 3. Investors are paying three times the recorded equity.'},
      {table: {head: ['Fictional', 'Equity ($M)', 'Shares (M)', 'Book value/share', 'Price', 'Price-to-book'], rows: [['Firm A', '140', '20', '$7.00', '$21.00', '3.0'], ['Firm B', '300', '50', '$6.00', '$4.80', '0.8']]}}
    ]},
    {h: 'When it helps and when it doesn’t', blocks: [
      {p: 'Book value is most useful for businesses whose assets are mostly financial or physical, such as banks and insurers, where book values are closer to real values.'},
      {p: 'It is less useful, on its own, for companies whose main value is brands, software or ideas, because those are often not recorded. A price far above book value is normal for such companies. A price below book value can mean a bargain, or that investors expect losses that will shrink equity.'},
      chk('Equity is $300M and there are 50M shares. What is book value per share?', '$6.00', ['$0.17', '$350.00', '$15.00'], ['$0.17 divides shares by equity.', '$350 adds the two numbers.', '$15 is not equity divided by shares.'], 'Divide equity by shares: 300 ÷ 50 = $6.00.')
    ]}
  ],
  terms: [['Book value per share', 'Shareholders’ equity divided by shares.'], ['Price-to-book ratio', 'Share price divided by book value per share.'], ['Financial asset', 'An asset such as cash, loans or bonds.']],
  recap: ['Book value per share = equity ÷ shares.', 'Price-to-book compares price with recorded equity.', 'Most useful for banks and insurers; less so for idea-based firms.'],
  sources: [SRC.finStatements],
  quiz: [
    q('F', 'concept', 'What is book value per share?', 'Equity ÷ shares', ['Price ÷ earnings', 'Debt ÷ assets', 'Sales ÷ shares'], 'It is the recorded equity behind each share.'),
    q('F', 'concept', 'What does a price-to-book of 3 mean?', 'Price is 3× book value', ['Price is 3% of sales', 'Price is 3× net income', 'Price is $3 a share'], 'The share price is three times book value per share.'),
    c('A', 'Equity is $140 million and there are 20 million shares. What is book value per share?', 'eps', [140, 20], 'usd2', [0.14, 160, 2800], ok => `Divide equity by shares: 140 ÷ 20 = ${ok}.`),
    c('A', 'A share trades at $21 and book value per share is $7. What is price-to-book?', 'ratio', [21, 7], 'num1', [0.3, 14, 28], ok => `Divide the price by book value: 21 ÷ 7 = ${ok}.`),
    q('A', 'scenario', 'A bank trades below its book value. What might investors expect?', 'Losses may shrink equity', ['Huge growth in sales and deposits', 'No risk at all', 'A share split'], 'A low price-to-book can reflect fears about future losses.'),
    q('A', 'scenario', 'A software firm trades at 12× book. Is that unusual?', 'Not for idea-based firms', ['Yes, it is not allowed', 'It means it has no assets', 'It means equity is zero'], 'Much of its value, like code and brand, is not recorded on the books.'),
    q('N', 'reasoning', 'Why is book value more useful for banks?', 'Their assets are mostly financial', ['Banks have no debt at all', 'Banks own no other assets', 'Banks never report losses'], 'Loans and securities are recorded closer to real value than brands are.'),
    q('N', 'reasoning', 'Is a price below book value always a bargain?', 'No, it may reflect real risks', ['Yes, it is always a cheap stock to buy', 'Only for tech companies', 'Only in a strong economy'], 'Investors may expect losses or write-downs that cut equity.')
  ]
},
{
  title: 'Reading a Full Balance Sheet', level: 'Analytical', minutes: 8,
  objectives: ['Read a balance sheet from top to bottom.', 'Pull out the key figures and ratios.', 'Write a short, balanced summary.'],
  intro: 'Time to bring the unit together. You will read one fictional company’s balance sheet in a fixed order and turn it into a few clear sentences about its strength.',
  sections: [
    {h: 'A step-by-step read', blocks: [
      {p: 'Use the same order each time. First, check that **assets equal liabilities plus equity**. Second, look at **cash and working capital**: can it pay this year’s bills? Third, check **debt** against equity. Fourth, look for **large goodwill or intangibles** that could be written down. Last, compare with **last year** to see what changed.'},
      {table: {head: ['Harbor Tools (fictional, $M)', 'Last year', 'This year'], rows: [['Cash', '30', '15'], ['Other current assets', '90', '115'], ['Long-term assets', '180', '200'], ['Total assets', '300', '330'], ['Current liabilities', '60', '80'], ['Long-term debt', '80', '100'], ['Shareholders’ equity', '160', '150']]}}
    ]},
    {h: 'Turning numbers into a summary', blocks: [
      {p: 'Harbor’s assets grew to $330 million, and the balance sheet balances: 80 + 100 + 150 = 330. Working capital slipped from $60 million to $50 million. Cash halved while other current assets grew, so check whether inventory or unpaid bills are piling up.'},
      {p: 'Debt rose from $80 million to $100 million while equity fell, so debt-to-equity rose from 0.50 to about 0.67. A balanced summary: Harbor is still solid, but it is borrowing more, holding less cash, and its equity slipped. Worth watching, not alarming. That kind of short summary is the goal.'},
      chk('Harbor’s debt-to-equity went from 0.50 to about 0.67. What does that mean?', 'It relies more on debt', ['It repaid its debt', 'It has more cash', 'Its equity doubled'], ['Debt actually rose from 80 to 100.', 'Cash fell from 30 to 15.', 'Equity fell from 160 to 150.'], 'A higher ratio means more debt for each dollar of equity.')
    ]}
  ],
  terms: [['Balance check', 'Confirming assets equal liabilities plus equity.'], ['Cash cushion', 'Cash available to meet sudden needs.'], ['Year-over-year change', 'How a figure moved since last year.']],
  recap: ['Check the balance, then cash, debt, goodwill and changes.', 'Compare this year with last year.', 'Sum up strength in a few balanced sentences.'],
  sources: [SRC.read10k, SRC.finStatements, SRC.finraStatements],
  quiz: [
    q('F', 'concept', 'What is the first check on any balance sheet?', 'Assets = liabilities + equity', ['Revenue = total costs', 'Cash = total debt', 'Shares = share price'], 'The two sides must always balance; if not, something is misread.'),
    q('F', 'concept', 'Why compare this year with last year?', 'To see what changed', ['To find the logo and brand colors', 'To count employees', 'To set the price'], 'Changes in cash, debt and equity tell the story.'),
    c('A', 'Current assets are $130 million and current liabilities $80 million. What is working capital in millions?', 'diff', [130, 80], 'num1', [210, 1.6, 80], ok => `Subtract current liabilities: 130 − 80 = ${ok} million.`),
    c('A', 'Debt is $100 million and equity $150 million. What is debt-to-equity?', 'ratio', [100, 150], 'num1', [1.5, 250, 50], ok => `Divide total debt by shareholders’ equity: 100 ÷ 150 ≈ ${ok}.`),
    q('A', 'scenario', 'Cash halved while other current assets grew. What should Dev check?', 'Inventory and receivables', ['The logo and the colors', 'The CEO’s age and hobbies', 'Nothing, it is normal'], 'Cash may be getting tied up in stock or unpaid bills.'),
    q('A', 'scenario', 'Debt rose and equity fell this year. What is a fair summary?', 'More reliance on debt', ['Debt was repaid during the year', 'No change at all', 'Equity doubled'], 'Higher debt and lower equity raise leverage.'),
    q('N', 'reasoning', 'Why write a balanced summary instead of one ratio?', 'One ratio misses the story', ['Ratios are illegal', 'Balance sheets never change', 'Summaries replace audits'], 'Cash, debt, goodwill and changes together show real strength.'),
    q('N', 'reasoning', 'A firm’s goodwill is half its equity. Why does that matter?', 'A write-down would cut equity', ['Goodwill is spent like cash', 'Goodwill earns interest', 'It cuts the firm’s debt'], 'If goodwill is written down, equity falls sharply.')
  ]
}
];

const exam = [
  x(1, 'F', 'concept', 'Which current asset is money customers still owe?', 'Accounts receivable', ['Accounts payable', 'Retained earnings', 'Goodwill'], 'Receivables are amounts owed by customers for past sales.'),
  x(1, 'N', 'reasoning', 'Why does a railway have mostly long-term assets?', 'Tracks and trains last years', ['It sells no services', 'It holds no cash at all', 'It owns mostly inventory'], 'Its business runs on long-lived physical equipment.'),
  x(2, 'F', 'concept', 'Which of these is due within a year?', 'Wages owed to staff', ['A 20-year bond', 'A factory', 'Patents'], 'Wages owed are due soon, so they are current.'),
  x(2, 'A', 'scenario', 'A magazine collects yearly subscriptions upfront. What liability is created?', 'Deferred revenue', ['Long-term debt', 'Treasury stock', 'Goodwill'], 'Issues not yet delivered are owed to subscribers.'),
  xc(3, 'A', 'Assets are $500 million and liabilities $320 million. What is equity in millions?', 'diff', [500, 320], 'num1', [820, 1.6, 320], ok => `Subtract liabilities from assets: 500 − 320 = ${ok} million.`),
  x(3, 'N', 'reasoning', 'Why do dividends lower retained earnings?', 'Profit is paid out', ['They add new shares', 'They raise debt', 'They count as sales'], 'Profit paid to owners is no longer kept in the business.'),
  xc(4, 'A', 'Current assets are $75 million and current liabilities $60 million. What is working capital in millions?', 'diff', [75, 60], 'num1', [135, 1.3, 60], ok => `Subtract current liabilities: 75 − 60 = ${ok} million.`),
  x(4, 'F', 'concept', 'What does working capital measure?', 'A short-term cushion', ['Long-term growth', 'Share price', 'Tax paid'], 'It compares assets and bills due within a year.'),
  x(5, 'A', 'scenario', 'Unsold toys pile up after the holidays. What risk grows?', 'A write-down', ['A tax refund', 'More goodwill', 'Lower debt'], 'Unsold goods may lose value and be written down.'),
  xc(5, 'A', 'Receivables rose from $40 million to $52 million. What is the growth?', 'pctChange', [40, 52], 'pct1', [12, 23.1, 130], ok => `Divide the $12 million rise by $40 million: 12 ÷ 40 = ${ok}.`),
  x(6, 'F', 'concept', 'How are long-lived assets usually recorded?', 'At historical cost', ['At today’s price', 'At zero', 'At double cost'], 'They start at the price paid, less depreciation over time.'),
  xc(6, 'A', 'A building cost $20 million with $12 million of accumulated depreciation. What is its book value in millions?', 'diff', [20, 12], 'num1', [32, 12, 1.7], ok => `Subtract depreciation from cost: 20 − 12 = ${ok} million.`),
  x(7, 'N', 'reasoning', 'Why might a goodwill write-down worry investors?', 'The purchase was overpriced', ['It means sales rose', 'It means debt was paid', 'It means cash grew'], 'Writing down goodwill admits the bought business is worth less.'),
  xc(7, 'A', 'A firm pays $250 million for net assets worth $190 million. What is goodwill in millions?', 'diff', [250, 190], 'num1', [440, 190, 1.3], ok => `Subtract net assets from the price: 250 − 190 = ${ok} million.`),
  xc(8, 'A', 'Debt is $60 million and equity $120 million. What is debt-to-equity?', 'ratio', [60, 120], 'num1', [2, 180, 60], ok => `Divide total debt by shareholders’ equity: 60 ÷ 120 = ${ok}.`),
  x(8, 'N', 'reasoning', 'Why can debt make losses worse in a downturn?', 'Interest is still due', ['Debt disappears', 'Sales rise', 'Taxes vanish'], 'Fixed interest payments don’t shrink when income falls.'),
  xc(9, 'A', 'Equity is $90 million and there are 15 million shares. What is book value per share?', 'eps', [90, 15], 'usd2', [0.17, 105, 1350], ok => `Divide equity by shares: 90 ÷ 15 = ${ok}.`),
  x(9, 'N', 'reasoning', 'Why is a high price-to-book normal for some firms?', 'Their value isn’t on the books', ['They have no shares at all', 'They own only land and sites', 'They have no paying customers'], 'Brands, software and ideas are often not recorded as assets.'),
  x(10, 'F', 'concept', 'What must always be true on a balance sheet?', 'Assets = liabilities + equity', ['Cash = total revenue', 'Debt = total equity', 'Assets = yearly sales'], 'Everything owned is funded by debts or by owners.'),
  x(10, 'N', 'reasoning', 'Cash fell, debt rose and equity slipped. What is the best summary?', 'Weaker, worth watching', ['Clearly bankrupt', 'Much stronger', 'Nothing changed'], 'Each change is a mild warning; together they call for attention, not panic.')
];

module.exports = {unit: 25, tier: 'compact', status: 'complete', title: 'Balance Sheets', lessons, exam, sources: SRC};
