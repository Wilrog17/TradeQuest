/* Unit 32: Earnings Per Share and Earnings Growth (compact tier, plain-language standard).
   Facts checked 2026-12-10 against sources already verified for earlier units:
   - The income statement reports net income and earnings per share; EPS is net income divided by the weighted
     number of shares (SEC, Beginners' Guide to Financial Statements; FINRA, Using Financial Statements).
   - The 10-K includes audited statements and management's discussion of results (Investor.gov, How to Read a 10-K).
   Growth rates, compound annual growth (CAGR) and projections are standard arithmetic. Analyst estimates and
   "earnings surprise" are described in general terms without naming any data provider. All companies and numbers
   are fictional. */
const {pick} = require('./sources');
const {q, x, c, xc, chk} = require('./compact');
const SRC = pick('finStatements', 'finraStatements', 'read10k', 'stocks');

const lessons = [
{
  title: 'Earnings from an Owner’s View', level: 'Foundational', minutes: 6,
  objectives: ['Explain why investors track earnings per share.', 'Relate EPS to your own shares.', 'Know why per-share growth matters most to owners.'],
  intro: 'Total profit tells you how the whole company did. As a shareholder, though, you own only a slice. Earnings per share shows how much profit belongs to each slice, which is why it is one of the most watched numbers in investing.',
  sections: [
    {h: 'Your slice of the profit', blocks: [
      {p: '**Earnings per share (EPS)** is net income divided by the number of shares. If you own 100 shares and EPS is $3, your slice of the year’s profit is $300, whether or not the company pays it out as a dividend.'},
      {p: 'Profits that are not paid out are kept and reinvested in the business. They still belong to owners, because they should help the company earn more in the future. That is why owners care about EPS even when there is no dividend.'},
      {table: {head: ['Fictional firm: Arden Foods', 'Amount'], rows: [['Net income', '$60 million'], ['Shares', '20 million'], ['EPS', '$3.00'], ['Your 100 shares', '$300 of profit']]}}
    ]},
    {h: 'Why per-share growth matters', blocks: [
      {p: 'A company can grow its total profit while each owner’s slice shrinks. If profit rises 10% but the company issues 25% more shares, EPS falls. Owners gain only when profit grows faster than the number of shares.'},
      {p: 'So when you read that a company’s profit is up, check EPS too. Rising EPS over many years is one of the clearest signs that a business is creating value for its owners. In the rest of this unit you will measure that growth, see where it comes from and judge whether it is likely to last.'},
      chk('Arden earns $60M with 20M shares. You own 100 shares. What is your slice of profit?', '$300', ['$3', '$6,000', '$30'], ['$3 is EPS, the profit per single share.', '$6,000 is far more than 100 shares earn.', '$30 is the profit for 10 shares.'], 'EPS is $60M ÷ 20M = $3, and 100 shares × $3 = $300.')
    ]}
  ],
  terms: [['Earnings per share (EPS)', 'Net income divided by the number of shares.'], ['Retained earnings', 'Profit kept in the business instead of paid out.'], ['Per-share growth', 'Growth in a measure for each share, not the whole firm.']],
  recap: ['EPS shows profit for each share you own.', 'Kept profits still belong to owners.', 'Owners gain when profit grows faster than shares.'],
  sources: [SRC.finStatements, SRC.finraStatements],
  quiz: [
    q('F', 'concept', 'Why do owners watch EPS?', 'It shows profit per share', ['It shows the firm’s total debt load', 'It shows staff numbers', 'It shows the logo'], 'EPS tells each owner how much profit belongs to each share.'),
    q('F', 'concept', 'Do kept profits belong to owners?', 'Yes, they are reinvested', ['No, they belong to the managers', 'No, to lenders', 'Only if paid out'], 'Retained profits are reinvested for owners’ benefit.'),
    c('A', 'Net income is $90 million and there are 30 million shares. What is EPS?', 'eps', [90, 30], 'usd2', [0.33, 120, 60], ok => `Divide net income by shares: $90M ÷ 30M = ${ok}.`),
    c('A', 'EPS is $2.50 and you own 400 shares. What is your slice of profit?', 'product', [2.5, 400], 'usd', [160, 402, 10000], ok => `Multiply EPS by your shares: $2.50 × 400 = ${ok}.`),
    q('A', 'scenario', 'Profit rises 10%, but the firm issues 25% more shares. What happens to EPS?', 'It falls', ['It rises 10%', 'It rises 35%', 'No change'], 'Profit spread across many more shares lowers each slice.'),
    q('A', 'scenario', 'A firm pays no dividend but EPS grows strongly. Are owners gaining?', 'Yes, through retained profit', ['No, owners only gain from dividends', 'Only lenders gain', 'Only staff gain'], 'Reinvested profits can raise future earnings and value.'),
    q('N', 'reasoning', 'Why check EPS when total profit is up?', 'Share count may have grown', ['EPS always equals total profit', 'Profit is secret', 'Shares never change'], 'More shares can shrink each owner’s slice even as profit grows.'),
    q('N', 'reasoning', 'Why is rising EPS over many years a good sign?', 'Value is building for owners', ['It always lowers the firm’s taxes', 'It ends risk', 'It sets the price'], 'Steady per-share growth means each slice keeps earning more.')
  ]
},
{
  title: 'Year-over-Year Growth', level: 'Foundational', minutes: 6,
  objectives: ['Calculate year-over-year EPS growth.', 'Read growth from a table of results.', 'Avoid the trap of a low starting point.'],
  intro: 'The simplest growth measure compares this year with last year. It is quick to calculate and widely reported, but it can mislead if last year was unusually good or bad.',
  sections: [
    {h: 'Calculating growth', blocks: [
      {p: '**Year-over-year (YoY) growth** is the percent change from one year to the next: subtract last year’s EPS from this year’s, then divide by last year’s. Quarterly results are often compared with the same quarter a year earlier, so that seasonal swings, such as holiday shopping, don’t distort the picture.'},
      {table: {head: ['Fictional firm: Arden Foods', 'Year 1', 'Year 2', 'Year 3', 'Year 4'], rows: [['EPS', '$2.00', '$2.20', '$2.42', '$2.66'], ['YoY growth', '—', '10%', '10%', '9.9%']]}}
    ]},
    {h: 'The low-base trap', blocks: [
      {p: 'A small starting number can make growth look huge. If EPS falls from $2.00 to $0.50 in a bad year and then recovers to $1.50, the second year shows 200% growth, even though EPS is still below where it began.'},
      {p: 'So when you see a striking growth rate, look at the actual EPS figures for several years. Ask whether the business has truly grown or is simply recovering. Watch also for growth that comes from one unusual event, such as selling a building, which will not repeat next year.'},
      chk('EPS falls from $2.00 to $0.50, then recovers to $1.50. What is the recovery year’s growth?', '200%', ['50%', '−25%', '300%'], ['50% compares $1.50 with $1.00.', '−25% compares with the original $2.00.', '300% is the ratio, not the change.'], 'Growth = (1.50 − 0.50) ÷ 0.50 = 200%, yet EPS is still below the start.')
    ]}
  ],
  terms: [['Year-over-year growth', 'Percent change from one year to the next.'], ['Low base', 'An unusually small starting figure that inflates growth.'], ['Seasonality', 'Regular swings in results at certain times of year.']],
  recap: ['YoY growth = (this year − last year) ÷ last year.', 'Compare quarters with the same quarter a year earlier.', 'Beware huge growth from a low base.'],
  sources: [SRC.finStatements, SRC.read10k],
  quiz: [
    q('F', 'concept', 'What does year-over-year growth compare?', 'This year with last year', ['Two different companies’ results', 'Price and value', 'Sales and debt'], 'It is the percent change from one year to the next.'),
    q('F', 'concept', 'Why compare a quarter with the same quarter a year ago?', 'To avoid seasonal swings', ['To make the growth look higher', 'To lower taxes', 'Last quarter is not reported yet'], 'Comparing like seasons removes regular swings such as holidays.'),
    c('A', 'EPS rose from $2.20 to $2.42. What is the year-over-year growth?', 'pctChange', [2.2, 2.42], 'pct1', [22, 9.1, 0.2], ok => `Change ÷ last year: (2.42 − 2.20) ÷ 2.20 = ${ok}.`),
    c('A', 'EPS fell from $1.60 to $1.20. What is the year-over-year change?', 'pctChange', [1.6, 1.2], 'pct1', [-40, 33.3, -33.3], ok => `Change ÷ last year: (1.20 − 1.60) ÷ 1.60 = ${ok}.`),
    q('A', 'scenario', 'A firm reports 150% EPS growth after a terrible prior year. What should you check?', 'EPS over several years', ['Nothing else, it is great news', 'Only the logo', 'Only this quarter'], 'Huge growth from a low base may just be a recovery.'),
    q('A', 'scenario', 'EPS jumped because the firm sold a warehouse. Will that growth repeat?', 'Probably not', ['Yes, every year', 'It must double', 'It is guaranteed'], 'One-off gains don’t recur, so growth won’t continue from them.'),
    q('N', 'reasoning', 'Why can a single growth rate mislead?', 'The base year may be unusual', ['Growth figures are always made up', 'Rates never change', 'EPS is secret'], 'An unusually good or bad base year distorts the percent.'),
    q('N', 'reasoning', 'Why look at actual EPS, not just the percent?', 'To see the real level', ['Percent figures are not allowed', 'EPS never changes', 'It hides growth'], 'The figures show whether the business truly grew.')
  ]
},
{
  title: 'Average Yearly Growth', level: 'Foundational', minutes: 7,
  objectives: ['Explain compound annual growth rate.', 'Calculate it over several years.', 'Know why it beats a simple average.'],
  intro: 'Growth often bounces around from year to year. To get one fair number for a longer period, investors use the compound annual growth rate. It answers: what steady yearly growth would take you from the start to the end?',
  sections: [
    {h: 'Compound annual growth rate', blocks: [
      {p: 'The **compound annual growth rate (CAGR)** is the steady yearly rate that turns the starting value into the ending value over a number of years. It smooths out the ups and downs. The math is a little involved, but the idea is simple, and the app does the calculation for you in the questions.'},
      {table: {head: ['Fictional firm: Pella Tools', 'EPS'], rows: [['Year 0', '$2.00'], ['Year 1', '$2.60 (+30%)'], ['Year 2', '$2.34 (−10%)'], ['Year 3', '$2.81 (+20%)'], ['CAGR over 3 years', 'about 12.0%']]}}
    ]},
    {h: 'Why not a simple average?', blocks: [
      {p: 'A simple average of +30%, −10% and +20% is about 13.3%. But growing at 13.3% a year for three years would take $2.00 to about $2.90, not $2.81. The simple average overstates growth because a fall hurts more than an equal rise helps.'},
      {p: 'CAGR gives the true steady rate, so it is the fairer way to compare growth across companies and periods. Pick the start and end years with care, though. Starting from a bad year makes CAGR look high, and ending in a bad year makes it look low. Try a few different periods to see whether the picture holds.'},
      chk('Pella’s yearly growth was +30%, −10% and +20%. Why is CAGR (12.0%) below the simple average (13.3%)?', 'Falls hurt more than rises', ['CAGR ignores the fall', 'It’s a rounding error', 'Simple averages are exact'], ['CAGR includes every year’s change.', 'The gap is real, not rounding.', 'Simple averages overstate compound growth.'], 'After a 10% fall, you need more than 10% just to get back, so the steady rate is lower.')
    ]}
  ],
  terms: [['Compound annual growth rate (CAGR)', 'The steady yearly rate from a start value to an end value.'], ['Simple average', 'Adding rates and dividing by how many there are.'], ['Start and end years', 'The period chosen for a growth measure.']],
  recap: ['CAGR is the steady yearly growth rate over a period.', 'Simple averages overstate growth when there are falls.', 'Test several periods to avoid a misleading start or end.'],
  sources: [SRC.finStatements, SRC.finraStatements],
  quiz: [
    q('F', 'concept', 'What does CAGR describe?', 'Steady yearly growth rate', ['The change in a single year only', 'Total debt', 'Share count'], 'It is the constant yearly rate linking start and end values.'),
    q('F', 'concept', 'Why is a simple average of growth rates misleading?', 'It overstates growth', ['It understates growth', 'It ignores years', 'It is always exact'], 'A fall needs a bigger rise to recover, which simple averages miss.'),
    c('A', 'EPS grew from $2.00 to $3.22 over 5 years. What is the CAGR?', 'cagr', [2, 3.22, 5], 'pct1', [61, 12.2, 8.1], ok => `The steady rate that turns $2.00 into $3.22 in 5 years is ${ok} a year.`),
    c('A', 'EPS grew from $1.00 to $2.00 over 10 years. What is the CAGR?', 'cagr', [1, 2, 10], 'pct1', [10, 100, 5], ok => `The steady rate that doubles EPS in 10 years is about ${ok} a year.`),
    q('A', 'scenario', 'A 5-year growth figure starts in a very bad year. What is the likely effect?', 'Growth looks too high', ['Growth looks lower than it is', 'No effect', 'Growth is zero'], 'A low starting point flatters the growth rate.'),
    q('A', 'scenario', 'Two firms both show 10% CAGR; one had wild swings. What else should you look at?', 'Year-by-year results', ['Only the CAGR figure itself', 'Only the logo', 'Nothing'], 'CAGR hides volatility; yearly results show how bumpy the path was.'),
    q('N', 'reasoning', 'Why is CAGR good for comparing firms?', 'It gives one fair yearly rate', ['It removes all risk', 'It sets prices', 'It ignores time'], 'A single steady rate puts different periods on equal terms.'),
    q('N', 'reasoning', 'Why test several start and end years?', 'To check the picture holds', ['It is required by market rules', 'Results never change', 'To raise growth'], 'If growth looks similar across periods, it is more trustworthy.')
  ]
},
{
  title: 'Where EPS Growth Comes From', level: 'Applied', minutes: 7,
  objectives: ['Name the three sources of EPS growth.', 'Break growth into its parts.', 'Judge which sources can last.'],
  intro: 'EPS can grow in three ways: selling more, keeping more of each sale as profit, or having fewer shares. Knowing which one is driving growth helps you judge whether it can continue.',
  sections: [
    {h: 'Three sources', blocks: [
      {p: 'EPS growth comes from: **sales growth** (more revenue), **margin expansion** (more profit per dollar of sales), and **share count reduction** (fewer shares, often through buybacks). Each can add to growth, and each can also work in reverse.'},
      {table: {head: ['Fictional firm: Corvo Parts', 'Year 1', 'Year 2'], rows: [['Sales', '$1,000M', '$1,050M (+5%)'], ['Net margin', '8%', '9%'], ['Net income', '$80M', '$94.5M'], ['Shares', '40M', '38M (−5%)'], ['EPS', '$2.00', '$2.49 (+24%)']]}}
    ]},
    {h: 'Which sources last?', blocks: [
      {p: 'Corvo’s EPS rose 24%, but sales grew only 5%. Most of the jump came from a wider margin and fewer shares. That is fine, but margins cannot rise forever, and buybacks need cash. Over long periods, sales growth is usually the most lasting driver.'},
      {p: 'When EPS grows much faster than sales for several years, ask how much longer margins can keep widening and whether buybacks are funded by real cash flow or by debt. Growth built on rising sales and steady margins is generally more dependable than growth built on cost cuts and buybacks alone.'},
      chk('Corvo’s sales grew 5% but EPS grew 24%. What drove most of the gap?', 'Wider margin and fewer shares', ['Higher sales only', 'Higher taxes', 'More shares'], ['Sales grew only 5%, far short of 24%.', 'Higher taxes would lower EPS, not raise it.', 'The share count fell from 40M to 38M.'], 'The margin rose from 8% to 9% and shares fell 5%, boosting EPS beyond sales growth.')
    ]}
  ],
  terms: [['Sales growth', 'An increase in revenue.'], ['Margin expansion', 'Keeping more profit from each dollar of sales.'], ['Share count reduction', 'Fewer shares, often through buybacks.']],
  recap: ['EPS grows from sales, margins or fewer shares.', 'Sales growth tends to last longest.', 'Margins and buybacks have limits.'],
  sources: [SRC.finStatements, SRC.finraStatements],
  quiz: [
    q('F', 'concept', 'Which is a source of EPS growth?', 'Margin expansion', ['Issuing many shares', 'Falling sales', 'Higher costs'], 'Keeping more profit from each sale lifts net income and EPS.'),
    q('F', 'concept', 'How do buybacks affect EPS?', 'Fewer shares raise EPS', ['They always lower EPS for owners', 'No effect at all', 'They raise sales'], 'The same profit spread over fewer shares means higher EPS.'),
    c('A', 'Sales are $1,050 million and the net margin is 9%. What is net income in millions?', 'product', [1050, 0.09], 'num1', [9.5, 1059, 116.7], ok => `Multiply sales by margin: 1,050 × 0.09 = ${ok} million.`),
    c('A', 'Net income is $94.5 million and shares are 38 million. What is EPS?', 'eps', [94.5, 38], 'usd2', [0.4, 3.59, 132.5], ok => `Divide net income by shares: $94.5M ÷ 38M = ${ok}.`),
    q('A', 'scenario', 'EPS grew 20% a year for five years while sales were flat. What should you ask?', 'Can margins keep rising?', ['Nothing at all', 'Why is the logo blue?', 'Who is the auditor’s friend?'], 'Growth without sales relies on margins and buybacks, which have limits.'),
    q('A', 'scenario', 'A firm borrows heavily to buy back shares and lift EPS. What is the concern?', 'Growth funded by debt', ['Lower taxes for the company', 'Higher sales', 'No concern at all'], 'Debt-funded buybacks add risk and can’t continue forever.'),
    q('N', 'reasoning', 'Why is sales growth often the most lasting driver?', 'Margins and buybacks have limits', ['Sales never fall', 'It is required', 'It lowers taxes'], 'Margins can’t rise forever and buybacks need cash.'),
    q('N', 'reasoning', 'Why break EPS growth into its parts?', 'To judge if it can last', ['To hide the real growth figure', 'To set the price', 'It is always equal'], 'Knowing the drivers shows how dependable growth is.')
  ]
},
{
  title: 'Quality of Earnings Growth', level: 'Applied', minutes: 7,
  objectives: ['Tell high-quality growth from low-quality growth.', 'Spot one-off boosts to EPS.', 'Compare reported and adjusted EPS.'],
  intro: 'Not all EPS growth is equal. Growth from a business that is truly earning more is worth far more than growth from accounting choices, one-off gains or a lower tax bill that won’t last.',
  sections: [
    {h: 'High and low quality', blocks: [
      {p: '**High-quality growth** comes from the core business: more customers, better prices, lower costs that stick. It is backed by cash flow. **Low-quality growth** comes from things that won’t repeat or aren’t backed by cash, such as a one-off asset sale, a temporary tax benefit, or changes in accounting estimates.'},
      {table: {head: ['Fictional firm: Selby Group', 'Year 1', 'Year 2'], rows: [['Reported EPS', '$1.50', '$2.10'], ['One-off gain per share (land sale)', '$0.00', '$0.45'], ['EPS from the core business', '$1.50', '$1.65']]}}
    ]},
    {h: 'Reported and adjusted EPS', blocks: [
      {p: 'Selby’s reported EPS rose 40%, but core EPS rose only 10%. Many companies also publish **adjusted EPS**, which removes items they consider unusual. This can be helpful, as with Selby’s land sale, but some firms remove costs that recur every year, such as restructuring charges, to make results look better.'},
      {p: 'A good habit: compare reported and adjusted EPS over several years. If the gap is small and the removed items are truly rare, adjusted figures are useful. If big “one-off” costs appear every year, treat them as normal costs. Also check that operating cash flow grows roughly in line with earnings.'},
      chk('Selby’s core EPS went from $1.50 to $1.65. What was the core growth?', '10%', ['40%', '15%', '1.5%'], ['40% is the reported growth including the land sale.', '15% is the dollar change in cents.', '1.5% moves the decimal point.'], 'Core growth: (1.65 − 1.50) ÷ 1.50 = 10%, far less than the reported 40%.')
    ]}
  ],
  terms: [['High-quality growth', 'Growth from the core business, backed by cash.'], ['Adjusted EPS', 'EPS with items the company considers unusual removed.'], ['One-off gain', 'A profit that won’t repeat, such as an asset sale.']],
  recap: ['Core, cash-backed growth is high quality.', 'One-off gains inflate reported growth.', 'Check that “unusual” items are truly rare.'],
  sources: [SRC.finStatements, SRC.read10k],
  quiz: [
    q('F', 'concept', 'What is high-quality earnings growth?', 'Core growth backed by cash', ['Growth from a land sale', 'Growth from a tax trick', 'Any growth at all'], 'Lasting growth comes from the core business and turns into cash.'),
    q('F', 'concept', 'What does adjusted EPS remove?', 'Items called unusual', ['All of the firm’s costs', 'All sales', 'All taxes'], 'Firms exclude items they view as one-off from adjusted EPS.'),
    c('A', 'Reported EPS is $2.10, including a $0.45 one-off gain. What is core EPS?', 'diff', [2.1, 0.45], 'usd2', [2.55, 0.45, 1.5], ok => `Subtract the one-off gain: $2.10 − $0.45 = ${ok}.`),
    c('A', 'Reported EPS rose from $1.50 to $2.10. What is the reported growth?', 'pctChange', [1.5, 2.1], 'pct1', [60, 28.6, 10], ok => `Change ÷ last year: (2.10 − 1.50) ÷ 1.50 = ${ok}.`),
    q('A', 'scenario', 'A firm removes “restructuring costs” from adjusted EPS every year. What is fair?', 'Treat them as normal costs', ['Ignore them forever', 'Assume fraud', 'Add them to sales'], 'Costs that recur yearly are part of running the business.'),
    q('A', 'scenario', 'EPS rose 15% because the tax rate fell for one year. How lasting is it?', 'Probably not lasting', ['Permanent', 'Guaranteed to double', 'It is core growth'], 'A temporary tax benefit won’t repeat in future years.'),
    q('N', 'reasoning', 'Why compare reported and adjusted EPS over years?', 'To see if adjustments recur', ['They are always identical figures', 'To raise EPS', 'To lower taxes'], 'Repeated “one-offs” show adjusted EPS may flatter results.'),
    q('N', 'reasoning', 'Why should cash flow grow with earnings?', 'It confirms real earnings', ['Cash is optional for a business', 'It lowers debt', 'It sets prices'], 'Earnings backed by cash are more trustworthy.')
  ]
},
{
  title: 'Buybacks, Issuance and EPS', level: 'Applied', minutes: 7,
  objectives: ['Show how share count changes EPS.', 'Explain dilution from stock awards.', 'Judge whether buybacks create value.'],
  intro: 'The number of shares rarely stays still. Companies buy back shares, issue new ones, and hand shares to employees as pay. Each change shifts EPS even when profit is unchanged.',
  sections: [
    {h: 'Share count moves EPS', blocks: [
      {p: 'A **buyback** reduces the number of shares, so the same profit is split among fewer owners and EPS rises. **Issuing** new shares, whether to raise money, buy another company or pay employees, increases the count and lowers EPS unless profit rises enough to make up for it.'},
      {table: {head: ['Fictional firm: Tamsin Software', 'Year 1', 'Year 2'], rows: [['Net income', '$100M', '$100M'], ['Shares bought back', '—', '−3M'], ['New shares for employee pay', '—', '+5M'], ['Shares at year end', '50M', '52M'], ['EPS', '$2.00', '$1.92']]}}
    ]},
    {h: 'Do buybacks create value?', blocks: [
      {p: 'Tamsin bought back shares, yet its share count still rose because it gave even more shares to staff. This is common at technology companies. Check the net change in shares, not just the buyback headline.'},
      {p: 'Buybacks create value for remaining owners mainly when shares are bought below their worth and paid for with spare cash. Buying at very high prices, or with borrowed money, can destroy value even though EPS rises. A useful test: has the share count actually fallen over five years, and was the price paid sensible?'},
      chk('Tamsin bought back 3M shares and issued 5M for pay. What is the net change in shares?', '+2M', ['−3M', '+8M', '−2M'], ['−3M counts only the buyback.', '+8M adds both as increases.', '−2M gets the direction wrong.'], 'Net change: −3M + 5M = +2M shares, so EPS falls despite the buyback.')
    ]}
  ],
  terms: [['Buyback', 'A company purchasing its own shares, reducing the count.'], ['Stock-based pay', 'Paying employees with shares or rights to shares.'], ['Net share change', 'Shares issued minus shares bought back.']],
  recap: ['Buybacks raise EPS; new shares lower it.', 'Check the net change, not the headline.', 'Buybacks add value only at sensible prices.'],
  sources: [SRC.finStatements, SRC.read10k],
  quiz: [
    q('F', 'concept', 'What does a buyback do to the share count?', 'Reduces it', ['Increases it', 'Doubles it', 'No change'], 'The company buys its own shares, so fewer remain.'),
    q('F', 'concept', 'How does paying staff in shares affect EPS?', 'It can lower EPS', ['It always raises EPS', 'No effect ever', 'It raises sales'], 'New shares spread the same profit more thinly across owners.'),
    c('A', 'Profit is $100 million and shares fall from 50 million to 47 million. What is the new EPS?', 'eps', [100, 47], 'usd2', [2, 0.47, 2.2], ok => `Divide profit by shares: $100M ÷ 47M = ${ok}.`),
    c('A', 'Shares fell from 50 million to 45 million over five years. What is the percent change?', 'pctChange', [50, 45], 'pct1', [-5, 11.1, -11.1], ok => `Change ÷ starting count: (45 − 50) ÷ 50 = ${ok}.`),
    q('A', 'scenario', 'A firm announces big buybacks, but its share count rises each year. Why?', 'More shares issued as pay', ['Buybacks add shares', 'Shares split daily', 'Profit fell'], 'Shares issued as staff pay can outweigh the shares bought back.'),
    q('A', 'scenario', 'A firm buys back shares at a record high using new debt. What is the risk?', 'Overpaying with borrowed money', ['None at all', 'Lower taxes', 'Higher sales'], 'Paying too much with debt can destroy owner value.'),
    q('N', 'reasoning', 'Why can EPS rise while value falls?', 'Buybacks at too high prices', ['EPS always tracks value exactly', 'Taxes fall', 'Sales rise'], 'Overpaying lifts EPS but hands value to sellers.'),
    q('N', 'reasoning', 'Why check the five-year share count?', 'It shows the real trend', ['Share counts never change at all', 'It sets the price', 'It lowers costs'], 'A falling count over years shows buybacks truly outpaced issuance.')
  ]
},
{
  title: 'Estimates and Surprises', level: 'Applied', minutes: 7,
  objectives: ['Explain analyst estimates.', 'Calculate an earnings surprise.', 'Understand why prices react to surprises.'],
  intro: 'Before a company reports, professional analysts publish forecasts of its EPS. When the actual result differs, the share price often jumps or drops. Understanding this helps explain sudden moves around earnings day.',
  sections: [
    {h: 'Estimates and the consensus', blocks: [
      {p: 'Analysts at banks and research firms forecast a company’s EPS. The average of their forecasts is often called the **consensus estimate**. An **earnings surprise** is the difference between actual EPS and that consensus. A result above the estimate is a beat; below it is a miss.'},
      {table: {head: ['Fictional firm: Ravel Retail', 'EPS'], rows: [['Consensus estimate', '$1.20'], ['Actual EPS', '$1.32'], ['Surprise', '+$0.12 (+10%)']]}}
    ]},
    {h: 'Why prices react', blocks: [
      {p: 'Prices tend to reflect what investors already expect. So a firm can report strong growth and still see its shares fall if results were below expectations. The reverse also happens: a weak result that beats very low expectations can lift the price.'},
      {p: 'Managers’ comments about the next quarter, called **guidance**, often move prices more than the result itself. For long-term investors, one quarter’s surprise matters less than the multi-year trend in earnings. Remember that analysts’ estimates are forecasts, not facts, and can be wrong in either direction. Estimates also change in the weeks before a report, so the target can move.'},
      chk('Ravel’s estimate was $1.20 and actual EPS $1.32. What is the surprise in percent?', '+10%', ['+12%', '−10%', '+9.1%'], ['+12% uses cents, not percent of the estimate.', 'A result above the estimate is positive.', '+9.1% divides by actual, not the estimate.'], 'Surprise ÷ estimate: (1.32 − 1.20) ÷ 1.20 = +10%.')
    ]}
  ],
  terms: [['Consensus estimate', 'The average of analysts’ EPS forecasts.'], ['Earnings surprise', 'Actual EPS minus the consensus estimate.'], ['Guidance', 'Managers’ forecasts for coming periods.']],
  recap: ['Analysts forecast EPS; the average is the consensus.', 'Beats and misses can move prices sharply.', 'Long-term trends matter more than one quarter.'],
  sources: [SRC.finStatements, SRC.stocks],
  quiz: [
    q('F', 'concept', 'What is a consensus estimate?', 'Average analyst EPS forecast', ['The CEO’s salary for the year', 'Last year’s EPS', 'A tax figure'], 'It is the average of analysts’ forecasts.'),
    q('F', 'concept', 'What is an earnings miss?', 'Actual EPS below estimate', ['Actual EPS above the estimate', 'No report at all', 'A dividend cut'], 'A miss means results came in under forecasts.'),
    c('A', 'The estimate is $0.80 and actual EPS is $0.72. What is the surprise in percent?', 'pctChange', [0.8, 0.72], 'pct1', [-8, 11.1, 10], ok => `Surprise ÷ estimate: (0.72 − 0.80) ÷ 0.80 = ${ok}.`),
    c('A', 'The estimate is $2.50 and actual EPS is $2.75. What is the surprise in percent?', 'pctChange', [2.5, 2.75], 'pct1', [25, 9.1, -10], ok => `Surprise ÷ estimate: (2.75 − 2.50) ÷ 2.50 = ${ok}.`),
    q('A', 'scenario', 'EPS grew 20%, but investors expected 30%. The shares fall. Why?', 'Results missed expectations', ['Growth is bad', 'Taxes rose', 'Shares split'], 'Prices reflect expectations, so a shortfall can cause a drop.'),
    q('A', 'scenario', 'Results beat estimates, but managers cut guidance. What might happen?', 'Shares may fall', ['Shares must rise', 'Nothing at all', 'Shares double'], 'Weaker forecasts often matter more than the past quarter.'),
    q('N', 'reasoning', 'Why can a weak result lift a share price?', 'It beat low expectations', ['Weak results always help', 'Prices ignore news', 'Taxes fell'], 'If expectations were very low, any beat can be good news.'),
    q('N', 'reasoning', 'Why focus on multi-year trends rather than one surprise?', 'One quarter is noisy', ['Trends never matter to prices', 'Surprises are fake', 'It sets the price'], 'Long-term value depends on lasting growth, not one result.')
  ]
},
{
  title: 'Projecting Future EPS', level: 'Analytical', minutes: 7,
  objectives: ['Project EPS with a growth rate.', 'Use more than one scenario.', 'Explain why projections fade with time.'],
  intro: 'To judge what a share might be worth, you need a view on future earnings. A simple projection applies a growth rate to today’s EPS. The trick is choosing sensible rates and admitting how uncertain they are.',
  sections: [
    {h: 'A simple projection', blocks: [
      {p: 'To **project** EPS, grow today’s EPS at an assumed yearly rate. At 10% a year, EPS of $2.00 becomes $2.20 after one year and about $3.22 after five, because growth compounds. Base your rate on past growth, the sources of that growth, and the industry’s outlook.'},
      {table: {head: ['Scenario (fictional: Arden Foods, EPS $2.00)', 'Yearly growth', 'EPS in 5 years'], rows: [['Cautious', '4%', '$2.43'], ['Middle', '8%', '$2.94'], ['Hopeful', '12%', '$3.52']]}}
    ]},
    {h: 'Scenarios and humility', blocks: [
      {p: 'Using three **scenarios** reminds you that the future is a range, not a single number. If the shares only make sense in the hopeful case, the price is asking a lot.'},
      {p: 'Projections get less reliable the further out they go. Very high growth rarely lasts, because big companies find it harder to grow fast, and rivals copy success. A common approach is to assume growth slows toward the economy’s long-run pace over time. Revisit projections each year as real results arrive, and note which scenario reality is tracking. If results keep landing near the cautious case, the hopeful case deserves less weight.'},
      chk('EPS is $2.00 and grows 8% a year. What is EPS after one year?', '$2.16', ['$2.08', '$2.80', '$1.84'], ['$2.08 adds 8 cents instead of 8%.', '$2.80 adds 80 cents.', '$1.84 subtracts the growth.'], 'Grow by 8% by multiplying by 1.08: $2.00 × 1.08 = $2.16.')
    ]}
  ],
  terms: [['Projection', 'An estimate of a future figure based on assumptions.'], ['Scenario', 'One possible future, such as cautious or hopeful.'], ['Fade', 'High growth slowing over time toward normal.']],
  recap: ['Project EPS by compounding an assumed rate.', 'Use cautious, middle and hopeful scenarios.', 'Expect high growth to fade over time.'],
  sources: [SRC.finStatements, SRC.stocks],
  quiz: [
    q('F', 'concept', 'What does a projection do?', 'Estimates a future figure', ['Reports last year’s results', 'Sets the price', 'Pays a dividend'], 'Projections apply assumptions to estimate future numbers.'),
    q('F', 'concept', 'Why use several scenarios?', 'The future is a range', ['One is always right', 'It is required by law', 'To raise EPS'], 'Scenarios show how results change under different assumptions.'),
    c('A', 'EPS is $2.00 and grows 10% a year. What is EPS after 5 years?', 'fv', [2, 0.1, 5], 'usd2', [3, 2.5, 2.2], ok => `Compound for five years: $2.00 × 1.10⁵ = ${ok}.`),
    c('A', 'EPS is $3.00 and grows 4% a year. What is EPS after 3 years?', 'fv', [3, 0.04, 3], 'usd2', [3.36, 3.12, 4.2], ok => `Compound for three years: $3.00 × 1.04³ = ${ok}.`),
    q('A', 'scenario', 'A share only looks fair if EPS grows 25% a year for ten years. What does that suggest?', 'The price asks a lot', ['It is a clear bargain today', 'Growth is certain', 'Risk is zero'], 'Needing the hopeful case to justify a price leaves no room for error.'),
    q('A', 'scenario', 'After two years, actual EPS tracks your cautious scenario. What should you do?', 'Update your view', ['Ignore it', 'Raise all forecasts', 'Delete the model'], 'Real results should reshape your projections.'),
    q('N', 'reasoning', 'Why does very high growth usually fade?', 'Size and rivals slow it', ['Growth always speeds up over time', 'It is illegal', 'Taxes fall'], 'Bigger firms grow more slowly, and rivals copy success.'),
    q('N', 'reasoning', 'Why are far-off projections less reliable?', 'Errors compound over time', ['They are always exactly right', 'They ignore growth', 'They set prices'], 'Small mistakes in the rate grow large over many years.')
  ]
},
{
  title: 'Uneven and Cyclical Earnings', level: 'Analytical', minutes: 7,
  objectives: ['Recognize cyclical earnings.', 'Use average earnings across a cycle.', 'Avoid buying at the peak of a cycle.'],
  intro: 'Some companies earn a lot in good years and very little in bad ones. Judging them by a single year’s EPS can be badly misleading. Looking across a whole cycle gives a fairer picture.',
  sections: [
    {h: 'Cyclical earnings', blocks: [
      {p: '**Cyclical** companies have earnings that rise and fall with the economy or with prices for what they sell. Examples include car makers, airlines, steel producers and home builders. Their EPS can swing from large profits to losses within a few years.'},
      {table: {head: ['Fictional firm: Ironvale Steel', 'EPS'], rows: [['Year 1', '$1.00'], ['Year 2', '$3.50'], ['Year 3', '$5.00'], ['Year 4', '$0.50'], ['Year 5', '$2.00'], ['Five-year average', '$2.40']]}}
    ]},
    {h: 'Using normal earnings', blocks: [
      {p: 'A fairer view of a cyclical firm uses **normalized earnings**: a typical level across good and bad years, such as a five-year average. Ironvale’s average is $2.40, far below its $5.00 peak.'},
      {p: 'The danger is buying at the peak. When earnings are at a record, a cyclical share can look cheap compared with that year’s EPS, but the earnings are likely to fall. The opposite can happen at the bottom: shares look expensive compared with tiny EPS just before a recovery. Compare price with normalized earnings, not with the latest year alone. Five to ten years usually covers at least one full cycle.'},
      chk('Ironvale’s EPS over five years was $1.00, $3.50, $5.00, $0.50 and $2.00. What is the average?', '$2.40', ['$5.00', '$12.00', '$2.00'], ['$5.00 is the peak year only.', '$12.00 is the five-year total, not the average.', '$2.00 is just the latest year.'], 'Add the five years ($12.00) and divide by 5 to get $2.40.')
    ]}
  ],
  terms: [['Cyclical company', 'A firm whose earnings rise and fall with the economy.'], ['Normalized earnings', 'A typical earnings level across good and bad years.'], ['Peak earnings', 'The highest earnings in a cycle.']],
  recap: ['Cyclical earnings swing widely.', 'Use an average across the cycle.', 'Beware shares that look cheap on peak earnings.'],
  sources: [SRC.finStatements, SRC.stocks],
  quiz: [
    q('F', 'concept', 'What is a cyclical company?', 'Earnings swing with the economy', ['Earnings never change', 'It sells bicycles only', 'It has no debt'], 'Cyclical firms see profits rise and fall with economic conditions.'),
    q('F', 'concept', 'What are normalized earnings?', 'A typical level over a cycle', ['The single best peak year', 'The worst year', 'Next year’s guess'], 'They smooth good and bad years into a fair typical level.'),
    c('A', 'EPS over four years was $2, $4, $6 and $0. What is the average?', 'weighted', [[[1, 2], [1, 4], [1, 6], [1, 0]]], 'usd2', [6, 12, 2], ok => `Add the years and divide by 4: (2 + 4 + 6 + 0) ÷ 4 = ${ok}.`),
    c('A', 'EPS fell from a $5.00 peak to $0.50. What is the percent change?', 'pctChange', [5, 0.5], 'pct1', [-50, -10, 900], ok => `Change ÷ peak: (0.50 − 5.00) ÷ 5.00 = ${ok}.`),
    q('A', 'scenario', 'A steel maker looks very cheap on record EPS. What is the risk?', 'Earnings may be at a peak', ['No risk at all', 'EPS must rise', 'Debt disappears'], 'Peak earnings tend to fall, making the share less cheap than it looks.'),
    q('A', 'scenario', 'A car maker earns almost nothing in a recession, so it looks pricey. What might be true?', 'It may be near the bottom', ['It is always overpriced', 'EPS can’t recover', 'It has no cycle'], 'Shares can look expensive on tiny EPS just before a recovery.'),
    q('N', 'reasoning', 'Why use a multi-year average for cyclical firms?', 'One year can mislead badly', ['Averages are always exact', 'It lowers taxes', 'It is required'], 'Peaks and troughs distort any single year.'),
    q('N', 'reasoning', 'Why can buying at peak earnings disappoint?', 'Earnings are likely to fall', ['Earnings always rise', 'Prices never change', 'Taxes fall'], 'Cycles turn, and peak profits usually shrink.')
  ]
},
{
  title: 'An Earnings Growth Review', level: 'Analytical', minutes: 7,
  objectives: ['Combine growth measures in one review.', 'Apply it to two fictional firms.', 'Write a balanced verdict on earnings growth.'],
  intro: 'Bring the unit together. A short review of earnings growth looks at how fast EPS has grown, where the growth came from, how reliable it is, and what is reasonable to expect next.',
  sections: [
    {h: 'Five checks', blocks: [
      {p: 'Review: 1) Five-year EPS CAGR. 2) Sources: sales, margin or share count. 3) Quality: one-offs, adjusted versus reported, cash backing. 4) Steadiness: is the business cyclical? 5) Outlook: cautious, middle and hopeful projections.'},
      {table: {head: ['Check', 'Fictional: Arden Foods', 'Fictional: Selby Group'], rows: [['5-year EPS CAGR', '9%', '14%'], ['Main sources', 'Sales and margin', 'Land sales and buybacks'], ['Quality', 'Cash-backed, few adjustments', 'Large yearly “one-offs”'], ['Steadiness', 'Steady', 'Uneven'], ['Middle projection', '8% a year', '5% a year']]}}
    ]},
    {h: 'From review to verdict', blocks: [
      {p: 'Selby has grown faster, but much of its growth came from asset sales and buybacks, with large recurring “one-offs.” Arden has grown more slowly but from its core business, backed by cash. Many careful investors would trust Arden’s 9% more than Selby’s 14%.'},
      {p: 'A balanced verdict on Arden: “Arden has grown EPS about 9% a year from rising sales and margins, backed by cash. Growth near 8% seems reasonable, though a slowdown in food spending is a risk.” A verdict like this doesn’t say whether to buy; that depends on price, covered in the next units on valuation ratios.'},
      chk('Arden grew 9% a year from its core; Selby 14% from asset sales. Which growth is more dependable?', 'Arden’s', ['Selby’s', 'They are equal', 'Neither has grown'], ['Selby’s growth relies on sources that won’t repeat.', 'Their quality differs greatly.', 'Both grew EPS over five years.'], 'Core, cash-backed growth is more likely to continue than one-off gains.')
    ]}
  ],
  terms: [['Earnings review', 'A structured look at EPS growth and its quality.'], ['Core growth', 'Growth from the main business, not one-offs.'], ['Verdict', 'A short, balanced conclusion from your review.']],
  recap: ['Check rate, sources, quality, steadiness and outlook.', 'Slower, cleaner growth can beat faster, messier growth.', 'A growth verdict is not a price verdict.'],
  sources: [SRC.finStatements, SRC.read10k, SRC.finraStatements],
  quiz: [
    q('F', 'concept', 'What does an earnings review start with?', 'EPS growth over years', ['The logo and brand colors', 'The share chart', 'A rumor'], 'It begins with how fast EPS has grown over time.'),
    q('F', 'concept', 'Does a growth verdict tell you to buy?', 'No, price matters too', ['Yes, it always means buy now', 'Only for banks', 'Only in a boom'], 'Whether to buy also depends on the price you pay.'),
    c('A', 'EPS grew from $2.00 to $3.08 over 5 years. What is the CAGR?', 'cagr', [2, 3.08, 5], 'pct1', [54, 10.8, 15.4], ok => `The steady rate that turns $2.00 into $3.08 in 5 years is ${ok} a year.`),
    c('A', 'EPS grew from $1.50 to $2.89 over 5 years. What is the CAGR?', 'cagr', [1.5, 2.89, 5], 'pct1', [92.7, 18.5, 27.8], ok => `The steady rate that turns $1.50 into $2.89 in 5 years is ${ok} a year.`),
    q('A', 'scenario', 'A firm grew EPS fast, mostly from one-off land sales. How would you rate the growth?', 'Low quality', ['High quality', 'Core growth', 'Guaranteed'], 'One-off gains don’t show lasting business growth.'),
    q('A', 'scenario', 'Two firms both grew EPS 10% a year; one had wild swings. Which is easier to project?', 'The steady one', ['The swinging one', 'They are equal', 'Neither'], 'Steady results make future projections more reliable.'),
    q('N', 'reasoning', 'Why can slower growth be worth more than faster growth?', 'It may be more dependable', ['Slower is always better', 'Faster is illegal', 'It lowers taxes'], 'Clean, lasting growth is worth more than growth that won’t repeat.'),
    q('N', 'reasoning', 'Why end a review with a projection range?', 'To set sensible expectations', ['To guarantee your future returns', 'To set the price', 'To hide risk'], 'A range shows what is reasonable without pretending to certainty.')
  ]
}
];

