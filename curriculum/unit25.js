/* Unit 25: Income Statements (compact tier, plain-language standard).
   Facts checked 2026-12-10 against sources already verified for Units 23-24:
   - The income statement reports revenue, expenses and profit over a period; public companies file them in the 10-K
     (audited, yearly) and 10-Q (quarterly); notes explain the figures (SEC Beginners' Guide to Financial Statements;
     Investor.gov How to Read a 10-K).
   - EPS is net income divided by the weighted average number of shares; diluted EPS also counts potential shares
     (SEC Beginners' Guide to Financial Statements).
   - Investors compare figures across periods and against revenue to judge performance (FINRA, Using Financial
     Statements to Evaluate Investment Opportunities).
   General accounting presentation (single- and multi-step layouts, non-operating items, one-time items, discontinued
   operations shown separately, effective tax rate) is described in plain terms without citing specific standards.
   All company figures are fictional. */
const {pick} = require('./sources');
const {q, x, c, xc, chk} = require('./compact');
const SRC = pick('finStatements', 'read10k', 'finraStatements');

const lessons = [
{
  title: 'Single-Step and Multi-Step Layouts', level: 'Foundational', minutes: 6,
  objectives: ['Tell a single-step layout from a multi-step one.', 'Find gross profit and operating income on the page.', 'Explain why the layout matters to a reader.'],
  intro: 'Two companies can earn the same profit and still lay out their income statements differently. Once you know the two common layouts, any income statement becomes much quicker to read.',
  sections: [
    {h: 'One subtraction or several', blocks: [
      {p: 'A **single-step** income statement is the simple version. It adds up all the money coming in, adds up all the costs, and subtracts once. You get profit, but not much detail about where it came from.'},
      {p: 'A **multi-step** income statement subtracts in stages. First it takes the cost of making the products away from sales to show **gross profit**. Then it takes away running costs, such as salaries and rent, to show **operating income**: the profit from the main business. Last come interest, taxes and anything unusual. Many large companies use a layout like this.'},
      {table: {head: ['Multi-step line (fictional, $ millions)', 'Amount'], rows: [['Revenue', '200'], ['Cost of goods sold', '−120'], ['Gross profit', '80'], ['Operating expenses', '−50'], ['Operating income', '30'], ['Interest and taxes', '−12'], ['Net income', '18']]}}
    ]},
    {h: 'Why the stages help', blocks: [
      {p: 'Each stage answers a different question. Gross profit asks: do we make money on what we sell? Operating income asks: does the whole business, with its offices and staff, make money? Net income asks: what is left for owners after everything?'},
      {p: 'A single-step layout hides those answers inside one number. With stages, you can see whether a problem comes from pricing, from overhead, or from debt.'},
      chk('Which line shows profit from the main business?', 'Operating income', ['Revenue', 'Interest expense', 'Cost of goods sold'], ['Revenue is money in, before any costs.', 'Interest is a cost of borrowing, not a profit line.', 'Cost of goods sold is a cost, not a profit.'], 'Operating income is what the core business earns before interest and taxes.')
    ]}
  ],
  terms: [['Single-step layout', 'All revenue minus all expenses in one subtraction.'], ['Multi-step layout', 'Subtracts costs in stages to show gross and operating profit.'], ['Operating income', 'Profit from the main business, before interest and taxes.']],
  recap: ['Single-step: one subtraction, little detail.', 'Multi-step: gross profit, then operating income, then net income.', 'The stages show where profit is made or lost.'],
  sources: [SRC.finStatements],
  quiz: [
    q('F', 'concept', 'How many subtractions does a single-step layout use?', 'One', ['Three', 'Five', 'None'], 'It adds all revenue, adds all expenses, and subtracts once to reach profit.'),
    q('F', 'concept', 'In a multi-step layout, which profit line comes first?', 'Gross profit', ['Net income', 'Operating income', 'Earnings per share'], 'Gross profit is revenue minus the cost of goods sold, the first stage.'),
    c('A', 'Revenue is $200 million and cost of goods sold is $120 million. What is gross profit in millions?', 'diff', [200, 120], 'num1', [320, 120, 1.7], ok => `Subtract the cost of goods from revenue: 200 − 120 = ${ok} million.`),
    c('A', 'Gross profit is $80 million and operating expenses $50 million. What is operating income in millions?', 'diff', [80, 50], 'num1', [130, 50, 1.6], ok => `Subtract operating expenses from gross profit: 80 − 50 = ${ok} million.`),
    q('A', 'scenario', 'Mia wants to know if a store profits on what it sells. Which line should she check?', 'Gross profit', ['Interest expense', 'Share count', 'Tax rate'], 'Gross profit shows whether sales cover the cost of the goods sold.'),
    q('A', 'scenario', 'A café shows only “total costs” and “profit.” Which layout is that?', 'Single-step', ['Multi-step', 'Common-size', 'Cash flow'], 'One total for costs and one subtraction is the single-step layout.'),
    q('N', 'reasoning', 'Why do analysts prefer a multi-step layout?', 'It shows where profit is lost', ['It always shows a higher profit', 'It leaves out the cost of sales', 'It combines all costs in one line'], 'Separate stages reveal whether pricing, overhead or debt is the problem.'),
    q('N', 'reasoning', 'Gross profit rose but operating income fell. What most likely grew?', 'Operating expenses', ['Revenue only', 'Cost of goods sold', 'Share count'], 'If more gross profit reaches less operating income, running costs grew faster.')
  ]
},
{
  title: 'Revenue by Segment and Region', level: 'Foundational', minutes: 6,
  objectives: ['Explain what a business segment is.', 'Find which part of a company drives growth.', 'Spot risk from relying on one region.'],
  intro: 'A company’s total sales can look healthy while one part of the business is shrinking. Breaking revenue into pieces shows you which products and places really pay the bills.',
  sections: [
    {h: 'Pieces of the total', blocks: [
      {p: 'Big companies often run several businesses at once. A **segment** is one of those businesses, such as a phone maker’s phones, its apps, and its repair service. Public companies report sales and profit for their main segments in the notes to their financial statements.'},
      {p: 'Many also split sales by **region**, such as the United States, Europe and Asia. Both views answer the same question: where does the money actually come from? Many companies also report profit for each segment, which shows which parts earn the most.'},
      {table: {head: ['Segment (fictional)', 'Last year ($M)', 'This year ($M)'], rows: [['Devices', '300', '290'], ['Software', '100', '140'], ['Services', '50', '60'], ['Total', '450', '490']]}}
    ]},
    {h: 'What the split tells you', blocks: [
      {p: 'In the table, total revenue grew by $40 million. But devices, the biggest segment, actually shrank. All the growth came from software and services. That is a very different story from “sales are up.”'},
      {p: 'Region splits show a different risk. If most sales come from one country, a slowdown or new rule there hits the whole company. Spreading sales across places can make results steadier, though it brings currency swings.'},
      chk('In the table, which segment shrank?', 'Devices', ['Software', 'Services', 'None of them'], ['Software grew from 100 to 140.', 'Services grew from 50 to 60.', 'Devices fell from 300 to 290.'], 'Devices fell by $10 million while total revenue still rose.')
    ]}
  ],
  terms: [['Segment', 'One business line a company reports on separately.'], ['Region', 'A geographic area a company sells in, such as Europe.'], ['Concentration', 'Relying heavily on one segment, customer or place.']],
  recap: ['Segments split revenue by business line.', 'Regions split revenue by place.', 'The split shows what really drives growth.'],
  sources: [SRC.read10k],
  quiz: [
    q('F', 'concept', 'What is a business segment?', 'One business line', ['A share class', 'A tax form', 'A stock exchange'], 'A segment is a part of the company that is reported on separately.'),
    q('F', 'concept', 'Where are segment results usually reported?', 'In the notes', ['On the stock ticker', 'In the dividend notice', 'In a press photo'], 'Companies report segment sales and profit in the notes to their statements.'),
    c('A', 'Software sales rose from $100 million to $140 million. What is the growth rate?', 'pctChange', [100, 140], 'pct1', [14, 140, 28.6], ok => `Divide the $40 million rise by $100 million: 40 ÷ 100 = ${ok}.`),
    c('A', 'Software is $140 million of $490 million in sales. What share of sales is that?', 'pctOf', [140, 490], 'pct1', [35, 71.4, 14], ok => `Divide the segment by the total: 140 ÷ 490 = ${ok}.`),
    q('A', 'scenario', 'Total sales rose, but the largest segment shrank. What should Leo check?', 'Which segments grew', ['Only the total', 'The company logo', 'The share price'], 'The total can hide a shrinking core business; the split shows what grew.'),
    q('A', 'scenario', 'Most of a firm’s sales come from one country. What risk does that add?', 'A local slowdown hits hard', ['No risk at all', 'Lower tax for sure', 'Faster growth for sure'], 'Relying on one place means trouble there affects the whole company.'),
    q('N', 'reasoning', 'Why can segment data change your view of growth?', 'Totals can hide weak parts', ['Segments are never audited', 'Totals are always wrong', 'Segments ignore costs'], 'Strong growth in one area can cover decline in another.'),
    q('N', 'reasoning', 'Why can selling in many countries add risk too?', 'Currency swings', ['Higher share counts', 'Fewer customers', 'No reporting rules'], 'Foreign sales are converted to dollars, so exchange-rate moves change results.')
  ]
},
{
  title: 'Operating and Non-Operating Items', level: 'Foundational', minutes: 6,
  objectives: ['Separate operating items from non-operating ones.', 'Give examples of non-operating income and costs.', 'Explain why the split matters.'],
  intro: 'Not every dollar of profit comes from the company’s real business. Some comes from investments, interest or currency moves. Knowing the difference helps you judge how good the business itself is.',
  sections: [
    {h: 'Inside and outside the main business', blocks: [
      {p: '**Operating items** come from what the company exists to do. For a bakery, that means selling bread and paying bakers, flour and rent.'},
      {p: '**Non-operating items** come from other activities. Common examples are interest earned on cash, interest paid on loans, gains or losses from selling investments, and gains or losses when foreign money changes value. On a multi-step statement they appear below operating income, just before taxes.'},
      {table: {head: ['Item', 'Operating or not?'], rows: [['Sales of bread', 'Operating'], ['Bakers’ wages', 'Operating'], ['Interest paid on a loan', 'Non-operating'], ['Gain from selling shares it owned', 'Non-operating'], ['Currency loss on euros held', 'Non-operating']]}}
    ]},
    {h: 'Why investors separate them', blocks: [
      {p: 'Operating income tells you whether the business works. Non-operating items can swing a lot from year to year and often say little about the core business.'},
      {p: 'Imagine a company whose net income jumps because it sold some shares it owned. The bakery did not sell more bread. If you only looked at net income, you might think the business improved when it did not.'},
      chk('Which item is non-operating for a bakery?', 'Interest paid on a loan', ['Bread sales', 'Flour costs', 'Bakers’ wages'], ['Bread sales are the core business.', 'Flour is a cost of making bread.', 'Wages are a cost of running the bakery.'], 'Interest comes from how the bakery is financed, not from making bread.')
    ]}
  ],
  terms: [['Operating item', 'Income or cost from the company’s main business.'], ['Non-operating item', 'Income or cost from other activities, such as interest.'], ['Investment gain', 'Profit from selling an investment for more than it cost.']],
  recap: ['Operating items come from the main business.', 'Interest, investment gains and currency moves are non-operating.', 'Judge the business mostly on operating income.'],
  sources: [SRC.finStatements],
  quiz: [
    q('F', 'concept', 'Where do non-operating items appear on a multi-step statement?', 'Below operating income', ['Above revenue', 'In the share count', 'In the cover page'], 'They come after operating income and before income taxes.'),
    q('F', 'concept', 'Which is a non-operating item?', 'Interest earned on cash', ['Sales to everyday customers', 'Rent paid for the shops', 'Wages paid to store staff'], 'Interest earned comes from holding cash, not from the main business.'),
    c('A', 'Operating income is $30 million and interest expense $6 million. What is pre-tax income in millions?', 'diff', [30, 6], 'num1', [36, 6, 5], ok => `Subtract interest from operating income: 30 − 6 = ${ok} million.`),
    c('A', 'Pre-tax income is $40 million; $10 million came from selling investments. What share is that?', 'pctOf', [10, 40], 'pct1', [40, 10, 400], ok => `Divide the gain by pre-tax income: 10 ÷ 40 = ${ok}.`),
    q('A', 'scenario', 'Net income doubled after a firm sold a building it owned. Did the business improve?', 'Not necessarily', ['Yes, certainly', 'Only if sales fell', 'Only if taxes rose'], 'A one-off sale boosts profit without the core business doing better.'),
    q('A', 'scenario', 'A toy maker loses money when the euro falls. What kind of item is that?', 'Non-operating', ['Operating', 'Revenue', 'Cost of goods sold'], 'Currency losses come from exchange rates, not from making toys.'),
    q('N', 'reasoning', 'Why focus on operating income when judging a business?', 'It reflects the core activity', ['It is always the largest figure', 'It includes one-off gains in full', 'It is the only audited number'], 'Operating income leaves out financing and investment swings.'),
    q('N', 'reasoning', 'A firm with high debt has strong operating income but low net income. Why?', 'Interest costs are high', ['Sales are zero', 'Taxes are negative', 'Shares were split'], 'Interest on debt is paid out of operating income before net income.')
  ]
},
{
  title: 'One-Time Items', level: 'Applied', minutes: 7,
  objectives: ['Recognize common one-time items.', 'Adjust profit to see the underlying trend.', 'Notice when “one-time” costs keep coming back.'],
  intro: 'Sometimes profit jumps or falls because of an event that will not repeat, such as a lawsuit or selling a factory. Spotting these items helps you see how the business normally performs.',
  sections: [
    {h: 'What counts as one-time', blocks: [
      {p: 'A **one-time item** is a gain or cost that is not expected to happen again soon. Common examples are a **restructuring charge** (the cost of closing offices or cutting jobs), an **impairment** (writing down an asset that has lost value), a legal settlement, and a gain from selling part of the business.'},
      {p: 'Companies often describe these items in the notes and in management’s discussion. They may appear on their own line or be included inside operating expenses.'},
      {calc: {title: 'Worked example: profit without the one-time cost (fictional)', given: ['Reported operating income: $40 million.', 'Restructuring charge included: $15 million.'], steps: ['Underlying operating income: 40 + 15 = $55 million.'], result: 'Without the closing costs, the business earned $55 million from operations.'}}
    ]},
    {h: 'Handle with care', blocks: [
      {p: 'Adding back a true one-off cost can show the real trend. But watch for a pattern: if a company reports “one-time” restructuring charges every year, they are really a normal cost of doing business.'},
      {p: 'Gains need the same care. Selling a division can make one year look great, but that money will not come again. A good habit is to look at several years and ask: which costs and gains show up again and again?'},
      chk('A company has had “one-time” charges five years in a row. How should you treat them?', 'As a regular cost', ['As free money', 'As revenue', 'As a tax refund'], ['Charges reduce profit; they are not money in.', 'Charges are costs, not sales.', 'A charge is not a refund from the government.'], 'Costs that keep repeating are part of the normal business, whatever they are called.')
    ]}
  ],
  terms: [['One-time item', 'A gain or cost not expected to repeat soon.'], ['Restructuring charge', 'The cost of reorganizing, such as closing sites or cutting jobs.'], ['Impairment', 'A write-down when an asset has lost value.']],
  recap: ['Lawsuits, restructurings, impairments and asset sales are common one-time items.', 'Adding back true one-offs shows the trend.', 'Repeated “one-time” items are regular costs.'],
  sources: [SRC.read10k, SRC.finStatements],
  quiz: [
    q('F', 'concept', 'What is an impairment?', 'Writing down a lost value', ['Selling new shares to investors', 'A refund of taxes paid earlier', 'Raising prices for customers'], 'An impairment reduces an asset’s value on the books after it loses value.'),
    q('F', 'concept', 'Which is usually a one-time item?', 'A legal settlement', ['Monthly rent', 'Staff salaries', 'Product sales'], 'A settlement ends a specific dispute and is not expected every year.'),
    c('A', 'Operating income is $40 million after a $15 million restructuring charge. What is it without the charge?', 'sum', [40, 15], 'num1', [25, 15, 2.7], ok => `Add the charge back: 40 + 15 = ${ok} million.`),
    c('A', 'Net income is $90 million, including a $30 million gain on selling a division. What is it without the gain?', 'diff', [90, 30], 'num1', [120, 30, 3], ok => `Remove the one-off gain: 90 − 30 = ${ok} million.`),
    q('A', 'scenario', 'Profit jumped after a firm sold its trucking unit. What should Ava expect next year?', 'That gain won’t repeat', ['The same gain again', 'Double the gain', 'A guaranteed loss'], 'A business can only be sold once, so the gain is a one-off.'),
    q('A', 'scenario', 'A firm calls job cuts “one-time” every year. What does that suggest?', 'They are a normal cost', ['They are revenue', 'They are a gain', 'They should be ignored'], 'A cost that returns every year is part of running the business.'),
    q('N', 'reasoning', 'Why add back a true one-off cost when judging profit?', 'To see the normal trend', ['To hide all costs', 'To raise taxes', 'To change the share count'], 'Removing a cost that won’t repeat shows how the business usually performs.'),
    q('N', 'reasoning', 'Why can “adjusted” profit that removes many costs mislead?', 'Real costs may be removed', ['It always uses more data', 'It is required by law', 'It lowers the share price'], 'If regular costs are labeled one-time, adjusted profit looks better than reality.')
  ]
},
{
  title: 'Income Taxes on the Statement', level: 'Applied', minutes: 7,
  objectives: ['Calculate an effective tax rate.', 'Explain why rates differ between companies.', 'Know that tax expense and tax paid can differ.'],
  intro: 'Taxes are often one of the biggest costs a company has. The tax line can change profit a lot from one year to the next, and it does not always move in step with how the business is doing.',
  sections: [
    {h: 'The effective tax rate', blocks: [
      {p: 'The **income tax expense** line shows the tax a company records for the period. Divide it by income before taxes and you get the **effective tax rate**: the share of profit that goes to taxes.'},
      {calc: {title: 'Worked example: effective tax rate (fictional)', given: ['Income before taxes: $80 million.', 'Income tax expense: $18 million.'], steps: ['Effective tax rate: 18 ÷ 80 = 22.5%.'], result: 'About 22.5 cents of each dollar of pre-tax profit went to taxes.'}},
      {p: 'Effective rates differ from the headline rates set in law. State taxes, taxes in other countries, tax credits and deductions all push the rate up or down.'}
    ]},
    {h: 'Why the tax line can mislead', blocks: [
      {p: 'A sudden drop in the tax rate can make net income jump even when sales and costs barely changed. A one-time tax benefit is like any other one-off: nice, but not repeatable.'},
      {p: 'Also, the tax expense on the income statement is not always the cash paid this year. Accounting rules and tax rules count some things at different times, so some tax is paid earlier or later. The cash flow statement shows the cash actually paid.'},
      chk('Net income rose only because the tax rate fell. What does that say about the business?', 'Not much', ['It sold much more', 'It cut all costs', 'It doubled its staff'], ['Sales were flat in this example.', 'Costs did not change; only taxes did.', 'Staff numbers are not shown by the tax line.'], 'A lower tax bill raises profit without the business itself doing better.')
    ]}
  ],
  terms: [['Income tax expense', 'The tax a company records on its income statement for the period.'], ['Effective tax rate', 'Income tax expense divided by income before taxes.'], ['Tax credit', 'An amount that directly reduces the tax owed.']],
  recap: ['Effective rate = tax expense ÷ pre-tax income.', 'State, foreign taxes and credits move the rate.', 'Tax expense and cash tax paid can differ.'],
  sources: [SRC.finStatements],
  quiz: [
    q('F', 'concept', 'What is the effective tax rate?', 'Tax expense ÷ pre-tax income', ['Tax owed ÷ total revenue', 'The top rate in the tax law', 'Tax paid ÷ number of shares'], 'It shows what share of pre-tax profit went to income taxes.'),
    q('F', 'concept', 'What does a tax credit do?', 'Lowers the tax owed', ['Raises revenue', 'Adds new shares', 'Increases debt'], 'A credit reduces the tax bill directly, dollar for dollar.'),
    c('A', 'Pre-tax income is $80 million and tax expense $18 million. What is the effective tax rate?', 'pctOf', [18, 80], 'pct1', [18, 44.4, 4.4], ok => `Divide tax by pre-tax income: 18 ÷ 80 = ${ok}.`),
    c('A', 'Pre-tax income is $60 million and tax expense $15 million. What is net income in millions?', 'diff', [60, 15], 'num1', [75, 15, 4], ok => `Subtract tax from pre-tax income: 60 − 15 = ${ok} million.`),
    q('A', 'scenario', 'Two similar firms have tax rates of 15% and 25%. What could explain it?', 'Different credits or countries', ['One reports revenue twice', 'One has more shareholders', 'Their share prices differ'], 'Where a company earns and which credits it gets change its rate.'),
    q('A', 'scenario', 'Kai sees tax expense of $20 million but $12 million paid in cash. Is that possible?', 'Yes, timing differs', ['No, it’s fraud', 'Only for banks', 'Only in a loss year'], 'Accounting and tax rules count some items at different times.'),
    q('N', 'reasoning', 'Why can a falling tax rate overstate business improvement?', 'Profit rises without more sales', ['Lower taxes always mean lower sales', 'The tax line is never audited', 'Tax savings raise revenue directly'], 'Lower taxes boost net income even when the business is unchanged.'),
    q('N', 'reasoning', 'Which statement shows the cash actually paid for taxes?', 'The cash flow statement', ['The income statement', 'The proxy statement', 'The press release'], 'The cash flow statement records cash paid, which can differ from tax expense.')
  ]
},
{
  title: 'Share Count and Earnings per Share', level: 'Applied', minutes: 7,
  objectives: ['Explain why EPS uses an average share count.', 'Show how buybacks change EPS.', 'Show how new shares dilute EPS.'],
  intro: 'Earnings per share, or EPS, depends on two numbers: profit and the number of shares. Profit gets the attention, but the share count can quietly change EPS too.',
  sections: [
    {h: 'Profit divided by shares', blocks: [
      {p: '**Earnings per share (EPS)** is net income divided by the number of shares. Because a company can buy or issue shares during the year, EPS uses the **weighted average** number of shares: the average across the year, adjusted for how long each share existed.'},
      {p: 'Buying back its own shares is called a **buyback**. It means fewer shares share the same profit, so EPS rises. Issuing new shares does the opposite and is called **dilution**: each share gets a smaller slice.'},
      {calc: {title: 'Worked example: a buyback (fictional)', given: ['Net income both years: $100 million.', 'Shares: 50 million last year, 40 million this year.'], steps: ['Last year’s EPS: 100 ÷ 50 = $2.00.', 'This year’s EPS: 100 ÷ 40 = $2.50.'], result: 'EPS rose 25% even though profit did not change at all.'}}
    ]},
    {h: 'Read EPS with the share count', blocks: [
      {p: 'Rising EPS is good news only if you know why it rose. Growth from higher profit shows a stronger business. Growth from fewer shares can still benefit owners, but it says nothing about sales or costs.'},
      {p: 'Watch for the opposite too. A company that keeps issuing shares, for example to pay staff, can grow profit while EPS stays flat. Always check net income and share count side by side.'},
      chk('Profit stays the same and the share count falls. What happens to EPS?', 'It rises', ['It falls', 'It stays the same', 'It turns negative'], ['Fewer shares means each gets more profit.', 'With fewer shares, the same profit gives a bigger slice each.', 'EPS is only negative when there is a loss.'], 'The same profit spread over fewer shares means more profit per share.')
    ]}
  ],
  terms: [['Weighted average shares', 'The year’s average share count, adjusted for timing.'], ['Buyback', 'A company buying its own shares, which lowers the share count.'], ['Dilution', 'A smaller slice per share when new shares are issued.']],
  recap: ['EPS = net income ÷ weighted average shares.', 'Buybacks raise EPS; new shares dilute it.', 'Check profit and share count together.'],
  sources: [SRC.finStatements],
  quiz: [
    q('F', 'concept', 'Why does EPS use a weighted average share count?', 'Shares change during the year', ['It always makes EPS look higher', 'Only year-end shares are legal', 'Shares count only on paydays'], 'Buybacks and new shares change the count, so EPS averages it over time.'),
    q('F', 'concept', 'What is a buyback?', 'A firm buying its own shares', ['A customer returning a product', 'A loan repaid to the bank', 'A dividend paid in new shares'], 'A company buys back shares from the market, so fewer remain.'),
    c('A', 'Net income is $100 million and shares fall from 50 million to 40 million. What is the new EPS?', 'eps', [100, 40], 'usd2', [2, 0.4, 4000], ok => `Divide profit by the new share count: 100 ÷ 40 = ${ok}.`),
    c('A', 'EPS rose from $2.00 to $2.50 with profit flat. What is the EPS growth?', 'pctChange', [2, 2.5], 'pct1', [20, 50, 125], ok => `Divide the 50-cent rise by $2.00: 0.50 ÷ 2.00 = ${ok}.`),
    q('A', 'scenario', 'A firm issues many shares to pay its staff. What happens to EPS if profit is flat?', 'It falls', ['It rises', 'It doubles', 'It can’t change'], 'More shares share the same profit, so each gets less.'),
    q('A', 'scenario', 'EPS rose 10% but net income was flat. What most likely changed?', 'The share count fell', ['Sales doubled', 'Taxes rose', 'Costs rose'], 'With profit unchanged, only fewer shares can raise EPS.'),
    q('N', 'reasoning', 'Why check net income alongside rising EPS?', 'EPS can rise without growth', ['Net income is never audited', 'EPS already includes dividends', 'EPS ignores the share count'], 'A smaller share count can lift EPS even when the business is flat.'),
    q('N', 'reasoning', 'Profit grew 10% but EPS stayed flat. What is the likely cause?', 'More shares were issued', ['Fewer shares existed', 'Revenue fell to zero', 'Taxes were refunded'], 'New shares spread the higher profit thinner.')
  ]
},
{
  title: 'Discontinued Operations', level: 'Applied', minutes: 6,
  objectives: ['Explain what discontinued operations are.', 'Find income from continuing operations.', 'Use continuing results to judge the future.'],
  intro: 'When a company sells or shuts down a major part of its business, that part’s results are reported separately. This keeps last year’s numbers from mixing with a business the company no longer owns.',
  sections: [
    {h: 'A separate line', blocks: [
      {p: 'A **discontinued operation** is a major part of a business that has been sold, closed, or is planned for sale. Its results, after tax, appear on their own line near the bottom of the income statement.'},
      {p: 'The line above it is **income from continuing operations**: the profit from the businesses the company is keeping. Net income is the two added together.'},
      {table: {head: ['Line (fictional, $ millions)', 'Amount'], rows: [['Income from continuing operations', '70'], ['Income from discontinued operations, after tax', '25'], ['Net income', '95']]}}
    ]},
    {h: 'Look forward, not back', blocks: [
      {p: 'If you want to know what the company will earn next year, continuing operations matter most. The discontinued part will not be there to help or hurt.'},
      {p: 'In the table, net income is $95 million. But $25 million came from a business that is gone. The company that remains earned $70 million. Using $95 million to judge the future would overstate what owners can expect. The notes usually describe what was sold and why.'},
      chk('A firm earned $70M from its ongoing business and $25M from a unit it sold. What shows future earning power?', '$70 million', ['$95 million', '$25 million', '$45 million'], ['$95 million includes the unit that is gone.', '$25 million came only from the sold unit.', '$45 million is not a figure from this statement.'], 'Continuing operations are the businesses the company still owns.')
    ]}
  ],
  terms: [['Discontinued operation', 'A major part of a business that was sold, closed or is for sale.'], ['Continuing operations', 'The businesses a company is keeping.'], ['After tax', 'Shown with its own taxes already taken out.']],
  recap: ['Discontinued operations are shown on a separate line, after tax.', 'Net income = continuing + discontinued.', 'Use continuing operations to judge the future.'],
  sources: [SRC.read10k],
  quiz: [
    q('F', 'concept', 'What is a discontinued operation?', 'A major unit sold or closed', ['A product put on short pause', 'A new unit about to launch', 'A business line with a bad year'], 'It is a major part of the business that the company has left or will leave.'),
    q('F', 'concept', 'How are discontinued results shown?', 'On a separate line, after tax', ['Added into revenue as normal', 'Hidden inside interest costs', 'Only in the notes, not the statement'], 'They appear on their own line, with their taxes already taken out.'),
    c('A', 'Continuing operations earned $70 million and discontinued ones $25 million. What is net income in millions?', 'sum', [70, 25], 'num1', [45, 25, 70], ok => `Add the two lines: 70 + 25 = ${ok} million.`),
    c('A', 'Net income is $95 million, with $25 million from discontinued operations. What share is that?', 'pctOf', [25, 95], 'pct1', [25, 73.7, 38], ok => `Divide the discontinued part by net income: 25 ÷ 95 = ${ok}.`),
    q('A', 'scenario', 'Noor wants to estimate next year’s profit. Which line should she start from?', 'Continuing operations', ['Discontinued operations', 'Total assets', 'Cash on hand'], 'Only the businesses the company keeps will earn next year.'),
    q('A', 'scenario', 'A firm sold its hotel unit mid-year. Where do the hotel’s results go?', 'Discontinued operations', ['Revenue as usual', 'Interest expense', 'Share count'], 'A major unit that was sold is reported as discontinued.'),
    q('N', 'reasoning', 'Why report discontinued operations separately?', 'To show the ongoing business', ['To hide losses from investors', 'To lower the tax rate legally', 'To make revenue look larger'], 'Separating them shows the earnings of the business that will continue.'),
    q('N', 'reasoning', 'Why can net income overstate future profit after a sale?', 'It includes a unit that’s gone', ['It leaves out this year’s revenue', 'It counts too few shares in total', 'It is reported before taxes'], 'Results from the sold unit won’t recur, so net income looks higher than next year’s base.')
  ]
},
{
  title: 'Common-Size Income Statements', level: 'Analytical', minutes: 7,
  objectives: ['Turn each line into a percentage of revenue.', 'Compare companies of different sizes.', 'Spot which costs are growing as a share of sales.'],
  intro: 'A company with $10 billion in sales and one with $10 million are hard to compare in dollars. Turning every line into a percentage of revenue puts them on the same scale.',
  sections: [
    {h: 'Every line as a percent of sales', blocks: [
      {p: 'A **common-size income statement** shows each line as a percentage of revenue. Revenue becomes 100%. If cost of goods sold is $60 out of $100 in sales, it becomes 60%. Gross profit becomes 40%, and so on down the page.'},
      {table: {head: ['Line (fictional)', 'Small Co. ($M)', 'Small Co. %', 'Big Co. ($M)', 'Big Co. %'], rows: [['Revenue', '20', '100%', '2,000', '100%'], ['Cost of goods sold', '12', '60%', '1,400', '70%'], ['Operating expenses', '5', '25%', '300', '15%'], ['Operating income', '3', '15%', '300', '15%']]}}
    ]},
    {h: 'What the percentages reveal', blocks: [
      {p: 'In dollars, Big Co. looks 100 times larger in every line. As percentages, both keep 15 cents of operating income per dollar of sales, but they get there differently. Big Co. pays more to make its products. Small Co. spends more on running costs.'},
      {p: 'You can also use common-size figures for one company across years. If operating expenses rise from 20% to 26% of sales, costs are growing faster than the business, even if every dollar figure went up. That is easy to miss in dollars alone.'},
      chk('Cost of goods sold is $60 and revenue $100. What is it as a common-size figure?', '60%', ['40%', '100%', '160%'], ['40% is gross profit, not cost of goods sold.', '100% is revenue itself.', '160% would mean costs are larger than sales.'], 'Divide the line by revenue: 60 ÷ 100 = 60%.')
    ]}
  ],
  terms: [['Common-size statement', 'Every line shown as a percentage of revenue.'], ['Base', 'The figure set to 100%, here revenue.'], ['Cost structure', 'How a company’s costs are split between types.']],
  recap: ['Revenue = 100%; each line is a share of it.', 'Common size compares firms of any size.', 'Rising percentages show costs growing faster than sales.'],
  sources: [SRC.finraStatements],
  quiz: [
    q('F', 'concept', 'In a common-size income statement, what equals 100%?', 'Revenue', ['Net income', 'Total assets', 'Share count'], 'Every line is divided by revenue, so revenue is 100%.'),
    q('F', 'concept', 'What is the main benefit of common-size figures?', 'Comparing firms of any size', ['They remove taxes from every line', 'They show figures in exact dollars', 'They make small firms look larger'], 'Percentages put a small and a large company on the same scale.'),
    c('A', 'Operating expenses are $300 million on $2,000 million of revenue. What is that as a percent?', 'pctOf', [300, 2000], 'pct1', [30, 6.7, 66.7], ok => `Divide the line by revenue: 300 ÷ 2,000 = ${ok}.`),
    c('A', 'Operating income is $3 million on revenue of $20 million. What is that as a percent?', 'pctOf', [3, 20], 'pct1', [6.7, 30, 60], ok => `Divide the line by revenue: 3 ÷ 20 = ${ok}.`),
    q('A', 'scenario', 'Operating expenses went from 20% to 26% of sales. What does that mean?', 'Costs grew faster than sales', ['Sales grew faster than costs', 'Costs fell in dollars', 'Nothing changed'], 'A larger share of each sales dollar now goes to running costs.'),
    q('A', 'scenario', 'Two firms each keep 15% as operating income. Must their costs look the same?', 'No', ['Yes, always', 'Only if sales match', 'Only in one year'], 'They can split costs differently between making products and running the business.'),
    q('N', 'reasoning', 'Why can dollar growth in every line still hide a problem?', 'Costs may grow faster than sales', ['Dollars are never adjusted for size', 'Revenue isn’t audited each year', 'Percentages ignore all the costs'], 'Common-size figures reveal when costs take a bigger share of sales.'),
    q('N', 'reasoning', 'Firm A’s cost of goods is 70% of sales; Firm B’s is 60%. What can you infer?', 'B keeps more per sale', ['A has more customers', 'B pays more tax', 'A has fewer shares'], 'A lower cost share leaves more gross profit from each dollar of sales.')
  ]
},
{
  title: 'Trends Across Years', level: 'Analytical', minutes: 7,
  objectives: ['Compare the same line across several years.', 'Calculate growth for revenue and costs.', 'Tell steady improvement from a one-year blip.'],
  intro: 'One year of results is a snapshot. Several years show a direction. Comparing lines over time tells you whether a company is getting stronger, weaker, or just having a good or bad year.',
  sections: [
    {h: 'Line by line, year by year', blocks: [
      {p: 'Most income statements show three years side by side, and you can find older ones in past reports. Looking across years is called **trend analysis**. Start with revenue, then compare how fast costs and profit grow.'},
      {table: {head: ['Fictional ($M)', 'Year 1', 'Year 2', 'Year 3'], rows: [['Revenue', '400', '440', '484'], ['Operating expenses', '100', '115', '132'], ['Operating income', '60', '61', '62']]}}
    ]},
    {h: 'Reading the direction', blocks: [
      {p: 'In the table, revenue grows 10% a year. Operating expenses grow faster, about 15% a year. So operating income barely rises, even though sales look strong. This is called **margin pressure**: costs are catching up with sales.'},
      {p: 'Look for steady patterns, not single jumps. A big rise in one year might come from a one-time item. Three or more years moving the same way tell you much more. Also check whether a company changed how it reports, which can make years harder to compare.'},
      chk('Revenue grows 10% a year and costs 15% a year. What happens to profit margins?', 'They shrink', ['They grow', 'They stay fixed', 'They turn to 100%'], ['Margins grow only if costs rise slower than sales.', 'Margins move when costs and sales grow at different rates.', 'A 100% margin would mean no costs at all.'], 'When costs grow faster than sales, a smaller share of each sale is left as profit.')
    ]}
  ],
  terms: [['Trend analysis', 'Comparing the same figures across several periods.'], ['Growth rate', 'The percentage change from one period to the next.'], ['Margin pressure', 'Costs rising faster than sales, squeezing profit.']],
  recap: ['Compare each line across several years.', 'Costs growing faster than sales squeeze margins.', 'Trust steady patterns more than one-year jumps.'],
  sources: [SRC.finraStatements, SRC.read10k],
  quiz: [
    q('F', 'concept', 'What is trend analysis?', 'Comparing figures across years', ['Guessing next week’s share price', 'Comparing two firms in one year', 'Counting how many owners a firm has'], 'It looks at the same lines over several periods.'),
    q('F', 'concept', 'How many years do income statements usually show side by side?', 'Three', ['One', 'Ten', 'Twenty'], 'Annual reports commonly show three years for comparison.'),
    c('A', 'Revenue rose from $400 million to $440 million. What is the growth rate?', 'pctChange', [400, 440], 'pct1', [40, 9.1, 110], ok => `Divide the $40 million rise by $400 million: 40 ÷ 400 = ${ok}.`),
    c('A', 'Operating expenses rose from $100 million to $115 million. What is the growth rate?', 'pctChange', [100, 115], 'pct1', [115, 13, 1.5], ok => `Divide the $15 million rise by $100 million: 15 ÷ 100 = ${ok}.`),
    q('A', 'scenario', 'Profit jumped one year, then fell back. What might explain the jump?', 'A one-time item', ['A steady trend', 'A share split', 'A logo change'], 'A single spike often comes from a gain that did not repeat.'),
    q('A', 'scenario', 'Revenue rose 10% but operating income only 2%. What grew fast?', 'Costs', ['Share count only', 'Tax refunds', 'Nothing'], 'If profit lags sales, costs must have grown faster.'),
    q('N', 'reasoning', 'Why trust three years of rising margins more than one?', 'A pattern beats a blip', ['One year is never reported', 'Margins never change', 'Older data is fake'], 'Several years in a row show direction; one year can be noise.'),
    q('N', 'reasoning', 'Why can a change in reporting make trends misleading?', 'Years aren’t comparable', ['Revenue disappears', 'Taxes double', 'Shares vanish'], 'If lines are counted differently, changes may reflect the method, not the business.')
  ]
},
{
  title: 'Reading a Full Income Statement', level: 'Analytical', minutes: 8,
  objectives: ['Read an income statement from top to bottom.', 'Pull out the key figures and ratios.', 'Write a short, balanced summary.'],
  intro: 'Now you can put the whole unit together. In this lesson you read one fictional company’s income statement from top to bottom and turn it into a few clear sentences.',
  sections: [
    {h: 'A step-by-step read', blocks: [
      {p: 'Use the same order every time. First, **revenue**: is it growing? Second, **gross margin** (gross profit as a share of sales): is the core product profitable? Third, **operating income**: does the whole business earn money? Fourth, check for **one-time items**, unusual taxes and discontinued operations. Last, look at **EPS** and the share count.'},
      {table: {head: ['Rivermill Foods (fictional, $M)', 'Last year', 'This year'], rows: [['Revenue', '500', '550'], ['Gross profit', '200', '209'], ['Operating income', '60', '55'], ['Includes restructuring charge', '0', '10'], ['Net income', '40', '38'], ['Diluted shares (millions)', '20', '19']]}}
    ]},
    {h: 'Turning numbers into a summary', blocks: [
      {p: 'Rivermill’s sales grew 10%. Its gross margin fell from 40% to 38%, so it keeps less on each sale. Operating income fell to $55 million, but a $10 million restructuring charge was included. Without it, operating income would be $65 million, up from $60 million.'},
      {p: 'EPS stayed at $2.00, because fewer shares offset the lower profit. A balanced summary: sales are growing, margins are under some pressure, and the one-time charge hides modest growth in the core business. That kind of short, honest summary is the goal.'},
      chk('Rivermill’s gross margin fell from 40% to 38%. What does that mean?', 'It keeps less per sale', ['Sales fell', 'Taxes rose', 'Shares rose'], ['Sales actually grew 10%.', 'Gross margin is measured before taxes.', 'The share count fell, not rose.'], 'A lower gross margin means a smaller share of each sale is left after product costs.')
    ]}
  ],
  terms: [['Gross margin', 'Gross profit as a percentage of revenue.'], ['Underlying profit', 'Profit with true one-time items removed.'], ['Balanced summary', 'A short read that notes strengths and weaknesses.']],
  recap: ['Read revenue, margins, operating income, one-offs, then EPS.', 'Adjust for true one-time items.', 'Sum up in a few balanced sentences.'],
  sources: [SRC.read10k, SRC.finStatements, SRC.finraStatements],
  quiz: [
    q('F', 'concept', 'What should you check first on an income statement?', 'Revenue', ['EPS', 'Share count', 'Auditor’s name'], 'Start at the top: is the company selling more?'),
    q('F', 'concept', 'What is gross margin?', 'Gross profit ÷ revenue', ['Net income ÷ shares', 'Taxes ÷ revenue', 'Assets ÷ debt'], 'It shows how much of each sales dollar is left after product costs.'),
    c('A', 'Gross profit is $209 million on revenue of $550 million. What is the gross margin?', 'margin', [209, 550], 'pct1', [40, 26.3, 263.2], ok => `Divide gross profit by revenue: 209 ÷ 550 = ${ok}.`),
    c('A', 'Net income is $38 million and diluted shares 19 million. What is diluted EPS?', 'eps', [38, 19], 'usd2', [0.5, 1.9, 722], ok => `Divide net income by shares: 38 ÷ 19 = ${ok}.`),
    q('A', 'scenario', 'Operating income fell, but only because of a $10M restructuring charge. What is fair to say?', 'Core profit grew modestly', ['The business collapsed', 'Sales fell sharply', 'Nothing can be said'], 'Adding back the one-off shows operating income rose from $60M to $65M.'),
    q('A', 'scenario', 'EPS stayed flat while net income fell. What else changed?', 'Fewer shares', ['More revenue', 'Lower costs', 'Higher taxes'], 'A smaller share count can offset lower profit in EPS.'),
    q('N', 'reasoning', 'Why write a balanced summary, not just “profit fell”?', 'One number hides the story', ['Summaries are required by law', 'Profit is never reported', 'Revenue is always wrong'], 'Growth, margins and one-offs together explain what really happened.'),
    q('N', 'reasoning', 'Sales grew 10% but gross margin fell. What should you watch next year?', 'Whether margins recover', ['Only the logo', 'Only the share price', 'Nothing at all'], 'Falling margins show costs rising faster than prices; the trend matters.')
  ]
}
];

