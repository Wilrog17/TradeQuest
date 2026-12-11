/* Unit 77: Alternative Investments and Institutional Strategies (compact tier, plain-language standard). Advanced block (76–80).
   Facts checked 2026-12-11 against sources already verified for earlier units:
   - REITs own or finance income-producing real estate; listed REITs trade on exchanges; to qualify they must pay out
     at least 90% of taxable income as dividends (Investor.gov, Real Estate Investment Trusts; Investor.gov,
     Publicly Traded REITs bulletin).
   - Non-traded REITs are hard to sell, can carry high up-front fees and may pay distributions from sources other
     than income (Investor.gov, Non-Traded REITs bulletin).
   - Commodity ETPs often hold futures and may not track spot prices; physical metals carry storage costs and fraud
     risk (CFTC, Commodity ETPs advisory; CFTC, 10 Things to Ask Before Buying Physical Metals).
   - Smart-beta and factor funds follow rules-based indexes and can cost more and behave differently from broad index
     funds (Investor.gov, Smart Beta, Quant Funds and Other Non-Traditional Index Funds).
   - Fees compound and diversification and allocation principles (Investor.gov fees bulletin; Beginners' Guide).
   Source gap: no primary source on hedge funds, private equity, accredited-investor rules or institutional
   investors (pensions, endowments) is in the library. These are taught qualitatively; the "2 and 20" fee structure
   is described as a traditional example, and all fees, returns and allocations are fictional. */
const {pick} = require('./sources');
const {q, x, c, xc, chk} = require('./compact');
const SRC = pick('reitBasics', 'reits', 'nonTradedReits', 'cftcEtp', 'cftcMetals10', 'smartBeta', 'fundFees', 'guide', 'risk');

