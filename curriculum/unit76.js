/* Unit 76: Options and Derivatives: Concepts and Risks (compact tier, plain-language standard). Advanced block (76–80).
   Facts checked 2026-12-11 against sources already verified for earlier units:
   - Futures are standardised exchange-traded contracts to buy or sell at a set price on a future date, traded on
     margin with daily settlement, and can produce losses larger than the margin posted (CFTC, Basics of Futures
     Trading).
   - Risk and return, and that higher potential return comes with higher risk (Investor.gov, Risk and return).
   Source gap: no primary source on listed equity options is in the library. Calls, puts, strike, premium,
   expiration, intrinsic value, time decay, covered calls, protective puts, the 100-share contract size and broker
   options approval are taught as standard definitions; all prices and premiums are fictional, no strategy is
   recommended, and TradeQuest practice does not offer options or futures (market orders, long only). */
const {pick} = require('./sources');
const {q, x, c, xc, chk} = require('./compact');
const SRC = pick('cftcFutures', 'risk', 'stocks', 'orders', 'cryptoScams');

const lessons = [
{
  title: 'What Is a Derivative', level: 'Foundational', minutes: 5,
  objectives: ['Define a derivative.', 'Name the main kinds of derivatives.', 'Explain why derivatives are used.'],
  intro: 'A derivative is a contract whose value comes from something else, such as a share, an index or a commodity. This unit explains options and futures in plain terms, with a strong focus on their risks.',
  sections: [
    {h: 'Value borrowed from something else', blocks: [
      {p: 'A **derivative** is a financial contract whose value depends on, or is derived from, another asset called the **underlying**. The underlying might be a company’s shares, a stock index, a bond, a currency or a commodity such as wheat or oil. The two kinds most investors hear about are **options**, which give the right but not the duty to buy or sell at a set price, and **futures**, which commit both sides to trade at a set price on a future date. Derivatives are used by businesses and investors to **hedge**, or reduce, risks they already face, and by speculators to bet on price moves with less money up front. That last feature, leverage, is what makes derivatives powerful and dangerous.'},
      {table: {head: ['Derivative', 'What it gives', 'Who often uses it'], rows: [['Option', 'A right to buy or sell at a set price', 'Hedgers and speculators'], ['Future', 'An obligation to trade at a set price', 'Farmers, firms, traders'], ['Underlying', 'The asset the value comes from', '—']]}}
    ]},
    {h: 'Hedgers and speculators', blocks: [
      {p: 'A **hedger** uses derivatives to reduce a risk they already have. A fictional wheat farmer might agree today on a price for a harvest months away, protecting against a fall in prices. A **speculator** takes on risk in the hope of profit, without owning the underlying business or crop. Both are part of normal markets, and speculators often take the other side of hedgers’ trades. For individual investors, the key lesson is that derivatives can magnify both gains and losses, involve deadlines and can lose all of their value. TradeQuest practice does not offer options or futures; this unit teaches the concepts so you can understand news, fund documents and offers you may see, and recognise when something is too risky.'},
      chk('A contract moves $3 for each $1 its underlying moves. The underlying rises $4. How much does it move?', '$12', ['$4', '$7', '$1.33'], ['That ignores the three-to-one link.', 'That adds 3 and 4 instead of multiplying.', 'That divides 4 by 3 instead.'], 'Multiply the move by the link: $4 × 3 = $12, showing how derivatives can magnify moves.')
    ]}
  ],
  terms: [['Derivative', 'A contract whose value comes from another asset.'], ['Underlying', 'The asset a derivative’s value is based on.'], ['Hedge', 'A position taken to reduce an existing risk.']],
  recap: ['Derivatives take their value from an underlying asset.', 'Options give rights; futures create obligations.', 'Leverage magnifies gains and losses.'],
  sources: [SRC.cftcFutures, SRC.risk],
  quiz: [
    q('F', 'concept', 'What makes a contract a derivative?', 'Its value comes from another asset', ['It is always issued by the government', 'It can only be bought with cash savings', 'Its price never changes until it ends'], 'A derivative’s value is derived from an underlying asset.'),
    q('F', 'concept', 'What is the underlying in an option on a company’s shares?', 'The company’s shares', ['The broker who sells the option to you', 'The exchange building where it trades', 'The tax paid when the option is sold'], 'The underlying is the asset whose price drives the option’s value.'),
    c('A', 'A contract moves $2 for every $1 its underlying moves. The underlying falls $5. How much does it move?', 'product', [2, 5], 'usd', [5, 7, 3], ok => `Multiply the move by the link: $5 × 2 = ${ok}, a larger fall.`),
    c('A', 'A hedger pays $300 to protect $12,000 of crops. What share of the crop value is that?', 'pctOf', [300, 12000], 'pct1', [25, 40, 0.25], ok => `Divide the cost by the value protected: 300 ÷ 12,000 = ${ok}.`),
    q('A', 'scenario', 'A farmer agrees today on a price for wheat to be delivered in six months. What is this?', 'Hedging a price risk', ['Speculating with borrowed money on shares', 'Buying shares in a wheat company', 'Opening a savings account for the farm'], 'Locking in a price reduces the farmer’s risk from falling prices.'),
    q('A', 'scenario', 'A trader with no crops bets on wheat prices using futures. What role is this?', 'Speculator', ['Hedger protecting a harvest they already own', 'Regulator overseeing the futures exchange', 'Farmer selling wheat at the local market'], 'Speculators take on price risk hoping to profit from moves.'),
    q('N', 'reasoning', 'Why can derivatives lose value faster than the underlying asset?', 'Leverage magnifies price moves', ['Derivatives are taxed every single day', 'Underlying assets never change in price', 'Exchanges cut derivative prices by rule'], 'A small move in the underlying can mean a large move in the contract.'),
    q('N', 'reasoning', 'Why do speculators help hedgers in derivative markets?', 'They take the other side of hedges', ['They guarantee hedgers will always profit', 'They set prices on behalf of governments', 'They remove all risk from the market'], 'Someone must accept the risk a hedger wants to pass on.')
  ]
},
{
  title: 'Calls and Puts', level: 'Foundational', minutes: 5,
  objectives: ['Define a call option and a put option.', 'Explain buyer rights and seller duties.', 'Know the standard contract size.'],
  intro: 'Options come in two basic types: calls and puts. Understanding who has the right and who has the duty in each is the foundation for everything else about options.',
  sections: [
    {h: 'The two basic options', blocks: [
      {p: 'A **call option** gives its buyer the right, but not the obligation, to **buy** the underlying at a set price, called the **strike price**, until or on a set date, called **expiration**. A **put option** gives its buyer the right to **sell** the underlying at the strike price. The buyer pays a price for this right, called the **premium**. In the US, a standard listed stock option contract usually covers **100 shares**, so a premium quoted as $2 per share costs $200 per contract. Call buyers generally gain if the share price rises well above the strike; put buyers generally gain if it falls well below. If the move does not happen in time, the option can expire worthless and the premium is lost.'},
      {table: {head: ['Option', 'Buyer’s right', 'Buyer hopes for'], rows: [['Call', 'Buy at the strike price', 'A rise above the strike'], ['Put', 'Sell at the strike price', 'A fall below the strike'], ['Either', 'Pays the premium up front', 'A move big enough, in time']]}}
    ]},
    {h: 'Buyers and sellers', blocks: [
      {p: 'Every option has a buyer and a **seller**, also called the **writer**. The buyer has a right; the seller takes on an obligation in exchange for receiving the premium. If a call buyer chooses to use the right, called **exercising**, the call seller must sell shares at the strike price. If a put buyer exercises, the put seller must buy shares at the strike. The buyer’s largest possible loss is the premium paid. The seller’s potential loss can be much larger, as later lessons show. Options with the same underlying can have many different strikes and expiration dates, each with its own premium, which is why option price lists, called option chains, can look complicated at first glance.'},
      chk('A call premium is $1.50 per share and one contract covers 100 shares. What does one contract cost?', '$150', ['$1.50', '$15', '$1,500'], ['That is the per-share price, not the contract.', 'That multiplies by 10, not by 100.', 'That multiplies by 1,000, not by 100.'], 'Multiply the per-share premium by 100 shares: 1.50 × 100 = $150 per contract.')
    ]}
  ],
  terms: [['Call option', 'The right to buy the underlying at the strike price.'], ['Put option', 'The right to sell the underlying at the strike price.'], ['Premium', 'The price paid for an option.']],
  recap: ['Calls are rights to buy; puts are rights to sell.', 'Buyers pay a premium; sellers take on duties.', 'A standard contract usually covers 100 shares.'],
  sources: [SRC.stocks, SRC.risk],
  quiz: [
    q('F', 'concept', 'What does a call option give its buyer?', 'The right to buy at the strike', ['The duty to buy shares every month', 'The right to sell at the strike price', 'Ownership of the company’s shares today'], 'A call is a right, not a duty, to buy at the strike price.'),
    q('F', 'concept', 'What does a put option give its buyer?', 'The right to sell at the strike', ['The right to buy at the strike price', 'A guaranteed profit if prices fall at all', 'A share of the company’s yearly profits'], 'A put is a right, not a duty, to sell at the strike price.'),
    c('A', 'A put premium is $3.20 per share on a 100-share contract. What does one contract cost?', 'product', [3.2, 100], 'usd', [32, 3200, 3], ok => `Multiply the per-share premium by 100: 3.20 × 100 = ${ok} per contract.`),
    c('A', 'You buy 3 call contracts at $0.80 per share, 100 shares each. What is the total premium?', 'product', [3, 0.8, 100], 'usd', [80, 2400, 24], ok => `Multiply contracts, premium and shares: 3 × 0.80 × 100 = ${ok}.`),
    q('A', 'scenario', 'You expect a share to rise a lot within a month. Which option type matches that view?', 'A call', ['A put, since puts gain when shares rise', 'Neither, since options can’t gain from rises', 'Both, since they always move together'], 'Call buyers benefit when the share rises well above the strike.'),
    q('A', 'scenario', 'A call buyer exercises the option. What must the call seller do?', 'Sell shares at the strike price', ['Buy shares back at the market price', 'Refund the premium to the call buyer', 'Nothing, since sellers have no duties'], 'The call writer is obliged to deliver shares at the strike.'),
    q('N', 'reasoning', 'Why is an option buyer’s largest possible loss the premium paid?', 'They can let the option expire unused', ['Option buyers are insured against losses', 'Premiums are refunded if prices move', 'Exchanges cover all buyer losses by law'], 'A buyer is never forced to exercise, so the most lost is the premium.'),
    q('N', 'reasoning', 'Why does the seller of an option receive a premium?', 'They take on an obligation and risk', ['Sellers own the stock exchange itself', 'The premium is a tax on option buyers', 'Sellers must also pay the buyer a fee'], 'The premium compensates the writer for the duty they accept.')
  ]
},
{
  title: 'Strike, Premium and Expiration', level: 'Applied', minutes: 5,
  objectives: ['Explain in-, at- and out-of-the-money.', 'Split a premium into intrinsic and time value.', 'Explain the role of expiration.'],
  intro: 'An option’s premium depends on where the share price sits compared with the strike, how long is left before expiration and how much the share tends to swing. This lesson breaks the premium into its parts.',
  sections: [
    {h: 'In, at and out of the money', blocks: [
      {p: 'A call is **in the money** when the share price is above the strike, **at the money** when they are about equal, and **out of the money** when the share price is below the strike. For puts it is the reverse: a put is in the money when the share price is below the strike. The amount an option is in the money is its **intrinsic value**. For a fictional call with a $50 strike when the shares trade at $56, intrinsic value is $6 per share. An out-of-the-money option has no intrinsic value at all; its whole premium reflects the chance that the share moves enough before expiration. Many out-of-the-money options expire worthless, which is easy to forget when the premium looks cheap.'},
      {table: {head: ['Fictional call, $50 strike', 'Share price', 'Intrinsic value'], rows: [['In the money', '$56', '$6'], ['At the money', '$50', '$0'], ['Out of the money', '$45', '$0']]}}
    ]},
    {h: 'Time value and expiration', blocks: [
      {p: 'Any part of the premium above intrinsic value is **time value**: what buyers pay for the chance of a bigger move before expiration. If that $50 call costs $8 with shares at $56, its time value is $8 − $6 = $2. Time value is larger when more time remains and when the share is expected to swing more, a quality called **volatility**. As expiration approaches, time value shrinks, a process called **time decay**, and at expiration it is zero. Options in the US can be **American-style**, exercisable any time up to expiration, or **European-style**, exercisable only at expiration. Practice by splitting fictional premiums into intrinsic and time value, which shows how much of the price is simply hope.'},
      chk('A $40-strike call costs $5 while the shares trade at $43. What is its time value per share?', '$2', ['$3', '$5', '$8'], ['That is the intrinsic value, not time value.', 'That is the whole premium, not one part.', 'That adds intrinsic value to the premium.'], 'Intrinsic value is 43 − 40 = $3, so time value is the premium minus that: 5 − 3 = $2.')
    ]}
  ],
  terms: [['Strike price', 'The set price at which an option can be exercised.'], ['Intrinsic value', 'How far an option is in the money.'], ['Time value', 'The part of a premium above intrinsic value.']],
  recap: ['Moneyness compares share price with strike.', 'Premium = intrinsic value + time value.', 'Time value shrinks toward expiration.'],
  sources: [SRC.risk, SRC.stocks],
  quiz: [
    q('F', 'concept', 'When is a call option in the money?', 'When the share price is above the strike', ['When the share price is below the strike', 'When the premium has been fully paid', 'When the option has already expired'], 'A call has intrinsic value when the share trades above the strike.'),
    q('F', 'concept', 'What is the time value of an option?', 'The premium above intrinsic value', ['The number of days until expiration', 'The interest paid on the premium', 'The value of the shares at the strike price'], 'Time value is what buyers pay for the chance of a bigger move.'),
    c('A', 'A $60-strike call; shares trade at $67. What is the intrinsic value per share?', 'diff', [67, 60], 'usd', [67, 127, 60], ok => `Subtract the strike from the share price: 67 − 60 = ${ok} per share.`),
    c('A', 'A $30-strike put; shares trade at $26. What is the intrinsic value per share?', 'diff', [30, 26], 'usd', [26, 56, 30], ok => `For a put, subtract the share price from the strike: 30 − 26 = ${ok}.`),
    q('A', 'scenario', 'A cheap call is far out of the money with one week left. What should you expect?', 'It may well expire worthless', ['It is almost certain to become very valuable', 'Its time value will grow as expiration nears', 'Cheap options cannot lose their premium'], 'Out-of-the-money options with little time often end with no value.'),
    q('A', 'scenario', 'Two calls are identical except one expires in a year. Which costs more?', 'The one with a year left', ['The one expiring this week, as it is closer', 'They cost exactly the same amount always', 'Whichever was listed first on the exchange'], 'More time means more chance of a big move, so more time value.'),
    q('N', 'reasoning', 'Why does an option’s time value shrink as expiration nears?', 'Less time remains for a big move', ['Exchanges charge a fee each day it is held', 'The strike price rises a little every day', 'The underlying shares stop trading near the end'], 'With fewer days left, the chance of a large move falls.'),
    q('N', 'reasoning', 'Why do options on more volatile shares tend to cost more?', 'Bigger swings raise the chance of a payoff', ['Volatile shares pay larger dividends', 'Regulators add a charge for volatility', 'Volatile shares always rise over time'], 'Higher expected swings make a profitable move more likely.')
  ]
},
{
  title: 'Option Payoffs at Expiration', level: 'Applied', minutes: 6,
  objectives: ['Calculate a call buyer’s profit or loss.', 'Calculate a put buyer’s profit or loss.', 'Find a break-even price.'],
  intro: 'At expiration, an option’s value is just its intrinsic value. Working out profit and loss at that point, including the premium paid, shows clearly how often options win and lose.',
  sections: [
    {h: 'Call buyer payoffs', blocks: [
      {p: 'At expiration a call is worth the share price minus the strike, or zero if that is negative. The buyer’s **profit** is that value minus the premium paid. Take a fictional call with a $50 strike bought for a $3 premium. If the shares end at $58, the call is worth $8, so profit is $8 − $3 = $5 per share, or $500 per 100-share contract. If they end at $52, the call is worth $2 and the buyer loses $1 per share. If they end at or below $50, the call is worthless and the whole $3 premium, $300 per contract, is lost. The **break-even** price is the strike plus the premium, $53 here: the shares must rise above it just to avoid a loss.'},
      {table: {head: ['Share price at expiration', 'Call value', 'Profit per share ($3 premium)'], rows: [['$45', '$0', '−$3'], ['$50', '$0', '−$3'], ['$53', '$3', '$0'], ['$58', '$8', '+$5']]}}
    ]},
    {h: 'Put buyer payoffs', blocks: [
      {p: 'A put at expiration is worth the strike minus the share price, or zero if that is negative. For a fictional put with a $40 strike bought for $2, shares ending at $33 make the put worth $7 and give a profit of $5 per share. Shares ending at $39 make it worth $1, a loss of $1 per share. Shares at or above $40 leave it worthless, losing the $2 premium. The put buyer’s break-even is the strike minus the premium, $38 here. Payoff tables like these show that an option buyer needs the right direction, a large enough move and good timing all at once. Practice by filling in a payoff table for a fictional option at five different share prices.'},
      chk('A $50-strike call bought for $3 per share. Shares end at $57. What is the profit per share?', '$4', ['$7', '$3', '$10'], ['That leaves out the premium paid.', 'That is the premium, not the profit.', 'That adds the premium instead.'], 'The call is worth 57 − 50 = $7; minus the $3 premium leaves $4 profit per share.')
    ]}
  ],
  terms: [['Payoff', 'An option’s value at expiration.'], ['Break-even price', 'The share price where profit is exactly zero.'], ['Expire worthless', 'End with no value, losing the whole premium.']],
  recap: ['Call value = share price − strike, if positive.', 'Put value = strike − share price, if positive.', 'Subtract the premium to find profit.'],
  sources: [SRC.risk, SRC.stocks],
  quiz: [
    q('F', 'concept', 'What is a call worth at expiration if the share ends below the strike?', 'Nothing', ['The full strike price per share', 'The premium plus any interest', 'Twice the premium paid'], 'Nobody would pay the strike for shares that cost less in the market.'),
    q('F', 'concept', 'What is a call buyer’s break-even price at expiration?', 'Strike plus premium', ['Strike minus the premium paid', 'The premium alone, per share', 'The share price on the day bought'], 'The share must cover the strike and the premium to avoid a loss.'),
    c('A', 'A $70-strike call bought for $4. Shares end at $81. What is the profit per contract of 100 shares?', 'product', [7, 100], 'usd', [1100, 400, 1500], ok => `Value 81 − 70 = $11, minus $4 premium = $7; × 100 = ${ok}.`),
    c('A', 'A $40-strike put bought for $2.50. What is the break-even share price?', 'diff', [40, 2.5], 'usd2', [42.5, 2.5, 40], ok => `For a put, subtract the premium from the strike: 40 − 2.50 = ${ok}.`),
    q('A', 'scenario', 'Your call’s share ends exactly at the strike at expiration. What happens?', 'You lose the whole premium', ['You make a small profit on the contract', 'You get your premium back from the seller', 'The option rolls over automatically for free'], 'At the strike a call has no value, so the premium is lost.'),
    q('A', 'scenario', 'A share rises, but only to just below your call’s break-even. What is the result?', 'A small loss despite the rise', ['A large profit because the share went up', 'No effect, as rises never matter to calls', 'A loss larger than the premium paid'], 'Being right on direction is not enough; the move must pass break-even.'),
    q('N', 'reasoning', 'Why can an option buyer be right about direction yet still lose money?', 'The move may be too small or too late', ['Brokers reverse winning trades by rule', 'Premiums are charged again at expiration', 'Directions are measured only on Mondays'], 'Profit needs direction, size and timing all to line up.'),
    q('N', 'reasoning', 'Why does a put buyer’s profit have a ceiling?', 'A share can’t fall below zero', ['Exchanges cap all put profits by rule', 'Put sellers can cancel winning trades', 'Premiums rise as the share falls'], 'The most a put can be worth is the strike, when the share hits zero.')
  ]
},
{
  title: 'Leverage and Time Decay', level: 'Applied', minutes: 5,
  objectives: ['Compare option and share returns.', 'Explain how leverage cuts both ways.', 'Describe the cost of waiting.'],
  intro: 'Options let a small premium control a large amount of shares, which can produce huge percentage gains or total losses. This lesson compares options with simply owning shares.',
  sections: [
    {h: 'Leverage in action', blocks: [
      {p: 'Suppose fictional shares trade at $50. Buying 100 shares costs $5,000. A call with a $50 strike costs $2 per share, or $200 for the same 100 shares. If the shares rise to $56 by expiration, the shareholder gains $600, a 12% return. The call is worth $6, so the call buyer gains $600 − $200 = $400 on $200 invested, a 200% return. That is **leverage**. But if the shares end at $50, the shareholder has lost nothing, while the call buyer has lost the entire $200, a 100% loss. Even a modest rise to $51 still leaves the call buyer losing half the premium. Leverage magnifies results in both directions, and with options the downside often arrives simply because time ran out.'},
      {table: {head: ['Shares end at', 'Shareholder ($5,000)', 'Call buyer ($200)'], rows: [['$56', '+$600 (+12%)', '+$400 (+200%)'], ['$51', '+$100 (+2%)', '−$100 (−50%)'], ['$50', '$0 (0%)', '−$200 (−100%)'], ['$45', '−$500 (−10%)', '−$200 (−100%)']]}}
    ]},
    {h: 'The cost of waiting', blocks: [
      {p: 'A shareholder can wait years for a recovery; an option buyer cannot. Every day that passes without a move reduces time value, so time works against the option buyer and in favour of the seller. This is why strategies of repeatedly buying short-dated, out-of-the-money options tend to lose money over time, even though occasional wins can be large and memorable. Leverage also makes position size critical: spending the same $5,000 on calls as on shares would expose the whole $5,000 to a possible total loss in weeks. Practice by comparing, for a fictional move, the dollar and percentage results of owning shares versus buying calls, and note how many outcomes leave the option buyer with nothing.'},
      chk('A call costs $300 and is worth $900 at expiration. What is the percentage return?', '200%', ['300%', '67%', '600%'], ['That divides value by cost without subtracting.', 'That divides the gain by the value instead.', 'That uses the gain as the percentage.'], 'Gain is 900 − 300 = $600; divide by the $300 cost: 600 ÷ 300 = 200% return.')
    ]}
  ],
  terms: [['Leverage', 'Controlling a large position with a small amount of money.'], ['Time decay', 'The loss of option time value as expiration nears.'], ['Position size', 'How much money is put into a single trade.']],
  recap: ['Options magnify percentage gains and losses.', 'Time works against option buyers.', 'Size option positions as if they can go to zero.'],
  sources: [SRC.risk, SRC.orders],
  quiz: [
    q('F', 'concept', 'What does leverage mean for an option buyer?', 'A small premium controls many shares', ['The option can never lose any value', 'The buyer borrows shares from the seller', 'Profits are taxed at a lower rate'], 'One premium payment gives exposure to 100 shares per contract.'),
    q('F', 'concept', 'Who does time decay usually favour?', 'The option seller', ['The option buyer in every case', 'Neither side, as it has no effect', 'The exchange, which keeps the decay'], 'As time value melts, the seller keeps more of the premium.'),
    c('A', 'You buy a call for $250; it expires worthless. What is your percentage return?', 'pctChange', [250, 0], 'pct1', [-25, 0, -250], ok => `The whole premium is lost: (0 − 250) ÷ 250 = ${ok}.`),
    c('A', 'Shares bought at $40 rise to $44. What is the shareholder’s percentage return?', 'pctChange', [40, 44], 'pct1', [4, 44, 110], ok => `Divide the gain by the cost: 4 ÷ 40 = ${ok} for the shareholder.`),
    q('A', 'scenario', 'A share stays flat for two months while you hold a call. What happens?', 'The call loses value as time passes', ['The call gains value while the share rests', 'Nothing changes until the share moves again', 'The premium is refunded for the flat period'], 'With no move, time decay steadily eats the call’s value.'),
    q('A', 'scenario', 'A friend puts all their savings into short-dated calls. What is the main concern?', 'All of it could be lost within weeks', ['Calls can’t lose more than a few percent', 'Short-dated calls always pay off in time', 'Savings in options are insured by the FDIC'], 'Concentrated, short-dated options can expire worthless quickly.'),
    q('N', 'reasoning', 'Why can a call return 200% when the share only rises 12%?', 'The premium is small relative to the shares', ['Calls pay double the share’s dividends', 'Exchanges add a bonus for rising shares', 'Calls are taxed less than the shares are'], 'A gain on 100 shares, divided by a small premium, is a large percentage.'),
    q('N', 'reasoning', 'Why do repeated cheap out-of-the-money option buys tend to lose over time?', 'Most expire worthless before paying off', ['Cheap options are banned after a year', 'Brokers refund only the winning trades', 'Out-of-the-money options never move'], 'Occasional big wins rarely cover the many premiums lost.')
  ]
},
{
  title: 'Selling Options and Unlimited Risk', level: 'Applied', minutes: 5,
  objectives: ['Explain the risk of writing calls without shares.', 'Calculate the maximum loss on a written put.', 'See why selling premium is not free income.'],
  intro: 'Selling options brings in premium up front, which can feel like easy income. But the seller takes on obligations that can lead to losses far larger than the premium received.',
  sections: [
    {h: 'Small, steady income, large risk', blocks: [
      {p: 'An option **seller** receives the premium immediately and keeps it if the option expires worthless. Because many options do expire worthless, selling them can produce frequent small gains. The danger lies in the rare large loss. Someone who sells a call without owning the shares, called a **naked** or **uncovered call**, must deliver shares at the strike if exercised, however high the price has risen. Since there is no ceiling on how high a share can go, the potential loss is **unlimited**. A put seller must buy shares at the strike even if they have collapsed; the maximum loss is the strike minus the premium, times 100, if the shares fall to zero. Brokers require margin and special approval for these strategies.'},
      {table: {head: ['Position', 'Premium received', 'Largest possible loss'], rows: [['Buy a call or put', 'None (premium paid)', 'The premium paid'], ['Sell a naked call', 'Yes', 'Unlimited'], ['Sell a put', 'Yes', 'Strike − premium, × 100']]}}
    ]},
    {h: 'Picking up coins in front of a roller', blocks: [
      {p: 'Traders sometimes describe selling options as picking up coins in front of a steamroller: small, regular gains with a hidden risk of one crushing loss. In a fictional example, a trader sells a $100-strike call for $2 and collects $200. If the shares jump to $130 on surprise news, the trader must deliver shares worth $130 for $100, losing $30 per share, or $3,000, minus the $200 received: a $2,800 loss on a trade that could only ever earn $200. Margin requirements can also rise suddenly during such moves, forcing positions to be closed at the worst time. Practice by calculating the worst case before any fictional option sale, and compare it with the most that trade could ever earn.'},
      chk('You sell a $60-strike put for $3. The shares fall to zero. What is your loss per share?', '$57', ['$60', '$3', '$63'], ['That ignores the premium you received.', 'That is the premium, not the loss.', 'That adds the premium instead.'], 'You must pay $60 for worthless shares, offset by the $3 received: 60 − 3 = $57 per share.')
    ]}
  ],
  terms: [['Option writer', 'The seller of an option, who takes on an obligation.'], ['Naked call', 'A call sold without owning the underlying shares.'], ['Margin', 'Money or collateral held to cover possible losses.']],
  recap: ['Sellers keep premiums but take on obligations.', 'Naked calls carry unlimited risk.', 'Always compare worst case with best case.'],
  sources: [SRC.risk, SRC.cftcFutures],
  quiz: [
    q('F', 'concept', 'What is a naked call?', 'A call sold without owning the shares', ['A call bought with cash from savings', 'A call on shares held in a retirement plan', 'A call that has already been exercised'], 'Selling a call without the shares leaves the seller exposed to any rise.'),
    q('F', 'concept', 'What is the most an option seller can earn on one trade?', 'The premium received', ['Unlimited gains if the share moves', 'Twice the premium if it expires', 'The full strike price per share'], 'The seller’s best case is keeping the whole premium.'),
    c('A', 'You sell a $50-strike put for $2. The shares fall to zero. What is the loss per contract of 100 shares?', 'product', [48, 100], 'usd', [5000, 200, 5200], ok => `Pay 50 for worthless shares minus 2 received = $48; × 100 = ${ok}.`),
    c('A', 'You sell a naked $80-strike call for $3. Shares jump to $110. What is the loss per share?', 'diff', [30, 3], 'usd', [30, 3, 33], ok => `Deliver at 80 shares worth 110, a $30 loss, minus $3 received = ${ok}.`),
    q('A', 'scenario', 'A seller has collected small premiums for months without a loss. What should they remember?', 'One big move can erase all the gains', ['Months of wins prove the strategy is safe', 'Option sellers cannot lose more than premiums', 'Losses only happen to option buyers'], 'Selling options trades many small gains for rare large losses.'),
    q('A', 'scenario', 'Surprise news sends a share up 40% overnight. Who is hurt most?', 'A seller of naked calls', ['A shareholder who owns the company', 'A buyer of call options on that share', 'A buyer of a fund that holds the share'], 'Naked call sellers must deliver shares far above the strike.'),
    q('N', 'reasoning', 'Why is the risk of a naked call called unlimited?', 'Share prices have no upper limit', ['Option exchanges never close trades', 'Premiums keep rising every year', 'Call buyers can exercise many times'], 'The seller must deliver at the strike however high the share goes.'),
    q('N', 'reasoning', 'Why can frequent small wins from selling options be misleading?', 'Rare large losses may not have happened yet', ['Small wins guarantee future large wins', 'Brokers hide losses from option sellers', 'Premiums are always larger than losses'], 'A strategy can look safe until the rare loss arrives.')
  ]
},
{
  title: 'Hedging with Options', level: 'Applied', minutes: 5,
  objectives: ['Explain a protective put.', 'Explain a covered call.', 'Weigh the costs of hedging.'],
  intro: 'Options are not only for speculation. Some investors use them to limit losses on shares they own or to earn extra income in exchange for giving up some gains.',
  sections: [
    {h: 'Protective puts', blocks: [
      {p: 'A **protective put** means owning shares and buying a put on them. If the shares fall below the put’s strike, the put gains value and offsets the loss, putting a floor under the position until expiration. The cost is the premium, which acts like an insurance payment. In a fictional example, you own 100 shares at $100 and buy a $90-strike put for $3. Your worst case at expiration is selling at $90 with $3 spent, a loss of $13 per share, however far the shares fall. If the shares rise, you keep the gain minus the $3 premium. Buying protection repeatedly can be expensive over time, so investors weigh the cost against simply holding a mix of assets they can live with.'},
      {table: {head: ['Strategy', 'You own', 'You do', 'Trade-off'], rows: [['Protective put', '100 shares', 'Buy a put', 'Pay premium for a floor'], ['Covered call', '100 shares', 'Sell a call', 'Earn premium, cap gains']]}}
    ]},
    {h: 'Covered calls', blocks: [
      {p: 'A **covered call** means owning 100 shares and selling a call on them. You receive the premium as income. If the shares rise above the strike, they may be called away at the strike, so your gain is capped. If the shares fall, the premium cushions the loss slightly, but you still bear nearly all of the downside. In a fictional example, you own shares at $50 and sell a $55-strike call for $1.50. Your best case is selling at $55, a $5 gain plus the $1.50 premium. If the shares drop to $40, you still lose $10 per share, softened only by the premium. Covered calls are sometimes sold as safe income, but they trade away upside while keeping most of the risk.'},
      chk('You own shares at $50 and sell a $55-strike covered call for $1.50. What is your best case per share?', '$6.50', ['$5.00', '$1.50', '$56.50'], ['That leaves out the premium received.', 'That leaves out the gain up to the strike.', 'That adds the premium to the strike price.'], 'Gain to the strike is 55 − 50 = $5, plus the $1.50 premium = $6.50 per share at best.')
    ]}
  ],
  terms: [['Protective put', 'Owning shares and buying a put to limit losses.'], ['Covered call', 'Owning shares and selling a call for income.'], ['Called away', 'Shares delivered to a call buyer who exercises.']],
  recap: ['Protective puts set a floor for a cost.', 'Covered calls earn premium but cap gains.', 'Hedges have costs that add up over time.'],
  sources: [SRC.risk, SRC.stocks],
  quiz: [
    q('F', 'concept', 'What does a protective put do for a shareholder?', 'Sets a floor on losses', ['Doubles any gains in the shares', 'Removes the cost of owning the shares', 'Guarantees a profit at expiration'], 'The put gains value if the shares fall below its strike.'),
    q('F', 'concept', 'What does a covered call seller give up?', 'Gains above the strike', ['All losses on the shares they own', 'The right to receive any dividends', 'Ownership of the shares straight away'], 'Shares may be called away at the strike, capping the gain.'),
    c('A', 'You own shares at $100 and buy a $90-strike put for $3. What is the worst-case loss per share?', 'sum', [10, 3], 'usd', [10, 3, 7], ok => `Fall to the $90 floor, a $10 loss, plus the $3 premium = ${ok}.`),
    c('A', 'Protective puts cost $2 per share every quarter on $50 shares. What share of the price is that a year?', 'pctOf', [8, 50], 'pct1', [4, 2, 25], ok => `Four payments of $2 = $8 a year; 8 ÷ 50 = ${ok} of the share price.`),
    q('A', 'scenario', 'An ad calls covered calls “safe monthly income with no downside.” What is wrong?', 'You still bear nearly all the downside', ['Covered calls remove all downside completely', 'Covered call income is guaranteed by law', 'Nothing, the description is accurate'], 'The premium only cushions losses slightly; the shares can still fall a lot.'),
    q('A', 'scenario', 'An investor buys puts every month to protect a long-term portfolio. What is the trade-off?', 'Premiums can add up to a large cost', ['Puts make the portfolio rise every month', 'There is no cost, since puts are free', 'Puts remove the need for any diversification'], 'Repeated insurance payments can eat a large share of returns.'),
    q('N', 'reasoning', 'Why is a protective put compared with insurance?', 'You pay a premium to cap a loss', ['Insurance companies sell all put options', 'Both are guaranteed by the government', 'Neither has any cost for the buyer'], 'Like insurance, you pay a known cost to limit a large possible loss.'),
    q('N', 'reasoning', 'Why does a covered call keep most of the downside?', 'The premium is small next to a big fall', ['The call buyer shares in the losses', 'Covered calls lock in the share price', 'Falls cancel the call automatically'], 'A small premium offsets only a small part of a large drop.')
  ]
},
{
  title: 'Futures Contracts', level: 'Applied', minutes: 5,
  objectives: ['Define a futures contract.', 'Explain margin and daily settlement.', 'Explain why futures losses can exceed margin.'],
  intro: 'Futures commit both buyer and seller to trade at a set price on a future date. They are widely used for commodities, indexes and interest rates, and they carry high leverage.',
  sections: [
    {h: 'How futures work', blocks: [
      {p: 'A **futures contract** is a standardised agreement, traded on a regulated exchange, to buy or sell a set amount of an asset at a set price on a future date. Unlike an option buyer, both sides of a future have an **obligation**. Futures exist for commodities such as grain, oil and metals, for stock indexes, for interest rates and for currencies. In the US, futures markets are overseen by the Commodity Futures Trading Commission (CFTC). A farmer may sell futures to lock in a price for a harvest, while a food company may buy them to lock in costs. Many traders never take delivery; they close their positions before the delivery date by making an offsetting trade.'},
      {table: {head: ['Feature', 'Futures', 'Options (buyer)'], rows: [['Obligation', 'Both sides', 'Seller only'], ['Up-front cost', 'Margin deposit', 'Premium'], ['Largest loss', 'Can exceed the deposit', 'The premium']]}}
    ]},
    {h: 'Margin and daily settlement', blocks: [
      {p: 'To trade futures you post **margin**, a deposit that is a small fraction of the contract’s value. This is not a down payment but a good-faith deposit against losses. At the end of each trading day, gains and losses are settled to your account, a process called **marking to market**. If losses push your account below the required level, you get a **margin call** and must add money quickly or your position may be closed. Because margin is small relative to the contract, a modest price move can wipe out the deposit, and losses can exceed the money you put in. In a fictional example, $5,000 of margin controls a $100,000 contract; a 5% move against you equals the entire deposit.'},
      chk('$4,000 of margin controls an $80,000 futures contract. The price falls 5%. How much is lost?', '$4,000', ['$200', '$400', '$5,000'], ['That takes 5% of the margin, not the contract.', 'That takes 0.5% of the contract instead.', 'That uses the percentage as dollars ×1,000.'], 'The loss is on the full contract: 80,000 × 0.05 = $4,000, the whole margin deposit.')
    ]}
  ],
  terms: [['Futures contract', 'A standardised obligation to trade an asset at a set price on a future date.'], ['Marking to market', 'Settling gains and losses to the account each day.'], ['Margin call', 'A demand to add money after losses.']],
  recap: ['Futures oblige both sides to trade.', 'Small margin controls a large contract.', 'Losses can exceed the deposit.'],
  sources: [SRC.cftcFutures, SRC.risk],
  quiz: [
    q('F', 'concept', 'How does a futures contract differ from buying an option?', 'Both sides have an obligation', ['Only the buyer has any duty to act', 'Futures can never be closed early', 'Futures have no expiration date at all'], 'Futures bind buyer and seller; option buyers only have rights.'),
    q('F', 'concept', 'What does marking to market mean for a futures account?', 'Gains and losses settle each day', ['Prices are fixed until delivery day', 'Accounts are checked once a year', 'Profits are paid only at expiration'], 'Daily settlement moves money in or out of the account every day.'),
    c('A', '$6,000 of margin controls a $120,000 contract. What share of the contract value is the margin?', 'pctOf', [6000, 120000], 'pct1', [20, 50, 0.5], ok => `Divide margin by contract value: 6,000 ÷ 120,000 = ${ok}.`),
    c('A', 'A $150,000 futures contract moves 2% against you. How much do you lose?', 'share', [150000, 2], 'usd', [300, 30000, 7500], ok => `Take 2% of the full contract: 150,000 × 0.02 = ${ok} lost.`),
    q('A', 'scenario', 'Your futures losses push your account below the required level. What happens?', 'You get a margin call', ['Your losses are cancelled for that day', 'The exchange refunds your margin', 'Nothing until the delivery date arrives'], 'You must add funds, or the position may be closed.'),
    q('A', 'scenario', 'A bakery buys wheat futures to fix next year’s flour costs. What is it doing?', 'Hedging a cost it already faces', ['Speculating on wheat with no business need', 'Investing in a wheat company’s shares', 'Lending money to wheat farmers directly'], 'The bakery uses futures to reduce an existing price risk.'),
    q('N', 'reasoning', 'Why can futures losses exceed the margin you deposited?', 'Losses are on the full contract value', ['Margin is charged again each month', 'Exchanges add penalty fees to all trades', 'Prices are reset to zero at expiration'], 'A small deposit controls a large position, so moves can exceed it.'),
    q('N', 'reasoning', 'Why do most futures traders never take delivery?', 'They close positions before delivery', ['Delivery is banned for all contracts', 'Exchanges deliver only to farmers', 'Contracts vanish at the end of the year'], 'An offsetting trade ends the obligation without moving goods.')
  ]
},
{
  title: 'Why Beginners Should Be Careful', level: 'Applied', minutes: 5,
  objectives: ['Describe broker approval for options.', 'List the main risks for beginners.', 'Decide when derivatives do not fit.'],
  intro: 'Derivatives are legal and widely used, but they are complex, time-limited and leveraged. Brokers screen customers before allowing them, and many experienced investors never use them at all.',
  sections: [
    {h: 'Gatekeeping and disclosure', blocks: [
      {p: 'In the US, brokers must approve an account before it can trade options, usually asking about income, net worth, experience and goals, and they grant different levels of approval for riskier strategies such as selling naked options. Customers receive a standard disclosure document, *Characteristics and Risks of Standardized Options*, which explains how options work and the risks involved. Futures accounts have their own risk disclosures and margin rules. These steps exist because losses can be fast and large. Approval does not mean a strategy suits you; it only means the broker allows it. Many app features, such as one-tap option trading and celebration animations, can make these products feel simpler and safer than they are.'},
      {table: {head: ['Risk for beginners', 'Why it matters'], rows: [['Leverage', 'Small moves cause large losses'], ['Deadlines', 'Being right too late still loses'], ['Complexity', 'Hard to know the true worst case'], ['Costs', 'Spreads and fees on every trade']]}}
    ]},
    {h: 'When derivatives do not fit', blocks: [
      {p: 'For most long-term investors, the core tools in earlier units, diversified funds, regular saving, sensible asset allocation and low costs, do the heavy lifting. Derivatives rarely improve that plan for a beginner. They do not fit when you cannot say the worst-case loss in dollars, when the money is needed soon, when you would be using money you cannot afford to lose, or when the main appeal is a quick, large gain. A useful rule is to understand any product well enough to explain its payoff to a friend before using it. Practice by writing, for a fictional option trade, the best case, worst case and break-even, and notice how much easier owning a broad fund is to explain.'},
      chk('A trader risks $1,500 on options in a $30,000 account. What share of the account is at risk?', '5%', ['50%', '20%', '0.5%'], ['That moves the decimal point wrongly.', 'That divides 30,000 by 1,500 instead.', 'That is ten times too small.'], 'Divide the amount at risk by the account: 1,500 ÷ 30,000 = 5% of the account.')
    ]}
  ],
  terms: [['Options approval', 'A broker’s permission to trade options at a given level.'], ['Risk disclosure', 'A document explaining a product’s risks.'], ['Worst-case loss', 'The most a position could lose.']],
  recap: ['Brokers screen options traders.', 'Approval is permission, not a recommendation.', 'Know the worst case in dollars first.'],
  sources: [SRC.risk, SRC.orders],
  quiz: [
    q('F', 'concept', 'What must a US broker do before letting a customer trade options?', 'Approve the account for options', ['Guarantee that every trade will profit', 'Pay the customer’s first premium', 'Ask the SEC to approve each trade'], 'Brokers screen experience and finances before granting options access.'),
    q('F', 'concept', 'What does options approval from a broker mean?', 'Permission, not a recommendation', ['A promise the strategy suits you', 'Insurance against any option losses', 'A guarantee of the lowest prices'], 'Approval allows trading; it does not say a strategy is right for you.'),
    c('A', 'A $20,000 account puts $3,000 into options. What share is that?', 'pctOf', [3000, 20000], 'pct1', [30, 6.7, 1.5], ok => `Divide the options amount by the account: 3,000 ÷ 20,000 = ${ok}.`),
    c('A', 'A trader loses $400 on each of 6 option trades and wins $1,500 on one. What is the net result?', 'diff', [1500, 2400], 'usd', [1100, 3900, 900], ok => `Losses total 6 × 400 = $2,400; 1,500 − 2,400 = ${ok} overall.`),
    q('A', 'scenario', 'You can’t state the worst-case loss of an option trade in dollars. What fits?', 'Don’t place the trade yet', ['Place it and work out the risk afterwards', 'Double the size to make it worthwhile', 'Ask the app to confirm it is a good trade'], 'Knowing the worst case is the minimum before any leveraged trade.'),
    q('A', 'scenario', 'An app shows confetti after a big option win. What should you keep in mind?', 'Design can make risk feel smaller', ['Confetti means the strategy is proven safe', 'Apps only celebrate trades that are low risk', 'Winning once shows the approach always works'], 'Game-like features can encourage risky trading without changing the risk.'),
    q('N', 'reasoning', 'Why do brokers give different approval levels for options?', 'Some strategies carry far larger risks', ['All strategies carry exactly equal risk', 'Levels decide how fast the app runs', 'Higher levels guarantee smaller losses'], 'Selling naked options risks much more than buying calls or puts.'),
    q('N', 'reasoning', 'Why do derivatives rarely improve a beginner’s long-term plan?', 'Funds and allocation do the heavy lifting', ['Derivatives are banned for beginners by law', 'Long-term plans cannot include any shares', 'Options always return less than savings'], 'Diversification, saving and low costs matter far more over time.')
  ]
},
{
  title: 'Reviewing Derivative Claims', level: 'Applied', minutes: 5,
  objectives: ['Spot unrealistic derivative claims.', 'Recognise scam warning signs.', 'Apply the unit to a fictional offer.'],
  intro: 'Options and futures attract bold promises, from “guaranteed weekly income” to secret strategies. This lesson gathers the unit into a simple checklist for judging any derivative claim you see.',
  sections: [
    {h: 'Red flags in derivative offers', blocks: [
      {p: 'Promoters often present option or futures strategies as easy, steady income or as a way to turn small sums into fortunes. Warning signs include **guaranteed returns**, which no leveraged strategy can promise; screenshots of winning trades with no record of losses; pressure to act quickly or join a paid group; claims that a strategy has “no downside”; and requests to send money to someone else to trade for you. Regulators warn that frauds often use complex-sounding products, including crypto derivatives, to make promises hard to check. Real strategies have clear worst cases, costs and losing periods. If an offer does not state those plainly, treat it as unreliable, however confident the presenter sounds.'},
      {table: {head: ['Claim', 'What to ask'], rows: [['“Guaranteed weekly income”', 'What is the worst-case loss?'], ['“90% win rate”', 'How big are the losses when it loses?'], ['“No downside”', 'Who takes the other side, and why?'], ['“Send me funds to trade”', 'Is this person registered?']]}}
    ]},
    {h: 'A simple review checklist', blocks: [
      {p: 'Before taking any derivative claim seriously, work through five questions. What exactly is bought or sold, and what is the underlying? What is the best case, the worst case and the break-even, in dollars? How does time affect the position? What are the costs, including spreads, commissions and margin? And who is the person or firm making the claim, and are they registered with a regulator? A high win rate means little on its own: a strategy that wins $100 nine times and loses $1,500 once loses money overall. Practice by applying the checklist to a fictional advert for an options course, and write down which questions the advert fails to answer.'},
      chk('A strategy wins $100 nine times, then loses $1,500 once. What is the overall result?', '−$600', ['+$900', '−$1,500', '+$600'], ['That leaves out the single large loss.', 'That leaves out the nine small wins.', 'That gets the sign of the result wrong.'], 'Wins total 9 × 100 = $900; 900 − 1,500 = −$600 overall despite a 90% win rate.')
    ]}
  ],
  terms: [['Win rate', 'The share of trades that make money.'], ['Guaranteed return', 'A promise no leveraged strategy can honestly make.'], ['Registered professional', 'A firm or person licensed by a regulator.']],
  recap: ['Guarantees are a red flag.', 'Win rate means little without loss size.', 'Check who is making the claim.'],
  sources: [SRC.cryptoScams, SRC.cftcFutures],
  quiz: [
    q('F', 'concept', 'Which claim about an options strategy is a red flag?', 'Guaranteed weekly income', ['Losses can be large in some months', 'Results vary with market conditions', 'Past results don’t predict the future'], 'No leveraged strategy can honestly guarantee income.'),
    q('F', 'concept', 'What should any real strategy clearly state?', 'Its worst-case loss and its costs', ['Only its best months of returns', 'A promise of no losing weeks', 'Just the presenter’s total followers'], 'A clear worst case and costs are signs of an honest description.'),
    c('A', 'A strategy wins $50 eight times and loses $500 twice. What is the overall result?', 'diff', [400, 1000], 'usd', [400, 1000, 900], ok => `Wins total 8 × 50 = $400; losses 2 × 500 = $1,000; 400 − 1,000 = ${ok}.`),
    c('A', 'A course costs $1,200 and claims 10% a month on a $2,000 account. What monthly gain is claimed?', 'share', [2000, 10], 'usd', [20, 2000, 1200], ok => `Take 10% of the account: 2,000 × 0.10 = ${ok} a month, a bold claim.`),
    q('A', 'scenario', 'A stranger offers to trade futures for you if you send them money. What fits?', 'Check if they are registered first', ['Send a small amount to test them out', 'Trust them if they show winning screenshots', 'Agree as long as they promise high returns'], 'Unregistered people handling your money is a classic fraud sign.'),
    q('A', 'scenario', 'An advert shows only winning trades and a “90% win rate”. What should you ask?', 'How big are the losing trades?', ['Which colour scheme the trading app uses', 'How many followers the presenter has', 'Whether the wins were posted on weekdays'], 'A high win rate can hide losses large enough to wipe out the wins.'),
    q('N', 'reasoning', 'Why can a 90% win rate still lose money overall?', 'The losses can be much larger than wins', ['Win rates are always made up by apps', 'Wins are taxed at more than 100%', 'Losing trades are counted twice by law'], 'A few big losses can outweigh many small gains.'),
    q('N', 'reasoning', 'Why do frauds often use complex derivative language?', 'Complex claims are harder to check', ['Regulators approve all complex products', 'Complex products are always more profitable', 'Simple products are illegal to promote'], 'Jargon can hide the lack of a real, checkable strategy.')
  ]
}
];

