/* Unit 45: Trading Volume and Liquidity (compact tier, plain-language standard).
   Builds on Units 41–44 (order book, orders, spreads). Here: how much trades, and how easily you can get in and out.
   Facts checked 2026-12-11 against sources already verified for earlier units:
   - Market makers and exchanges provide places and quotes to trade (Investor.gov glossary: Market Maker; Stock Exchange).
   - Extended-hours trading has less liquidity and wider spreads (Investor.gov, Extended-Hours Trading).
   - Non-traded REITs are illiquid and can be hard to sell (Investor.gov, Investor Bulletin: Non-Traded REITs).
   - Stocks can lose value; returns are not guaranteed (Investor.gov, Stocks FAQs).
   Volume, average volume and liquidity measures are described in general terms with fictional numbers. */
const {pick} = require('./sources');
const {q, x, c, xc, chk} = require('./compact');
const SRC = pick('exchangeGloss', 'marketMaker', 'extHours', 'nonTradedReits', 'stocks');

const lessons = [
{
  title: 'What Volume Counts', level: 'Foundational', minutes: 5,
  objectives: ['Define trading volume.', 'Read daily volume figures.', 'Explain why each trade counts once.'],
  intro: 'Every quote screen shows a number called volume. It tells you how many shares changed hands, which is one of the simplest ways to see how busy a share is.',
  sections: [
    {h: 'Counting shares traded', blocks: [
      {p: '**Volume** is the number of shares traded in a period, usually a day. If one buyer buys 300 shares from one seller, volume rises by 300, not 600: each share traded is counted once, because every share bought is also a share sold. Volume says how much trading happened, not whether buyers or sellers “won.” Many screens also show volume for each minute or hour.'},
      {table: {head: ['Time', 'Trade', 'Volume so far'], rows: [['9:30', '300 shares', '300'], ['9:31', '1,200 shares', '1,500'], ['9:33', '500 shares', '2,000']]}}
    ]},
    {h: 'Shares versus dollars', blocks: [
      {p: 'A million shares of a $2 company is far less money than a million shares of a $300 company. **Dollar volume**, the shares traded times the price, lets you compare activity across shares fairly. A share with high dollar volume usually has many participants, tight spreads and deep order books. Low dollar volume often means fewer participants and higher trading costs. Checking both numbers gives a quick feel for how easily a share trades. Most quote screens and charts show volume, so this check takes only a moment.'},
      chk('Kito Foods traded 400,000 shares at about $25 today. What was the dollar volume?', '$10,000,000', ['$400,000', '$16,000', '$1,000,000,000'], ['That is the share count, not dollars.', 'That divides instead of multiplying.', 'That is a hundred times too large.'], 'Multiply shares by price: 400,000 × $25 = $10,000,000.')
    ]}
  ],
  terms: [['Volume', 'The number of shares traded in a period.'], ['Dollar volume', 'Shares traded times the price.'], ['Session', 'A trading period, such as a day.']],
  recap: ['Volume counts shares traded, once each.', 'Dollar volume compares activity fairly.', 'High dollar volume usually means easier trading.'],
  sources: [SRC.exchangeGloss, SRC.stocks],
  quiz: [
    q('F', 'concept', 'One buyer buys 500 shares from one seller. By how much does volume rise?', '500 shares', ['1,000 shares, counting both sides', '250 shares, split between them', 'Nothing until the day ends'], 'Each share traded is counted once, since every share bought was also sold.'),
    q('F', 'concept', 'Which number does volume measure?', 'Shares traded in a period', ['Shares the company has in issue', 'Number of people who own the share', 'Money the company earned that day'], 'Volume counts how many shares changed hands.'),
    c('A', '2,000,000 shares traded at about $8. What was the dollar volume?', 'product', [2000000, 8], 'usd', [250000, 2000008, 160000000], ok => `Multiply shares by price: 2,000,000 × $8 = ${ok}.`),
    c('A', 'Trades of 300, 1,200 and 500 shares happen. What is the volume?', 'sum', [300, 1200, 500], 'int', [1500, 4000, 1700], ok => `Add the shares traded: 300 + 1,200 + 500 = ${ok}.`),
    q('A', 'scenario', 'Share A trades 1M shares at $3; Share B trades 200,000 at $90. Which saw more money traded?', 'Share B', ['Share A, because more shares traded', 'Both saw exactly the same amount', 'It can’t be told without the spread'], 'B’s dollar volume is $18M versus A’s $3M.'),
    q('A', 'scenario', 'A share’s volume is very low today. What would you expect to see?', 'Wider spreads and thinner books', ['Tighter spreads than usual', 'A guaranteed price rise', 'A larger number of owners'], 'Fewer trades usually mean fewer competing orders.'),
    q('N', 'reasoning', 'Why doesn’t high volume show whether buyers or sellers won?', 'Every share bought was also sold', ['Volume only counts buyers', 'Volume figures are only reported a year later', 'Sellers are never counted at all'], 'Volume counts trades, which always have both sides.'),
    q('N', 'reasoning', 'Why compare dollar volume rather than share volume?', 'Share prices differ widely', ['Dollar volume is always smaller', 'Share counts are kept secret', 'Exchanges only publish dollars'], 'A share count means little without the price.')
  ]
},
{
  title: 'Normal and Unusual Volume', level: 'Foundational', minutes: 5,
  objectives: ['Use average volume as a baseline.', 'Calculate relative volume.', 'Spot unusual activity.'],
  intro: 'A single day’s volume means little on its own. Comparing it with a share’s usual level shows whether today is quiet, normal or unusually busy, and unusual activity often has a reason worth finding.',
  sections: [
    {h: 'Average volume', blocks: [
      {p: '**Average volume** is the typical number of shares traded per day over a recent stretch, such as the last 30 or 50 days. It sets a baseline. **Relative volume** compares today with that baseline: today’s volume divided by the average. A reading of 1 means a normal day; 3 means three times the usual trading.'},
      {table: {head: ['Share', 'Average volume', 'Today', 'Relative volume'], rows: [['Kestrel', '800,000', '2,400,000', '3.0'], ['Harbor', '1,500,000', '1,200,000', '0.8'], ['Lumo', '90,000', '450,000', '5.0']]}}
    ]},
    {h: 'Why unusual volume matters', blocks: [
      {p: 'High relative volume usually means something changed: results, news, an index change or a big investor trading. It does not tell you which way the price will go next, but it tells you many people are acting at once. Very low volume can mean a holiday, a quiet market or a share few investors follow. When you see unusual volume, look for the cause before drawing conclusions about the business.'},
      chk('Lumo usually trades 90,000 shares a day but traded 450,000 today. What should you do first?', 'Look for news or a cause', ['Buy at once, since volume is bullish', 'Sell at once, since volume is bearish', 'Ignore it, since volume never matters'], ['High volume doesn’t say which way prices go.', 'High volume can come with rises or falls.', 'Unusual volume often signals real news.'], 'Unusual activity is a prompt to find out what changed.')
    ]}
  ],
  terms: [['Average volume', 'Typical daily shares traded over a recent period.'], ['Relative volume', 'Today’s volume divided by the average.'], ['Unusual volume', 'Trading far above or below the usual level.']],
  recap: ['Average volume sets a baseline.', 'Relative volume compares today with normal.', 'Unusual volume is a prompt to look for a cause.'],
  sources: [SRC.exchangeGloss, SRC.stocks],
  quiz: [
    q('F', 'concept', 'What does a relative volume of 1 mean?', 'Today is a normal day for trading', ['Only one share traded all day', 'The price rose by exactly 1%', 'One buyer bought all the shares'], 'A ratio of 1 means today’s trading matches the recent average.'),
    q('F', 'concept', 'Which describes average volume?', 'Typical daily trading over recent weeks', ['The most shares ever traded in a day', 'The shares traded in the first minute', 'The number of shares a company owns'], 'It is a baseline for normal activity in that share.'),
    c('A', 'Average volume is 600,000 and today is 1,500,000. What is the relative volume?', 'ratio', [1500000, 600000], 'num1', [0.4, 900000, 2.1], ok => `Divide today by the average: 1,500,000 ÷ 600,000 = ${ok}.`),
    c('A', 'Volume over five days was 1.0M, 1.2M, 0.8M, 1.1M and 0.9M. What is the average?', 'weighted', [[[1, 1.0], [1, 1.2], [1, 0.8], [1, 1.1], [1, 0.9]]], 'num1', [5, 1.2, 0.8], ok => `Add the days and divide by five: 5.0M ÷ 5 = ${ok}M shares.`),
    q('A', 'scenario', 'A share trades at 4 times its normal volume with no obvious news. What is sensible?', 'Keep looking for a cause', ['Assume the price will rise', 'Assume the price will fall', 'Assume it is a data error'], 'Unusual volume often has a reason not yet obvious.'),
    q('A', 'scenario', 'Volume across the whole market is very low on the day after a holiday. What fits?', 'A quiet session, not company news', ['Every company had bad news', 'Prices are frozen by law', 'Shares have stopped existing'], 'Holidays and quiet periods lower volume broadly.'),
    q('N', 'reasoning', 'Why can’t high volume alone predict direction?', 'It can come with rises or falls', ['High volume always means rises', 'Volume is only reported weekly', 'High volume readings are always wrong by design'], 'Volume shows how much activity there was, not its direction.'),
    q('N', 'reasoning', 'Why use a baseline rather than a fixed number?', 'Each share has its own normal level', ['Every share trades the same amount', 'Baselines are required by law', 'Fixed numbers are simpler and never go out of date'], 'A busy day for one share is quiet for another.')
  ]
},
{
  title: 'Volume and Price Together', level: 'Applied', minutes: 6,
  objectives: ['Read volume alongside price moves.', 'Explain the idea of confirmation.', 'Avoid over-reading volume.'],
  intro: 'Analysts often look at volume together with price. A move on heavy volume involves many traders; a move on light volume involves few. That difference can say something about how widely a view is shared.',
  sections: [
    {h: 'Heavy and light moves', blocks: [
      {p: 'A price rise on heavy volume means many participants were willing to buy at higher prices. Analysts sometimes say the volume **confirms** the move. A rise on light volume means few took part; it may reflect little more than a lack of sellers. The same logic applies to falls: a fall on heavy volume shows broad selling, while a fall on light volume may simply reflect a lack of buyers on a quiet day.'},
      {table: {head: ['Price', 'Volume', 'Common reading'], rows: [['Up', 'Heavy', 'Broad buying'], ['Up', 'Light', 'Few buyers, little selling'], ['Down', 'Heavy', 'Broad selling'], ['Down', 'Light', 'Few sellers, little buying']]}}
    ]},
    {h: 'Don’t over-read it', blocks: [
      {p: 'These are rough tendencies, not rules. Heavy volume can come from a single fund rebalancing or an index change rather than new views about the company. Light volume on a holiday says little. Volume adds context to a price move; it doesn’t replace understanding the business or the news behind it. Treat it as one clue among several, never as a signal on its own.'},
      chk('A share rises 6% on five times its normal volume after strong results. Which reading fits best?', 'Many investors acted on the news', ['Few people noticed the results', 'The rise must reverse tomorrow', 'Volume proves the share is cheap'], ['Five times normal volume shows broad activity.', 'Volume says nothing certain about tomorrow.', 'Volume doesn’t measure value.'], 'Heavy volume with news shows a widely shared reaction.')
    ]}
  ],
  terms: [['Confirmation', 'When heavy volume accompanies a price move.'], ['Light volume', 'Trading well below the usual level.'], ['Context', 'Extra information that helps interpret a move.']],
  recap: ['Heavy volume shows broad participation.', 'Light-volume moves involve few traders.', 'Volume is context, not a rule.'],
  sources: [SRC.exchangeGloss, SRC.stocks],
  quiz: [
    q('F', 'concept', 'A price rise comes with heavy volume. What does that suggest?', 'Many participants were buying', ['Only one trader was involved', 'The price will rise again tomorrow', 'The company issued new shares'], 'Heavy volume means many participants were willing to buy higher.'),
    q('F', 'concept', 'What can a light-volume rise reflect?', 'A lack of sellers on a quiet day', ['A flood of new buyers arriving', 'A guaranteed long-term trend', 'A rule set by the exchange for quiet holiday sessions'], 'Few trades can move prices when little is offered.'),
    c('A', 'A share fell 4% on 3,200,000 shares; average is 800,000. What is the relative volume?', 'ratio', [3200000, 800000], 'num1', [0.3, 2400000, 3.2], ok => `Divide today by the average: 3,200,000 ÷ 800,000 = ${ok}.`),
    q('A', 'scenario', 'A share drifts up 1% on half its normal volume during a holiday week. What fits?', 'A quiet move with little meaning', ['A powerful new uptrend', 'Proof of strong demand', 'A sign of hidden fraud'], 'Light, holiday trading says little about the business or demand.'),
    q('A', 'scenario', 'Heavy volume appears on the day a share joins a major index, with no other news. Why?', 'Index funds buying the share', ['A sudden change in profits', 'A rise in the firm’s value', 'A pause in trading'], 'Index changes force index funds to buy or sell the share.'),
    c('A', 'Light-volume day: 150,000 shares versus 600,000 normal. What share of normal is that?', 'pctOf', [150000, 600000], 'pct1', [4, 400, 45], ok => `Divide today by normal: 150,000 ÷ 600,000 = ${ok}.`),
    q('N', 'reasoning', 'Why can heavy volume mislead about a company?', 'It may come from routine fund trading', ['Volume is always faked', 'Companies set volume', 'Heavy volume is illegal unless the company approves'], 'Rebalancing or index changes can cause heavy trading.'),
    q('N', 'reasoning', 'Why treat volume as one clue among several?', 'It adds context, not answers', ['It predicts prices exactly', 'It replaces company research', 'It is never useful for anything at all'], 'Volume helps interpret moves but not value.')
  ]
},
{
  title: 'What Liquidity Means', level: 'Foundational', minutes: 5,
  objectives: ['Define liquidity.', 'Link liquidity to spreads and depth.', 'Compare liquid and illiquid assets.'],
  intro: '**Liquidity** is how easily you can buy or sell something quickly, near its current price. Cash is perfectly liquid; a house is not. Shares sit in between, and some are far more liquid than others.',
  sections: [
    {h: 'Three signs of liquidity', blocks: [
      {p: 'A **liquid** investment has three features: you can trade quickly, the spread is narrow and your trade barely moves the price. Large, popular shares and broad funds are usually very liquid. An **illiquid** investment may take time to sell, have a wide spread or drop in price when you try to sell. Liquidity is not the same as quality: a great business can be illiquid, and a poor one can be very liquid.'},
      {table: {head: ['Asset', 'Speed', 'Spread', 'Price impact'], rows: [['Cash', 'Instant', 'None', 'None'], ['Large share', 'Seconds', 'Tight', 'Small'], ['Tiny share', 'Slow', 'Wide', 'Large'], ['House', 'Months', 'High costs', 'Large']]}}
    ]},
    {h: 'Why liquidity matters to you', blocks: [
      {p: 'If you may need money soon, liquidity matters a great deal: you don’t want to be forced to sell at a poor price. For money invested for decades, some illiquidity may be acceptable if the reward is high enough. The key is matching the liquidity of an investment to when you might need the money. Asking “how fast could I sell this, and at what cost?” before buying is a good habit.'},
      chk('Which of these is usually the most liquid?', 'A large, heavily traded share', ['A small share that trades rarely', 'A rental property', 'A collectible painting'], ['Rare trading makes selling slow and costly.', 'Property can take months to sell.', 'Art needs a buyer and often a dealer.'], 'Busy shares trade in seconds at tight spreads.')
    ]}
  ],
  terms: [['Liquidity', 'How easily something can be traded quickly near its price.'], ['Illiquid', 'Hard to sell quickly without a price cut.'], ['Price impact', 'How much your trade moves the price.']],
  recap: ['Liquidity means fast, cheap, low-impact trading.', 'Large shares and broad funds are usually liquid.', 'Match liquidity to when you need the money.'],
  sources: [SRC.marketMaker, SRC.stocks],
  quiz: [
    q('F', 'concept', 'Which definition fits liquidity?', 'How easily you can trade near the price', ['How profitable a company is each year', 'How much cash a company holds', 'How many shares a company has issued'], 'Liquidity is about how easily and cheaply you can trade.'),
    q('F', 'concept', 'Which is a sign of an illiquid share?', 'A wide spread and slow trading', ['A narrow spread and heavy trading', 'A high and steady dividend', 'A large, well-known company'], 'Illiquid shares are slow and costly to trade.'),
    q('A', 'scenario', 'Jo may need her money for a home deposit within a year. What should she favor?', 'Liquid investments', ['Assets that take months to sell', 'A tiny share that trades rarely', 'A long lock-up investment'], 'Money needed soon should be easy to reach.'),
    c('A', 'Selling an illiquid holding worth $20,000 costs 6% in price cuts. What do you receive?', 'product', [20000, 0.94], 'usd', [1200, 21200, 19400], ok => `Keep 94% of the value: $20,000 × 0.94 = ${ok}.`),
    q('A', 'scenario', 'A strong small business has shares that trade rarely. What is true?', 'It can be good but illiquid', ['It must be a poor business', 'It must be liquid if strong', 'It can’t be bought at all'], 'Quality and liquidity are different things.'),
    c('A', 'Selling costs 0.05% on a $20,000 liquid share holding. How much is that?', 'share', [20000, 0.05], 'usd', [1000, 100, 1], ok => `Take 0.05% of the value: 0.05% × $20,000 = ${ok}.`),
    q('N', 'reasoning', 'Why might a long-term investor accept some illiquidity?', 'For a higher expected reward', ['Illiquid assets never fall', 'Illiquidity removes all risk', 'Liquid assets are banned for long-term investors'], 'Long horizons can tolerate slow selling if paid for it.'),
    q('N', 'reasoning', 'Why isn’t liquidity the same as quality?', 'A great firm can still trade rarely', ['Liquid shares always rise', 'Quality firms can’t be traded', 'Illiquid firms have no real value to their owners'], 'Ease of trading says nothing about the business.')
  ]
},
{
  title: 'Measuring Liquidity', level: 'Applied', minutes: 6,
  objectives: ['Use dollar volume and spread as measures.', 'Estimate days to exit a position.', 'Size positions to liquidity.'],
  intro: 'You can’t see liquidity directly, but a few simple numbers capture it well enough: dollar volume, the spread and how long it would take to sell your position without dominating trading.',
  sections: [
    {h: 'Simple measures', blocks: [
      {p: 'Higher **average dollar volume** usually means more liquidity. A tight **percentage spread** means cheap trading. Depth in the order book shows how much can trade near the current price. A practical test is **days to exit**: divide your position size by a modest slice of normal daily volume, such as 10%. If selling would take many days, the position is large relative to the share’s liquidity.'},
      {table: {head: ['Share', 'Average daily volume', 'Your shares', 'Days at 10% of volume'], rows: [['Large', '5,000,000', '2,000', '0.004'], ['Small', '40,000', '20,000', '5'], ['Tiny', '5,000', '20,000', '40']]}}
    ]},
    {h: 'Sizing to liquidity', blocks: [
      {p: 'Professional investors often cap positions so they could exit within a few days without moving the price much. For most individual investors in large shares and funds, this is rarely a problem. It becomes important in small, thinly traded shares, where even a modest position can take days to sell. The smaller the share’s trading, the smaller your position should usually be. Checking this before you buy is far easier than discovering it when you need to sell.'},
      chk('You own 20,000 shares of a share trading 5,000 a day. At 10% of daily volume, how many days to exit?', '40 days', ['4 days', '0.4 days', '400 days'], ['That uses 100% of volume, not 10%.', 'That divides the wrong way.', 'That is ten times too long.'], '10% of 5,000 is 500 a day; 20,000 ÷ 500 = 40 days.')
    ]}
  ],
  terms: [['Average dollar volume', 'Typical daily value of shares traded.'], ['Days to exit', 'Days needed to sell a position at a modest share of volume.'], ['Position size', 'How many shares or how much money you hold in one investment.']],
  recap: ['Dollar volume, spread and depth measure liquidity.', 'Days to exit shows how big a position is.', 'Smaller trading means smaller positions.'],
  sources: [SRC.marketMaker, SRC.exchangeGloss],
  quiz: [
    q('F', 'concept', 'Which number usually signals more liquidity?', 'Higher average dollar volume', ['A wider percentage spread', 'Fewer shares traded each day', 'A higher share price alone'], 'More money trading means easier trading.'),
    q('F', 'concept', 'What does “days to exit” estimate?', 'Time to sell without dominating trading', ['Days until the next dividend', 'Days until results are reported', 'Time left before the market closes'], 'It compares your position with normal volume.'),
    c('A', 'A share trades 60,000 a day. You own 30,000 and sell at 10% of volume. How many days?', 'ratio', [30000, 6000], 'num1', [0.5, 50, 0.2], ok => `10% of 60,000 is 6,000 a day; 30,000 ÷ 6,000 = ${ok} days.`),
    c('A', 'Average volume is 250,000 shares at $12. What is the average dollar volume?', 'product', [250000, 12], 'usd', [20833, 250012, 30000000], ok => `Multiply shares by price: 250,000 × $12 = ${ok}.`),
    q('A', 'scenario', 'Your position would take 30 days to exit at 10% of volume. What does that suggest?', 'It is large for the share’s liquidity', ['It is tiny and easy to sell', 'It must be sold at once', 'Liquidity is not a concern'], 'A long exit time means the position is big relative to trading.'),
    q('A', 'scenario', 'You hold 50 shares of a giant company trading millions a day. Is liquidity a concern?', 'Rarely, for a position that small', ['Yes, it may take weeks to sell', 'Yes, giant firms are illiquid', 'It can’t be known'], 'A tiny position in a busy share exits at once.'),
    q('N', 'reasoning', 'Why use only a slice of daily volume to estimate exit time?', 'Selling more could move the price', ['Rules ban selling more', 'Volume is always overstated', 'Brokers cap all orders at 10% of a day’s volume'], 'Dominating trading pushes the price against you.'),
    q('N', 'reasoning', 'Why should positions in thin shares be smaller?', 'They take longer to sell', ['Thin shares always fall', 'Thin shares pay no dividends', 'Small positions earn more'], 'Smaller positions keep exit times reasonable.')
  ]
},
{
  title: 'Illiquid Investments', level: 'Applied', minutes: 6,
  objectives: ['Recognize common illiquid investments.', 'Explain the costs of illiquidity.', 'Ask the right questions before buying.'],
  intro: 'Some investments are hard to sell by design or by nature: tiny shares, some bonds, private businesses and products like non-traded REITs. They can play a role, but only if you understand the trade-off.',
  sections: [
    {h: 'Examples', blocks: [
      {p: 'Very small shares, especially those traded off the major exchanges, may trade only a few times a day. Some bonds trade rarely, so prices are less clear. **Non-traded REITs** are real estate products that are not listed on an exchange; regulators warn they can be very hard to sell and may limit how much investors can redeem. Private investments may lock up money for years.'},
      {table: {head: ['Investment', 'Why it can be illiquid'], rows: [['Tiny share', 'Few traders, wide spreads'], ['Rarely traded bond', 'No regular market'], ['Non-traded REIT', 'Not listed; limited redemptions'], ['Private business stake', 'No public market at all']]}}
    ]},
    {h: 'The costs of illiquidity', blocks: [
      {p: 'Illiquidity costs you in three ways: wider spreads and price cuts when you sell, uncertainty about what the investment is really worth, and the risk of being unable to get money out when you need it. Some investors accept these costs for a higher expected return. Before buying, ask: How would I sell this? How long might it take? What might it cost? What if I needed the money suddenly?'},
      chk('A product pays steady income but allows only small redemptions each quarter. What is the main risk?', 'You may not get money out when needed', ['It will always pay more than shares', 'It can be sold instantly at full value', 'It carries no risk because it is not traded'], ['Promised income isn’t guaranteed to beat shares.', 'Limits on redemption prevent instant sales.', 'Not being traded hides price moves; it doesn’t remove risk.'], 'Redemption limits can trap money when you need it.')
    ]}
  ],
  terms: [['Non-traded REIT', 'A real estate product not listed on an exchange.'], ['Redemption limit', 'A cap on how much investors can take out.'], ['Lock-up', 'A period when money can’t be withdrawn.']],
  recap: ['Some investments are hard to sell.', 'Illiquidity costs price, certainty and access.', 'Ask how, how fast and at what cost you could sell.'],
  sources: [SRC.nonTradedReits, SRC.stocks],
  quiz: [
    q('F', 'concept', 'Which product do regulators warn can be very hard to sell?', 'A non-traded REIT', ['A large, listed index fund', 'A share in a giant company', 'An insured bank savings account'], 'Non-traded REITs aren’t listed and may limit redemptions.'),
    q('F', 'concept', 'Which describes a lock-up period?', 'A time when money can’t be withdrawn', ['A pause in trading for one share', 'A limit on the price of an order', 'A day when markets are closed'], 'Lock-ups prevent withdrawals for a set time.'),
    c('A', 'You may redeem 5% of a $40,000 holding each quarter. How much per quarter?', 'share', [40000, 5], 'usd', [200, 8000, 38000], ok => `Take 5% of the holding: 5% × $40,000 = ${ok}.`),
    q('A', 'scenario', 'An adviser says a product is “safe because its price never moves.” What should you consider?', 'It may just not be traded', ['It must have no risk', 'It must be liquid', 'Its value is guaranteed'], 'A missing market price can hide changes in value.'),
    c('A', 'Selling a rarely traded bond worth $10,000 costs 3% in price. How much is that cost?', 'share', [10000, 3], 'usd', [3000, 30, 9700], ok => `Take 3% of the value: 3% × $10,000 = ${ok}.`),
    q('A', 'scenario', 'Before buying an illiquid product, what should you ask first?', 'How and how fast could I sell it?', ['What colour is the brochure?', 'Who else has bought it?', 'How old is the salesperson?'], 'Exit routes decide whether you can get money back.'),
    q('N', 'reasoning', 'Why can illiquid investments hide risk?', 'Prices aren’t updated by trading', ['They never lose value', 'Regulators guarantee them', 'They trade every second on major exchanges'], 'Without trades, losses may not show until a sale.'),
    q('N', 'reasoning', 'Why might investors accept illiquidity?', 'For a higher expected return', ['Because it removes risk', 'Because it is required', 'Because illiquid products are always cheaper to own'], 'Some accept slow exits in exchange for more potential reward.')
  ]
},
{
  title: 'When Liquidity Disappears', level: 'Applied', minutes: 6,
  objectives: ['Explain why liquidity can vanish in stress.', 'Describe effects on spreads and prices.', 'Plan for low-liquidity moments.'],
  intro: 'Liquidity is not fixed. In calm markets it feels endless; in a panic it can shrink quickly, just when many people want to sell. Understanding this helps you plan ahead rather than react.',
  sections: [
    {h: 'Stress and liquidity', blocks: [
      {p: 'In a sudden market fall, market makers face more risk and may widen their quotes or step back. Buyers become cautious and wait. At the same time, many investors want to sell. The result: spreads widen, order books thin and prices can drop sharply on modest selling. Investments that seemed easy to sell can suddenly become costly to exit.'},
      {table: {head: ['', 'Calm market', 'Stressed market'], rows: [['Spread', 'Tight', 'Much wider'], ['Depth', 'Deep', 'Thin'], ['Price impact', 'Small', 'Large'], ['Sellers', 'Balanced', 'Many more than buyers']]}}
    ]},
    {h: 'Planning ahead', blocks: [
      {p: 'The best protection is preparation. Keep money you may need soon in very liquid, stable places. Avoid positions so large that selling in a panic would be costly. Have a plan for what you will and won’t do in a sharp fall, so you are not forced to sell into thin markets. Market-wide pauses called circuit breakers also exist to slow extreme falls, giving everyone time to think.'},
      chk('A sharp fall hits and spreads widen sharply. You don’t need the money for years. What fits best?', 'Avoid forced selling and follow your plan', ['Sell everything at once with market orders', 'Borrow money to buy as much as possible', 'Move everything into tiny, rarely traded shares'], ['Market orders in thin markets fill at poor prices.', 'Borrowing adds risk at a stressful time.', 'That would make liquidity even worse.'], 'With no need for cash, you can avoid selling into thin markets.')
    ]}
  ],
  terms: [['Liquidity crunch', 'A sudden shortage of buyers and quotes.'], ['Forced selling', 'Selling because you must, not because you choose to.'], ['Circuit breaker', 'A market-wide pause after a very large fall.']],
  recap: ['Liquidity can shrink in a panic.', 'Spreads widen and prices drop on modest selling.', 'Prepare so you aren’t forced to sell.'],
  sources: [SRC.marketMaker, SRC.stocks],
  quiz: [
    q('F', 'concept', 'What often happens to spreads in a sudden market fall?', 'They widen sharply', ['They shrink to nothing', 'They stay exactly the same', 'They turn into fees'], 'Market makers widen quotes as risk rises.'),
    q('F', 'concept', 'What is forced selling?', 'Selling because you must', ['Selling at a planned target', 'Selling to rebalance calmly', 'Selling after careful study'], 'Forced sellers can’t wait for better prices.'),
    c('A', 'A $0.02 spread widens to $0.50 in a panic. How many times wider?', 'ratio', [0.5, 0.02], 'num1', [0.48, 2.5, 10], ok => `Divide the panic spread by the calm one: 0.50 ÷ 0.02 = ${ok} times.`),
    q('A', 'scenario', 'Sam keeps his house deposit in a volatile small share. A panic hits. What is the risk?', 'He may have to sell at a poor price', ['He will profit from the panic', 'His share can’t fall', 'Spreads will shrink'], 'Money needed soon in illiquid holdings risks forced sales.'),
    c('A', 'Selling $15,000 in a panic costs 4% more than usual. What is the extra cost?', 'share', [15000, 4], 'usd', [6000, 14400, 60], ok => `Take 4% of the amount: 4% × $15,000 = ${ok}.`),
    q('A', 'scenario', 'Which preparation best avoids forced selling?', 'Keeping near-term money in liquid places', ['Holding all money in one share', 'Borrowing to invest more', 'Ignoring liquidity entirely'], 'Liquid reserves mean you can wait out a panic.'),
    q('N', 'reasoning', 'Why does liquidity vanish when it is most needed?', 'Many sell while buyers step back', ['Exchanges close in panics', 'Shares stop existing', 'Prices are frozen at the previous day’s close'], 'Imbalanced selling meets fewer buyers and quotes.'),
    q('N', 'reasoning', 'Why do circuit breakers exist?', 'To slow extreme falls', ['To guarantee prices', 'To stop all selling for good', 'To raise fees'], 'Pauses give investors time to absorb information and calm down.')
  ]
},
{
  title: 'Volume on a Chart', level: 'Applied', minutes: 5,
  objectives: ['Read volume bars beneath a price chart.', 'Spot volume spikes.', 'Link spikes to events.'],
  intro: 'Most price charts show volume as bars along the bottom, one bar per period. Reading those bars alongside price helps you see when activity jumped and what might have caused it.',
  sections: [
    {h: 'Volume bars', blocks: [
      {p: 'Each **volume bar** shows how many shares traded in that period, such as a day. Taller bars mean more trading. Some charts colour bars to match whether the price rose or fell that period. A **volume spike**, a bar far taller than its neighbours, marks a burst of activity. Lining spikes up with the price line above often reveals results days, news or big index changes.'},
      {table: {head: ['Day', 'Price change', 'Volume bar'], rows: [['Mon', '+0.3%', 'Normal'], ['Tue', '−0.2%', 'Normal'], ['Wed', '+7.5%', 'Spike, 4× normal'], ['Thu', '+0.8%', 'Above normal']]}}
    ]},
    {h: 'Reading the story', blocks: [
      {p: 'In the table, Wednesday’s jump came with a volume spike, suggesting a widely noticed event, perhaps results. Thursday’s smaller rise on above-normal volume suggests continued interest. When you study a chart, ask: where are the spikes, what happened on those days and did the price hold its move afterwards? TradeQuest’s charts let you practise this with fictional news and prices.'},
      chk('A chart shows a volume spike on the day a share fell 9%. What is the best next step?', 'Find the news from that day', ['Assume the fall was random', 'Assume it will fall 9% again', 'Ignore spikes on falling days'], ['A spike suggests a real event, not randomness.', 'Past moves don’t repeat by rule.', 'Spikes on falls matter as much as on rises.'], 'A spike marks an event worth understanding.')
    ]}
  ],
  terms: [['Volume bar', 'A chart bar showing shares traded in a period.'], ['Volume spike', 'A bar far taller than its neighbours.'], ['Event day', 'A day with news, results or another trigger.']],
  recap: ['Volume bars sit under the price chart.', 'Spikes mark bursts of activity, often on news or results days.', 'Match spikes to events.'],
  sources: [SRC.exchangeGloss, SRC.stocks],
  quiz: [
    q('F', 'concept', 'What does a taller volume bar mean?', 'More shares traded that period', ['The price rose more that day', 'The company earned more that day', 'The spread was wider that day'], 'Bar height shows how many shares traded in that period.'),
    q('F', 'concept', 'Which describes a volume spike?', 'A bar far taller than nearby bars', ['A bar exactly matching the average', 'A gap in the price line', 'A day with no trading'], 'Spikes mark bursts of activity, often on news or results days.'),
    c('A', 'A spike shows 4,800,000 shares versus 1,200,000 normal. How many times normal?', 'ratio', [4800000, 1200000], 'num1', [0.3, 3600000, 6], ok => `Divide the spike by normal: 4,800,000 ÷ 1,200,000 = ${ok} times.`),
    q('A', 'scenario', 'A share jumped on a spike, then held its gain on above-normal volume for days. What fits?', 'Continued interest after an event', ['A data error on the chart', 'A sign the jump was meaningless', 'A sign trading stopped'], 'Sustained volume suggests ongoing interest.'),
    q('A', 'scenario', 'Volume bars are flat and low for weeks while price drifts sideways. What fits?', 'A quiet period with little news', ['A hidden crash under way', 'A guaranteed breakout', 'A trading halt'], 'Low, steady volume suggests little is changing.'),
    c('A', 'Volume over four days was 1.0M, 1.1M, 4.4M and 1.5M. What was the total?', 'sum', [1, 1.1, 4.4, 1.5], 'num1', [7, 4.4, 2], ok => `Add the four days: 1.0 + 1.1 + 4.4 + 1.5 = ${ok} million shares.`),
    q('N', 'reasoning', 'Why line spikes up with the price chart?', 'To link activity to events', ['To change the price', 'To predict exact prices', 'To lower the trading costs on future orders'], 'Seeing both together tells the story of a move.'),
    q('N', 'reasoning', 'Why ask whether a price held its move after a spike?', 'It shows if interest lasted', ['It sets the next spike', 'It changes past volume', 'It guarantees a further rise over the next week'], 'Lasting moves suggest a durable change in views.')
  ]
},
{
  title: 'Liquidity and Fund Choices', level: 'Applied', minutes: 5,
  objectives: ['Distinguish a fund’s liquidity from its holdings’.', 'Choose liquid funds for short horizons.', 'Spot liquidity mismatches.'],
  intro: 'A fund can look liquid because it trades easily, while the things it owns are not. Knowing the difference matters most when markets are stressed and many investors want out at once.',
  sections: [
    {h: 'Two layers', blocks: [
      {p: 'An ETF that trades millions of shares a day is easy to buy and sell on the exchange. But if it holds hard-to-trade assets, such as small company shares or rarely traded bonds, the fund itself may struggle to sell them in a panic. Its market price can then move away from the value of its holdings for a time. Funds holding large, busy shares avoid most of this problem.'},
      {table: {head: ['Fund type', 'Fund trading', 'Holdings’ liquidity'], rows: [['Large-company index ETF', 'Very easy', 'High'], ['Small-company ETF', 'Easy', 'Lower'], ['Niche bond ETF', 'Easy', 'Can be low in stress']]}}
    ]},
    {h: 'Matching to your needs', blocks: [
      {p: 'For money you may need soon, prefer funds whose holdings are themselves liquid and stable. For long-term money, holding less liquid assets through a fund can be reasonable, as long as you can wait out periods of stress. A **liquidity mismatch** occurs when a product promises easy access to money invested in hard-to-sell assets; that promise can be tested in a crisis.'},
      chk('A fund offers daily withdrawals but holds mostly rarely traded loans. What is this called?', 'A liquidity mismatch', ['A perfectly balanced fund', 'A guaranteed income product', 'A deep order book'], ['Daily access and illiquid assets don’t balance.', 'No product can guarantee that combination.', 'Order book depth is a separate idea.'], 'Easy access promised on hard-to-sell assets is a mismatch.')
    ]}
  ],
  terms: [['Liquidity mismatch', 'Promising easy access to money in hard-to-sell assets.'], ['Holdings', 'The investments a fund owns.'], ['Fund liquidity', 'How easily the fund’s own shares trade.']],
  recap: ['A fund’s trading and its holdings can differ.', 'Short-term money suits funds with liquid holdings.', 'Watch for liquidity mismatches.'],
  sources: [SRC.marketMaker, SRC.nonTradedReits],
  quiz: [
    q('F', 'concept', 'Which is true about an ETF’s liquidity?', 'It depends on its holdings as well', ['It depends only on its ticker', 'It is always identical to cash', 'It can never change over time'], 'Both the fund’s own trading and its holdings’ liquidity matter.'),
    q('F', 'concept', 'What is a liquidity mismatch?', 'Easy access promised on hard-to-sell assets', ['A fund that holds only cash', 'Two funds with the same holdings', 'A fund that has no investors'], 'The promise of access may not match the assets.'),
    c('A', 'An ETF trades at $49.20 while its holdings are worth $50.00 per share. What is the gap?', 'pctChange', [50, 49.2], 'pct1', [0.8, -0.8, 1.6], ok => `Change divided by holdings’ value: (49.20 − 50.00) ÷ 50.00 = ${ok}.`),
    q('A', 'scenario', 'You need money in six months. Which fund fits best?', 'One holding large, busy shares or cash-like assets', ['One holding rarely traded loans', 'One with a long lock-up', 'One holding tiny private firms'], 'Short horizons need liquid, stable holdings you can sell easily.'),
    q('A', 'scenario', 'In a panic, a niche bond ETF trades well below its holdings’ value. Why?', 'Its holdings are hard to sell quickly', ['The ETF was delisted', 'Bonds stopped paying interest', 'The fund has no holdings'], 'Hard-to-trade holdings can leave the fund price lagging.'),
    c('A', 'A fund lets investors withdraw 2% of assets a month. How much of $5,000,000 is that?', 'share', [5000000, 2], 'usd', [10000, 1000000, 4900000], ok => `Take 2% of assets: 2% × $5,000,000 = ${ok}.`),
    q('N', 'reasoning', 'Why can a fund look liquid but not be?', 'Its shares trade easily but its assets don’t', ['Funds are never liquid', 'Holdings never matter', 'All funds hold only cash, so they are always liquid'], 'The fund’s shares and its holdings are two layers that can differ.'),
    q('N', 'reasoning', 'Why are mismatches tested in a crisis?', 'Many investors want out at once', ['Crises raise all prices', 'Funds close every crisis', 'Assets automatically turn into cash at full value'], 'Mass withdrawals force sales of hard-to-sell assets.')
  ]
},
{
  title: 'Putting Volume and Liquidity to Work', level: 'Applied', minutes: 6,
  objectives: ['Apply a liquidity checklist before buying.', 'Use volume to read moves.', 'Practice on the simulated market.'],
  intro: 'This lesson turns the unit into a routine. Before buying, check liquidity; when a price moves, check volume. Both take seconds and prevent costly surprises.',
  sections: [
    {h: 'Before buying', blocks: [
      {p: 'Ask: (1) What is the average dollar volume? (2) What is the typical spread in percent? (3) How many days would it take to exit my position at a modest slice of volume? (4) When might I need this money? (5) In a panic, could I hold rather than sell? If any answer worries you, choose a smaller position or a more liquid alternative.'},
      {table: {head: ['Question', 'Comfortable', 'Warning'], rows: [['Dollar volume', 'Large', 'Tiny'], ['Spread', 'Tight', 'Wide'], ['Days to exit', 'Under a day', 'Many days'], ['Need for money', 'Years away', 'Soon']]}}
    ]},
    {h: 'When prices move', blocks: [
      {p: 'When a price jumps or drops, check relative volume and look for the cause. Heavy volume with news suggests a widely shared reaction; light volume suggests a quieter, less meaningful move. In TradeQuest’s simulated market, fictional companies differ in how actively they trade. Practise noting volume beside each price move in your trade journal and see how often it helps explain what happened.'},
      chk('A small share you like trades $50,000 a day. You plan to invest $40,000. What does the checklist suggest?', 'Choose a much smaller position', ['Invest it all at once with a market order', 'Invest more, since volume is irrelevant', 'Borrow to invest a larger amount'], ['A market order this size would move the price a lot.', 'Volume matters a great deal at this size.', 'Borrowing makes an illiquid bet riskier.'], 'Your order is 80% of a day’s trading, far too large.')
    ]}
  ],
  terms: [['Liquidity checklist', 'Questions to ask about trading ease before buying.'], ['Relative volume', 'Today’s volume compared with normal.'], ['Trade journal', 'A written log of trades, reasons and results.']],
  recap: ['Check dollar volume, spread and exit time first.', 'Match liquidity to when you need money.', 'Read moves with relative volume.'],
  sources: [SRC.exchangeGloss, SRC.marketMaker],
  quiz: [
    q('F', 'concept', 'Which check comes before buying in the checklist?', 'Average dollar volume', ['Tomorrow’s likely price', 'The company’s logo design', 'What friends are buying now'], 'Dollar volume is the first liquidity check.'),
    q('F', 'concept', 'When a price jumps, what should you check alongside it?', 'Relative volume and the cause', ['Only the size of the jump', 'Only the share’s ticker', 'Only last year’s dividend'], 'Volume and cause help interpret the move.'),
    c('A', 'You plan $40,000 in a share trading $50,000 a day. What share of daily trading is that?', 'pctOf', [40000, 50000], 'pct1', [125, 8, 0.8], ok => `Divide your order by daily dollar volume: $40,000 ÷ $50,000 = ${ok}.`),
    c('A', 'Spread $0.06 on a $3.00 share. What is the percentage spread?', 'pctOf', [0.06, 3], 'pct1', [0.06, 20, 0.2], ok => `Divide the spread by the price: $0.06 ÷ $3.00 = ${ok}.`),
    q('A', 'scenario', 'A share drops 5% on light volume with no news. What reading fits best?', 'A quiet, less meaningful move', ['A broad, decisive sell-off', 'Certain fraud at the company', 'A guaranteed rebound'], 'Light volume suggests few participants and a less meaningful move.'),
    q('A', 'scenario', 'You need money in three months. The checklist flags long exit time. What fits?', 'Choose a more liquid alternative', ['Buy anyway and hope', 'Double the position', 'Ignore the checklist, since it is only a guide'], 'Near-term money needs easy, low-cost exits.'),
    q('N', 'reasoning', 'Why ask whether you could hold in a panic?', 'Liquidity can vanish when you need it', ['Panics never happen', 'Holding is banned', 'Prices always rise during panics, so holding is easy'], 'If you can hold, you avoid selling into thin markets.'),
    q('N', 'reasoning', 'Why record volume beside price moves in a journal?', 'It shows how often volume explains moves', ['It changes future volume', 'It is required by brokers', 'It removes the risk from every future trade'], 'Recording builds judgment about when volume matters.')
  ]
}
];