const lessons = [
{
  title: 'What Counts as an Alternative', level: 'Foundational', minutes: 5,
  objectives: ['Define alternative investments.', 'Name common alternatives.', 'List the common trade-offs of alternatives.'],
  intro: 'Most portfolios are built from shares, bonds and cash. Alternative investments are everything else, from property and commodities to private funds. This unit explains what they are, how large institutions use them, and their costs and risks.',
  sections: [
    {h: 'Beyond shares, bonds and cash', blocks: [
      {p: '**Alternative investments** are assets outside the traditional trio of public shares, bonds and cash. Common examples include real estate, commodities such as gold or oil, hedge funds, private equity, venture capital, private credit, infrastructure, collectibles and crypto assets. Some alternatives are easy to buy through listed funds, such as publicly traded REITs or commodity ETFs. Others are private, sold only to wealthy or institutional investors, and cannot be sold quickly. Alternatives are often promoted as ways to earn higher returns or to diversify because they may not move in step with shares. Sometimes that is true, but alternatives also tend to bring higher fees, less transparency and lower **liquidity**, meaning you may not be able to get your money out when you want it.'},
      {table: {head: ['Alternative', 'Easy to buy?', 'Main trade-off'], rows: [['Listed REITs', 'Yes, on exchanges', 'Sensitive to rates and property'], ['Commodity funds', 'Yes, often ETPs', 'May not track the commodity'], ['Hedge funds', 'Mostly private', 'High fees, little disclosure'], ['Private equity', 'Mostly private', 'Locked up for years']]}}
    ]},
    {h: 'Promises and trade-offs', blocks: [
      {p: 'Three questions help sort useful alternatives from distractions. First, **what is the return source?** Rent, company profits and interest are real sources; “the price will go up because others want it” is weaker. Second, **can you get out?** Listed funds trade daily, while private funds may lock money up for years. Third, **what does it cost?** Alternatives often charge far more than index funds, and high fees must be overcome before an investor benefits. None of this makes alternatives bad, but it means they need more scrutiny than a broad fund. TradeQuest practice uses fictional listed shares only, so this unit focuses on understanding the ideas well enough to judge an offer or a news story you may meet.'},
      chk('A $60,000 portfolio holds $6,000 in alternatives. What share of the portfolio is that?', '10%', ['6%', '1%', '90%'], ['That uses the dollar figure in thousands.', 'That is ten times too small.', 'That is the share that is not alternatives.'], 'Divide alternatives by the total: 6,000 ÷ 60,000 = 10% of the portfolio.')
    ]}
  ],
  terms: [['Alternative investment', 'An asset outside public shares, bonds and cash.'], ['Liquidity', 'How quickly an asset can be sold at a fair price.'], ['Return source', 'Where an investment’s profit actually comes from.']],
  recap: ['Alternatives are assets beyond shares, bonds and cash.', 'Many are illiquid and costly.', 'Ask about return source, exit and cost.'],
  sources: [SRC.guide, SRC.risk],
  quiz: [
    q('F', 'concept', 'Which is usually classed as an alternative investment?', 'A private equity fund', ['A broad US stock index fund held for years', 'A US Treasury bond held to maturity', 'Cash in an insured savings account'], 'Private equity sits outside public shares, bonds and cash.'),
    q('F', 'concept', 'What does low liquidity mean for an investment?', 'It may be hard to sell quickly', ['It always pays a high interest rate', 'Its price never changes over time', 'It is insured against all losses'], 'Illiquid assets can take time to sell or require a lower price.'),
    c('A', 'A $90,000 portfolio holds $13,500 in alternatives. What share is that?', 'pctOf', [13500, 90000], 'pct1', [13.5, 85, 6.7], ok => `Divide alternatives by the total: 13,500 ÷ 90,000 = ${ok} of the portfolio.`),
    c('A', 'You want 5% in alternatives in an $80,000 portfolio. How many dollars is that?', 'share', [80000, 5], 'usd', [400, 16000, 76000], ok => `Take 5% of the total: 80,000 × 0.05 = ${ok} for alternatives.`),
    q('A', 'scenario', 'An offer says a private fund “can’t lose” and pays 15% a year. What fits?', 'Treat it with deep suspicion', ['Invest quickly before the offer closes', 'Trust it because it is a private fund', 'Borrow money to invest more in it'], 'Guaranteed high returns are a classic warning sign.'),
    q('A', 'scenario', 'You may need your money within a year. Which alternative fits worst?', 'A fund that locks money up for years', ['A listed REIT fund you can sell any trading day', 'A broad commodity ETF traded on an exchange', 'None of them, since all are equally liquid'], 'Long lock-ups clash with money needed soon.'),
    q('N', 'reasoning', 'Why can alternatives help diversify a portfolio in theory?', 'They may not move in step with shares', ['They can never fall when shares fall', 'They are guaranteed by the government', 'They always earn more than shares do'], 'Assets that move differently can smooth a mix, though not always.'),
    q('N', 'reasoning', 'Why do high fees matter more for alternatives than for index funds?', 'Returns must beat larger costs first', ['Fees are refunded if returns are low', 'Alternatives are not allowed to charge fees', 'Index funds charge higher fees in general'], 'The bigger the fee, the more return is needed just to break even.')
  ]
},
{
  title: 'Real Estate and REITs', level: 'Foundational', minutes: 5,
  objectives: ['Explain what a REIT is.', 'Describe the 90% payout rule.', 'Compare REITs with owning property directly.'],
  intro: 'Real estate is the most common alternative for everyday investors. Real estate investment trusts, or REITs, let people own a slice of large property portfolios through shares or funds.',
  sections: [
    {h: 'How REITs work', blocks: [
      {p: 'A **real estate investment trust (REIT)** is a company that owns, operates or finances income-producing real estate, such as offices, flats, warehouses, shopping centres or data centres. Many REITs are listed on stock exchanges, so their shares can be bought and sold like any other share, and REIT funds hold many of them. To qualify as a REIT under US tax law, a company must, among other rules, pay out at least **90%** of its taxable income to shareholders as dividends. That is why REITs often have higher dividend yields than other shares. In return, the REIT generally does not pay corporate income tax on the income it distributes, though shareholders usually pay tax on the dividends they receive.'},
      {table: {head: ['Feature', 'Listed REIT', 'Rental property you own'], rows: [['Minimum amount', 'One share or fund unit', 'A deposit and a mortgage'], ['Selling', 'Any trading day', 'Weeks or months'], ['Work required', 'None', 'Tenants, repairs, insurance'], ['Diversification', 'Many properties', 'Usually one property']]}}
    ]},
    {h: 'Risks of real estate', blocks: [
      {p: 'REITs are not bond substitutes. Their share prices can fall sharply in market sell-offs and often react to interest rates, because higher rates raise borrowing costs and make other income investments more attractive. Some property types face long-term pressures, such as less demand for offices or shops. Owning property directly concentrates money in one building and one area, with large costs to buy and sell and the risk of empty periods. For most investors, a broad REIT fund is the simplest way to add property exposure, and many total-market funds already hold some REITs. Practice by calculating the yearly income from a fictional REIT holding, then remembering that the share price can swing far more than that income.'},
      chk('A REIT earns $50 million of taxable income. What is the least it must pay out to qualify?', '$45 million', ['$5 million', '$50 million', '$40 million'], ['That is 10%, the part it can keep.', 'That is all of it, more than the minimum.', 'That uses an 80% payout instead of 90%.'], 'Take 90% of taxable income: 50 × 0.90 = $45 million at minimum as dividends.')
    ]}
  ],
  terms: [['REIT', 'A company that owns or finances income-producing real estate.'], ['90% payout rule', 'REITs must pay at least 90% of taxable income as dividends.'], ['Listed REIT', 'A REIT whose shares trade on a stock exchange.']],
  recap: ['REITs pool many properties.', 'They pay out at least 90% of taxable income.', 'Prices still swing and react to rates.'],
  sources: [SRC.reitBasics, SRC.reits],
  quiz: [
    q('F', 'concept', 'What does a real estate investment trust mainly do?', 'Owns or finances income-producing property', ['Lends money to buy shares on margin', 'Insures homes against fire and flood', 'Sets mortgage rates for the country'], 'REITs own, run or finance real estate that produces income.'),
    q('F', 'concept', 'Why are REIT dividend yields often above those of other shares?', 'They must pay out most taxable income', ['They are guaranteed by the government', 'Property prices never fall in value', 'They pay no expenses of any kind'], 'The 90% payout rule pushes most income out as dividends.'),
    c('A', '$8,000 in a REIT fund yields 4% a year. What is the yearly income?', 'share', [8000, 4], 'usd', [32, 3200, 7680], ok => `Take 4% of the holding: 8,000 × 0.04 = ${ok} a year in income.`),
    c('A', 'A REIT fund falls from $12,000 to $9,600 in a rate scare. What is the percentage fall?', 'pctChange', [12000, 9600], 'pct1', [-25, -2.4, 20], ok => `Divide the change by the start: −2,400 ÷ 12,000 = ${ok}.`),
    q('A', 'scenario', 'Interest rates rise sharply. What often happens to listed REIT prices?', 'They often fall', ['They always rise with interest rates', 'They are frozen until rates settle again', 'They move only with house prices nearby'], 'Higher rates raise borrowing costs and make bonds more competitive.'),
    q('A', 'scenario', 'You want property exposure without being a landlord. What fits?', 'A broad REIT fund', ['A single rental flat bought with a large loan', 'A non-traded REIT you can’t easily sell later', 'A loan to a friend who renovates houses'], 'A broad listed fund spreads money across many properties with no upkeep.'),
    q('N', 'reasoning', 'Why are REITs not a safe substitute for bonds?', 'Their prices can swing like shares', ['They pay no income at all to holders', 'They are only sold to large banks', 'They must be held for ten years'], 'Listed REITs are shares and can fall sharply in sell-offs.'),
    q('N', 'reasoning', 'Why is owning one rental property less diversified than a REIT fund?', 'All the risk is in one building', ['Rental income is never taxed', 'REIT funds hold only one property', 'Property can never lose value'], 'One property’s problems hit the whole investment.')
  ]
},
{
  title: 'Non-Traded REITs and Illiquidity', level: 'Applied', minutes: 5,
  objectives: ['Explain non-traded REITs.', 'Describe the costs of illiquidity.', 'Spot warning signs in high-yield offers.'],
  intro: 'Some real estate products do not trade on any exchange. They can look stable and high-yielding, but their price stability and payouts can hide risks and costs.',
  sections: [
    {h: 'Not on any exchange', blocks: [
      {p: '**Non-traded REITs** are sold directly to investors, often through brokers, but are not listed on a stock exchange. That makes them hard to sell: there may be no market for the shares, and the REIT may limit how many shares it buys back. Regulators warn that non-traded REITs can carry high up-front fees and commissions, which reduce the amount actually invested. Their reported share values may change rarely, which can make them look calmer than listed REITs even when property values are falling. Distributions may be paid partly from borrowed money or from investors’ own capital rather than from income, which can make yields look higher than the underlying property earns.'},
      {table: {head: ['Feature', 'Listed REIT', 'Non-traded REIT'], rows: [['Where it trades', 'Stock exchange', 'Not listed'], ['Selling', 'Any trading day', 'Limited or none'], ['Up-front fees', 'Normal trading costs', 'Can be high'], ['Price updates', 'Continuous', 'Infrequent']]}}
    ]},
    {h: 'The real cost of being locked in', blocks: [
      {p: 'Illiquidity has a price even if it never appears on a statement. If you need money in an emergency, you may be unable to sell, or may have to accept a large discount. A stable reported value can simply mean the value is not being checked often, not that it is safe. In a fictional example, an investor puts $20,000 into a product with 10% in up-front fees, so only $18,000 goes to work; the investment must grow more than 11% just to get back to $20,000. When an offer stresses a high, steady yield, ask how the distributions are funded, what the fees are, and how and when you could get your money back. Practice by working out how much of a fictional investment is lost to fees on day one.'},
      chk('You invest $20,000 and 10% goes to up-front fees. How much is actually invested?', '$18,000', ['$2,000', '$19,800', '$22,000'], ['That is the fee, not what remains.', 'That takes 1% instead of 10%.', 'That adds the fee instead of subtracting.'], 'Subtract 10% for fees: 20,000 × 0.90 = $18,000 actually put to work.')
    ]}
  ],
  terms: [['Non-traded REIT', 'A REIT whose shares are not listed on an exchange.'], ['Redemption limit', 'A cap on how many shares a fund buys back.'], ['Return of capital', 'A payout that hands back the investor’s own money.']],
  recap: ['Non-traded REITs can be hard to sell.', 'Up-front fees cut what is invested.', 'Ask how distributions are funded.'],
  sources: [SRC.nonTradedReits, SRC.reitBasics],
  quiz: [
    q('F', 'concept', 'What makes a non-traded REIT different from a listed REIT?', 'Its shares don’t trade on an exchange', ['It owns no property of any kind', 'It pays no dividends to its owners', 'It is run by the Federal Reserve'], 'Non-traded REITs are sold directly and lack an exchange market.'),
    q('F', 'concept', 'What is a return of capital payout?', 'Your own money handed back', ['Profit from rising rents only', 'Interest paid by the government', 'A bonus for holding ten years'], 'Some distributions return invested money rather than income.'),
    c('A', 'You invest $15,000 and 8% goes to up-front fees. How much is actually invested?', 'share', [15000, 92], 'usd', [1200, 14880, 16200], ok => `Keep 92% after fees: 15,000 × 0.92 = ${ok} put to work.`),
    c('A', 'After a 10% fee, $18,000 must grow back to $20,000. What gain is needed?', 'pctChange', [18000, 20000], 'pct1', [10, 2000, 90], ok => `Divide the shortfall by what is invested: 2,000 ÷ 18,000 = ${ok}.`),
    q('A', 'scenario', 'A product’s value has not changed in three years while listed REITs fell. What fits?', 'It may just be valued rarely', ['It must be the safest property investment', 'It holds only government bonds instead', 'Its value is guaranteed by regulators'], 'Infrequent valuation can hide losses that listed prices show.'),
    q('A', 'scenario', 'A seller stresses a steady 7% yield on a non-traded REIT. What should you ask?', 'How the payouts are funded', ['Which colour the brochure was printed in', 'Whether the yield could be raised to 10%', 'How many other people the seller has called'], 'Payouts may come from borrowing or your own capital, not income.'),
    q('N', 'reasoning', 'Why can a stable reported price be misleading for illiquid assets?', 'Values may be updated only rarely', ['Illiquid assets cannot lose value at all', 'Regulators fix their prices each year', 'Stable prices prove there are no risks'], 'Without daily trading, losses can stay hidden until a revaluation.'),
    q('N', 'reasoning', 'Why does a large up-front fee hurt long-term results?', 'Less money is left to grow', ['Fees raise the property’s value', 'Fees are always refunded later', 'Fees only apply to listed REITs'], 'Every dollar lost at the start also loses its future growth.')
  ]
},
{
  title: 'Commodities and Precious Metals', level: 'Applied', minutes: 5,
  objectives: ['Explain how commodity funds get exposure.', 'Describe roll costs and tracking gaps.', 'Know the risks of buying physical metals.'],
  intro: 'Commodities such as oil, grain and gold are raw materials traded worldwide. Investors reach them through funds or physical metals, and each route has quirks that can surprise beginners.',
  sections: [
    {h: 'Commodity funds and futures', blocks: [
      {p: 'Commodities produce no income: a barrel of oil pays no dividend, and gold pays no interest. Their prices move with supply, demand, weather, politics and the value of the dollar. Many commodity **exchange-traded products (ETPs)** do not hold the physical commodity; instead they hold futures contracts. As contracts near expiry, the fund sells them and buys later ones, called **rolling**. If later contracts cost more, the fund loses a little each time, so its return can differ greatly from the commodity’s spot price. Regulators warn investors to read how a commodity ETP gets its exposure before buying, because a fund called “oil” may fall even in a year when oil prices hold steady.'},
      {table: {head: ['Route', 'What you hold', 'Watch for'], rows: [['Futures-based ETP', 'Futures contracts', 'Roll costs, tracking gaps'], ['Physically backed ETP', 'Stored metal', 'Fund fees'], ['Physical coins or bars', 'The metal itself', 'Dealer mark-ups, storage, fraud']]}}
    ]},
    {h: 'Gold and physical metals', blocks: [
      {p: 'Gold and silver are sometimes held as a hedge against crises or inflation, but their prices can fall for years at a time and they produce no income. Buying physical coins or bars brings extra costs: dealer mark-ups over the metal price, storage and insurance, and a lower price when you sell. The CFTC warns of precious-metals frauds, including dealers who sell at heavy mark-ups, never deliver metal, or pressure buyers with fear-based sales pitches. Before buying, ask about the total price over the metal’s value, where the metal will be stored, and how you would sell it. In a fictional example, a coin worth $2,000 in metal sold for $2,300 carries a 15% mark-up before its price even moves.'},
      chk('A coin with $2,000 of metal sells for $2,300. What is the dealer mark-up as a percentage?', '15%', ['13%', '30%', '115%'], ['That divides by the selling price instead.', 'That doubles the correct mark-up.', 'That compares the full price, not the extra.'], 'Divide the extra by the metal value: 300 ÷ 2,000 = 15% over the metal price.')
    ]}
  ],
  terms: [['Commodity', 'A raw material such as oil, grain or metal.'], ['Rolling', 'Replacing expiring futures with later ones.'], ['Spot price', 'The price for immediate delivery of a commodity.']],
  recap: ['Commodities produce no income.', 'Futures-based funds can drift from spot prices.', 'Physical metals carry mark-ups and fraud risk.'],
  sources: [SRC.cftcEtp, SRC.cftcMetals10],
  quiz: [
    q('F', 'concept', 'What do many commodity ETPs hold instead of the commodity?', 'Futures contracts', ['Shares of farming companies only', 'Cash in an insured bank account', 'Government bonds from oil countries'], 'Many commodity funds get exposure through futures.'),
    q('F', 'concept', 'What income does gold produce while you hold it?', 'None', ['A fixed yearly dividend', 'Monthly interest from the mint', 'Rent from the vault that stores it'], 'Gold’s return comes only from price changes, minus costs.'),
    c('A', 'A coin with $1,600 of metal sells for $1,840. What is the mark-up as a percentage?', 'pctChange', [1600, 1840], 'pct1', [13, 24, 115], ok => `Divide the extra by the metal value: 240 ÷ 1,600 = ${ok}.`),
    c('A', 'Storage and insurance cost $90 a year on $6,000 of gold. What yearly percentage is that?', 'pctOf', [90, 6000], 'pct1', [15, 9, 0.9], ok => `Divide the cost by the value: 90 ÷ 6,000 = ${ok} a year.`),
    q('A', 'scenario', 'Oil prices were flat for a year, but your oil ETP fell. What could explain it?', 'Roll costs in its futures', ['Oil ETPs charge no fees, so it can’t happen', 'The fund must have held only gold instead', 'Flat oil prices always make oil funds fall'], 'Rolling into pricier contracts can drain returns.'),
    q('A', 'scenario', 'A caller urges you to buy gold now “before the dollar collapses.” What fits?', 'Check the firm and the total price first', ['Buy at once since the dollar may collapse', 'Pay by wire before the price goes up', 'Let them store the metal without receipts'], 'Fear-based pressure is a common sign of metals fraud.'),
    q('N', 'reasoning', 'Why can a futures-based commodity fund lag the commodity’s price?', 'Rolling contracts can cost money', ['The fund is required to lose money', 'Commodity prices are set by the fund', 'Funds are banned from holding futures'], 'Buying later contracts at higher prices loses a little each roll.'),
    q('N', 'reasoning', 'Why do physical metals often cost more to own than a metals fund?', 'Mark-ups, storage and resale gaps', ['Metals are taxed every single month', 'Funds are forced to give metal away', 'Physical metal can’t change in price'], 'Dealer spreads and storage add costs a fund spreads across many investors.')
  ]
},
{
  title: 'Hedge Funds and Private Funds', level: 'Applied', minutes: 5,
  objectives: ['Describe hedge funds and who can invest.', 'Calculate a performance fee.', 'Explain lock-ups and limited disclosure.'],
  intro: 'Hedge funds and other private funds attract attention because of famous managers and big headlines. They are mostly limited to wealthy and institutional investors, and their fees and rules differ sharply from ordinary funds.',
  sections: [
    {h: 'What hedge funds are', blocks: [
      {p: 'A **hedge fund** is a privately offered fund that can use a wide range of strategies, such as betting against shares, using borrowed money, trading derivatives or holding hard-to-sell assets. Despite the name, many hedge funds do not hedge much at all. Because they are private, they generally may be sold only to investors who meet income, wealth or professional tests set by regulators, and they publish far less information than public mutual funds. Many restrict when investors can withdraw, through **lock-up periods** and limited redemption dates. Results vary widely: some funds do well, many trail simple index portfolios after fees, and some close after large losses. The label tells you little about the actual risk.'},
      {table: {head: ['Feature', 'Mutual fund or ETF', 'Typical hedge fund'], rows: [['Who can invest', 'Anyone', 'Mostly wealthy or institutional'], ['Disclosure', 'Regular public reports', 'Limited, private'], ['Withdrawals', 'Daily', 'Lock-ups, set dates'], ['Fees', 'Expense ratio', 'Management plus performance fee']]}}
    ]},
    {h: 'The fee structure', blocks: [
      {p: 'A traditional hedge fund fee structure is often summarised as **“2 and 20”**: a yearly management fee of about 2% of assets plus a **performance fee** of 20% of profits. Many funds now charge less, but the structure shows how costs add up. In a fictional year, a $1,000,000 fund account gains 10%, or $100,000, before fees. The management fee takes $20,000, and the performance fee takes 20% of the gain, here simplified to $20,000, leaving the investor about $60,000, a 6% return. A low-cost index fund needs far less gross return to deliver the same result. Some funds use a **high-water mark**, charging performance fees only once past losses are recovered, which is worth checking in any offer.'},
      chk('A fund gains $50,000 and charges a 20% performance fee on the gain. How much is the fee?', '$10,000', ['$1,000', '$20,000', '$40,000'], ['That takes 2% instead of 20%.', 'That takes 40% instead of 20%.', 'That is what the investor keeps, not the fee.'], 'Take 20% of the gain: 50,000 × 0.20 = $10,000 paid as a performance fee.')
    ]}
  ],
  terms: [['Hedge fund', 'A private fund that can use many strategies, often with leverage.'], ['Performance fee', 'A fee taken as a share of a fund’s profits.'], ['Lock-up period', 'A time when investors can’t withdraw money.']],
  recap: ['Hedge funds are private and lightly disclosed.', '“2 and 20” fees take a big bite.', 'Lock-ups limit access to your money.'],
  sources: [SRC.fundFees, SRC.risk],
  quiz: [
    q('F', 'concept', 'Who can usually invest in a hedge fund?', 'Mainly wealthy or institutional investors', ['Anyone with a basic brokerage account', 'Only people under the age of 25', 'Only employees of the stock exchange'], 'Private funds are generally limited to investors meeting set tests.'),
    q('F', 'concept', 'What is a performance fee?', 'A share of the fund’s profits', ['A fixed charge for opening an account', 'A tax paid to the government', 'A refund when the fund loses money'], 'Performance fees take a percentage of gains.'),
    c('A', 'A $500,000 account pays a 2% management fee. How much is that a year?', 'share', [500000, 2], 'usd', [1000, 100000, 2500], ok => `Take 2% of assets: 500,000 × 0.02 = ${ok} a year.`),
    c('A', 'A fund gains $80,000 and charges 20% of profits. How much does the investor keep from the gain?', 'share', [80000, 80], 'usd', [16000, 79840, 96000], ok => `Keep 80% of the gain: 80,000 × 0.80 = ${ok} after the fee.`),
    q('A', 'scenario', 'A hedge fund lost 20% last year and charges performance fees with a high-water mark. What fits?', 'No performance fee until losses are recovered', ['A larger performance fee to make up the loss', 'A refund of all fees from the past ten years', 'The fund must now close by law'], 'A high-water mark stops fees on gains that only recover past losses.'),
    q('A', 'scenario', 'A friend says a fund must be safe because it is a “hedge” fund. What is a fair reply?', 'The name says little about the risk', ['Hedge funds are insured against all losses', 'Hedge funds are banned from borrowing money', 'The name guarantees steady yearly returns'], 'Many hedge funds take large risks with borrowing and derivatives.'),
    q('N', 'reasoning', 'Why do “2 and 20” fees make it hard to beat an index fund?', 'Fees take a large share of gross returns', ['Index funds charge far higher fees', 'Hedge funds can never make any profit', 'Fees are only charged in losing years'], 'A fund must earn much more before fees just to keep pace.'),
    q('N', 'reasoning', 'Why does limited disclosure raise risk for hedge fund investors?', 'Problems may be hard to spot early', ['More disclosure always lowers returns', 'Disclosure only matters for bonds', 'Private funds are checked daily by law'], 'With little public information, investors rely heavily on trust.')
  ]
},
{
  title: 'Private Equity and Venture Capital', level: 'Applied', minutes: 5,
  objectives: ['Describe private equity and venture capital.', 'Explain capital calls and long lock-ups.', 'Explain why reported returns can mislead.'],
  intro: 'Private equity buys whole companies, and venture capital backs young start-ups. Both can produce large gains, but money is tied up for years and results vary enormously between funds.',
  sections: [
    {h: 'How private funds invest', blocks: [
      {p: '**Private equity** funds buy companies or large stakes in them, often using borrowed money, aim to improve them and sell them years later. **Venture capital** funds invest in young, fast-growing start-ups, knowing most will fail or return little, and relying on a few big winners. Investors usually commit an amount up front, and the fund draws it over several years through **capital calls**, then returns money as investments are sold. A typical fund may run for ten years or more, and investors generally cannot withdraw early. Fees often include a yearly management fee and a share of profits. Because the companies are private, values are estimated rather than set by daily trading.'},
      {table: {head: ['Feature', 'Private equity', 'Venture capital'], rows: [['Invests in', 'Established companies', 'Young start-ups'], ['Uses borrowing', 'Often', 'Rarely'], ['Typical outcome', 'Moderate wins and losses', 'Many failures, few big wins'], ['Money locked up', 'Many years', 'Many years']]}}
    ]},
    {h: 'Reading the results', blocks: [
      {p: 'Private fund results are hard to compare with public markets. Values are estimated, often quarterly, so private holdings can look much steadier than similar public shares, which is sometimes called **smoothing**. Funds raised in different years face different markets, and the gap between the best and worst funds is very wide, so “private equity returns” on average say little about any one fund. Investors also need cash ready for capital calls at times they do not choose. In a fictional example, an investor commits $100,000 and receives a call for 25% in the first year, so $25,000 must be available on short notice. Practice by asking how a private fund’s values are set and when money is expected back.'},
      chk('You commit $100,000 to a private fund. The first capital call is 25%. How much must you send?', '$25,000', ['$2,500', '$75,000', '$125,000'], ['That takes 2.5% instead of 25%.', 'That is the amount not yet called.', 'That adds the call to the commitment.'], 'Take 25% of the commitment: 100,000 × 0.25 = $25,000 due for the first call.')
    ]}
  ],
  terms: [['Private equity', 'Funds that buy and improve private companies.'], ['Venture capital', 'Funds that back young start-ups.'], ['Capital call', 'A demand for committed money to be paid in.']],
  recap: ['Private funds lock money up for years.', 'Capital calls need cash on short notice.', 'Estimated values can look smoother than reality.'],
  sources: [SRC.risk, SRC.fundFees],
  quiz: [
    q('F', 'concept', 'What does a venture capital fund invest in?', 'Young, fast-growing start-ups', ['Only government bonds and cash', 'Large listed companies’ shares only', 'Rental homes in one city'], 'Venture capital backs early-stage companies.'),
    q('F', 'concept', 'What is a capital call in a private fund?', 'A demand to pay in committed money', ['A phone call to sell your shares', 'A refund of fees at the end', 'A vote on the fund’s manager'], 'Private funds draw committed money over time through calls.'),
    c('A', 'You commit $60,000. Calls of 30% and 20% have been made. How much have you paid in?', 'share', [60000, 50], 'usd', [18000, 12000, 3000], ok => `Add the calls, 30% + 20% = 50%; 60,000 × 0.50 = ${ok} paid in.`),
    c('A', 'A venture fund backs 20 start-ups; 12 fail. What share failed?', 'pctOf', [12, 20], 'pct1', [40, 12, 167], ok => `Divide failures by the total: 12 ÷ 20 = ${ok} of the start-ups.`),
    q('A', 'scenario', 'A private fund shows much smaller swings than public shares. What should you consider?', 'Values may be estimated and smoothed', ['Private companies can never lose value', 'The fund must be holding only cash', 'Lower swings prove much lower risk'], 'Estimated values can hide the true ups and downs.'),
    q('A', 'scenario', 'You may need your money in three years. Is a ten-year private fund a fit?', 'No, the money would be locked up', ['Yes, since private funds return money early', 'Yes, because capital calls are optional', 'Only if you borrow to meet capital calls'], 'Long lock-ups clash with near-term needs.'),
    q('N', 'reasoning', 'Why does an average private equity return say little about one fund?', 'Results vary widely between funds', ['All private funds earn the same return', 'Averages are banned in fund reports', 'Private funds report no returns at all'], 'The gap between the best and worst funds is very large.'),
    q('N', 'reasoning', 'Why do venture funds rely on a few big winners?', 'Most start-ups fail or return little', ['All start-ups succeed in time', 'Big winners are guaranteed by law', 'Funds may only back five start-ups'], 'A few large successes must cover many losses.')
  ]
},
{
  title: 'Smart Beta and Factor Funds', level: 'Applied', minutes: 5,
  objectives: ['Define smart-beta and factor funds.', 'Name common factors.', 'Weigh costs and tracking against broad index funds.'],
  intro: 'Between plain index funds and active funds sit rules-based strategies that tilt toward certain traits, such as cheap or less volatile shares. They are easy to buy but need careful study.',
  sections: [
    {h: 'Rules-based tilts', blocks: [
      {p: '**Smart-beta** or **factor funds** follow indexes built by rules other than simple market value. They might weight shares equally, pick those that look cheap on measures like price-to-earnings (**value**), favour smaller companies (**size**), shares that have risen recently (**momentum**), steadier shares (**low volatility**) or profitable firms (**quality**). Regulators note that these funds can carry higher costs than broad index funds, may trade more, and can behave quite differently from the overall market, sometimes for years. A factor that did well in past tests may not keep doing so, especially once many investors pile in. Understanding the index rules is essential, because the fund’s name alone rarely explains what it holds.'},
      {table: {head: ['Factor', 'Tilts toward', 'Risk'], rows: [['Value', 'Cheaper shares', 'Long stretches of lagging'], ['Size', 'Smaller companies', 'Bigger swings'], ['Momentum', 'Recent winners', 'Sharp reversals'], ['Low volatility', 'Steadier shares', 'Lags in strong rallies']]}}
    ]},
    {h: 'Costs and tracking', blocks: [
      {p: 'A factor fund that trails the broad market for several years tests an investor’s patience, and many sell at the wrong time. Before buying, compare its expense ratio with a broad index fund, look at how often it trades, and read how its index chooses and weights shares. Ask what you expect the tilt to add and how you would feel if it lagged for five years. In a fictional example, a factor fund charges 0.35% a year versus 0.05% for a broad index fund; on $40,000 that is $140 against $20 a year, a $120 gap that must be earned back every year. Practice by writing down, in one sentence, why you would hold a given factor fund, then checking whether its rules match that reason.'},
      chk('A factor fund charges 0.35% and an index fund 0.05% on $40,000. What is the yearly fee gap?', '$120', ['$140', '$20', '$12'], ['That is the factor fund’s whole fee.', 'That is the index fund’s fee alone.', 'That is ten times too small.'], 'Fees are 40,000 × 0.0035 = $140 and 40,000 × 0.0005 = $20, so the gap is $120 a year.')
    ]}
  ],
  terms: [['Smart-beta fund', 'A fund following a rules-based index not weighted by market value alone.'], ['Factor', 'A trait such as value, size or momentum used to pick shares.'], ['Tracking difference', 'How a fund’s return differs from a benchmark.']],
  recap: ['Factor funds tilt toward chosen traits.', 'They can lag the market for years.', 'Compare costs and read the index rules.'],
  sources: [SRC.smartBeta, SRC.fundFees],
  quiz: [
    q('F', 'concept', 'What does a value factor fund tilt toward?', 'Shares that look cheap', ['Shares that rose the most last month', 'Only the largest companies by size', 'Bonds with the highest interest rates'], 'Value funds favour shares cheap on measures like price-to-earnings.'),
    q('F', 'concept', 'How do smart-beta funds choose their holdings?', 'By set rules beyond market value', ['By a manager’s daily guesses alone', 'By random draw each quarter', 'By the names of the companies'], 'Smart-beta indexes follow published rules such as value or equal weight.'),
    c('A', 'A factor fund charges 0.4% on $25,000. What is the yearly fee?', 'share', [25000, 0.4], 'usd', [10, 1000, 40], ok => `Take 0.4% of the balance: 25,000 × 0.004 = ${ok} a year.`),
    c('A', 'A factor fund returned 6% while the market returned 9%. By how many points did it lag?', 'diff', [9, 6], 'pct1', [15, 6, 1.5], ok => `Subtract the fund’s return from the market’s: 9 − 6 = ${ok}.`),
    q('A', 'scenario', 'Your value fund has lagged the market for four years. What fits?', 'Recheck your reasons, not just recent returns', ['Sell at once because factors never recover', 'Buy a momentum fund that did best last year', 'Assume the fund is broken and complain'], 'Factors can lag for years; decide based on your original reasoning.'),
    q('A', 'scenario', 'A new factor fund shows great results from back-tested data only. What should you weigh?', 'Past tests may not hold up in real use', ['Back-tests guarantee future returns', 'New funds always beat old index funds', 'Back-tested data is audited by law'], 'Strategies chosen on past data often fade once used live.'),
    q('N', 'reasoning', 'Why can a factor stop working after it becomes popular?', 'Crowding can bid away the advantage', ['Regulators ban popular factors', 'Popular funds must lower their fees', 'Factors change their names each year'], 'When many buy the same traits, prices adjust and the edge shrinks.'),
    q('N', 'reasoning', 'Why might a factor fund cost more than a broad index fund?', 'It trades more and uses special indexes', ['It holds no shares and only cash', 'Regulators require higher fees', 'It never needs to trade at all'], 'Rebalancing to rules and licensing indexes can add costs.')
  ]
},
{
  title: 'How Institutions Invest', level: 'Applied', minutes: 5,
  objectives: ['Describe pensions, endowments and sovereign funds.', 'Explain why institutions use alternatives.', 'See what individuals can and cannot copy.'],
  intro: 'Pension funds, university endowments and national wealth funds manage enormous sums for very long periods. Their strategies are often in the news, but their situation is very different from an individual’s.',
  sections: [
    {h: 'Big, long-lived investors', blocks: [
      {p: 'A **pension fund** invests to pay retirement benefits, so it plans around promised future payments, called **liabilities**. A university **endowment** invests gifts to fund the institution indefinitely, spending a small share each year. A **sovereign wealth fund** invests a country’s savings, often from natural resources. These investors share features individuals lack: very long or even endless time horizons, large teams, bargaining power on fees, and access to private funds. Many write a formal **investment policy** setting target allocations, risk limits and rebalancing rules, and some hold sizeable slices in private equity, real estate, infrastructure and hedge funds. Their results vary widely, and many have found that simple, low-cost portfolios were hard to beat.'},
      {table: {head: ['Institution', 'Goal', 'Time horizon'], rows: [['Pension fund', 'Pay promised retirement benefits', 'Decades'], ['Endowment', 'Fund an institution forever', 'Endless'], ['Sovereign wealth fund', 'Grow national savings', 'Generations']]}}
    ]},
    {h: 'What individuals can borrow', blocks: [
      {p: 'Individuals cannot easily copy an endowment’s private fund deals, its access to top managers or its fee discounts. Trying to do so through expensive retail versions often brings the costs without the benefits. But individuals can borrow the habits: write a policy with target allocations; match investments to when money will be needed, as pensions match liabilities; rebalance by rule; spend at a sustainable rate; and keep costs low. In a fictional example, an endowment spends 4% of a $500 million fund each year, or $20 million, aiming to grow the rest faster than inflation. Practice by writing a one-page personal investment policy with targets, ranges, a review date and a rule for when you will not trade.'},
      chk('An endowment spends 4% a year from a $500 million fund. How much does it spend?', '$20 million', ['$2 million', '$200 million', '$4 million'], ['That takes 0.4% instead of 4%.', 'That takes 40% instead of 4%.', 'That uses the rate as the dollar amount.'], 'Take 4% of the fund: 500 × 0.04 = $20 million spent in the year.')
    ]}
  ],
  terms: [['Pension fund', 'A fund that invests to pay retirement benefits.'], ['Endowment', 'An invested gift that funds an institution indefinitely.'], ['Investment policy', 'A written set of targets, limits and rules.']],
  recap: ['Institutions have long horizons and scale.', 'Their private-fund access is hard to copy.', 'Borrow their habits, not their holdings.'],
  sources: [SRC.guide, SRC.fundFees],
  quiz: [
    q('F', 'concept', 'What are a pension fund’s liabilities?', 'Benefits it has promised to pay', ['Shares it bought last quarter', 'Fees it charges its members', 'Bonds it plans to sell soon'], 'Liabilities are the future payments a pension must meet.'),
    q('F', 'concept', 'What is a written investment policy?', 'A set of targets, limits and rules', ['A list of tips from news reports', 'An insurance contract for losses', 'A tax form filed every year'], 'A policy sets out how money will be invested and managed.'),
    c('A', 'An endowment spends 5% of a $300 million fund. How much does it spend?', 'share', [300, 5], 'num1', [1.5, 60, 150], ok => `Take 5% of the fund: 300 × 0.05 = ${ok} million for the year.`),
    c('A', 'A pension holds $2 billion in private equity of a $10 billion fund. What share is that?', 'pctOf', [2, 10], 'pct1', [2, 50, 10], ok => `Divide the private equity slice by the total: 2 ÷ 10 = ${ok}.`),
    q('A', 'scenario', 'A retail fund promises “endowment-style investing” with high fees. What should you weigh?', 'You may get the costs, not the access', ['It must match a top endowment’s results', 'High fees prove the access is genuine', 'Endowment returns are guaranteed by law'], 'Retail versions rarely offer the same deals or fee discounts.'),
    q('A', 'scenario', 'You want to copy an institution’s good habits. What fits?', 'Write a policy and rebalance by rule', ['Buy the same private funds at any cost', 'Trade often to match their news coverage', 'Skip planning since institutions plan for you'], 'Policies, rules and low costs are habits anyone can use.'),
    q('N', 'reasoning', 'Why can institutions hold illiquid assets more easily than individuals?', 'Their horizons are very long', ['They never need to pay out any money', 'Regulators guarantee their returns', 'Illiquid assets are cheaper for them'], 'Long or endless horizons let them wait out lock-ups.'),
    q('N', 'reasoning', 'Why do pensions match investments to future payments?', 'So money is ready when benefits are due', ['Matching removes all investment risk', 'Regulators set their returns each year', 'Payments are made only in shares'], 'Aligning assets with liabilities reduces the risk of a shortfall.')
  ]
},
{
  title: 'Fees, Liquidity and Hype', level: 'Applied', minutes: 5,
  objectives: ['Compare total costs of alternatives.', 'Weigh liquidity against promised returns.', 'Recognise marketing hype.'],
  intro: 'Alternatives are often sold with exciting stories and impressive charts. This lesson focuses on the numbers that matter most: what it costs, when you can get out and how much is promise rather than evidence.',
  sections: [
    {h: 'Counting every cost', blocks: [
      {p: 'Alternative investments can carry layers of fees: up-front sales charges, yearly management fees, performance fees, fund-of-funds fees where one fund invests in others, trading costs, and sometimes exit charges. Adding them up often reveals a total far higher than a simple index fund. In a fictional comparison, an index portfolio costs 0.1% a year, while an alternative product costs 2% in management fees plus a share of profits. Over 20 years at the same gross return, the higher-cost product would leave noticeably less money. Regulators stress that even small fee differences compound over time. Always ask for the total yearly cost in dollars on your intended investment, not just the headline percentage.'},
      {table: {head: ['Fee layer', 'Example (fictional)'], rows: [['Up-front charge', '5% of the amount invested'], ['Management fee', '1.5–2% a year'], ['Performance fee', '10–20% of profits'], ['Exit charge', 'Up to 5% if sold early']]}}
    ]},
    {h: 'Liquidity and the story', blocks: [
      {p: 'Illiquid investments should offer extra return for tying up money, but there is no guarantee they will. Before investing, ask when and how you can get out, what happens if many investors want out at once, and whether you could cope if the money were locked up for twice as long as expected. Marketing hype often relies on a compelling story, rare success cases, celebrity backers, limited-time access or claims that “institutions are doing it.” None of these tells you whether the product suits you. In a fictional example, $10,000 with a 5% up-front charge and a 2% yearly fee starts at $9,500 and loses about $190 in the first year’s fee alone. Practice by totalling every fee on a fictional offer.'},
      chk('$10,000 has a 5% up-front charge, then a 2% yearly fee. What is the first year’s fee?', '$190', ['$200', '$500', '$700'], ['That ignores the up-front charge first.', 'That is the up-front charge, not the yearly fee.', 'That adds both fees together instead.'], 'After the charge $9,500 is invested; 2% of 9,500 = $190 for the first year.')
    ]}
  ],
  terms: [['Fund of funds', 'A fund that invests in other funds, adding a fee layer.'], ['Exit charge', 'A fee for selling or withdrawing early.'], ['Total cost', 'All fees added together, in dollars.']],
  recap: ['Add up every fee layer.', 'Ask exactly how and when you can get out.', 'Stories and celebrities are not evidence.'],
  sources: [SRC.fundFees, SRC.nonTradedReits],
  quiz: [
    q('F', 'concept', 'What is a fund of funds?', 'A fund that invests in other funds', ['A fund owned by the government', 'A bank account for fund managers', 'A fund that holds only gold'], 'Investing through other funds adds another layer of fees.'),
    q('F', 'concept', 'What should you ask for when comparing alternative products?', 'Total yearly cost in dollars', ['Only the most recent year’s return', 'The number of celebrity investors', 'How exciting the brochure looks'], 'A dollar figure for all fees makes products comparable.'),
    c('A', '$20,000 has a 4% up-front charge. How much is actually invested?', 'share', [20000, 96], 'usd', [800, 19920, 20800], ok => `Keep 96% after the charge: 20,000 × 0.96 = ${ok} invested.`),
    c('A', 'Fees total 2.5% a year on $30,000. How much is that in dollars?', 'share', [30000, 2.5], 'usd', [75, 7500, 2500], ok => `Take 2.5% of the balance: 30,000 × 0.025 = ${ok} a year.`),
    q('A', 'scenario', 'An ad says a fund is “what the big institutions are buying.” What fits?', 'That alone says nothing about fit for you', ['Buy it because institutions are always right', 'It must have lower fees than index funds', 'Institutions guarantee retail investors’ returns'], 'Institutional interest does not mean a product suits your goals.'),
    q('A', 'scenario', 'A product says withdrawals “may be limited if many investors redeem.” What fits?', 'Plan as if you might be stuck', ['Ignore it since limits never happen', 'Invest more to get priority access', 'Assume the limit applies only to others'], 'Redemption limits often bite exactly when many want out.'),
    q('N', 'reasoning', 'Why should illiquid investments offer extra return?', 'To pay for tying up your money', ['Illiquid assets are guaranteed by law', 'Liquidity makes assets more risky', 'They are taxed less in every case'], 'Investors need a reward for giving up access to their money.'),
    q('N', 'reasoning', 'Why are rare success stories weak evidence for a product?', 'Failures are rarely advertised', ['Success stories are always audited', 'Every investor gets the same result', 'Failures are banned from happening'], 'Showing only winners hides how often the approach fails.')
  ]
},
{
  title: 'Do Alternatives Belong in Your Plan', level: 'Applied', minutes: 6,
  objectives: ['Apply a checklist to alternative investments.', 'Size an alternatives slice.', 'Choose simple, liquid options first.'],
  intro: 'This lesson brings the unit together into a practical checklist. For many investors, the honest answer is that alternatives are optional, and a small, simple slice is plenty if used at all.',
  sections: [
    {h: 'A five-question checklist', blocks: [
      {p: 'Before adding any alternative, answer five questions. **What is the return source**, and is it real income or profit? **How liquid is it**, and could you cope if you could not sell for years? **What is the total cost** in dollars each year? **How does it fit your plan**, and what job does it do that your existing funds do not? **Who is selling it**, and are they paid more to sell it than other products? If you cannot answer all five clearly, the safest choice is to skip it. Many well-diversified portfolios already hold some real estate through total-market funds, and broad share and bond funds remain the core for most investors through every stage of life.'},
      {table: {head: ['Question', 'Good sign', 'Warning sign'], rows: [['Return source', 'Rent, profits, interest', '“Prices only go up”'], ['Liquidity', 'Sell any trading day', 'Multi-year lock-up'], ['Total cost', 'Low and clear', 'Layered and vague'], ['Plan fit', 'Clear role, small slice', 'Chasing a story'], ['Seller', 'Transparent pay', 'High commissions']]}}
    ]},
    {h: 'Keeping it small and simple', blocks: [
      {p: 'If you do add alternatives, keep the slice small enough that even a total loss would not derail your plan, and prefer listed, low-cost funds such as broad REIT funds over private or non-traded products. Set a target and a range, as with any other asset, and rebalance by rule. Review the holding yearly using the same checklist, and remove it if its role is no longer clear. In a fictional plan, 5% of an $80,000 portfolio, or $4,000, goes into a broad REIT fund; if it fell by half, the whole portfolio would drop 2.5%. Practice by applying the checklist to two fictional offers, one listed fund and one private product, and comparing your answers.'},
      chk('A 5% slice of an $80,000 portfolio falls by half. How much does the whole portfolio fall?', '2.5%', ['5%', '50%', '10%'], ['That is the slice size, not the fall.', 'That is the slice’s own fall, not the total.', 'That doubles the slice instead.'], 'The slice is $4,000; losing half is $2,000, and 2,000 ÷ 80,000 = 2.5% of the portfolio.')
    ]}
  ],
  terms: [['Core holdings', 'The broad funds that form most of a portfolio.'], ['Satellite holding', 'A small extra position around the core.'], ['Plan fit', 'Whether an investment has a clear role in your plan.']],
  recap: ['Use the five-question checklist.', 'Keep alternatives small and listed.', 'Skip anything you can’t explain.'],
  sources: [SRC.guide, SRC.reitBasics],
  quiz: [
    q('F', 'concept', 'What should form the core of most investors’ portfolios?', 'Broad share and bond funds', ['Private funds with long lock-ups', 'Physical gold stored at home', 'A single hedge fund manager'], 'Broad, low-cost funds do the heavy lifting for most plans.'),
    q('F', 'concept', 'What is a satellite holding?', 'A small extra position around the core', ['The largest holding in a portfolio', 'A fund that tracks space companies', 'A loan secured on your home'], 'Satellites are small additions to a core of broad funds.'),
    c('A', 'A plan puts 4% of $75,000 into a REIT fund. How many dollars is that?', 'share', [75000, 4], 'usd', [300, 30000, 7500], ok => `Take 4% of the total: 75,000 × 0.04 = ${ok} in the REIT fund.`),
    c('A', 'A 10% slice falls 30%. How much does the whole portfolio fall?', 'product', [10, 0.3], 'pct1', [30, 10, 0.3], ok => `Multiply the slice by its fall: 10% × 0.30 = ${ok} of the portfolio.`),
    q('A', 'scenario', 'You can’t explain how a product makes money. What does the checklist suggest?', 'Skip it', ['Buy a small amount to find out how', 'Trust the seller’s explanation later', 'Borrow to buy more of it at once'], 'If the return source is unclear, the safest choice is to pass.'),
    q('A', 'scenario', 'You want property exposure. Which choice fits the checklist best?', 'A low-cost listed REIT fund', ['A non-traded REIT with a 9% fee', 'A private property fund with a lock-up', 'A single flat bought with a large loan'], 'Listed, low-cost funds score well on liquidity, cost and clarity.'),
    q('N', 'reasoning', 'Why keep an alternatives slice small?', 'So even a big loss won’t derail the plan', ['Small slices always earn more', 'Regulators limit them to 1%', 'Alternatives never lose much'], 'Sizing limits the damage if the holding disappoints.'),
    q('N', 'reasoning', 'Why ask whether a seller is paid more for one product?', 'Pay can bias the recommendation', ['Sellers are never paid commissions', 'Higher pay means a better product', 'Pay only matters for index funds'], 'Conflicts of interest can steer advice toward costly products.')
  ]
}
];

