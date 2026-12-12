/* Unit 42: Supply, Demand, and Market Sentiment (compact tier, plain-language standard).
   Builds on Unit 41: a price is where eager buyers and sellers meet. This unit looks at what makes them eager.
   Facts checked 2026-12-11 against sources already verified for earlier units:
   - Share prices rise and fall and returns are not guaranteed (Investor.gov, Stocks FAQs).
   - New shares can be issued in an offering such as an IPO (Investor.gov, Investing in an IPO).
   - A stock split changes the number of shares but not the company's total value (Investor.gov glossary: Stock Splits).
   - Higher risk can mean higher potential return and higher potential loss (Investor.gov, Risk and return).
   Source gap: no primary source in the library covers investor sentiment, breadth or bubbles. These are taught
   as general ideas with fictional numbers only; no named sentiment index, survey or historic crash figure is quoted. */
const {pick} = require('./sources');
const {q, x, c, xc, chk} = require('./compact');
const SRC = pick('stocks', 'risk', 'ipo', 'stockSplits');

const lessons = [
{
  title: 'Supply and Demand for Shares', level: 'Foundational', minutes: 5,
  objectives: ['Apply supply and demand to shares.', 'Explain why the share count is fixed day to day.', 'Link demand shifts to price moves.'],
  intro: 'Shares follow the same basic rule as concert tickets or houses: when more people want something that is in short supply, its price tends to rise. This lesson applies that rule to the stock market.',
  sections: [
    {h: 'A fixed number of shares', blocks: [
      {p: 'On any given day, a company has a set number of shares in issue. That number changes only when the company sells new shares, buys some back or splits them, which happens rarely. So in the short run, the **supply** of shares is almost fixed, and the price must do the work of matching buyers with sellers.'},
      {p: 'If more investors want to own the shares, and current owners are reluctant to sell, buyers must offer higher prices to tempt sellers. If owners rush to sell and few want to buy, sellers must accept lower prices. The price settles where the two sides are willing to trade.'},
      {table: {head: ['Situation', 'Demand', 'Likely price'], rows: [['Good news, owners hold on', 'Rising', 'Up'], ['Bad news, owners rush to sell', 'Falling', 'Down'], ['No change in views', 'Steady', 'Small moves']]}}
    ]},
    {h: 'What shifts demand', blocks: [
      {p: '**Demand** for a share rises when investors expect better profits, when safer assets pay less, or when the mood turns hopeful. It falls when profits look weaker, when rates on bonds and savings rise, or when fear spreads. Each of these changes how much people are willing to pay today for a slice of the business.'},
      chk('Kestrel Robotics wins a big contract, and few owners want to sell. What is the likely effect?', 'Buyers bid the price higher', ['The price stays fixed by the exchange', 'The company must issue new shares at once', 'Sellers lower their asking prices to clear stock'], ['Exchanges match orders; they don’t fix prices.', 'Issuing shares is a company decision, not automatic.', 'Reluctant sellers raise, not lower, their asking prices.'], 'More demand with little supply pushes the price up.')
    ]}
  ],
  terms: [['Supply', 'The shares owners are willing to sell at each price.'], ['Demand', 'The shares buyers want at each price.'], ['Shares in issue', 'The total number of shares a company has sold to investors.']],
  recap: ['Share supply is nearly fixed day to day.', 'Rising demand pushes prices up.', 'Falling demand pushes prices down.'],
  sources: [SRC.stocks, SRC.risk],
  quiz: [
    q('F', 'concept', 'Why is the supply of a company’s shares nearly fixed day to day?', 'New issues and buybacks happen rarely', ['Exchanges cap how many shares can trade in a day', 'Each investor may own only one share', 'Brokers must approve every sale in advance'], 'The share count changes only through rare company actions.'),
    q('F', 'concept', 'In the share market, what does “demand” describe?', 'How many shares buyers want at each price', ['How many shares the company has in issue', 'The fee a broker charges for each order', 'The number of exchanges listing the share'], 'Demand is about buyers’ wishes at different prices.'),
    q('A', 'scenario', 'Bond rates rise sharply while a share’s outlook is unchanged. What may happen?', 'Demand for the share eases', ['Demand for the share must double', 'The share count rises automatically', 'Nothing, since rates never matter'], 'Safer assets paying more can pull money away from shares.'),
    c('A', 'A firm has 50,000,000 shares at $12. What is its market value?', 'product', [50000000, 12], 'usd', [4166667, 62000000, 50000012], ok => `Multiply shares by price: 50,000,000 × $12 = ${ok}.`),
    q('A', 'scenario', 'Owners rush to sell after a profit warning and few buyers appear. What is likely?', 'The price falls until buyers step in', ['The price rises to tempt more sellers', 'The exchange buys the extra shares', 'Trading continues at the old price'], 'Sellers must accept lower prices to find buyers.'),
    c('A', 'A share rose from $40 to $46 on strong demand. What was the percentage rise?', 'pctChange', [40, 46], 'pct1', [6, 13, 87], ok => `Change divided by the start price: (46 − 40) ÷ 40 = ${ok}.`),
    q('N', 'reasoning', 'Why must the price, not the share count, adjust when demand jumps?', 'Supply can’t change quickly', ['Prices are fixed by law each morning', 'Share counts change every minute', 'Demand never affects prices'], 'With supply fixed, only the price can balance buyers and sellers.'),
    q('N', 'reasoning', 'Why can hopeful mood alone lift demand?', 'It raises what buyers will pay', ['It creates new shares for buyers', 'It lowers the company’s costs', 'It fixes the price at a high level'], 'Mood changes how much people are willing to pay today.')
  ]
},
{
  title: 'Eager Buyers and Eager Sellers', level: 'Foundational', minutes: 5,
  objectives: ['Describe price as a balance of eagerness.', 'Tell urgent orders from patient orders.', 'See why large holders can move prices.'],
  intro: 'Every share that changes hands has both a buyer and a seller, so counting them tells you nothing. What moves prices is which side is in more of a hurry and how much they are willing to give up to trade now.',
  sections: [
    {h: 'Who is in a hurry?', blocks: [
      {p: 'An **urgent** buyer accepts the lowest price sellers are asking and so lifts the price. An urgent seller accepts the highest price buyers are offering and so pushes it down. **Patient** traders wait for the price to come to them. When urgent buyers outnumber urgent sellers for a while, the price drifts up, and the reverse pushes it down.'},
      {p: 'Urgency has many causes: fresh news, a fund that must invest new cash by the end of the day, or an investor who needs money for a home deposit. None of these says anything about the long-term value of the company.'},
      {table: {head: ['Trader', 'Reason', 'Effect'], rows: [['Fund with new cash', 'Must invest today', 'Pushes price up'], ['Investor needing cash', 'Must sell today', 'Pushes price down'], ['Patient buyer', 'Waits for a dip', 'Little effect now']]}}
    ]},
    {h: 'Large holders', blocks: [
      {p: 'A big pension fund selling a large stake can push a price down for days simply because it needs many buyers. That pressure can fade once the selling is done. Learning to ask “who might be forced to buy or sell?” helps explain moves that have no news behind them. It also reminds you that a falling price is not always a verdict on the business.'},
      chk('A large fund must sell 2 million Harbor Foods shares this week, with no news. What is likely?', 'Steady downward pressure until it finishes', ['A sharp rise as buyers rush in', 'No effect, as funds never move prices', 'A trading halt for the whole week'], ['Heavy selling with no news tends to push prices down.', 'Large orders can move prices, especially thin ones.', 'Halts follow extreme moves or news, not routine selling.'], 'Forced selling adds supply and can weigh on the price for a time.')
    ]}
  ],
  terms: [['Urgent order', 'An order that accepts the best price now to trade at once.'], ['Patient order', 'An order that waits for a chosen price.'], ['Selling pressure', 'A steady flow of sell orders pushing a price down.']],
  recap: ['Urgency, not the count of buyers, moves prices.', 'Urgent buyers lift prices; urgent sellers push them down.', 'Forced buying or selling can move prices without news.'],
  sources: [SRC.stocks, SRC.risk],
  quiz: [
    q('F', 'concept', 'Which kind of trader tends to push a price down?', 'An urgent seller', ['A patient buyer who is waiting for a dip', 'A patient seller with a high asking price', 'An investor who has decided to hold'], 'Urgent sellers accept the best bid and lower the price.'),
    q('F', 'concept', 'Which describes a patient order?', 'It waits for a chosen price', ['It accepts the best price at once', 'It must be filled within one second', 'It can only be placed by large funds'], 'Patient orders wait rather than taking the current price.'),
    q('A', 'scenario', 'A fund must invest $50M in a small share by Friday. What may happen?', 'The price rises as the fund buys', ['The price falls as the fund buys', 'The price is frozen until Friday', 'The company must issue shares to the fund'], 'Urgent buying adds demand and lifts the price.'),
    c('A', 'A fund sells 300,000 shares a day. How many days to sell 2,100,000 shares?', 'ratio', [2100000, 300000], 'num1', [0.1, 630, 2400000], ok => `Divide the total by the daily amount: 2,100,000 ÷ 300,000 = ${ok} days.`),
    q('A', 'scenario', 'A share drifts lower for a week with no news, then recovers. What fits best?', 'A large seller finished selling', ['The business failed and then recovered', 'The exchange corrected an error', 'The share count doubled for a week'], 'Temporary selling pressure can fade once the seller is done.'),
    c('A', 'An urgent buyer pays $30.06 when the last trade was $30.00. How much higher?', 'diff', [30.06, 30], 'usd2', [0.6, 60.06, 6], ok => `Subtract the last trade: 30.06 − 30.00 = ${ok} per share.`),
    q('N', 'reasoning', 'Why does counting buyers and sellers not explain a move?', 'Every trade has one of each', ['Sellers are never counted', 'Buyers trade only once a day', 'Exchanges hide the numbers'], 'The difference is in eagerness, not in numbers.'),
    q('N', 'reasoning', 'Why might forced selling create a chance for patient buyers?', 'The price may fall below the value', ['Forced sellers always know more', 'Prices never recover from selling', 'Patient buyers pay no fees'], 'Pressure with no change in value can push a price too low.')
  ]
},
{
  title: 'What Market Sentiment Means', level: 'Foundational', minutes: 5,
  objectives: ['Define market sentiment.', 'Use the words bullish and bearish.', 'Tell sentiment apart from facts.'],
  intro: 'Investors are people, and people have moods. **Market sentiment** is the overall mood of investors: how hopeful or worried they feel about prices. It can move prices even when the facts barely change.',
  sections: [
    {h: 'Bulls and bears', blocks: [
      {p: 'A **bullish** investor expects prices to rise; a **bearish** one expects them to fall. When most investors feel bullish, they are willing to pay more for the same profits, so valuations rise. When the mood turns bearish, the same profits are valued less. A **bull market** is a long stretch of rising prices; a **bear market** is a long stretch of falling ones.'},
      {p: 'Sentiment is not the same as facts. A company’s sales and profits are facts that change slowly. Sentiment is how people feel about those facts, and it can swing quickly from week to week. This is one reason prices often move more than the underlying businesses do.'},
      {classify: {prompt: 'Bullish or bearish?', labels: ['Bullish', 'Bearish'], items: [['“Profits will keep growing; I’m buying more.”', 0, 'Expecting gains and buying is a bullish view.'], ['“A recession is coming; I’m selling.”', 1, 'Expecting falls and selling is a bearish view.'], ['“This dip is a chance to add shares.”', 0, 'Seeing dips as buying chances is bullish.'], ['“I’m moving everything to cash for safety.”', 1, 'Fleeing to cash reflects fear of falling prices.']]}}
    ]},
    {h: 'Why it matters', blocks: [
      {p: 'Mood shifts can change the price investors pay for each dollar of profit. If a company earns $2 a share, a hopeful market might pay 20 times that, $40, while a gloomy one pays 14 times, $28. The business is the same; the mood is not. Knowing this helps you avoid treating every swing as news about the company.'},
      {table: {head: ['Market mood', 'Profit per share', 'Multiple', 'Price'], rows: [['Gloomy', '$2', '14 times', '$2 × 14 = $28'], ['Hopeful', '$2', '20 times', '$2 × 20 = $40']]}},
      chk('A firm earns $3 a share. Mood lifts the multiple from 12 to 16. What is the new price?', '$48', ['$36', '$51', '$16'], ['$36 is the old price at 12 times profits.', '$51 adds rather than multiplies the numbers.', '$16 is the multiple, not the price.'], 'Multiply profit per share by the new multiple: $3 × 16 = $48.')
    ]}
  ],
  terms: [['Market sentiment', 'The overall mood of investors about prices.'], ['Bullish', 'Expecting prices to rise.'], ['Bearish', 'Expecting prices to fall.']],
  recap: ['Sentiment is investors’ mood.', 'Bullish means expecting rises; bearish means expecting falls.', 'Mood can change prices without changing facts.'],
  sources: [SRC.stocks, SRC.risk],
  quiz: [
    q('F', 'concept', 'An investor expects prices to fall. Which word describes them?', 'Bearish', ['Bullish', 'Neutral by rule', 'Leveraged'], 'Bearish describes an expectation that prices will fall.'),
    q('F', 'concept', 'Which phrase best describes market sentiment?', 'The overall mood of investors', ['A company’s yearly profit report', 'The exchange’s list of open orders', 'A rule set by market regulators'], 'Sentiment is how hopeful or worried investors feel.'),
    c('A', 'A firm earns $2.50 a share and trades at 18 times profits. What is the price?', 'product', [2.5, 18], 'usd2', [20.5, 7.2, 15.5], ok => `Multiply profit per share by the multiple: $2.50 × 18 = ${ok}.`),
    q('A', 'scenario', 'Profits are unchanged, but the price fell 20% as worry spread. What changed most?', 'Investor sentiment', ['The company’s sales', 'The number of shares in issue', 'The exchange’s trading rules'], 'With facts steady, the mood drove the fall.'),
    c('A', 'The multiple falls from 20 to 15 with profits steady. By what percentage does the price fall?', 'pctChange', [20, 15], 'pct1', [-5, 33.3, -15], ok => `Change divided by the start: (15 − 20) ÷ 20 = ${ok}.`),
    q('A', 'scenario', 'A friend says, “This dip is a chance to buy more.” Which view is that?', 'Bullish', ['Bearish', 'A forecast of a recession', 'A plan to sell everything'], 'Seeing a fall as a buying chance expects future gains.'),
    q('N', 'reasoning', 'Why can prices swing more than profits do?', 'Mood changes what investors pay', ['Profits change every second', 'Prices are set by companies', 'Prices only follow dividends'], 'The multiple investors pay rises and falls with sentiment.'),
    q('N', 'reasoning', 'Why keep facts and sentiment separate when reviewing a share?', 'Mood can shift while value holds', ['Facts change faster than mood', 'Sentiment is always correct', 'Facts never affect prices'], 'Separating them stops you treating every swing as news.')
  ]
},
{
  title: 'Reading the Mood of the Market', level: 'Applied', minutes: 6,
  objectives: ['Use breadth to gauge the mood.', 'Read new highs and new lows.', 'See the limits of mood gauges.'],
  intro: 'You can’t ask every investor how they feel, but you can look for clues. Some simple measures of the whole market give a rough sense of whether the mood is broad and confident or narrow and nervous.',
  sections: [
    {h: 'Breadth', blocks: [
      {p: '**Market breadth** compares how many shares rose with how many fell. If an index climbs but only a few large shares are rising, the gain is narrow and the mood may be fragile. If most shares rise together, the mood is broad and confident. Breadth helps you see what is happening below the headline index number.'},
      {table: {head: ['Day', 'Shares up', 'Shares down', 'Index'], rows: [['Monday', '420', '80', '+1.2%'], ['Tuesday', '140', '360', '+0.4%'], ['Wednesday', '90', '410', '−1.5%']]}},
      {p: 'On Tuesday the index rose, yet most shares fell. A handful of big companies lifted the index while the typical share slipped. That kind of gap is worth noticing.'}
    ]},
    {h: 'Highs, lows and other clues', blocks: [
      {p: 'Analysts also count shares hitting new 52-week highs and new 52-week lows. Many new highs suggest confidence; many new lows suggest stress. Others watch how much investors pay to protect against falls, or simple surveys asking investors whether they feel bullish. Each clue is rough, and none tells you what prices will do next week. Mood gauges describe the present, not the future.'},
      chk('In the table, what was unusual about Tuesday?', 'The index rose while most shares fell', ['Every share in the market rose', 'The index fell more than on Wednesday', 'No shares traded at all that day'], ['Only 140 of 500 shares rose on Tuesday.', 'The index rose 0.4% on Tuesday.', 'The table shows 500 shares moving.'], 'A few big gainers lifted the index while most shares slipped.')
    ]}
  ],
  terms: [['Market breadth', 'How many shares rose compared with how many fell.'], ['52-week high', 'The highest price in the past year.'], ['Narrow rally', 'A rise driven by only a few shares.']],
  recap: ['Breadth shows how widely a move is shared.', 'New highs and lows hint at confidence or stress.', 'Mood gauges describe the present, not the future.'],
  sources: [SRC.stocks, SRC.risk],
  quiz: [
    q('F', 'concept', 'Which comparison does market breadth make?', 'Shares rising versus shares falling', ['Today’s price versus last year’s', 'A firm’s sales versus its costs', 'The bid price versus the ask price'], 'Breadth counts how many shares joined the move.'),
    q('F', 'concept', 'Where is a share trading when it hits a 52-week high?', 'At its highest price in a year', ['At its lowest price in a year', 'At its price on the first trading day', 'At the average of the last 52 weeks'], 'A 52-week high is the top of the past year’s range.'),
    c('A', '380 shares rose and 120 fell. What share of the 500 rose?', 'pctOf', [380, 500], 'pct1', [31.6, 24, 3.2], ok => `Divide risers by the total: 380 ÷ 500 = ${ok}.`),
    q('A', 'scenario', 'The index is up 1%, but 70% of shares fell. How would you describe the rally?', 'Narrow and possibly fragile', ['Broad and fully confident', 'Impossible, so the data is wrong', 'A sign that every share will rise'], 'A few big gainers lifted the index alone.'),
    c('A', 'There were 30 new highs and 150 new lows. How many lows per high?', 'ratio', [150, 30], 'num1', [0.2, 120, 180], ok => `Divide lows by highs: 150 ÷ 30 = ${ok} lows for each high.`),
    q('A', 'scenario', 'Most shares rise and new highs far outnumber new lows. What does that suggest?', 'Broad, confident mood', ['Widespread fear', 'A market-wide trading halt', 'A narrow, fragile rally'], 'Wide participation and many highs point to confidence.'),
    q('N', 'reasoning', 'Why can’t mood gauges predict next week’s prices?', 'They describe the present mood', ['They are always wrong', 'They are published a year late', 'Prices never respond to mood'], 'Mood can change quickly, so today’s reading is not a forecast.'),
    q('N', 'reasoning', 'Why might a narrow rally be fragile?', 'It rests on a few shares', ['Narrow rallies are illegal', 'All shares must move together', 'Indexes ignore large firms'], 'If the few leaders slip, little else is holding the index up.')
  ]
},
{
  title: 'Fear and Greed', level: 'Applied', minutes: 6,
  objectives: ['Describe the cycle of optimism and fear.', 'Spot signs of greed and panic.', 'Plan how to respond calmly.'],
  intro: 'Two strong feelings drive much of market mood: greed, the fear of missing out on gains, and fear of losing money. Both can push prices further than the facts justify, and both can lead investors into poor decisions.',
  sections: [
    {h: 'The mood cycle', blocks: [
      {p: 'Moods often move in a rough cycle. Rising prices make people hopeful, then excited. Stories spread about easy gains, and newcomers rush in. At the peak, many feel there is no risk at all. When prices fall, hope turns to worry, then fear, then panic. At the bottom, many feel shares will never recover. Each stage feels reasonable while you are living through it.'},
      {table: {head: ['Stage', 'Typical feeling', 'Typical behavior'], rows: [['Early rise', 'Hope', 'Careful buying'], ['Late rise', 'Excitement', 'Buying without checking value'], ['Early fall', 'Worry', 'Holding and hoping'], ['Late fall', 'Panic', 'Selling at any price']]}}
    ]},
    {h: 'Staying calm', blocks: [
      {p: 'Greed tempts you to buy because prices have risen, not because the business improved. Fear tempts you to sell because prices have fallen, not because the business got worse. A written plan, set when you are calm, helps: it states why you own each share and what would make you sell. Checking the plan before acting puts facts ahead of feelings.'},
      chk('Leo bought because “everyone is making money on it.” Which feeling drove the decision?', 'Greed, or fear of missing out', ['Careful study of the business’s value', 'Fear of losing money in a crash', 'A written plan set in advance'], ['He gave no reason based on the business.', 'He was buying, not fleeing a fall.', 'He acted on what others were doing.'], 'Buying because others are profiting is a sign of greed.')
    ]}
  ],
  terms: [['Greed', 'Strong desire for gains, often called fear of missing out.'], ['Panic selling', 'Selling in fear, often at low prices.'], ['Mood cycle', 'The rough pattern from hope to excitement to fear and back.']],
  recap: ['Greed and fear push prices past the facts.', 'Moods move in a rough cycle.', 'A written plan puts facts ahead of feelings.'],
  sources: [SRC.risk, SRC.stocks],
  quiz: [
    q('F', 'concept', 'Which is a common sign of greed in a market?', 'Buying just because prices rose', ['Reading the annual report first', 'Selling to rebalance on schedule', 'Holding a fund for many years'], 'Greed buys on rising prices, not on value.'),
    q('F', 'concept', 'What does panic selling usually involve?', 'Selling in fear at low prices', ['Selling at a planned target price', 'Selling to pay for a planned expense', 'Selling a share after its value fell'], 'Panic sells because of fear, often near lows.'),
    q('A', 'scenario', 'After a long rise, a coworker says, “There’s no risk left in shares.” What stage fits?', 'Late rise, near excitement', ['Early fall, with worry', 'Late fall, with panic', 'Early rise, with careful hope'], 'Feeling no risk at all is a mark of late-cycle excitement.'),
    c('A', 'Ana bought at $80 in excitement and sold at $50 in panic. What was the loss per share?', 'diff', [80, 50], 'usd2', [130, 0.38, 50], ok => `Subtract the sale price from the buy price: $80 − $50 = ${ok} lost per share.`),
    q('A', 'scenario', 'Prices fall 30% and Sam wants to sell everything. What should he check first?', 'His written plan and the businesses', ['What strangers say online', 'Whether friends have sold', 'Only today’s price chart'], 'The plan and the facts should guide the decision.'),
    c('A', 'A $10,000 portfolio falls 30%. What is it worth now?', 'product', [10000, 0.7], 'usd', [3000, 9700, 13000], ok => `Keep 70% of the value: $10,000 × 0.70 = ${ok}.`),
    q('N', 'reasoning', 'Why does a plan written in calm times help?', 'It puts facts ahead of feelings', ['It guarantees no losses', 'It removes all market risk', 'It predicts the next move'], 'Decisions made calmly are less driven by fear or greed.'),
    q('N', 'reasoning', 'Why can each stage of the cycle feel reasonable?', 'Recent moves shape what seems normal', ['Moods never change', 'Prices only rise', 'Everyone has the same plan'], 'People tend to expect recent trends to continue.')
  ]
},
{
  title: 'Herds and Bubbles', level: 'Applied', minutes: 6,
  objectives: ['Explain herd behavior.', 'Describe how bubbles form and burst.', 'List warning signs of a bubble.'],
  intro: 'People often copy what others do, especially when they are unsure. In markets, this herd behavior can push prices far above sensible values, forming a bubble that eventually bursts.',
  sections: [
    {h: 'Following the crowd', blocks: [
      {p: '**Herd behavior** means acting because others are acting. If everyone seems to be buying a hot share, it feels safer to join than to stand apart. The more people join, the more the price rises, which seems to prove the crowd right and pulls in still more buyers. This loop can run for a long time.'},
      {p: 'A **bubble** forms when prices rise far above any value the business can support, driven by the belief that someone will pay even more later. Bubbles can appear in shares, houses, collectibles or digital assets. When new buyers run out, prices can fall very quickly as everyone tries to sell at once.'}
    ]},
    {h: 'Warning signs', blocks: [
      {p: 'Common warning signs include prices rising much faster than profits, many first-time buyers piling in, borrowing to buy, stories that “this time is different,” and mockery of anyone who doubts. No single sign proves a bubble, and timing the burst is extremely hard. The safer response is to keep checking value and to avoid putting too much money into any one hot idea.'},
      {table: {head: ['Sign', 'Why it worries analysts'], rows: [['Price far ahead of profits', 'Value is not keeping up'], ['Heavy borrowing to buy', 'Forced selling if prices drop'], ['“This time is different”', 'Old lessons are dismissed']]}},
      chk('Profits at Lumo Games rose 10% while its price tripled. What does that gap suggest?', 'The price may be running far ahead of value', ['The business has become three times as profitable', 'The share is now cheaper than before', 'The exchange has made an error in the price'], ['Profits rose only 10%, not threefold.', 'Paying more for similar profits makes it dearer.', 'Exchanges record trades; they don’t set prices.'], 'A price rising far faster than profits is a warning sign.')
    ]}
  ],
  terms: [['Herd behavior', 'Acting because others are acting.'], ['Bubble', 'Prices far above any value the business can support.'], ['Burst', 'A rapid fall when a bubble ends.']],
  recap: ['Herds can push prices far from value.', 'Bubbles burst when new buyers run out.', 'Watch for prices far ahead of profits.'],
  sources: [SRC.risk, SRC.stocks],
  quiz: [
    q('F', 'concept', 'Which describes herd behavior?', 'Acting because others are acting', ['Acting only after reading the facts', 'Refusing to invest in anything', 'Investing on a fixed monthly plan'], 'Herds copy others rather than judging value.'),
    q('F', 'concept', 'Which situation describes a bubble?', 'Prices far above supportable value', ['Prices slightly below fair value', 'A share with a steady dividend', 'A share that trades very rarely'], 'Bubbles are prices driven far beyond value.'),
    c('A', 'Profit is now $2.20 a share and the price is $90. What is the price-to-profit multiple?', 'ratio', [90, 2.2], 'num1', [15, 45, 87.8], ok => `Divide the price by profit: $90 ÷ $2.20 = ${ok} times.`),
    q('A', 'scenario', 'A neighbor borrows heavily to buy a share “before it doubles again.” Which warning sign is this?', 'Borrowing to buy', ['A falling price', 'A steady dividend', 'Careful research'], 'Borrowed money can force selling when prices drop.'),
    q('A', 'scenario', 'Doubters of a hot share are mocked online. What might that suggest?', 'Possible bubble thinking', ['Proof the price is fair', 'A guaranteed rise', 'A coming dividend'], 'Dismissing all doubt is a common bubble sign.'),
    c('A', 'A $90 share falls 60% when a bubble bursts. What is its new price?', 'product', [90, 0.4], 'usd2', [54, 30, 150], ok => `Keep 40% of the price: $90 × 0.40 = ${ok}.`),
    q('N', 'reasoning', 'Why do bubbles often fall faster than they rose?', 'Everyone tries to sell at once', ['Exchanges speed up falls', 'Profits vanish overnight by law', 'New shares appear at once'], 'When buyers run out, many sellers compete to exit.'),
    q('N', 'reasoning', 'Why is limiting money in one hot idea a safer response?', 'Timing a burst is very hard', ['Hot ideas never fall', 'Bubbles always last ten years', 'Small bets always win'], 'Since no one can time a burst, limiting exposure limits damage.')
  ]
},
{
  title: 'Changes in Share Supply', level: 'Applied', minutes: 6,
  objectives: ['Explain how new shares affect owners.', 'Explain how buybacks reduce share count.', 'Show why a split changes nothing of value.'],
  intro: 'Supply of shares is fixed day to day, but companies can change it over time. Selling new shares, buying shares back and splitting shares each change the count, with different effects on owners.',
  sections: [
    {h: 'New shares and buybacks', blocks: [
      {p: 'When a company sells **new shares**, as in an IPO or a later offering, it raises cash but spreads future profits over more shares. Each existing share then owns a smaller slice, which is called **dilution**. Whether that hurts depends on how well the new cash is used. A **buyback** works the other way: the company uses cash to buy its own shares, so each remaining share owns a larger slice.'},
      {table: {head: ['Action', 'Share count', 'Profit per share if profit is unchanged'], rows: [['Issue new shares', 'Up', 'Down'], ['Buy back shares', 'Down', 'Up'], ['Split 2-for-1', 'Doubles', 'Halves, but each owner has twice as many']]}}
    ]},
    {h: 'Splits', blocks: [
      {p: 'A **stock split** gives owners more shares at a lower price. In a 2-for-1 split, someone with 100 shares at $80 ends up with 200 shares at about $40. The total value, $8,000, is unchanged, and so is the owner’s share of the company. A split changes the size of each slice, not the size of the cake. Some investors still react to splits, but the business itself is the same before and after.'},
      chk('Before a 3-for-1 split you own 50 shares at $90. What do you own after, ignoring price moves?', '150 shares at $30', ['50 shares at $30', '150 shares at $90', '16 shares at $270'], ['That cuts the price without adding shares, losing value.', 'That would triple your money from nothing.', 'That is a reverse split, not a 3-for-1 split.'], 'Three times the shares at a third of the price keeps value at $4,500.')
    ]}
  ],
  terms: [['Dilution', 'A smaller ownership slice per share after new shares are issued.'], ['Buyback', 'A company buying its own shares, reducing the count.'], ['Stock split', 'More shares at a lower price, with value unchanged.']],
  recap: ['New shares dilute existing owners.', 'Buybacks shrink the share count.', 'Splits change slice size, not total value.'],
  sources: [SRC.ipo, SRC.stockSplits],
  quiz: [
    q('F', 'concept', 'Which effect on existing owners does issuing many new shares usually have?', 'It dilutes their slice of profits', ['It raises their slice of profits', 'It doubles the dividend they receive', 'It cancels the shares they own'], 'Profits are spread over more shares after an issue.'),
    q('F', 'concept', 'In a stock split, what stays the same?', 'The total value of each holding', ['The number of shares each owner has', 'The price of each share', 'The number of shares in issue'], 'A split changes count and price, not total value.'),
    c('A', 'Profit is $60M and shares rise from 20M to 24M. What is the new profit per share?', 'ratio', [60000000, 24000000], 'usd2', [3, 0.4, 36], ok => `Divide profit by the new share count: $60M ÷ 24M = ${ok}.`),
    c('A', 'Profit is $60M and a buyback cuts shares from 20M to 15M. What is profit per share now?', 'ratio', [60000000, 15000000], 'usd2', [3, 0.25, 45], ok => `Divide profit by the smaller share count: $60M ÷ 15M = ${ok}.`),
    q('A', 'scenario', 'A firm issues shares to fund a factory that later doubles profits. What is likely?', 'Owners may gain despite dilution', ['Owners always lose from dilution', 'The share count falls afterwards', 'The factory must be sold at once'], 'Good use of new cash can outweigh dilution.'),
    c('A', 'You own 40 shares at $120 before a 2-for-1 split. What is the total value after?', 'product', [80, 60], 'usd', [2400, 9600, 160], ok => `Count times new price: 80 shares × $60 = ${ok}, the same as before.`),
    q('N', 'reasoning', 'Why does a split not make owners richer?', 'The slices change, not the cake', ['Splits always cut dividends', 'Splits are cancelled within a year', 'Splits raise the firm’s profits'], 'The company and each owner’s share of it are unchanged.'),
    q('N', 'reasoning', 'Why can a buyback lift profit per share without lifting profit?', 'Fewer shares share the same profit', ['Buybacks create new sales', 'Buybacks cut the tax rate', 'Buybacks double the share count'], 'Dividing the same profit by fewer shares raises each slice.')
  ]
},
{
  title: 'Contrarian Thinking', level: 'Applied', minutes: 6,
  objectives: ['Explain contrarian investing.', 'See why extreme moods can reverse.', 'Recognize the risks of going against the crowd.'],
  intro: 'If crowds can push prices too far, then sometimes the best chances appear when everyone agrees. A **contrarian** looks for those moments, but going against the crowd is uncomfortable and often early.',
  sections: [
    {h: 'When everyone agrees', blocks: [
      {p: 'When almost every investor is bullish, most who want to buy may already have bought, leaving few new buyers to push prices higher. When almost everyone is bearish, many who want to sell may already have sold. Extreme moods can therefore mark turning points, because the crowd has run out of fuel. A **contrarian** investor studies these moments and asks whether prices have moved too far from value.'},
      {p: 'Contrarian does not mean doing the opposite of everyone at all times. Crowds are often right about direction for long stretches. The contrarian question is narrower: “Has the mood pushed the price well beyond what the business supports?”'}
    ]},
    {h: 'The hard part', blocks: [
      {p: 'Being contrarian is uncomfortable. Buying when the news is grim, or holding back when friends are making money, feels wrong in the moment. Extreme moods can also become more extreme before they turn, so contrarians are often early and may see losses first. Using value as a guide, and keeping positions modest, helps manage that risk.'},
      {table: {head: ['Mood', 'Crowd action', 'Contrarian question'], rows: [['Extreme hope', 'Buying heavily', 'Is the price far above value?'], ['Extreme fear', 'Selling heavily', 'Is the price far below value?']]}},
      chk('Fear is extreme and a sound firm trades well below your value estimate. What would a contrarian consider?', 'Buying a modest amount, with a plan', ['Selling every share right away', 'Waiting for everyone to feel bullish again', 'Borrowing heavily to buy as much as possible'], ['Selling joins the crowd, the opposite of contrarian.', 'By then the price may have recovered.', 'Heavy borrowing adds risk if fear deepens.'], 'Contrarians act on value gaps, sizing positions carefully.')
    ]}
  ],
  terms: [['Contrarian', 'An investor who considers going against an extreme crowd mood.'], ['Turning point', 'A moment when a trend reverses.'], ['Too early', 'Acting before a turn, so losses can come first.']],
  recap: ['Extreme moods can mark turning points.', 'Contrarians compare price with value.', 'Going against the crowd is often early and uncomfortable.'],
  sources: [SRC.risk, SRC.stocks],
  quiz: [
    q('F', 'concept', 'Which describes a contrarian investor?', 'Considers going against extreme moods', ['Always copies the most popular trades', 'Only ever buys government bonds', 'Never looks at prices or value'], 'Contrarians question crowd moods at extremes.'),
    q('F', 'concept', 'Why can extreme bullish mood signal risk?', 'Few new buyers may be left', ['It guarantees further gains', 'It means profits are falling', 'It forces companies to issue shares'], 'If most have already bought, fewer remain to push prices up.'),
    q('A', 'scenario', 'A contrarian buys during panic, and prices fall 10% further first. What happened?', 'They were early, as often happens', ['The contrarian idea is always wrong', 'The market made an error', 'Their value estimate must be zero'], 'Extreme moods can become more extreme before they turn.'),
    c('A', 'Your value estimate is $50 and fear drives the price to $35. What is the gap as a share of value?', 'pctChange', [50, 35], 'pct1', [-15, 42.9, 70], ok => `Change divided by value: (35 − 50) ÷ 50 = ${ok}.`),
    q('A', 'scenario', 'Everyone is bearish, but the firm’s profits are falling fast. What should a contrarian conclude?', 'The gloom may be justified', ['It is a certain buy', 'Fear is always wrong', 'Value no longer matters'], 'Contrarians still need value on their side, not just gloom.'),
    c('A', 'A contrarian limits a position to 5% of a $20,000 portfolio. How much is that?', 'share', [20000, 5], 'usd', [100, 4000, 19000], ok => `Take 5% of the total: 5% × $20,000 = ${ok}.`),
    q('N', 'reasoning', 'Why isn’t contrarian just “do the opposite”?', 'Crowds are often right for long stretches', ['Crowds are always wrong', 'Opposites cost less in fees', 'Rules require it'], 'The real question is whether price has moved far from value.'),
    q('N', 'reasoning', 'Why keep contrarian positions modest?', 'Moods can grow more extreme first', ['Big positions are banned', 'Contrarians never lose', 'Small positions always win over time'], 'Being early can bring losses before any turn.')
  ]
},
{
  title: 'News, Social Media and Hype', level: 'Applied', minutes: 6,
  objectives: ['Separate news from opinion.', 'Recognize hype and pump-and-dump warnings.', 'Check claims before acting.'],
  intro: 'Mood spreads through headlines, videos and posts. Some of it is useful information, much of it is opinion, and some is designed to push prices for someone else’s benefit. Knowing the difference protects your money.',
  sections: [
    {h: 'News, opinion and hype', blocks: [
      {p: '**News** reports something that happened, such as a firm’s results or a new law. **Opinion** is someone’s view about what it means. **Hype** is exaggerated excitement, often with promises of quick, large gains. A post that says “this share will triple by Friday” is hype, not news. Hype can move prices for a short time, especially in small, thinly traded shares.'},
      {p: 'Some schemes deliberately spread hype to lift a price, then sell to the new buyers. This is called a **pump and dump**, and it is illegal. Warning signs include promises of guaranteed returns, pressure to act now, unknown companies with little real business, and posts from accounts you can’t verify.'},
      {table: {head: ['Type', 'What it is', 'Example'], rows: [['News', 'A report of something that happened', 'A firm’s filed quarterly results'], ['Opinion', 'Someone’s view of what it means', 'A writer argues the results look weak'], ['Hype', 'Exaggerated excitement, quick-gain promises', '“This share will triple by Friday”']]}}
    ]},
    {h: 'Check before acting', blocks: [
      {p: 'Before acting on any tip, ask: Who is saying this, and what do they gain? Is there a filing or official report behind it? Would the claim still make sense if the price had not moved? Checking a company’s own reports and waiting a day can save you from many costly mistakes.'},
      {classify: {prompt: 'News or hype?', labels: ['News', 'Hype'], items: [['A firm reports sales up 8% in its quarterly filing', 0, 'A filed result is a reported fact.'], ['“This tiny share will 10x — buy before noon!”', 1, 'Urgent promises of huge gains are hype.'], ['A regulator approves a firm’s new drug', 0, 'An official decision is news.'], ['“Guaranteed profits, insiders are loading up!”', 1, 'Guarantees and vague insider claims are red flags.']]}},
      chk('A stranger posts that a tiny share will “triple by Friday, buy now.” What is the best response?', 'Treat it as hype and check filings first', ['Buy quickly before the price rises', 'Borrow money to buy a larger amount', 'Share the post so friends can profit'], ['Urgency is a classic pressure tactic.', 'Borrowing adds risk to an unverified claim.', 'Spreading hype can help a pump-and-dump scheme.'], 'Unverified promises of fast gains are a warning sign, not news.')
    ]}
  ],
  terms: [['Hype', 'Exaggerated excitement, often promising quick gains.'], ['Pump and dump', 'An illegal scheme that hypes a price, then sells into it.'], ['Opinion', 'Someone’s view on what facts mean.']],
  recap: ['Separate news, opinion and hype.', 'Pump and dumps are illegal schemes.', 'Check who gains and look for filings.'],
  sources: [SRC.stocks, SRC.risk],
  quiz: [
    q('F', 'concept', 'Which of these is news rather than opinion?', 'A firm’s filed quarterly results', ['A blogger’s price target for next year', 'A video saying a share “feels cheap”', 'A post predicting a huge jump'], 'Filed results report facts that happened.'),
    q('F', 'concept', 'How does a pump-and-dump scheme work?', 'Hype lifts a price, then insiders sell', ['A firm buys back shares to lift value', 'A fund rebalances on a fixed schedule', 'A share splits two shares for one'], 'Promoters sell to the buyers their hype attracts.'),
    q('A', 'scenario', 'An unknown account promises “guaranteed 50% in a week.” What should you do?', 'Treat it as a red flag', ['Invest a small test amount', 'Invest only what you can borrow', 'Trust it if many people liked it'], 'Guarantees of large, fast gains are warning signs.'),
    c('A', 'A hyped share rose from $0.40 to $1.00, then fell back to $0.30. What was the loss from the peak?', 'pctChange', [1, 0.3], 'pct1', [-30, 70, -0.7], ok => `Change divided by the peak: (0.30 − 1.00) ÷ 1.00 = ${ok}.`),
    q('A', 'scenario', 'A post claims a firm won a huge contract, but no filing mentions it. What is wise?', 'Wait for official confirmation', ['Buy before others find out', 'Sell short at once', 'Assume it must be true'], 'Official reports confirm whether a claim is real.'),
    c('A', 'Buying 2,000 hyped shares at $1.00 and selling at $0.30. What is the loss?', 'product', [2000, 0.7], 'usd', [600, 2000, 1300], ok => `Loss per share times shares: $0.70 × 2,000 = ${ok}.`),
    q('N', 'reasoning', 'Why are small, thinly traded shares easier to pump?', 'Few orders move their price a lot', ['They are never regulated', 'They always pay dividends', 'They have the most buyers'], 'Thin trading means modest buying can lift prices sharply.'),
    q('N', 'reasoning', 'Why ask who gains from a tip?', 'The source may profit from your buying', ['Tips are always honest', 'Only regulators post tips', 'It changes the share count'], 'Promoters may sell to the buyers they attract.')
  ]
},
{
  title: 'Using Sentiment Wisely', level: 'Applied', minutes: 6,
  objectives: ['Combine mood with value.', 'Build a short sentiment checklist.', 'Practice on the simulated market.'],
  intro: 'Sentiment is a useful lens, but a poor master. The goal is to notice the mood, understand how it might be stretching prices, and still base decisions on the business and your plan.',
  sections: [
    {h: 'A short checklist', blocks: [
      {p: 'When a share or the whole market moves sharply, ask: (1) Is the mood broad or narrow? Look at breadth. (2) Is the mood extreme? Look for signs of euphoria or panic. (3) Has the business changed? Check filings and results. (4) How far is the price from my value estimate? (5) Does my plan say to act? Mood can explain why a price moved; value and your plan decide what you do.'},
      {table: {head: ['Mood', 'Business', 'Typical response'], rows: [['Euphoric', 'Unchanged', 'Be cautious; avoid chasing'], ['Panicked', 'Unchanged', 'Review value; consider plan'], ['Any', 'Changed', 'Revisit the thesis']]}}
    ]},
    {h: 'Practice', blocks: [
      {p: 'In TradeQuest’s simulated market, fictional news events shift the mood for a fictional company or for the whole market. Watch how prices react, compare the move with the market, and practice writing one line on what you would do and why. Practising this habit with paper money builds calm judgment before real money is ever involved. Over time you will learn how often mood moves prices without any change in the business.'},
      chk('Mood is euphoric and your share is 40% above value, with no business change. What fits?', 'Be cautious and review your plan', ['Buy more to ride the rising mood', 'Ignore value, since mood always wins', 'Borrow to double the position'], ['Chasing euphoria risks buying far above value.', 'Value still matters when moods reverse.', 'Borrowing adds risk at a stretched price.'], 'With price far above value, caution and the plan come first.')
    ]}
  ],
  terms: [['Euphoria', 'Extreme optimism, often near peaks.'], ['Sentiment checklist', 'Questions to ask before acting on a mood-driven move.'], ['Chasing', 'Buying because a price is rising fast.']],
  recap: ['Notice the mood, then check the business.', 'Value and your plan decide what you do.', 'Practice with paper money first.'],
  sources: [SRC.stocks, SRC.risk],
  quiz: [
    q('F', 'concept', 'After noticing the mood, what should decide your action?', 'Value and your written plan', ['How excited friends feel today', 'The loudest post you have seen', 'The color of the price chart'], 'Mood explains moves; value and plans guide action.'),
    q('F', 'concept', 'Which describes “chasing” a share?', 'Buying because its price is rising fast', ['Buying after checking value first', 'Selling on a fixed schedule', 'Holding a share for many years'], 'Chasing follows price momentum, not value.'),
    c('A', 'Your value estimate is $60 and the price is $84 in a euphoric market. How far above value?', 'pctChange', [60, 84], 'pct1', [24, 28.6, 140], ok => `Change divided by value: (84 − 60) ÷ 60 = ${ok}.`),
    q('A', 'scenario', 'Panic hits, but a firm you own reports steady sales. What fits the checklist?', 'Review value and follow your plan', ['Sell everything at once', 'Ignore the firm’s results', 'Buy with borrowed money'], 'With the business unchanged, value and plan guide you.'),
    q('A', 'scenario', 'A share fell 15% on a guidance cut while the market was calm. What should you do?', 'Revisit the thesis', ['Blame market mood', 'Ignore it as noise', 'Buy more without checking'], 'A business change calls for a fresh look at the thesis.'),
    c('A', '420 of 500 shares fell today. What share fell?', 'pctOf', [420, 500], 'pct1', [16, 42, 0.8], ok => `Divide fallers by the total: 420 ÷ 500 = ${ok}.`),
    q('N', 'reasoning', 'Why is sentiment a “useful lens but a poor master”?', 'It explains moves but not value', ['It always predicts prices', 'It never affects prices', 'It replaces company reports'], 'Mood helps explain moves; value guides decisions.'),
    q('N', 'reasoning', 'Why practice mood-reading with paper money?', 'It builds calm habits without real loss', ['Paper trades always profit', 'Real markets have no mood', 'It is required by law'], 'Practice builds judgment before real money is at stake.')
  ]
}
];

