/* Unit 43: Market Orders and Limit Orders (compact tier, plain-language standard).
   Unit 12 introduced order types briefly. This unit goes deeper on choosing between market and limit orders,
   how fills work, how long orders last and how to avoid order mistakes. Wording is new to avoid repeating Unit 12.
   Facts checked 2026-12-11 against sources already verified for earlier units:
   - A market order is filled promptly but the price is not guaranteed; a limit order sets a price or better and
     may not be filled (Investor.gov, Types of Orders; FINRA, Order Up: Six Common Types of Stock Orders).
   - Orders can be day orders or good-'til-cancelled; brokers may set their own expiry limits (Investor.gov,
     Types of Orders; FINRA, Order Up). No specific broker expiry period is stated here.
   - A trailing stop follows the price by a set amount or percentage (FINRA, Order Up).
   - Extended hours have lower liquidity and wider spreads; brokers may accept only limit orders (Investor.gov,
     Extended-Hours Trading).
   TradeQuest practice trades fill at the current simulated price, like a market order. Companies and numbers are fictional. */
const {pick} = require('./sources');
const {q, x, c, xc, chk} = require('./compact');
const SRC = pick('orders', 'finraOrders', 'extHours', 'stocks');

const lessons = [
{
  title: 'Speed or Price: The Core Choice', level: 'Foundational', minutes: 5,
  objectives: ['State the trade-off between the two main orders.', 'Match each order to a goal.', 'Explain why neither is always better.'],
  intro: 'Every order answers one question: what matters more to you right now, getting the trade done or getting a particular price? Market and limit orders are the two basic answers.',
  sections: [
    {h: 'Two answers to one question', blocks: [
      {p: 'A **market order** says “trade now at the best price available.” It is filled almost at once in a busy share, but you don’t know the exact price until it is done. A **limit order** says “trade only at this price or better.” You control the price, but the order may never be filled if the share doesn’t reach your limit.'},
      {table: {head: ['', 'Market order', 'Limit order'], rows: [['Gets filled?', 'Almost always, in busy shares', 'Only if price reaches the limit'], ['Price known?', 'No, only roughly', 'Yes, the limit or better'], ['Best when', 'Speed matters more', 'Price matters more']]}},
      {p: 'Neither order is always better. A long-term investor buying a large, busy fund may happily use a market order, since a cent or two matters little. A trader buying a thinly traded share may prefer a limit, since the price could jump.'}
    ]},
    {h: 'Thinking it through', blocks: [
      {p: 'Ask two questions before you choose. How busy is this share? How much would a small price difference matter to my plan? Busy shares with tight prices suit market orders; quiet or fast-moving shares suit limits. Writing your choice down beside each trade, with one line on why, builds the habit quickly.'},
      chk('Mia wants to buy a busy index fund today and plans to hold it for 20 years. Which order fits?', 'A market order is reasonable', ['Only a limit far below today’s price', 'No order until prices fall sharply', 'A stop order above today’s price'], ['A low limit may never fill, missing the purchase.', 'Waiting for a fall is market timing, not her plan.', 'A stop above the price is for other goals.'], 'For a busy fund held for years, speed matters more than a cent.')
    ]}
  ],
  terms: [['Market order', 'An order to trade now at the best available price.'], ['Limit order', 'An order to trade only at a set price or better.'], ['Fill', 'The completion of an order at a price.']],
  recap: ['Market orders favor speed.', 'Limit orders favor price.', 'Pick based on how busy the share is and what matters.'],
  sources: [SRC.orders, SRC.finraOrders],
  quiz: [
    q('F', 'concept', 'Which order puts speed ahead of price?', 'A market order', ['A limit order set well below the price', 'A good-’til-cancelled limit order', 'An order that is never sent'], 'Market orders trade at once at the best available price.'),
    q('F', 'concept', 'With a limit order, what do you give up?', 'Certainty that it will be filled', ['Control over the price you pay', 'Any say over which share you buy', 'The ability to cancel the order'], 'A limit controls price but may not be filled.'),
    q('A', 'scenario', 'Theo wants a quiet, thinly traded share and cares about price. Which order fits?', 'A limit order', ['A market order', 'No order at all', 'Any order works the same'], 'Quiet shares can jump, so a limit protects the price.'),
    c('A', 'You buy 300 shares and the fill is $0.04 above the quote you saw. How much extra?', 'product', [300, 0.04], 'usd2', [0.12, 300.04, 120], ok => `Multiply shares by the extra per share: 300 × $0.04 = ${ok}.`),
    q('A', 'scenario', 'A long-term investor buys a busy fund with a market order. What is the main cost?', 'A small, unknown price difference', ['A large guaranteed loss each time', 'The order is usually refused', 'Shares are delivered a year later'], 'In busy funds, market order prices sit close to the quote.'),
    c('A', 'You set a limit at $25.40 and buy 120 shares at that price. What is the cost?', 'product', [120, 25.4], 'usd2', [145.4, 3048.4, 304.8], ok => `Multiply shares by price: 120 × $25.40 = ${ok}.`),
    q('N', 'reasoning', 'Why isn’t a limit order always the safer choice?', 'It may never be filled', ['It always costs more', 'It can’t be cancelled', 'It ignores the price you set and fills anywhere'], 'Missing a trade you wanted is a cost too.'),
    q('N', 'reasoning', 'Why does a share’s busyness matter for order choice?', 'Busy shares trade near the quote', ['Busy shares can’t be limited', 'Quiet shares fill faster', 'Exchanges ban market orders in very busy shares'], 'Many waiting orders keep market fills close to the quote.')
  ]
},
{
  title: 'How Market Orders Fill', level: 'Foundational', minutes: 5,
  objectives: ['Explain where a market buy and sell fill.', 'Describe slippage.', 'Estimate a fill from an order book.'],
  intro: 'A market order takes whatever the market offers right now. In a busy share that is close to the price on your screen; in a quiet or fast-moving share it can be noticeably worse.',
  sections: [
    {h: 'Taking what is offered', blocks: [
      {p: 'A market **buy** takes the lowest price sellers are asking, the best ask. A market **sell** takes the highest price buyers are offering, the best bid. If your order is bigger than the shares waiting at the best price, the rest fills at the next prices, which are worse for you. The quote you saw a moment ago can also change before your order arrives.'},
      {table: {head: ['Asks (sell)', 'Shares waiting'], rows: [['$40.02', '100'], ['$40.03', '200'], ['$40.05', '500']]}},
      {p: 'A market buy for 250 shares here takes 100 at $40.02 and 150 at $40.03. The average price is a little above the best ask.'}
    ]},
    {h: 'Slippage', blocks: [
      {p: '**Slippage** is the difference between the price you expected and the price you got. It is usually tiny in large, busy shares and larger in small shares, at the open, around news or outside regular hours. Slippage is a real cost, just like a fee, even though you never see it on a bill. Checking how many shares wait at each price before a large order helps you avoid surprises.'},
      chk('In the book above, a market buy for 100 shares arrives. What price does it pay?', '$40.02', ['$40.03', '$40.05', '$40.00'], ['$40.03 is only reached after 100 shares at $40.02 are used.', '$40.05 is further up the book than needed.', 'No seller is asking $40.00.'], 'Exactly 100 shares wait at the best ask of $40.02.')
    ]}
  ],
  terms: [['Best ask', 'The lowest price a seller is waiting to accept.'], ['Best bid', 'The highest price a buyer is waiting to pay.'], ['Slippage', 'The gap between the expected price and the fill.']],
  recap: ['Market buys take the ask; market sells take the bid.', 'Large orders can fill at several prices.', 'Slippage is a hidden cost.'],
  sources: [SRC.orders, SRC.finraOrders],
  quiz: [
    q('F', 'concept', 'Which price does a market buy order take?', 'The best ask', ['The best bid', 'Yesterday’s closing price', 'The day’s highest price so far'], 'Buyers pay the lowest price sellers are asking.'),
    q('F', 'concept', 'Which describes slippage?', 'The gap between expected and actual price', ['A fee charged by the exchange each year', 'A rule that cancels late orders', 'The difference between two companies’ prices'], 'Slippage measures how far the fill moved from the expected price.'),
    c('A', 'A market buy takes 100 shares at $40.02 and 150 at $40.03. What is the total cost?', 'sum', [4002, 6004.5], 'usd2', [10000, 4002, 10010], ok => `Add the two fills: $4,002.00 + $6,004.50 = ${ok}.`),
    c('A', 'You expected $18.50 and filled at $18.62. What was the slippage per share?', 'diff', [18.62, 18.5], 'usd2', [1.2, 37.12, 0.62], ok => `Subtract the expected price: 18.62 − 18.50 = ${ok}.`),
    q('A', 'scenario', 'You place a market sell in a quiet share right after bad news. What is likely?', 'A fill well below the last price', ['A fill above the last price', 'A fill at exactly the last price', 'The order is held until tomorrow’s opening auction'], 'Few buyers after news can mean a poor fill.'),
    q('A', 'scenario', 'Which situation usually brings the least slippage?', 'A small order in a busy share', ['A large order at the open', 'An order in a quiet share', 'An order placed right after major company news'], 'Busy shares have many orders near the quote.'),
    q('N', 'reasoning', 'Why can the quote change before a market order fills?', 'Other orders keep arriving', ['Quotes are fixed for an hour', 'Brokers set prices by hand', 'Exchanges pause for each order'], 'Prices move as new orders reach the market.'),
    q('N', 'reasoning', 'Why treat slippage like a fee?', 'It reduces your return the same way', ['It is billed by the exchange', 'It is always refunded', 'It only affects sellers, never buyers'], 'Paying more or receiving less lowers returns.')
  ]
},
{
  title: 'How Limit Orders Fill', level: 'Applied', minutes: 6,
  objectives: ['Explain “at this price or better.”', 'Predict when a limit fills.', 'Describe partial fills.'],
  intro: 'A limit order sets a boundary. A buy limit will not pay more than your price; a sell limit will not accept less. Whether, when and how much of it fills depends on what the market does.',
  sections: [
    {h: 'At your price or better', blocks: [
      {p: 'A **buy limit** at $50 can fill at $50 or lower, never higher. A **sell limit** at $60 can fill at $60 or higher, never lower. If the market is already better than your limit, the order fills at once at the better price. Otherwise it waits in the order book until the price comes to it, or until it expires or you cancel it.'},
      {table: {head: ['Order', 'Market price', 'What happens'], rows: [['Buy limit $50', '$49.80', 'Fills now near $49.80'], ['Buy limit $50', '$51.20', 'Waits'], ['Sell limit $60', '$61.00', 'Fills now near $61.00'], ['Sell limit $60', '$58.50', 'Waits']]}}
    ]},
    {h: 'Partial fills', blocks: [
      {p: 'A limit order can be **partly filled**. If you want 500 shares at $50 but only 200 are offered at that price before the market moves away, you own 200 shares and the rest of your order keeps waiting. Some brokers charge a fee per fill, so several small fills can cost more. Reaching the limit price is also no guarantee: other orders at the same price may be ahead of yours in the queue.'},
      chk('You place a sell limit at $60 for 400 shares. Only 150 trade at $60 before the price drops. What do you have?', '150 sold; 250 still waiting to sell', ['All 400 sold at $60', 'All 400 sold at the lower price', 'Nothing sold, as partial fills are banned'], ['Only 150 shares found buyers at $60.', 'A sell limit never fills below its price.', 'Partial fills are allowed and common.'], 'The unfilled 250 shares stay in the book at your limit.')
    ]}
  ],
  terms: [['Buy limit', 'An order to buy at a set price or lower.'], ['Sell limit', 'An order to sell at a set price or higher.'], ['Partial fill', 'When only part of an order is completed.']],
  recap: ['Buy limits cap the price; sell limits set a floor.', 'Limits fill at once if the market is already better.', 'Orders can be partly filled.'],
  sources: [SRC.orders, SRC.finraOrders],
  quiz: [
    q('F', 'concept', 'A buy limit is set at $30. Which fill is possible?', '$29.85', ['$30.10', '$31.00', '$30.50'], 'A buy limit fills at the limit or lower.'),
    q('F', 'concept', 'What is a partial fill?', 'Only part of the order is completed', ['The order is filled at two exchanges at once', 'The broker charges half the usual fee', 'The order is cancelled after one hour'], 'Some shares trade while the rest keep waiting.'),
    q('A', 'scenario', 'A share trades at $44 and you place a buy limit at $45. What happens?', 'It fills at once near $44', ['It waits until the price hits $45', 'It is rejected for being too high', 'It fills at exactly $45 only'], 'The market is already better than your limit.'),
    c('A', 'You wanted 500 shares at $50; 200 filled. What share of the order filled?', 'share', [200, 500], 'pct1', [60, 2.5, 25], ok => `Divide filled shares by the order size: 200 ÷ 500 = ${ok}.`),
    q('A', 'scenario', 'Your sell limit is $72. The price touches $72 briefly but your order doesn’t fill. Why?', 'Others were ahead in the queue', ['Sell limits can’t fill at the limit', 'The exchange cancelled it', 'Prices must pass $75 first'], 'Earlier orders at the same price fill first.'),
    c('A', 'Your broker charges $1 per fill. An order fills in 4 pieces. What are the fees?', 'product', [4, 1], 'usd', [1, 0.25, 5], ok => `Multiply the number of fills by the fee per fill: 4 × $1 = ${ok}.`),
    q('N', 'reasoning', 'Why can a limit order miss a fast rally?', 'The price may never return to it', ['Limits fill only at night', 'Rallies cancel all waiting limit orders automatically', 'Limits always fill late'], 'If the price runs away, the limit waits unfilled.'),
    q('N', 'reasoning', 'Why might you set a buy limit slightly above the ask?', 'To fill quickly but cap the price', ['To guarantee a lower price', 'To avoid all fees', 'To turn it into a sell order for the same shares'], 'A limit just above the ask usually fills but limits slippage.')
  ]
},
{
  title: 'How Long Orders Last', level: 'Applied', minutes: 5,
  objectives: ['Explain day and good-’til-cancelled orders.', 'Track open orders.', 'Avoid forgotten orders.'],
  intro: 'A limit order that doesn’t fill has to end somehow. **Time in force** is the instruction that says how long your order should stay active before it is cancelled.',
  sections: [
    {h: 'Day and good-’til-cancelled', blocks: [
      {p: 'A **day order** expires at the end of the trading day if it hasn’t filled. A **good-’til-cancelled** (GTC) order stays active across days until it fills or you cancel it, though brokers usually set a maximum length. Day orders suit plans for today; GTC orders suit patient plans, such as buying a share only if it dips to a target price.'},
      {p: 'Some brokers offer other instructions too, such as orders that must fill at once or be cancelled. Check what your broker offers and what its default is, because the default may not be what you expect.'},
      {table: {head: ['Instruction', 'Lasts', 'Suits'], rows: [['Day', 'Until today’s close', 'Today’s plan'], ['Good-’til-cancelled', 'Until filled, cancelled or broker limit', 'Patient targets']]}}
    ]},
    {h: 'Forgotten orders', blocks: [
      {p: 'A GTC order can sit quietly for weeks. If your view of the company changes in that time, the old order might still fill at a price you no longer want. Review open orders regularly, and cancel any that no longer match your plan. This takes seconds and avoids unpleasant surprises.'},
      chk('Ravi set a GTC buy limit at $40 a month ago. Since then the company cut its outlook. What should he do?', 'Review the order and likely cancel it', ['Leave it, since GTC orders are always safe', 'Raise the limit to fill faster', 'Change it to a market order now'], ['Old orders can fill after the plan has changed.', 'Raising it buys sooner into worse news.', 'A market order buys at once despite the new risk.'], 'Open orders should match the current plan, not last month’s.')
    ]}
  ],
  terms: [['Time in force', 'How long an order stays active.'], ['Day order', 'An order that expires at the day’s close if unfilled.'], ['Good-’til-cancelled', 'An order that stays active until filled or cancelled, within broker limits.']],
  recap: ['Day orders end at the close.', 'GTC orders last until filled or cancelled.', 'Review open orders regularly.'],
  sources: [SRC.orders, SRC.finraOrders],
  quiz: [
    q('F', 'concept', 'When does an unfilled day order end?', 'At the close of that trading day', ['After exactly one hour of trading', 'At the end of the calendar month', 'Only when the share hits its limit'], 'Day orders expire at the day’s close if they have not filled.'),
    q('F', 'concept', 'What does good-’til-cancelled mean?', 'It stays active until filled or cancelled', ['It must fill within the first minute', 'It can never be cancelled once placed', 'It is filled at the day’s average price'], 'GTC orders carry over, within broker limits.'),
    q('A', 'scenario', 'You want to buy only if a share dips to $30 within the next few weeks. Which fits?', 'A GTC buy limit at $30', ['A market order today', 'A day order at $30', 'A sell limit at $30'], 'A GTC order can wait across days for the dip.'),
    c('A', 'You hold 3 open GTC orders of $1,200 each. How much cash could they use?', 'product', [3, 1200], 'usd', [1203, 400, 4800], ok => `Multiply orders by size: 3 × $1,200 = ${ok}.`),
    q('A', 'scenario', 'A forgotten GTC buy fills after bad news you hadn’t seen. What habit prevents this?', 'Reviewing open orders regularly', ['Using only GTC orders', 'Never cancelling orders', 'Ignoring company news'], 'Regular reviews catch orders that no longer fit.'),
    q('A', 'scenario', 'Your broker’s default is a day order. You meant a multi-week target. What happens?', 'The order ends at today’s close', ['It stays active for weeks', 'It fills at once', 'It becomes a market order'], 'Defaults matter; a day order won’t carry over.'),
    q('N', 'reasoning', 'Why do brokers usually limit how long GTC orders last?', 'Very old orders may no longer fit', ['GTC orders are illegal after a day', 'They always fill within a week', 'Exchanges can’t store them'], 'Limits stop forgotten orders from filling far in the future.'),
    q('N', 'reasoning', 'Why check your broker’s default time in force?', 'It may not be what you expect', ['Defaults never matter', 'All brokers use GTC', 'It changes the share price'], 'An unexpected default can end or extend an order.')
  ]
},
{
  title: 'Choosing an Order by Situation', level: 'Applied', minutes: 6,
  objectives: ['Match orders to common situations.', 'Adjust for quiet shares and the open.', 'Use limits outside regular hours.'],
  intro: 'Rules of thumb help, but the right order depends on the share, the time of day and your goal. This lesson walks through common situations so the choice becomes quick and calm.',
  sections: [
    {h: 'Common cases', blocks: [
      {p: 'In a large, busy share during regular hours, a small market order usually fills close to the quote. In a quiet share, a limit order protects you from a big jump. At the open, prices can swing as overnight orders meet, so many investors wait a few minutes or use limits. Outside regular hours, trading is thinner and spreads are wider, and brokers may accept only limit orders.'},
      {table: {head: ['Situation', 'Usual choice', 'Why'], rows: [['Busy share, midday', 'Market or limit', 'Tight prices either way'], ['Quiet share', 'Limit', 'Prices can jump'], ['Right at the open', 'Wait or limit', 'Prices swing as orders meet'], ['Extended hours', 'Limit', 'Thin trading, wide spreads']]}}
    ]},
    {h: 'Size matters too', blocks: [
      {p: 'A large order compared with the shares usually traded can move the price against you. Splitting it into smaller limit orders over time can reduce that impact, though it adds the risk that the price moves before you finish. For most beginners, keeping orders small relative to normal trading keeps this simple. When unsure, a limit order is a sensible default.'},
      chk('Ella wants 5,000 shares of a quiet share that trades 20,000 a day. Which approach fits?', 'Several limit orders spread over time', ['One large market order right at the open', 'A single market order after hours', 'One market order for 50,000 shares'], ['A big market order in a quiet share can move it sharply.', 'After hours trading is even thinner.', 'That is ten times what she wants.'], 'Smaller limits reduce price impact in a quiet share.')
    ]}
  ],
  terms: [['Price impact', 'How much your own order moves the price.'], ['Extended hours', 'Trading before the open or after the close.'], ['Opening swing', 'Price movement as overnight orders meet at the open.']],
  recap: ['Busy shares suit either order.', 'Quiet shares, the open and extended hours favor limits.', 'Big orders can move prices against you.'],
  sources: [SRC.extHours, SRC.orders],
  quiz: [
    q('F', 'concept', 'Which order type do brokers often require in extended hours?', 'Limit orders', ['Market orders', 'Stop orders only', 'No orders at all'], 'Thin trading makes price limits important.'),
    q('F', 'concept', 'What does price impact mean?', 'How much your order moves the price', ['How much a firm’s news moves the market', 'The fee a broker charges per trade', 'The time an order takes to arrive'], 'Large orders can push prices against you.'),
    q('A', 'scenario', 'You want 50 shares of a giant, busy company at midday. What is reasonable?', 'Either order type', ['Only a limit far below', 'Wait for extended hours', 'A market order for 5,000 shares'], 'Busy shares trade close to the quote either way.'),
    c('A', 'Your order is 6,000 shares and the share trades 30,000 a day. What share of daily volume is that?', 'share', [6000, 30000], 'pct1', [5, 2000, 0.2], ok => `Divide your order by daily volume: 6,000 ÷ 30,000 = ${ok}.`),
    q('A', 'scenario', 'News breaks before the open and you want to buy right at 9:30. What is a common caution?', 'Wait or use a limit', ['Use a large market order', 'Place it after hours instead', 'Buy twice as many shares'], 'Opening swings can give poor market fills.'),
    c('A', 'You split 3,000 shares into equal orders of 500. How many orders?', 'ratio', [3000, 500], 'int', [1500000, 3500, 2500], ok => `Divide the total by each order: 3,000 ÷ 500 = ${ok} orders.`),
    q('N', 'reasoning', 'Why do opening prices often swing?', 'Overnight orders meet at once', ['Exchanges set random prices', 'Fees are higher at the open', 'Companies update prices at 9:30'], 'A burst of orders at the open can move prices.'),
    q('N', 'reasoning', 'Why can splitting a big order backfire?', 'The price may move before you finish', ['Small orders are banned', 'Splitting raises the share count', 'It always costs more'], 'Spreading out reduces impact but adds timing risk.')
  ]
},
{
  title: 'Marketable Limits and Price Protection', level: 'Applied', minutes: 6,
  objectives: ['Explain a marketable limit order.', 'Set a sensible limit price.', 'Compare it with a plain market order.'],
  intro: 'There is a middle path between speed and price. A **marketable limit** is a limit order set at or slightly beyond the current price, so it usually fills at once but can’t fill at a shocking price.',
  sections: [
    {h: 'The middle path', blocks: [
      {p: 'Suppose the best ask is $25.00. A buy limit at $25.05 can fill at once, since sellers are already at $25.00, yet it can never pay more than $25.05. If the price suddenly jumps to $26, the order simply waits instead of buying at the worse price. That cap is called **price protection**.'},
      {table: {head: ['Order', 'Ask now $25.00', 'Ask jumps to $26.00'], rows: [['Market buy', 'Fills near $25.00', 'Fills near $26.00'], ['Buy limit $25.05', 'Fills near $25.00', 'Waits unfilled']]}}
    ]},
    {h: 'Setting the limit', blocks: [
      {p: 'A common approach is to set a buy limit a little above the ask, or a sell limit a little below the bid, by an amount you would accept as a cost. In a busy share that may be a few cents; in a quiet share it may be more. The aim is to fill quickly while ruling out an unpleasant surprise. Writing down that maximum cost before placing the order makes the choice deliberate.'},
      chk('The best bid is $12.40 and you want to sell quickly with protection. Which order fits?', 'A sell limit slightly below $12.40', ['A sell limit far above at $13.50', 'A buy limit at $12.40', 'A market buy for the same shares'], ['A limit far above the bid may never fill.', 'That would buy, not sell.', 'A buy order adds shares instead of selling them.'], 'A limit just below the bid fills quickly but sets a floor.')
    ]}
  ],
  terms: [['Marketable limit', 'A limit set at or near the current price so it usually fills at once.'], ['Price protection', 'A cap or floor that stops a fill at a much worse price.'], ['Limit buffer', 'The small amount beyond the quote you accept.']],
  recap: ['A marketable limit fills fast with a price cap.', 'Set the buffer to a cost you accept.', 'It waits rather than filling at a shock price.'],
  sources: [SRC.orders, SRC.finraOrders],
  quiz: [
    q('F', 'concept', 'Which describes a marketable limit order?', 'A limit near the price that usually fills at once', ['A limit set far from the price for months', 'A market order with no price cap at all', 'An order that only fills after the close'], 'It is set close enough to fill now, with a cap.'),
    q('F', 'concept', 'What does price protection do?', 'Stops a fill at a much worse price', ['Guarantees a profit on every trade', 'Removes all trading fees', 'Fixes the price for the whole day'], 'The limit acts as a cap for buyers or a floor for sellers.'),
    c('A', 'The ask is $25.00 and you set a buy limit 0.2% higher. What is the limit?', 'product', [25, 1.002], 'usd2', [25.2, 25.02, 5], ok => `Add 0.2% to the ask: $25.00 × 1.002 = ${ok}.`),
    q('A', 'scenario', 'The ask jumps from $25 to $26 just as your $25.05 buy limit arrives. What happens?', 'The order waits unfilled', ['It fills at $26', 'It becomes a sell order', 'It fills at $25.05 anyway'], 'A buy limit can’t pay more than its limit.'),
    c('A', 'You accept up to $0.05 a share beyond the quote on 400 shares. What is the most extra cost?', 'product', [400, 0.05], 'usd', [80, 2, 4.05], ok => `Multiply shares by the buffer: 400 × $0.05 = ${ok}.`),
    q('A', 'scenario', 'In a quiet share, why might you use a wider buffer than in a busy one?', 'Prices sit further apart', ['Quiet shares have no prices', 'Buffers are banned in busy shares', 'Wider buffers lower fees'], 'Wider gaps between bids and asks need more room to fill.'),
    q('N', 'reasoning', 'Why can a marketable limit beat a market order in fast markets?', 'It caps the price you pay', ['It always fills first', 'It removes slippage entirely', 'It doubles your shares'], 'In a jump, it waits instead of filling far away.'),
    q('N', 'reasoning', 'Why decide the buffer before placing the order?', 'It makes the cost deliberate', ['It changes the share price', 'Brokers require a written buffer by law', 'It guarantees a fill'], 'Choosing it calmly avoids paying more in the moment.')
  ]
},
{
  title: 'Trailing Stops', level: 'Applied', minutes: 6,
  objectives: ['Explain how a trailing stop moves.', 'Calculate a trailing stop level.', 'Recognize its gap risk.'],
  intro: 'A stop order sells once a price falls to a set level. A **trailing stop** sets that level as a distance below the price and moves it up as the price rises, never down.',
  sections: [
    {h: 'A stop that follows', blocks: [
      {p: 'With a 10% trailing stop on a share at $50, the stop starts at $45. If the share rises to $60, the stop moves up to $54. If the share then falls, the stop stays at $54; once the price reaches it, the order becomes a market order to sell. The aim is to keep some of a gain while giving the price room to move.'},
      {table: {head: ['Price', 'Highest so far', '10% trailing stop'], rows: [['$50', '$50', '$45'], ['$60', '$60', '$54'], ['$57', '$60', '$54'], ['$54', '$60', 'Triggered']]}}
    ]},
    {h: 'Limits of trailing stops', blocks: [
      {p: 'Because a triggered trailing stop becomes a market order, it can fill below the stop level if the price gaps or falls fast. A tight distance may also trigger on ordinary daily swings, selling a share you wanted to keep. Choosing the distance means balancing room to move against how much of a gain you want to protect. A trailing stop is a tool for a plan, not a guarantee.'},
      chk('A 15% trailing stop is set on a share at $40. It climbs to $60, then falls. Where is the stop?', '$51', ['$34', '$45', '$60'], ['$34 was the starting stop before the rise.', '$45 is 25% below the high, not 15%.', '$60 is the high, not the stop.'], 'The stop trails 15% below the $60 high: $60 × 0.85 = $51.')
    ]}
  ],
  terms: [['Trailing stop', 'A stop that follows a rising price by a set distance.'], ['Trigger', 'The moment the stop price is reached.'], ['Gap risk', 'A fill below the stop after a sudden drop.']],
  recap: ['Trailing stops rise with the price, never fall.', 'Once triggered they sell like a market order.', 'Tight stops can trigger on normal swings.'],
  sources: [SRC.finraOrders, SRC.orders],
  quiz: [
    q('F', 'concept', 'How does a trailing stop move?', 'It rises with the price but never falls', ['It falls with the price but never rises', 'It stays fixed at the purchase price', 'It moves randomly each trading day'], 'The stop follows the highest price reached.'),
    q('F', 'concept', 'What happens once a trailing stop is triggered?', 'It becomes an order to sell at market', ['It is cancelled for the rest of the day', 'It turns into an order to buy more', 'It locks the price until tomorrow'], 'After the trigger, it sells like a market order.'),
    c('A', 'A share peaks at $80 and you use a 10% trailing stop. Where is the stop?', 'product', [80, 0.9], 'usd2', [70, 88, 8], ok => `Take 90% of the high: $80 × 0.90 = ${ok}.`),
    c('A', 'A $5 trailing stop follows a share that peaks at $63. Where is the stop?', 'diff', [63, 5], 'usd2', [68, 57.5, 12.6], ok => `Subtract the distance from the high: $63 − $5 = ${ok}.`),
    q('A', 'scenario', 'A share hits your trailing stop at $54 but opens at $48 after bad news. What is likely?', 'A sale near $48', ['A sale at exactly $54', 'No sale at all', 'A sale at the old high'], 'A gap skips the stop level, so it fills lower.'),
    q('A', 'scenario', 'A share swings 4% a day and you set a 3% trailing stop. What is the risk?', 'Normal swings may trigger it', ['It will never trigger', 'It guarantees the high', 'It doubles your gain on every swing'], 'A stop tighter than normal swings fires often.'),
    q('N', 'reasoning', 'Why is a trailing stop not a guarantee?', 'Fills can come below the stop', ['It is cancelled each night', 'Brokers ignore it', 'It sells only at highs'], 'Fast falls and gaps can skip the stop level.'),
    q('N', 'reasoning', 'Why does choosing the distance involve a trade-off?', 'Room to move versus gain kept', ['Longer distances cost more', 'Distance sets the share price', 'Shorter distances remove all risk of a loss'], 'Wider stops allow swings but give back more gain.')
  ]
},
{
  title: 'Avoiding Order Mistakes', level: 'Applied', minutes: 5,
  objectives: ['List common order errors.', 'Use a pre-trade checklist.', 'Respond calmly to a mistake.'],
  intro: 'Many costly trading errors have nothing to do with analysis. They come from typing the wrong number, choosing buy instead of sell or picking the wrong ticker. A short routine prevents most of them.',
  sections: [
    {h: 'Common mistakes', blocks: [
      {p: 'Typical errors include an extra zero in the quantity, buy and sell mixed up, a similar-looking ticker, a limit price typed in the wrong place, or a market order placed in a quiet share. Each can cost far more than any fee. Fast markets and tiredness make them more likely.'},
      {table: {head: ['Mistake', 'Example', 'Check'], rows: [['Quantity', '1,000 instead of 100', 'Total cost'], ['Side', 'Sell instead of buy', 'Read the button'], ['Ticker', 'Similar symbol, other firm', 'Company name'], ['Price', '$4.50 instead of $45.00', 'Compare with quote']]}}
    ]},
    {h: 'A pre-trade checklist', blocks: [
      {p: 'Before sending any order, read it back: ticker and company name, buy or sell, quantity, order type, limit price and time in force, and the estimated total. Ask whether the total matches what you intended to spend. If you spot a mistake after sending, cancel any unfilled part at once and note what happened so you can adjust your routine. TradeQuest’s review screen exists for this habit.'},
      chk('You meant to buy 100 shares at $45, but the review shows a total of $45,000. What is wrong?', 'The quantity has an extra zero', ['The price is too low', 'It is a sell order', 'Nothing; the total is correct'], ['$45 is the price you wanted.', 'The total suggests a buy of 1,000 shares.', '100 × $45 is $4,500, not $45,000.'], '1,000 shares × $45 = $45,000, so the quantity is ten times too big.')
    ]}
  ],
  terms: [['Pre-trade check', 'Reading an order back before sending it.'], ['Ticker', 'The short symbol for a listed share.'], ['Estimated total', 'Quantity times price, before fees.']],
  recap: ['Many costly errors are typing errors.', 'Read back ticker, side, size, type and total.', 'Cancel unfilled parts of a mistake fast.'],
  sources: [SRC.orders, SRC.stocks],
  quiz: [
    q('F', 'concept', 'Which check catches an extra zero in quantity?', 'Comparing the estimated total with your plan', ['Checking the company’s dividend history', 'Looking at last year’s share price chart', 'Counting how many brokers list the share'], 'A total ten times too big reveals the error.'),
    q('F', 'concept', 'Why read the company name, not just the ticker?', 'Similar tickers can belong to other firms', ['Company names change every day', 'Tickers are never shown on screen', 'Brokers hide the company name'], 'A one-letter difference can mean a different company.'),
    c('A', 'You meant 200 shares at $12 but typed 2,000. How much more is the total?', 'diff', [24000, 2400], 'usd', [2400, 1800, 26400], ok => `Subtract the intended total: $24,000 − $2,400 = ${ok}.`),
    q('A', 'scenario', 'You notice a wrong limit price after sending, and nothing has filled yet. What first?', 'Cancel the order at once', ['Wait to see if it fills', 'Send a second order', 'Call the company that issued the shares'], 'Cancelling quickly stops an unwanted fill.'),
    q('A', 'scenario', 'You are tired and markets are moving fast. What reduces mistakes?', 'Slowing down and reading back', ['Trading faster to keep up', 'Skipping the review screen', 'Using bigger orders to finish sooner'], 'Errors rise with speed and fatigue, so a slow read-back helps.'),
    c('A', 'A limit typed as $4.50 instead of $45.00 on a sell. How far below the intended price is it?', 'pctChange', [45, 4.5], 'pct1', [-40.5, 10, -9], ok => `Change divided by the intended price: (4.50 − 45.00) ÷ 45.00 = ${ok}.`),
    q('N', 'reasoning', 'Why can a typing error cost more than any fee?', 'It can trade the wrong size or price', ['Fees are always zero', 'Mistakes are always refunded', 'Exchanges reverse all errors for you'], 'A wrong size or price can mean large losses.'),
    q('N', 'reasoning', 'Why note what caused a mistake?', 'To improve your routine next time', ['To claim a refund by law', 'To reverse the trade', 'To change the share price'], 'Learning from errors makes them less likely.')
  ]
},
{
  title: 'Orders, Costs and Records', level: 'Applied', minutes: 6,
  objectives: ['Total the full cost of a trade.', 'Read a trade confirmation.', 'Keep a simple trade record.'],
  intro: 'After an order fills, your broker sends a **confirmation**. Reading it and keeping your own record helps you check fills, track costs and learn from your trades.',
  sections: [
    {h: 'The full cost', blocks: [
      {p: 'The cost of a buy is the quantity times the fill price, plus any commission or fees. The hidden cost is slippage, the gap between the price you expected and the fill. Many brokers now charge no commission on online share trades, but slippage and spreads remain. Adding them up shows the true cost of trading often.'},
      {table: {head: ['Item', 'Amount'], rows: [['200 shares × $30.10', '$6,020.00'], ['Commission', '$0.00'], ['Regulatory fees', '$0.05'], ['Total', '$6,020.05']]}}
    ]},
    {h: 'Keeping records', blocks: [
      {p: 'A **confirmation** lists the ticker, side, quantity, price, fees, trade date and settlement date. Check it against what you intended. Keeping a simple trade record of your own, with your reason for each trade, the order type and the result, turns your history into lessons. Over time you can see whether market or limit orders served you better, and where slippage cost the most. Records also help at tax time, when you need purchase prices and dates.'},
      chk('Your confirmation shows 200 shares sold, but you meant to sell 20. What should you do first?', 'Contact your broker right away', ['Ignore it, since it already settled', 'Wait a month to see the statement', 'Place the same order again to match'], ['Errors are easier to address quickly.', 'Waiting makes fixing it harder.', 'Repeating the order doubles the problem.'], 'Prompt contact gives the best chance of resolving the error.')
    ]}
  ],
  terms: [['Confirmation', 'A broker’s record of a filled trade.'], ['Commission', 'A fee a broker charges per trade.'], ['Trade record', 'Your own notes on each trade and why you made it.']],
  recap: ['Total cost includes price, fees and slippage.', 'Check every confirmation.', 'Your own trade record turns trades into lessons.'],
  sources: [SRC.orders, SRC.finraOrders],
  quiz: [
    q('F', 'concept', 'What does a trade confirmation list?', 'The side, size, price and fees of a fill', ['A forecast of next quarter’s profit', 'The broker’s opinion of the company', 'Every other trade in the market that day'], 'It records what was actually traded, at what price and cost.'),
    q('F', 'concept', 'Which cost often remains even with zero commission?', 'Slippage and the spread', ['Yearly membership dues', 'A fee for reading reports', 'A charge per chart viewed'], 'Price gaps still cost money without commissions.'),
    c('A', '150 shares at $22.40 plus $0.04 fees. What is the total cost?', 'sum', [3360, 0.04], 'usd2', [3360, 3400.4, 22.44], ok => `Add the fees to shares times price: $3,360.00 + $0.04 = ${ok}.`),
    c('A', 'Slippage was $0.03 a share on 10 trades of 300 shares. What was the total slippage?', 'product', [0.03, 3000], 'usd', [9, 0.9, 300.3], ok => `Multiply per-share slippage by total shares: $0.03 × 3,000 = ${ok}.`),
    q('A', 'scenario', 'Your confirmation shows a price far from your limit. What should you do?', 'Compare it with the order and ask the broker', ['Assume the limit was ignored by law', 'Ignore it, since prices vary', 'Cancel your account at once'], 'Checking confirmations catches errors early.'),
    q('A', 'scenario', 'Your record shows market orders in quiet shares cost the most slippage. What might you change?', 'Use limits in quiet shares', ['Trade quieter shares more', 'Stop keeping records', 'Use bigger market orders'], 'Records point to habits worth changing, such as order choice.'),
    q('N', 'reasoning', 'Why write your reason beside each trade?', 'So you can judge decisions later', ['Brokers require it', 'It lowers fees', 'It changes the fill price'], 'Reasons let you learn whether your thinking worked.'),
    q('N', 'reasoning', 'Why can frequent trading cost more than it seems?', 'Small slippage adds up', ['Each trade adds dividends', 'Frequent trades are free', 'Spreads shrink with trading'], 'Many small costs add up over many trades.')
  ]
},
{
  title: 'Practicing Orders in TradeQuest', level: 'Applied', minutes: 5,
  objectives: ['Explain how practice trades fill.', 'Plan an order before placing it.', 'Review practice trades for lessons.'],
  intro: 'TradeQuest’s simulated market lets you practice the habits from this unit with fictional companies and paper money. Practice trades fill at the current simulated price, like a market order in a busy share.',
  sections: [
    {h: 'How practice fills work', blocks: [
      {p: 'In TradeQuest, a practice buy or sell fills at the simulated price shown when you confirm. There is no real order book, no real money and no real company. This keeps practice simple, but it also means you won’t see slippage or partial fills here. In real markets, those costs are part of every decision.'},
      {p: 'Use practice to build the routine: decide what you want and why, choose a size, read the review screen, then confirm. Afterwards, note the price, your reason and what happened next. These are the same steps you would use with any real broker.'}
    ]},
    {h: 'A practice plan', blocks: [
      {p: 'Try this: pick one fictional company, write a one-line reason to buy, choose a small position, and set a price where you would sell to limit a loss. Place the practice trade, then check it daily for a week and record what you learned. Compare the outcome with your reason, not just the profit or loss. Repeating this simple loop builds calm, careful habits before real money is ever involved.'},
      {table: {head: ['Step', 'What to write'], rows: [['Reason', 'Why this company, now'], ['Size', 'Share of the practice portfolio'], ['Exit', 'Price or event that ends the trade'], ['Review', 'What happened and what you learned']]}},
      chk('A practice trade made money, but your written reason turned out wrong. What is the best lesson?', 'You were lucky; the reason needs work', ['The reason must have been right', 'Reasons don’t matter if trades profit', 'Increase size on the next trade'], ['A profit doesn’t prove the reasoning.', 'Good habits depend on sound reasons.', 'Luck is not a reason to take more risk.'], 'Judging the reason, not just the result, builds better habits.')
    ]}
  ],
  terms: [['Practice trade', 'A trade with paper money in a simulated market.'], ['Review screen', 'The step that shows an order before you confirm.'], ['Trade journal', 'A written log of reasons and results.']],
  recap: ['Practice trades fill at the simulated price.', 'Real markets add slippage and partial fills.', 'Judge reasons, not only results.'],
  sources: [SRC.orders, SRC.stocks],
  quiz: [
    q('F', 'concept', 'How do TradeQuest practice trades fill?', 'At the simulated price when you confirm', ['At a real exchange price with real money', 'At the next day’s opening price only', 'At a price chosen by other players'], 'Practice trades use the current simulated price.'),
    q('F', 'concept', 'Which real-market cost won’t you see in practice trades?', 'Slippage', ['Your own reasons', 'The share price', 'Your position size'], 'Simulated fills don’t include real order-book slippage.'),
    c('A', 'A practice portfolio is $100,000 and you use 4% for one trade. How much is that?', 'pctOf', [4, 100000], 'usd', [400, 40000, 96000], ok => `Take 4% of the portfolio: 4% × $100,000 = ${ok}.`),
    c('A', 'You practice-buy 80 shares at $31.25. What is the cost?', 'product', [80, 31.25], 'usd', [111.25, 250, 3125], ok => `Multiply shares by price: 80 × $31.25 = ${ok}.`),
    q('A', 'scenario', 'A practice trade lost money, but your reason held up. What is the best lesson?', 'Good reasoning can still lose', ['The reason must be wrong', 'Stop practicing for good', 'Double the size of the next trade'], 'Outcomes include luck; judge the reasoning too.'),
    q('A', 'scenario', 'You want to practice limit-order thinking in TradeQuest. What can you do?', 'Write the limit you would use, then compare', ['Nothing, practice is pointless', 'Trade real money instead, since practice can’t help', 'Ignore prices entirely'], 'Noting your intended limit builds the habit even with simple fills.'),
    q('N', 'reasoning', 'Why practice the review step even with paper money?', 'Habits carry over to real trades', ['Paper trades cost real fees', 'Reviews change the price', 'It is required by law'], 'Routines practiced now prevent real mistakes later.'),
    q('N', 'reasoning', 'Why compare outcomes with reasons, not just profit?', 'Profit can come from luck', ['Profit is always skill', 'Reasons never matter', 'Losses are always mistakes'], 'Separating luck from skill improves decisions.')
  ]
}
];