const exam = [
  x(1, 'F', 'concept', 'Which is a common trade-off of alternative investments?', 'Higher fees and lower liquidity', ['Guaranteed returns with no risk', 'Lower fees than any index fund', 'Daily government price support'], 'Alternatives often cost more and are harder to sell.'),
  x(1, 'N', 'reasoning', 'Why ask about an alternative’s return source?', 'Real income is sturdier than hope', ['Return sources are set by law', 'All sources give the same return', 'It decides the fund’s colour scheme'], 'Rent, profits and interest are more reliable than rising-price stories.'),
  xc(2, 'A', 'A REIT earns $80 million of taxable income. What is the least it must pay out to qualify?', 'share', [80, 90], 'num1', [8, 80, 64], ok => `Take 90% of taxable income: 80 × 0.90 = ${ok} million at minimum.`),
  x(2, 'F', 'concept', 'How are listed REIT shares bought and sold?', 'On a stock exchange', ['Only through the property’s landlord', 'Directly from the Federal Reserve', 'Only once a year at a set auction'], 'Listed REITs trade like other shares on exchanges.'),
  x(3, 'F', 'concept', 'What is a key risk of non-traded REITs?', 'They can be hard to sell', ['They must be sold within a month', 'They pay no fees of any kind', 'Their prices update every second'], 'With no exchange, investors may be unable to sell when they wish.'),
  xc(3, 'A', 'You invest $25,000 and 7% goes to up-front fees. How much is invested?', 'share', [25000, 93], 'usd', [1750, 24825, 26750], ok => `Keep 93% after fees: 25,000 × 0.93 = ${ok} invested.`),
  xc(4, 'A', 'A coin with $3,000 of metal sells for $3,360. What is the mark-up as a percentage?', 'pctChange', [3000, 3360], 'pct1', [10.7, 36, 112], ok => `Divide the extra by the metal value: 360 ÷ 3,000 = ${ok}.`),
  x(4, 'N', 'reasoning', 'Why can an oil ETP fall even when oil prices are flat?', 'Its futures rolls can cost money', ['Oil ETPs only hold gold reserves', 'Flat prices always trigger fund fees', 'Regulators lower ETP prices yearly'], 'Replacing expiring futures with pricier ones drains returns.'),
  x(5, 'F', 'concept', 'What does “2 and 20” describe in hedge funds?', 'A management fee plus a profit share', ['Two managers and twenty employees', 'Two trades a day and twenty a month', 'A 2% return and a 20% loss limit'], 'It means about 2% of assets plus 20% of profits.'),
  xc(5, 'A', 'A $400,000 account pays a 1.5% management fee. How much is that a year?', 'share', [400000, 1.5], 'usd', [600, 60000, 4000], ok => `Take 1.5% of assets: 400,000 × 0.015 = ${ok} a year.`),
  x(6, 'A', 'scenario', 'A private fund asks for 20% of your commitment on short notice. What is this?', 'A capital call', ['A redemption request', 'A dividend payment', 'A margin refund'], 'Private funds draw committed money through capital calls.'),
  xc(6, 'A', 'You commit $50,000 to a private fund and 40% has been called. How much is left to call?', 'share', [50000, 60], 'usd', [20000, 50000, 2000], ok => `60% remains: 50,000 × 0.60 = ${ok} still to be called.`),
  xc(7, 'A', 'A factor fund charges 0.3% and an index fund 0.05% on $60,000. What is the yearly fee gap?', 'diff', [180, 30], 'usd', [180, 30, 210], ok => `Fees are $180 and $30, so the gap is 180 − 30 = ${ok} a year.`),
  x(7, 'N', 'reasoning', 'Why can a factor fund test an investor’s patience?', 'It can lag the market for years', ['Factor funds never change in value', 'They must be sold after one year', 'They always beat the market yearly'], 'Long stretches of lagging tempt investors to sell at bad times.'),
  x(8, 'F', 'concept', 'What does a university endowment usually aim to do?', 'Fund the institution indefinitely', ['Pay out everything within a year', 'Trade shares for quick daily profit', 'Lend money to students at no cost'], 'Endowments spend a small share and aim to last forever.'),
  xc(8, 'A', 'An endowment spends 4.5% of a $200 million fund. How much does it spend?', 'share', [200, 4.5], 'num1', [45, 0.9, 90], ok => `Take 4.5% of the fund: 200 × 0.045 = ${ok} million.`),
  x(9, 'F', 'concept', 'What is an exit charge?', 'A fee for selling or leaving early', ['A refund paid when you sell', 'A tax on the fund manager', 'A bonus for staying ten years'], 'Some products charge to withdraw before a set date.'),
  xc(9, 'A', '$12,000 has a 5% up-front charge, then a 1.5% yearly fee. What is the first year’s fee?', 'share', [11400, 1.5], 'usd', [180, 600, 780], ok => `After the charge $11,400 is invested; 1.5% of that = ${ok}.`),
  xc(10, 'A', 'A 6% slice of a portfolio falls 50%. How much does the whole portfolio fall?', 'product', [6, 0.5], 'pct1', [6, 50, 12], ok => `Multiply the slice by its fall: 6% × 0.50 = ${ok} of the portfolio.`),
  x(10, 'N', 'reasoning', 'Why prefer listed, low-cost funds for an alternatives slice?', 'They are easier to sell and cheaper', ['They are guaranteed never to fall', 'They hold only private companies', 'They pay the highest commissions'], 'Liquidity and low costs reduce two of the biggest alternative risks.')
];

module.exports = {unit: 76, tier: 'compact', status: 'complete', title: 'Alternative Investments and Institutional Strategies', lessons, exam, sources: SRC};