const exam = [
  x(1, 'F', 'concept', 'Which layout reaches profit with a single subtraction?', 'Single-step', ['Multi-step', 'Common-size', 'Segment'], 'A single-step layout subtracts total expenses from total revenue once.'),
  x(1, 'N', 'reasoning', 'Which stage shows whether running costs are the problem?', 'Operating income', ['Revenue', 'Share count', 'Total assets'], 'Operating income comes after running costs, so it shows their effect.'),
  x(2, 'F', 'concept', 'What does a regional revenue split show?', 'Where sales come from', ['How many shares exist', 'Who audits the firm', 'What the logo means'], 'Splitting by region shows which places bring in the money.'),
  xc(2, 'A', 'Services sales rose from $50 million to $60 million. What is the growth?', 'pctChange', [50, 60], 'pct1', [10, 16.7, 120], ok => `Divide the $10 million rise by $50 million: 10 ÷ 50 = ${ok}.`),
  x(3, 'A', 'scenario', 'A software firm earns interest on its cash. Where does that go?', 'Below operating income', ['In revenue', 'In cost of goods sold', 'In the share count'], 'Interest earned is a non-operating item.'),
  x(3, 'N', 'reasoning', 'Why can investment gains make a firm look better than it is?', 'They aren’t the core business', ['They are always made up', 'They are taxed twice over', 'They reduce the share count'], 'Gains from investments say little about how the main business performs.'),
  xc(4, 'A', 'Operating income is $25 million after a $10 million impairment. What is it without the impairment?', 'sum', [25, 10], 'num1', [15, 10, 2.5], ok => `Add the charge back: 25 + 10 = ${ok} million.`),
  x(4, 'F', 'concept', 'What is a restructuring charge?', 'The cost of reorganizing', ['A sales bonus', 'A tax refund', 'A dividend'], 'It covers costs such as closing sites or cutting jobs.'),
  xc(5, 'A', 'Pre-tax income is $50 million and tax expense $10 million. What is the effective tax rate?', 'pctOf', [10, 50], 'pct1', [10, 50, 500], ok => `Divide tax by pre-tax income: 10 ÷ 50 = ${ok}.`),
  x(5, 'N', 'reasoning', 'Why might a low tax rate one year not repeat?', 'It may be a one-off benefit', ['Firms choose their own tax rate', 'Tax rates must rise by law yearly', 'Low taxes always cut future sales'], 'A one-time tax benefit lowers the rate once without changing the business.'),
  xc(6, 'A', 'Net income is $60 million on 30 million shares. What is EPS?', 'eps', [60, 30], 'usd2', [0.5, 30, 1800], ok => `Divide net income by shares: 60 ÷ 30 = ${ok}.`),
  x(6, 'F', 'concept', 'What is dilution?', 'Less profit per share from new shares', ['A lower tax bill after a credit', 'A rise in sales from new products', 'Fewer shares after a buyback'], 'Issuing new shares spreads profit across more shares.'),
  x(7, 'F', 'concept', 'What are continuing operations?', 'The businesses being kept', ['Units already sold', 'Future products', 'Tax payments'], 'Continuing operations are the parts of the company that remain.'),
  x(7, 'A', 'scenario', 'Half of net income came from a unit that was sold. What should Eli do?', 'Focus on continuing results', ['Count the sold unit’s profit twice', 'Ignore the statement entirely', 'Treat all profit as ongoing'], 'The sold unit won’t earn next year, so continuing results matter more.'),
  xc(8, 'A', 'Cost of goods sold is $1,400 million on revenue of $2,000 million. What is it as a percent?', 'pctOf', [1400, 2000], 'pct1', [30, 142.9, 14], ok => `Divide by revenue: 1,400 ÷ 2,000 = ${ok}.`),
  x(8, 'N', 'reasoning', 'Why use common-size figures to compare a small and a big firm?', 'Percentages share one scale', ['Dollars are banned', 'Big firms hide data', 'Small firms pay no tax'], 'Turning lines into shares of revenue removes the size difference.'),
  x(9, 'A', 'scenario', 'Costs rose faster than sales three years running. What is happening?', 'Margin pressure', ['Margin growth', 'A share split', 'A tax refund'], 'Costs catching up with sales squeeze the profit left from each sale.'),
  xc(9, 'A', 'Operating income rose from $60 million to $63 million. What is the growth?', 'pctChange', [60, 63], 'pct1', [3, 4.8, 105], ok => `Divide the $3 million rise by $60 million: 3 ÷ 60 = ${ok}.`),
  x(10, 'N', 'reasoning', 'Why read revenue, margins and one-offs before EPS?', 'They explain what drove EPS', ['EPS is only reported once a decade', 'EPS already removes all one-offs', 'Revenue is part of EPS by law'], 'EPS is the end result; the lines above it show why it moved.'),
  xc(10, 'A', 'Revenue rose from $500 million to $550 million. What is the growth?', 'pctChange', [500, 550], 'pct1', [50, 9.1, 110], ok => `Divide the $50 million rise by $500 million: 50 ÷ 500 = ${ok}.`)
];

module.exports = {unit: 24, tier: 'compact', status: 'complete', title: 'Income Statements', lessons, exam, sources: SRC};
