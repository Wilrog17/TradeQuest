/* Unit 44: Bid, Ask, and the Bid-Ask Spread (compact tier, plain-language standard).
   Unit 41 introduced the order book and Unit 43 order types. This unit treats the spread as a trading cost:
   how to measure it, what makes it wide or narrow, and how to keep it small.
   Facts checked 2026-12-11 against sources already verified for earlier units:
   - Market makers stand ready to buy and sell, quoting bid and ask prices (Investor.gov glossary: Market Maker).
   - Exchanges bring buyers and sellers together (Investor.gov glossary: Stock Exchange).
   - Extended hours have less liquidity and wider spreads (Investor.gov, Extended-Hours Trading).
   - ETFs trade on exchanges at market prices that can differ from NAV (Investor.gov, ETFs).
   Spread drivers (trading activity, volatility, price level) are described in general terms. Numbers are fictional. */
const {pick} = require('./sources');
const {q, x, c, xc, chk} = require('./compact');
const SRC = pick('marketMaker', 'exchangeGloss', 'extHours', 'etf');

const lessons = [
{
  title: 'Two Prices at Once', level: 'Foundational', minutes: 5,
  objectives: ['Read a bid and ask quote.', 'Say which price buyers and sellers get.', 'Explain the midpoint.'],
  intro: 'A share does not have one price at any moment, but two: the best price someone will pay and the best price someone will accept. Seeing both is the first step to understanding trading costs.',
  sections: [
    {h: 'Reading a quote', blocks: [
      {p: 'A **quote** shows the **bid**, the highest price a buyer is currently offering, and the **ask**, the lowest price a seller is currently accepting. A quote of $20.00 × $20.04 means you could sell right now at about $20.00 or buy at about $20.04. The **spread** is the gap, here $0.04. The last trade price shown on many screens is just one of these, or somewhere in between.'},
      {table: {head: ['Item', 'Price', 'Who gets it'], rows: [['Bid', '$20.00', 'You, if you sell now'], ['Ask', '$20.04', 'The seller, if you buy now'], ['Midpoint', '$20.02', 'Halfway between']]}}
    ]},
    {h: 'The midpoint', blocks: [
      {p: 'The **midpoint** is halfway between bid and ask. It is a fair middle estimate of the price, but you usually can’t trade there with a market order. Buying at the ask means paying a little above the midpoint; selling at the bid means receiving a little below it. That half-spread on each side is a cost of trading now rather than waiting. Over many trades, those small halves add up. Checking both prices, not just the last trade, shows you the real cost before you act.'},
      chk('A quote reads $15.10 × $15.16. What is the midpoint?', '$15.13', ['$15.16', '$15.10', '$0.06'], ['$15.16 is the ask, not the middle.', '$15.10 is the bid, not the middle.', '$0.06 is the spread, not a price.'], 'Add bid and ask and halve: (15.10 + 15.16) ÷ 2 = $15.13.')
    ]}
  ],
  terms: [['Bid', 'The highest price a buyer is offering right now.'], ['Ask', 'The lowest price a seller will accept right now.'], ['Midpoint', 'The price halfway between bid and ask.']],
  recap: ['A quote has a bid and an ask.', 'Buyers pay the ask; sellers get the bid.', 'The midpoint sits halfway between.'],
  sources: [SRC.marketMaker, SRC.exchangeGloss],
  quiz: [
    q('F', 'concept', 'If you sell at once with a market order, which price do you get?', 'About the bid', ['About the ask', 'Exactly the midpoint', 'Yesterday’s closing price'], 'Sellers receive what buyers are offering, the bid.'),
    q('F', 'concept', 'In a quote of $8.00 × $8.03, what is $8.03?', 'The ask', ['The bid', 'The midpoint', 'The day’s high'], 'The second number in the quote is the ask.'),
    c('A', 'A quote reads $42.10 × $42.18. What is the spread?', 'diff', [42.18, 42.1], 'usd2', [84.28, 0.8, 42.14], ok => `Subtract the bid from the ask: 42.18 − 42.10 = ${ok}.`),
    c('A', 'A quote reads $9.90 × $9.96. What is the midpoint?', 'weighted', [[[0.5, 9.9], [0.5, 9.96]]], 'usd2', [0.06, 9.96, 19.86], ok => `Add bid and ask and halve: (9.90 + 9.96) ÷ 2 = ${ok}.`),
    q('A', 'scenario', 'The screen shows a last price of $30.05, with a quote of $30.00 × $30.08. You buy now. What do you pay?', 'About $30.08', ['About $30.00', 'Exactly $30.05', 'About $30.04'], 'A market buy takes the ask, not the last trade.'),
    q('A', 'scenario', 'Mia buys at the ask and sells at the bid a minute later with no price change. What happens?', 'She loses the spread', ['She breaks even', 'She gains the spread', 'Nothing can be known until the next day’s close'], 'Buying high and selling low within the quote costs the spread.'),
    q('N', 'reasoning', 'Why can’t you usually trade at the midpoint with a market order?', 'Orders wait at the bid and ask', ['The midpoint is illegal', 'Brokers hide the midpoint', 'Midpoints are only set once each year by the exchange'], 'Market orders take waiting prices, which sit either side.'),
    q('N', 'reasoning', 'Why is the last trade price not always what you can trade at?', 'The quote may have moved since', ['Last prices are estimates', 'Last trades are cancelled', 'Exchanges delay every trade report by an hour'], 'Bid and ask show what is available now, which may differ from the last trade.')
  ]
},
{
  title: 'The Spread as a Cost', level: 'Foundational', minutes: 5,
  objectives: ['Measure the spread in dollars and percent.', 'Explain round-trip cost.', 'Compare spreads across shares.'],
  intro: 'There is no bill for the spread, but you pay it all the same. Measuring it in percent lets you compare a $5 share with a $500 share and see how much each trade really costs.',
  sections: [
    {h: 'Dollars and percent', blocks: [
      {p: 'A $0.05 spread sounds small. On a $500 share it is 0.01%, almost nothing. On a $2 share it is 2.5%, a large cost. To compare fairly, divide the spread by the midpoint. This **percentage spread** tells you what share of your money is lost just by crossing the spread once. Small, cheap shares often have the widest percentage spreads.'},
      {table: {head: ['Share', 'Quote', 'Spread', 'Spread %'], rows: [['Large firm', '$250.00 × $250.05', '$0.05', '0.02%'], ['Mid firm', '$40.00 × $40.08', '$0.08', '0.2%'], ['Small firm', '$2.00 × $2.05', '$0.05', '2.5%']]}}
    ]},
    {h: 'Round trips', blocks: [
      {p: 'A **round trip** is buying and later selling. If the price doesn’t move, you lose roughly the full spread: you pay the ask going in and receive the bid coming out. Someone who trades in and out often pays this many times a year, which can eat a large part of their returns. A long-term investor pays it once on the way in and once on the way out. Spread over many years, that cost becomes very small.'},
      chk('A share is quoted $4.00 × $4.08. What is the percentage spread, using the midpoint of $4.04?', 'About 2%', ['About 0.08%', 'About 8%', 'About 0.2%'], ['That treats $0.08 as a share of $100.', 'That treats $0.08 as a share of $1.', 'That is ten times too small.'], 'Divide the spread by the midpoint: $0.08 ÷ $4.04 ≈ 2%.')
    ]}
  ],
  terms: [['Percentage spread', 'The spread divided by the midpoint.'], ['Round trip', 'Buying and later selling the same shares.'], ['Crossing the spread', 'Trading at the far side of the quote to fill at once.']],
  recap: ['Compare spreads in percent, not dollars.', 'Cheap, small shares often have wide spreads.', 'Each round trip costs about one spread.'],
  sources: [SRC.marketMaker, SRC.exchangeGloss],
  quiz: [
    q('F', 'concept', 'Why measure a spread as a percentage?', 'To compare shares at different prices', ['To find the company’s yearly profit', 'To work out the dividend yield', 'To set the exchange’s trading hours'], 'Percent makes a $2 share and a $500 share comparable.'),
    q('F', 'concept', 'Which describes a round trip?', 'Buying and later selling the same shares', ['Trading at two exchanges at once', 'Holding a share for exactly a year', 'Selling a share you do not own'], 'Buying in and selling out again is a round trip, costing about one spread.'),
    c('A', 'Quote $50.00 × $50.10, midpoint $50.05. What is the percentage spread?', 'share', [0.1, 50.05], 'pct2', [0.1, 2, 10], ok => `Divide the spread by the midpoint: $0.10 ÷ $50.05 = ${ok}.`),
    c('A', 'You buy 500 shares and the spread is $0.04. Roughly what does one round trip cost?', 'product', [500, 0.04], 'usd', [2, 500.04, 200], ok => `Multiply shares by the spread: 500 × $0.04 = ${ok}.`),
    q('A', 'scenario', 'Two shares both have a $0.05 spread; one costs $5, the other $100. Which costs more to trade in percent?', 'The $5 share', ['The $100 share', 'Both cost the same', 'Neither has a cost'], 'The same dollar spread is a bigger slice of a cheap share.'),
    c('A', 'A trader makes 40 round trips a year at $15 of spread each. What is the yearly spread cost?', 'product', [40, 15], 'usd', [55, 2.67, 6000], ok => `Multiply trips by the cost of each: 40 × $15 = ${ok}.`),
    q('N', 'reasoning', 'Why do frequent traders feel spreads more than long-term investors?', 'They pay the spread many more times', ['Their spreads are always wider', 'Investors pay no spread at all', 'Spreads rise the longer a share is held'], 'Each round trip costs about one spread, so more trips cost more.'),
    q('N', 'reasoning', 'Why can a cheap share be expensive to trade?', 'Its spread can be a large percent', ['Cheap shares have higher fees by law', 'Cheap shares never trade', 'Brokers refuse them'], 'Small prices make small dollar gaps large in percent.')
  ]
},
{
  title: 'Who Sets the Bid and Ask?', level: 'Applied', minutes: 6,
  objectives: ['Describe market makers’ role.', 'Explain how they earn from the spread.', 'See why spreads compensate for risk.'],
  intro: 'Bids and asks come from many places: investors with limit orders, funds and **market makers**, firms that stand ready to buy and sell. Understanding their role explains why spreads exist at all.',
  sections: [
    {h: 'Market makers', blocks: [
      {p: 'A **market maker** quotes both a bid and an ask in a share, standing ready to buy from sellers and sell to buyers. This keeps trading smooth: you can usually trade at once, even when no other investor happens to want the other side at that moment. In return, the market maker aims to buy a little lower than it sells, earning part of the spread.'},
      {p: 'Limit orders from ordinary investors also form part of the bid and ask. When you place a buy limit just below the ask, you may become the best bid yourself. The quote is simply the best of everyone’s waiting orders.'}
    ]},
    {h: 'Why spreads exist', blocks: [
      {p: 'Holding shares, even for minutes, is risky for a market maker: the price might move against it, or a buyer might know something it doesn’t. The spread pays for that risk. When risk is low, as in busy, steady shares, competition among many market makers keeps spreads tight. When risk is high, spreads widen. This explains why spreads jump around news, at the open and in quiet shares.'},
      {table: {head: ['Situation', 'Risk to market makers', 'Spread'], rows: [['Busy, calm share', 'Low', 'Tight'], ['Quiet share', 'Higher', 'Wider'], ['Big news pending', 'High', 'Widest']]}},
      chk('A market maker buys at $30.00 and sells at $30.04 a moment later. What did it earn per share?', '$0.04', ['$30.04', '$0.40', '$60.04'], ['That is the price, not the gain.', 'That is ten times the gap.', 'That adds the two prices.'], 'Sell minus buy: $30.04 − $30.00 = $0.04 a share.')
    ]}
  ],
  terms: [['Market maker', 'A firm that quotes both bid and ask, ready to trade.'], ['Liquidity provider', 'Anyone whose waiting orders let others trade at once.'], ['Inventory risk', 'The risk of holding shares that might fall in price.']],
  recap: ['Market makers quote both sides.', 'They aim to earn part of the spread.', 'Spreads widen when holding shares is riskier.'],
  sources: [SRC.marketMaker, SRC.exchangeGloss],
  quiz: [
    q('F', 'concept', 'Which role does a market maker play?', 'Quotes both a bid and an ask', ['Sets the company’s yearly budget', 'Decides which firms can list', 'Audits a company’s accounts'], 'Market makers stand ready to buy and sell.'),
    q('F', 'concept', 'How does a market maker aim to earn money?', 'Buying a little below its selling price', ['Charging companies for listing fees', 'Collecting the share’s dividends only', 'Receiving fees set by regulators'], 'Part of the spread pays for its service and risk.'),
    q('A', 'scenario', 'You place a buy limit above the best bid but below the ask. What happens to the quote?', 'Your order becomes the best bid', ['Your order becomes the ask', 'The spread widens', 'Nothing changes'], 'The best waiting buy price is the bid, so your higher order becomes it.'),
    c('A', 'A market maker earns $0.02 a share on 1,500,000 shares a day. What is that?', 'product', [1500000, 0.02], 'usd', [1500.02, 75000000, 3000], ok => `Multiply shares by the gain: 1,500,000 × $0.02 = ${ok}.`),
    q('A', 'scenario', 'Big news is due in minutes. What usually happens to spreads?', 'They widen', ['They shrink to zero', 'They stay fixed by law', 'They turn negative'], 'Risk of a sharp move makes market makers cautious.'),
    q('A', 'scenario', 'A popular share has many competing market makers. What is likely?', 'Tight spreads', ['Wide spreads', 'No trading', 'Fixed prices'], 'Competition pushes bids up and asks down.'),
    q('N', 'reasoning', 'Why does the spread compensate market makers?', 'Holding shares carries risk', ['They are paid by regulators', 'Spreads are a tax', 'They never hold shares'], 'Prices can move against shares they hold.'),
    q('N', 'reasoning', 'Why do market makers help ordinary investors?', 'They let trades happen at once', ['They guarantee profits', 'They set fair values', 'They remove all risk from trading for everyone'], 'Ready quotes mean you rarely wait for the other side.')
  ]
},
{
  title: 'What Makes Spreads Wide or Narrow', level: 'Applied', minutes: 6,
  objectives: ['List the main spread drivers.', 'Predict spreads from a share’s features.', 'Spot temporary spread spikes.'],
  intro: 'Spreads are not fixed. They depend on how busy a share is, how jumpy its price is, its price level and the time of day. Knowing the drivers lets you predict when trading will be costly.',
  sections: [
    {h: 'The main drivers', blocks: [
      {p: 'More trading usually means tighter spreads, because many buyers and sellers compete. Higher **volatility** means wider spreads, because prices can move quickly against anyone holding shares. Very low-priced shares often have wide spreads in percent. Time matters too: spreads tend to be wider near the open, around major news and outside regular hours, when fewer participants are active.'},
      {table: {head: ['Feature', 'Tighter spreads', 'Wider spreads'], rows: [['Trading activity', 'Heavy', 'Light'], ['Volatility', 'Calm', 'Jumpy'], ['Time', 'Midday', 'Open, news, after hours'], ['Price level', 'Higher', 'Very low']]}}
    ]},
    {h: 'Temporary spikes', blocks: [
      {p: 'Spreads can widen sharply for a few minutes and then settle back. If you see an unusually wide quote, waiting a little or using a limit order often saves money. Watching the quote for a minute before trading is a simple habit that avoids paying a temporary spike. Remember that the spread you see now may not be the one you face in a calmer moment.'},
      chk('A share usually has a $0.02 spread but shows $0.30 just after a surprise announcement. What is sensible?', 'Wait or use a limit order', ['Buy at once with a market order', 'Assume the wide spread is permanent', 'Sell at once before it gets wider'], ['A market order pays the temporary spike in full.', 'Spikes around news usually fade.', 'Selling now also pays the wide spread.'], 'Spikes around news often settle within minutes.')
    ]}
  ],
  terms: [['Spread driver', 'A feature that makes spreads wider or tighter.'], ['Spread spike', 'A brief widening of the spread.'], ['Volatility', 'How much a price tends to move.']],
  recap: ['Busy, calm shares have tight spreads.', 'Quiet, jumpy shares have wide spreads.', 'Spreads spike near the open, news and after hours.'],
  sources: [SRC.extHours, SRC.marketMaker],
  quiz: [
    q('F', 'concept', 'Which share usually has the tightest spread?', 'A heavily traded, calm share', ['A rarely traded, jumpy share', 'A share during a trading halt', 'A share after hours with news'], 'Heavy activity and calm prices keep spreads tight.'),
    q('F', 'concept', 'When are spreads typically widest?', 'Near the open and outside regular hours', ['At midday on a calm day', 'Right after a long, quiet morning', 'When many market makers compete'], 'Fewer participants and more uncertainty widen spreads.'),
    c('A', 'A spread widens from $0.02 to $0.30. How many times wider is it?', 'ratio', [0.3, 0.02], 'num1', [0.1, 0.28, 1.5], ok => `Divide the new spread by the old: 0.30 ÷ 0.02 = ${ok} times.`),
    q('A', 'scenario', 'A jumpy small share trades lightly. What spread would you expect?', 'Wide', ['Tight', 'Zero', 'Fixed by law'], 'Light trading and volatility both widen spreads.'),
    c('A', 'You buy 200 shares during a $0.30 spread rather than a $0.02 one. How much extra does crossing cost?', 'product', [200, 0.28], 'usd', [6, 60, 4], ok => `Multiply shares by the extra spread: 200 × $0.28 = ${ok}.`),
    q('A', 'scenario', 'After hours, a share shows a wider spread than at midday. Why?', 'Fewer participants are active', ['The share was delisted', 'Fees are higher by law', 'The company set a wider spread for the evening'], 'Thinner trading means fewer competing quotes.'),
    q('N', 'reasoning', 'Why does volatility widen spreads?', 'Prices may move against quoting firms', ['Volatile shares have no buyers', 'Exchanges add a charge', 'Volatility lowers prices'], 'Greater risk of a fast move needs a bigger cushion for quoting firms.'),
    q('N', 'reasoning', 'Why watch the quote for a minute before trading?', 'To avoid paying a brief spike', ['To change the share price', 'To lower the company’s risk', 'It is required by law before every single order'], 'Temporary spikes often fade quickly, so a short wait can save money.')
  ]
},
{
  title: 'Quote Size and Depth', level: 'Applied', minutes: 6,
  objectives: ['Read the size shown with a quote.', 'Explain depth beyond the best prices.', 'Estimate cost for larger orders.'],
  intro: 'A quote shows prices, but also how many shares wait at each one. For small orders this rarely matters. For larger orders, the shares waiting behind the best prices decide your real cost.',
  sections: [
    {h: 'Quote size', blocks: [
      {p: 'Many screens show a **size** beside the bid and ask, such as “$20.00 (300) × $20.04 (500).” That means 300 shares are wanted at $20.00 and 500 are offered at $20.04. If you want to buy 200 shares, you can likely fill at $20.04. If you want 2,000, you will run through the 500 and into higher prices.'},
      {table: {head: ['Ask price', 'Shares offered', 'Running total'], rows: [['$20.04', '500', '500'], ['$20.06', '700', '1,200'], ['$20.10', '1,000', '2,200']]}}
    ]},
    {h: 'Depth', blocks: [
      {p: '**Depth** describes how many shares wait at prices beyond the best bid and ask. A share with deep books can absorb large orders without much movement. A shallow book means even modest orders walk the price. For a large order, your real cost is closer to the average price across all the levels you use than to the best ask alone. Checking depth first helps you decide whether to split an order or use a limit. Most beginners trade small sizes, so depth matters most when an order is large compared with the quote size shown.'},
      chk('Using the table, roughly what is the average price for 1,200 shares?', 'About $20.05', ['Exactly $20.04', 'About $20.10', 'About $20.00'], ['Only 500 shares are available at $20.04.', '$20.10 is not needed for 1,200 shares.', '$20.00 is below the ask, where sellers are not offering.'], '500 at $20.04 and 700 at $20.06 average about $20.05.')
    ]}
  ],
  terms: [['Quote size', 'The number of shares waiting at the best bid or ask.'], ['Depth', 'Shares waiting at prices beyond the best quote.'], ['Shallow book', 'Few shares waiting near the current price.']],
  recap: ['Quote size shows shares at the best prices.', 'Depth shows what lies beyond.', 'Large orders pay an average across levels.'],
  sources: [SRC.marketMaker, SRC.exchangeGloss],
  quiz: [
    q('F', 'concept', 'In “$20.00 (300) × $20.04 (500)”, what does 500 mean?', '500 shares offered at $20.04', ['500 trades made so far today', '$500 of fees on each order', 'The share has 500 owners'], 'The number beside the ask is the shares offered there.'),
    q('F', 'concept', 'Which describes a deep order book?', 'Many shares waiting near the price', ['Very few shares waiting anywhere', 'A book with only buy orders in it', 'Orders that are hidden from view'], 'Deep books absorb large orders with little movement.'),
    c('A', 'You buy 500 at $20.04 and 700 at $20.06. What is the total cost?', 'sum', [10020, 14042], 'usd', [24072, 10020, 24000], ok => `Add the two fills: $10,020 + $14,042 = ${ok}.`),
    c('A', 'The total cost is $24,062 for 1,200 shares. What is the average price?', 'ratio', [24062, 1200], 'usd2', [20.04, 20.1, 28.87], ok => `Divide the cost by shares: $24,062 ÷ 1,200 = ${ok}.`),
    q('A', 'scenario', 'You want 100 shares and 500 are offered at the best ask. What is likely?', 'You fill at the best ask', ['You walk up several prices', 'Your order is refused', 'You fill below the bid'], 'Your order is smaller than the quote size.'),
    q('A', 'scenario', 'A share shows only 50 shares at each price. You want 3,000. What is wise?', 'Split the order or use limits', ['One large market order', 'Ignore the depth', 'Buy 30,000 instead to get a better average'], 'Shallow books make large market orders costly.'),
    q('N', 'reasoning', 'Why does depth matter more for large orders?', 'They use several price levels', ['Small orders pay no spread', 'Depth changes the bid', 'Large orders skip the book'], 'Beyond the best price, each level costs more.'),
    q('N', 'reasoning', 'Why is the best ask not your real cost for a big buy?', 'You pay an average across levels', ['The ask is always fake', 'Brokers add the bid', 'The exchange sets a new, higher price for big buyers'], 'Big orders fill at several prices, each worse than the last.')
  ]
},
{
  title: 'Spreads in Funds and ETFs', level: 'Applied', minutes: 6,
  objectives: ['Explain ETF spreads.', 'Compare price and net asset value.', 'Choose funds with costs in mind.'],
  intro: 'Exchange-traded funds trade like shares, so they have bids, asks and spreads too. The spread is an extra cost on top of the fund’s yearly expense ratio, and it varies a lot between funds.',
  sections: [
    {h: 'ETF spreads', blocks: [
      {p: 'An **ETF** trades on an exchange at market prices during the day. Large, popular ETFs that hold busy shares often have spreads of a cent or so. Small or specialized ETFs, or those holding hard-to-trade assets, can have much wider spreads. The **net asset value (NAV)** is the value of the fund’s holdings per share; the market price can sit a little above or below it.'},
      {table: {head: ['Fund', 'Quote', 'Spread %', 'Expense ratio'], rows: [['Large index ETF', '$100.00 × $100.01', '0.01%', '0.05%'], ['Niche theme ETF', '$25.00 × $25.15', '0.6%', '0.65%']]}}
    ]},
    {h: 'Total cost', blocks: [
      {p: 'A fair comparison adds the spread you pay on entry and exit to the yearly expense ratio. For a long-term holder, the expense ratio matters most because it is paid every year. For someone who trades often, the spread can matter more. Checking both before choosing a fund is a simple way to keep costs low.'},
      {p: 'Mutual funds work differently: they are bought and sold once a day at NAV, so there is no bid-ask spread, though other fees may apply.'},
      chk('A niche ETF is quoted $25.00 × $25.15. A long-term investor buys once. Which cost matters most over 10 years?', 'The yearly expense ratio', ['The single spread paid on entry', 'The fund’s share price level', 'The number of shares bought'], ['A spread paid once is small spread over 10 years.', 'Price level alone is not a cost.', 'Share count doesn’t change the rate of cost.'], 'A cost paid every year adds up more than one paid once.')
    ]}
  ],
  terms: [['ETF', 'A fund that trades on an exchange like a share.'], ['Net asset value', 'The value of a fund’s holdings per share.'], ['Expense ratio', 'The yearly fee a fund charges as a percent of assets.']],
  recap: ['ETFs have spreads like shares.', 'Niche ETFs often have wider spreads.', 'Long-term holders focus on the expense ratio.'],
  sources: [SRC.etf, SRC.marketMaker],
  quiz: [
    q('F', 'concept', 'Which kind of fund trades with a bid-ask spread?', 'An exchange-traded fund', ['A mutual fund bought at NAV', 'A savings account at a bank', 'A certificate of deposit'], 'ETFs trade on exchanges with bid and ask quotes, like shares.'),
    q('F', 'concept', 'What does an ETF’s net asset value show?', 'The value of its holdings per share', ['The fund’s last trade price', 'The spread on its shares', 'The fund manager’s salary'], 'NAV values what the fund owns, divided by its shares.'),
    c('A', 'An ETF is quoted $40.00 × $40.12, midpoint $40.06. What is the percentage spread?', 'share', [0.12, 40.06], 'pct2', [0.12, 12, 3.3], ok => `Divide the spread by the midpoint: $0.12 ÷ $40.06 = ${ok}.`),
    c('A', 'A $20,000 holding has a 0.65% expense ratio. What is the yearly fee?', 'pctOf', [0.65, 20000], 'usd', [13000, 1300, 1.3], ok => `Take 0.65% of the holding: 0.65% × $20,000 = ${ok}.`),
    q('A', 'scenario', 'You plan to trade an ETF in and out weekly. Which cost deserves extra attention?', 'The spread', ['Only the expense ratio', 'The fund’s name', 'The NAV date'], 'Frequent trades pay the spread again and again.'),
    q('A', 'scenario', 'An ETF trades at $50.10 while its NAV is $50.00. What does that mean?', 'It trades slightly above NAV', ['It trades below NAV', 'Its spread is $50.10', 'Its NAV must have been calculated wrongly'], 'Market prices can sit a little above or below NAV.'),
    q('N', 'reasoning', 'Why do niche ETFs often have wider spreads?', 'They trade less or hold harder assets', ['Regulators set their spreads', 'They have no market makers by law', 'They charge no fees'], 'Lighter trading and hard-to-trade holdings raise risk.'),
    q('N', 'reasoning', 'Why don’t mutual funds have bid-ask spreads?', 'They trade once a day at NAV', ['They are free to own', 'They trade on exchanges', 'They hold no shares or other assets at all'], 'All orders are filled at the day’s NAV, so there is no bid and ask.')
  ]
},
{
  title: 'Spreads Outside Regular Hours', level: 'Applied', minutes: 5,
  objectives: ['Explain why extended-hours spreads widen.', 'Compare spreads across sessions.', 'Use limits outside regular hours.'],
  intro: 'Some brokers let you trade before the market opens and after it closes. These extended sessions can be useful, but spreads are usually wider and prices jumpier, which raises the cost of trading.',
  sections: [
    {h: 'Thinner trading', blocks: [
      {p: 'Outside regular hours, fewer people trade and fewer market makers quote. With less competition, bids and asks sit further apart. Prices may also react sharply to news released after the close, such as company results. Quotes you see may not reflect where the share trades once the regular session starts.'},
      {table: {head: ['Session', 'Typical activity', 'Typical spread'], rows: [['Before the open', 'Light', 'Wide'], ['Regular hours', 'Heavy', 'Tight'], ['After the close', 'Light', 'Wide']]}}
    ]},
    {h: 'Trading carefully', blocks: [
      {p: 'If you trade outside regular hours, use a limit order so you never pay more, or receive less, than you intend. Keep orders small, and check whether your order lasts only for the extended session or carries into the next day. For most long-term investors, simply waiting for regular hours is the cheapest choice. A few hours rarely matters to a plan measured in years. Extended sessions mainly suit people who must react to news at once, and even they pay for that speed.'},
      chk('After results, a share is quoted $48.00 × $49.20 in the evening. What is the best default?', 'Wait for regular hours or use a limit', ['Buy at once with a market order', 'Sell at once with a market order', 'Double your position at the ask'], ['A market buy pays the full wide spread.', 'A market sell receives the low bid.', 'Adding size at a wide spread raises the cost.'], 'Wide evening spreads make patience or limits cheaper.')
    ]}
  ],
  terms: [['Extended hours', 'Trading sessions before the open or after the close.'], ['Pre-market', 'The session before the regular open.'], ['After-hours', 'The session after the regular close.']],
  recap: ['Extended sessions have fewer traders.', 'Spreads are usually wider outside regular hours.', 'Use limits, or simply wait.'],
  sources: [SRC.extHours],
  quiz: [
    q('F', 'concept', 'Why are spreads usually wider after the close?', 'Fewer traders and quoting firms are active', ['Exchanges add a fixed evening fee', 'Shares are worth less at night', 'Companies set evening prices'], 'Less competition leaves bids and asks further apart.'),
    q('F', 'concept', 'Which order type suits extended hours best?', 'A limit order', ['A large market order', 'An order with no price at all', 'A stop order with no limit'], 'Limits control the price you get when trading is thin.'),
    c('A', 'An evening quote is $48.00 × $49.20. What is the spread?', 'diff', [49.2, 48], 'usd2', [97.2, 12, 0.12], ok => `Subtract the bid from the ask: 49.20 − 48.00 = ${ok}.`),
    c('A', 'The spread is $0.04 at midday and $1.20 in the evening. How many times wider is the evening spread?', 'ratio', [1.2, 0.04], 'num1', [1.16, 3, 0.03], ok => `Divide evening by midday: 1.20 ÷ 0.04 = ${ok} times.`),
    q('A', 'scenario', 'A long-term investor sees good news after hours. What is usually cheapest?', 'Waiting for regular hours', ['Buying at the evening ask', 'Using a large market order', 'Trading twice to average'], 'Regular hours usually bring tighter spreads.'),
    q('A', 'scenario', 'Your limit order was placed after hours. What should you check?', 'Whether it carries into the next day', ['Whether it lowers fees', 'Whether it changes the NAV', 'Whether it sets the official opening price tomorrow'], 'Some extended-hours orders expire with the session.'),
    q('N', 'reasoning', 'Why may evening quotes mislead about the next day?', 'Thin trading may not reflect the regular session', ['Evening prices are always exact', 'The next day never opens', 'Quotes are random by law'], 'Few trades can leave prices far from where they settle.'),
    q('N', 'reasoning', 'Why does a few hours’ wait rarely hurt a long-term plan?', 'The plan spans years, not hours', ['Prices never move overnight', 'Waiting removes all risk', 'Spreads vanish completely during the night'], 'Small timing gains matter little over long horizons.')
  ]
},
{
  title: 'Keeping Spread Costs Low', level: 'Applied', minutes: 6,
  objectives: ['List habits that cut spread costs.', 'Use limit orders near the midpoint.', 'Trade less often.'],
  intro: 'You can’t avoid spreads entirely, but simple habits keep them small: picking busy investments, trading at calm times, using limit orders and, above all, not trading more than your plan needs.',
  sections: [
    {h: 'Five habits', blocks: [
      {p: 'First, prefer busy shares and large funds, which usually have tight spreads. Second, trade during regular hours, away from the open and big news. Third, use limit orders, sometimes placed near the midpoint, which may fill at a better price if you can wait. Fourth, keep orders small relative to the quote size. Fifth, and most important, trade less: every round trip costs about one spread.'},
      {table: {head: ['Habit', 'Saves on'], rows: [['Busy investments', 'Wide spreads'], ['Calm times', 'Spread spikes'], ['Limit orders', 'Crossing the full spread'], ['Small orders', 'Walking the book'], ['Trading less', 'Repeated round trips']]}}
    ]},
    {h: 'Limits near the midpoint', blocks: [
      {p: 'A buy limit placed at the midpoint may fill if a seller comes down to meet it, saving half the spread. But it may not fill at all, and the price can move away while you wait. This works best when you are patient and the share is not moving quickly. If you need the trade done, a marketable limit is often the better choice.'},
      chk('A quote is $30.00 × $30.10. Your buy limit at $30.05 fills. How much did you save versus the ask?', '$0.05 a share', ['$0.10 a share', '$0.00 a share', '$30.05 a share'], ['$0.10 is the full spread, not your saving.', 'You paid less than the $30.10 ask.', 'That is the price, not the saving.'], 'Ask minus your fill: $30.10 − $30.05 = $0.05 saved per share.')
    ]}
  ],
  terms: [['Midpoint limit', 'A limit order placed halfway between bid and ask.'], ['Turnover', 'How often holdings are bought and sold.'], ['Trading cost', 'Spreads, fees and slippage together.']],
  recap: ['Choose busy investments and calm times.', 'Limits near the midpoint can save half the spread.', 'Trading less saves the most.'],
  sources: [SRC.marketMaker, SRC.etf],
  quiz: [
    q('F', 'concept', 'Which habit usually saves the most on spreads?', 'Trading less often', ['Trading at the open each day', 'Using large market orders', 'Choosing the cheapest shares'], 'Fewer round trips means fewer spreads paid.'),
    q('F', 'concept', 'Where does a midpoint limit order sit?', 'Halfway between bid and ask', ['Just above the ask', 'Just below the bid', 'At yesterday’s close'], 'It aims to share the spread with the other side.'),
    c('A', 'You save $0.05 a share on 600 shares. What is the total saving?', 'product', [600, 0.05], 'usd', [3, 600.05, 120], ok => `Multiply shares by the saving: 600 × $0.05 = ${ok}.`),
    q('A', 'scenario', 'You place a midpoint limit and the price rises away from it. What happens?', 'The order may not fill', ['It fills at the midpoint anyway', 'It becomes a market order', 'It cancels the spread'], 'Waiting for a better price risks missing the trade.'),
    c('A', 'Cutting round trips from 50 to 10 a year at $20 each saves how much?', 'product', [40, 20], 'usd', [200, 1000, 60], ok => `Multiply trips avoided by the cost: 40 × $20 = ${ok}.`),
    q('A', 'scenario', 'You must buy before an event in 10 minutes. Which fits better than a midpoint limit?', 'A marketable limit', ['A deep-discount limit', 'Waiting a week', 'A sell order'], 'If the trade must happen, a marketable limit fills with a cap.'),
    q('N', 'reasoning', 'Why do busy investments save on spreads?', 'Competition keeps quotes tight', ['They have no spreads by law', 'Their prices never move', 'They are free to trade'], 'Many traders and market makers narrow the gap.'),
    q('N', 'reasoning', 'Why is “trade less” the strongest habit?', 'Each round trip costs a spread', ['Holding raises spreads', 'Fewer trades raise fees', 'Spreads grow larger the longer you hold'], 'Avoiding trades avoids their costs entirely.')
  ]
},
{
  title: 'Spreads and Your Returns', level: 'Applied', minutes: 6,
  objectives: ['Estimate the yearly drag from spreads.', 'Compare active and patient approaches.', 'Include spreads in planning.'],
  intro: 'Spreads look tiny on each trade, but over a year they can add up to a meaningful drag on returns. Putting a number on that drag helps you choose an approach that fits your goals.',
  sections: [
    {h: 'Adding it up', blocks: [
      {p: 'Suppose each round trip costs 0.2% in spread. An investor who makes 2 round trips a year loses about 0.4% a year. A trader making 100 round trips with the same money loses about 20%, before any fees or taxes. The trader’s skill must beat that hurdle just to break even. Small costs repeated many times become large costs.'},
      {table: {head: ['Round trips a year', 'Cost each', 'Yearly drag'], rows: [['2', '0.2%', '0.4%'], ['20', '0.2%', '4%'], ['100', '0.2%', '20%']]}}
    ]},
    {h: 'Planning with costs', blocks: [
      {p: 'When you compare strategies, subtract expected trading costs from expected returns. An approach that looks exciting before costs may look poor after them. Long-term investors in broad, busy funds usually face the lowest spread costs. TradeQuest’s practice fills don’t include spreads, so remember to add them mentally when you review your practice results. Your trade record makes this easy: count your round trips and multiply by a typical spread. Doing this once a year shows whether your trading habits are worth their cost.'},
      chk('A trader expects 12% before costs and makes 50 round trips at 0.15% each. What is the net return?', '4.5%', ['12%', '7.5%', '11.85%'], ['That ignores spread costs entirely.', '7.5% is the cost, not the return.', 'That subtracts only one round trip.'], 'Cost is 50 × 0.15% = 7.5%; return is 12% − 7.5% = 4.5%.')
    ]}
  ],
  terms: [['Cost drag', 'The yearly reduction in returns from costs.'], ['Hurdle', 'The return needed just to cover costs.'], ['Net return', 'Return after costs.']],
  recap: ['Spread costs grow with every round trip.', 'Frequent trading creates a high hurdle.', 'Subtract costs when comparing approaches.'],
  sources: [SRC.marketMaker, SRC.etf],
  quiz: [
    q('F', 'concept', 'What does cost drag describe?', 'The yearly cut to returns from costs', ['A rise in the share price over time', 'The fee charged to list a company', 'The time it takes to fill an order'], 'Costs reduce what you keep each year, lowering your return.'),
    q('F', 'concept', 'Which describes net return?', 'Return after costs', ['Return before any costs', 'The share’s dividend only', 'The spread on one trade'], 'Net return is what is left after spreads, fees and other costs.'),
    c('A', 'Each round trip costs 0.3% and you make 30 a year. What is the yearly drag?', 'product', [30, 0.3], 'pct1', [30.3, 0.9, 90], ok => `Multiply trips by the cost: 30 × 0.3% = ${ok}.`),
    c('A', 'Expected return is 9% and costs are 2.5% a year. What is the net return?', 'diff', [9, 2.5], 'pct1', [11.5, 3.6, 22.5], ok => `Subtract costs from the return: 9% − 2.5% = ${ok}.`),
    q('A', 'scenario', 'Two plans both expect 10% before costs; one trades weekly, one yearly. Which likely nets more?', 'The yearly plan', ['The weekly plan', 'Both net the same', 'Neither has costs'], 'Fewer trades mean lower spread costs, so more of the return is kept.'),
    q('A', 'scenario', 'Your practice record shows 40 round trips last year. What should you add mentally?', 'The spread cost of each trip', ['A bonus for trading often', 'Nothing, practice is free', 'Extra dividends'], 'Practice fills skip spreads that real trades would pay.'),
    q('N', 'reasoning', 'Why must frequent traders beat a high hurdle?', 'Many small costs add up', ['Markets favor them', 'Spreads shrink with trading', 'Costs are refunded'], 'Their returns must first cover all those spreads.'),
    q('N', 'reasoning', 'Why compare strategies after costs?', 'Costs can turn a good plan poor', ['Costs never matter', 'Costs are the same for all', 'Returns always include every cost already'], 'Only net returns show what you actually keep.')
  ]
},
{
  title: 'Reading Quotes in Practice', level: 'Applied', minutes: 5,
  objectives: ['Read a full quote quickly.', 'Decide when and how to trade.', 'Apply a short spread checklist.'],
  intro: 'This lesson brings the unit together into a short routine you can use every time you look at a quote: read it, measure it, judge it, and then choose how to trade.',
  sections: [
    {h: 'A quote checklist', blocks: [
      {p: 'Before trading: (1) Read the bid, ask and sizes. (2) Work out the spread in percent. (3) Compare it with what is normal for this share. (4) Check the time: open, news or after hours? (5) Compare your order size with the quote size. Then choose: a market order if the spread is tight and normal and your order is small; a limit order if anything looks unusual.'},
      {table: {head: ['Check', 'Green light', 'Caution'], rows: [['Spread %', 'Tiny', 'Large'], ['Versus normal', 'Usual', 'Much wider'], ['Time', 'Midday', 'Open, news, after hours'], ['Order vs size', 'Smaller', 'Larger']]}}
    ]},
    {h: 'Practice', blocks: [
      {p: 'Practise reading quotes on several different shares and funds, from giant companies to small ones, and write down the spread in percent for each. You will soon get a feel for what is normal and what is unusual. In TradeQuest’s simulated market practice fills skip the spread, so write the checklist answers in your trade journal anyway. The routine then becomes automatic when it matters.'},
      chk('Midday, a busy fund shows $80.00 (2,000) × $80.01 (1,500). You want 100 shares. What fits?', 'A market or marketable limit order', ['Wait until after hours for better prices', 'Split the order into ten small pieces', 'Refuse to trade because of the spread'], ['After hours usually brings wider spreads.', '100 shares is far smaller than the quote size.', 'A one-cent spread is tiny.'], 'Tight spread, normal time and a small order all point to trading now.')
    ]}
  ],
  terms: [['Quote checklist', 'Steps to read and judge a quote before trading.'], ['Normal spread', 'The spread a share usually shows in calm trading.'], ['Trade journal', 'Your written record of trades and reasons.']],
  recap: ['Read, measure and judge the quote first.', 'Tight, normal and small means trade normally.', 'Anything unusual means use a limit or wait.'],
  sources: [SRC.marketMaker, SRC.extHours],
  quiz: [
    q('F', 'concept', 'What is the first step of the quote checklist?', 'Read the bid, ask and sizes', ['Place a market order at once', 'Check the company’s dividend', 'Ask a friend what they think'], 'You need the quote before you can judge it.'),
    q('F', 'concept', 'When does the checklist suggest a limit order?', 'When anything looks unusual', ['Always, without exception', 'Never, as limits are risky', 'Only on the last day of a month'], 'Wide, odd or thin quotes call for price control.'),
    c('A', 'A quote is $12.00 × $12.06, midpoint $12.03. What is the spread in percent?', 'share', [0.06, 12.03], 'pct2', [0.06, 6, 1.2], ok => `Divide the spread by the midpoint: $0.06 ÷ $12.03 = ${ok}.`),
    q('A', 'scenario', 'A share’s usual spread is 0.05%, but today it is 0.8% at midday with no news. What fits?', 'Use a limit or wait', ['Trade a large market order', 'Assume the quote is fine', 'Trade twice as often'], 'An unusual spread is a caution sign, so control the price or wait.'),
    c('A', 'You want 2,400 shares and the ask size is 600. How many times the quote size is your order?', 'ratio', [2400, 600], 'num1', [0.3, 1800, 3000], ok => `Divide your order by the quote size: 2,400 ÷ 600 = ${ok} times.`),
    q('A', 'scenario', 'It is 9:31, just after the open. What does the checklist flag?', 'The time is a caution sign', ['Nothing at all', 'The bid is always wrong', 'The share is closed for trading until noon'], 'Spreads are often wider right after the open.'),
    q('N', 'reasoning', 'Why compare a spread with what is normal for that share?', 'Each share has its own usual spread', ['All shares share one spread', 'Normal spreads are illegal', 'It changes the bid'], 'A wide spread for one share may be normal for another.'),
    q('N', 'reasoning', 'Why practice reading quotes on many investments?', 'It builds a sense of normal', ['It lowers spreads', 'It is needed to trade', 'It changes the prices other traders see'], 'Familiarity helps you spot unusual quotes fast.')
  ]
}
];

