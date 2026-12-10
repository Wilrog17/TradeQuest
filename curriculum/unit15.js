/* Unit 15: ETFs and Mutual Funds (compact tier).
   Facts checked 2026-12-10:
   - Mutual funds generally must calculate net asset value (NAV) at least once every business day, typically after the
     major U.S. exchanges close; investors buy and redeem at the next calculated NAV (SEC; Investor.gov).
   - ETF shares trade on exchanges throughout the day at market prices, which may be above or below NAV (Investor.gov).
   - Fund costs include ongoing expenses (the expense ratio) and, for some funds, sales loads and other fees
     (Investor.gov fees bulletin).
   - Money market funds are not FDIC insured (FINRA).
   Fund names, returns and fees in examples are fictional. Growth examples assume steady returns, which funds do not
   deliver. */
const {pick} = require('./sources');
const {q, x, c, xc, chk} = require('./compact');
const SRC = pick('mf', 'etf', 'nav', 'fundFees', 'mmFunds', 'alloc', 'guide', 'compound', 'bonds', 'notInsured');

const lessons = [
{
  title: 'What an Investment Fund Is', level: 'Foundational', minutes: 8,
  objectives: ['Explain how a fund pools money.', 'Describe the benefits of funds.', 'Name the people and documents behind a fund.'],
  intro: 'Buying dozens or hundreds of stocks and bonds one at a time is costly and slow. Investment funds solve this by pooling money from many investors into one portfolio. For many people, funds are the main way they invest.',
  sections: [
    {h: 'Pooling money', blocks: [
      {p: 'An **investment fund** collects money from many investors and invests it in a portfolio of securities, such as stocks, bonds or both. Each investor owns **fund shares**, which represent a slice of the whole portfolio. If the portfolio rises 5%, each share’s value rises about 5%, before costs. A professional **investment adviser** manages the fund according to its stated objective, and a board oversees it on behalf of shareholders.'},
      {p: 'Funds offer **diversification** (one purchase can hold hundreds of securities), **professional management**, and **convenience**: record-keeping, reinvested dividends and easy buying and selling. Shares can often be bought in small amounts, which makes broad diversification possible even for beginners.'}
    ]},
    {h: 'What funds do not do', blocks: [
      {p: 'A fund does not remove market risk: a stock fund falls when stocks fall. Funds charge fees that reduce returns. And funds sold at banks are not bank deposits and are not FDIC insured. Every fund publishes a **prospectus** that explains its objective, strategy, risks, past performance and costs; reading it is the best way to know what you are buying.'},
      {table: {head: ['Benefit', 'Limit to remember'], rows: [['Diversification in one purchase', 'Still falls with its market'], ['Professional management', 'Charges ongoing fees'], ['Easy to buy and sell', 'Not FDIC insured'], ['Small minimums', 'Results not guaranteed']]}},
      chk('A stock fund holds 500 companies. The whole stock market falls 15%. What most likely happens to the fund?', 'It falls too', ['It is protected', 'It rises 15%', 'It is FDIC insured'], ['Diversification reduces company risk, not market-wide risk.', 'A fund of stocks follows stocks down in a broad fall.', 'Investment funds are not FDIC insured.'], 'A fund holding many stocks still moves with the market as a whole.')
    ]}
  ],
  terms: [['Investment fund', 'A pooled portfolio owned by many investors.'], ['Fund share', 'A unit of ownership in a fund’s portfolio.'], ['Prospectus', 'A fund’s official document on objective, risks and costs.']],
  recap: ['Funds pool money into one diversified portfolio.', 'They offer diversification, management and convenience.', 'They still carry market risk and fees, and are not FDIC insured.'],
  sources: [SRC.mf, SRC.notInsured],
  quiz: [
    q('F', 'concept', 'What does a fund share represent?', 'A slice of the portfolio', ['A bank deposit', 'A loan to the adviser', 'A tax credit'], 'Each share is a proportional piece of the fund’s holdings.'),
    q('F', 'concept', 'Which document explains a fund’s objective, risks and costs?', 'The prospectus', ['A W-2', 'A credit report', 'A bank statement'], 'The prospectus is the fund’s official description for investors.'),
    q('F', 'concept', 'Who manages a fund’s investments?', 'An investment adviser', ['The SEC', 'The FDIC', 'Each shareholder'], 'A professional adviser runs the portfolio according to the fund’s objective.'),
    q('A', 'scenario', 'Mia has $500 and wants exposure to hundreds of companies. What fits?', 'A diversified fund', ['One stock', 'A single bond', 'A savings account'], 'A fund lets a small amount spread across many holdings.'),
    q('A', 'scenario', 'A bank sells Leo a mutual fund. What is true about FDIC coverage?', 'It is not covered', ['It is fully covered', 'Half is covered', 'Only gains are covered'], 'Funds are investments, not deposits, even when sold at banks.'),
    q('A', 'scenario', 'A fund’s portfolio rises 8% and its costs are 0.5%. About what do shareholders earn?', 'About 7.5%', ['About 8.5%', 'Exactly 8%', 'About 0.5%'], 'Fund costs come out of returns, so shareholders get less than the portfolio’s gain.'),
    q('N', 'reasoning', 'Why do funds make diversification easier for small investors?', 'One share, many holdings', ['Funds never fall', 'Funds are insured', 'Funds pay fixed rates'], 'Pooling money lets each investor own a slice of a large portfolio.'),
    q('N', 'reasoning', 'Why read a prospectus before buying a fund?', 'To know risks and costs', ['It sets the price', 'It is a tax form', 'It guarantees returns'], 'It describes what the fund invests in, how risky it is and what it charges.')
  ]
},
{
  title: 'Net Asset Value', level: 'Foundational', minutes: 8,
  objectives: ['Calculate a fund’s net asset value per share.', 'Explain when mutual fund NAV is calculated.', 'Interpret changes in NAV.'],
  intro: 'A fund’s value per share is not set by buyers and sellers the way a stock’s price is. For mutual funds it comes from a calculation called net asset value, which adds up everything the fund owns and divides it among the shares.',
  sections: [
    {h: 'Calculating NAV', blocks: [
      {p: '**Net asset value (NAV)** is a fund’s total assets minus its liabilities. **NAV per share** divides that by the number of shares outstanding. Mutual funds generally must calculate NAV at least once every business day, typically after the major U.S. exchanges close, using the closing prices of the securities they hold. When prices of the holdings rise, NAV rises; when the fund pays out dividends or capital gains to shareholders, NAV falls by the amount paid.'},
      {calc: {title: 'Worked example: NAV per share (fictional)', given: ['Assets: $205 million in securities and cash. Liabilities: $5 million. Shares: 10 million.'], steps: ['Net assets: 205 − 5 = $200 million.', 'NAV per share: 200,000,000 ÷ 10,000,000 = $20.00.'], result: 'Each fund share is worth $20.00 at today’s close.'}}
    ]},
    {h: 'Reading NAV', blocks: [
      {p: 'A higher NAV does not make a fund “expensive” or a lower one “cheap”: NAV just reflects how many shares exist and what the holdings are worth. Two funds holding the same stocks could have NAVs of $10 and $100. What matters is the percent change in NAV plus distributions, which together give total return, and the costs you pay.'},
      chk('Fund A has a NAV of $12 and Fund B $85, holding similar stocks. Which is cheaper?', 'Neither, by NAV alone', ['Fund A', 'Fund B', 'The newer fund'], ['A low NAV only reflects share count, not value.', 'A high NAV does not mean worse value.', 'Age says nothing about value.'], 'NAV level reflects share count and history; compare returns and costs instead.')
    ]}
  ],
  terms: [['Net asset value (NAV)', 'A fund’s assets minus its liabilities.'], ['NAV per share', 'Net assets divided by shares outstanding.'], ['Distribution', 'A payout of a fund’s dividends or gains to shareholders.']],
  recap: ['NAV per share = (assets − liabilities) ÷ shares.', 'Mutual funds calculate NAV each business day after the close.', 'NAV level alone does not show value or cheapness.'],
  sources: [SRC.nav, SRC.mf],
  quiz: [
    q('F', 'concept', 'How is a fund’s NAV per share found?', 'Net assets ÷ shares', ['Price ÷ earnings', 'Fees ÷ assets', 'Shares ÷ assets'], 'Subtract liabilities from assets, then divide by shares outstanding.'),
    q('F', 'concept', 'When do mutual funds typically calculate NAV?', 'After the market closes', ['Every second', 'Once a year', 'Only at launch'], 'Mutual funds price once each business day, usually after exchanges close.'),
    c('A', 'A fund has $510 million in assets, $10 million in liabilities and 25 million shares. What is NAV per share?', 'ratio', [500000000, 25000000], 'usd2', [20.4, 2.5, 25], ok => `Net assets are 510 − 10 = $500 million; 500 ÷ 25 million shares = ${ok}.`),
    c('A', 'A fund’s NAV goes from $40.00 to $41.80 over a year with no distributions. What is the percent change?', 'pctChange', [40, 41.8], 'pct1', [1.8, 41.8, 4.3], ok => `Divide the $1.80 gain by $40: 1.80 ÷ 40 = ${ok}.`),
    q('A', 'scenario', 'A fund pays a $1.50 distribution per share. What happens to its NAV?', 'It drops about $1.50', ['It rises $1.50', 'It doubles', 'It is unchanged'], 'Cash paid out leaves the fund, lowering NAV by about the amount paid.'),
    q('A', 'scenario', 'The stocks a fund holds rise 2% today. About how does NAV change?', 'Up about 2%', ['Down 2%', 'Unchanged', 'Up 20%'], 'NAV follows the value of the fund’s holdings.'),
    q('N', 'reasoning', 'Why isn’t a $10 NAV fund cheaper than a $100 NAV fund?', 'NAV reflects share count', ['Lower NAVs always rise', 'Higher NAVs are insured', 'NAV sets fees'], 'The per-share number depends on how many shares exist, not on value.'),
    q('N', 'reasoning', 'Why does NAV fall after a distribution?', 'Cash leaves the fund', ['Fees doubled', 'The market crashed', 'Shares were cancelled'], 'Paying out dividends or gains reduces the fund’s assets.')
  ]
},
{
  title: 'How Mutual Funds Work', level: 'Foundational', minutes: 9,
  objectives: ['Explain how mutual fund orders are priced.', 'Describe share classes and minimums.', 'Know how distributions are handled.'],
  intro: 'Mutual funds are one of the oldest and most common ways to invest, especially in retirement plans. They work differently from stocks: you buy from and sell to the fund itself, once a day, at its net asset value.',
  sections: [
    {h: 'Buying and selling', blocks: [
      {p: 'A **mutual fund** is an open-end fund: it issues new shares when investors buy and redeems shares when they sell. Orders are priced at the **next NAV calculated** after the order is received, a rule called **forward pricing**. If you place an order at 11 a.m., you get that day’s closing NAV; after the cutoff, you get the next day’s. You never know the exact price when you place the order, and you cannot trade during the day at changing prices.'},
      {p: 'Many funds have a **minimum initial investment**, though some have low or no minimums. Some offer several **share classes** of the same portfolio with different fees, for example one with an upfront sales charge and one with higher ongoing fees.'}
    ]},
    {h: 'Distributions', blocks: [
      {p: 'Mutual funds pass along the dividends and interest they earn and the net capital gains they realize by selling securities. These **distributions** can be paid in cash or reinvested in more shares. In a taxable account, distributions are generally taxable in the year paid even if reinvested, and even if you did not sell any shares. In retirement accounts, they are not taxed each year.'},
      {table: {head: ['Feature', 'Mutual fund'], rows: [['Who you trade with', 'The fund itself'], ['Price you get', 'The next calculated NAV'], ['When orders price', 'Once a day, after the close'], ['Distributions', 'Cash or reinvested; often taxable in taxable accounts']]}},
      chk('Ana places a mutual fund buy order at 10:30 a.m. ET on a business day. What price does she get?', 'That day’s closing NAV', ['The 10:30 a.m. price', 'Yesterday’s NAV', 'A price she chooses'], ['Mutual funds do not price during the day.', 'Forward pricing uses the next NAV, not the last one.', 'Mutual fund buyers cannot set a limit price.'], 'Orders receive the next NAV calculated after the order, usually that day’s close.')
    ]}
  ],
  terms: [['Open-end fund', 'A fund that issues and redeems shares on demand.'], ['Forward pricing', 'Pricing orders at the next calculated NAV.'], ['Share class', 'A version of a fund with its own fee structure.']],
  recap: ['Mutual funds trade with the fund at the next NAV.', 'Orders price once a day after the close.', 'Distributions may be taxable even when reinvested.'],
  sources: [SRC.mf, SRC.nav],
  quiz: [
    q('F', 'concept', 'With whom do you trade when you buy mutual fund shares?', 'The fund itself', ['Another investor', 'The exchange floor', 'The SEC'], 'Open-end funds issue new shares to buyers and redeem shares from sellers.'),
    q('F', 'concept', 'What is forward pricing?', 'Pricing at the next NAV', ['Pricing at last year’s NAV', 'Choosing your own price', 'Pricing at the open'], 'Orders get the next NAV calculated after they are received.'),
    q('F', 'concept', 'Which describes a mutual fund share class?', 'Same holdings, own fees', ['A different portfolio', 'A tax bracket', 'A trading hour'], 'Share classes hold the same investments but charge differently.'),
    c('A', 'You invest $3,000 in a mutual fund at a NAV of $25. How many shares do you get?', 'ratio', [3000, 25], 'num1', [75, 1200, 300], ok => `Divide the amount by the NAV: 3,000 ÷ 25 = ${ok} shares.`),
    q('A', 'scenario', 'Kai wants to sell a mutual fund at noon at the exact price he sees. Can he?', 'No, he gets the close', ['Yes, at noon’s price', 'Yes, at any limit', 'Only on Fridays'], 'Mutual funds price once a day; he gets that day’s closing NAV.'),
    q('A', 'scenario', 'In a taxable account, Bo reinvests a fund’s capital gain distribution. Is it taxable this year?', 'Generally yes', ['Never', 'Only if sold', 'Only in 30 years'], 'Distributions are generally taxable when paid, even if reinvested.'),
    q('N', 'reasoning', 'Why can’t mutual fund investors trade at intraday prices?', 'NAV is set once daily', ['Funds are illegal to trade', 'Exchanges block them', 'Prices are secret'], 'The fund calculates one price per day from closing values.'),
    q('N', 'reasoning', 'Why might the same fund offer several share classes?', 'To suit different buyers', ['To hold different stocks', 'To avoid regulation', 'To change NAV'], 'Different fee setups suit different investment sizes and holding periods.')
  ]
},
{
  title: 'How ETFs Work', level: 'Foundational', minutes: 9,
  objectives: ['Explain how ETFs trade on exchanges.', 'Describe premiums and discounts to NAV.', 'Compare ETF trading costs.'],
  intro: 'Exchange-traded funds look like mutual funds on the inside but trade like stocks on the outside. That combination has made them hugely popular, and it brings a few new details worth knowing before you place an order.',
  sections: [
    {h: 'Funds that trade like stocks', blocks: [
      {p: 'An **exchange-traded fund (ETF)** holds a portfolio, often tracking an index, but its shares trade on stock exchanges throughout the day. You buy from and sell to other investors through a broker, at market prices that change during the day. You can use market and limit orders, just as with stocks. Most investors trade existing ETF shares; large firms called authorized participants create and redeem shares in big blocks with the fund, which helps keep the market price close to the value of the holdings.'},
      {p: 'An ETF’s market price can be slightly above its NAV, a **premium**, or below it, a **discount**. For large, heavily traded ETFs holding liquid securities, the gap is usually tiny. For thinly traded ETFs or those holding hard-to-trade assets, gaps and bid-ask spreads can be wider, especially in volatile markets.'}
    ]},
    {h: 'ETF costs', blocks: [
      {p: 'ETFs charge an expense ratio like mutual funds. Trading also costs the bid-ask spread and any commission your broker charges. Using limit orders and trading during regular hours helps control the price you pay. Many brokers let you buy fractional ETF shares, so the share price need not limit how much you invest.'},
      {calc: {title: 'Worked example: a premium (fictional)', given: ['An ETF’s NAV is $50.00 and it trades at $50.10.'], steps: ['Premium: 50.10 − 50.00 = $0.10.', 'As a percent of NAV: 0.10 ÷ 50.00 = 0.2%.'], result: 'Buyers pay 0.2% more than the holdings are worth at that moment.'}},
      chk('Where do most investors buy and sell ETF shares?', 'On an exchange', ['Directly from the fund at NAV', 'At a bank teller window', 'Through the SEC'], ['Most investors trade with other investors; only large firms deal with the fund.', 'Banks may sell funds, but ETF shares trade on exchanges.', 'The SEC regulates funds; it does not sell shares.'], 'ETF shares trade on stock exchanges at market prices through a broker.')
    ]}
  ],
  terms: [['Exchange-traded fund (ETF)', 'A fund whose shares trade on exchanges during the day.'], ['Premium', 'Market price above NAV.'], ['Discount', 'Market price below NAV.']],
  recap: ['ETFs trade like stocks at changing market prices.', 'Prices can be slightly above or below NAV.', 'Costs include expense ratios plus spreads.'],
  sources: [SRC.etf, SRC.nav],
  quiz: [
    q('F', 'concept', 'When can ETF shares be traded?', 'Throughout the trading day', ['Once after the close', 'Only on Mondays', 'Only at launch'], 'ETFs trade on exchanges whenever the market is open.'),
    q('F', 'concept', 'What is it called when an ETF trades below its NAV?', 'A discount', ['A premium', 'A dividend', 'A split'], 'A market price under NAV is a discount; above NAV is a premium.'),
    c('A', 'An ETF’s NAV is $80.00 and it trades at $79.60. What is the discount as a percent of NAV?', 'pctChange', [80, 79.6], 'pct1', [0.4, -4, 0.5], ok => `Divide the change by NAV: (79.60 − 80.00) ÷ 80.00 = ${ok}.`),
    c('A', 'You buy 12 ETF shares at $150.25. What is the cost before fees?', 'product', [12, 150.25], 'usd2', [162.25, 1250, 150.25], ok => `Multiply shares by price: 12 × 150.25 = ${ok}.`),
    q('A', 'scenario', 'Mo wants to buy an ETF but pay no more than $42.10. Which order fits?', 'A limit order', ['A market order', 'A mutual fund order', 'A stop order'], 'A limit order caps the price, just as with stocks.'),
    q('A', 'scenario', 'A thinly traded ETF shows a wide spread during a volatile morning. What should a buyer expect?', 'Higher trading cost', ['No cost at all', 'Guaranteed NAV', 'A free share'], 'Wide spreads mean paying more above the holdings’ value.'),
    q('N', 'reasoning', 'Why do large ETFs usually trade close to NAV?', 'Creations and redemptions', ['Laws fix the price', 'NAV changes hourly', 'They never trade'], 'Authorized participants can profit from gaps, which pulls price toward NAV.'),
    q('N', 'reasoning', 'Why can an ETF’s spread matter more than its expense ratio for frequent traders?', 'They pay it every trade', ['Spreads are yearly', 'Expense ratios are zero', 'Spreads are refunded'], 'Each round trip costs the spread, which adds up with frequent trading.')
  ]
},
{
  title: 'Mutual Funds and ETFs Compared', level: 'Analytical', minutes: 8,
  objectives: ['Compare mutual funds and ETFs side by side.', 'Choose a structure for a situation.', 'Recognize when the difference matters little.'],
  intro: 'Mutual funds and ETFs often hold the same kinds of investments. The differences are mostly about how you trade, what it costs and how taxes work. For many long-term investors, the choice between them matters less than costs and the investments inside.',
  sections: [
    {h: 'Side by side', blocks: [
      {table: {head: ['Feature', 'Mutual fund', 'ETF'], rows: [['How you trade', 'With the fund', 'With other investors on an exchange'], ['Price', 'Next NAV, once a day', 'Market price, all day'], ['Order types', 'Dollar amount at NAV', 'Market, limit and others'], ['Minimums', 'Sometimes required', 'Usually one share or a fraction'], ['Trading costs', 'Possible loads or fees', 'Spread and any commission'], ['Automatic investing', 'Often easy', 'Depends on the broker']]}},
      {p: 'ETFs are often more **tax-efficient** in taxable accounts, because their structure usually lets them pass out fewer capital gains distributions, though this varies by fund. Mutual funds make it easy to invest exact dollar amounts automatically, which suits regular saving, and they are common in workplace retirement plans.'}
    ]},
    {h: 'What matters most', blocks: [
      {p: 'For a long-term investor, the biggest factors are usually the fund’s strategy, its diversification and its total costs, not its structure. An index mutual fund and an index ETF tracking the same index with similar costs should produce similar results over time. In a retirement account, tax efficiency matters less because distributions are not taxed each year. Choose the structure that fits how you invest, then focus on keeping costs low.'},
      chk('Which is an advantage ETFs often have in a taxable account?', 'Fewer gains distributions', ['Guaranteed returns', 'FDIC insurance', 'No spreads ever'], ['No fund structure guarantees returns.', 'Neither ETFs nor mutual funds are FDIC insured.', 'ETFs always have a bid-ask spread.'], 'ETF structure often lets them distribute fewer capital gains, which can reduce taxes.')
    ]}
  ],
  terms: [['Tax efficiency', 'How little tax a fund causes its holders each year.'], ['Automatic investing', 'Scheduled purchases of a fixed dollar amount.'], ['Structure', 'How a fund is set up and traded.']],
  recap: ['Mutual funds price once daily; ETFs trade all day.', 'ETFs are often more tax-efficient in taxable accounts.', 'Costs and strategy usually matter more than structure.'],
  sources: [SRC.etf, SRC.mf],
  quiz: [
    q('F', 'concept', 'Which can be bought with a limit order during the day?', 'An ETF', ['A mutual fund', 'A CD', 'A savings bond'], 'ETFs trade like stocks, so limit orders work.'),
    q('F', 'concept', 'Which is more common in workplace 401(k) menus?', 'Mutual funds', ['Individual bonds', 'Options', 'Futures'], 'Many retirement plans offer mutual funds as their main choices.'),
    q('A', 'scenario', 'Sue wants to invest exactly $250 automatically each month. Which is often easiest?', 'A mutual fund', ['A single stock', 'An options contract', 'A paper bond'], 'Mutual funds take exact dollar amounts and automatic plans easily.'),
    q('A', 'scenario', 'Raj invests in a taxable account and wants fewer yearly capital gain payouts. Which often helps?', 'An ETF', ['A high-turnover active fund', 'A load fund', 'A stock tip'], 'ETF structure often limits capital gains distributions.'),
    q('A', 'scenario', 'An index ETF and an index mutual fund track the same index at the same cost. What should their results be?', 'Very similar', ['Wildly different', 'Opposite', 'Always zero'], 'Same holdings and costs lead to similar long-run returns.'),
    c('A', 'An ETF costs 0.05% and a similar mutual fund 0.20% on $30,000. How much more does the fund cost a year?', 'feeCost', [30000, 0.15], 'usd', [15, 60, 450], ok => `The gap is 0.15%: 0.15% × 30,000 = ${ok} a year.`),
    q('N', 'reasoning', 'Why does tax efficiency matter less inside an IRA?', 'No yearly tax on payouts', ['IRAs ban funds', 'IRAs pay no returns', 'Taxes are doubled'], 'Retirement accounts shelter yearly distributions from tax.'),
    q('N', 'reasoning', 'Why do costs and strategy usually matter more than structure?', 'They drive long-run results', ['Structure sets returns', 'Costs never compound', 'Strategy is fixed by law'], 'What the fund holds and what it charges shape returns more than how it trades.')
  ]
},
{
  title: 'Fund Costs: Expense Ratios, Loads and Fees', level: 'Analytical', minutes: 9,
  objectives: ['Calculate expense ratio costs.', 'Explain sales loads and other fees.', 'Find fees in fund documents.'],
  intro: 'Every fund has costs, and they come straight out of your return. Some are obvious, like a sales charge when you buy; others are quiet, like a yearly expense ratio deducted from the fund. Knowing where to look saves real money.',
  sections: [
    {h: 'Types of costs', blocks: [
      {p: 'The **expense ratio** is the yearly cost of running the fund as a percentage of its assets, covering management and other operating costs. It is deducted from the fund, so you never see a bill, but it lowers your return. Some mutual funds charge **sales loads**: a **front-end load** taken from your purchase, or a **back-end load** (deferred sales charge) when you sell. Some charge **12b-1 fees** for marketing and distribution, included in the expense ratio, and some charge account or redemption fees.'},
      {calc: {title: 'Worked example: a front-end load (fictional)', given: ['You invest $10,000 in a fund with a 5% front-end load and a 0.80% expense ratio.'], steps: ['Load: 5% × 10,000 = $500.', 'Amount invested: 10,000 − 500 = $9,500.', 'First-year expenses: 0.80% × 9,500 = $76.'], result: 'Only $9,500 goes to work, and $76 more is deducted over the first year.'}}
    ]},
    {h: 'Finding and comparing fees', blocks: [
      {p: 'Every prospectus has a **fee table** near the front showing loads, the expense ratio and an example of costs over several years. Compare similar funds on their total costs. Low-cost index funds may charge a few hundredths of a percent a year, while some actively managed funds charge 1% or more. A higher fee is worth paying only if it reliably buys something valuable, which is hard to know in advance.'},
      chk('Where in a prospectus can you find a fund’s loads and expense ratio?', 'The fee table', ['The cover photo', 'The auditor’s signature', 'The index of terms'], ['Pictures do not show costs.', 'The auditor’s signature confirms an audit, not fees.', 'An index of terms lists words, not costs.'], 'The fee table near the front lists loads, ongoing expenses and an example of costs.')
    ]}
  ],
  terms: [['Expense ratio', 'Yearly fund operating costs as a percent of assets.'], ['Sales load', 'A sales charge paid when buying or selling some funds.'], ['Fee table', 'The prospectus section that lists a fund’s costs.']],
  recap: ['Expense ratios are deducted yearly from the fund.', 'Loads reduce the amount invested or the amount received.', 'Compare funds using the prospectus fee table.'],
  sources: [SRC.fundFees, SRC.mf],
  quiz: [
    q('F', 'concept', 'How is a fund’s expense ratio paid?', 'Deducted from fund assets', ['Billed monthly by mail', 'Paid to the IRS', 'Charged only at sale'], 'Operating costs are taken from the fund, lowering its returns.'),
    q('F', 'concept', 'When is a front-end load charged?', 'When you buy', ['When you sell', 'Every month', 'Never'], 'A front-end load is taken from your purchase amount.'),
    c('A', 'A $25,000 holding is in a fund with a 0.65% expense ratio. What is the yearly cost?', 'feeCost', [25000, 0.65], 'usd', [1625, 65, 16250], ok => `Multiply the balance by the ratio: 0.65% × 25,000 = ${ok} a year.`),
    c('A', 'You invest $6,000 with a 5.75% front-end load. How much is actually invested?', 'diff', [6000, 345], 'usd', [6345, 5425, 345], ok => `The load is 5.75% × 6,000 = $345, leaving ${ok} invested.`),
    c('A', 'A $100,000 balance pays 1.00% a year versus 0.05%. How much more does the higher-cost fund charge yearly?', 'feeCost', [100000, 0.95], 'usd', [1000, 50, 9500], ok => `The gap is 0.95%: 0.95% × 100,000 = ${ok} a year.`),
    q('A', 'scenario', 'A fund charges a back-end load that shrinks each year you hold it. When is it charged?', 'When you sell', ['When you buy', 'Every quarter', 'On dividends'], 'A deferred sales charge applies at redemption, often falling over time.'),
    q('N', 'reasoning', 'Why are expense ratios easy to overlook?', 'No bill is sent', ['They are illegal to show', 'They are always zero', 'They are refunded'], 'They come out of the fund quietly, so investors never pay them directly.'),
    q('N', 'reasoning', 'When might paying a higher fee make sense?', 'If it buys real value', ['Always', 'Never under any case', 'When returns are guaranteed'], 'A higher fee needs a reliable benefit, which is hard to identify in advance.')
  ]
},
{
  title: 'How Fees Compound Over Time', level: 'Analytical', minutes: 9,
  objectives: ['Estimate the long-run cost of fees.', 'Compare funds by after-fee growth.', 'Explain why small fee differences matter.'],
  intro: 'A 1% fee sounds small, but it is taken every year from a growing balance, and the money removed can no longer compound for you. Over decades, fee differences that look tiny can add up to a large share of your final balance.',
  sections: [
    {h: 'Fees compound too', blocks: [
      {p: 'Because fees are a percentage of your balance, they grow as your balance grows. Each year’s fee also removes money that would have earned future returns. A simple way to see the effect is to subtract the fee from the yearly return and compound the difference. The bigger the balance and the longer the time, the larger the gap.'},
      {calc: {title: 'Worked example: $10,000 for 30 years (fictional, steady returns)', given: ['Portfolio return before fees: 7% a year. Fund A fee: 0.10%. Fund B fee: 1.00%.'], steps: ['Fund A: 10,000 × 1.069^30 ≈ $74,017.', 'Fund B: 10,000 × 1.06^30 ≈ $57,435.', 'Difference: 74,017 − 57,435 ≈ $16,582.'], result: 'The 0.9-point fee gap costs about $16,582, more than the original investment.'}}
    ]},
    {h: 'Using this in choices', blocks: [
      {p: 'When comparing funds with similar holdings, lower costs are one of the few reliable predictors of better results for investors. That is a major reason low-cost index funds became popular. This does not mean the cheapest fund is always best, since strategy and diversification matter, but any extra cost needs a clear reason. Checking fees once can save thousands over a lifetime of investing.'},
      chk('Two funds earn the same 6% before fees. One charges 0.1%, the other 1.1%. Over 30 years, which ends with more?', 'The 0.1% fund', ['The 1.1% fund', 'They end the same', 'It cannot be known'], ['Higher fees leave less to compound.', 'A one-point yearly difference compounds into a large gap.', 'With identical returns before fees, the lower fee wins.'], 'The lower-cost fund keeps more of each year’s return, so it compounds to more.')
    ]}
  ],
  terms: [['Fee drag', 'The reduction in growth caused by fees over time.'], ['After-fee return', 'Return left after subtracting costs.'], ['Low-cost fund', 'A fund with a small expense ratio.']],
  recap: ['Fees are charged every year on a growing balance.', 'Subtract fees from returns and compound to see the effect.', 'Lower costs reliably help, all else equal.'],
  sources: [SRC.fundFees, SRC.compound],
  quiz: [
    q('F', 'concept', 'Why do fund fees grow over time?', 'They scale with balance', ['They are fixed dollars', 'They rise by law', 'They start at zero'], 'As the balance grows, the same percentage takes more dollars.'),
    q('F', 'concept', 'Which is one of the most reliable predictors of better fund results for investors?', 'Lower costs', ['A high NAV', 'A famous logo', 'Last year’s top return'], 'Costs come straight out of returns every year.'),
    c('A', '$20,000 grows 25 years at 6.95% after a low fee. About what is it worth?', 'fv', [20000, 0.0695, 25], 'usd', [54750, 80917, 47000], ok => `Compounding at 6.95%: 20,000 × 1.0695^25 ≈ ${ok}.`),
    c('A', '$20,000 grows 25 years at 5.75% after a high fee. About what is it worth?', 'fv', [20000, 0.0575, 25], 'usd', [48750, 107288, 60000], ok => `Compounding at 5.75%: 20,000 × 1.0575^25 ≈ ${ok}.`),
    c('A', '$50,000 grows 20 years at 6% after fees. About what is it worth?', 'fv', [50000, 0.06, 20], 'usd', [110000, 145888, 60000], ok => `Compounding at 6%: 50,000 × 1.06^20 ≈ ${ok}.`),
    q('A', 'data', 'Fund A ends at $107,288 and Fund B at $80,917 from the same start. What best explains the gap?', 'Different fees', ['Different NAVs', 'A stock split', 'A new ticker'], 'Same start and gross return: the fee difference compounds into the gap.'),
    q('N', 'reasoning', 'Why can a 1% fee cost more than 1% of your final balance?', 'Lost growth compounds', ['Fees double yearly', 'Taxes add to fees', 'Fees apply once'], 'Money taken each year can never earn returns in later years.'),
    q('N', 'reasoning', 'Why doesn’t the cheapest fund always win?', 'Strategy matters too', ['Cheap funds are illegal', 'Fees are irrelevant', 'Costs never compound'], 'A fund must also fit your goals and be well diversified.')
  ]
},
{
  title: 'Active and Index Funds', level: 'Analytical', minutes: 9,
  objectives: ['Distinguish active and index funds.', 'Explain why many active funds trail their benchmarks.', 'Weigh costs and turnover.'],
  intro: 'Some funds try to beat the market by picking investments; others simply try to match a market index. This choice shapes a fund’s costs, its trading and how its results compare with the market over time.',
  sections: [
    {h: 'Two approaches', blocks: [
      {p: 'An **actively managed fund** has managers who research and select securities, aiming to beat a **benchmark** index. An **index fund** holds the securities in an index, such as a broad stock market index, to match its return. Index funds usually have much lower expense ratios and lower **turnover** (how much of the portfolio is traded each year), which can also mean lower trading costs and fewer taxable distributions.'},
      {table: {head: ['Feature', 'Active fund', 'Index fund'], rows: [['Goal', 'Beat a benchmark', 'Match a benchmark'], ['Typical costs', 'Higher', 'Lower'], ['Turnover', 'Often higher', 'Usually low'], ['Result vs. index', 'May beat or trail', 'Slightly below, by about its costs']]}}
    ]},
    {h: 'The evidence and the trade-off', blocks: [
      {p: 'Beating the market consistently is hard, because the market’s price already reflects the views of many professionals and active funds must overcome their higher costs. Many studies have found that a majority of active funds trail their benchmarks over long periods, and that past winners often fail to stay on top. Some active funds do outperform, but identifying them in advance is difficult. Index funds accept market returns minus small costs, which is why many investors use them as a core holding. Unit 16 covers indexes in depth.'},
      chk('What is an index fund designed to do?', 'Match its index', ['Beat every fund', 'Avoid all losses', 'Pick hot stocks'], ['Index funds do not try to beat others.', 'An index fund falls when its index falls.', 'Picking stocks is what active funds do.'], 'An index fund holds the index’s securities to match its return, minus small costs.')
    ]}
  ],
  terms: [['Active fund', 'A fund whose managers pick investments to try to beat a benchmark.'], ['Index fund', 'A fund that tracks an index to match its return.'], ['Turnover', 'The share of a portfolio traded in a year.']],
  recap: ['Active funds aim to beat; index funds aim to match.', 'Index funds usually cost less and trade less.', 'Many active funds trail benchmarks over long periods.'],
  sources: [SRC.mf, SRC.fundFees, SRC.etf],
  quiz: [
    q('F', 'concept', 'What does an active fund manager try to do?', 'Beat a benchmark', ['Match an index', 'Avoid all trading', 'Hold only cash'], 'Active managers select securities aiming to outperform.'),
    q('F', 'concept', 'What does fund turnover measure?', 'How much is traded yearly', ['The fund’s age', 'The number of owners', 'The NAV level'], 'Turnover shows the share of holdings bought and sold in a year.'),
    c('A', 'The index returned 9.0% and an index fund charging 0.04% matched it before costs. About what did investors get?', 'diff', [9, 0.04], 'pct2', [9.04, 8.6, 0.04], ok => `Subtract the cost from the index return: 9.00 − 0.04 = ${ok}.`),
    c('A', 'An active fund earns 9.5% before a 1.2% expense ratio. What is its after-fee return?', 'diff', [9.5, 1.2], 'pct1', [10.7, 9.5, 1.2], ok => `Subtract the cost: 9.5 − 1.2 = ${ok}, below an index return of 9%.`),
    q('A', 'scenario', 'A fund topped the rankings last year. What does evidence suggest about next year?', 'It may not repeat', ['It must win again', 'It is guaranteed safe', 'It will double'], 'Past winners often fail to stay on top in later years.'),
    q('A', 'scenario', 'Ann wants low costs and market returns for her core holding. Which fits?', 'A broad index fund', ['A high-fee active fund', 'One hot stock', 'A sector bet'], 'Broad index funds deliver market returns at low cost.'),
    q('N', 'reasoning', 'Why do many active funds trail their benchmarks?', 'Higher costs to overcome', ['They are illegal', 'Indexes are rigged', 'They hold no stocks'], 'Higher fees and trading costs make outperformance harder after costs.'),
    q('N', 'reasoning', 'Why can high turnover hurt taxable investors?', 'More gains distributed', ['It lowers NAV to zero', 'It ends dividends', 'It is banned'], 'Frequent selling realizes gains that are passed to shareholders and taxed.')
  ]
},
{
  title: 'Kinds of Funds', level: 'Foundational', minutes: 8,
  objectives: ['Name the main categories of funds.', 'Match fund types to goals.', 'Explain money market funds’ role and limits.'],
  intro: 'There are thousands of funds, but most fit into a handful of categories by what they hold. Knowing the categories lets you match a fund to a goal and spot when a fund’s name sounds safer than it is.',
  sections: [
    {h: 'Main categories', blocks: [
      {p: '**Stock (equity) funds** invest in shares and aim for growth; they can be broad or focused on a size, style, sector or region. **Bond funds** hold bonds for income and stability, varying by issuer, credit quality and duration. **Balanced funds** hold both stocks and bonds in a set mix. **Target-date funds** shift from stocks toward bonds as a chosen year approaches. **Money market funds** hold very short-term, high-quality debt and aim to keep a stable value, but they are not FDIC insured and can lose money.'},
      {table: {head: ['Fund type', 'Main holdings', 'Typical goal'], rows: [['Stock fund', 'Shares of companies', 'Long-term growth'], ['Bond fund', 'Bonds', 'Income and stability'], ['Balanced fund', 'Stocks and bonds', 'Growth with less swing'], ['Target-date fund', 'Changing stock/bond mix', 'Retirement by a set year'], ['Money market fund', 'Very short-term debt', 'Parking cash']]}}
    ]},
    {h: 'Matching funds to goals', blocks: [
      {p: 'Long-term goals can use stock-heavy funds; near-term goals suit money market or short-term bond funds. A narrow sector or single-country fund adds concentration risk and is usually a small part of a portfolio, if used at all. Always look past the name to the holdings and risks in the prospectus.'},
      chk('Which fund type is designed to shift toward bonds as a chosen year nears?', 'A target-date fund', ['A sector stock fund', 'A money market fund', 'A high-yield bond fund'], ['A sector fund stays in its sector’s stocks.', 'A money market fund holds short-term debt throughout.', 'A high-yield fund holds lower-rated bonds throughout.'], 'Target-date funds follow a glide path that grows more conservative over time.')
    ]}
  ],
  terms: [['Balanced fund', 'A fund holding a set mix of stocks and bonds.'], ['Money market fund', 'A fund holding very short-term, high-quality debt.'], ['Sector fund', 'A fund focused on one industry.']],
  recap: ['Main types: stock, bond, balanced, target-date, money market.', 'Match the fund’s holdings to the goal’s time horizon.', 'Money market funds are not FDIC insured.'],
  sources: [SRC.mf, SRC.mmFunds, SRC.alloc],
  quiz: [
    q('F', 'concept', 'Which fund type holds very short-term, high-quality debt?', 'Money market fund', ['Stock fund', 'Sector fund', 'High-yield fund'], 'Money market funds hold short-term debt and aim for a stable value.'),
    q('F', 'concept', 'Are money market funds FDIC insured?', 'No', ['Yes, fully', 'Yes, up to half', 'Only at banks'], 'They are investments, not deposits, and can lose money.'),
    q('F', 'concept', 'Which fund holds a set mix of stocks and bonds?', 'A balanced fund', ['A sector fund', 'A money market fund', 'A single-stock fund'], 'Balanced funds combine stocks and bonds in one portfolio.'),
    q('A', 'scenario', 'Kim needs money for a car in eight months. Which fund type fits best?', 'Money market', ['Small-cap stock', 'Emerging markets', 'Technology sector'], 'Near-term money suits stable, short-term holdings.'),
    q('A', 'scenario', 'Dev, 25, saves for retirement in 40 years. Which is a reasonable core choice?', 'Diversified stock fund', ['Money market only', 'One sector fund', 'Short-term bonds only'], 'A long horizon can carry the swings of a diversified stock fund.'),
    c('A', 'A balanced fund is 60% stocks. On $15,000, how much is in stocks?', 'share', [15000, 60], 'usd', [6000, 900, 60], ok => `Multiply the total by the stock share: 60% × 15,000 = ${ok}.`),
    q('N', 'reasoning', 'Why should sector funds usually be a small part of a portfolio?', 'Concentration risk', ['They are insured', 'They never move', 'They pay fixed interest'], 'A single industry can fall sharply on one piece of news.'),
    q('N', 'reasoning', 'Why look past a fund’s name to its holdings?', 'Names can mislead', ['Names set prices', 'Holdings never matter', 'Names are guaranteed'], 'A reassuring name does not reveal the actual risks held.')
  ]
},
{
  title: 'Choosing and Reviewing a Fund', level: 'Analytical', minutes: 9,
  objectives: ['Use a checklist to evaluate a fund.', 'Read key facts on a fund fact sheet.', 'Review fund holdings over time.'],
  intro: 'Picking a fund is easier with a short checklist. By looking at the objective, holdings, costs, risks and fit with your goals, you can compare funds quickly and avoid choosing on a catchy name or last year’s returns.',
  sections: [
    {h: 'A fund checklist', blocks: [
      {list: ['**Objective and strategy**: what does the fund try to do, and how?', '**Holdings**: what does it actually own, and how many securities?', '**Costs**: expense ratio, loads, other fees.', '**Risk**: how much did it fall in bad years? What are the main risks in the prospectus?', '**Fit**: does it match your goal’s time horizon and your other holdings?', '**Structure**: mutual fund or ETF, and any minimums.']},
      {p: 'A one- or two-page **fact sheet** summarizes much of this: top holdings, sector and country weights, the expense ratio, assets and returns over several periods. Past performance is shown, but it does not predict future results, so weigh it less than costs and fit.'}
    ]},
    {h: 'Reviewing over time', blocks: [
      {p: 'Once a year, check that each fund still does what you bought it for, that costs have not risen, and that your overall mix is still on target. Watch for **overlap**: two funds that hold many of the same stocks add less diversification than their names suggest. Avoid switching funds just because of one bad year; switching often adds costs and can lock in losses.'},
      {calc: {title: 'Worked example: checking overlap (fictional)', given: ['Fund X holds 100 stocks; 70 of them are also in Fund Y.'], steps: ['Overlap share: 70 ÷ 100 = 70% of Fund X’s holdings.'], result: 'Owning both adds little diversification, since most holdings repeat.'}},
      chk('Which factor should usually weigh least when choosing a fund?', 'Last year’s return', ['Total costs', 'What it holds', 'Fit with your goal'], ['Costs reliably affect future results.', 'Holdings determine risk and return.', 'Fit decides whether the fund serves its purpose.'], 'One year’s performance says little about the future, unlike costs, holdings and fit.')
    ]}
  ],
  terms: [['Fact sheet', 'A short summary of a fund’s holdings, costs and returns.'], ['Overlap', 'Holdings shared by two funds.'], ['Benchmark', 'An index used to judge a fund’s results.']],
  recap: ['Check objective, holdings, costs, risk, fit and structure.', 'Past performance does not predict future results.', 'Review yearly and watch for overlap.'],
  sources: [SRC.mf, SRC.fundFees, SRC.guide],
  quiz: [
    q('F', 'concept', 'Which short document summarizes a fund’s top holdings and costs?', 'A fact sheet', ['A pay stub', 'A credit report', 'A trade ticket'], 'Fact sheets give a quick view of holdings, costs and returns.'),
    q('F', 'concept', 'What is fund overlap?', 'Holdings shared by funds', ['A fee refund', 'A double dividend', 'A tax credit'], 'Overlap means two funds own many of the same securities.'),
    c('A', 'Fund A holds 200 stocks, 150 of which are also in Fund B. What share of A overlaps?', 'pctOf', [150, 200], 'pct1', [50, 25, 133.3], ok => `Divide shared holdings by A’s total: 150 ÷ 200 = ${ok}.`),
    q('A', 'scenario', 'Two funds have similar holdings; one costs 0.9% and the other 0.1%. Which does the checklist favor?', 'The 0.1% fund', ['The 0.9% fund', 'Either equally', 'Neither ever'], 'With similar holdings, lower costs are the clearer advantage.'),
    q('A', 'scenario', 'Lee wants to sell a fund after one weak year though it still fits his plan. What is wise?', 'Review before switching', ['Sell at once', 'Buy three new funds', 'Stop investing'], 'One bad year alone is a weak reason to switch and add costs.'),
    q('A', 'scenario', 'A “Global Growth” fund is 90% U.S. tech stocks. What does the checklist catch?', 'The name misleads', ['Costs are zero', 'It is FDIC insured', 'It is a bond fund'], 'Checking holdings reveals concentration the name hides.'),
    q('N', 'reasoning', 'Why does owning two highly overlapping funds add little?', 'Most holdings repeat', ['They cancel each other', 'Fees disappear', 'Risk doubles automatically'], 'Repeated holdings give little extra diversification.'),
    q('N', 'reasoning', 'Why weigh costs more than past returns?', 'Costs persist; returns vary', ['Returns never vary', 'Costs are optional', 'Past returns are illegal'], 'Fees are charged every year, while past returns often fail to repeat.')
  ]
}
];

