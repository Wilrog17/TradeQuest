/* Unit 41: How Stock Prices Move (compact tier, plain-language standard). Opens phase 4, markets and trading.
   Builds on the exchanges unit: here the focus is why the price changes from trade to trade and day to day.
   Facts checked 2026-12-11 against sources already verified for earlier units:
   - Exchanges match buyers and sellers; market makers quote prices to buy and sell (Investor.gov glossary: Stock
     Exchange; Market Maker).
   - Market-wide trading pauses (circuit breakers) and single-stock pauses exist to slow extreme moves (Investor.gov
     glossary: Market Volatility Procedures and Circuit Breakers). Exact trigger levels are not stated here.
   - Stock prices can fall and returns are not guaranteed (Investor.gov, Stocks FAQs).
   Expectations, surprises, discount rates and volatility are described in general terms. All companies and numbers
   are fictional. */
const {pick} = require('./sources');
const {q, x, c, xc, chk} = require('./compact');
const SRC = pick('exchangeGloss', 'marketMaker', 'circuitBreakers', 'stocks');

const lessons = [
{
  title: 'A Price Is the Last Trade', level: 'Foundational', minutes: 5,
  objectives: ['Explain what a quoted share price is.', 'Link each trade to a buyer and a seller.', 'See why prices change all day.'],
  intro: 'The price you see on a stock screen looks like a fact, but it is simply the price of the most recent trade. The next trade can happen at a different price, and that is all a price move is.',
  sections: [
    {h: 'Every trade has two sides', blocks: [
      {p: 'A **trade** happens when a buyer and a seller agree on a price. The exchange records it, and that price becomes the **last price** shown on screens. For every share bought, a share was sold, so “more buyers than sellers” really means buyers are more eager and willing to pay more.'},
      {table: {head: ['Time', 'Trade', 'Last price'], rows: [['10:00:01', '100 shares at $50.00', '$50.00'], ['10:00:04', '20 shares at $50.02', '$50.02'], ['10:00:09', '300 shares at $49.98', '$49.98']]}}
    ]},
    {h: 'Why it never sits still', blocks: [
      {p: 'Thousands of people and firms trade popular shares every minute. Each has a different view of value, different cash needs and different timing. As they place and cancel orders, the price at which the next trade happens keeps shifting by small amounts.'},
      {p: 'A last price is therefore a snapshot, not a verdict on value. A share that last traded at $50 is not “worth” exactly $50; it is simply where the latest buyer and seller met.'},
      chk('A share last traded at $49.98. What does that number tell you?', 'Where the latest buyer and seller met', ['The exact value of the business', 'The price every future trade will use', 'The price set by the exchange for the day'], ['Value is an estimate; the price is just the latest trade.', 'The next trade can happen at a different price.', 'Exchanges match orders; they don’t set a daily price.'], 'The last price is simply where the most recent trade happened.')
    ]}
  ],
  terms: [['Last price', 'The price of the most recent trade.'], ['Trade', 'An agreement between a buyer and a seller at one price.'], ['Exchange', 'A marketplace that matches buyers and sellers.']],
  recap: ['A quoted price is the last trade.', 'Every trade has a buyer and a seller.', 'The next trade can be at a new price.'],
  sources: [SRC.exchangeGloss, SRC.stocks],
  quiz: [
    q('F', 'concept', 'What does the “last price” of a share show?', 'The price of the most recent trade', ['The average price over the last year of trading', 'The price the company itself sets each morning', 'The value of the company’s assets per share'], 'Screens show where the latest trade happened.'),
    q('F', 'concept', 'When does a trade take place?', 'When a buyer and seller agree', ['When a company announces news', 'At the end of each hour, by rule', 'Whenever a broker sends an email'], 'A trade needs both sides to agree on a price.'),
    c('A', 'A share traded at $50.00, then $49.98. How much did the price change?', 'diff', [49.98, 50], 'usd2', [0.2, 2, 99.98], ok => `Subtract the earlier price from the later one: 49.98 − 50.00 = ${ok}.`),
    q('A', 'scenario', 'A friend says “more buyers than sellers pushed it up.” What is more accurate?', 'Buyers were more eager to pay up', ['There were truly more shares bought than sold', 'Sellers were forced off the exchange', 'The exchange raised the price by rule'], 'Every share bought was sold; eager buyers raise the price.'),
    q('A', 'scenario', 'Two trades of the same share happen seconds apart at different prices. Why?', 'Views and timing differ between traders', ['One trade must have been a mistake', 'Prices only change once a day', 'The exchange charges a different fee'], 'Many traders with different views keep shifting the price.'),
    c('A', 'You buy 20 shares at $50.02. How much do they cost before fees?', 'product', [20, 50.02], 'usd2', [70.02, 50.02, 1004], ok => `Multiply shares by price: 20 × $50.02 = ${ok}.`),
    q('N', 'reasoning', 'Why is the last price not the “true” value of a business?', 'It only shows where the latest trade met', ['Prices are always far below value', 'Value is set by the exchange', 'True value is printed in the 10-K'], 'Value is an estimate; price is the latest agreement.'),
    q('N', 'reasoning', 'Why do busy shares change price many times a minute?', 'Many traders keep placing new orders', ['Exchanges reset prices every second', 'Companies update prices constantly', 'Brokers set new prices hourly'], 'Each new order can change where the next trade happens.')
  ]
},
{
  title: 'The Order Book', level: 'Foundational', minutes: 6,
  objectives: ['Read a simple order book.', 'Explain the best bid and best ask.', 'See how orders move the price.'],
  intro: 'Behind every price is a list of people waiting to buy and sell. This list, the order book, shows what will happen when the next eager buyer or seller arrives.',
  sections: [
    {h: 'Two queues', blocks: [
      {p: 'An **order book** lists waiting buy orders (bids) and sell orders (asks) at different prices. The highest bid is the **best bid**; the lowest ask is the **best ask**. A trade happens when someone accepts one of these, or when a bid and an ask meet.'},
      {table: {head: ['Bids (buy)', 'Shares', 'Asks (sell)', 'Shares'], rows: [['$49.99', '200', '$50.01', '150'], ['$49.98', '500', '$50.02', '300'], ['$49.97', '800', '$50.03', '400']]}}
    ]},
    {h: 'How orders move the price', blocks: [
      {p: 'Suppose a buyer wants 400 shares right away. They take the 150 offered at $50.01 and then 250 of the 300 at $50.02. The last price moves from $50.01 to $50.02. A large, urgent order “walks” through several price levels.'},
      {p: 'If many urgent buyers arrive, they keep using up the asks and the price climbs. If urgent sellers arrive, they use up the bids and the price falls. Thin order books, with few shares waiting, move more for the same size of order. Busy shares usually have deep books, so single orders barely nudge them.'},
      chk('In the book above, a buyer wants 150 shares right now. What price will they pay?', '$50.01', ['$49.99', '$50.03', '$50.00'], ['$49.99 is the best bid, the price buyers are offering, not what sellers want.', '$50.03 is further up the book; 150 shares are available at $50.01.', 'No order is waiting at exactly $50.00.'], 'The best ask, $50.01, has exactly 150 shares waiting.')
    ]}
  ],
  terms: [['Order book', 'The list of waiting buy and sell orders at each price.'], ['Best bid', 'The highest price a buyer is waiting to pay.'], ['Best ask', 'The lowest price a seller is waiting to accept.']],
  recap: ['The order book shows waiting bids and asks.', 'Urgent orders use up the book and move the price.', 'Thin books move more for the same order.'],
  sources: [SRC.exchangeGloss, SRC.marketMaker],
  quiz: [
    q('F', 'concept', 'What does an order book list?', 'Waiting buy and sell orders at each price', ['Every trade made in the last ten years', 'The company’s customers and suppliers', 'The broker’s fees for each kind of trade'], 'It shows bids and asks waiting to be filled.'),
    q('F', 'concept', 'Which price is the best ask in an order book?', 'The lowest price a seller will accept', ['The highest price any seller has ever asked', 'The price of yesterday’s final trade', 'The average of all buy orders today'], 'Buyers who want to trade now pay the best ask.'),
    c('A', 'A buyer takes 150 shares at $50.01 and 250 at $50.02. What is the total cost?', 'sum', [7501.5, 12505], 'usd2', [20000, 7501.5, 20008], ok => `Add the two fills: $7,501.50 + $12,505.00 = ${ok}.`),
    c('A', 'The best bid is $49.99 and the best ask $50.01. What is the gap?', 'diff', [50.01, 49.99], 'usd2', [100, 0.01, 0.2], ok => `Subtract the best bid from the best ask: 50.01 − 49.99 = ${ok}.`),
    q('A', 'scenario', 'An urgent seller wants 700 shares right now. What happens to the price?', 'It falls as the bids are used up', ['It rises as the asks are used up', 'It stays exactly where it is', 'The order is refused by the exchange'], 'Selling into the bids pushes the last price down.'),
    q('A', 'scenario', 'Only 50 shares wait at each price. A 2,000-share order arrives. What is likely?', 'A large price move', ['No change in price at all', 'A smaller move than usual', 'The shares are created by the exchange'], 'Thin books move more for the same order size.'),
    q('N', 'reasoning', 'Why does a big urgent order “walk the book”?', 'It uses up several price levels', ['Exchanges split it by rule', 'It is always filled at one price', 'Brokers hold it until tomorrow'], 'Each level has limited shares, so the order moves to worse prices.'),
    q('N', 'reasoning', 'Why do thinly traded shares jump more on news?', 'Few orders wait at each price', ['They have more buyers than sellers', 'Their prices are set by companies', 'They are never traded on exchanges'], 'With little waiting, each order moves the price further.')
  ]
},
{
  title: 'News, Expectations and Surprises', level: 'Applied', minutes: 6,
  objectives: ['Explain why prices react to surprises.', 'Tell good news from better-than-expected news.', 'Read a fictional news reaction.'],
  intro: 'Why does a share sometimes fall after a company reports record profits? Because prices already reflect what investors expected. Prices move when reality differs from those expectations.',
  sections: [
    {h: 'Prices hold expectations', blocks: [
      {p: 'A share price reflects what investors, on average, expect about a company’s future. When news arrives, the question is not “is it good?” but “is it better or worse than expected?” Only the **surprise** part tends to move the price.'},
      {table: {head: ['Fictional news', 'Expected', 'Actual', 'Likely move'], rows: [['Quarterly profit', '$1.00 a share', '$1.20', 'Up'], ['Quarterly profit', '$1.00 a share', '$1.00', 'Little change'], ['Record sales', '+15%', '+8%', 'Down']]}}
    ]},
    {h: 'Reading reactions', blocks: [
      {p: 'Expectations come from analyst forecasts, company guidance and general mood. A firm that grows 8% when investors hoped for 15% can fall even though 8% is good growth. A struggling firm that loses less than feared can rise.'},
      {p: 'Not all moves follow news. Some come from large investors buying or selling for their own reasons, or from the whole market moving. Be careful about explaining every move after the fact. A neat story written afterwards can make a random swing look like it had an obvious cause.'},
      chk('Profit rose 10%, but investors expected 20%. The share fell. Why?', 'The result was below expectations', ['Profit growth is always bad news', 'The exchange penalizes small growth', 'Profit doesn’t affect share prices'], ['Growth is usually good; here it fell short of hopes.', 'Exchanges don’t penalize companies for results.', 'Profit expectations are a main driver of prices.'], 'The price already held 20% growth, so 10% was a disappointment.')
    ]}
  ],
  terms: [['Expectations', 'What investors, on average, think will happen.'], ['Surprise', 'The gap between actual results and expectations.'], ['Guidance', 'A company’s own forecast of its future results.']],
  recap: ['Prices already reflect expectations.', 'Surprises, not news itself, move prices.', 'Not every move has a clear news cause.'],
  sources: [SRC.stocks, SRC.exchangeGloss],
  quiz: [
    q('F', 'concept', 'What usually moves a share price on news?', 'The part that is a surprise', ['Any news, whether expected or not', 'Only news released before 9 a.m.', 'The length of the news report'], 'Expected news is already in the price, so only the surprise part moves it.'),
    q('F', 'concept', 'What is company guidance?', 'The firm’s own forecast of results', ['Advice from the exchange on what to buy', 'A legal rule about trading hours', 'The broker’s list of popular shares'], 'Guidance shapes what investors expect, so it often drives the price reaction.'),
    c('A', 'Profit was expected at $1.00 a share and came in at $1.20. How big was the surprise?', 'pctChange', [1, 1.2], 'pct1', [0.2, 120, 16.7], ok => `Compare actual with expected: (1.20 − 1.00) ÷ 1.00 = ${ok} above expectations.`),
    q('A', 'scenario', 'A struggling firm loses $5M, much less than the $20M feared. What might the share do?', 'Rise on the better-than-feared result', ['Fall, because any loss is bad news', 'Stay still until it makes a profit', 'Stop trading for the rest of the year'], 'Less bad than expected is a positive surprise.'),
    q('A', 'scenario', 'A company reports exactly what everyone expected. What is most likely?', 'Little change in price', ['A very large jump upward', 'A very large fall', 'A trading halt by the exchange'], 'No surprise means little new information.'),
    c('A', 'Sales growth of 15% was expected; 8% came in. How many points short?', 'diff', [15, 8], 'num1', [23, 1.9, 8], ok => `Subtract actual from expected: 15 − 8 = ${ok} percentage points short.`),
    q('N', 'reasoning', 'Why can a share fall after record profits?', 'Investors expected even more', ['Record profits are illegal', 'Profits never affect prices', 'Exchanges cap good news'], 'Falling short of high hopes is a negative surprise.'),
    q('N', 'reasoning', 'Why be careful explaining every move after it happens?', 'Some moves have no clear news cause', ['Every move has one exact cause', 'News is always published late', 'Prices never react to news'], 'Large trades or market-wide moves can also shift prices.')
  ]
},
{
  title: 'Earnings Reports and Reactions', level: 'Applied', minutes: 6,
  objectives: ['Explain why earnings days are volatile.', 'Read results against forecasts and guidance.', 'Avoid overreacting to one quarter.'],
  intro: 'Four times a year, public companies report results. These days often bring the biggest price moves of the quarter, because a lot of new information arrives at once.',
  sections: [
    {h: 'What investors compare', blocks: [
      {p: 'On results day, investors compare actual sales and earnings with forecasts, and look closely at **guidance** for the next quarter or year. Guidance often matters more than the past quarter, because the price is about the future.'},
      {table: {head: ['Fictional item', 'Forecast', 'Actual', 'Reading'], rows: [['Quarter sales', '$400M', '$410M', 'Slight beat'], ['Quarter EPS', '$0.80', '$0.82', 'Slight beat'], ['Next-year guidance', '$3.60 EPS', '$3.30 EPS', 'Big miss']]}}
    ]},
    {h: 'Keeping perspective', blocks: [
      {p: 'In the table, the quarter beat forecasts but guidance fell well short, so the share would likely fall. One quarter is a small slice of a company’s life, though. A long-term investor asks whether the result changes the thesis, not just the next week’s price.'},
      {p: 'Results days can also bring sharp moves in the simulated market here: practice trades placed just before news can swing widely. That is a lesson in risk, not a strategy to copy.'},
      chk('Quarter results beat forecasts, but next-year guidance was cut sharply. What is likely?', 'The share falls on the weak guidance', ['The share rises on the strong quarter', 'The share cannot move on results day', 'The guidance is ignored by investors'], ['A good past quarter matters less than a weaker future.', 'Results days often bring the biggest moves.', 'Guidance is one of the most watched numbers.'], 'Prices look forward, so a guidance cut usually outweighs one good quarter.')
    ]}
  ],
  terms: [['Earnings report', 'A company’s quarterly results announcement.'], ['Beat', 'Results above forecasts.'], ['Miss', 'Results below forecasts.']],
  recap: ['Results days bring lots of new information.', 'Guidance often matters more than the past quarter.', 'Ask whether results change the thesis.'],
  sources: [SRC.stocks, SRC.exchangeGloss],
  quiz: [
    q('F', 'concept', 'What does it mean when results “beat”?', 'They came in above forecasts', ['They came in below forecasts', 'They were exactly as forecast', 'They were released early by mistake'], 'A beat is a positive surprise against forecasts.'),
    q('F', 'concept', 'Why do results days often bring big moves?', 'Much new information arrives at once', ['Exchanges double prices on results days', 'Trading is closed for the whole day', 'Companies set the share price that day'], 'Sales, profit and guidance all update together.'),
    c('A', 'EPS was forecast at $0.80 and came in at $0.82. By how much did it beat?', 'diff', [0.82, 0.8], 'usd2', [1.62, 0.2, 0.8], ok => `Subtract the forecast from actual: 0.82 − 0.80 = ${ok} a share.`),
    c('A', 'Guidance fell from $3.60 to $3.30 EPS. What is the change?', 'pctChange', [3.6, 3.3], 'pct1', [-0.3, 9.1, -30], ok => `Change divided by the old guidance: (3.30 − 3.60) ÷ 3.60 = ${ok}.`),
    q('A', 'scenario', 'A share falls 12% on one weak quarter, but your thesis claims all hold. What is sensible?', 'Check whether the thesis changed', ['Sell at once because it fell', 'Buy as much as you can afford', 'Stop reading the company’s results'], 'One quarter may not change the long-term case.'),
    q('A', 'scenario', 'Which number on results day looks furthest ahead?', 'Guidance for next year', ['Last quarter’s sales', 'Last quarter’s costs', 'Last year’s dividend'], 'Guidance is the company’s view of the future.'),
    q('N', 'reasoning', 'Why can guidance matter more than past results?', 'Prices are about the future', ['Past results are often secret', 'Guidance is always accurate', 'Past results are never audited'], 'Investors value what the firm will earn next.'),
    q('N', 'reasoning', 'Why is trading just before results risky?', 'Prices can swing sharply either way', ['Prices are frozen before results', 'Results always beat forecasts', 'Brokers refuse such orders'], 'A surprise in either direction can cause a big move.')
  ]
},
{
  title: 'Interest Rates and Stock Prices', level: 'Applied', minutes: 7,
  objectives: ['Link interest rates to share values.', 'Explain why long-dated growth is sensitive.', 'Read a rate change scenario.'],
  intro: 'Stock prices often move when interest rates change, even when nothing has changed at the company. The reason goes back to how future cash is valued today.',
  sections: [
    {h: 'Rates and today’s value', blocks: [
      {p: 'In Unit 35 you valued future cash flows by discounting them. When interest rates rise, investors can earn more on safer assets like bonds, so they demand a higher return from shares. A higher **discount rate** makes the same future cash worth less today.'},
      {table: {head: ['Cash in 10 years', 'Discount rate', 'Value today'], rows: [['$100', '6%', 'about $55.84'], ['$100', '8%', 'about $46.32'], ['$100', '10%', 'about $38.55']]}}
    ]},
    {h: 'Who is most sensitive', blocks: [
      {p: 'Companies whose cash comes far in the future, such as young, fast-growing firms, are hit hardest when rates rise, because distant cash is discounted the most. Through this discounting effect alone, firms producing steady cash today are usually less sensitive. Firms with heavy debt, and shares bought mainly for their dividends, can still react strongly to rate changes for other reasons.'},
      {p: 'Rates also affect businesses directly: higher rates raise borrowing costs and can slow spending by customers. Both effects can push prices down when rates rise, and up when rates fall, though many other forces are at work too.'},
      chk('Rates rise. Which share is likely most sensitive?', 'A young firm with profits far in the future', ['A debt-free firm with steady cash today', 'A grocer with steady profits each year', 'A bank account with a fixed balance'], ['Steady cash today is discounted less.', 'A grocer’s cash comes now, so it is less sensitive.', 'A bank balance isn’t a share price.'], 'Distant cash flows lose the most value when the discount rate rises.')
    ]}
  ],
  terms: [['Discount rate', 'The return used to value future cash today.'], ['Rate sensitivity', 'How much a value changes when rates change.'], ['Present value', 'What future cash is worth today.']],
  recap: ['Higher rates mean higher discount rates.', 'Distant cash flows lose the most value.', 'Rates also change borrowing costs and spending.'],
  sources: [SRC.stocks],
  quiz: [
    q('F', 'concept', 'What happens to the value of future cash when the discount rate rises?', 'It falls', ['It rises', 'It stays the same', 'It becomes guaranteed'], 'A higher rate shrinks what future cash is worth today.'),
    q('F', 'concept', 'Why do investors demand more from shares when rates rise?', 'Safer assets now pay more', ['Shares become illegal to own', 'Companies pay fewer taxes', 'Bonds stop paying interest'], 'Better safe returns raise the bar for risky ones.'),
    c('A', '$100 in 10 years is worth $55.84 at 6% and $46.32 at 8%. How much less at 8%?', 'diff', [55.84, 46.32], 'usd2', [102.16, 46.32, 1.21], ok => `Subtract: 55.84 − 46.32 = ${ok} less today.`),
    c('A', 'A value falls from $55.84 to $46.32. What is the percent change?', 'pctChange', [55.84, 46.32], 'pct1', [-9.5, 20.6, -46.3], ok => `Change divided by the start: (46.32 − 55.84) ÷ 55.84 = ${ok}.`),
    q('A', 'scenario', 'Rates fall and nothing changes at a fast-growing firm. What might its share do?', 'Rise, as distant cash is worth more', ['Fall, as lower rates hurt every firm', 'Stay frozen until its next report', 'Stop trading until rates rise again'], 'Lower discount rates raise the value of future cash.'),
    q('A', 'scenario', 'A heavily indebted firm faces higher rates. What direct effect follows?', 'Higher borrowing costs', ['Lower borrowing costs', 'No effect on its debt', 'Its debt is cancelled'], 'Rising rates raise the cost of new and floating debt.'),
    q('N', 'reasoning', 'Why are young growth firms most rate-sensitive?', 'Most of their cash is far in the future', ['They have no shareholders', 'They pay the highest taxes', 'They never borrow money'], 'Distant cash is discounted the most, so higher rates cut its value most.'),
    q('N', 'reasoning', 'Why might a share fall on rate news with no company news?', 'The discount rate on its cash rose', ['Its profits were cut by law', 'Its shares were cancelled', 'Exchanges lowered its price'], 'The same cash flows are worth less at a higher rate.')
  ]
},
{
  title: 'Market Moves and Company Moves', level: 'Applied', minutes: 6,
  objectives: ['Split a move into market and company parts.', 'Explain why shares often move together.', 'Compare a share with its index.'],
  intro: 'On some days nearly every share rises or falls together. On others, one company moves while the rest are quiet. Telling these apart helps you understand what a move is really saying.',
  sections: [
    {h: 'Two parts of a move', blocks: [
      {p: 'A share’s daily move can be split into a **market** part, shared with most shares because of news like interest rates or the economy, and a **company** part, specific to that firm. Comparing a share with a broad index shows which part dominates.'},
      {table: {head: ['Fictional day', 'Index', 'Pellan Foods', 'Mostly…'], rows: [['Monday', '−2.0%', '−1.8%', 'Market'], ['Tuesday', '+0.1%', '+6.5%', 'Company'], ['Wednesday', '+1.5%', '−3.0%', 'Company']]}}
    ]},
    {h: 'Why shares move together', blocks: [
      {p: 'Big forces like rates, the economy and investor mood affect almost every company’s value at once. Some shares swing more than the market and some less, a tendency measured by **beta**. A beta above 1 means the share has tended to move more than the market.'},
      {p: 'In TradeQuest’s simulated market, each fictional company also moves partly with a shared market factor and partly on its own news, so you can see this split in practice. Comparing a share with the index each day quickly shows which part is which.'},
      chk('The index fell 2% and a share fell 1.8% with no company news. What drove the move?', 'Mostly the market', ['Mostly company news', 'A data error', 'Nothing at all'], ['There was no company news, and the move matched the index.', 'Moves like the market’s are common, not errors.', 'A 1.8% fall is a real move.'], 'A move close to the index with no company news is mostly market-driven.')
    ]}
  ],
  terms: [['Market move', 'The part of a price change shared with most shares.'], ['Company move', 'The part of a price change specific to one firm.'], ['Beta', 'How much a share has tended to move with the market.']],
  recap: ['Moves have a market part and a company part.', 'Compare a share with an index to tell them apart.', 'Beta shows how much a share tends to swing with the market.'],
  sources: [SRC.stocks],
  quiz: [
    q('F', 'concept', 'What is a market move?', 'A price change shared by most shares', ['A move caused by one firm’s results', 'A move that happens only at the open', 'A move caused by a single large order'], 'Broad forces like rates and the economy move many shares together.'),
    q('F', 'concept', 'What does a beta above 1 suggest?', 'The share tends to swing more than the market', ['The share never moves with the market', 'The share is guaranteed to rise faster than the market', 'The share pays a high dividend'], 'Higher beta means bigger moves than the market, historically.'),
    c('A', 'The index rose 0.1% and a share rose 6.5%. How many points did it beat the index?', 'diff', [6.5, 0.1], 'num1', [6.6, 65, 0.1], ok => `Subtract the index move: 6.5 − 0.1 = ${ok} points, mostly company-driven.`),
    c('A', 'A share with beta 1.5 and a market fall of 2%. What move would beta suggest?', 'product', [-2, 1.5], 'pct1', [-0.5, -1.3, 3], ok => `Multiply the market move by beta: −2% × 1.5 = ${ok}, as a rough guide.`),
    q('A', 'scenario', 'The index rose 1.5% but one share fell 3%. What is likely?', 'Company-specific news', ['A market-wide fall', 'A data error', 'A rule change'], 'Moving against the market points to company factors.'),
    q('A', 'scenario', 'Every share in your portfolio fell on a rate announcement. What drove it?', 'A market-wide force', ['Each company’s own news', 'Random chance only', 'Your broker’s error'], 'Rate news affects nearly all shares, so it is a market-wide force.'),
    q('N', 'reasoning', 'Why compare a share’s move with an index?', 'To separate market and company effects', ['Indexes set share prices', 'It removes all risk', 'It guarantees gains'], 'The index shows what the market part was.'),
    q('N', 'reasoning', 'Why do shares tend to move together on big news?', 'Rates and the economy affect almost all firms', ['All firms have the same owners', 'Exchanges link their prices', 'Shares can’t move alone'], 'Broad forces change many companies’ values at once.')
  ]
},
{
  title: 'Volatility', level: 'Applied', minutes: 6,
  objectives: ['Define volatility.', 'Compare calm and volatile shares.', 'Link volatility to risk and position size.'],
  intro: 'Some shares barely move in a week; others swing 5% in a day. How much a price tends to swing is called volatility, and it is one of the most important ideas in managing risk.',
  sections: [
    {h: 'Measuring swings', blocks: [
      {p: '**Volatility** describes how much a price tends to move up and down. A simple way to see it is the typical daily move, or the gap between the highest and lowest price over a period. Professionals use a statistic called standard deviation, but the idea is the same.'},
      {table: {head: ['Fictional share', 'Typical daily move', '1-year range'], rows: [['Brightway Grocers', '±0.6%', '$38–$44'], ['Quorra Chips', '±2.5%', '$60–$110'], ['Nova Biotech', '±5.0%', '$8–$31']]}}
    ]},
    {h: 'What it means for you', blocks: [
      {p: 'Higher volatility means a wider range of outcomes, in both directions. It is not the same as a bad investment, but it does mean a larger chance of a big fall at the wrong time.'},
      {p: 'Volatility should shape how much you put in one position. The same dollar amount in Nova Biotech can swing many times more than in Brightway. Units later in this course cover position sizing in detail. A useful habit is to note a share’s typical daily range before buying it. If that range would make you nervous, the position is probably too large for you. Volatility can also change over time, rising sharply in stressed markets.'},
      chk('Which share above has the highest volatility?', 'Nova Biotech', ['Brightway Grocers', 'Quorra Chips', 'They are all equal'], ['Brightway’s typical move is the smallest.', 'Quorra swings more than Brightway but less than Nova.', 'Their typical moves differ a lot.'], 'Nova’s typical daily move of ±5% is the largest.')
    ]}
  ],
  terms: [['Volatility', 'How much a price tends to swing up and down.'], ['Range', 'The gap between the highest and lowest price in a period.'], ['Standard deviation', 'A statistic measuring how spread out returns are.']],
  recap: ['Volatility is the size of typical swings.', 'High volatility means wider outcomes both ways.', 'It should shape how much you put in one position.'],
  sources: [SRC.stocks],
  quiz: [
    q('F', 'concept', 'What does volatility describe?', 'How much a price tends to swing', ['How profitable a company is each year', 'How many shares trade each day', 'How long a company has been listed'], 'Bigger typical swings, in either direction, mean higher volatility.'),
    q('F', 'concept', 'Is a volatile share always a bad investment?', 'No, but outcomes are wider', ['Yes, a volatile share is always a poor choice', 'No, it is always better', 'Yes, regulators treat volatile shares as unsuitable'], 'Volatility widens outcomes in both directions.'),
    c('A', 'A share ranged from $60 to $110 in a year. How wide is the range in dollars?', 'diff', [110, 60], 'usd2', [170, 1.83, 60], ok => `Subtract the low from the high: $110 − $60 = ${ok}.`),
    c('A', 'A $1,000 position in a share that moves ±5% a day. What is a typical daily swing?', 'product', [1000, 0.05], 'usd2', [5, 500, 1005], ok => `Multiply the position by the typical move: $1,000 × 5% = ${ok}.`),
    q('A', 'scenario', 'You need the money in three months. Which share fits better?', 'A low-volatility share', ['The most volatile share', 'Any share; it doesn’t matter', 'A share that doubled last week'], 'Short horizons can’t wait out big swings.'),
    q('A', 'scenario', 'Two positions are $1,000 each, one in a ±0.6% share and one in a ±5% share. What is true?', 'The second swings far more', ['Both swing the same amount', 'The first swings more', 'Neither ever changes'], 'Same dollars, very different typical swings.'),
    q('N', 'reasoning', 'Why should volatility affect position size?', 'Bigger swings mean bigger possible losses', ['Volatile shares never fall', 'Position size doesn’t matter', 'It lowers fees'], 'Smaller positions in volatile shares limit damage.'),
    q('N', 'reasoning', 'Why is high volatility not the same as a bad investment?', 'It describes swings, not quality', ['High volatility means higher profit', 'Volatile shares always rise', 'Volatility is set by law'], 'A good business can still have a volatile share.')
  ]
},
{
  title: 'Gaps, Halts and Circuit Breakers', level: 'Analytical', minutes: 6,
  objectives: ['Explain price gaps.', 'Describe trading halts and circuit breakers.', 'Understand the risk they pose to plans.'],
  intro: 'Prices don’t always move smoothly. Sometimes a share opens far from where it closed, and sometimes trading stops altogether for a while. These events matter because they can skip right past the prices you planned around.',
  sections: [
    {h: 'Gaps', blocks: [
      {p: 'A **gap** happens when a share opens well above or below its previous close, usually because news arrived while the market was closed. No trades happen at the prices in between, so an order meant to sell at a certain level can be filled at a much worse price.'},
      {table: {head: ['Fictional share', 'Close', 'Next open', 'Gap'], rows: [['Nova Biotech', '$20.00', '$14.00', '−30%'], ['Quorra Chips', '$80.00', '$86.40', '+8%']]}}
    ]},
    {h: 'Halts and circuit breakers', blocks: [
      {p: 'Exchanges can pause trading in a single share, for example while major news is released or after an extreme move. There are also **market-wide circuit breakers** that pause all trading after very large falls in a broad index. The aim is to give investors time to absorb information.'},
      {p: 'Pauses protect the market, but they can trap you: while trading is halted, you can’t buy or sell. Plans that assume you can always exit at a chosen price ignore this risk.'},
      chk('Nova closed at $20 and opened at $14 after bad news. Where does a plan to sell at $18 likely fill?', 'Near $14, the first price after the gap', ['At exactly $18, as planned', 'Nowhere, as gap orders are cancelled by law', 'At $20, the previous close'], ['No trades happened at $18 after the gap.', 'Orders aren’t cancelled by law because of a gap.', '$20 was the previous close, which is gone.'], 'After a gap, the first available price may be far below the planned level.')
    ]}
  ],
  terms: [['Gap', 'A jump between one close and the next open with no trades in between.'], ['Trading halt', 'A pause in trading in one share.'], ['Circuit breaker', 'A market-wide pause after a very large fall.']],
  recap: ['Gaps skip over prices with no trades.', 'Halts and circuit breakers pause trading.', 'You can’t always exit at your planned price.'],
  sources: [SRC.circuitBreakers, SRC.exchangeGloss],
  quiz: [
    q('F', 'concept', 'What is a price gap?', 'A jump from close to open with no trades between', ['A difference between two brokers’ fees', 'The gap between bid and ask prices', 'A delay in settling a trade'], 'News outside trading hours can cause gaps.'),
    q('F', 'concept', 'What does a market-wide circuit breaker do?', 'Pauses all trading after a very large fall', ['Cancels every trade made earlier that day and resets prices', 'Fixes prices at yesterday’s close', 'Closes the market for a week'], 'It gives investors time to absorb information.'),
    c('A', 'A share closed at $20 and opened at $14. What was the gap?', 'pctChange', [20, 14], 'pct1', [-6, 42.9, -60], ok => `Change divided by the close: (14 − 20) ÷ 20 = ${ok}.`),
    c('A', 'You planned to sell 100 shares at $18 but sold at $14. How much less did you get?', 'product', [100, 4], 'usd2', [14, 1800, 40], ok => `Multiply shares by the shortfall: 100 × ($18 − $14) = ${ok}.`),
    q('A', 'scenario', 'Trading in a share is halted. What can you do with your shares during the halt?', 'Nothing until trading resumes', ['Sell at yesterday’s close', 'Sell at your chosen price', 'Swap them for cash at the exchange'], 'No trades happen during a halt, so orders must wait until it ends.'),
    q('A', 'scenario', 'Why might news be released while a share is halted?', 'So everyone can absorb it first', ['So insiders can trade early', 'To hide it from investors', 'Because news is illegal in trading hours'], 'Halts give all investors time to see the news.'),
    q('N', 'reasoning', 'Why can gaps break a plan to exit at a set price?', 'No trades happen at prices in between', ['Gaps never happen to large firms', 'Exchanges guarantee planned prices', 'Brokers fill all orders at the close'], 'The next available price may be far away.'),
    q('N', 'reasoning', 'Why do exchanges pause trading at extreme moments?', 'To slow panic and let news spread', ['To lock in losses for everyone', 'To raise their trading fees', 'To stop all trading for good'], 'Pauses give investors time to absorb information and calm panic.')
  ]
},
{
  title: 'Short-Term Noise, Long-Term Value', level: 'Analytical', minutes: 6,
  objectives: ['Tell noise from meaningful change.', 'Explain why prices follow value over long periods.', 'Avoid reacting to every move.'],
  intro: 'Daily prices bounce on mood, rumors and large trades. Over years, they tend to follow what the business earns. Knowing the difference helps you avoid costly overreactions.',
  sections: [
    {h: 'Noise and signal', blocks: [
      {p: '**Noise** is price movement that tells you little about the business: daily swings, moves on rumors, or shifts caused by big funds buying and selling. A **signal** is information that changes what the business is likely to earn, such as lasting changes in sales, margins or competition.'},
      {table: {head: ['Fictional event', 'Noise or signal?'], rows: [['Share falls 2% on a quiet day', 'Mostly noise'], ['Biggest customer leaves', 'Signal'], ['Rumor of a takeover, later denied', 'Noise'], ['Margins fall for four quarters', 'Signal']]}}
    ]},
    {h: 'The long run', blocks: [
      {p: 'Over many years, a share price tends to follow the growth in the company’s earnings and cash flow, though with long stretches where it runs ahead or falls behind. Checking the price constantly can make noise feel like signal.'},
      {p: 'This does not mean ignoring prices. A big drop can be worth investigating. The habit to build is to ask, “Has anything changed in the business?” before acting. Writing the answer down makes it harder to talk yourself into a hasty trade.'},
      chk('Which is most likely a signal rather than noise?', 'Margins falling four quarters in a row', ['A 1% dip on a quiet afternoon', 'A rumor on a message board', 'A big fund rebalancing its holdings'], ['Small quiet-day dips are usually noise.', 'Rumors are not evidence about the business.', 'Fund rebalancing moves prices without changing the business.'], 'A lasting change in margins affects what the business earns.')
    ]}
  ],
  terms: [['Noise', 'Price movement that says little about the business.'], ['Signal', 'Information that changes the business’s likely earnings.'], ['Overreaction', 'A move larger than the news justifies.']],
  recap: ['Daily moves are mostly noise.', 'Over years, prices tend to follow earnings.', 'Ask whether the business changed before acting.'],
  sources: [SRC.stocks],
  quiz: [
    q('F', 'concept', 'In investing, what is “noise”?', 'Price moves that say little about the business', ['A company’s official results each quarter', 'The sound of a busy trading floor on a hectic morning', 'A change in a firm’s long-term profits'], 'Noise is movement without lasting meaning.'),
    q('F', 'concept', 'Over many years, what do share prices tend to follow?', 'The company’s earnings and cash flow', ['The number of daily news stories', 'The number of times the firm appears in the daily news', 'The broker’s daily recommendations'], 'Long-run prices tend to track what the business earns.'),
    c('A', 'Earnings grew from $2.00 to $4.00 a share over ten years. What was the growth?', 'pctChange', [2, 4], 'pct1', [2, 50, 200], ok => `Change divided by the start: (4 − 2) ÷ 2 = ${ok} over the decade.`),
    q('A', 'scenario', 'A share drops 3% on a rumor that is denied the next day. What was it?', 'Noise', ['A lasting signal', 'A change in value', 'A rule change'], 'A denied rumor changes nothing in the business.'),
    q('A', 'scenario', 'A firm loses its biggest customer. How should you treat the price fall?', 'As a likely signal worth studying', ['As pure noise to ignore', 'As a guaranteed buying chance', 'As a reason to stop all reading'], 'Losing a major customer changes future earnings.'),
    q('A', 'scenario', 'You check prices every hour and feel you must act. What helps most?', 'Asking whether the business changed', ['Checking prices every minute instead', 'Trading after every move', 'Ignoring all company news'], 'Focusing on the business filters out noise.'),
    q('N', 'reasoning', 'Why can constant price checking lead to mistakes?', 'Noise starts to feel like signal', ['Prices stop moving when checked', 'Checking raises fees', 'It is against exchange rules'], 'Frequent swings invite overreaction when noise feels like signal.'),
    q('N', 'reasoning', 'Why can prices run ahead of earnings for years?', 'Mood and expectations can stretch', ['Earnings are never reported', 'Prices are fixed by exchanges', 'Value can’t be estimated'], 'Optimism or fear can carry prices away from value for a time.')
  ]
},
{
  title: 'Reading a Price Move', level: 'Analytical', minutes: 7,
  objectives: ['Use a checklist to explain a move.', 'Combine market, news and trading factors.', 'Decide whether a move needs action.'],
  intro: 'This lesson ties the unit together. When a share you follow moves sharply, a short checklist helps you work out why, and whether it matters for your plan.',
  sections: [
    {h: 'A five-step checklist', blocks: [
      {p: 'Ask: (1) Did the whole market move? Compare with an index. (2) Was there company news, and was it a surprise? (3) Did rates or the economy change? (4) Was trading unusually heavy or thin? (5) Does this change the business, or just the price?'},
      {table: {head: ['Step', 'Fictional Quorra Chips, −9% day'], rows: [['Market', 'Index −0.5%: not the main cause'], ['News', 'Guidance cut: a negative surprise'], ['Rates', 'Unchanged'], ['Trading', 'Volume three times normal'], ['Business', 'Lower growth ahead: a signal']]}}
    ]},
    {h: 'Deciding what to do', blocks: [
      {p: 'If the move was mostly market or noise, your thesis may be unchanged. If it reflects a real change in the business, revisit your value estimate and break points. Either way, decide based on the business, not the size of the move.'},
      {p: 'Try the checklist on TradeQuest’s simulated market: pick a fictional company that moved sharply, read its fictional news, compare it with the market, and write one sentence on why it moved.'},
      chk('A share fell 9% on heavy volume after a guidance cut while the index was flat. What is the best reading?', 'A company signal worth studying', ['Pure market noise that will reverse tomorrow', 'A circuit breaker event', 'A data error by the exchange'], ['The index was flat, so it wasn’t a market move.', 'Circuit breakers are market-wide pauses, not single falls.', 'News and volume explain the move.'], 'A guidance cut with heavy volume and a flat market points to a real company change.')
    ]}
  ],
  terms: [['Price-move checklist', 'A short list of questions to explain a move.'], ['Volume', 'The number of shares traded in a period.'], ['Revisit', 'To check a value estimate against new facts.']],
  recap: ['Check market, news, rates, trading and the business.', 'Act on business changes, not move size.', 'Practice on the simulated market.'],
  sources: [SRC.stocks, SRC.exchangeGloss],
  quiz: [
    q('F', 'concept', 'What is the first step in reading a sharp move?', 'Check whether the whole market moved', ['Sell before reading anything else', 'Buy more shares straight away', 'Wait a full year before looking at the move at all'], 'Comparing with an index separates market moves.'),
    q('F', 'concept', 'What should drive your decision after a big move?', 'Whether the business changed', ['How large the move was', 'What a stranger posted online', 'The time of day it happened'], 'The business, not the move size, matters.'),
    c('A', 'A share fell 9% while the index fell 0.5%. How many points worse was the share?', 'diff', [9, 0.5], 'num1', [9.5, 18, 0.5], ok => `Subtract the index fall: 9 − 0.5 = ${ok} points, mostly company-specific.`),
    c('A', 'Volume was 3,600,000 shares against a normal 1,200,000. How many times normal?', 'ratio', [3600000, 1200000], 'num1', [0.3, 2400000, 4.8], ok => `Divide today’s volume by normal: 3,600,000 ÷ 1,200,000 = ${ok} times.`),
    q('A', 'scenario', 'A share fell 4% when the index fell 4% and there was no news. What is likely?', 'A market move; thesis unchanged', ['A broken thesis', 'Company fraud', 'A halt'], 'Moving with the market and no news suggests no business change.'),
    q('A', 'scenario', 'After a real business change, what should you revisit?', 'Your value estimate and break points', ['Your favorite color', 'The exchange’s opening hours', 'Nothing at all'], 'Real business changes can change value, so the thesis needs a fresh look.'),
    q('N', 'reasoning', 'Why check volume when reading a move?', 'Heavy volume shows broad participation', ['Volume sets the price', 'Volume is always constant', 'It removes risk'], 'A move on heavy volume reflects many traders acting.'),
    q('N', 'reasoning', 'Why not act on the size of a move alone?', 'Big moves can be noise or market-wide', ['Big moves are always signals', 'Size predicts tomorrow’s price', 'Small moves never matter'], 'Only business changes justify changing the plan.')
  ]
}
];

