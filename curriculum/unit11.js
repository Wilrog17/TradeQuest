/* Unit 11: How Financial Markets Work (compact tier).
   Facts checked 2026-12-10:
   - The SEC's mission is to protect investors; maintain fair, orderly and efficient markets; and facilitate capital
     formation (SEC, What We Do).
   - Most U.S. securities trades settle one business day after the trade date ("T+1") since May 28, 2024 (SEC investor
     bulletin).
   - A market maker is a firm that stands ready to buy or sell a stock at publicly quoted prices (Investor.gov glossary).
   - SIPC protects customers if a member brokerage fails; it does not protect against market losses (SIPC).
   Companies, prices and people in examples are fictional. TradeQuest's own market is a simulation. */
const {pick} = require('./sources');
const {q, x, c, xc, chk} = require('./compact');
const SRC = pick('intro', 'primarySecondary', 'exchangeGloss', 'marketMaker', 'brokerDealers', 'orders', 'secRole', 'secMission', 'sipc', 't1', 'stocks', 'bonds');

const lessons = [
{
  title: 'What a Financial Market Does', level: 'Foundational', minutes: 8,
  objectives: ['Define a financial market.', 'Explain how markets connect savers with borrowers and businesses.', 'Name the main jobs markets perform.'],
  intro: 'Every day, millions of people save money and millions of businesses and governments need money. Financial markets are the meeting places that connect the two, and how well they work affects jobs, prices and the growth of savings.',
  sections: [
    {h: 'Connecting savers and users of money', blocks: [
      {p: 'A **financial market** is any place, physical or electronic, where people buy and sell financial assets such as stocks, bonds and fund shares. On one side are savers and investors with money they do not need right now. On the other are businesses that want to build factories or hire workers, and governments that want to fund roads or schools. Markets let the second group raise money from the first, and let the first group earn a return for taking on risk.'},
      {p: 'Without markets, a company would have to find each lender or partner one at a time. Markets gather many buyers and sellers in one place, which makes raising and investing money faster, cheaper and more open.'}
    ]},
    {h: 'The main jobs of a market', blocks: [
      {table: {head: ['Job', 'What it means'], rows: [['Raising capital', 'Businesses and governments get money for projects'], ['Liquidity', 'Investors can sell when they need cash'], ['Price discovery', 'Buying and selling reveals what assets are worth'], ['Sharing risk', 'Risk is spread across many investors']]}},
      {p: 'These jobs support each other. Investors are more willing to fund a company if they know they can sell later, and prices set by many traders help everyone judge value. When markets work well, money tends to flow to the uses people value most.'},
      chk('A company sells new shares to build a factory. Which market job is that?', 'Raising capital', ['Price discovery', 'Liquidity', 'Sharing risk'], ['Price discovery is about learning what assets are worth, not funding projects.', 'Liquidity lets investors sell; here the company is raising money.', 'Risk is shared, but the main job here is getting money for the factory.'], 'Selling new shares brings money into the company to fund its plans, which is capital raising.')
    ]}
  ],
  terms: [['Financial market', 'A place where financial assets are bought and sold.'], ['Capital', 'Money used to build or grow a business or project.'], ['Price discovery', 'How trading reveals what an asset is worth.']],
  recap: ['Markets connect savers with businesses and governments that need money.', 'Key jobs: raising capital, liquidity, price discovery and sharing risk.', 'Well-working markets help money flow to valued uses.'],
  sources: [SRC.intro, SRC.secMission],
  quiz: [
    q('F', 'concept', 'In a financial market, who usually supplies the money?', 'Savers and investors', ['Only governments', 'Only banks’ own staff', 'Only foreign companies'], 'Savers and investors provide money in exchange for a possible return.'),
    q('F', 'concept', 'Which is an example of a financial asset traded in markets?', 'A bond', ['A haircut', 'A used sofa', 'A concert'], 'Stocks, bonds and fund shares are financial assets bought and sold in markets.'),
    q('F', 'concept', 'Which market job lets an investor sell shares when cash is needed?', 'Liquidity', ['Capital raising', 'Taxation', 'Insurance'], 'Liquidity means assets can be sold quickly at a fair price.'),
    q('A', 'scenario', 'A city sells bonds to pay for a new bridge. What is the market doing?', 'Raising capital', ['Setting tax rates', 'Insuring the bridge', 'Lending to investors'], 'Investors give money to the city now in exchange for interest and repayment later.'),
    q('A', 'scenario', 'Thousands of trades push a stock from $40 to $44 after good news. Which job is shown?', 'Price discovery', ['Capital raising', 'Deposit insurance', 'Budgeting'], 'Buyers and sellers reacting to news reveal a new view of the stock’s value.'),
    q('A', 'scenario', 'Why might an investor pay more for a share that is easy to sell?', 'It can become cash fast', ['It never loses value', 'It pays no fees ever', 'It is government insured'], 'Being able to sell quickly at a fair price is valuable, so investors may pay for it.'),
    q('N', 'reasoning', 'Why do markets make raising money cheaper for companies?', 'One place, many buyers', ['They remove all risk', 'Governments pay the costs', 'Investors must buy'], 'Reaching many buyers at once saves the time and cost of finding each investor separately.'),
    q('N', 'reasoning', 'Why does liquidity help companies raise capital?', 'Investors can exit later', ['It sets interest rates', 'It guarantees profits', 'It lowers taxes'], 'Investors are more willing to buy when they know they can sell later if needed.')
  ]
},
{
  title: 'Primary and Secondary Markets', level: 'Foundational', minutes: 8,
  objectives: ['Distinguish primary and secondary markets.', 'Explain who receives the money in each.', 'Describe why the secondary market matters to issuers.'],
  intro: 'When you buy a share of stock, your money might go to the company or to another investor. Which one depends on whether you are buying in the primary market or the secondary market, and the difference matters.',
  sections: [
    {h: 'New securities and existing ones', blocks: [
      {p: 'In the **primary market**, a company or government sells newly created securities to investors and receives the money. An **initial public offering (IPO)**, when a company first sells shares to the public, happens in the primary market, as does a new Treasury bond auction. The seller is the **issuer**.'},
      {p: 'In the **secondary market**, investors trade securities that already exist with each other. When you buy a share on a stock exchange, the money goes to the investor who sold it, not to the company. Most daily trading happens in the secondary market.'},
      {table: {head: ['', 'Primary market', 'Secondary market'], rows: [['What is sold', 'New securities', 'Existing securities'], ['Who gets the money', 'The issuer', 'The selling investor'], ['Example', 'An IPO or new bond sale', 'Buying shares on an exchange']]}}
    ]},
    {h: 'Why the secondary market matters', blocks: [
      {p: 'Even though issuers receive nothing from secondary trades, they depend on them. Investors buy new shares more readily when they know an active secondary market will let them sell later. Secondary prices also tell a company what investors think it is worth, which affects the price of any future share sale.'},
      chk('You buy 10 shares of a large company on an exchange. Who receives your money?', 'The investor who sold', ['The company itself', 'The exchange', 'The SEC'], ['The company is paid only when it sells new shares in the primary market.', 'The exchange runs the venue and may charge fees, but does not own the shares.', 'The SEC regulates markets; it is not part of the trade.'], 'Exchange trades are secondary-market trades between investors, so the seller is paid.')
    ]}
  ],
  terms: [['Primary market', 'Where new securities are sold by issuers.'], ['Secondary market', 'Where investors trade existing securities with each other.'], ['Issuer', 'The company or government that creates and sells a security.']],
  recap: ['Primary market: new securities; the issuer is paid.', 'Secondary market: existing securities; the selling investor is paid.', 'Active secondary trading makes new issues easier to sell.'],
  sources: [SRC.primarySecondary, SRC.stocks],
  quiz: [
    q('F', 'concept', 'In an IPO, who receives the money from the shares sold?', 'The issuing company', ['Earlier investors only', 'The exchange', 'The buyer’s bank'], 'An IPO is a primary-market sale, so the money goes to the issuer.'),
    q('F', 'concept', 'Where does most daily stock trading take place?', 'The secondary market', ['The primary market', 'The Federal Reserve', 'Bank branches'], 'Investors trading existing shares among themselves make up most daily volume.'),
    q('F', 'concept', 'A government auctioning newly created bonds is using which market?', 'Primary', ['Secondary', 'Foreign exchange', 'Black market'], 'New securities sold by an issuer are primary-market sales.'),
    q('A', 'scenario', 'Jia sells shares she bought last year to Omar on an exchange. Which market is this?', 'Secondary', ['Primary', 'An IPO', 'A bond auction'], 'Two investors trading existing shares is a secondary-market trade.'),
    q('A', 'scenario', 'A company’s shares fall 20% on an exchange. Does the company lose that cash directly?', 'No, investors bear it', ['Yes, it must repay buyers', 'Yes, the exchange bills it', 'Only if it is profitable'], 'Secondary price drops change investors’ holdings; the company’s cash is not taken.'),
    q('A', 'scenario', 'A firm with a high share price plans to sell more shares. How does that price help?', 'It can raise more per share', ['It owes less tax', 'It skips SEC rules', 'It must sell fewer'], 'Secondary prices guide the price of new shares, so a higher price raises more money.'),
    q('N', 'reasoning', 'Why would investors hesitate to buy an IPO with no secondary market?', 'They could not easily sell', ['IPOs are illegal', 'Prices would be fixed', 'Dividends would stop'], 'Without a place to sell later, the investment would be hard to turn back into cash.'),
    q('N', 'reasoning', 'Why do companies care about secondary prices they are not paid from?', 'They guide later sales', ['They receive every trade', 'Prices set their taxes', 'The SEC requires profits'], 'Secondary prices signal value and set the terms for any later sale of shares.')
  ]
},
{
  title: 'The Main Kinds of Financial Markets', level: 'Foundational', minutes: 9,
  objectives: ['Name the main kinds of financial markets.', 'Match common assets to their markets.', 'Explain why markets are linked.'],
  intro: 'News reports talk about “the market” as if there were only one. In fact there are many markets, each trading different assets for different purposes, and changes in one often ripple into the others.',
  sections: [
    {h: 'A map of markets', blocks: [
      {table: {head: ['Market', 'What trades there', 'Typical use'], rows: [['Stock (equity)', 'Shares of companies', 'Ownership and growth'], ['Bond (fixed income)', 'Loans to governments and companies', 'Interest income'], ['Money market', 'Very short-term debt', 'Parking cash safely'], ['Foreign exchange', 'Currencies', 'Trade and travel'], ['Commodities', 'Oil, metals, crops', 'Business inputs'], ['Derivatives', 'Contracts based on other assets', 'Hedging or speculation']]}},
      {p: 'The **stock market** lets investors own pieces of companies. The **bond market** is where governments and companies borrow by selling bonds. The **money market** handles very short-term borrowing, such as Treasury bills. In the **foreign exchange** market, one currency is traded for another. **Commodity** markets trade raw materials, and **derivatives** such as options and futures are contracts whose value depends on another asset.'}
    ]},
    {h: 'Markets are connected', blocks: [
      {p: 'A change in interest rates moves bond prices, which affects how attractive stocks look. A stronger dollar changes the cost of imports and the profits of exporters. Oil prices affect airline and shipping stocks. Because of these links, investors watch several markets, not just the one they invest in. Later units cover each market in depth.'},
      chk('A Treasury bill that matures in 3 months is traded mainly in which market?', 'The money market', ['The stock market', 'The commodity market', 'The foreign exchange market'], ['Stocks are ownership shares, not short-term government debt.', 'Commodity markets trade raw materials, not government debt.', 'Foreign exchange trades currencies, not short-term debt.'], 'Very short-term debt such as Treasury bills trades in the money market.')
    ]}
  ],
  terms: [['Equity', 'Ownership in a company, usually through shares.'], ['Fixed income', 'Investments such as bonds that pay set interest.'], ['Derivative', 'A contract whose value depends on another asset.']],
  recap: ['There are many markets: stocks, bonds, money market, currencies, commodities and derivatives.', 'Each serves a different purpose.', 'Markets are linked, so changes spread between them.'],
  sources: [SRC.intro, SRC.bonds, SRC.stocks],
  quiz: [
    q('F', 'concept', 'In which market do investors buy ownership in companies?', 'The stock market', ['The bond market', 'The money market', 'The currency market'], 'Stocks are shares of ownership, traded in the equity market.'),
    q('F', 'concept', 'In which market do companies borrow by selling IOUs that pay interest?', 'The bond market', ['The stock market', 'The commodity market', 'The art market'], 'Bonds are loans from investors, traded in the fixed-income market.'),
    q('F', 'concept', 'Wheat, copper and crude oil trade in which market?', 'Commodities', ['Equities', 'Money market', 'Foreign exchange'], 'Raw materials are commodities and trade in commodity markets.'),
    q('A', 'scenario', 'A U.S. importer must pay a supplier in euros. Which market does it use?', 'Foreign exchange', ['Stock market', 'Bond market', 'Commodity market'], 'Swapping dollars for euros happens in the foreign exchange market.'),
    q('A', 'scenario', 'A farmer locks in a future price for her crop with a contract. What kind of asset is that?', 'A derivative', ['A stock', 'A Treasury bill', 'A savings account'], 'A contract whose value depends on the crop’s price is a derivative.'),
    q('A', 'scenario', 'Oil prices jump sharply. Which stocks are most directly affected?', 'Airlines', ['Software firms', 'Toy makers', 'Banks only'], 'Fuel is a major airline cost, so oil prices quickly affect airline profits.'),
    q('N', 'reasoning', 'Why might rising interest rates affect stock prices?', 'Bonds become more attractive', ['Stocks stop trading', 'Companies stop paying tax', 'Exchanges close'], 'Higher bond yields compete with stocks for investors’ money.'),
    q('N', 'reasoning', 'Why is “the market” on the news an incomplete phrase?', 'There are many markets', ['Only one market exists', 'Markets never change', 'News covers bonds only'], 'Reports usually mean a stock index, but bonds, currencies and others trade too.')
  ]
},
{
  title: 'Who Takes Part: Investors Large and Small', level: 'Foundational', minutes: 8,
  objectives: ['Distinguish retail and institutional investors.', 'Describe common institutional investors.', 'Explain how individuals often invest through institutions.'],
  intro: 'Markets are made of people and organizations with different goals and sizes. Knowing who else is buying and selling helps explain how prices move and why individual investors are rarely the largest players.',
  sections: [
    {h: 'Retail and institutional investors', blocks: [
      {p: '**Retail investors** are individuals investing their own money, often through a brokerage account or retirement plan. **Institutional investors** are organizations that invest large pools of money for others: mutual funds and ETFs, pension funds, insurance companies, endowments and hedge funds. Institutions often trade in very large amounts and employ professional analysts.'},
      {p: 'Many individuals are also institutional investors indirectly. A worker with a 401(k) owns shares of funds, and those funds are institutions buying stocks and bonds on behalf of millions of savers.'},
      {table: {head: ['Participant', 'Whose money', 'Typical goal'], rows: [['Retail investor', 'Their own', 'Personal goals such as retirement'], ['Mutual fund or ETF', 'Many shareholders', 'Follow the fund’s stated strategy'], ['Pension fund', 'Workers and retirees', 'Pay promised benefits'], ['Insurance company', 'Policyholders’ premiums', 'Pay future claims']]}}
    ]},
    {h: 'Different goals, different behavior', blocks: [
      {p: 'A pension fund with obligations decades away may buy and hold, while some traders aim to profit from short moves. These differences add liquidity: someone selling for one reason often meets someone buying for another. Retail investors cannot match institutions’ research budgets, which is one reason many choose low-cost diversified funds.'},
      chk('Which participant is an institutional investor?', 'A pension fund', ['A teacher with an IRA', 'A student with $500', 'A retiree buying one stock'], ['An individual with an IRA is a retail investor.', 'A student investing personal savings is a retail investor.', 'One person buying a stock is a retail investor.'], 'A pension fund invests a large pool of money on behalf of workers, so it is institutional.')
    ]}
  ],
  terms: [['Retail investor', 'An individual investing personal money.'], ['Institutional investor', 'An organization investing large pools of money for others.'], ['Pension fund', 'A fund that invests to pay workers’ retirement benefits.']],
  recap: ['Retail investors are individuals; institutions invest for others.', 'Many people invest through institutions such as funds.', 'Different goals among participants add liquidity.'],
  sources: [SRC.intro, SRC.secRole],
  quiz: [
    q('F', 'concept', 'Whose money does a retail investor invest?', 'Their own', ['A pension’s', 'An insurer’s', 'A fund’s clients’'], 'Retail investors are individuals putting their personal money to work.'),
    q('F', 'concept', 'Which is an institutional investor?', 'An insurance company', ['A single saver', 'A first-time buyer', 'A college student'], 'Insurers invest policyholders’ premiums in large amounts, making them institutional.'),
    q('A', 'scenario', 'Mo’s 401(k) holds an S&P 500 index fund. Who actually buys the stocks?', 'The fund', ['Mo directly', 'The IRS', 'His employer’s bank'], 'The fund pools savers’ money and buys the stocks; Mo owns fund shares.'),
    q('A', 'scenario', 'A pension must pay benefits for 40 years. Which approach suits it?', 'Long-term investing', ['Daily trading only', 'Holding only cash', 'Avoiding all bonds'], 'Long-dated obligations suit a patient strategy matched to future payments.'),
    q('A', 'scenario', 'An investor sells to raise cash for a home just as a fund buys for new deposits. What does this show?', 'Different goals add liquidity', ['Markets are rigged', 'Prices must fall', 'Trades are illegal'], 'Participants with different needs on each side let trades happen smoothly.'),
    q('A', 'scenario', 'Why might a small investor choose a low-cost index fund over picking stocks?', 'Less research needed', ['It is guaranteed to win', 'Funds never fall', 'Funds have no rules'], 'Funds give instant diversification without the research budgets institutions have.'),
    q('N', 'reasoning', 'Why do institutions often move prices more than individuals?', 'Their trades are larger', ['They set prices by law', 'They trade only at night', 'They pay no fees'], 'Very large orders shift supply and demand more than small ones.'),
    q('N', 'reasoning', 'Why can it be said that millions of workers are “in the market” without trading?', 'They own funds that invest', ['Employers trade for fun', 'Markets require it', 'Banks invest deposits in stocks'], 'Retirement plans and funds invest for workers, connecting them to markets indirectly.')
  ]
},
{
  title: 'Brokers, Dealers and Market Makers', level: 'Analytical', minutes: 9,
  objectives: ['Explain what brokers and dealers do.', 'Describe the role of market makers.', 'Read a bid-ask spread.'],
  intro: 'Most investors never meet the person on the other side of their trade. Intermediaries such as brokers, dealers and market makers stand in between, and understanding them explains what happens when you click “buy.”',
  sections: [
    {h: 'Who does what', blocks: [
      {p: 'A **broker** executes trades on behalf of customers; a **dealer** buys and sells for its own account. Many firms do both and are called **broker-dealers**. Your brokerage account is held at a broker-dealer, which sends your orders to a trading venue.'},
      {p: 'A **market maker** is a firm that stands ready to buy or sell a stock at publicly quoted prices. It quotes a **bid**, the price it will pay, and an **ask**, the price at which it will sell. The difference is the **bid-ask spread**. By being willing to trade at all times, market makers add liquidity, and the spread helps pay them for that service and its risk.'}
    ]},
    {h: 'Reading a quote', blocks: [
      {calc: {title: 'Worked example: a quote (fictional)', given: ['Stock XYZ: bid $50.05, ask $50.10.'], steps: ['Spread: 50.10 − 50.05 = $0.05 a share.', 'Buying 200 shares at the ask costs 200 × 50.10 = $10,020.', 'Selling them at once at the bid returns 200 × 50.05 = $10,010.'], result: 'Buying and selling right away costs $10 from the spread alone.'}},
      {p: 'Heavily traded stocks usually have spreads of a cent or a few cents; thinly traded ones can have much wider spreads. A wide spread is a hidden cost of trading even when there is no commission.'},
      chk('Stock ABC shows bid $19.80 and ask $20.00. If you buy at market, about what do you pay?', '$20.00 a share', ['$19.80 a share', '$19.90 a share', '$0.20 a share'], ['$19.80 is the bid, what you would get if you sold.', '$19.90 is the midpoint; market buys usually fill at the ask.', '$0.20 is the spread, not the share price.'], 'A buyer usually pays the ask, the lowest price a seller is offering.')
    ]}
  ],
  terms: [['Broker-dealer', 'A firm that trades for customers and for its own account.'], ['Market maker', 'A firm that stands ready to buy and sell at quoted prices.'], ['Bid-ask spread', 'The gap between the highest bid and the lowest ask.']],
  recap: ['Brokers act for customers; dealers trade for themselves.', 'Market makers quote bids and asks and add liquidity.', 'The spread is a hidden trading cost.'],
  sources: [SRC.brokerDealers, SRC.marketMaker, SRC.orders],
  quiz: [
    q('F', 'concept', 'In a stock quote, what is the bid?', 'The price buyers offer', ['The price sellers ask', 'The day’s high', 'The commission'], 'The bid is the highest price someone is currently willing to pay.'),
    q('F', 'concept', 'What does a broker do for a customer?', 'Executes their trades', ['Guarantees profits', 'Sets stock prices', 'Insures losses'], 'A broker carries out orders on behalf of the customer.'),
    c('A', 'A stock is bid $31.42 and offered at $31.47. What is the spread?', 'diff', [31.47, 31.42], 'usd2', [0.5, 62.89, 0.47], ok => `Subtract the bid from the ask: 31.47 − 31.42 = ${ok} a share.`),
    c('A', 'You buy 300 shares at an ask of $12.40. What do the shares cost before fees?', 'product', [300, 12.4], 'usd2', [372, 3720.4, 312.4], ok => `Multiply shares by price: 300 × 12.40 = ${ok}.`),
    c('A', 'The spread is $0.10 on a $25 stock. What percent of the price is that?', 'pctOf', [0.1, 25], 'pct2', [0.1, 4, 2.5], ok => `Divide the spread by the price: 0.10 ÷ 25 = ${ok} of the price.`),
    q('A', 'scenario', 'A rarely traded stock has a $0.75 spread. What should a buyer know?', 'Trading it costs more', ['It is a bargain', 'It has no risk', 'It must rise'], 'Wide spreads mean buying and quickly selling loses more to the gap.'),
    q('N', 'reasoning', 'How do market makers help ordinary investors?', 'Someone is always quoting', ['They pick winning stocks', 'They insure accounts', 'They fix prices by law'], 'Standing ready to trade means investors can usually buy or sell immediately.'),
    q('N', 'reasoning', 'Why can a trade with no commission still have a cost?', 'The spread', ['Taxes are always zero', 'Exchanges pay you', 'Prices never move'], 'Buying at the ask and selling at the bid loses the spread even without a fee.')
  ]
},
{
  title: 'How Prices Are Set', level: 'Analytical', minutes: 9,
  objectives: ['Explain price changes with supply and demand.', 'Describe how orders meet to form a trade.', 'Calculate a percentage price change.'],
  intro: 'Market prices are not set by any company or official. They come from millions of buyers and sellers deciding what they will pay and accept. Each trade price is simply the point where a willing buyer and a willing seller agree.',
  sections: [
    {h: 'Supply, demand and orders', blocks: [
      {p: 'If more investors want to buy a stock than sell it at the current price, buyers must offer more and the price rises. If sellers outnumber buyers, they must accept less and the price falls. Each investor places an **order**: a **market order** asks to trade right away at the best available price, while a **limit order** names the highest price to pay or the lowest to accept.'},
      {p: 'Waiting limit orders form the **order book**: bids stacked below the current price and asks above it. A trade happens when a buyer’s price meets a seller’s. News, earnings, interest rates and investor mood all shift how many buyers and sellers appear, and at what prices.'}
    ]},
    {h: 'Measuring moves', blocks: [
      {calc: {title: 'Worked example: a price change (fictional)', given: ['A stock closes at $80 and the next day at $86.'], steps: ['Change: 86 − 80 = $6.', 'Percent change: 6 ÷ 80 = 7.5%.'], result: 'The stock rose 7.5%. Percent changes let you compare stocks with different prices.'}},
      chk('Good news arrives and many more people want to buy a stock. What usually happens?', 'The price rises', ['The price falls', 'Trading stops', 'The company sets a new price'], ['Extra demand pushes prices up, not down.', 'Trading continues; buyers simply bid higher.', 'Companies do not set the trading price of their shares.'], 'More eager buyers than sellers push the price up until enough sellers are willing to trade.')
    ]}
  ],
  terms: [['Market order', 'An order to trade right away at the best available price.'], ['Limit order', 'An order to trade only at a set price or better.'], ['Order book', 'The list of waiting buy and sell orders at each price.']],
  recap: ['Prices come from buyers and sellers agreeing.', 'More buyers push prices up; more sellers push them down.', 'Percent change compares moves across prices.'],
  sources: [SRC.orders, SRC.stocks],
  quiz: [
    q('F', 'concept', 'Who sets the trading price of a listed stock?', 'Buyers and sellers', ['The company’s CEO', 'The SEC', 'The exchange’s staff'], 'The price is wherever willing buyers and sellers agree to trade.'),
    q('F', 'concept', 'Which order trades right away at the best available price?', 'A market order', ['A limit order', 'A stop-loss only', 'An IPO order'], 'Market orders prioritize speed over price.'),
    c('A', 'A stock moves from $50 to $46. What is the percent change?', 'pctChange', [50, 46], 'pct1', [-4, 8.7, 4], ok => `Divide the change by the start: (46 − 50) ÷ 50 = ${ok}.`),
    c('A', 'A stock moves from $120 to $135. What is the percent change?', 'pctChange', [120, 135], 'pct1', [15, 11.1, 1.1], ok => `Divide the $15 gain by the $120 start: 15 ÷ 120 = ${ok}.`),
    q('A', 'scenario', 'Lee places a limit order to buy at $30 while the stock trades at $32. What happens?', 'It waits for $30', ['It fills at $32 now', 'It is rejected', 'It buys at $34'], 'A buy limit fills only at the limit price or lower.'),
    q('A', 'scenario', 'A firm reports weak earnings and many holders sell. What is the likely effect?', 'The price falls', ['The price rises', 'Nothing changes', 'Trading must stop'], 'More sellers than buyers push the price down until buyers step in.'),
    q('N', 'reasoning', 'Why use percent changes rather than dollar changes?', 'Prices differ in size', ['Dollars are not allowed', 'Percent is always larger', 'Taxes use percents'], 'A $5 move means more on a $20 stock than on a $500 stock.'),
    q('N', 'reasoning', 'What is the trade-off between market and limit orders?', 'Speed versus price control', ['Taxes versus fees', 'Risk versus insurance', 'Stocks versus bonds'], 'Market orders fill fast at uncertain prices; limit orders control price but may not fill.')
  ]
},
{
  title: 'Liquidity and Why It Matters', level: 'Analytical', minutes: 9,
  objectives: ['Define liquidity.', 'Identify signs of liquid and illiquid assets.', 'Explain the costs of low liquidity.'],
  intro: 'Two investments can look equally attractive until you need to sell. Liquidity, how quickly and cheaply an asset can be turned into cash, is easy to overlook in good times and very important in bad ones.',
  sections: [
    {h: 'What liquidity means', blocks: [
      {p: 'An asset is **liquid** if it can be sold quickly without moving its price much. Large company stocks and Treasury bills are very liquid: millions of shares trade daily and spreads are tiny. Real estate, collectibles and shares of tiny companies are less liquid: selling may take weeks or require a lower price.'},
      {table: {head: ['Sign', 'Liquid asset', 'Illiquid asset'], rows: [['Trading volume', 'High', 'Low'], ['Bid-ask spread', 'Narrow', 'Wide'], ['Time to sell', 'Seconds', 'Days to months'], ['Price impact of a sale', 'Small', 'Large']]}}
    ]},
    {h: 'Why it matters', blocks: [
      {p: 'Low liquidity raises costs: wider spreads and bigger price drops when you sell. It also adds risk, because in a crisis buyers may vanish just when you need cash. That is why emergency funds belong in liquid, safe accounts, while money for long-term goals can sometimes accept less liquidity for higher expected returns. Liquidity can also change: in stressful markets, even normally liquid assets can become harder to sell.'},
      chk('Which asset is usually the most liquid?', 'Shares of a large listed company', ['A rental house', 'A rare painting', 'A stake in a friend’s startup'], ['Selling a house usually takes weeks or months.', 'Art sales need a buyer and often an auction.', 'Private startup shares may have no buyer at all.'], 'Large listed stocks trade constantly with narrow spreads, so they can be sold in seconds.')
    ]}
  ],
  terms: [['Liquidity', 'How quickly and cheaply an asset can be turned into cash.'], ['Trading volume', 'How many shares or units trade in a period.'], ['Illiquid', 'Hard to sell quickly without lowering the price.']],
  recap: ['Liquid assets sell fast with little price impact.', 'Volume and spreads are signs of liquidity.', 'Low liquidity adds cost and risk, especially in a crisis.'],
  sources: [SRC.intro, SRC.marketMaker],
  quiz: [
    q('F', 'concept', 'What makes an asset liquid?', 'It sells fast near its price', ['It pays high interest', 'It is insured', 'It is expensive'], 'Liquidity is about speed and cost of turning an asset into cash.'),
    q('F', 'concept', 'Which sign usually points to high liquidity?', 'High trading volume', ['A wide spread', 'Few buyers', 'Long sale times'], 'Many trades mean buyers and sellers are easy to find.'),
    q('A', 'scenario', 'Ava must sell a tiny company’s shares today. What risk does she face?', 'Accepting a lower price', ['A guaranteed gain', 'No spread at all', 'An automatic refund'], 'Few buyers mean she may need to drop her price to sell quickly.'),
    q('A', 'scenario', 'Given liquidity, which home suits an emergency fund?', 'A liquid, safe account', ['A rental property', 'Collectible coins', 'A startup stake'], 'Emergency money must be reachable quickly without loss.'),
    c('A', 'A stock trades 4,500,000 shares a day; you sell 900 shares. What share of daily volume is that?', 'pctOf', [900, 4500000], 'pct3', [0.2, 2, 0.002], ok => `900 ÷ 4,500,000 = ${ok} of the day’s volume, a tiny amount.`),
    q('A', 'data', 'Stock A: spread $0.01. Stock B: spread $0.40, same price. Which is likely more liquid?', 'Stock A', ['Stock B', 'They are equal', 'Neither trades'], 'Narrow spreads signal active trading and high liquidity.'),
    q('N', 'reasoning', 'Why might illiquid assets offer higher expected returns?', 'Pay for the wait', ['They are safer', 'They are insured', 'Their prices never fall'], 'Investors usually demand extra return for accepting assets that are hard to sell.'),
    q('N', 'reasoning', 'Why can liquidity disappear in a crisis?', 'Buyers step back', ['Exchanges ban selling', 'Prices are frozen', 'Spreads always narrow'], 'When fear rises, fewer buyers bid, so selling becomes slower and costlier.')
  ]
},
{
  title: 'Information and Market Prices', level: 'Analytical', minutes: 9,
  objectives: ['Explain how new information moves prices.', 'Describe why public disclosure matters.', 'Separate information from noise.'],
  intro: 'Prices change when expectations change, and expectations change with new information. Understanding how news flows into prices helps explain sudden moves and why trying to react faster than everyone else is so hard.',
  sections: [
    {h: 'News and expectations', blocks: [
      {p: 'A stock’s price reflects what investors expect about the company’s future profits and risks. When new information arrives, such as earnings, a new product, a lawsuit or a change in interest rates, investors update their expectations and the price adjusts, often within seconds. A price can even fall on good news if the news was less good than investors expected.'},
      {p: 'U.S. public companies must file regular reports with the SEC, including annual and quarterly results, so all investors get the same core information. Trading on important non-public information in breach of a duty, known as **insider trading**, is illegal.'}
    ]},
    {h: 'Information versus noise', blocks: [
      {p: 'Not every headline matters. Daily price swings, rumors and social media hype are often **noise**: movement without lasting meaning. Long-term investors focus on information that changes a business’s value, such as sustained changes in profits, rather than reacting to every move. Because widely known news is usually priced in quickly, acting on it late rarely gives an edge.'},
      {table: {head: ['Example', 'Usually information or noise?'], rows: [['Quarterly profits well above expectations', 'Information'], ['A product recall affecting most sales', 'Information'], ['An anonymous rumor on social media', 'Often noise'], ['A 1% move on a quiet day', 'Often noise']]}},
      chk('A company reports profit up 10%, but investors expected 20%. What can happen to the price?', 'It can fall', ['It must rise', 'Trading halts by law', 'It stays fixed'], ['Prices react to the surprise, not to the raw result.', 'Missing expectations is not a reason for a legal halt.', 'Prices adjust whenever expectations change.'], 'The result fell short of what was already priced in, so expectations drop and so can the price.')
    ]}
  ],
  terms: [['Expectations', 'What investors believe about future profits and risks.'], ['Disclosure', 'Required public reporting of important company information.'], ['Insider trading', 'Illegally trading on important non-public information.']],
  recap: ['Prices move when expectations change.', 'Required disclosure gives investors the same core facts.', 'Separate lasting information from short-term noise.'],
  sources: [SRC.secRole, SRC.stocks],
  quiz: [
    q('F', 'concept', 'What mainly drives a stock price to change?', 'Changing expectations', ['The day of the week', 'The share’s color', 'Exchange holidays'], 'New information changes what investors expect, which moves the price.'),
    q('F', 'concept', 'Why must public companies file regular reports with the SEC?', 'So investors share key facts', ['To set stock prices', 'To pay dividends', 'To avoid taxes'], 'Disclosure rules give every investor access to the same core information.'),
    q('A', 'scenario', 'An employee buys shares just before secret merger news goes public. What is this?', 'Illegal insider trading', ['Smart research', 'Normal investing', 'Market making'], 'Trading on important non-public information in breach of duty is illegal.'),
    q('A', 'scenario', 'A stock jumps 3% on a social media rumor, then falls back. What was it?', 'Noise', ['A dividend', 'A disclosure', 'A split'], 'Short-lived moves without lasting information are noise.'),
    q('A', 'scenario', 'Earnings news came out yesterday and the price already moved. Kim buys now. Why is an edge unlikely?', 'The news is priced in', ['Prices never react', 'She bought too few', 'Rumors are reliable'], 'Widely known news is reflected in prices quickly, so late action rarely helps.'),
    c('A', 'A stock falls from $64 to $56 after a lawsuit is announced. What is the percent change?', 'pctChange', [64, 56], 'pct1', [-8, 14.3, 12.5], ok => `Divide the change by the start: (56 − 64) ÷ 64 = ${ok}.`),
    q('N', 'reasoning', 'Why can a stock fall after a record profit?', 'Investors expected more', ['Profits are illegal', 'Records lower taxes', 'Exchanges punish growth'], 'Prices react to results versus expectations, not results alone.'),
    q('N', 'reasoning', 'Why do long-term investors often ignore daily swings?', 'Most swings are noise', ['Swings are illegal', 'Prices never change', 'Swings are all insider trades'], 'Lasting value depends on business results, not on day-to-day moves.')
  ]
},
{
  title: 'Regulators and Investor Protection', level: 'Foundational', minutes: 9,
  objectives: ['Describe the SEC’s mission.', 'Explain the role of self-regulatory organizations.', 'Know what SIPC does and does not cover.'],
  intro: 'Investors put money into markets because they trust the rules. Regulators set and enforce those rules, but no regulator can protect investors from ordinary market losses. Knowing the limits of protection is as important as knowing it exists.',
  sections: [
    {h: 'Who oversees markets', blocks: [
      {p: 'The **Securities and Exchange Commission (SEC)** is the main U.S. federal regulator of securities markets. Its mission is to protect investors; maintain fair, orderly and efficient markets; and facilitate capital formation. It requires public companies to disclose information, oversees exchanges and brokers, and brings enforcement actions against fraud.'},
      {p: 'The SEC also relies on **self-regulatory organizations (SROs)**, such as exchanges and FINRA, which write and enforce rules for their members. FINRA oversees brokerage firms and their registered representatives. You can check a broker’s background with FINRA’s BrokerCheck before opening an account.'},
      {table: {head: ['Organization', 'Main role'], rows: [['SEC', 'Federal securities regulator: rules, disclosure, enforcement'], ['FINRA', 'Self-regulatory organization overseeing brokerage firms'], ['Exchanges', 'Run markets and set listing and trading rules'], ['SIPC', 'Protects customers if a member brokerage fails']]}}
    ]},
    {h: 'What protection covers', blocks: [
      {p: 'The **Securities Investor Protection Corporation (SIPC)** protects customers of member brokerage firms if the firm fails and customer assets are missing, up to set limits. SIPC does **not** protect against losses from a falling market or a bad investment choice. Bank deposits are covered by the FDIC instead, and stocks or funds are not FDIC insured even when sold at a bank.'},
      chk('Your stocks fall 30% in a market drop. Does SIPC cover the loss?', 'No', ['Yes, in full', 'Yes, up to half', 'Only for bank stocks'], ['SIPC covers missing assets when a brokerage fails, not market losses.', 'SIPC never shares market losses with investors.', 'SIPC coverage does not depend on the type of stock held.'], 'Market declines are a normal investment risk that no protection program covers.')
    ]}
  ],
  terms: [['SEC', 'The main U.S. federal regulator of securities markets.'], ['Self-regulatory organization (SRO)', 'A body such as an exchange or FINRA that sets and enforces rules for members.'], ['SIPC', 'Protects brokerage customers if a member firm fails, within limits.']],
  recap: ['The SEC protects investors and oversees markets.', 'SROs such as FINRA and exchanges police their members.', 'SIPC covers broker failure, not market losses.'],
  sources: [SRC.secMission, SRC.secRole, SRC.sipc],
  quiz: [
    q('F', 'concept', 'Which agency is the main U.S. federal securities regulator?', 'The SEC', ['The FDIC', 'The IRS', 'The CFPB'], 'The Securities and Exchange Commission oversees U.S. securities markets.'),
    q('F', 'concept', 'Which of these is part of the SEC’s stated mission?', 'Protecting investors', ['Guaranteeing returns', 'Setting stock prices', 'Insuring bank deposits'], 'The SEC aims to protect investors, keep markets fair and help capital formation.'),
    q('F', 'concept', 'Which organization oversees brokerage firms as an SRO?', 'FINRA', ['The FDIC', 'The Treasury', 'The Census Bureau'], 'FINRA writes and enforces rules for broker-dealers and their representatives.'),
    q('A', 'scenario', 'Kai’s brokerage firm fails and some customer securities are missing. What may help?', 'SIPC protection', ['FDIC insurance', 'A tax refund', 'An IRS credit'], 'SIPC protects customers of failed member firms, up to its limits.'),
    q('A', 'scenario', 'Before opening an account, Mia wants to check a broker’s record. What tool fits?', 'FINRA BrokerCheck', ['A credit report', 'A W-2 form', 'A bank statement'], 'BrokerCheck shows registration and disciplinary history of brokers and firms.'),
    q('A', 'scenario', 'A bank teller sells Ana a mutual fund. Is it FDIC insured?', 'No', ['Yes, fully', 'Yes, up to half', 'Only for a year'], 'Investments such as funds are not FDIC insured, even when bought at a bank.'),
    q('N', 'reasoning', 'Why can’t regulators prevent all investment losses?', 'Risk is part of investing', ['Losses are illegal', 'Regulators set prices', 'Insurance covers all'], 'Rules target fraud and fairness; ordinary price declines are a normal risk.'),
    q('N', 'reasoning', 'Why does investor trust matter for capital formation?', 'Trust brings investors in', ['It sets dividends', 'It removes taxes', 'It fixes prices'], 'People invest more readily when they believe markets are fair and honest.')
  ]
},
{
  title: 'Following a Trade From Click to Settlement', level: 'Analytical', minutes: 9,
  objectives: ['List the steps of a stock trade.', 'Explain trade date and settlement date.', 'Apply the T+1 settlement cycle.'],
  intro: 'Pressing “buy” in an app feels instant, but behind the screen a chain of firms and systems carries the order, matches it and transfers ownership and cash. Knowing the steps explains confirmations, settlement dates and why cash is not always immediately available.',
  sections: [
    {h: 'The path of an order', blocks: [
      {list: ['1. You place an order with your broker-dealer.', '2. The broker routes it to a trading venue, such as an exchange or a market maker.', '3. The order is matched with an opposite order and executed.', '4. You receive a trade confirmation with price, quantity and fees.', '5. The trade settles: shares and cash officially change hands.']},
      {p: 'The **trade date** is the day the order executes. The **settlement date** is when the transfer becomes final. Since May 28, 2024, most U.S. securities trades settle one business day after the trade date, a cycle called **T+1**. Before that change the standard was T+2. A shorter cycle reduces the time during which something can go wrong between the two sides.'}
    ]},
    {h: 'Settlement in practice', blocks: [
      {table: {head: ['Trade date', 'T+1 settlement date'], rows: [['Monday', 'Tuesday'], ['Thursday', 'Friday'], ['Friday', 'Monday (next business day)']]}},
      {p: 'Weekends and market holidays are not business days, so a Friday trade usually settles on Monday. When you sell, the proceeds become settled cash on the settlement date. TradeQuest’s simulated market fills orders instantly, but real accounts follow these steps.'},
      chk('Under T+1, a stock sold on a Thursday that is a normal business day settles when?', 'Friday', ['Thursday', 'Saturday', 'The next Thursday'], ['Settlement comes one business day after the trade date, not the same day.', 'Saturday is not a business day.', 'A week later was never the standard cycle.'], 'T+1 means one business day after the trade date, so Thursday’s trade settles Friday.')
    ]}
  ],
  terms: [['Trade date', 'The day an order is executed.'], ['Settlement date', 'The day ownership and cash officially change hands.'], ['T+1', 'Settlement one business day after the trade date.']],
  recap: ['Orders flow from broker to venue to match to settlement.', 'Most U.S. trades now settle T+1.', 'Weekends and holidays push settlement to the next business day.'],
  sources: [SRC.t1, SRC.orders],
  quiz: [
    q('F', 'concept', 'In a stock trade, what is the settlement date?', 'When the trade becomes final', ['When the order is placed', 'When the stock pays a dividend', 'When taxes are filed'], 'Settlement is when shares and cash officially change hands.'),
    q('F', 'concept', 'What is the standard settlement cycle for most U.S. stock trades since May 2024?', 'T+1', ['T+0', 'T+3', 'T+5'], 'The SEC shortened the standard cycle from T+2 to T+1 effective May 28, 2024.'),
    q('F', 'concept', 'Who usually routes your order to a trading venue?', 'Your broker-dealer', ['The SEC', 'The issuing company', 'Your bank teller'], 'Your broker-dealer sends the order to an exchange or other venue.'),
    q('A', 'scenario', 'Ben sells shares on a Friday with no holiday. When does the trade settle?', 'Monday', ['Friday', 'Saturday', 'Wednesday'], 'Weekends are not business days, so T+1 lands on Monday.'),
    q('A', 'scenario', 'Ella buys on Tuesday. What date does her confirmation show as the trade date?', 'Tuesday', ['Wednesday', 'Monday', 'Friday'], 'The trade date is the day the order executed.'),
    q('A', 'scenario', 'Which document lists your trade’s price, quantity and fees?', 'The confirmation', ['A W-4', 'A prospectus', 'A credit report'], 'Brokers send a confirmation with the key details of each executed trade.'),
    q('N', 'reasoning', 'Why did regulators shorten the settlement cycle?', 'Less time at risk', ['To raise fees', 'To slow trading', 'To end weekends'], 'A shorter gap between trade and settlement reduces risk between the two sides.'),
    q('N', 'reasoning', 'Why can sale proceeds take a day to become settled cash?', 'Settlement follows the trade', ['Brokers hold cash for fun', 'Taxes are taken first', 'Exchanges keep it'], 'Cash officially moves on the settlement date, one business day later.')
  ]
}
];