const exam = [
  x(1, 'F', 'concept', 'What does buying a fund share give you?', 'A slice of a portfolio', ['A bank deposit', 'A loan', 'A tax credit'], 'A fund share is a proportional piece of the fund’s holdings.'),
  x(1, 'N', 'reasoning', 'Why does a diversified stock fund still fall in a market decline?', 'Market risk remains', ['Funds are insured', 'Managers sell everything', 'NAV is fixed'], 'Diversification reduces company risk but not market-wide risk.'),
  xc(2, 'A', 'A fund has $330 million in assets, $30 million in liabilities and 12 million shares. What is NAV per share?', 'ratio', [300000000, 12000000], 'usd2', [27.5, 2.5, 30], ok => `Net assets are 330 − 30 = $300 million; ÷ 12 million shares = ${ok}.`),
  x(2, 'F', 'concept', 'When do mutual funds usually calculate NAV?', 'Daily, after the close', ['Every minute', 'Once a month', 'Only when buying'], 'Mutual funds price once each business day, typically after exchanges close.'),
  x(3, 'A', 'scenario', 'Jo places a mutual fund sell order at 1 p.m. ET. What price applies?', 'That day’s closing NAV', ['The 1 p.m. price', 'Last week’s NAV', 'A limit she sets'], 'Forward pricing gives the next NAV calculated after the order.'),
  x(3, 'F', 'concept', 'What does an open-end fund do when investors buy?', 'Issues new shares', ['Buys from other investors', 'Closes to new money', 'Pays a load to buyers'], 'Mutual funds create new shares for buyers and redeem shares from sellers.'),
  xc(4, 'A', 'An ETF’s NAV is $60.00 and it trades at $60.30. What is the premium as a percent of NAV?', 'pctChange', [60, 60.3], 'pct1', [0.3, 5, -0.5], ok => `Divide the change by NAV: 0.30 ÷ 60.00 = ${ok}.`),
  x(4, 'F', 'concept', 'How are ETF shares usually bought by individual investors?', 'On an exchange', ['From the fund at NAV', 'At the Treasury', 'From the SEC'], 'ETF shares trade on exchanges at market prices.'),
  x(5, 'A', 'scenario', 'Sam wants to set an exact purchase price during the day. Which structure allows it?', 'An ETF', ['A mutual fund', 'Both equally', 'Neither'], 'ETFs accept limit orders during trading hours.'),
  x(5, 'N', 'reasoning', 'Why do ETFs often cause fewer taxable distributions?', 'Fewer gains paid out', ['They pay no dividends', 'They are tax-exempt by law', 'They hold only cash'], 'ETF creation and redemption often lets them avoid distributing capital gains.'),
  xc(6, 'A', 'A $18,000 holding pays a 0.45% expense ratio. What is the yearly cost?', 'feeCost', [18000, 0.45], 'usd', [8100, 45, 810], ok => `Multiply the balance by the ratio: 0.45% × 18,000 = ${ok} a year.`),
  x(6, 'F', 'concept', 'Which fee is taken from your money when you first buy some funds?', 'A front-end load', ['A back-end load', 'A 12b-1 refund', 'A dividend'], 'Front-end loads reduce the amount actually invested.'),
  xc(7, 'A', '$10,000 grows 30 years at 6.9% after a low fee. About what is it worth?', 'fv', [10000, 0.069, 30], 'usd', [30700, 57435, 76123], ok => `Compounding at 6.9%: 10,000 × 1.069^30 ≈ ${ok}.`),
  x(7, 'N', 'reasoning', 'Why do small fee differences become large over decades?', 'Fees compound', ['Fees are one-time', 'Fees fall each year', 'Taxes cancel them'], 'Each year’s fee removes money that would have kept growing.'),
  x(8, 'F', 'concept', 'What is an index fund’s goal?', 'Match its index', ['Beat all funds', 'Avoid all losses', 'Pick winners'], 'Index funds track an index to match its return, minus small costs.'),
  x(8, 'A', 'data', 'Over 15 years, most active funds in a category trailed the index. What does this suggest?', 'Beating it is hard', ['Indexes are rigged', 'Active funds are illegal', 'Fees do not matter'], 'Higher costs and efficient prices make consistent outperformance difficult.'),
  x(9, 'A', 'scenario', 'Tia parks cash for three months in a money market fund. What should she know?', 'It is not FDIC insured', ['It is FDIC insured', 'It pays a fixed 10%', 'It cannot be sold'], 'Money market funds are investments that can lose value.'),
  x(9, 'F', 'concept', 'Which fund type grows more conservative as its target year nears?', 'Target-date', ['Sector', 'Money market', 'High-yield'], 'Target-date funds shift toward bonds over time.'),
  xc(10, 'A', 'Fund X holds 80 stocks, 60 also in Fund Y. What share of X overlaps?', 'pctOf', [60, 80], 'pct1', [133.3, 20, 60], ok => `Divide shared holdings by X’s total: 60 ÷ 80 = ${ok}.`),
  x(10, 'N', 'reasoning', 'Why weigh past performance less than costs when choosing a fund?', 'Returns often don’t repeat', ['Costs never matter', 'Past returns are guaranteed', 'Costs change daily'], 'Fees persist every year, while past winners often fade.')
];

module.exports = {unit: 14, tier: 'compact', status: 'complete', title: 'ETFs and Mutual Funds', lessons, exam, sources: SRC};