const exam = [
  x(1, 'F', 'concept', 'What does a screen’s last price show?', 'The most recent trade’s price', ['The company’s official value', 'Tomorrow’s opening price', 'The yearly average price'], 'It is where the latest buyer and seller met.'),
  x(1, 'N', 'reasoning', 'Why is “more buyers than sellers” misleading?', 'Every share bought was also sold', ['Sellers always outnumber buyers on any normal trading day', 'Buyers can’t affect prices', 'Exchanges count only buyers'], 'Eagerness, not numbers, moves the price.'),
  x(2, 'F', 'concept', 'What is the best bid?', 'The highest price a buyer is waiting to pay', ['The lowest price any seller has asked', 'The price of the last trade', 'A broker’s recommended price'], 'Sellers who want to trade now accept the best bid.'),
  xc(2, 'A', 'The best ask is $25.10 and the best bid $25.04. What is the gap?', 'diff', [25.1, 25.04], 'usd2', [50.14, 0.6, 0.01], ok => `Subtract the best bid from the best ask: 25.10 − 25.04 = ${ok}.`),
  x(3, 'A', 'scenario', 'Sales grew 12% when 20% was expected. What is likely?', 'The share falls on the shortfall', ['The share jumps on the growth', 'No reaction at all, since sales still grew by 12%', 'Trading stops'], 'Falling short of expectations is a negative surprise.'),
  x(3, 'N', 'reasoning', 'Why does expected news barely move a price?', 'It is already reflected in the price', ['Expected news is never published', 'Prices ignore all news', 'Exchanges block expected news until the market closes'], 'Only the surprise adds new information that the price did not already hold.'),
  xc(4, 'A', 'EPS was forecast at $1.50 and came in at $1.35. What was the miss?', 'pctChange', [1.5, 1.35], 'pct1', [-0.15, 11.1, -15], ok => `Change divided by the forecast: (1.35 − 1.50) ÷ 1.50 = ${ok}.`),
  x(4, 'A', 'scenario', 'A quarter beat forecasts but guidance was raised too. What is likely?', 'The share rises', ['The share falls', 'No change at all', 'A trading halt'], 'Both the past results and the outlook improved, so the share likely rises.'),
  x(5, 'F', 'concept', 'Which shares are most sensitive to rising rates?', 'Firms with cash far in the future', ['Debt-free firms with steady sales today', 'Bank deposits', 'Firms with steady cash today and little debt to repay'], 'Distant cash is discounted most, so long-dated firms feel rates hardest.'),
  x(5, 'A', 'scenario', 'Rates fall sharply. What might happen to growth shares?', 'They may rise', ['They must fall', 'They stop trading', 'Nothing can happen'], 'Lower discount rates raise the value of future cash.'),
  xc(6, 'A', 'A beta of 1.2 and a market rise of 5%. What move would beta suggest?', 'product', [5, 1.2], 'pct1', [6.2, 4.2, 1.2], ok => `Multiply the market move by beta: 5% × 1.2 = ${ok}, as a rough guide.`),
  x(6, 'N', 'reasoning', 'Why do shares move together on rate news?', 'Rates affect almost every firm’s value', ['All firms share owners', 'Exchanges link all share prices to one master index', 'Shares can’t move alone'], 'A broad force changes many values at once.'),
  x(7, 'F', 'concept', 'What does high volatility mean?', 'Larger typical price swings', ['Higher returns that are guaranteed over time', 'Fewer shares traded', 'A lower share price'], 'Volatility measures the typical size of price swings up and down.'),
  xc(7, 'A', 'A $2,000 position moves ±3% a day. What is a typical daily swing?', 'product', [2000, 0.03], 'usd2', [6, 600, 2003], ok => `Multiply the position by the typical move: $2,000 × 3% = ${ok}.`),
  x(8, 'A', 'scenario', 'A share gaps down 25% at the open. What happens to a plan to sell 5% lower?', 'It likely fills far lower', ['It fills exactly as planned', 'It is cancelled by law', 'It fills at the old close'], 'No trades happen at the prices skipped by a gap.'),
  x(8, 'F', 'concept', 'What is a trading halt?', 'A pause in trading in one share', ['A cancelled company', 'A broker’s holiday when its own clients can’t trade', 'A rule fixing prices'], 'Halts pause trading, often around major news.'),
  x(9, 'A', 'scenario', 'A share dips 1% on a quiet day with no news. What is it most likely?', 'Noise', ['A strong signal', 'A thesis break', 'A halt'], 'Small moves on quiet days with no news rarely mean much about value.'),
  x(9, 'N', 'reasoning', 'Why do long-run prices tend to follow earnings?', 'Owners are paid from what the business earns', ['Prices are set by profits by law', 'Earnings never change', 'Mood never matters'], 'Over time, value comes from cash the business produces.'),
  x(10, 'A', 'scenario', 'A share falls with the market on no news. What does the checklist suggest?', 'The thesis may be unchanged', ['The thesis is broken', 'Sell every share at once before losses grow further', 'Company fraud'], 'A market-wide move with no company news rarely changes the business.'),
  x(10, 'N', 'reasoning', 'Why decide on business changes, not move size?', 'Large moves can be market or noise', ['Large moves are always signals', 'Move size predicts value', 'Small moves are always ignored by serious investors'], 'Only real business changes justify changing the plan.')
];

module.exports = {unit: 40, tier: 'compact', status: 'complete', title: 'How Stock Prices Move', lessons, exam, sources: SRC};