const exam = [
  x(1, 'F', 'concept', 'Why is a company’s share supply nearly fixed in the short run?', 'Issues and buybacks are rare', ['Exchanges limit daily trading', 'Shares expire every week', 'Brokers fix the share count'], 'The count changes only through occasional company actions.'),
  x(1, 'A', 'scenario', 'Demand for a share jumps while owners hold on. What is likely?', 'The price rises', ['The company issues new shares', 'The share count doubles', 'Nothing, since supply is fixed'], 'More demand with little supply pushes the price up.'),
  x(2, 'F', 'concept', 'Which trader tends to lift a price?', 'An urgent buyer', ['A patient seller waiting high', 'An urgent seller', 'An investor holding for years'], 'Urgent buyers accept the ask and raise the price.'),
  xc(2, 'A', 'A fund sells 250,000 shares a day. How many days to sell 1,500,000?', 'ratio', [1500000, 250000], 'num1', [0.2, 1250, 375], ok => `Divide the total by the daily amount: 1,500,000 ÷ 250,000 = ${ok} days.`),
  x(3, 'F', 'concept', 'What does a bearish investor expect?', 'Prices to fall', ['Prices to rise', 'Dividends to double', 'Shares to split'], 'Bearish describes an expectation that prices will fall.'),
  xc(3, 'A', 'A firm earns $4 a share. Mood lifts the multiple from 15 to 18. What is the new price?', 'product', [4, 18], 'usd', [60, 22, 12], ok => `Multiply profit per share by the multiple: $4 × 18 = ${ok}.`),
  x(4, 'A', 'scenario', 'The index rose but most shares fell. What does breadth suggest?', 'A narrow rally', ['A broad, confident rally', 'A data error', 'A coming split'], 'A few large gainers lifted the index while most shares slipped.'),
  xc(4, 'A', '120 of 400 shares rose. What share rose?', 'pctOf', [120, 400], 'pct1', [70, 3.3, 12], ok => `Divide risers by the total: 120 ÷ 400 = ${ok}.`),
  x(5, 'A', 'scenario', 'An investor buys “because everyone is making money.” Which feeling is at work?', 'Greed', ['Panic about falling prices', 'Careful analysis', 'Rebalancing'], 'Buying because others profit is a sign of greed.'),
  x(5, 'N', 'reasoning', 'Why does a plan set in calm times help in a panic?', 'It puts facts ahead of fear', ['It stops prices falling', 'It guarantees a profit', 'It tells you exactly when prices will bottom'], 'Calm decisions are less driven by fear or greed.'),
  x(6, 'F', 'concept', 'Which is a common bubble warning sign?', 'Price rising far faster than profits', ['Profits rising faster than price', 'A steady, modest dividend', 'Very few buyers interested'], 'A price far ahead of profits suggests value is not keeping up.'),
  x(6, 'N', 'reasoning', 'Why do bubbles often burst quickly?', 'Many try to sell at once', ['Exchanges force owners to sell their holdings', 'Profits vanish by law', 'The shares are cancelled by the regulator'], 'When new buyers run out, many sellers compete to exit.'),
  xc(7, 'A', 'Profit is $80M and shares fall from 40M to 32M after a buyback. What is profit per share?', 'ratio', [80000000, 32000000], 'usd2', [2, 0.4, 48], ok => `Divide profit by the smaller count: $80M ÷ 32M = ${ok}.`),
  x(7, 'A', 'scenario', 'You own 100 shares at $60 before a 2-for-1 split. What do you own after?', '200 shares at about $30', ['100 shares at $30', '200 shares at $60', '50 shares at $120'], 'Twice the shares at half the price keeps value at $6,000.'),
  x(8, 'F', 'concept', 'What does a contrarian ask at extreme moods?', 'Has price moved far from value?', ['What is everyone else buying?', 'Which share is most popular?', 'How can I borrow more?'], 'Contrarians compare price with value when moods are extreme.'),
  x(8, 'N', 'reasoning', 'Why are contrarians often early?', 'Extreme moods can grow more extreme', ['Contrarians never lose', 'Prices turn instantly', 'Crowds are always wrong'], 'Moods can stretch further before turning, so losses can come first.'),
  x(9, 'F', 'concept', 'Which is a pump-and-dump warning sign?', 'Promises of guaranteed quick gains', ['A firm’s audited annual report', 'A regulator’s official decision', 'A modest, steady dividend'], 'Guarantees and pressure to act now are classic red flags.'),
  x(9, 'A', 'scenario', 'A post claims a big contract, but no filing mentions it. What is wise?', 'Wait for official confirmation', ['Buy before others do', 'Borrow to buy more', 'Share the post widely'], 'Official reports confirm whether a claim is real.'),
  x(10, 'A', 'scenario', 'Mood is euphoric and your share is far above value with no business change. What fits?', 'Be cautious and check your plan', ['Buy more to ride the mood', 'Borrow to double the position', 'Ignore value entirely'], 'With price far above value, caution and the plan come first.'),
  x(10, 'N', 'reasoning', 'Why should value and plans, not mood, decide actions?', 'Mood shifts while value changes slowly', ['Mood never moves prices, so it can be ignored', 'Plans guarantee gains', 'Value changes every minute'], 'Mood explains moves; value and plans guide decisions.')
];

module.exports = {unit: 41, tier: 'compact', status: 'complete', title: 'Supply, Demand, and Market Sentiment', lessons, exam, sources: SRC};
