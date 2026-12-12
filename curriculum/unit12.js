/* Unit 12: Stock Markets and Exchanges (compact tier).
   Facts checked 2026-12-10:
   - Regular trading hours for U.S. exchange-listed stocks are 9:30 a.m. to 4:00 p.m. Eastern Time; extended-hours
     sessions vary by venue and carry extra risks such as lower liquidity and wider spreads (SEC investor bulletin).
   - Market-wide circuit breakers pause trading when the S&P 500 falls 7% (Level 1) or 13% (Level 2) from the prior
     close, and halt it for the rest of the day at 20% (Level 3) (Investor.gov glossary).
   - In an IPO a company files a registration statement with the SEC; SEC review does not judge the merits of the
     investment (SEC investor bulletin).
   - Order type definitions follow Investor.gov and FINRA.
   Tickers, companies and prices in examples are fictional. TradeQuest's market is a simulation with no real money. */
const {pick} = require('./sources');
const {q, x, c, xc, chk} = require('./compact');
const SRC = pick('exchangeGloss', 'primarySecondary', 'ipo', 'extHours', 'orders', 'finraOrders', 'circuitBreakers', 'marketMaker', 'brokerDealers', 'stocks', 'secRole');

const lessons = [
{
  title: 'What a Stock Exchange Is', level: 'Foundational', minutes: 8,
  objectives: ['Define a stock exchange.', 'Explain how an exchange matches orders.', 'Describe the benefits of trading on an exchange.'],
  intro: 'When people say a stock “trades on the New York Stock Exchange,” they mean the shares are bought and sold through an organized, regulated marketplace. Exchanges are the most visible part of the secondary market, and their rules shape every trade.',
  sections: [
    {h: 'An organized marketplace', blocks: [
      {p: 'A **stock exchange** is a regulated marketplace where buyers and sellers trade shares of listed companies. Today almost all exchange trading is electronic. Brokers send orders to the exchange, and the exchange’s matching engine pairs buy orders with sell orders according to set rules, usually best price first and, at the same price, earliest order first.'},
      {p: 'Exchanges also publish prices. Every trade and every current best bid and ask is reported, so investors everywhere can see the same market. This openness, called **transparency**, helps prices reflect the views of many participants rather than a few.'}
    ]},
    {h: 'Why use an exchange', blocks: [
      {p: 'Exchanges bring many buyers and sellers together, which improves liquidity and narrows spreads. They set rules for fair trading, monitor for manipulation and are overseen by the SEC. Companies listed on an exchange must meet standards and report regularly, which gives investors more information. In return, exchanges earn fees from trading, listing and selling market data.'},
      {table: {head: ['Exchange feature', 'Benefit to investors'], rows: [['Central order matching', 'Buyers and sellers find each other quickly'], ['Public price reporting', 'Everyone sees the same prices'], ['Trading rules and surveillance', 'Fairer, more orderly markets'], ['Listing standards', 'Minimum requirements for listed companies']]}},
      chk('Two buy orders at the same price arrive at different times. Which usually fills first on an exchange?', 'The earlier order', ['The larger order', 'The later order', 'The one from the bigger broker'], ['Size does not usually beat time at the same price.', 'Later orders wait behind earlier ones at the same price.', 'The broker’s size does not change the queue; time does.'], 'Exchanges usually rank orders by price, then by time, so the earlier order goes first.')
    ]}
  ],
  terms: [['Stock exchange', 'A regulated marketplace for trading listed shares.'], ['Matching engine', 'The system that pairs buy and sell orders.'], ['Transparency', 'Public reporting of prices and quotes.']],
  recap: ['Exchanges are regulated marketplaces for listed shares.', 'Orders are matched by price, then usually time.', 'Public prices and rules make markets fairer and more liquid.'],
  sources: [SRC.exchangeGloss, SRC.secRole],
  quiz: [
    q('F', 'concept', 'How is almost all exchange trading done today?', 'Electronically', ['By mail', 'By phone only', 'In person only'], 'Matching engines pair orders electronically in fractions of a second.'),
    q('F', 'concept', 'Which body oversees U.S. stock exchanges?', 'The SEC', ['The FDIC', 'The IRS', 'The Fed'], 'The Securities and Exchange Commission oversees exchanges and their rules.'),
    q('F', 'concept', 'What does exchange price transparency mean?', 'Trades and quotes are public', ['Prices are secret', 'Prices never change', 'Only brokers see prices'], 'Exchanges report trades and best quotes so everyone sees the same market.'),
    q('A', 'scenario', 'A buy order at $20.05 and one at $20.00 are waiting. A seller arrives at market. Which fills?', 'The $20.05 bid', ['The $20.00 bid', 'Both equally', 'Neither one'], 'The best price, here the highest bid, fills first.'),
    q('A', 'scenario', 'Why might a company want its shares listed on a major exchange?', 'More buyers and visibility', ['To skip all reporting', 'To avoid regulation', 'To set its own price'], 'Listing brings liquidity and visibility, along with reporting duties.'),
    q('A', 'scenario', 'An investor in another state sees the same quote as one in New York. What makes that possible?', 'Public price reporting', ['A secret feed', 'Mail delivery', 'A bank teller'], 'Exchanges publish trades and quotes for all to see.'),
    q('N', 'reasoning', 'Why does bringing orders together narrow spreads?', 'More competition', ['Rules fix spreads at zero', 'Fees fall to nothing', 'Prices stop moving'], 'With many buyers and sellers competing, the best bid and ask move closer.'),
    q('N', 'reasoning', 'How do exchanges earn money?', 'Trading and listing fees', ['Owning all shares', 'Taxing investors', 'Setting stock prices'], 'Exchanges charge for trading, listing and market data.')
  ]
},
{
  title: 'Major U.S. Exchanges and Other Venues', level: 'Foundational', minutes: 8,
  objectives: ['Name the best-known U.S. stock exchanges.', 'Describe other trading venues.', 'Explain over-the-counter trading.'],
  intro: 'Most famous U.S. companies list on one of two big exchanges, but a share can actually trade in many places. Knowing the main venues helps you understand where your order goes and why some stocks carry extra risk.',
  sections: [
    {h: 'The big exchanges', blocks: [
      {p: 'The **New York Stock Exchange (NYSE)** and **Nasdaq** are the best-known U.S. stock exchanges, home to many of the largest companies. The NYSE has a historic trading floor along with electronic trading, while Nasdaq has always been an electronic market. There are also several smaller registered exchanges. A stock listed on one exchange can usually be traded on others as well.'},
      {p: 'Besides exchanges, some trades happen at **alternative trading systems (ATS)**, electronic venues run by broker-dealers, and with market makers that fill orders directly. Your broker decides where to route your order and must seek good execution for you.'}
    ]},
    {h: 'Over-the-counter trading', blocks: [
      {p: 'Securities that are not listed on an exchange may trade **over the counter (OTC)**, through dealer networks. Many OTC stocks are small companies that may report less information, trade rarely and have wide spreads. Some OTC markets have been used in pump-and-dump schemes, so investors should take extra care and check what information is available before buying.'},
      {table: {head: ['Venue', 'What it is', 'Typical stocks'], rows: [['Exchange (NYSE, Nasdaq)', 'Registered, rule-based marketplace', 'Listed companies meeting standards'], ['Alternative trading system', 'Electronic venue run by a broker-dealer', 'Listed stocks, matched privately'], ['Over the counter', 'Dealer network outside exchanges', 'Often small or unlisted companies']]}},
      chk('A tiny company’s stock is not listed on any exchange. Where is it most likely to trade?', 'Over the counter', ['On the NYSE floor only', 'Through the IRS', 'At a bank branch'], ['Unlisted stocks cannot trade on the NYSE as listed shares.', 'The IRS collects taxes; it runs no market.', 'Bank branches do not run stock markets.'], 'Unlisted securities usually trade through dealer networks over the counter.')
    ]}
  ],
  terms: [['NYSE', 'The New York Stock Exchange, a major U.S. exchange.'], ['Nasdaq', 'A major U.S. electronic stock exchange.'], ['Over the counter (OTC)', 'Trading outside exchanges through dealer networks.']],
  recap: ['NYSE and Nasdaq are the best-known U.S. exchanges.', 'Orders may also fill at ATSs or market makers.', 'OTC stocks often carry less information and more risk.'],
  sources: [SRC.exchangeGloss, SRC.brokerDealers],
  quiz: [
    q('F', 'concept', 'Which is a major U.S. stock exchange?', 'Nasdaq', ['The FDIC', 'FINRA', 'The Treasury'], 'Nasdaq and the NYSE are the best-known U.S. stock exchanges.'),
    q('F', 'concept', 'Who decides where your stock order is routed?', 'Your broker', ['The company', 'The SEC', 'Your bank'], 'Brokers route orders to exchanges, ATSs or market makers.'),
    q('F', 'concept', 'Where do many unlisted small-company stocks trade?', 'Over the counter', ['On the NYSE', 'At the Fed', 'In Treasury auctions'], 'Unlisted stocks usually trade through OTC dealer networks.'),
    q('A', 'scenario', 'An OTC stock is hyped online with few company reports available. What should an investor do?', 'Be very cautious', ['Buy quickly', 'Borrow to buy more', 'Ignore the lack of data'], 'Thin information and hype are warning signs of possible manipulation.'),
    q('A', 'scenario', 'Kim’s order for a Nasdaq-listed stock fills at an ATS. Is that unusual?', 'No, it is common', ['Yes, it is illegal', 'Yes, it voids the trade', 'Only for bonds'], 'Listed stocks often trade on several venues, including ATSs.'),
    q('A', 'scenario', 'Which feature makes many OTC stocks costlier to trade?', 'Wide spreads', ['Tight spreads', 'High volume', 'Many buyers'], 'Rare trading leaves big gaps between bids and asks.'),
    q('N', 'reasoning', 'Why can one stock trade on many venues?', 'Venues compete for orders', ['Laws require ten venues', 'Each venue sets its price', 'Companies choose daily'], 'Competition among venues for orders spreads trading across them.'),
    q('N', 'reasoning', 'Why are pump-and-dump schemes more common in OTC stocks?', 'Thin trading is easy to push', ['OTC stocks are insured', 'Exchanges allow fraud', 'OTC trades are free'], 'Small, rarely traded stocks are easier to move with hype and selling.')
  ]
},
{
  title: 'Listing: How a Company Joins an Exchange', level: 'Foundational', minutes: 9,
  objectives: ['Describe the steps of an IPO.', 'Explain listing standards.', 'Know why companies may be delisted.'],
  intro: 'A company does not simply appear on an exchange. It must register with the SEC, meet the exchange’s standards and keep meeting them. Understanding listing helps you judge what being “listed” does and does not tell you.',
  sections: [
    {h: 'Going public', blocks: [
      {p: 'In an **initial public offering (IPO)**, a company first sells shares to the public. It files a **registration statement**, usually including a **prospectus** that describes the business, its finances, its risks and how it will use the money. SEC staff review the filing for disclosure, but that review does not mean the SEC approves the investment or vouches for its merits. Investment banks, called **underwriters**, help set the price and sell the shares.'},
      {p: 'After the IPO, the shares begin trading on an exchange in the secondary market. Early trading can be volatile, and many IPOs do not keep their first-day prices.'}
    ]},
    {h: 'Staying listed', blocks: [
      {p: 'Each exchange sets **listing standards**, such as minimum share price, number of shareholders and financial size, plus duties like filing reports and holding shareholder meetings. A company that falls below the standards can receive warnings and eventually be **delisted**. Delisted shares may move to OTC markets, where trading is often thinner. Listing is a minimum bar, not a sign that a stock is a good investment.'},
      {table: {head: ['Step', 'What happens'], rows: [['Registration', 'The company files with the SEC, including a prospectus'], ['Pricing', 'Underwriters help set the IPO price'], ['Listing', 'Shares begin trading on an exchange'], ['Ongoing duties', 'Regular reports and meeting listing standards']]}},
      chk('A company’s IPO filing has been reviewed by SEC staff. What does that tell you?', 'Disclosure was reviewed', ['The SEC recommends buying', 'The stock will rise', 'Losses are insured'], ['The SEC does not recommend or endorse investments.', 'No review can guarantee a price rise.', 'No program insures investors against IPO losses.'], 'SEC review checks disclosure; it does not judge whether the investment is good.')
    ]}
  ],
  terms: [['Prospectus', 'A document describing an offering, the business and its risks.'], ['Underwriter', 'An investment bank that helps price and sell new securities.'], ['Delisting', 'Removal of a stock from an exchange.']],
  recap: ['An IPO requires SEC registration and a prospectus.', 'SEC review is about disclosure, not merit.', 'Companies must keep meeting listing standards or face delisting.'],
  sources: [SRC.ipo, SRC.primarySecondary],
  quiz: [
    q('F', 'concept', 'Which document describes an IPO company’s business and risks?', 'The prospectus', ['A W-2', 'A credit report', 'A bank statement'], 'The prospectus sets out the business, finances, risks and use of proceeds.'),
    q('F', 'concept', 'Who usually helps price and sell IPO shares?', 'Underwriters', ['Credit bureaus', 'The FDIC', 'Tax preparers'], 'Investment banks acting as underwriters manage the offering.'),
    q('F', 'concept', 'What can happen if a company falls below listing standards?', 'It may be delisted', ['It is insured', 'It gets a tax break', 'Nothing ever'], 'Exchanges can warn and eventually remove companies that miss standards.'),
    q('A', 'scenario', 'Raj reads that the SEC declared an IPO registration effective. What may he conclude?', 'Disclosure rules were met', ['The SEC likes the stock', 'It cannot lose value', 'It pays dividends'], 'Effectiveness relates to disclosure, not to the quality of the investment.'),
    q('A', 'scenario', 'An IPO jumps 40% on day one, then falls below its offer price months later. What does this show?', 'IPO prices can be volatile', ['IPOs always rise', 'The SEC set the price', 'Listing guarantees value'], 'Early trading often swings widely as the market finds a price.'),
    q('A', 'scenario', 'A delisted stock moves to OTC trading. What change should holders expect?', 'Thinner trading', ['More analysts', 'Tighter spreads', 'SIPC coverage of losses'], 'OTC trading is usually less active, with wider spreads.'),
    q('N', 'reasoning', 'Why read the risk section of a prospectus?', 'It lists what could go wrong', ['It guarantees returns', 'It sets the share price', 'It is optional fluff'], 'Companies must disclose key risks so investors can weigh them.'),
    q('N', 'reasoning', 'Why is “listed on a major exchange” not proof of a good investment?', 'Standards are a minimum bar', ['Exchanges pick winners', 'Listed stocks never fall', 'The SEC guarantees them'], 'Listing shows a company meets basic requirements, not that its price will rise.')
  ]
},
{
  title: 'Tickers and Stock Quotes', level: 'Foundational', minutes: 9,
  objectives: ['Read the main parts of a stock quote.', 'Calculate market capitalization.', 'Interpret volume and the 52-week range.'],
  intro: 'A stock quote packs a lot into a few numbers. Learning to read one quickly tells you the current price, how it has moved, how actively the stock trades and how large the company is, which are the first facts any investor checks.',
  sections: [
    {h: 'Parts of a quote', blocks: [
      {p: 'Each listed stock has a short **ticker symbol**, a few letters that identify it. A quote usually shows the **last price** (most recent trade), the **change** since the previous close in dollars and percent, the current **bid** and **ask**, today’s **volume** (shares traded), the day’s range and the **52-week range** (lowest and highest prices over the past year).'},
      {table: {head: ['Field (fictional stock QRS)', 'Value'], rows: [['Last price', '$42.00'], ['Change', '+$1.05 (+2.56%)'], ['Bid / Ask', '$41.99 / $42.01'], ['Volume', '3,200,000'], ['52-week range', '$30.10 – $47.80'], ['Shares outstanding', '150,000,000']]}}
    ]},
    {h: 'Market capitalization', blocks: [
      {p: '**Market capitalization** (market cap) is the total market value of a company’s shares: share price × shares outstanding. It measures size, not quality. For QRS, 42 × 150,000,000 = $6.3 billion. Comparing the last price with the 52-week range shows whether the stock is near its recent highs or lows, but it does not say where the price will go next. High volume shows active interest, often after news, while unusually low volume can mean wider spreads.'},
      chk('QRS’s previous close was $40.95 and it now trades at $42.00. What is the dollar change?', '+$1.05', ['+$42.00', '−$1.05', '+$2.56'], ['$42.00 is the price itself, not the change.', 'The price rose, so the change is positive.', '2.56 is the percent change, not dollars.'], 'Subtract the previous close from the last price: 42.00 − 40.95 = +$1.05.')
    ]}
  ],
  terms: [['Ticker symbol', 'A short code identifying a stock.'], ['Market capitalization', 'Share price × shares outstanding.'], ['Volume', 'The number of shares traded in a period.']],
  recap: ['A quote shows price, change, bid/ask, volume and ranges.', 'Market cap = price × shares outstanding.', 'The 52-week range gives context, not a forecast.'],
  sources: [SRC.stocks, SRC.orders],
  quiz: [
    q('F', 'concept', 'What does a ticker symbol identify?', 'A specific stock', ['A broker’s name', 'A tax form', 'A bank account'], 'Tickers are short codes that identify each listed security.'),
    q('F', 'concept', 'In a quote, what does volume show?', 'Shares traded', ['Company profit', 'Dividends paid', 'Number of employees'], 'Volume counts how many shares changed hands in the period.'),
    c('A', 'A stock trades at $25 with 80,000,000 shares outstanding. What is its market cap?', 'product', [25, 80000000], 'usd', [80000000, 3200000, 20000000000], ok => `Multiply price by shares: 25 × 80,000,000 = ${ok}.`),
    c('A', 'Market cap is $12,000,000,000 with 300,000,000 shares. What is the share price?', 'ratio', [12000000000, 300000000], 'usd2', [400, 0.03, 36], ok => `Divide market cap by shares: 12 billion ÷ 300 million = ${ok}.`),
    c('A', 'A stock closed at $64.00 yesterday and trades at $61.44 now. What is the percent change?', 'pctChange', [64, 61.44], 'pct1', [-2.6, 4.2, 4], ok => `Divide the change by the close: (61.44 − 64.00) ÷ 64.00 = ${ok}.`),
    q('A', 'data', 'A stock’s 52-week range is $18–$60 and it trades at $59. What can you say?', 'It is near its 1-year high', ['It must fall soon', 'It is near its low', 'It is undervalued'], 'The range shows position over the past year but does not predict the next move.'),
    q('N', 'reasoning', 'Why is market cap a measure of size, not quality?', 'Size is not quality', ['Size sets dividends', 'Small firms never grow', 'The SEC ranks quality'], 'A large company can still be overpriced or struggling.'),
    q('N', 'reasoning', 'Why might volume spike on a particular day?', 'News drew traders in', ['Exchanges were closed', 'Prices were frozen', 'Taxes were due'], 'Earnings or other news often brings many more buyers and sellers.')
  ]
},
{
  title: 'Market Hours and Extended-Hours Trading', level: 'Foundational', minutes: 8,
  objectives: ['State regular U.S. trading hours.', 'Describe extended-hours sessions.', 'Explain the extra risks of trading outside regular hours.'],
  intro: 'Stock exchanges keep business hours. Knowing when regular trading happens, and what changes before the open and after the close, helps you place orders at sensible times and avoid surprises from thin, jumpy markets.',
  sections: [
    {h: 'Regular hours', blocks: [
      {p: 'Regular trading hours for U.S. exchange-listed stocks are **9:30 a.m. to 4:00 p.m. Eastern Time** on business days. Exchanges close on weekends and certain market holidays. The prices at the 4:00 p.m. close are the official closing prices used in most reports and fund valuations.'},
      {p: 'Many companies release earnings and other news before the open or after the close, so prices can **gap**: open well above or below the previous close.'}
    ]},
    {h: 'Extended hours', blocks: [
      {p: 'Some venues offer **extended-hours trading** before the open and after the close; session times differ between venues and brokers. These sessions carry extra risks: fewer participants mean **lower liquidity**, **wider spreads** and sharper price swings, and some prices may not reflect where the stock trades in the regular session. Some order-handling rules that apply during regular hours do not apply, and brokers may accept only limit orders. Check whether an unfilled order carries over to the next session.'},
      {table: {head: ['Session', 'Liquidity', 'Typical spreads'], rows: [['Regular (9:30 a.m. – 4:00 p.m. ET)', 'Highest', 'Narrowest'], ['Pre-market', 'Lower', 'Wider'], ['After-hours', 'Lower', 'Wider']]}},
      chk('A company reports surprise losses at 4:30 p.m. ET. When will most investors trade on it?', 'At the next regular open', ['Never', 'Only a week later', 'Only on weekends'], ['News always affects prices once trading resumes.', 'Markets react far faster than a week.', 'Exchanges are closed on weekends.'], 'Some trade after hours, but most volume comes at the next regular session, often with a gap.')
    ]}
  ],
  terms: [['Regular trading hours', '9:30 a.m. to 4:00 p.m. ET for U.S. listed stocks.'], ['Extended-hours trading', 'Trading before the open or after the close.'], ['Gap', 'An opening price well above or below the prior close.']],
  recap: ['U.S. regular hours: 9:30 a.m. to 4:00 p.m. ET.', 'Extended hours have lower liquidity and wider spreads.', 'News outside hours can cause price gaps.'],
  sources: [SRC.extHours],
  quiz: [
    q('F', 'concept', 'When does the regular U.S. stock session close?', '4:00 p.m. ET', ['1:00 p.m. ET', '6:00 p.m. ET', 'Midnight ET'], 'Regular trading for U.S. listed stocks runs 9:30 a.m. to 4:00 p.m. Eastern.'),
    q('F', 'concept', 'When does the regular U.S. stock session open?', '9:30 a.m. ET', ['7:00 a.m. ET', '8:00 a.m. ET', '10:30 a.m. ET'], 'The regular session opens at 9:30 a.m. Eastern Time.'),
    q('F', 'concept', 'Which is a common risk of extended-hours trading?', 'Wider spreads', ['Guaranteed fills', 'More buyers', 'Lower volatility'], 'Fewer participants mean bigger gaps between bids and asks.'),
    q('A', 'scenario', 'Mia in California wants to trade at the regular open. What local time is that (Pacific is 3 hours behind)?', '6:30 a.m.', ['9:30 a.m.', '12:30 p.m.', '3:30 a.m.'], 'Subtract three hours from 9:30 a.m. Eastern to get 6:30 a.m. Pacific.'),
    q('A', 'scenario', 'A stock closed at $50 and opens at $44 after overnight news. What is this called?', 'A gap down', ['A dividend', 'A split', 'A spread'], 'Opening well below the prior close is a gap down.'),
    q('A', 'scenario', 'Leo places a market order at 7 a.m. in a thin pre-market. What is the main risk?', 'A poor fill price', ['No risk at all', 'Guaranteed best price', 'Free shares'], 'Low liquidity can lead to a fill far from the regular-session price.'),
    q('N', 'reasoning', 'Why do companies often release earnings outside regular hours?', 'To give time to digest news', ['It is illegal otherwise', 'To avoid taxes', 'Prices can’t move then'], 'Releasing outside the session lets investors read results before the main trading period.'),
    q('N', 'reasoning', 'Why might brokers accept only limit orders after hours?', 'Prices can swing widely', ['Market orders are banned', 'Limits are cheaper', 'Volume is too high'], 'Limit orders protect against fills at extreme prices in thin markets.')
  ]
},
{
  title: 'Order Types: Market, Limit and Stop', level: 'Analytical', minutes: 9,
  objectives: ['Compare market, limit, stop and stop-limit orders.', 'Choose an order type for a situation.', 'Explain the risks of each.'],
  intro: 'The order type you choose tells your broker how to trade: as fast as possible, only at a certain price, or only once a trigger is hit. Picking the right one can protect you from bad fills; picking the wrong one can cost money.',
  sections: [
    {h: 'The main order types', blocks: [
      {p: 'A **market order** executes right away at the best available price, but the price is not guaranteed, especially in fast or thin markets. A **limit order** sets the highest price you will pay or the lowest you will accept; it controls price but may never fill. A **stop order** (stop-loss) becomes a market order once the stock trades at a trigger price, called the stop price. A **stop-limit order** becomes a limit order at the stop price instead.'},
      {table: {head: ['Order', 'Controls', 'Main risk'], rows: [['Market', 'Speed', 'Fill price can be worse than expected'], ['Limit', 'Price', 'May not fill'], ['Stop', 'A trigger to sell or buy', 'Fills at market, possibly far below the stop'], ['Stop-limit', 'Trigger and price', 'May not fill if price jumps past the limit']]}}
    ]},
    {h: 'Using them', blocks: [
      {p: 'Market orders suit large, liquid stocks when speed matters. Limit orders suit thin stocks, volatile moments and extended hours. Stops can limit losses, but in a sudden drop or an overnight gap a stop can fill well below its trigger. Orders may also be **day orders**, which expire at the close, or **good-till-canceled**, which stay open for a period set by the broker.'},
      chk('Sam holds a stock at $40 and sets a stop at $35. The stock opens at $30 after bad news. What likely happens?', 'He sells near $30', ['He sells at exactly $35', 'Nothing happens', 'He buys more shares'], ['A stop becomes a market order; it does not guarantee the stop price.', 'Trading below $35 triggers the stop.', 'A sell stop sells; it never buys.'], 'The gap triggers the stop, which then sells at the best available price, near $30.')
    ]}
  ],
  terms: [['Stop order', 'An order that becomes a market order at a trigger price.'], ['Stop-limit order', 'An order that becomes a limit order at a trigger price.'], ['Good-till-canceled', 'An order that stays open beyond one day until filled or canceled.']],
  recap: ['Market = speed; limit = price control.', 'Stops trigger at a price but fill at market.', 'Stop-limits may not fill in a fast move.'],
  sources: [SRC.orders, SRC.finraOrders],
  quiz: [
    q('F', 'concept', 'Which order type guarantees price but not execution?', 'Limit', ['Market', 'Stop', 'Any order'], 'A limit order fills only at the limit or better, so it may not fill.'),
    q('F', 'concept', 'What does a stop order become when its stop price is reached?', 'A market order', ['A limit order', 'A canceled order', 'A dividend'], 'Once triggered, a stop order executes at the best available price.'),
    q('F', 'concept', 'When does a day order expire if unfilled?', 'At that day’s close', ['After a year', 'Never', 'At the next IPO'], 'Day orders last only for the trading day they are placed.'),
    q('A', 'scenario', 'Ana wants to buy a thinly traded stock but pay no more than $12. Which order fits?', 'A $12 buy limit', ['A market order', 'A sell stop', 'A day-old quote'], 'A buy limit caps the price she will pay.'),
    q('A', 'scenario', 'A stock at $60 has a stop-limit to sell: stop $55, limit $54. It gaps to $50. What happens?', 'It likely does not fill', ['Sells at $55', 'Sells at $50', 'Buys at $54'], 'The order becomes a $54 sell limit, which cannot fill while the price is $50.'),
    c('A', 'Ben buys 50 shares at $80 and a stop sells them at $71. What is his loss before fees?', 'product', [50, 9], 'usd', [9, 71, 4000], ok => `The loss per share is 80 − 71 = 9, times 50 shares: ${ok}.`),
    q('N', 'reasoning', 'Why can a stop order fill well below its stop price?', 'It fills at market', ['Brokers ignore it', 'Stops are limits', 'Prices never gap'], 'In a gap or fast fall, the next available price may be far lower.'),
    q('N', 'reasoning', 'Why use limit orders more in extended hours?', 'Prices can jump', ['They are required always', 'They earn interest', 'They avoid all fees'], 'Thin markets can fill market orders at extreme prices.')
  ]
},
{
  title: 'Trading Halts and Circuit Breakers', level: 'Analytical', minutes: 9,
  objectives: ['Explain why trading is sometimes halted.', 'Describe market-wide circuit breakers.', 'Interpret a halt in an individual stock.'],
  intro: 'Sometimes trading stops on purpose. Exchanges and regulators use halts and circuit breakers to slow markets down during extreme moves or while important news spreads, giving investors time to absorb information.',
  sections: [
    {h: 'Single-stock halts', blocks: [
      {p: 'An exchange may halt trading in one stock while the company releases major news, such as a merger, so that all investors can see it before trading resumes. Individual stocks can also pause briefly when prices move too far too fast under rules that limit extreme swings. A halt does not mean something is wrong with the company, but it often signals important news.'}
    ]},
    {h: 'Market-wide circuit breakers', blocks: [
      {p: '**Market-wide circuit breakers** pause trading across U.S. exchanges after a large one-day drop in the S&P 500 index from the prior day’s close. The levels are a decline of 7% (Level 1) and 13% (Level 2), which can trigger a temporary pause, and 20% (Level 3), which halts trading for the rest of the day. The pauses aim to reduce panic and let investors and firms assess information.'},
      {calc: {title: 'Worked example: trigger levels (fictional index value)', given: ['The S&P 500 closed yesterday at 5,000.'], steps: ['Level 1 (7%): 5,000 × 0.93 = 4,650.', 'Level 2 (13%): 5,000 × 0.87 = 4,350.', 'Level 3 (20%): 5,000 × 0.80 = 4,000.'], result: 'A fall to 4,650 could trigger the first pause; at 4,000 trading stops for the day.'}},
      chk('The S&P 500 falls 20% from the prior close. What happens under the circuit breaker rules?', 'Trading stops for the day', ['A 1-minute pause only', 'Nothing at all', 'Trading doubles'], ['A brief pause applies to smaller declines, not 20%.', 'A 20% drop is the highest trigger level.', 'Circuit breakers slow or stop trading, never increase it.'], 'A Level 3 decline of 20% halts market-wide trading for the rest of the day.')
    ]}
  ],
  terms: [['Trading halt', 'A temporary stop in trading of a security.'], ['Circuit breaker', 'A rule that pauses trading after a large market drop.'], ['S&P 500', 'A widely followed index of large U.S. stocks.']],
  recap: ['Single stocks can be halted for news or extreme moves.', 'Market-wide breakers trigger at 7%, 13% and 20% S&P 500 drops.', 'Pauses give time to absorb information.'],
  sources: [SRC.circuitBreakers, SRC.exchangeGloss],
  quiz: [
    q('F', 'concept', 'Which index sets the market-wide circuit breaker levels?', 'The S&P 500', ['The CPI', 'The prime rate', 'Treasury yields'], 'Breakers are based on declines in the S&P 500 from the prior close.'),
    q('F', 'concept', 'At what S&P 500 decline does the first market-wide level apply?', '7%', ['1%', '20%', '50%'], 'Level 1 is a 7% decline from the previous close.'),
    q('F', 'concept', 'Why might an exchange halt a single stock?', 'Major news is pending', ['It is lunchtime', 'Taxes are due', 'The CEO is traveling'], 'Halts let important news spread before trading resumes.'),
    c('A', 'The S&P 500 closed at 6,000. At what level would a 13% decline be reached?', 'product', [6000, 0.87], 'num1', [780, 5220.5, 5580], ok => `Multiply the close by 1 − 0.13: 6,000 × 0.87 = ${ok}.`),
    c('A', 'The S&P 500 closed at 4,800. What level marks a 7% decline?', 'product', [4800, 0.93], 'num1', [336, 4500, 4740], ok => `Multiply the close by 1 − 0.07: 4,800 × 0.93 = ${ok}.`),
    q('A', 'scenario', 'A stock is halted just before a merger announcement. What should investors expect?', 'A price move on reopening', ['No change ever', 'The company to close', 'Automatic refunds'], 'Merger news usually changes the price once trading resumes.'),
    q('N', 'reasoning', 'Why might circuit breakers help in a panic?', 'They give time to assess', ['They guarantee recovery', 'They raise prices', 'They cancel losses'], 'Pausing lets investors absorb information instead of reacting in a rush.'),
    q('N', 'reasoning', 'Why doesn’t a halt alone mean a company is in trouble?', 'Good news can trigger one', ['Only bad news triggers halts', 'Halts are always good', 'Halts end the company'], 'Halts often precede big news, which can be positive or negative.')
  ]
},
{
  title: 'Stock Markets Around the World', level: 'Foundational', minutes: 8,
  objectives: ['Name major non-U.S. stock markets.', 'Explain how time zones create a global trading day.', 'Describe how U.S. investors can own foreign stocks.'],
  intro: 'Stock markets operate in many countries, and as one region closes another opens. Global markets influence each other, and U.S. investors can own foreign companies directly or through funds.',
  sections: [
    {h: 'A trading day that follows the sun', blocks: [
      {p: 'Major stock markets include those in London, Tokyo, Hong Kong, Shanghai, Frankfurt, Paris and Toronto. Because of time zones, Asian markets trade first in the global day, then Europe, then the Americas. News during the U.S. night, such as a sharp move in Asia, can affect how U.S. markets open. Each market has its own regulators, currency, holidays and trading hours.'},
      {table: {head: ['Region', 'Example markets', 'Trades while the U.S. is…'], rows: [['Asia-Pacific', 'Tokyo, Hong Kong, Shanghai', 'Mostly asleep'], ['Europe', 'London, Frankfurt, Paris', 'Waking up and opening'], ['Americas', 'New York, Toronto', 'At work']]}}
    ]},
    {h: 'Owning foreign stocks', blocks: [
      {p: 'U.S. investors can buy shares of some foreign companies that also list in the U.S., or buy international mutual funds and ETFs that hold many foreign stocks. Investing abroad adds diversification, but it also brings **currency risk**: if the foreign currency weakens against the dollar, the investment is worth fewer dollars even if the local share price is unchanged. Rules, disclosure and liquidity also differ by country.'},
      chk('A Japanese stock is flat in yen, but the yen falls 10% against the dollar. What happens for a U.S. investor?', 'The holding loses value', ['It gains 10%', 'Nothing changes', 'It is insured'], ['A weaker yen buys fewer dollars, so value falls.', 'Currency moves affect the dollar value.', 'No insurance covers currency losses.'], 'Converted back into dollars, the unchanged yen price is worth about 10% less.')
    ]}
  ],
  terms: [['Global markets', 'Stock markets operating in different countries.'], ['Currency risk', 'The chance that exchange-rate moves change an investment’s value.'], ['International fund', 'A fund that holds stocks of companies outside the U.S.']],
  recap: ['Markets open in sequence across time zones.', 'Foreign markets have their own rules and currencies.', 'Investing abroad adds diversification and currency risk.'],
  sources: [SRC.exchangeGloss, SRC.stocks],
  quiz: [
    q('F', 'concept', 'Which region’s markets usually trade first in the global day?', 'Asia-Pacific', ['The Americas', 'Europe', 'Antarctica'], 'Because of time zones, Asian markets open first, then Europe, then the Americas.'),
    q('F', 'concept', 'What is currency risk?', 'Exchange rates change value', ['Banks fail', 'Taxes rise', 'Stocks are delisted'], 'Moves in exchange rates change the home-currency value of foreign investments.'),
    q('A', 'scenario', 'Asian markets fall sharply overnight. What might U.S. investors see at the open?', 'Weaker U.S. prices', ['Exchanges closed', 'Guaranteed gains', 'No effect possible'], 'Global news often spills over into how U.S. markets open.'),
    q('A', 'scenario', 'A stock rises 5% in euros and the euro rises 3% against the dollar. Roughly what does a U.S. investor see?', 'About +8%', ['About +2%', 'About −8%', 'Exactly 0%'], 'Both the stock and the currency gains add up in dollar terms, about 8%.'),
    q('A', 'scenario', 'Zoe wants foreign stocks without picking them herself. What option fits?', 'An international fund', ['A U.S. savings bond', 'A local CD', 'A checking account'], 'International funds hold many foreign stocks in one investment.'),
    q('A', 'data', 'London trades 3 a.m. to 11:30 a.m. ET. Can a U.S. investor react there at noon ET?', 'No, it is closed', ['Yes, it is open', 'Only on weekends', 'Only in yen'], 'By noon Eastern the London session has ended.'),
    q('N', 'reasoning', 'Why can international stocks diversify a U.S. portfolio?', 'Economies differ', ['They never fall', 'They are insured', 'They pay fixed returns'], 'Different economies and sectors do not always rise and fall together.'),
    q('N', 'reasoning', 'Why can a foreign stock lose dollar value while rising locally?', 'The currency weakened', ['Fees doubled', 'The U.S. taxed it', 'Exchanges merged'], 'A falling foreign currency can outweigh a local price gain.')
  ]
},
{
  title: 'Electronic and High-Speed Trading', level: 'Analytical', minutes: 9,
  objectives: ['Describe how electronic trading changed markets.', 'Explain best execution.', 'Assess what speed means for long-term investors.'],
  intro: 'Trading floors once buzzed with shouting brokers. Today most orders are matched by computers in microseconds. Electronic trading lowered costs for everyday investors, but it also raised new questions about speed, routing and fairness.',
  sections: [
    {h: 'From floors to computers', blocks: [
      {p: 'Electronic trading made it cheaper and faster to trade. Spreads on large stocks narrowed, and many brokers now charge no commission on online stock trades. Some firms use **algorithmic trading**, computer programs that place orders by rules, and **high-frequency trading**, which uses extreme speed to trade many times a second. These firms often act as market makers and add liquidity, though critics worry about fairness and sudden volatility.'},
      {p: 'Because a stock can trade on many venues, brokers must route orders well. Brokers are expected to seek **best execution**: the most favorable terms reasonably available for a customer’s order, considering price, speed and likelihood of execution.'}
    ]},
    {h: 'What it means for you', blocks: [
      {p: 'For long-term investors, a few milliseconds rarely matter. What matters more is total cost: spreads, any fees and the price impact of large orders. Using limit orders, trading liquid stocks during regular hours and avoiding frequent trading keep costs low. “Commission-free” does not mean cost-free: the spread is still paid, and how brokers are paid for routing orders is disclosed in their reports.'},
      {calc: {title: 'Worked example: costs of frequent trading (fictional)', given: ['Each round trip (buy then sell) costs about $5 in spread on a typical trade.'], steps: ['Trading 4 round trips a year: 4 × 5 = $20.', 'Trading 200 round trips a year: 200 × 5 = $1,000.'], result: 'Frequent trading multiplies small costs into large ones, even with no commission.'}},
      chk('For a long-term investor buying an index fund once a month, which matters most?', 'Total costs over time', ['Microsecond speed', 'Trading floor noise', 'Order routing tricks'], ['Speed advantages matter to high-frequency traders, not monthly buyers.', 'Floor activity is no longer the main way trades happen.', 'Routing matters, but total cost is the bigger factor for her.'], 'Spreads, fees and fund costs add up over years and matter far more than speed.')
    ]}
  ],
  terms: [['Algorithmic trading', 'Using computer programs to place orders by rules.'], ['High-frequency trading', 'Trading at extreme speed, many times a second.'], ['Best execution', 'A broker’s duty to seek the most favorable terms reasonably available.']],
  recap: ['Electronic trading lowered costs and narrowed spreads.', 'Brokers must seek best execution across venues.', 'For long-term investors, total cost matters more than speed.'],
  sources: [SRC.brokerDealers, SRC.marketMaker, SRC.finraOrders],
  quiz: [
    q('F', 'concept', 'What is algorithmic trading?', 'Orders placed by programs', ['Trading by phone', 'Buying only bonds', 'Paying with checks'], 'Computer programs follow rules to place and manage orders.'),
    q('F', 'concept', 'What must brokers seek when routing customer orders?', 'Best execution', ['The highest fee', 'The slowest venue', 'Their own profit only'], 'Brokers are expected to seek the most favorable terms reasonably available.'),
    q('A', 'scenario', 'An app advertises commission-free trades. What cost still applies?', 'The bid-ask spread', ['A 10% tax', 'A monthly IPO fee', 'Nothing at all'], 'Buying at the ask and selling at the bid still costs the spread.'),
    c('A', 'Each round trip costs about $6 in spread. What do 150 round trips a year cost?', 'product', [150, 6], 'usd', [156, 90, 25], ok => `Multiply trips by cost: 150 × 6 = ${ok} a year.`),
    q('A', 'scenario', 'Ivy buys a large index fund once a year. How much does high-frequency speed matter to her?', 'Very little', ['It decides her return', 'It doubles her fees', 'It sets her taxes'], 'Long holding periods make tiny speed differences irrelevant.'),
    q('A', 'scenario', 'Which habit best keeps trading costs low?', 'Trading less often', ['Trading every hour', 'Using market orders after hours', 'Chasing rumors'], 'Fewer trades mean fewer spreads and less price impact.'),
    q('N', 'reasoning', 'Why did spreads narrow as trading became electronic?', 'More competition to quote', ['Laws banned spreads', 'Prices stopped moving', 'Exchanges closed'], 'Many electronic market makers compete to offer the best bid and ask.'),
    q('N', 'reasoning', 'Why do some critics worry about high-speed trading?', 'Fairness and sudden swings', ['It is always illegal', 'It raises commissions', 'It closes exchanges'], 'Concerns include speed advantages and fast, sharp price moves.')
  ]
},
{
  title: 'Practising Trades in a Simulated Market', level: 'Analytical', minutes: 9,
  objectives: ['Plan a trade before placing it.', 'Record and review simulated trades.', 'Explain how a simulation differs from a real market.'],
  intro: 'Practice builds skill without risking money. TradeQuest’s market is a simulation: no real money moves and no real orders are sent. Used well, it lets you rehearse the steps of investing and learn from mistakes that cost nothing.',
  sections: [
    {h: 'Planning a trade', blocks: [
      {p: 'Before any trade, real or simulated, write a short plan: why you are buying, how much of your portfolio it will be, what would make you sell, and what the trade costs. Checking the quote, the spread and recent news turns a click into a decision. After the trade, record the date, price and reason so you can review it later.'},
      {calc: {title: 'Worked example: sizing a simulated trade (fictional)', given: ['Simulated portfolio: $10,000. Plan: put no more than 10% in one stock trading at $40.'], steps: ['Maximum amount: 10% × 10,000 = $1,000.', 'Shares: 1,000 ÷ 40 = 25 shares.'], result: 'Buying 25 shares keeps this one position at about 10% of the portfolio.'}}
    ]},
    {h: 'Simulation versus reality', blocks: [
      {p: 'TradeQuest fills simulated orders at once at its simulated price. Real markets differ: orders route through brokers, spreads and gaps affect fills, limit orders may not fill, trades settle T+1 and real money brings real emotions. A simulation cannot reproduce the feeling of losing real savings, so practise the habits that matter most: planning, position sizing, diversification and reviewing results honestly.'},
      chk('In TradeQuest, what happens to real money when you buy a stock?', 'None moves', ['It leaves your bank', 'It goes to the company', 'It is lent to a broker'], ['TradeQuest never connects to a bank account.', 'No real shares are bought from any company.', 'There is no real broker; the market is simulated.'], 'The market is a simulation: trades use virtual cash only.')
    ]}
  ],
  terms: [['Trade plan', 'A written reason, size and exit rule for a trade.'], ['Position size', 'How much of a portfolio is in one investment.'], ['Simulation', 'A practice market using virtual money.']],
  recap: ['Plan the reason, size, exit and cost before trading.', 'Record trades and review them honestly.', 'Simulations teach habits but cannot copy real fills or emotions.'],
  sources: [SRC.orders, SRC.stocks],
  quiz: [
    q('F', 'concept', 'In TradeQuest’s market, what kind of money is used?', 'Virtual money', ['Your bank balance', 'A credit card', 'A real brokerage account'], 'The market is a simulation that uses virtual cash only.'),
    q('F', 'concept', 'Which belongs in a trade plan?', 'A reason to sell', ['A rumor source', 'A promise it can’t lose', 'A friend’s guess'], 'Deciding in advance what would make you sell keeps choices disciplined.'),
    c('A', 'A $20,000 simulated portfolio caps one stock at 5%. How much can go into it?', 'share', [20000, 5], 'usd', [100, 4000, 5000], ok => `Multiply the portfolio by the cap: 5% × 20,000 = ${ok}.`),
    c('A', 'You plan $1,500 for a stock priced at $60. How many shares is that?', 'ratio', [1500, 60], 'int', [90, 15, 60], ok => `Divide the amount by the price: 1,500 ÷ 60 = ${ok} shares.`),
    q('A', 'scenario', 'Tom bought a stock on a tip and has no idea why it fell. What habit would help?', 'Writing a trade plan', ['Trading more often', 'Ignoring results', 'Using bigger positions'], 'A written reason makes it possible to review whether the idea held up.'),
    q('A', 'scenario', 'Which real-market feature does an instant simulated fill leave out?', 'Spreads and gaps', ['Ticker symbols', 'Share prices', 'Portfolio totals'], 'Real fills depend on spreads, liquidity and gaps that simulations simplify.'),
    q('N', 'reasoning', 'Why practise in a simulation before investing real money?', 'Mistakes cost nothing', ['Simulations guarantee profits', 'Real markets are closed', 'It is required by law'], 'Learning the steps with virtual money avoids paying for early mistakes.'),
    q('N', 'reasoning', 'What can a simulation not fully teach?', 'Real emotions of loss', ['Reading a quote', 'Sizing a position', 'Keeping a journal'], 'Losing real savings feels different, which practice cannot fully copy.')
  ]
}
];