const exam = [
  x(1, 'F', 'concept', 'A trade of 1,000 shares happens. How much does volume rise?', '1,000 shares', ['2,000 shares', '500 shares', 'It doesn’t rise'], 'Each share traded is counted once, since every share bought was also sold.'),
  xc(1, 'A', '750,000 shares traded at about $40. What was the dollar volume?', 'product', [750000, 40], 'usd', [18750, 750040, 3000000], ok => `Multiply shares by price: 750,000 × $40 = ${ok}.`),
  xc(2, 'A', 'Average volume is 400,000 and today is 2,000,000. What is relative volume?', 'ratio', [2000000, 400000], 'num1', [0.2, 1600000, 2.4], ok => `Divide today by the average: 2,000,000 ÷ 400,000 = ${ok}.`),
  x(2, 'N', 'reasoning', 'Why is unusual volume a prompt to look for a cause?', 'Something has often changed', ['It always means a rise', 'It always means a fall', 'It is always an error in the exchange’s data'], 'Bursts of trading usually follow news or events.'),
  x(3, 'A', 'scenario', 'A share rises on heavy volume after results. What does that suggest?', 'Broad buying on the news', ['Few people noticed', 'A certain reversal', 'A data error by the exchange’s reporting system'], 'Heavy volume shows many participants acted.'),
  x(3, 'N', 'reasoning', 'Why can heavy volume mislead about a company’s prospects?', 'Routine fund trading can cause it', ['Volume is always fake', 'Companies set volume', 'Heavy volume is banned'], 'Index changes and rebalancing create heavy trading too.'),
  x(4, 'F', 'concept', 'Which three features mark a liquid investment?', 'Fast trading, tight spread, low impact', ['High price, high dividend, big brand', 'Slow trading, wide spread, big impact', 'Low price, few owners, rare trades'], 'Liquidity is speed, low cost and little price impact.'),
  x(4, 'A', 'scenario', 'Money is needed within a year. What should you favor?', 'Liquid investments', ['Long lock-ups', 'Rarely traded shares', 'Private stakes'], 'Near-term money should be easy to reach.'),
  xc(5, 'A', 'A share trades 80,000 a day. You own 24,000 and sell at 10% of volume. How many days?', 'ratio', [24000, 8000], 'num1', [0.3, 30, 0.1], ok => `10% of 80,000 is 8,000; 24,000 ÷ 8,000 = ${ok} days.`),
  x(5, 'N', 'reasoning', 'Why keep positions small in thinly traded shares?', 'Exiting would take longer', ['Thin shares always fall', 'Small positions earn more', 'Thin shares pay no tax, so they need no limits'], 'Smaller positions keep exit times reasonable.'),
  x(6, 'F', 'concept', 'Which product is not listed and may limit redemptions?', 'A non-traded REIT', ['A large index ETF', 'A giant company share', 'A bank savings account'], 'Regulators warn non-traded REITs can be hard to sell.'),
  x(6, 'N', 'reasoning', 'Why can a price that “never moves” hide risk?', 'It may simply not be traded', ['It means no risk', 'It is guaranteed', 'It trades every second at a fixed, official price'], 'Without trades, value changes may not show.'),
  x(7, 'F', 'concept', 'What happens to order books in a panic?', 'They thin out', ['They deepen', 'They close for good', 'They stay the same'], 'Buyers and market makers step back, leaving fewer waiting orders.'),
  xc(7, 'A', 'A spread of $0.03 widens to $0.60 in a panic. How many times wider?', 'ratio', [0.6, 0.03], 'num1', [0.57, 2, 1.8], ok => `Divide the panic spread by the calm one: 0.60 ÷ 0.03 = ${ok} times.`),
  x(8, 'F', 'concept', 'Where are volume bars usually shown?', 'Below the price chart', ['In the company’s report', 'Beside the order button', 'On the share certificate'], 'Volume bars sit along the bottom of price charts.'),
  x(8, 'A', 'scenario', 'A volume spike appears on a day the price fell sharply. What next?', 'Find what happened that day', ['Assume it was random', 'Ignore it', 'Buy at once before the price recovers'], 'Spikes usually mark events worth understanding.'),
  x(9, 'A', 'scenario', 'A fund offers daily access but holds hard-to-sell loans. What is this?', 'A liquidity mismatch', ['A perfect balance', 'A guaranteed fund', 'A cash fund with guaranteed daily prices'], 'Easy access on illiquid assets can fail in stress.'),
  x(9, 'N', 'reasoning', 'Why can a fund’s price lag its holdings in a panic?', 'Its holdings are hard to sell', ['It was delisted', 'Funds have no holdings', 'Prices are fixed by the fund’s managers each day'], 'Illiquid holdings slow the fund’s ability to sell.'),
  xc(10, 'A', 'You plan $30,000 in a share trading $60,000 a day. What share of daily trading is that?', 'pctOf', [30000, 60000], 'pct1', [200, 5, 0.5], ok => `Divide your order by daily dollar volume: $30,000 ÷ $60,000 = ${ok}.`),
  x(10, 'N', 'reasoning', 'Why check liquidity before buying, not after?', 'Exits are hardest when you need them', ['Liquidity never changes', 'Buying fixes liquidity', 'Checks after buying lower the price you paid'], 'Knowing the exit in advance avoids forced, costly sales.')
];

module.exports = {unit: 44, tier: 'compact', status: 'complete', title: 'Trading Volume and Liquidity', lessons, exam, sources: SRC};