const exam = [
  x(1, 'F', 'concept', 'Where does a derivative get its value?', 'From an underlying asset', ['From a fixed government guarantee', 'From the broker’s own profits', 'From the exchange’s trading hours'], 'A derivative’s value depends on the asset it is based on.'),
  x(1, 'N', 'reasoning', 'Why are derivatives described as powerful but dangerous?', 'Leverage magnifies gains and losses', ['They are only sold to banks and governments', 'They never change in value before expiry', 'They always pay a fixed income'], 'Small underlying moves can create large gains or losses.'),
  xc(2, 'A', 'You buy 2 put contracts at $1.25 per share, 100 shares each. What is the total premium?', 'product', [2, 1.25, 100], 'usd', [125, 2500, 25], ok => `Multiply contracts, premium and shares: 2 × 1.25 × 100 = ${ok}.`),
  x(2, 'F', 'concept', 'Who takes on an obligation when an option is created?', 'The option seller', ['The option buyer in every case', 'The exchange where it is listed', 'The company whose shares are used'], 'The writer must buy or sell at the strike if the buyer exercises.'),
  x(3, 'F', 'concept', 'When is a put option in the money?', 'When the share price is below the strike', ['When the share price is above the strike', 'When the put has just been bought', 'When the premium is under one dollar'], 'A put has intrinsic value when the share trades below the strike.'),
  xc(3, 'A', 'A $45-strike call costs $6 while shares trade at $49. What is its time value per share?', 'diff', [6, 4], 'usd', [4, 6, 10], ok => `Intrinsic value is 49 − 45 = $4; time value is 6 − 4 = ${ok}.`),
  xc(4, 'A', 'A $25-strike call bought for $1.50. What is the break-even share price?', 'sum', [25, 1.5], 'usd2', [23.5, 25, 1.5], ok => `For a call, add the premium to the strike: 25 + 1.50 = ${ok}.`),
  x(4, 'N', 'reasoning', 'Why might a call buyer lose money even when the share rises?', 'The rise may not pass break-even', ['Calls lose value whenever shares rise', 'Rising shares cancel call contracts', 'Premiums are charged twice on rises'], 'The share must rise past strike plus premium for a profit.'),
  x(5, 'F', 'concept', 'What does time decay do to an option’s value?', 'Reduces it as expiration nears', ['Raises it a little each day', 'Has no effect until the final hour', 'Doubles it on the expiration date'], 'Time value melts away as fewer days remain.'),
  xc(5, 'A', 'A call bought for $400 is worth $1,000 at expiration. What is the percentage return?', 'pctChange', [400, 1000], 'pct1', [250, 60, 600], ok => `Gain 600 ÷ cost 400 = ${ok} return on the premium.`),
  x(6, 'A', 'scenario', 'A seller writes calls on shares they don’t own. What is the largest possible loss?', 'Unlimited', ['The premium received', 'The strike price', 'Half the share price'], 'Shares can rise without limit, so the naked call seller’s loss can too.'),
  xc(6, 'A', 'You sell a $30-strike put for $2. Shares fall to $20. What is the loss per share?', 'diff', [10, 2], 'usd', [10, 2, 12], ok => `Buy at 30 shares worth 20, a $10 loss, minus $2 received = ${ok}.`),
  xc(7, 'A', 'You own shares at $80 and buy a $72-strike put for $2. What is the worst-case loss per share?', 'sum', [8, 2], 'usd', [8, 2, 6], ok => `Fall to the $72 floor, an $8 loss, plus the $2 premium = ${ok}.`),
  x(7, 'N', 'reasoning', 'Why are covered calls not “safe income” on their own?', 'The shares can still fall a lot', ['The premium covers any fall in full', 'Covered calls are insured by the broker', 'Shares can’t fall while a call is sold'], 'The premium only slightly cushions the downside of the shares.'),
  x(8, 'F', 'concept', 'Which US agency oversees futures markets?', 'The CFTC', ['The FDIC, which insures bank deposits', 'The IRS, which collects federal taxes', 'The Federal Reserve’s payment system'], 'The Commodity Futures Trading Commission regulates US futures markets.'),
  xc(8, 'A', '$5,000 of margin controls a $100,000 contract that falls 3%. How much is lost?', 'share', [100000, 3], 'usd', [150, 300, 30000], ok => `Take 3% of the full contract: 100,000 × 0.03 = ${ok}.`),
  x(9, 'F', 'concept', 'What document do US options customers receive about risks?', 'A standard options risk disclosure', ['A guarantee of profits signed by the broker', 'A list of trades the broker recommends', 'A refund form for losing trades'], 'Customers get Characteristics and Risks of Standardized Options.'),
  xc(9, 'A', 'A $40,000 account puts $2,000 into options. What share is that?', 'pctOf', [2000, 40000], 'pct1', [20, 50, 0.5], ok => `Divide the options amount by the account: 2,000 ÷ 40,000 = ${ok}.`),
  xc(10, 'A', 'A strategy wins $200 five times and loses $1,400 once. What is the overall result?', 'diff', [1000, 1400], 'usd', [1000, 1400, 2400], ok => `Wins total 5 × 200 = $1,000; 1,000 − 1,400 = ${ok} overall.`),
  x(10, 'N', 'reasoning', 'Why is a claim of “no downside” on an options strategy a red flag?', 'Every leveraged strategy has a worst case', ['Options are always guaranteed by law', 'Downside only applies to savings accounts', 'Regulators require that exact wording'], 'Real strategies have risks; denying them is a sign of a bad offer.')
];

module.exports = {unit: 75, tier: 'compact', status: 'complete', title: 'Options and Derivatives: Concepts and Risks', lessons, exam, sources: SRC};
