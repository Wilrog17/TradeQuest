/* Unit 17: Commodities and Precious Metals (compact tier).
   Facts checked 2026-12-10:
   - Futures are standardized exchange-traded contracts to buy or sell a set quantity of a commodity at a set price on a
     future date; margin is a good-faith deposit that is a fraction of the contract value, so leverage magnifies gains
     and losses and losses can exceed the deposit (CFTC futures basics).
   - Many commodity ETPs and funds hold futures rather than the physical commodity, so their returns can differ from the
     commodity's spot price, partly because contracts must be rolled (CFTC commodity ETP advisory).
   - Precious-metals fraud warning signs: promises of quick profits, financed purchases where the buyer pays a small share
     of the price, claims the company stores the metal, claims that the deals are unregulated (CFTC fraud advisory);
     ask about markups, storage and fees before buying physical metal (CFTC 10 things advisory).
   Prices, contract sizes and returns in examples are fictional. */
const {pick} = require('./sources');
const {q, x, c, xc, chk} = require('./compact');
const SRC = pick('cftcFutures', 'cftcEtp', 'cftcMetals', 'cftcMetals10', 'risk', 'alloc', 'etf', 'fundFees', 'cpi');

const lessons = [
{
  title: 'What Commodities Are', level: 'Foundational', minutes: 8,
  objectives: ['Define a commodity.', 'Name the main commodity groups.', 'Explain how commodities differ from stocks and bonds.'],
  intro: 'Oil that heats homes, wheat that becomes bread, copper in wiring and gold in jewelry are all commodities. They are raw materials traded in large volumes around the world, and their prices affect businesses, consumers and investors alike.',
  sections: [
    {h: 'Raw materials of the economy', blocks: [
      {p: 'A **commodity** is a basic good that is largely interchangeable with other units of the same type and grade. A barrel of a given grade of crude oil is treated much like any other barrel of that grade, wherever it was produced. That sameness is what makes commodities easy to trade in standard amounts. Commodities are usually grouped into **energy** (crude oil, natural gas), **metals** (gold, silver, copper), **agriculture** (wheat, corn, soybeans, coffee) and **livestock** (cattle, hogs).'},
      {table: {head: ['Group', 'Examples', 'Common uses'], rows: [['Energy', 'Crude oil, natural gas', 'Fuel, heating, electricity'], ['Industrial metals', 'Copper, aluminum', 'Building, wiring, manufacturing'], ['Precious metals', 'Gold, silver, platinum', 'Jewelry, industry, stores of value'], ['Agriculture', 'Wheat, corn, coffee', 'Food and animal feed'], ['Livestock', 'Cattle, hogs', 'Food']]}}
    ]},
    {h: 'Different from owning a business', blocks: [
      {p: 'A share of stock is a claim on a company that can grow its profits and pay dividends. A bond pays interest. A commodity itself produces no income: a bar of gold or a barrel of oil just sits there, and may cost money to store and insure. Commodity investors earn a return only if the price rises, or through the way futures contracts are priced, which later lessons explain. That makes commodities behave very differently from stocks and bonds.'},
      chk('Which of these is a commodity?', 'A barrel of crude oil', ['A share of a bank', 'A Treasury bond', 'A savings account'], ['A share is ownership in a company.', 'A bond is a loan that pays interest.', 'A savings account is a bank deposit.'], 'Crude oil is a standardized raw material traded in large volumes.')
    ]}
  ],
  terms: [['Commodity', 'A basic, largely interchangeable good traded in standard amounts.'], ['Energy commodities', 'Fuels such as crude oil and natural gas.'], ['Precious metals', 'Rare metals such as gold, silver and platinum.']],
  recap: ['Commodities are standardized raw materials.', 'Main groups: energy, metals, agriculture, livestock.', 'Commodities pay no income and can cost money to hold.'],
  sources: [SRC.cftcFutures],
  quiz: [
    q('F', 'concept', 'What makes a good a commodity?', 'Units are largely interchangeable', ['It is sold only in retail stores', 'It pays its owner a dividend every year', 'It is issued by a single company'], 'Standard, interchangeable units make commodities easy to trade.'),
    q('F', 'concept', 'Copper belongs to which commodity group?', 'Industrial metals', ['Energy commodities', 'Livestock commodities', 'Soft agricultural goods'], 'Copper is a metal used widely in building and wiring.'),
    q('F', 'concept', 'Does a bar of gold pay its owner income?', 'No', ['Yes, monthly interest', 'Yes, yearly dividends', 'Only when stored at a bank'], 'Physical commodities produce no income; returns come from price changes.'),
    c('A', 'Oil rises from $70 to $84 a barrel. What is the percent change?', 'pctChange', [70, 84], 'pct1', [14, 16.7, 84], ok => `Divide the $14 rise by the $70 start: 14 ÷ 70 = ${ok}.`),
    c('A', 'Wheat falls from $6.40 to $5.60 a bushel. What is the percent change?', 'pctChange', [6.4, 5.6], 'pct1', [-0.8, -14.3, 12.5], ok => `Divide the change by the start: (5.60 − 6.40) ÷ 6.40 = ${ok}.`),
    q('A', 'scenario', 'Nia holds silver for five years and its price does not move. What did she earn?', 'Nothing, before costs', ['Five years of interest', 'A yearly dividend', 'A guaranteed 3% return'], 'With no income, a flat price means no gain, and storage costs may mean a loss.'),
    q('N', 'reasoning', 'Why can storing a commodity reduce returns?', 'Storage costs money', ['Storage adds interest', 'Stored goods pay dividends', 'Regulators pay storage'], 'Warehousing and insurance costs reduce what a holder keeps.'),
    q('N', 'reasoning', 'Why do commodities behave differently from stocks?', 'They are not businesses', ['They are bank deposits', 'They pay fixed coupons', 'They never change price'], 'A commodity has no profits to grow; its value depends on its market price.')
  ]
},
{
  title: 'What Drives Commodity Prices', level: 'Foundational', minutes: 8,
  objectives: ['Explain supply and demand in commodity markets.', 'Identify common price shocks.', 'Explain why commodity prices are volatile.'],
  intro: 'Commodity prices can swing sharply in weeks. A drought, a pipeline outage or a slowdown in factories can change what buyers will pay. Understanding these forces explains why commodities are among the more volatile investments.',
  sections: [
    {h: 'Supply and demand', blocks: [
      {p: 'Commodity prices are set mostly by **supply** and **demand**. Supply depends on harvests, mining output, drilling, inventories in storage and the cost of production. Demand depends on how much people and businesses use: factories need metals, drivers and airlines need fuel, and growing populations need food. When supply falls short of demand, prices rise until some buyers cut back; when supply exceeds demand, prices fall until production slows.'},
      {p: 'Supply often cannot change quickly. A new mine or oil field can take years to develop, and a crop is planted once a season. Demand for essentials such as fuel and food also changes slowly in the short run. When both sides are slow to adjust, even a small surprise can move prices a lot.'}
    ]},
    {h: 'Shocks and cycles', blocks: [
      {table: {head: ['Event (fictional)', 'Side affected', 'Usual price effect'], rows: [['Drought in a growing region', 'Supply falls', 'Crop prices tend to rise'], ['Factory slowdown', 'Demand falls', 'Metal prices tend to fall'], ['New oil field opens', 'Supply rises', 'Oil prices tend to fall'], ['Cold winter', 'Demand rises', 'Gas prices tend to rise']]}},
      {list: ['**Weather**: droughts, floods and freezes affect crops and energy use.', '**Disruptions**: conflicts, strikes and outages can cut supply suddenly.', '**Economic growth**: busy factories use more metals and energy; recessions use less.', '**Inventories**: high stockpiles cushion shocks; low stockpiles magnify them.']},
      {p: 'Commodity markets also move in long cycles. High prices encourage new production, which eventually adds supply and pushes prices down; low prices cause producers to cut back, setting up the next rise.'},
      chk('A drought cuts a corn harvest sharply. What usually happens to corn prices?', 'They tend to rise', ['They fall to zero', 'They stay fixed', 'They are set by law'], ['Lower supply usually raises prices, not lowers them.', 'Prices respond to supply changes.', 'Corn prices are set in markets, not fixed by law.'], 'Less supply with similar demand usually pushes prices up.')
    ]}
  ],
  terms: [['Supply', 'How much of a good producers bring to market.'], ['Demand', 'How much buyers want at various prices.'], ['Inventories', 'Stockpiles of a commodity held in storage.']],
  recap: ['Supply and demand set commodity prices.', 'Slow-adjusting supply and demand make prices volatile.', 'Weather, disruptions and growth cause shocks.'],
  sources: [SRC.cftcFutures, SRC.risk],
  quiz: [
    q('F', 'concept', 'What mainly sets commodity prices?', 'Supply and demand', ['Company earnings reports', 'Dividend announcements', 'Bank deposit rates alone'], 'Prices move to balance what producers supply and buyers want.'),
    q('F', 'concept', 'Which event can cut supply suddenly?', 'A pipeline outage', ['A new stock listing', 'A bank holiday', 'A dividend increase'], 'Outages remove supply from the market quickly.'),
    c('A', 'Copper rises from $4.00 to $4.60 a pound. What is the percent change?', 'pctChange', [4, 4.6], 'pct1', [0.6, 13, 6], ok => `Divide the $0.60 rise by $4.00: 0.60 ÷ 4.00 = ${ok}.`),
    c('A', 'Natural gas falls from $3.50 to $2.45. What is the percent change?', 'pctChange', [3.5, 2.45], 'pct1', [-1.1, -42.9, 30], ok => `Divide the change by the start: (2.45 − 3.50) ÷ 3.50 = ${ok}.`),
    q('A', 'scenario', 'A recession slows factories worldwide. What happens to industrial metal demand?', 'It usually falls', ['It usually doubles', 'It is unaffected', 'It becomes illegal'], 'Factories use fewer metals when production slows.'),
    q('A', 'scenario', 'Oil inventories are very low when a supply outage hits. What should Ty expect?', 'A larger price jump', ['No price change at all', 'A guaranteed price drop', 'Fixed prices by regulators'], 'Low stockpiles leave little cushion, so shocks move prices more.'),
    q('N', 'reasoning', 'Why can small surprises move commodity prices a lot?', 'Supply and demand adjust slowly', ['Prices are set each day by law', 'Commodities pay large dividends', 'Commodity markets never close'], 'When neither side can adjust fast, prices must move to balance the market.'),
    q('N', 'reasoning', 'Why do high prices often sow the seeds of later declines?', 'They encourage new supply', ['They ban production', 'They cut all demand to zero', 'They fix future prices'], 'Producers expand when prices are high, eventually adding supply.')
  ]
},
{
  title: 'Futures Contracts', level: 'Foundational', minutes: 9,
  objectives: ['Define a futures contract.', 'Explain who uses futures and why.', 'Calculate a futures gain or loss.'],
  intro: 'Most commodity trading happens through futures contracts rather than by moving physical goods. Futures let farmers, manufacturers and investors agree on prices today for delivery later, and they are the building block of many commodity funds.',
  sections: [
    {h: 'An agreement about the future', blocks: [
      {p: 'A **futures contract** is a standardized agreement to buy or sell a set amount of a commodity at a set price on a future date. Contracts trade on regulated exchanges, and in the United States the **Commodity Futures Trading Commission (CFTC)** oversees these markets. The buyer is **long** and gains if the price rises; the seller is **short** and gains if it falls. Most futures positions are closed out by an offsetting trade before the delivery date rather than settled by delivering the goods.'},
      {p: '**Hedgers** use futures to reduce risk: a farmer can lock in a price for a crop not yet harvested, and an airline can lock in fuel costs. **Speculators** accept that price risk, hoping to profit from price moves. Both help make the market active.'}
    ]},
    {h: 'Gains and losses', blocks: [
      {calc: {title: 'Worked example: a futures position (fictional)', given: ['A contract covers 1,000 barrels. A trader goes long at $72 a barrel and closes at $75.'], steps: ['Price change: 75 − 72 = $3 a barrel.', 'Gain: 3 × 1,000 = $3,000.'], result: 'A $3 move on a 1,000-barrel contract is worth $3,000. A $3 fall would have lost $3,000.'}},
      {p: 'Because each contract covers a large quantity, small price moves create large dollar gains or losses. Futures gains and losses are usually settled daily, so money moves in or out of accounts as prices change.'},
      chk('Who gains when a commodity’s futures price falls?', 'The short side', ['The long side', 'Both sides equally', 'Neither side'], ['The long side gains when prices rise, so it loses here.', 'Futures are a zero-sum agreement between the two sides.', 'One side gains what the other loses.'], 'The seller (short) agreed to sell at the higher price, so a fall benefits them.')
    ]}
  ],
  terms: [['Futures contract', 'A standardized agreement to trade a set amount at a set price on a future date.'], ['Hedger', 'A user of futures who wants to reduce price risk.'], ['Speculator', 'A trader who accepts price risk seeking profit.']],
  recap: ['Futures set today’s price for a future trade.', 'Long gains when prices rise; short when they fall.', 'Hedgers reduce risk; speculators take it on.'],
  sources: [SRC.cftcFutures],
  quiz: [
    q('F', 'concept', 'Which U.S. agency oversees futures markets?', 'The CFTC', ['The FDIC deposit insurer', 'The Internal Revenue Service', 'The Federal Reserve’s FOMC'], 'The Commodity Futures Trading Commission regulates U.S. futures markets.'),
    q('F', 'concept', 'How are most futures positions ended?', 'By an offsetting trade', ['By physical delivery always', 'By a court order', 'By the issuer repaying'], 'Most positions are closed out before delivery with an opposite trade.'),
    q('F', 'concept', 'Who uses futures mainly to reduce price risk?', 'Hedgers', ['Speculators seeking gains', 'Index publishers', 'Stock exchanges themselves'], 'Hedgers lock in prices to protect their business.'),
    c('A', 'A 5,000-bushel wheat contract is bought at $6.20 and sold at $6.50. What is the gain?', 'product', [0.3, 5000], 'usd', [150, 15000, 3000], ok => `Multiply the $0.30 rise by 5,000 bushels: 0.30 × 5,000 = ${ok}.`),
    c('A', 'A 1,000-barrel contract is bought at $80 and sold at $76. What is the gain or loss?', 'product', [-4, 1000], 'usd', [-400, 4000, -76000], ok => `Multiply the −$4 change by 1,000 barrels: −4 × 1,000 = ${ok}.`),
    q('A', 'scenario', 'A bakery fears wheat prices will rise. Which position hedges that risk?', 'A long futures position', ['A short futures position', 'Selling its ovens', 'Buying bakery stock'], 'Buying futures gains if wheat rises, offsetting higher costs.'),
    q('N', 'reasoning', 'Why do small price moves matter so much in futures?', 'Contracts cover large amounts', ['Each contract covers a tiny amount', 'Futures prices never move', 'Gains are capped by law each day'], 'Each contract’s large size turns small moves into big dollar amounts.'),
    q('N', 'reasoning', 'Why are futures called zero-sum between the two sides?', 'One side’s gain is the other’s loss', ['Both always win', 'Neither side can lose', 'Exchanges keep all gains'], 'Before costs, the long’s gain equals the short’s loss, and vice versa.')
  ]
},
{
  title: 'Margin and Leverage in Futures', level: 'Analytical', minutes: 9,
  objectives: ['Explain futures margin.', 'Calculate leverage effects.', 'Describe margin calls and the risk of losing more than the deposit.'],
  intro: 'Futures traders put up only a fraction of a contract’s value. That makes futures efficient for hedgers but dangerous for beginners, because a small price move can wipe out the deposit and more.',
  sections: [
    {h: 'A good-faith deposit', blocks: [
      {p: 'To trade futures, both sides post **margin**, a good-faith deposit that is a small fraction of the contract’s full value. Unlike a stock purchase, nothing is borrowed; margin is collateral showing you can cover losses. Because the deposit is small relative to the contract, futures are highly **leveraged**: the percent gain or loss on the deposit is many times the percent move in the commodity’s price.'},
      {calc: {title: 'Worked example: leverage (fictional)', given: ['Contract value: 1,000 barrels × $80 = $80,000. Margin deposit: $8,000. The price falls 5% to $76.'], steps: ['Loss: 4 × 1,000 = $4,000.', 'Loss as a share of the deposit: 4,000 ÷ 8,000 = 50%.'], result: 'A 5% price drop cost half of the deposit: leverage multiplied the move by 10.'}}
    ]},
    {h: 'Margin calls', blocks: [
      {p: 'Accounts are marked to market each day. If losses push an account below the required **maintenance margin**, the broker issues a **margin call**, and the trader must add money quickly or the position may be closed at a loss. In a fast-moving market, losses can exceed the original deposit, and the trader owes the difference. This is why regulators stress that futures are not suitable for everyone and that only money you can afford to lose should be put at risk.'},
      chk('A trader posts $5,000 margin and the price moves sharply against them. Can losses exceed $5,000?', 'Yes', ['No, never', 'Only for hedgers', 'Only on weekends'], ['Margin is not a cap on losses.', 'Hedgers and speculators face the same rules.', 'Timing does not limit losses.'], 'Margin is only a deposit; losses beyond it are still owed.')
    ]}
  ],
  terms: [['Futures margin', 'A good-faith deposit backing a futures position.'], ['Leverage', 'Controlling a large position with a small deposit.'], ['Margin call', 'A demand to add funds after losses.']],
  recap: ['Futures margin is a small deposit, not a loan.', 'Leverage multiplies gains and losses.', 'Losses can exceed the deposit.'],
  sources: [SRC.cftcFutures, SRC.risk],
  quiz: [
    q('F', 'concept', 'What is futures margin?', 'A good-faith deposit', ['A loan from the exchange', 'A yearly fund fee', 'A dividend on the contract'], 'Margin is collateral showing a trader can cover losses.'),
    q('F', 'concept', 'What happens after a margin call if no money is added?', 'The position may be closed', ['The losses are forgiven', 'The CFTC pays the loss', 'Prices are reset'], 'Brokers can close positions to limit further losses.'),
    c('A', 'A contract is 100 ounces of gold at $2,000. What is its total value?', 'product', [100, 2000], 'usd', [20000, 2000000, 2100], ok => `Multiply the quantity by the price: 100 × $2,000 = ${ok}.`),
    c('A', 'A $10,000 deposit backs a $100,000 contract. By how many times is a price move multiplied?', 'ratio', [100000, 10000], 'num1', [0.1, 100, 1], ok => `Divide the contract value by the deposit: 100,000 ÷ 10,000 = ${ok}.`),
    c('A', 'A position loses $3,000 on a $12,000 deposit. What percent of the deposit is lost?', 'pctOf', [3000, 12000], 'pct1', [400, 2.5, 30], ok => `Divide the loss by the deposit: 3,000 ÷ 12,000 = ${ok}.`),
    q('A', 'scenario', 'Kai’s position falls below maintenance margin overnight. What should he expect?', 'A margin call', ['A refund of fees', 'A dividend payment', 'No effect at all'], 'Falling below maintenance margin triggers a demand for more funds.'),
    q('N', 'reasoning', 'Why are futures risky for beginners?', 'Leverage magnifies losses', ['They pay no interest', 'They trade only yearly', 'They hold no commodities'], 'A small price move can wipe out the deposit and more.'),
    q('N', 'reasoning', 'Why is futures margin not a loan?', 'Nothing is borrowed', ['It earns interest', 'It is a fee', 'It is a gift'], 'Both sides post collateral; neither borrows to buy the commodity.')
  ]
},
{
  title: 'Ways to Invest in Commodities', level: 'Foundational', minutes: 8,
  objectives: ['Compare the main ways to get commodity exposure.', 'Weigh costs and risks of each.', 'Explain why producer stocks differ from the commodity.'],
  intro: 'Investors who want commodity exposure have several routes, from holding gold coins to buying a fund that trades futures. Each route has different costs, risks and links to the commodity price, so the choice matters.',
  sections: [
    {h: 'The main routes', blocks: [
      {table: {head: ['Route', 'How it works', 'Main drawbacks'], rows: [['Physical holding', 'Own coins or bars directly', 'Dealer markups, storage, insurance'], ['Futures', 'Trade contracts directly', 'Leverage, margin calls, complexity'], ['Commodity funds and ETPs', 'Fund holds futures or metal', 'Fees, roll effects, tracking gaps'], ['Producer stocks', 'Own miners, drillers or farms', 'Company risks beyond the commodity']]}},
      {p: '**Physical** ownership is practical mainly for precious metals; nobody stores barrels of oil at home. **Futures** give direct exposure but require margin and active management. **Commodity funds and exchange-traded products (ETPs)** make exposure easy to buy in a brokerage account. Many hold futures rather than the physical goods, so their returns can differ from the commodity’s spot price.'}
    ]},
    {h: 'Producer stocks are different', blocks: [
      {p: 'Buying shares of a mining or energy company is an indirect route. These stocks often rise with their commodity, but they also depend on management, debt, costs, the stock market and the company’s other decisions. A miner can struggle while gold rises if its costs climb or a project fails. In return, producers can pay dividends, which commodities themselves do not.'},
      chk('Why might a gold-mining stock fall while gold rises?', 'Company-specific problems', ['Gold pays dividends', 'Miners hold no gold', 'Stocks never move'], ['Gold itself pays no dividends.', 'Miners produce gold; their shares still carry business risk.', 'Stock prices change constantly.'], 'Costs, debt or management problems can hurt a miner regardless of the gold price.')
    ]}
  ],
  terms: [['Spot price', 'The price for immediate delivery of a commodity.'], ['Exchange-traded product (ETP)', 'A security traded on an exchange that tracks an asset or index.'], ['Producer stock', 'Shares of a company that produces a commodity.']],
  recap: ['Routes: physical, futures, funds, producer stocks.', 'Funds holding futures may not match spot prices.', 'Producer stocks add business risk but may pay dividends.'],
  sources: [SRC.cftcEtp, SRC.cftcFutures],
  quiz: [
    q('F', 'concept', 'What is a commodity’s spot price?', 'Price for immediate delivery', ['Price in five years', 'A fund’s yearly fee', 'A dividend rate'], 'The spot price is what the commodity costs for delivery now.'),
    q('F', 'concept', 'What do many commodity ETPs hold?', 'Futures contracts', ['Only bank deposits', 'Only company shares', 'Government savings bonds'], 'Many commodity funds get exposure through futures rather than physical goods.'),
    q('F', 'concept', 'Which route can pay dividends?', 'Producer stocks', ['Gold bars in a safe', 'A barrel of oil', 'A futures contract'], 'Companies can pay dividends; raw commodities cannot.'),
    c('A', 'A commodity fund charges 0.85% a year on $8,000. What is the yearly cost?', 'feeCost', [8000, 0.85], 'usd', [680, 6800, 85], ok => `Multiply the balance by the fee: 0.85% × 8,000 = ${ok}.`),
    c('A', 'Gold rose 12% while a gold fund rose 9.5%. What is the gap in points?', 'diff', [9.5, 12], 'num1', [2.5, 21.5, 12], ok => `Subtract the gold return from the fund return: 9.5 − 12 = ${ok} points.`),
    q('A', 'scenario', 'Bea wants oil exposure without margin calls. Which route fits better?', 'A commodity fund', ['Trading oil futures', 'Storing barrels at home', 'Shorting oil futures'], 'A fund avoids personal margin calls, though it has its own costs.'),
    q('N', 'reasoning', 'Why can a futures-based fund lag the spot price?', 'Rolling and fees', ['It owns the spot metal', 'Spot prices include fees', 'Funds never trade'], 'Fund costs and rolling contracts create gaps from the spot price.'),
    q('N', 'reasoning', 'Why is physical ownership rare outside precious metals?', 'Storage is impractical', ['It is always illegal', 'Prices are fixed', 'It pays too much'], 'Bulky goods like oil and grain are costly to store and transport.')
  ]
},
{
  title: 'Commodity Funds and Rolling Futures', level: 'Analytical', minutes: 9,
  objectives: ['Explain why futures funds must roll contracts.', 'Define contango and backwardation.', 'Estimate the effect of rolling on returns.'],
  intro: 'A futures contract expires, but a fund wants to stay invested. So it sells the expiring contract and buys a later one, again and again. That routine, called rolling, can help or hurt returns depending on how futures prices line up.',
  sections: [
    {h: 'Rolling', blocks: [
      {p: 'A fund that holds futures must **roll** them: before a contract expires, it sells it and buys one that expires later. If the later contract costs more than the expiring one, the fund pays up each time it rolls. That market condition is called **contango**, and it is common when storage costs are high. If the later contract is cheaper, the market is in **backwardation**, and rolling can add to returns. Because of rolling, a futures-based fund’s return can differ substantially from the change in the commodity’s spot price.'},
      {calc: {title: 'Worked example: rolling in contango (fictional)', given: ['A fund holds a contract at $70. The next contract costs $71.40. The spot price stays flat for a year with monthly rolls at similar gaps.'], steps: ['Each roll pays about 1.40 ÷ 70 = 2% more.', 'Over many rolls, the fund buys at higher prices that drift down toward spot.'], result: 'Even with a flat spot price, the fund can lose value through repeated contango rolls.'}}
    ]},
    {h: 'Reading the fund', blocks: [
      {p: 'Before buying a commodity fund, read its prospectus: what it holds, how it rolls, what it charges and how its return compares with the commodity’s spot price over several years. Some funds use strategies to reduce roll costs. Regulators warn that commodity funds can be complex and that their returns may not match what investors expect from headlines about commodity prices.'},
      chk('A market is in contango. What does rolling a long futures position usually cost?', 'It tends to cost returns', ['It always adds returns', 'It has no effect', 'It is banned'], ['Backwardation, not contango, tends to add returns.', 'Rolling at higher prices affects returns.', 'Rolling is normal and legal.'], 'In contango, later contracts cost more, so each roll buys at a higher price.')
    ]}
  ],
  terms: [['Roll', 'Replacing an expiring futures contract with a later one.'], ['Contango', 'Later futures priced above nearer ones.'], ['Backwardation', 'Later futures priced below nearer ones.']],
  recap: ['Futures funds roll expiring contracts.', 'Contango tends to hurt returns; backwardation can help.', 'Fund returns can differ from spot price changes.'],
  sources: [SRC.cftcEtp, SRC.cftcFutures],
  quiz: [
    q('F', 'concept', 'Why must a futures-based fund roll its contracts?', 'Contracts expire', ['To pay dividends', 'To avoid all taxes', 'Because spot prices are fixed'], 'Expiring contracts are replaced with later ones to stay invested.'),
    q('F', 'concept', 'In backwardation, how are later futures priced?', 'Below nearer contracts', ['Above nearer contracts', 'Exactly at zero', 'Equal to dividends'], 'Backwardation means later contracts cost less than nearer ones.'),
    c('A', 'A fund rolls from a $50.00 contract into one at $51.00. What is the percent premium paid?', 'pctChange', [50, 51], 'pct1', [1, 51, 0.5], ok => `Divide the $1.00 gap by $50.00: 1 ÷ 50 = ${ok}.`),
    c('A', 'A fund rolls from an $80.00 contract into one at $78.40. What is the percent difference?', 'pctChange', [80, 78.4], 'pct1', [1.6, 2, -16], ok => `Divide the change by the expiring price: (78.40 − 80.00) ÷ 80.00 = ${ok}.`),
    c('A', 'Spot oil rose 10% while an oil fund rose 3.5%. What is the gap in points?', 'diff', [3.5, 10], 'num1', [6.5, 13.5, 3.5], ok => `Subtract the spot return from the fund return: 3.5 − 10 = ${ok} points.`),
    q('A', 'scenario', 'A natural gas fund lost value while spot gas was flat. What is a likely cause?', 'Contango roll costs', ['Dividends paid out', 'Backwardation gains', 'FDIC insurance fees'], 'Repeatedly rolling into pricier contracts can erode value even with flat prices.'),
    q('N', 'reasoning', 'Why read a commodity fund’s prospectus first?', 'Holdings and rolls vary', ['It guarantees returns', 'It lists dividends', 'It sets the spot price'], 'Funds differ in what they hold, how they roll and what they charge.'),
    q('N', 'reasoning', 'Why can headlines about oil prices mislead fund investors?', 'Funds may not track spot', ['Headlines set fund prices', 'Funds hold only spot oil', 'Oil prices never change'], 'Futures-based funds can diverge from the spot price headlines report.')
  ]
},
{
  title: 'Gold and Precious Metals', level: 'Analytical', minutes: 8,
  objectives: ['Explain why investors hold precious metals.', 'Identify the costs of owning physical metal.', 'Calculate dealer markups and storage costs.'],
  intro: 'Gold has been valued for thousands of years, and many investors still hold it. It can behave differently from stocks, but it pays no income and its price can swing widely. Owning it physically also brings costs that are easy to overlook.',
  sections: [
    {h: 'Why people hold gold', blocks: [
      {p: 'Investors hold **precious metals** for several reasons: as a possible store of value, as a holding that may move differently from stocks and bonds, and as protection against crises. Silver, platinum and palladium are precious metals with large industrial uses, so their prices also depend on factories and manufacturing. None of these metals pays interest or dividends, so returns depend entirely on price changes, and long stretches of falling or flat prices have occurred.'},
      {p: 'Gold’s link to inflation is real over very long periods but unreliable over shorter ones. Its price can fall sharply even while inflation is high, so it should not be treated as a guaranteed inflation hedge.'}
    ]},
    {h: 'Costs of physical metal', blocks: [
      {calc: {title: 'Worked example: buying coins (fictional)', given: ['Metal value: $2,000 per coin. Dealer price: $2,120. Dealer buyback price: $1,960.'], steps: ['Markup paid: 2,120 − 2,000 = $120, or 6% over metal value.', 'Round-trip cost: 2,120 − 1,960 = $160 if sold right away.'], result: 'The metal must rise about 8% from the purchase price just to break even.'}},
      {p: 'Physical buyers also face **storage** and **insurance** costs, and the risk of theft. Regulators advise asking about markups, fees, storage arrangements and how easily you can sell before buying physical metal.'},
      chk('What does gold pay its owner each year?', 'Nothing', ['Interest', 'Dividends', 'Rent'], ['Gold is not a loan, so it pays no interest.', 'Gold is not a company, so it pays no dividends.', 'Gold is not property that can be rented out.'], 'Gold produces no income; returns come only from price changes.')
    ]}
  ],
  terms: [['Dealer markup', 'The amount a dealer charges above the metal’s value.'], ['Buyback price', 'What a dealer will pay to buy metal back.'], ['Store of value', 'An asset expected to keep purchasing power over time.']],
  recap: ['Precious metals pay no income.', 'Gold’s inflation link is unreliable over shorter periods.', 'Markups, storage and insurance reduce returns.'],
  sources: [SRC.cftcMetals10, SRC.cpi],
  quiz: [
    q('F', 'concept', 'What does a dealer markup on a coin represent?', 'Price above metal value', ['A yearly dividend', 'A government tax refund', 'A storage discount'], 'The markup is what the dealer charges beyond the metal’s value.'),
    q('F', 'concept', 'Is gold a reliable inflation hedge over short periods?', 'No', ['Yes, always', 'Yes, by law', 'Only in bonds'], 'Gold can fall even while inflation is high.'),
    c('A', 'A coin’s metal value is $2,500 and the dealer charges $2,650. What is the markup percent?', 'pctChange', [2500, 2650], 'pct1', [150, 5.7, 15], ok => `Divide the $150 markup by the $2,500 metal value: 150 ÷ 2,500 = ${ok}.`),
    c('A', 'Storage costs 0.5% a year on $30,000 of gold. What is the yearly cost?', 'feeCost', [30000, 0.5], 'usd', [1500, 15000, 60], ok => `Multiply the value by the rate: 0.5% × 30,000 = ${ok} a year.`),
    c('A', 'Gold bought at $2,120 must reach what price to sell at $2,120 when dealers pay 2% under value?', 'ratio', [2120, 0.98], 'usd2', [2077.6, 2162.4, 2120], ok => `Divide the target by 98%: 2,120 ÷ 0.98 = ${ok}.`),
    q('A', 'scenario', 'Pia wants precious metals but no storage hassle. What could she consider?', 'A metals fund', ['A safe in her car', 'Futures with margin', 'Unregistered dealers'], 'A fund holding metal avoids personal storage, though it charges fees.'),
    q('N', 'reasoning', 'Why do silver prices depend partly on factories?', 'Silver has industrial uses', ['Silver pays dividends', 'Silver is a bond', 'Factories set prices'], 'Industrial demand is a large part of silver’s demand.'),
    q('N', 'reasoning', 'Why does a round trip on physical metal start at a loss?', 'Buy and sell prices differ', ['Metal pays interest', 'Prices never move', 'Dealers pay you more'], 'Paying the markup and selling at the buyback price costs money up front.')
  ]
},
{
  title: 'Commodities in a Portfolio', level: 'Analytical', minutes: 8,
  objectives: ['Assess the diversification role of commodities.', 'Explain the risks of large allocations.', 'Calculate the effect of a small allocation.'],
  intro: 'Some investors add commodities to a portfolio hoping they will zig when stocks zag. Sometimes they do, sometimes they do not. Knowing what commodities can and cannot do helps you decide whether a small slice belongs in a plan.',
  sections: [
    {h: 'A possible diversifier', blocks: [
      {p: 'Commodity prices are driven by different forces from company profits, so at times they move differently from stocks and bonds. Some commodities have risen during bursts of unexpected inflation, when stocks and bonds struggled. That is the case for holding a small amount. But commodities are volatile, produce no income and have had long periods of poor returns. Their diversification benefit is inconsistent, and in some sharp downturns they have fallen with stocks.'},
      {calc: {title: 'Worked example: a 5% slice (fictional)', given: ['A portfolio is 95% stock and bond funds and 5% commodities. In one year the funds return −8% and commodities +20%.'], steps: ['Funds: 0.95 × −8% = −7.6%.', 'Commodities: 0.05 × 20% = 1.0%.', 'Total: −7.6 + 1.0 = −6.6%.'], result: 'The small slice softened the loss by 1.4 points; a large commodity fall would have added to it.'}}
    ]},
    {h: 'Keeping it small and purposeful', blocks: [
      {p: 'Many diversified portfolios hold no direct commodities at all, since stock funds already include energy and mining companies. Investors who do hold them usually keep the slice modest, use a low-cost diversified fund rather than a single commodity, and rebalance. A clear purpose matters: if you cannot say why commodities are in your plan, the safer choice is often to leave them out.'},
      chk('Do commodities always rise when stocks fall?', 'No', ['Yes, always', 'Yes, by law', 'Only gold does'], ['Commodities sometimes fall at the same time as stocks.', 'No law links commodity and stock prices together.', 'Gold has also fallen alongside stocks at times.'], 'Their diversification benefit is real at times but inconsistent.')
    ]}
  ],
  terms: [['Diversifier', 'A holding that may move differently from the rest of a portfolio.'], ['Allocation', 'The share of a portfolio in an asset class.'], ['Correlation', 'How closely two investments move together.']],
  recap: ['Commodities can diversify, but inconsistently.', 'They are volatile and pay no income.', 'Keep any slice small, diversified and purposeful.'],
  sources: [SRC.alloc, SRC.risk],
  quiz: [
    q('F', 'concept', 'What does correlation describe?', 'How investments move together', ['A fund’s yearly expense ratio', 'The size of one futures contract', 'A coin dealer’s markup over metal value'], 'Correlation measures how closely two investments’ prices move together.'),
    q('F', 'concept', 'Why do stock index funds already give some commodity exposure?', 'They hold energy and mining firms', ['They keep gold bars in their vaults', 'They mostly hold commodity futures', 'They store oil barrels for investors'], 'Producer companies are part of broad stock indexes.'),
    c('A', 'A portfolio is 90% funds (+10%) and 10% commodities (−15%). What is the total return?', 'weighted', [[[90, 10], [10, -15]]], 'pct1', [-5, 25, 10], ok => `0.90 × 10% + 0.10 × −15% = 9.0% − 1.5% = ${ok}.`),
    c('A', 'A $60,000 portfolio holds 5% in commodities. How much is that?', 'share', [60000, 5], 'usd', [300, 12000, 30000], ok => `Multiply the total by 5%: 5% × 60,000 = ${ok}.`),
    q('A', 'scenario', 'Commodities fell with stocks in a crash. What does this show?', 'Diversification is inconsistent', ['Commodities are really a kind of bond', 'The price data must be wrong', 'Stocks carry no risk in a crash'], 'Commodities do not reliably offset stock losses.'),
    q('A', 'scenario', 'Omar wants 30% in one commodity because it rose last year. What is the concern?', 'Concentrated, volatile bet', ['Too little risk', 'Too much income', 'Required by law'], 'A large single-commodity slice adds volatility with no income.'),
    q('N', 'reasoning', 'Why might commodities help during unexpected inflation?', 'Raw material prices may rise', ['They pay fixed coupons', 'They are FDIC insured', 'Inflation lowers their price'], 'Some commodity prices rise with the costs that drive inflation.'),
    q('N', 'reasoning', 'Why use a diversified commodity fund over one commodity?', 'It spreads commodity risk', ['It guarantees gains', 'It pays dividends', 'It has no fees'], 'Holding many commodities reduces exposure to one market’s shocks.')
  ]
},
{
  title: 'Commodity Scams and Red Flags', level: 'Foundational', minutes: 8,
  objectives: ['Recognize precious-metals fraud warning signs.', 'Explain why financed metal purchases are risky.', 'Know how to check a firm’s registration.'],
  intro: 'Rising metal prices and fear about the economy attract fraud. Regulators regularly warn about sales pitches for gold, silver and commodity deals that promise easy profits. Knowing the warning signs protects your savings.',
  sections: [
    {h: 'Warning signs', blocks: [
      {p: 'The CFTC warns about precious-metals schemes that use high-pressure calls promising quick profits from rising prices. In a common pattern, the buyer pays only a small share of the purchase price and the company arranges financing for the rest, adding loans, interest and fees, so a small price drop can wipe out the investment. Firms may claim to store the metal for you, but the metal may not exist. Some falsely claim their deals are not regulated.'},
      {list: ['Guaranteed or quick profits.', 'Pressure to act now or keep the deal secret.', 'Financing where you pay a small share up front.', 'Claims that the firm stores metal you never see.', 'Urging you to move retirement savings into metals.']}
    ]},
    {h: 'Protecting yourself', blocks: [
      {calc: {title: 'Worked example: a financed metal deal (fictional)', given: ['Metal worth $50,000 is bought with $10,000 down; the rest is financed. Fees and interest total $2,500.'], steps: ['Metal price falls 10%: 0.10 × 50,000 = $5,000 loss.', 'Total loss with fees: 5,000 + 2,500 = $7,500.', 'Share of the $10,000 paid: 75%.'], result: 'A 10% price drop wiped out three-quarters of the money actually paid.'}},
      {p: 'Before dealing with a firm, check its registration and disciplinary history with the CFTC and the National Futures Association, ask what markups, fees and storage costs apply, and get everything in writing. Be wary of anyone who contacts you out of the blue. If something sounds too good to be true, it probably is. Report suspected fraud to the CFTC.'},
      chk('A caller says gold is certain to double and you can buy with just 20% down. What is the main red flag?', 'Promised profits with financing', ['Gold is a metal', 'The call is polite', 'Gold has a price'], ['Gold being a metal is simply a fact.', 'Politeness is common in scams and proves nothing.', 'Every asset has a price; that is not a warning sign.'], 'Guaranteed gains and financed purchases are classic warning signs.')
    ]}
  ],
  terms: [['Financed purchase', 'Buying with a small down payment and a loan for the rest.'], ['Registration check', 'Confirming a firm is registered with regulators.'], ['National Futures Association', 'The self-regulatory organization for the U.S. futures industry.']],
  recap: ['Promised quick profits signal fraud.', 'Financed metal deals can wipe out savings fast.', 'Check registration and costs before buying.'],
  sources: [SRC.cftcMetals, SRC.cftcMetals10],
  quiz: [
    q('F', 'concept', 'Which is a red flag in a metals pitch?', 'A guaranteed quick profit', ['A written price quote', 'A registered firm', 'A clear fee list'], 'No one can guarantee quick profits from metal prices.'),
    q('F', 'concept', 'Where can you check a futures firm’s registration?', 'The NFA and CFTC', ['A social media ad', 'The caller’s website', 'A random forum post'], 'Regulators and the NFA keep registration and disciplinary records.'),
    c('A', 'A buyer pays 20% down on $50,000 of metal. How much is financed?', 'diff', [50000, 10000], 'usd', [10000, 50000, 60000], ok => `Down payment is 20% × 50,000 = $10,000; the rest, ${ok}, is financed.`),
    c('A', 'Metal worth $50,000 is bought with $10,000 down and falls 15%. What is the loss?', 'share', [50000, 15], 'usd', [1500, 10000, 42500], ok => `The loss is on the full value: 15% × 50,000 = ${ok}, most of the deposit.`),
    q('A', 'scenario', 'A firm says its metals deals are not regulated by anyone. What should Ana do?', 'Treat it as a warning', ['Invest more quickly', 'Keep it secret', 'Send cash by wire'], 'False claims about regulation are a known warning sign.'),
    q('A', 'scenario', 'A company offers to store Joe’s gold, which he will never see. What is the risk?', 'The metal may not exist', ['Storage is always free', 'Gold pays rent', 'It is FDIC insured'], 'Some schemes take money for metal that was never bought.'),
    q('N', 'reasoning', 'Why do financed metal deals lose money fast?', 'Leverage and fees', ['They pay interest', 'Prices are fixed', 'Gold cannot fall'], 'Loans magnify price drops, and fees add to the losses.'),
    q('N', 'reasoning', 'Why do scams rise when metal prices rise?', 'Headlines make pitches believable', ['Regulators close during price rallies', 'Metals stop trading when prices rise', 'Banks pay more interest on metal'], 'Rising prices make promises of more gains sound plausible.')
  ]
},
{
  title: 'Evaluating a Commodity Investment', level: 'Analytical', minutes: 8,
  objectives: ['Apply a checklist to commodity products.', 'Compare products on cost and tracking.', 'Decide whether commodities fit a plan.'],
  intro: 'This lesson brings the unit together. Before adding any commodity investment, an investor should know what it holds, what it costs, how it has tracked its commodity and whether it serves a clear purpose in the portfolio.',
  sections: [
    {h: 'A checklist', blocks: [
      {table: {head: ['Question', 'What to look for'], rows: [['What does it hold?', 'Physical metal, futures or stocks'], ['What does it cost?', 'Expense ratio, markups, storage'], ['How has it tracked?', 'Return versus the spot price over years'], ['How does it roll?', 'Strategy for contango'], ['Why do I want it?', 'A clear role, sized modestly']]}},
      {p: 'Start with purpose. If the goal is diversification, a broad, low-cost commodity fund may suit better than a single commodity. If the goal is speculating on a price move, recognize that it is a bet and keep it small. Next, read the product’s documents to learn what it actually holds and what it charges.'}
    ]},
    {h: 'Comparing two products', blocks: [
      {p: 'Suppose two fictional funds both aim to track gold. Fund A holds physical gold and charges 0.25% a year; over five years it returned close to gold’s spot price minus its fee. Fund B holds gold futures, charges 0.75% and lagged the spot price by more than 2 points a year because of roll costs. For a long-term holder seeking gold’s price, Fund A fits better. Always compare over several years, after costs, and remember that past tracking does not guarantee future results.'},
      chk('What should come first when evaluating a commodity investment?', 'Its purpose in your plan', ['The fund’s logo', 'Last month’s return', 'A stranger’s tip'], ['A logo tells you nothing about holdings.', 'One month says little about long-term fit.', 'Tips are not a substitute for research.'], 'A clear purpose decides whether, and how much, to hold.')
    ]}
  ],
  terms: [['Tracking record', 'How closely a product has followed its commodity over time.'], ['Expense ratio', 'A fund’s yearly cost as a percent of assets.'], ['Position size', 'How much of a portfolio one holding takes up.']],
  recap: ['Know what a product holds and costs.', 'Compare tracking over several years.', 'Hold commodities only with a clear, modest role.'],
  sources: [SRC.cftcEtp, SRC.fundFees, SRC.etf],
  quiz: [
    q('F', 'concept', 'Which product type avoids roll costs?', 'One holding physical metal', ['One holding futures', 'One using leverage', 'One shorting futures'], 'Physical-metal funds do not roll futures contracts.'),
    q('F', 'concept', 'Over what period should tracking be compared?', 'Several years', ['One day', 'One hour', 'One week only'], 'Longer periods show consistent tracking, not luck.'),
    c('A', 'Fund A charges 0.25% and Fund B 0.75% on $20,000. How much more does B cost yearly?', 'feeCost', [20000, 0.5], 'usd', [10000, 50, 150], ok => `The fee gap is 0.50%: 0.50% × 20,000 = ${ok} a year.`),
    c('A', 'Gold returned 6% a year and a fund 3.8%. What is the yearly gap in points?', 'diff', [3.8, 6], 'num1', [2.2, 9.8, 3.8], ok => `Subtract gold’s return from the fund’s: 3.8 − 6 = ${ok} points.`),
    q('A', 'scenario', 'Eli wants long-term gold exposure. Fund A holds bullion; Fund B rolls futures and lags. Which fits?', 'Fund A', ['Fund B', 'Neither fund ever', 'Both equally'], 'A bullion fund avoids roll costs that make B lag gold.'),
    q('A', 'scenario', 'Rosa cannot explain why she wants a commodity fund. What is sensible?', 'Leave it out for now', ['Buy a large position', 'Use maximum leverage', 'Follow a hot tip'], 'Without a clear purpose, the safer choice is not to hold it.'),
    q('N', 'reasoning', 'Why compare a fund with the spot price, not a headline?', 'Shows true tracking', ['Headlines set fund prices', 'Spot prices include fees', 'Funds hold headlines'], 'The comparison reveals how much roll and fees cost holders.'),
    q('N', 'reasoning', 'Why keep speculative commodity bets small?', 'Losses can be large', ['They pay dividends', 'They are insured', 'They never move'], 'Volatile bets with no income can lose heavily.')
  ]
}
];