const exam = [
  x(1, 'F', 'concept', 'What does EPS tell a shareholder?', 'Profit for each share', ['Total sales for the whole year', 'Debt per year', 'Number of staff'], 'EPS divides net income by shares to show each slice of profit.'),
  xc(1, 'A', 'Net income is $45 million and there are 15 million shares. What is EPS?', 'eps', [45, 15], 'usd2', [0.33, 60, 30], ok => `Divide net income by shares: $45M ÷ 15M = ${ok}.`),
  xc(2, 'A', 'EPS rose from $3.00 to $3.45. What is the year-over-year growth?', 'pctChange', [3, 3.45], 'pct1', [45, 13, 0.5], ok => `Change ÷ last year: (3.45 − 3.00) ÷ 3.00 = ${ok}.`),
  x(2, 'N', 'reasoning', 'Why can 200% EPS growth be less impressive than it sounds?', 'It may be from a low base', ['It is always fake', 'Growth never matters', 'EPS is secret'], 'Recovering from a bad year can create huge but hollow growth.'),
  xc(3, 'A', 'EPS grew from $4.00 to $6.00 over 4 years. What is the CAGR?', 'cagr', [4, 6, 4], 'pct1', [12.5, 50, 8.4], ok => `The steady rate that turns $4.00 into $6.00 in 4 years is ${ok} a year.`),
  x(3, 'F', 'concept', 'Why is CAGR fairer than a simple average of growth?', 'It reflects compounding', ['It ignores falls', 'It is always higher', 'It uses one year'], 'CAGR gives the true steady rate, accounting for ups and downs.'),
  x(4, 'A', 'scenario', 'EPS grew 15% while sales grew 2%. What likely drove most of it?', 'Margins and buybacks', ['Sales growth alone', 'More shares issued', 'Higher taxes paid this year'], 'Growth far above sales must come from margins or fewer shares.'),
  x(4, 'N', 'reasoning', 'Why can’t margin expansion drive growth forever?', 'Margins have a ceiling', ['Margins always rise', 'Sales are fixed', 'It is illegal'], 'A business can only keep so much of each sale as profit.'),
  xc(5, 'A', 'Reported EPS is $3.00, including a $0.60 one-off gain. What is core EPS?', 'diff', [3, 0.6], 'usd2', [3.6, 0.6, 5], ok => `Subtract the one-off gain: $3.00 − $0.60 = ${ok}.`),
  x(5, 'F', 'concept', 'What makes earnings growth high quality?', 'Core, cash-backed growth', ['One-off asset sales', 'A temporary tax cut', 'Lower share count only'], 'Lasting growth comes from the main business and turns into cash.'),
  xc(6, 'A', 'A firm buys back 4 million shares and issues 6 million to staff. What is the net change in millions?', 'sum', [-4, 6], 'int', [10, -2, -10], ok => `Net change: −4 + 6 = +${ok} million shares, so the count rises.`),
  x(6, 'A', 'scenario', 'A firm’s EPS rises after buybacks paid for with heavy new debt. What’s the concern?', 'Risk rises with the debt', ['No concern', 'Lower taxes', 'Sales double'], 'Debt-funded buybacks lift EPS while making the firm more fragile.'),
  x(7, 'F', 'concept', 'What is an earnings beat?', 'Actual EPS above estimate', ['Actual EPS below the estimate', 'A dividend cut', 'A share split'], 'A beat means results topped analysts’ average forecast.'),
  x(7, 'N', 'reasoning', 'Why can shares fall on strong growth?', 'Expectations were higher', ['Growth is bad', 'Prices ignore news', 'Taxes rose'], 'Prices reflect expectations, so falling short can hurt.'),
  xc(8, 'A', 'EPS is $1.50 and grows 6% a year. What is EPS after 4 years?', 'fv', [1.5, 0.06, 4], 'usd2', [1.86, 1.59, 2.1], ok => `Compound for four years: $1.50 × 1.06⁴ = ${ok}.`),
  x(8, 'A', 'scenario', 'A share only makes sense in your hopeful scenario. What does that suggest?', 'Little room for error', ['A clear bargain at today’s price', 'Certain gains', 'No risk'], 'Relying on the best case means disappointment is likely.'),
  x(9, 'F', 'concept', 'Which business is most likely cyclical?', 'A steel producer', ['A water utility', 'A grocery chain', 'A toothpaste maker'], 'Steel demand and prices swing with the economy.'),
  x(9, 'N', 'reasoning', 'Why can a cyclical share look cheap at the worst time?', 'EPS is at a peak', ['EPS is at a low', 'Debt is zero', 'Taxes fall'], 'Peak earnings make the price look low just before profits fall.'),
  x(10, 'A', 'scenario', 'Firm A grew EPS 8% from its core; Firm B 12% from one-offs. Which growth is more dependable?', 'Firm A', ['Firm B', 'Equal', 'Neither'], 'Core growth is more likely to continue than one-off gains.'),
  x(10, 'N', 'reasoning', 'Why is an earnings review not a buy signal on its own?', 'Price still matters', ['Growth is irrelevant', 'Reviews are fake', 'It sets the price'], 'Even great growth can be overpriced, so value must be checked too.')
];

module.exports = {unit: 31, tier: 'compact', status: 'complete', title: 'Earnings Per Share and Earnings Growth', lessons, exam, sources: SRC};