const exam = [
  x(1, 'F', 'concept', 'What does a market order prioritize?', 'Speed of filling', ['An exact price', 'A delayed fill', 'Lower share counts'], 'A market order trades at once at the best available price.'),
  x(1, 'N', 'reasoning', 'Why can a limit order be costly even though it controls price?', 'It may miss a trade you wanted', ['It always fills higher', 'It can’t be cancelled', 'It adds large fees'], 'Not trading at all can cost more than a small price gap.'),
  x(2, 'F', 'concept', 'Which price does a market sell order take?', 'The best bid', ['The best ask', 'The opening price', 'The day’s high'], 'Sellers receive the highest price buyers are offering.'),
  xc(2, 'A', 'You expected $64.10 and filled at $64.22 on 250 shares. What did slippage cost?', 'product', [250, 0.12], 'usd', [0.12, 312, 16055], ok => `Multiply shares by the per-share gap: 250 × $0.12 = ${ok}.`),
  x(3, 'A', 'scenario', 'A share trades at $38 and you place a sell limit at $36. What happens?', 'It fills at once near $38', ['It waits for $36', 'It is rejected for being below the price', 'It fills at $36 only'], 'The market is already better than your sell limit.'),
  xc(3, 'A', 'You wanted 800 shares; 320 filled. What share of the order filled?', 'share', [320, 800], 'pct1', [60, 2.5, 32], ok => `Divide filled by ordered: 320 ÷ 800 = ${ok}.`),
  x(4, 'F', 'concept', 'Which order lasts across days until filled or cancelled?', 'Good-’til-cancelled', ['Day order', 'Market order', 'An order filled at the open'], 'GTC orders carry over, within broker limits.'),
  x(4, 'A', 'scenario', 'An old GTC order no longer fits your plan. What should you do?', 'Cancel it', ['Leave it open', 'Raise its size', 'Change it to market'], 'Open orders should match your current plan.'),
  x(5, 'A', 'scenario', 'You want to trade after the close in thin trading. Which order fits?', 'A limit order', ['A large market order', 'No limit at all', 'A stop with no price'], 'Thin, wide markets call for a price limit.'),
  x(5, 'N', 'reasoning', 'Why can a large order in a quiet share be costly?', 'It moves the price against you', ['Quiet shares have no fees', 'Large orders fill at better prices', 'It is always refused'], 'Few waiting orders mean big orders walk the price.'),
  x(6, 'F', 'concept', 'What is the aim of a marketable limit?', 'Fill fast with a price cap', ['Wait months for a dip', 'Remove all fees', 'Trade only at the close'], 'It sits near the price to fill now but caps the cost.'),
  xc(6, 'A', 'The bid is $50.00 and you set a sell limit 0.1% lower. What is the limit?', 'product', [50, 0.999], 'usd2', [49.9, 50.05, 49], ok => `Take 0.1% off the bid: $50.00 × 0.999 = ${ok}.`),
  xc(7, 'A', 'A share peaks at $120 with a 12% trailing stop. Where is the stop?', 'product', [120, 0.88], 'usd2', [108, 132, 14.4], ok => `Take 88% of the high: $120 × 0.88 = ${ok}.`),
  x(7, 'N', 'reasoning', 'Why can a trailing stop sell below its stop level?', 'It becomes a market order', ['It is cancelled overnight', 'It only sells at highs', 'Brokers ignore it'], 'After the trigger, gaps and fast falls can mean lower fills.'),
  x(8, 'F', 'concept', 'Which read-back step catches an extra zero?', 'Checking the estimated total', ['Checking the dividend', 'Checking last year’s chart', 'Checking the CEO’s name'], 'A total far above your plan reveals a size error.'),
  x(8, 'A', 'scenario', 'You spot a wrong price after sending, and it hasn’t filled. What first?', 'Cancel the order', ['Wait and see', 'Send another order', 'Do nothing'], 'Cancelling quickly prevents an unwanted fill.'),
  xc(9, 'A', '400 shares at $15.50 plus $0.06 fees. What is the total?', 'sum', [6200, 0.06], 'usd2', [6200, 15.56, 6260], ok => `Add fees to shares times price: $6,200.00 + $0.06 = ${ok}.`),
  x(9, 'N', 'reasoning', 'Why keep your own trade record with reasons?', 'To learn which decisions worked', ['Brokers delete confirmations after a week', 'It lowers taxes', 'It changes prices'], 'Reasons and results together show what to improve.'),
  x(10, 'F', 'concept', 'What real cost is missing from TradeQuest practice fills?', 'Slippage', ['Share prices', 'Your reasons', 'Position size'], 'Practice trades fill at the simulated price, without order-book slippage.'),
  x(10, 'N', 'reasoning', 'Why judge a practice trade by its reason, not only its result?', 'Results include luck', ['Results never matter at all in trading', 'Reasons set prices', 'Luck is a skill'], 'Separating luck from reasoning builds better habits.')
];

module.exports = {unit: 42, tier: 'compact', status: 'complete', title: 'Market Orders and Limit Orders', lessons, exam, sources: SRC};