const exam = [
  x(1, 'F', 'concept', 'Which group does natural gas belong to?', 'Energy', ['Livestock', 'Precious metals', 'Agriculture'], 'Natural gas is a fuel, so it is an energy commodity.'),
  xc(1, 'A', 'Soybeans rise from $12.00 to $13.80. What is the percent change?', 'pctChange', [12, 13.8], 'pct1', [1.8, 13, 18], ok => `Divide the $1.80 rise by $12.00: 1.80 ÷ 12.00 = ${ok}.`),
  x(2, 'F', 'concept', 'What usually happens to prices when supply falls short of demand?', 'They rise', ['They fall', 'They freeze', 'They vanish'], 'When supply falls short, prices rise until some buyers cut back.'),
  x(2, 'N', 'reasoning', 'Why can new supply take years to arrive?', 'Mines and fields take time', ['Laws ban new supply', 'Prices are fixed', 'Demand never changes'], 'Developing mines and oil fields is slow, so supply adjusts slowly.'),
  xc(3, 'A', 'A 40,000-pound cattle contract is sold short at $1.80 and bought back at $1.70. What is the gain?', 'product', [0.1, 40000], 'usd', [400, 40000, 72000], ok => `The short gains the $0.10 fall on 40,000 pounds: 0.10 × 40,000 = ${ok}.`),
  x(3, 'A', 'scenario', 'An airline buys jet fuel futures. What is it doing?', 'Hedging', ['Speculating', 'Lending', 'Paying dividends'], 'It locks in fuel costs to reduce price risk.'),
  xc(4, 'A', 'A position loses $2,000 on a $5,000 deposit. What percent of the deposit is lost?', 'pctOf', [2000, 5000], 'pct1', [250, 4, 20], ok => `Divide the loss by the deposit: 2,000 ÷ 5,000 = ${ok}.`),
  x(4, 'F', 'concept', 'What multiplies futures gains and losses?', 'Leverage', ['Dividends', 'Inflation', 'Insurance'], 'A small deposit controls a large contract.'),
  x(4, 'N', 'reasoning', 'Why can futures losses exceed the margin deposit?', 'Margin is only a deposit', ['Margin is a loan cap', 'Losses are insured', 'Prices cannot move'], 'Losses beyond the deposit are still owed by the trader.'),
  x(5, 'A', 'scenario', 'An oil company stock fell while oil rose. What is a likely reason?', 'Company-specific problems', ['Oil pays dividends', 'Stocks are commodities', 'Spot prices are fixed'], 'Producer stocks carry business risks beyond the commodity price.'),
  x(5, 'F', 'concept', 'Which route gives commodity exposure through a brokerage account easily?', 'A commodity ETP', ['A bank CD', 'A savings bond', 'A checking account'], 'Exchange-traded products can be bought like stocks.'),
  x(6, 'F', 'concept', 'What is contango?', 'Later futures priced higher', ['Later futures priced lower', 'A dealer markup', 'A margin call'], 'In contango, later contracts cost more than nearer ones.'),
  xc(6, 'A', 'Spot copper rose 8% while a copper futures fund rose 5.2%. What is the gap in points?', 'diff', [5.2, 8], 'num1', [2.8, 13.2, 5.2], ok => `Subtract the spot return from the fund return: 5.2 − 8 = ${ok} points.`),
  xc(7, 'A', 'A dealer sells a coin for $1,080 when its metal is worth $1,000. What is the markup percent?', 'pctChange', [1000, 1080], 'pct1', [80, 7.4, 0.8], ok => `Divide the $80 markup by $1,000: 80 ÷ 1,000 = ${ok}.`),
  x(7, 'N', 'reasoning', 'Why do gold returns depend entirely on price?', 'Gold pays no income', ['Gold pays interest', 'Gold pays rent', 'Gold pays dividends'], 'With no income, only price changes produce returns.'),
  x(8, 'A', 'scenario', 'A small commodity slice rose while stocks fell this year. What does this illustrate?', 'Diversification at times', ['Guaranteed protection', 'No risk at all', 'Fixed returns'], 'Commodities sometimes offset stock losses, but not reliably.'),
  x(8, 'N', 'reasoning', 'Why do many portfolios hold no direct commodities?', 'Stock funds already hold producers', ['Commodities are illegal for individuals', 'Bond funds already hold oil barrels', 'Cash accounts already hold gold'], 'Broad stock funds include energy and mining companies.'),
  x(9, 'F', 'concept', 'Which agency takes reports of commodity fraud?', 'The CFTC', ['The FDIC', 'The IRS', 'The Census Bureau'], 'The CFTC oversees commodity markets and takes fraud complaints.'),
  x(9, 'A', 'scenario', 'A pitch urges moving retirement savings into stored metals now. What should Lin do?', 'Verify before acting', ['Move savings at once', 'Keep it secret', 'Borrow to buy more'], 'Pressure and retirement rollovers into metals are warning signs.'),
  x(10, 'A', 'scenario', 'Two gold funds have similar fees, but one lags gold by 2 points yearly. Which is better for tracking?', 'The closer tracker', ['The lagging fund', 'Neither fund', 'Both equally'], 'Closer tracking delivers more of gold’s actual return.')
];

module.exports = {unit: 16, tier: 'compact', status: 'complete', title: 'Commodities and Precious Metals', lessons, exam, sources: SRC};