const exam = [
  x(1, 'F', 'concept', 'Which price do you pay when you buy with a market order?', 'About the ask', ['About the bid', 'The midpoint', 'Yesterday’s close'], 'Buyers pay what sellers are asking, the ask.'),
  xc(1, 'A', 'A quote reads $63.20 × $63.28. What is the midpoint?', 'weighted', [[[0.5, 63.2], [0.5, 63.28]]], 'usd2', [0.08, 63.28, 126.48], ok => `Add bid and ask and halve: (63.20 + 63.28) ÷ 2 = ${ok}.`),
  xc(2, 'A', 'A $0.05 spread on a $2.50 share. What is that in percent?', 'share', [0.05, 2.5], 'pct1', [0.05, 5, 50], ok => `Divide the spread by the price: $0.05 ÷ $2.50 = ${ok}.`),
  x(2, 'N', 'reasoning', 'Why does each round trip cost about one spread?', 'You buy at the ask and sell at the bid', ['Brokers charge it twice', 'Spreads double on sales', 'The bid rises automatically after you buy'], 'Paying the high side and receiving the low side costs the gap.'),
  x(3, 'F', 'concept', 'Who quotes both a bid and an ask, ready to trade?', 'A market maker', ['A company’s auditor', 'A listing committee', 'A fund’s board'], 'Market makers stand ready on both sides.'),
  x(3, 'N', 'reasoning', 'Why do spreads pay market makers?', 'Holding shares exposes them to price risk', ['Regulators require a fee', 'Spreads are a tax', 'They never hold shares'], 'Prices can move against the shares they hold.'),
  x(4, 'A', 'scenario', 'A lightly traded, jumpy share. What spread is likely?', 'Wide', ['Tight', 'Zero', 'Fixed'], 'Light trading and volatility both widen spreads.'),
  x(4, 'F', 'concept', 'When are spreads usually tightest?', 'Midday in busy shares', ['Right at the open', 'After the close', 'Just before major company news comes out'], 'Calm, busy markets bring competitive quotes.'),
  xc(5, 'A', 'You buy 300 at $15.02 and 200 at $15.05. What is the average price?', 'weighted', [[[0.6, 15.02], [0.4, 15.05]]], 'usd2', [15.05, 15.02, 30.07], ok => `Weight each price by shares: 0.6 × 15.02 + 0.4 × 15.05 = ${ok}.`),
  x(5, 'N', 'reasoning', 'Why does depth matter for a large order?', 'It decides how far the price walks', ['Depth sets fees', 'Small orders use depth', 'Depth hides the bid'], 'Large orders use several levels, each costing more.'),
  x(6, 'F', 'concept', 'What is an ETF’s net asset value?', 'Its holdings’ value per share', ['Its last trade price', 'Its spread', 'Its yearly fee'], 'NAV measures what the fund owns per share.'),
  x(6, 'A', 'scenario', 'A long-term investor buys an ETF once. Which cost matters most over years?', 'The expense ratio', ['The entry spread', 'The ticker', 'The share price level'], 'A yearly fee adds up more than one spread.'),
  x(7, 'F', 'concept', 'Why are extended-hours spreads wider?', 'Fewer participants are trading', ['Exchanges add fees', 'Prices are fixed', 'Companies set them'], 'Less competition leaves quotes further apart.'),
  xc(7, 'A', 'Midday spread $0.03, evening $0.90. How many times wider in the evening?', 'ratio', [0.9, 0.03], 'num1', [0.87, 3, 2.7], ok => `Divide evening by midday: 0.90 ÷ 0.03 = ${ok} times.`),
  x(8, 'A', 'scenario', 'You can wait and the share is calm. Which order might save half the spread?', 'A limit at the midpoint', ['A market buy', 'A limit far above the ask', 'A stop order'], 'A midpoint limit can fill halfway if a seller meets it.'),
  xc(8, 'A', 'Cutting 60 round trips to 12 at $25 each saves how much a year?', 'product', [48, 25], 'usd', [300, 1500, 73], ok => `Multiply trips avoided by the cost: 48 × $25 = ${ok}.`),
  xc(9, 'A', 'A trader makes 80 round trips at 0.1% each. What is the yearly drag?', 'product', [80, 0.1], 'pct1', [80.1, 0.8, 0.08], ok => `Multiply trips by the cost: 80 × 0.1% = ${ok}.`),
  x(9, 'N', 'reasoning', 'Two plans look equal before costs. What can separate them?', 'Their trading costs', ['Nothing at all, ever', 'The plans’ names and labels', 'The day of the week they start'], 'Different trading costs leave different net returns to keep.'),
  x(10, 'A', 'scenario', 'A share’s spread is far wider than normal at midday. What fits?', 'Use a limit or wait', ['Use a big market order', 'Ignore it', 'Trade more'], 'An unusual spread calls for price control.'),
  x(10, 'N', 'reasoning', 'Why compare an order with the quote size?', 'Bigger orders walk the book', ['Size sets the spread', 'Small orders are refused', 'Size changes the fund’s net asset value'], 'Orders larger than the quote size fill at worse prices.')
];

module.exports = {unit: 43, tier: 'compact', status: 'complete', title: 'Bid, Ask, and the Bid-Ask Spread', lessons, exam, sources: SRC};