const exam = [
  x(1, 'F', 'concept', 'How do exchanges usually rank orders at the same price?', 'By time received', ['By order size', 'By lowest fees paid', 'By broker name'], 'At the same price, the earliest order usually fills first.'),
  x(1, 'N', 'reasoning', 'Why does public price reporting help investors?', 'Everyone sees one market', ['It hides trades', 'It sets profits', 'It removes risk'], 'Transparency lets all investors trade on the same price information.'),
  x(2, 'F', 'concept', 'Which is a well-known U.S. stock exchange?', 'The NYSE', ['The FDIC', 'The IRS', 'The CFPB'], 'The New York Stock Exchange is one of the major U.S. exchanges.'),
  x(2, 'A', 'scenario', 'A heavily promoted OTC stock has few public reports. What is the safest view?', 'Treat it as high risk', ['It is a sure gain', 'It is FDIC insured', 'It is SEC endorsed'], 'Thin information and hype are warning signs.'),
  x(3, 'F', 'concept', 'What does SEC review of an IPO filing focus on?', 'Disclosure', ['Investment merit', 'Future price', 'Dividend size'], 'The SEC checks disclosure; it does not judge whether to invest.'),
  x(3, 'A', 'scenario', 'A company’s price falls below the exchange minimum for months. What may follow?', 'Delisting', ['A tax refund', 'SIPC payment', 'An IPO'], 'Failing listing standards can lead to removal from the exchange.'),
  xc(4, 'A', 'A stock trades at $48 with 250,000,000 shares outstanding. What is its market cap?', 'product', [48, 250000000], 'usd', [250000000, 5208333, 1200000000], ok => `Multiply price by shares: 48 × 250,000,000 = ${ok}.`),
  x(4, 'N', 'reasoning', 'What does a price near the top of the 52-week range tell you?', 'Where it sits in the year', ['It will fall', 'It will rise', 'It is a bargain'], 'The range gives context but does not forecast the next move.'),
  x(5, 'F', 'concept', 'What are regular U.S. trading hours for listed stocks?', '9:30 a.m.–4:00 p.m. ET', ['8 a.m.–5 p.m. ET', '24 hours', '10 a.m.–2 p.m. ET'], 'The regular session runs 9:30 a.m. to 4:00 p.m. Eastern.'),
  x(5, 'A', 'scenario', 'Why might an after-hours market order fill at a poor price?', 'Low liquidity', ['High liquidity', 'Fixed prices', 'Free trading'], 'Fewer participants after hours mean wider spreads and bigger swings.'),
  x(6, 'F', 'concept', 'Which order controls price but may not fill?', 'Limit', ['Market', 'Stop', 'Day market'], 'Limit orders trade only at the set price or better.'),
  xc(6, 'A', 'Lia buys 40 shares at $55 and a stop sells them at $49. What is the loss before fees?', 'product', [40, 6], 'usd', [6, 49, 2200], ok => `Each share lost 55 − 49 = 6, times 40 shares: ${ok}.`),
  x(7, 'F', 'concept', 'Which S&P 500 decline halts market-wide trading for the day?', '20%', ['7%', '13%', '3%'], 'Level 3, a 20% decline, stops trading for the rest of the day.'),
  xc(7, 'A', 'The S&P 500 closed at 5,500. What level marks a 7% decline?', 'product', [5500, 0.93], 'num1', [385, 5115.5, 5430], ok => `Multiply the close by 1 − 0.07: 5,500 × 0.93 = ${ok}.`),
  x(8, 'A', 'scenario', 'A foreign stock is flat locally but its currency rises versus the dollar. What does a U.S. holder see?', 'A gain', ['A loss', 'No change', 'A halt'], 'A stronger foreign currency converts into more dollars.'),
  x(8, 'F', 'concept', 'Why do Asian markets trade while the U.S. sleeps?', 'Time zones', ['Holidays', 'Regulation', 'Taxes'], 'Different time zones put Asian sessions during the U.S. night.'),
  x(9, 'F', 'concept', 'What duty do brokers have when routing orders?', 'Seek best execution', ['Charge the most', 'Use one venue', 'Delay orders'], 'Brokers must seek the most favorable terms reasonably available.'),
  x(9, 'N', 'reasoning', 'Why is “commission-free” not the same as cost-free?', 'Spreads still apply', ['Taxes are zero', 'Prices are fixed', 'Brokers pay you'], 'The bid-ask spread is still paid on each round trip.'),
  xc(10, 'A', 'A $15,000 simulated portfolio caps a position at 8%. How much can go into one stock?', 'share', [15000, 8], 'usd', [120, 1875, 8000], ok => `Multiply the portfolio by the cap: 8% × 15,000 = ${ok}.`),
  x(10, 'N', 'reasoning', 'Which real-market feature can a simulation not fully copy?', 'The stress of real loss', ['Reading quotes', 'Sizing trades', 'Keeping records'], 'Real money brings emotions that practice with virtual money cannot fully reproduce.')
];

module.exports = {unit: 11, tier: 'compact', status: 'complete', title: 'Stock Markets and Exchanges', lessons, exam, sources: SRC};