const exam = [
  x(1, 'F', 'concept', 'What do financial markets mainly connect?', 'Savers and users of money', ['Banks and post offices', 'Buyers and farmers only', 'Taxpayers and the IRS'], 'Markets connect those with spare money to businesses and governments that need it.'),
  x(1, 'A', 'scenario', 'A firm sells shares to fund a new plant. Which market job is that?', 'Raising capital', ['Price discovery', 'Liquidity', 'Insurance'], 'New money for a project is capital raising.'),
  x(2, 'F', 'concept', 'When you buy existing shares on an exchange, who is paid?', 'The selling investor', ['The company', 'The exchange', 'The regulator'], 'Exchange trades are secondary-market trades between investors.'),
  x(2, 'N', 'reasoning', 'Why do issuers benefit from an active secondary market?', 'Buyers know they can sell later', ['They get paid on each trade', 'It sets their taxes', 'It removes disclosure'], 'Liquidity after issue makes investors more willing to buy new securities.'),
  x(3, 'F', 'concept', 'Currencies trade in which market?', 'Foreign exchange', ['Stock', 'Bond', 'Money market'], 'The foreign exchange market swaps one currency for another.'),
  x(3, 'A', 'scenario', 'An options contract on a stock index is what kind of asset?', 'A derivative', ['A bond', 'A commodity', 'A deposit'], 'Its value depends on another asset, which makes it a derivative.'),
  x(4, 'F', 'concept', 'Which is a retail investor?', 'A nurse with an IRA', ['A pension fund', 'An insurer', 'A mutual fund'], 'Individuals investing their own money are retail investors.'),
  x(4, 'N', 'reasoning', 'Why can large institutions move prices more than individuals?', 'Their orders are larger', ['They set prices by law', 'They avoid all fees', 'They trade only at night'], 'Big orders shift supply and demand more than small ones.'),
  xc(5, 'A', 'A stock is bid $8.12 and offered at $8.20. What is the spread?', 'diff', [8.2, 8.12], 'usd2', [0.8, 16.32, 0.12], ok => `Subtract the bid from the ask: 8.20 − 8.12 = ${ok} a share.`),
  x(5, 'F', 'concept', 'What does a market maker do?', 'Quotes bids and asks', ['Insures every brokerage account', 'Writes the nation’s tax law', 'Approves all new stock offerings'], 'Market makers stand ready to trade at publicly quoted prices.'),
  xc(6, 'A', 'A stock rises from $40 to $46. What is the percent change?', 'pctChange', [40, 46], 'pct1', [6, 13, 1.5], ok => `Divide the $6 gain by the $40 start: 6 ÷ 40 = ${ok}.`),
  x(6, 'A', 'scenario', 'A buy limit order at $25 is placed while the stock trades at $27. What happens?', 'It waits for $25 or lower', ['It fills at $27', 'It fills at $29', 'It is illegal'], 'A buy limit only fills at the limit or better.'),
  x(7, 'F', 'concept', 'Which is usually a sign of an illiquid asset?', 'A wide spread', ['High volume', 'Instant sales', 'Many buyers'], 'Wide spreads and low volume signal assets that are hard to sell.'),
  x(7, 'N', 'reasoning', 'Why keep emergency money in liquid assets?', 'It may be needed fast', ['Liquid assets earn most', 'Illiquid assets are banned', 'Liquidity lowers taxes'], 'Emergencies need cash quickly without selling at a loss.'),
  x(8, 'A', 'scenario', 'A company beats a weak forecast but misses investors’ hopes. What can the price do?', 'Fall', ['Must rise', 'Freeze', 'Double'], 'Prices react to results versus expectations.'),
  x(8, 'F', 'concept', 'What is insider trading?', 'Trading on secret key information', ['Buying index funds', 'Trading after hours', 'Reading annual reports'], 'Trading on important non-public information in breach of duty is illegal.'),
  x(9, 'F', 'concept', 'Using this unit’s terms, when does SIPC step in?', 'When a member broker fails', ['When the whole market falls sharply', 'When a stock you chose goes bad', 'When a bank holding deposits fails'], 'SIPC helps customers of failed member firms, within limits, not market losses.'),
  x(9, 'A', 'scenario', 'Tom wants to check a broker’s disciplinary history. Where can he look?', 'FINRA BrokerCheck', ['His credit report', 'The IRS website', 'A bank statement'], 'BrokerCheck lists brokers’ registrations and disciplinary records.'),
  x(10, 'A', 'scenario', 'A stock is sold on Wednesday, a normal business day. When does it settle under T+1?', 'Thursday', ['Wednesday', 'Friday', 'Monday'], 'T+1 means one business day after the trade date.'),
  x(10, 'N', 'reasoning', 'Why does a shorter settlement cycle reduce risk?', 'Less time between the two sides', ['It raises prices', 'It ends trading fees', 'It removes market risk'], 'Fewer days between trade and settlement leave less time for a failure.')
];

module.exports = {unit: 10, tier: 'compact', status: 'complete', title: 'How Financial Markets Work', lessons, exam, sources: SRC};
