/* Unit 61: Investing Versus Trading (compact tier, plain-language standard). Trading block (61–69), opening unit.
   Facts checked 2026-12-11 against sources already verified for earlier units:
   - Order types and how market and limit orders fill (Investor.gov, Types of Orders; FINRA, Order Up).
   - Index funds track an index and generally have lower costs; fees reduce returns over time (Investor.gov, Index
     Funds bulletin; Investor.gov, Mutual Fund and ETF Fees and Expenses).
   - Higher potential returns come with higher risk (Investor.gov, Risk and return).
   No statistics on how many traders win or lose are quoted; the unit argues qualitatively that short-term trading
   before costs is largely a contest among traders, so after costs the average trader trails the market. Taxes are
   mentioned qualitatively (Unit 70 covers them). Nothing here recommends trading; TradeQuest is a paper-trading
   simulation. All numbers are fictional. */
const {pick} = require('./sources');
const {q, x, c, xc, chk} = require('./compact');
const SRC = pick('orders', 'finraOrders', 'indexFunds', 'fundFees', 'risk', 'guide');

const lessons = [
{
  title: 'Two Ways to Use the Market', level: 'Foundational', minutes: 5,
  objectives: ['Define investing and trading.', 'Compare their typical holding periods.', 'Explain what each one aims to capture.'],
  intro: 'People buy shares for very different reasons. Some plan to hold for decades; others hope to profit from price moves over days or weeks. This unit opens the trading block by comparing investing and trading side by side.',
  sections: [
    {h: 'Different aims', blocks: [
      {p: '**Investing** usually means buying assets to hold for years, aiming to share in the growth of businesses and the economy. An investor who owns a broad index fund earns the profits, dividends and growth of thousands of companies over time. **Trading** usually means buying and selling over shorter periods, aiming to profit from price moves. A trader might hold a share for a few days because they expect a jump after earnings, then sell whatever happens. Both use the same markets and order types, but they need different skills, take different risks and cost different amounts of time and money. Neither label is about the asset; it is about how long you hold and why.'},
      {table: {head: ['', 'Investing', 'Trading'], rows: [['Typical holding', 'Years to decades', 'Minutes to weeks'], ['Aims to capture', 'Business growth and income', 'Short-term price moves'], ['Main tools', 'Asset mix, broad funds', 'Charts, timing, strict exits'], ['Activity', 'Low', 'High']]}}
    ]},
    {h: 'Why the difference matters', blocks: [
      {p: 'Mixing up the two causes trouble. An investor who starts checking prices hourly may begin trading by accident, reacting to every move. A trader who refuses to exit a losing trade because “it’s a long-term hold now” has broken their own rules. Knowing which game you are playing with each pound or dollar keeps your decisions consistent. This block of units, 61 to 69, explains trading styles, plans and risks so you can understand them clearly. TradeQuest is a paper-trading simulation, so you can explore these ideas with fictional money and see how they feel before deciding whether any trading belongs in your real plan.'},
      chk('You buy a share expecting a jump after earnings next week, planning to sell after. What is this?', 'A short-term trade', ['A long-term investment', 'A rebalancing move', 'Dollar-cost averaging'], ['Holding for a week to catch one move isn’t long-term investing.', 'Rebalancing restores a target mix; this aims at a price move.', 'That means investing a fixed amount on a schedule.'], 'A short hold aimed at a specific price move is trading.')
    ]}
  ],
  terms: [['Investing', 'Buying assets to hold for years and share in their growth.'], ['Trading', 'Buying and selling over short periods to profit from price moves.'], ['Holding period', 'How long you keep an investment before selling.']],
  recap: ['Investing aims at long-term growth.', 'Trading aims at short-term price moves.', 'Know which one each decision belongs to.'],
  sources: [SRC.guide, SRC.risk],
  quiz: [
    q('F', 'concept', 'Which approach usually aims to share in business growth over years?', 'Investing', ['Day trading on news and momentum', 'Swing trading around earnings dates', 'Trading on hourly price patterns'], 'Investing holds for years to earn the growth of businesses.'),
    q('F', 'concept', 'Which approach usually holds positions for minutes to weeks?', 'Trading', ['Index investing for retirement', 'Buy-and-hold with yearly rebalancing', 'Target-date fund investing'], 'Trading aims at shorter-term price moves.'),
    q('F', 'concept', 'What mainly separates investing from trading?', 'How long you hold and why', ['Which shares or funds you buy', 'Whether you use a broker at all', 'The kind of order you place'], 'The same asset can be an investment or a trade, depending on aim and holding period.'),
    c('A', 'You hold a share for 3 days. How many hours is that?', 'product', [3, 24], 'int', [27, 36, 720], ok => `Multiply days by 24 hours: 3 × 24 = ${ok} hours.`),
    c('A', 'You plan to hold a fund for 25 years. How many months is that?', 'product', [25, 12], 'int', [37, 250, 2500], ok => `Multiply years by 12 months: 25 × 12 = ${ok} months.`),
    q('A', 'scenario', 'A losing trade goes against you and you call it “a long-term hold now”. What happened?', 'You broke your trading rules', ['You made a smart change of plan', 'You turned it into a safe investment', 'Nothing; labels don’t matter at all'], 'Relabelling a failed trade avoids its exit rule and lets losses grow.'),
    q('N', 'reasoning', 'Why can checking prices hourly turn an investor into a trader?', 'Frequent checking invites reactions to every move', ['Hourly prices are more accurate than daily ones', 'Brokers convert accounts after many checks', 'It lowers the cost of every trade'], 'Watching every move makes it tempting to act on noise.'),
    q('N', 'reasoning', 'Why keep investing and trading money clearly separate?', 'Each needs different rules and risk limits', ['Trading money earns a higher return by law', 'They must be held at different brokers', 'Investing money can’t be sold'], 'Clear separation keeps each decision tied to the right plan.')
  ]
},
{
  title: 'Where Returns Come From', level: 'Foundational', minutes: 5,
  objectives: ['Explain the sources of investing returns.', 'Explain why short-term trading is a contest.', 'Calculate a simple return from growth and dividends.'],
  intro: 'Investors and traders earn money in different ways. Long-term investors earn what businesses produce. Short-term traders mostly earn what other traders give up. That difference shapes the odds for each approach.',
  sections: [
    {h: 'Investing returns', blocks: [
      {p: 'Over long periods, shareholders earn returns from two main sources: **dividends** paid out of profits and **growth** in the value of the business as profits rise. When an economy grows and companies earn more, the whole market tends to rise with them, so broad investors can all gain together. This is sometimes described as a positive-sum activity: the pie itself gets bigger. An index fund investor simply owns a slice of that growing pie at low cost. Returns still vary from year to year, and there can be long stretches of losses, but the source of the gain is the businesses themselves.'},
      {table: {head: ['Source', 'Who earns it', 'Depends on'], rows: [['Dividends', 'Shareholders who hold', 'Company profits'], ['Business growth', 'Shareholders who hold', 'Rising profits over time'], ['Short-term price moves', 'Whoever times them well', 'Other traders’ decisions']]}}
    ]},
    {h: 'Trading returns', blocks: [
      {p: 'Over a few days, business values barely change. Most short-term price moves come from shifts in supply, demand and mood. When one trader profits by buying low and selling high, another trader was often on the other side of those trades. Before costs, short-term trading is largely a contest among traders, many of them professionals with fast systems and deep research. Every trade also carries costs, such as spreads, commissions and possible taxes. So, after costs, the average short-term trader must trail the market as a whole. Some individuals do well, but the arithmetic means the typical result is below what a cheap index fund delivers.'},
      chk('A share rises from $50 to $53 in a year and pays a $1 dividend. What is the total return?', '8%', ['6%', '2%', '106%'], ['That counts only the price rise and leaves out the dividend.', 'That counts only the dividend and leaves out the rise.', 'That divides the end price by the start price.'], 'Gain is $3 + $1 = $4; 4 ÷ 50 = 8% for the year.')
    ]}
  ],
  terms: [['Positive-sum', 'An activity where the total gains can grow for everyone.'], ['Total return', 'Price change plus income, as a percentage.'], ['Counterparty', 'The person or firm on the other side of a trade.']],
  recap: ['Investors earn dividends and business growth.', 'Short-term trading is largely a contest.', 'After costs, the average trader trails the market.'],
  sources: [SRC.indexFunds, SRC.risk],
  quiz: [
    q('F', 'concept', 'Which two sources drive long-term share returns?', 'Dividends and business growth', ['Spreads and commissions paid', 'Daily mood swings and news', 'Margin interest and fees'], 'Shareholders earn profits paid out and growth in business value.'),
    q('F', 'concept', 'Before costs, short-term trading is best described as what?', 'A contest among traders', ['A guaranteed source of profit', 'A positive-sum business activity', 'A way to earn dividends faster'], 'One trader’s short-term gain is often another trader’s loss.'),
    c('A', 'A share rises from $40 to $43 and pays a $1 dividend. What is the total return?', 'pctChange', [40, 44], 'pct1', [7.5, 2.5, 110], ok => `Add the price gain and the dividend: $3 + $1 = $4; then 4 ÷ 40 = ${ok}.`),
    c('A', 'A fund rises from $80 to $84 and pays $2. What is the total return?', 'pctChange', [80, 86], 'pct1', [5, 2.5, 107.5], ok => `Add the price gain and the payout: $4 + $2 = $6; then 6 ÷ 80 = ${ok}.`),
    q('A', 'scenario', 'A trader beats the market before costs by 1% but pays 3% in costs. What is the result?', 'They trail the market by about 2%', ['They beat the market by about 4%', 'They match the market exactly', 'They beat the market by about 1%'], 'Costs come straight out of returns: +1% − 3% leaves about −2%.'),
    q('A', 'scenario', 'Who is likely on the other side of your short-term trade?', 'Often another trader or a professional firm', ['The company that issued the share', 'Always a long-term index fund', 'Nobody; trades have no other side'], 'Short-term trades usually match you with other traders and market makers.'),
    q('N', 'reasoning', 'Why must the average trader trail the market after costs?', 'Gains and losses offset, then costs come out', ['Markets punish traders on purpose', 'Traders can’t buy index shares', 'Short-term returns are always negative'], 'Before costs traders as a group roughly match the market; costs push them below it.'),
    q('N', 'reasoning', 'Why can broad investors all gain together over time?', 'Growing profits make the whole pie bigger', ['They trade against each other less often', 'Fund managers guarantee the gains', 'Prices can only rise for funds'], 'Business growth adds value for every shareholder at once.')
  ]
},
{
  title: 'The Costs of Trading', level: 'Applied', minutes: 5,
  objectives: ['List the main costs of trading.', 'Calculate the cost of a spread.', 'Compare yearly costs of trading and investing.'],
  intro: 'Even with zero-commission brokers, trading isn’t free. Every round trip pays a spread, and frequent trading can create tax bills and mistakes. Costs that look tiny on one trade can grow large over a year.',
  sections: [
    {h: 'The spread', blocks: [
      {p: 'Each share has a **bid**, the highest price a buyer offers, and an **ask**, the lowest price a seller accepts. The gap between them is the **spread**. A market order to buy usually fills near the ask, and a market order to sell usually fills near the bid, as Investor.gov’s guide to orders explains. So a quick buy and sell, called a **round trip**, loses about one spread per share even if the price doesn’t move. On busy shares the spread may be a cent or two; on thinly traded shares it can be much wider. A trader making many round trips pays this cost again and again.'},
      {table: {head: ['Share', 'Bid', 'Ask', 'Spread', 'Round trip, 500 shares'], rows: [['Busy large firm', '$50.00', '$50.01', '$0.01', '$5'], ['Mid-size firm', '$25.00', '$25.05', '$0.05', '$25'], ['Thinly traded', '$8.00', '$8.20', '$0.20', '$100']]}}
    ]},
    {h: 'Adding it up', blocks: [
      {p: 'Other costs join the spread. Some brokers charge commissions. Short-term gains in a taxable account can be taxed each year at higher rates than long-term gains, a topic for Unit 70. Frequent decisions also mean more chances for emotional mistakes. Compare two people with $20,000. An index investor pays a 0.05% expense ratio, about $10 a year, and trades rarely. A trader makes 200 round trips a year, each costing $10 in spreads, which is $2,000, or 10% of the account, before any gain or loss. The trader must beat the market by more than that just to break even with the investor.'},
      chk('You buy and sell 400 shares with a $0.05 spread. About what does the round trip cost?', '$20', ['$0.05', '$400', '$2'], ['That is the spread on one share, not 400.', 'That counts $1 a share instead of $0.05.', 'That uses 40 shares instead of 400.'], 'One spread per share: 400 × $0.05 = $20.')
    ]}
  ],
  terms: [['Bid', 'The highest price a buyer is offering.'], ['Ask', 'The lowest price a seller will accept.'], ['Round trip', 'A buy followed by a sell of the same position.']],
  recap: ['Each round trip pays about one spread.', 'Taxes and commissions can add more.', 'Small costs add up with frequent trades.'],
  sources: [SRC.orders, SRC.fundFees],
  quiz: [
    q('F', 'concept', 'What is the gap between the bid and the ask called?', 'The spread', ['The commission charged per order', 'The expense ratio of the fund', 'The dividend yield on the share'], 'The spread is the difference between the best buy and sell prices.'),
    q('F', 'concept', 'A market order to buy usually fills near which price?', 'The ask', ['The bid', 'The last close', 'The day’s low'], 'Buyers usually pay the lowest price sellers will accept.'),
    c('A', 'You make a round trip of 1,000 shares with a $0.03 spread. What does it cost?', 'product', [1000, 0.03], 'usd', [3000, 1003, 300], ok => `One spread per share: 1,000 × $0.03 = ${ok}.`),
    c('A', 'You make 150 round trips a year, each costing $8. What is the yearly cost?', 'product', [150, 8], 'usd', [158, 12000, 150], ok => `Multiply trips by the cost of each: 150 × $8 = ${ok}.`),
    c('A', 'Your yearly trading costs are $1,500 on a $25,000 account. What share of the account is that?', 'pctOf', [1500, 25000], 'pct1', [1.5, 60, 15], ok => `Divide costs by the account: 1,500 ÷ 25,000 = ${ok}.`),
    q('A', 'scenario', 'A thinly traded share has a $0.40 spread on an $8 price. What is the concern?', 'Each round trip costs about 5% of the price', ['The spread only matters for big orders', 'Thin trading always means a bargain price', 'Wide spreads make the share safer to hold'], 'A $0.40 spread on $8 is 5%, a large cost for any short-term trade.'),
    q('N', 'reasoning', 'Why does zero commission not make trading free?', 'Spreads, taxes and mistakes still cost money', ['Brokers secretly charge commissions anyway', 'Prices rise after every free trade', 'Free trades are taxed at 100%'], 'A round trip still pays the spread, and gains may be taxed.'),
    q('N', 'reasoning', 'Why do costs matter more for traders than investors?', 'Traders pay them many more times', ['Investors pay no costs at all', 'Costs are lower for active traders', 'Only traders pay spreads by law'], 'Frequent round trips multiply costs that an investor pays rarely.')
  ]
},
{
  title: 'Time, Attention and Skill', level: 'Applied', minutes: 5,
  objectives: ['Compare the time each approach needs.', 'Name the skills trading demands.', 'Calculate the hourly cost of time spent.'],
  intro: 'Investing in broad funds can take a few hours a year. Active trading can take hours every day. Time and attention are real costs, and the skills needed to trade well take years to build.',
  sections: [
    {h: 'The time cost', blocks: [
      {p: 'A simple long-term plan needs little time: setting up automatic contributions, a yearly review and occasional rebalancing. Trading needs much more. A trader must watch prices, research ideas, plan entries and exits, record trades and review results. Short-term styles may require attention during market hours, which can clash with a job or study. That time has value. If you spend 10 hours a week trading to earn the same as an index fund, you have effectively worked for nothing. Before trying any trading style, estimate the hours it needs and ask whether you have them without hurting work, sleep or family.'},
      {table: {head: ['Approach', 'Typical time', 'When'], rows: [['Index investing', 'A few hours a year', 'Any time'], ['Swing trading', 'Several hours a week', 'Evenings and weekends possible'], ['Day trading', 'Hours every trading day', 'During market hours']]}}
    ]},
    {h: 'The skills needed', blocks: [
      {p: 'Trading well needs several skills at once. You need to read charts and indicators, as Units 46 to 50 described. You need strict risk control, with position sizes and exits set in advance. You need emotional discipline to follow rules after losses, which Unit 69 covers. You need record keeping and honest review. And you need to accept that even skilled traders face long losing streaks. These skills take a long time to build, and practice with paper money is a sensible first step. Investing also takes skill, mostly patience and discipline, but it asks far less of your daily attention.'},
      chk('You spend 10 hours a week trading for a year. How many hours is that?', '520 hours', ['10 hours', '120 hours', '5,200 hours'], ['That is only one week.', 'That multiplies by 12 months, not 52 weeks.', 'That multiplies by 520 weeks.'], 'Multiply weekly hours by 52 weeks: 10 × 52 = 520 hours.')
    ]}
  ],
  terms: [['Opportunity cost', 'What you give up by choosing one use of time or money.'], ['Market hours', 'The times when an exchange is open for regular trading.'], ['Losing streak', 'A run of losing trades in a row.']],
  recap: ['Trading takes far more time than investing.', 'It needs charts, risk control and discipline.', 'Time has value; count it as a cost.'],
  sources: [SRC.guide, SRC.risk],
  quiz: [
    q('F', 'concept', 'Which approach usually needs the least time each year?', 'Index investing', ['Day trading during market hours', 'Swing trading several times a week', 'Watching news to trade on headlines'], 'A simple long-term plan needs only a few hours a year.'),
    q('F', 'concept', 'What is the value of what you give up to spend time trading called?', 'Opportunity cost', ['A spread', 'A commission', 'A dividend'], 'Time spent trading could have gone to work, study or rest.'),
    c('A', 'You trade 6 hours a week for 50 weeks. How many hours is that?', 'product', [6, 50], 'int', [56, 3000, 30], ok => `Multiply weekly hours by weeks: 6 × 50 = ${ok} hours.`),
    c('A', 'You earn $600 more than an index fund after 300 hours of trading. What is that per hour?', 'ratio', [600, 300], 'usd2', [300, 0.5, 900], ok => `Divide the extra gain by the hours: 600 ÷ 300 = ${ok} an hour.`),
    q('A', 'scenario', 'You work 9 to 5 and want to try trading. Which style clashes most with your job?', 'Day trading during market hours', ['Swing trading reviewed each evening', 'A yearly rebalancing plan', 'Automatic monthly fund purchases'], 'Day trading needs attention while the market is open.'),
    q('A', 'scenario', 'After a year, your trading matched an index fund but took 400 hours. What fits?', 'Consider whether the time is worth it', ['Trade more hours to pull ahead next year', 'Ignore time, since only returns matter', 'Borrow money to make the hours pay off'], 'Matching the index with far more effort means the time earned nothing extra.'),
    q('N', 'reasoning', 'Why is paper trading a sensible first step?', 'It builds skills without risking real money', ['It guarantees real trading profits later', 'Paper prices move exactly like real ones', 'It removes the need for risk control'], 'Practice lets you learn the skills and feel the process safely.'),
    q('N', 'reasoning', 'Why does even a skilled trader need strict risk rules?', 'Long losing streaks happen to everyone', ['Skilled traders never lose money', 'Rules are only needed by beginners', 'Exchanges require written rules'], 'Rules keep a losing streak from becoming a ruinous loss.')
  ]
},
{
  title: 'Different Risks', level: 'Applied', minutes: 5,
  objectives: ['Compare the main risks of each approach.', 'Explain why trading risks are concentrated.', 'Calculate a loss on a concentrated trade.'],
  intro: 'Investors and traders both face losses, but the shape of the risk differs. Long-term investors mostly face broad market falls. Traders face concentrated bets, fast moves and the risk of their own mistakes.',
  sections: [
    {h: 'Investor risks', blocks: [
      {p: 'A diversified long-term investor’s main risk is a broad market fall, sometimes lasting years. Other risks include inflation, which erodes buying power, and the risk of selling in a panic. These risks are real, but diversification spreads them, and time gives room to recover. The investor doesn’t need to be right about any single company. They need to stay invested, keep costs low and match their mix to their horizon. Their biggest danger is usually their own behaviour during a crash, which earlier units on behaviour and losses addressed.'},
      {table: {head: ['Risk', 'Investor', 'Trader'], rows: [['Broad market falls', 'Main risk', 'Also present'], ['Single-position losses', 'Spread out', 'Often concentrated'], ['Speed of losses', 'Usually slower', 'Can be very fast'], ['Behavioural mistakes', 'Mostly in crashes', 'On every trade']]}}
    ]},
    {h: 'Trader risks', blocks: [
      {p: 'Traders often hold fewer, larger positions for short periods, so a single bad move can cost a lot. Prices can gap past exit levels, as Unit 59 explained. Some traders use borrowed money, which magnifies losses. Every trade is a fresh decision, so emotional mistakes, like revenge trading after a loss, have many chances to appear. Over-trading adds costs. A trader’s results also depend on staying disciplined for years. For these reasons, any trading money should be limited to an amount you could lose without harming your goals, kept separate from your long-term investments.'},
      chk('A trader puts 25% of a $20,000 account into one share, which falls 30%. What is the account loss?', '$1,500', ['$6,000', '$5,000', '$600'], ['That is 30% of the whole account, not the position.', 'That is the full position, not the loss.', 'That is 3% of the account, not 30% of the position.'], 'The position is $5,000; 30% of that is $1,500.')
    ]}
  ],
  terms: [['Concentrated position', 'A large share of money in one holding.'], ['Revenge trading', 'Trading to win back a loss quickly.'], ['Behavioural risk', 'The risk that your own reactions cause losses.']],
  recap: ['Investors mainly face broad market falls.', 'Traders face concentrated, fast losses.', 'Limit trading money to what you can lose.'],
  sources: [SRC.risk, SRC.guide],
  quiz: [
    q('F', 'concept', 'What is the main risk for a diversified long-term investor?', 'A broad market fall', ['One company failing completely', 'A single wide spread on a trade', 'An order filling one cent off'], 'Diversification spreads single-firm risk, leaving market-wide falls.'),
    q('F', 'concept', 'Trading to win back a loss quickly is called what?', 'Revenge trading', ['Rebalancing', 'Hedging', 'Averaging'], 'Revenge trading is an emotional reaction that often deepens losses.'),
    c('A', 'A trader puts $8,000 into one share and it falls 15%. What is the loss?', 'share', [8000, 15], 'usd', [800, 6800, 15000], ok => `Take 15% of $8,000: 8,000 × 0.15 = ${ok}.`),
    c('A', 'A $4,000 loss hits a $32,000 account. What share of the account is that?', 'pctOf', [4000, 32000], 'pct1', [4, 8, 25], ok => `Divide the loss by the account: 4,000 ÷ 32,000 = ${ok}.`),
    q('A', 'scenario', 'After a big loss, you want to double your next trade size to recover. What is this?', 'Revenge trading that raises risk', ['A sensible way to recover losses', 'Normal position sizing after a loss', 'A disciplined rule-based response'], 'Bigger bets after a loss can deepen the hole.'),
    q('A', 'scenario', 'How much of your savings should you use for trading?', 'Only an amount you could lose safely', ['All of it, to make it worth the time', 'Your emergency fund, since it is cash', 'Your retirement savings, for growth'], 'Trading money should never threaten your goals or safety net.'),
    q('N', 'reasoning', 'Why can trading losses come faster than investing losses?', 'Concentrated positions and gaps move quickly', ['Trading accounts fall by law each day', 'Index funds can never fall fast', 'Traders pay higher prices for shares'], 'A large single position can lose a lot in one move.'),
    q('N', 'reasoning', 'Why do behavioural mistakes threaten traders on every trade?', 'Each trade is a fresh emotional decision', ['Traders are less disciplined people', 'Investors never make emotional mistakes', 'Trading platforms cause mistakes'], 'More decisions mean more chances for fear and greed to act.')
  ]
},
{
  title: 'Analysis for Each Approach', level: 'Applied', minutes: 5,
  objectives: ['Match analysis tools to each approach.', 'Explain why time frame changes the tools.', 'Combine tools sensibly.'],
  intro: 'Investors and traders often use different tools because they are answering different questions. Investors ask what a business is worth. Traders ask where the price is likely to go next and when to get out.',
  sections: [
    {h: 'Different questions', blocks: [
      {p: 'A long-term investor mostly uses **fundamental analysis**: earnings, cash flow, debt and valuation, as Units 31 to 40 covered. Over years, prices tend to follow business results, so those numbers matter most. A short-term trader often leans on **technical analysis**: charts, trends, support and resistance, and indicators, as Units 41 to 50 covered. Over days, prices are driven more by supply, demand and mood than by changes in business value. Index investors may use very little analysis of single companies at all, because the fund holds the whole market and they focus on mix, costs and behaviour instead.'},
      {table: {head: ['Approach', 'Main question', 'Main tools'], rows: [['Index investing', 'Is my mix right?', 'Allocation, costs, rebalancing'], ['Stock investing', 'What is this business worth?', 'Earnings, cash flow, valuation'], ['Short-term trading', 'Where and when to enter and exit?', 'Charts, trends, indicators, stops']]}}
    ]},
    {h: 'Using both', blocks: [
      {p: 'The tools aren’t exclusive. Unit 50 showed how some people pick shares on fundamentals, then use charts to time entries. A trader may avoid shares with weak finances, since bad news can trigger sudden gaps. What matters is that the tool fits the time frame. Using a five-minute chart to choose a 20-year investment makes little sense, and so does using a 10-year earnings forecast to plan a two-day trade. Before any decision, ask what time frame it belongs to, then pick the tools that answer the question for that period.'},
      chk('You plan to hold a share for 15 years. Which tool should carry the most weight?', 'Business results and valuation', ['A five-minute price chart', 'Today’s trading volume', 'Last week’s price pattern'], ['Very short charts say little about value over 15 years.', 'One day’s volume tells you almost nothing about long-term value.', 'A week’s pattern suits short trades, not a 15-year hold.'], 'Over long periods, prices tend to follow business results.')
    ]}
  ],
  terms: [['Fundamental analysis', 'Judging value from business results.'], ['Technical analysis', 'Studying price and volume patterns.'], ['Time frame', 'The period a decision is meant to cover.']],
  recap: ['Investors ask what a business is worth.', 'Traders ask where and when to enter and exit.', 'Match the tool to the time frame.'],
  sources: [SRC.guide, SRC.indexFunds],
  quiz: [
    q('F', 'concept', 'Which analysis studies earnings, debt and valuation?', 'Fundamental analysis', ['Technical analysis of charts', 'Order-flow analysis of trades', 'Sentiment analysis of headlines'], 'Fundamental analysis judges a business by its results and value.'),
    q('F', 'concept', 'Which analysis focuses on price charts and indicators?', 'Technical analysis', ['Fundamental analysis of results', 'Credit analysis of bonds', 'Cost analysis of fund fees'], 'Technical analysis studies price and volume patterns.'),
    q('F', 'concept', 'What does an index investor focus on most?', 'Mix, costs and behaviour', ['Picking the best single shares', 'Timing entries with indicators', 'Reading five-minute charts'], 'The fund holds the market, so the investor manages the mix and costs.'),
    c('A', 'A trader checks 4 charts on each of 12 shares. How many charts is that?', 'product', [4, 12], 'int', [16, 8, 412], ok => `Multiply the charts per share by the number of shares: 4 × 12 = ${ok}.`),
    q('A', 'scenario', 'A trader avoids shares with heavy debt and falling sales. Why might that help?', 'Weak firms can gap down on bad news', ['Debt-heavy shares can’t be traded', 'Charts don’t work on weak firms', 'Strong firms never fall at all'], 'Fundamentals can warn of sudden moves that hit short-term trades.'),
    q('A', 'scenario', 'You use a 10-year earnings forecast to plan a two-day trade. What is wrong?', 'The tool doesn’t fit the time frame', ['Nothing; forecasts suit any time frame', 'Earnings forecasts are banned for trades', 'Two-day trades need yearly charts'], 'Long-term forecasts say little about the next two days.'),
    q('N', 'reasoning', 'Why do prices follow business results more over long periods?', 'Short-term mood averages out over years', ['Businesses set their own share prices', 'Markets close for long periods', 'Charts stop working after a year'], 'Over years, profits and growth dominate the swings of supply and demand.'),
    q('N', 'reasoning', 'Why ask what time frame a decision belongs to?', 'It tells you which tools answer the question', ['It sets the price you will pay', 'It decides your tax rate', 'It removes the need for analysis'], 'Different periods need different evidence.')
  ]
},
{
  title: 'Common Trading Myths', level: 'Applied', minutes: 5,
  objectives: ['Recognise common trading myths.', 'Spot warning signs in trading promotions.', 'Calculate what a claimed return implies.'],
  intro: 'Trading is often sold as a fast, easy route to wealth. Social media, courses and “signal” groups can make it look simple. Knowing the common myths helps you see trading clearly and avoid costly traps.',
  sections: [
    {h: 'Myths and reality', blocks: [
      {p: 'Myth one: **“Anyone can quit their job by trading.”** Reality: most people who try short-term trading don’t earn a living from it, and costs and taxes make it harder than it looks. Myth two: **“This strategy never loses.”** Every strategy has losing trades and losing periods. Myth three: **“Screenshots prove success.”** Winning screenshots are easy to pick and hard to check, and losses are rarely posted. Myth four: **“More trading means more profit.”** More trades mean more costs and more chances for error. Regulators often warn that promises of high, guaranteed returns are a hallmark of fraud.'},
      {table: {head: ['Claim', 'Warning sign', 'Better question'], rows: [['“Never loses”', 'Impossible promise', 'What were the worst periods?'], ['“Join my signal group”', 'Paid hype', 'Is there an audited record?'], ['“Turn $500 into $50,000”', 'Unrealistic return', 'What would that require?']]}}
    ]},
    {h: 'Checking the maths', blocks: [
      {p: 'A quick calculation exposes many claims. Turning $500 into $50,000 in a year is a 9,900% return. Doubling money every month for a year multiplies it about 4,000 times. Real long-run share market returns have been far lower, and even the best professionals have bad years. If a claim needs returns far beyond what large, experienced firms achieve, treat it as a red flag. Also ask how the seller makes money. If they earn from course fees, subscriptions or getting you to sign up with a particular broker, their profit doesn’t depend on yours.'},
      chk('Someone claims to turn $1,000 into $10,000 in one year. What return is that?', '900%', ['1,000%', '90%', '10%'], ['That divides the end value by the start without removing the original money.', 'That is ten times too small.', 'That is a hundred times too small.'], 'The gain is $9,000 on a $1,000 start: 9,000 ÷ 1,000 = 900%.')
    ]}
  ],
  terms: [['Signal group', 'A paid service that tells members what to trade.'], ['Red flag', 'A warning sign of risk or fraud.'], ['Survivorship', 'Seeing only the winners because losers disappear.']],
  recap: ['Trading is often sold as easy wealth.', 'Every strategy has losing periods.', 'Check the maths and how sellers earn money.'],
  sources: [SRC.risk, SRC.guide],
  quiz: [
    q('F', 'concept', 'A promotion says its strategy “never loses”. What is this?', 'A red flag', ['A sign of a proven method', 'A normal claim for good courses', 'A legal guarantee of profits'], 'Every strategy has losing trades; claims of none are a warning sign.'),
    q('F', 'concept', 'Why are winning screenshots weak evidence?', 'Losses are rarely shown', ['Screenshots are illegal to share', 'Brokers fake every screenshot', 'They only show long-term results'], 'Picking only wins hides the full record.'),
    c('A', 'A claim turns $500 into $4,500. What return is that?', 'pctChange', [500, 4500], 'pct1', [900, 90, 1000], ok => `The gain is $4,000 on a $500 start: 4,000 ÷ 500 = ${ok}, far beyond normal returns.`),
    c('A', 'Money doubles every month for 6 months. How many times bigger is it?', 'product', [2, 2, 2, 2, 2, 2], 'int', [12, 6, 32], ok => `Doubling six times: 2 × 2 × 2 × 2 × 2 × 2 = ${ok} times.`),
    q('A', 'scenario', 'A trader earns from course fees and broker sign-ups. What should you consider?', 'Their income doesn’t depend on your results', ['Their fees prove the method works', 'They must be a regulated adviser', 'Course sellers always trade well'], 'If they profit from sign-ups, their success isn’t tied to yours.'),
    q('A', 'scenario', 'A signal group shows 30 winning trades but no full record. What fits?', 'Ask for a complete, checkable record', ['Join quickly before the price rises', 'Assume the losses were tiny', 'Trust it, since 30 wins is many'], 'Without the full record, you can’t judge the real results.'),
    q('N', 'reasoning', 'Why does more trading not mean more profit?', 'More trades add costs and chances for error', ['Exchanges limit profitable trades', 'Each trade lowers prices', 'Profits are capped per year'], 'Every round trip pays costs, and each decision can go wrong.'),
    q('N', 'reasoning', 'Why do we mostly hear from winning traders?', 'Losers tend to stop and stay quiet', ['Losing traders are not allowed to post', 'Most traders win over time', 'Platforms delete losing accounts'], 'Survivorship hides the many who tried and stopped.')
  ]
},
{
  title: 'Combining Both Approaches', level: 'Applied', minutes: 5,
  objectives: ['Set up a core-and-satellite split for trading.', 'Set limits on trading money.', 'Calculate trading and investing amounts.'],
  intro: 'Some people want to learn trading without risking their long-term goals. A clear split, with most money in a long-term core and a small, capped trading pot, lets you explore safely while the main plan keeps working.',
  sections: [
    {h: 'A small trading pot', blocks: [
      {p: 'Unit 60 described a core of broad funds with an optional satellite. A trading pot can be part of that satellite. Keep it small, for example no more than 5% to 10% of your investments, and only money you could lose without affecting your goals. Write its limits in your investment policy statement: the maximum size, the loss at which you stop and review, and a rule that you will never top it up from your core after losses. Track it separately. That way, a bad year of trading is a lesson, not a threat to your retirement or emergency fund.'},
      {table: {head: ['Part', 'Example share', 'Rules'], rows: [['Long-term core', '90–100%', 'Broad funds, yearly rebalance'], ['Trading pot', '0–10%', 'Strict caps, stop-and-review level'], ['Emergency fund', 'Separate', 'Never used for trading']]}}
    ]},
    {h: 'Keeping them apart', blocks: [
      {p: 'The biggest risk in combining both is leakage: moving core money into trading after a loss or a win. After a loss, people want to win it back; after a win, they feel skilled and want to scale up. Both moves break the plan. A simple fix is to hold the pot in a separate account and to review it only on a set schedule. Compare the pot’s results with what the same money would have earned in your core fund. After a year or two, that comparison tells you whether trading is worth your time, or whether the money belongs back in the core.'},
      chk('Your investments total $60,000 and your trading pot cap is 5%. What is the most for trading?', '$3,000', ['$5,000', '$6,000', '$300'], ['That treats the cap as $5,000 rather than 5%.', 'That uses a 10% cap instead of 5%.', 'That uses 0.5% instead of 5%.'], 'Take 5% of $60,000: 60,000 × 0.05 = $3,000.')
    ]}
  ],
  terms: [['Trading pot', 'A small, separate amount set aside for trading.'], ['Leakage', 'Moving core money into trading, breaking the plan.'], ['Stop-and-review level', 'A loss that triggers a pause and review.']],
  recap: ['Keep any trading pot small and separate.', 'Never top it up from the core after losses.', 'Compare it with what the core would have earned.'],
  sources: [SRC.guide, SRC.indexFunds],
  quiz: [
    q('F', 'concept', 'Where does this lesson suggest keeping trading money?', 'In a small, separate pot', ['Mixed into the long-term core', 'Inside the emergency fund', 'In the retirement account'], 'A separate pot stops trading losses spreading to your goals.'),
    q('F', 'concept', 'What is “leakage” between core and trading money?', 'Moving core money into trading', ['A broker fee on transfers', 'A gap in share prices', 'Dividends paid into cash'], 'Leakage breaks the plan by putting long-term money at trading risk.'),
    c('A', 'Your investments are $45,000 with a 10% trading cap. What is the most for trading?', 'share', [45000, 10], 'usd', [450, 40500, 10000], ok => `Take 10% of $45,000: 45,000 × 0.10 = ${ok}.`),
    c('A', 'Your $4,000 trading pot falls to $3,200. What is the loss in percent?', 'pctChange', [4000, 3200], 'pct1', [-8, 25, -25], ok => `Divide the $800 loss by $4,000: −800 ÷ 4,000 = ${ok}.`),
    c('A', 'Your pot is $5,000 and your stop-and-review level is a 20% loss. At what value do you pause?', 'product', [5000, 0.8], 'usd', [1000, 4800, 6000], ok => `Take 80% of $5,000: 5,000 × 0.80 = ${ok}.`),
    q('A', 'scenario', 'Your trading pot lost 25% and you want to refill it from your core. What fits?', 'Don’t; pause and review as planned', ['Refill it so you can win the loss back', 'Double it to make recovery faster', 'Move the whole core into trading'], 'Topping up after losses is leakage that puts goals at risk.'),
    q('N', 'reasoning', 'Why compare the pot with what the core fund would have earned?', 'It shows if trading is worth the effort', ['It sets your tax bill for the year', 'It guarantees the pot will grow', 'Brokers require the comparison'], 'If the core would have done better, the time spent may not be worth it.'),
    q('N', 'reasoning', 'Why can a winning streak be as risky as a loss for the plan?', 'It tempts you to move more money in', ['Wins are taxed more than losses', 'Winning streaks never happen', 'Wins lower your position caps'], 'Feeling skilled after wins leads to scaling up, which is also leakage.')
  ]
},
{
  title: 'Is Trading Right for You?', level: 'Applied', minutes: 5,
  objectives: ['Check the basics to have in place before any trading.', 'Weigh trading against paying off debt.', 'Decide honestly whether trading fits your plan.'],
  intro: 'Trading is optional. Many successful investors never trade at all. Before putting any real money into short-term trades, it helps to check your finances, your time and your temperament against a short, honest list.',
  sections: [
    {h: 'The basics first', blocks: [
      {p: 'Several things should be in place before any real trading. An **emergency fund** of several months of essential costs, as earlier units described. No **high-interest debt**, such as a credit card at 22%: paying it off is a guaranteed return at that rate, which few trades can match. A **long-term plan** that is already running, with regular contributions to broad funds. And **spare money** you could lose entirely without changing your life. If any of these are missing, the better use of money and time is usually to fix them first. Trading can wait; a solid base can’t.'},
      {table: {head: ['Check', 'Ready', 'Not ready'], rows: [['Emergency fund', 'Several months saved', 'Little or none'], ['High-interest debt', 'None', 'Card balances at high rates'], ['Long-term plan', 'Running automatically', 'Not started'], ['Spare money', 'Could lose it calmly', 'Needed for bills or goals']]}}
    ]},
    {h: 'Time and temperament', blocks: [
      {p: 'Next, be honest about time and temperament. Do you have regular hours to research, trade and review without hurting work or sleep? Can you take a string of losses and still follow your rules? Do you enjoy the process itself, or only the idea of quick profits? If losses make you anxious for days, or you find yourself checking prices at night, short-term trading may cost more in stress than it could ever return. Deciding that trading isn’t for you is a perfectly good outcome. If you do want to explore it, paper trading in TradeQuest is a safe way to test your answers before any real money is involved.'},
      chk('You owe $3,000 on a card at 22% and have $3,000 spare. What does paying the card off “earn” in a year?', '$660', ['$66', '$3,000', '$22'], ['That uses 2.2% instead of 22%.', 'That is the balance, not the interest saved.', 'That treats the 22% rate as dollars.'], 'Paying it off saves 22% of $3,000: 3,000 × 0.22 = $660 a year.')
    ]}
  ],
  terms: [['High-interest debt', 'Borrowing at a high rate, such as many credit cards.'], ['Spare money', 'Money you could lose without harming your goals.'], ['Temperament', 'How you tend to react to stress, losses and risk.']],
  recap: ['Build the basics before any trading.', 'Paying off costly debt is a sure return.', 'Choosing not to trade is a good outcome.'],
  sources: [SRC.guide, SRC.risk],
  quiz: [
    q('F', 'concept', 'Which should usually come before any real trading?', 'An emergency fund', ['A trading course subscription', 'A second brokerage account', 'A list of hot shares to watch'], 'A cash buffer protects you before taking extra risk.'),
    q('F', 'concept', 'Why pay off a 22% credit card before trading?', 'It is a sure 22% saving', ['Trades always earn more than 22%', 'Card debt helps you trade more', 'Brokers forbid trading with debt'], 'Removing a 22% cost is a guaranteed return few trades can match.'),
    c('A', 'You owe $2,500 on a card at 24%. What does a year of interest cost?', 'interest', [2500, 24], 'usd', [240, 2524, 6000], ok => `Multiply the balance by the rate: 2,500 × 24% = ${ok} a year.`),
    c('A', 'Your essential costs are $1,600 a month. What is a four-month emergency fund?', 'target', [1600, 4], 'usd', [1604, 4000, 19200], ok => `Multiply monthly costs by four: 1,600 × 4 = ${ok}.`),
    q('A', 'scenario', 'You have no emergency fund but want to start trading next week. What fits?', 'Build the emergency fund first', ['Trade now and save from the profits', 'Use a credit card as your buffer', 'Trade with half of your rent money'], 'Without a buffer, a loss or a bill could force bad decisions.'),
    q('A', 'scenario', 'Losses in practice trading keep you awake at night. What does this suggest?', 'Short-term trading may not suit you', ['You should trade with bigger sizes', 'You need to trade more often', 'Real money will feel much calmer'], 'If losses cause lasting stress, the cost may outweigh any gain.'),
    q('N', 'reasoning', 'Why is deciding not to trade a good outcome?', 'Many investors do well without trading', ['Trading is illegal for beginners', 'Only professionals may trade', 'Index funds ban their owners from trading'], 'A steady long-term plan can meet most goals without any trading.'),
    q('N', 'reasoning', 'Why should trading money be truly spare?', 'You might lose all of it', ['Spare money earns higher returns', 'Brokers check where money comes from', 'Spare money can’t be taxed'], 'Only money you could lose calmly keeps a loss from harming your life.')
  ]
},
{
  title: 'Practice: Investor and Trader Side by Side', level: 'Applied', minutes: 5,
  objectives: ['Run an investing and a trading test in TradeQuest.', 'Record time, costs and feelings.', 'Compare the two honestly.'],
  intro: 'The best way to understand the difference is to try both with fictional money. This practice runs a simple investing approach and a simple trading approach in TradeQuest for a month, then compares them.',
  sections: [
    {h: 'Setting up', blocks: [
      {p: 'In your journal, split your practice account in two on paper. For the **investor half**, buy a spread of fictional shares across at least five sectors and plan to hold them all month, checking once a week. For the **trader half**, choose two or three shares and make short-term trades with written entry and exit rules, using market orders. Note an estimated real-world cost of, say, $5 for each trade, since practice trades have no fees. Record every trade, the time you spent each day and how you felt. These settings are examples for learning, not advice.'},
      {table: {head: ['Record', 'Investor half', 'Trader half'], rows: [['Trades', 'Count them', 'Count them'], ['Estimated costs', 'Trades × $5', 'Trades × $5'], ['Time spent', 'Minutes per week', 'Minutes per day'], ['Feelings', 'Note big swings', 'Note after each trade']]}}
    ]},
    {h: 'Comparing results', blocks: [
      {p: 'After a month, compare the two halves. Subtract the estimated costs from each. Look at the time you spent and how stressful each half felt. Remember that one month is very short: either half could come out ahead by chance, so don’t treat the result as proof. The more useful lessons are about process: how many rules you broke, how costs added up and how much attention trading needed. Then write one paragraph in your journal on what each approach is like, and whether a small trading pot fits your future real-money plan at all.'},
      chk('Your trader half made 40 practice trades. At an estimated $5 each, what would real costs be?', '$200', ['$45', '$40', '$2,000'], ['That adds $5 to 40 instead of multiplying.', 'That ignores the $5 cost per trade.', 'That uses $50 a trade instead of $5.'], 'Multiply trades by the cost of each: 40 × $5 = $200.')
    ]}
  ],
  terms: [['Investor half', 'The part of the practice test held all month.'], ['Trader half', 'The part used for short-term practice trades.'], ['Estimated cost', 'A note of what a trade would cost with real money.']],
  recap: ['Run both approaches side by side.', 'Record trades, costs, time and feelings.', 'Judge process, not one month’s result.'],
  sources: [SRC.orders, SRC.guide],
  quiz: [
    q('F', 'concept', 'Why add an estimated cost to each practice trade?', 'Practice trades have no fees', ['Practice fees are higher than real', 'It earns extra points in the app', 'Real trades are always free'], 'Adding a cost shows what frequent trading would really cost.'),
    q('F', 'concept', 'In the side-by-side test, how do practice trades fill?', 'At the current simulated price', ['At a limit price you choose', 'At the day’s closing price only', 'At the next day’s opening price'], 'Practice trades are market orders, so they fill at the current simulated price.'),
    c('A', 'Your investor half made 6 trades and your trader half 54. How many more did the trader make?', 'diff', [54, 6], 'int', [60, 9, 6], ok => `Subtract the investor’s trades from the trader’s: 54 − 6 = ${ok} more trades.`),
    c('A', 'You spent 45 minutes a day on 20 trading days. How many hours is that?', 'ratio', [900, 60], 'num1', [45, 900, 9], ok => `45 × 20 = 900 minutes; 900 ÷ 60 = ${ok} hours.`),
    c('A', 'Your trader half gained $600 before $270 of estimated costs. What is the net gain?', 'diff', [600, 270], 'usd', [870, 270, 600], ok => `Subtract costs from the gain: 600 − 270 = ${ok}.`),
    q('A', 'scenario', 'After a month, the trader half did better by 2%. What fits?', 'Treat it as noise; one month proves little', ['Move all real savings into trading', 'Assume it will repeat every month', 'Stop recording trades from now on'], 'Short periods can favour either approach by chance.'),
    q('N', 'reasoning', 'Why judge the test by process more than profit?', 'Rules, costs and time carry over', ['Profit doesn’t matter in investing', 'Practice profits are always zero', 'Processes guarantee real profits'], 'One month of results is noisy; habits and costs are real lessons.'),
    q('N', 'reasoning', 'Why record how each half felt?', 'Feelings show which approach you can keep up', ['Feelings change simulated prices', 'Brokers ask for feelings', 'It lowers costs'], 'An approach you find stressful is hard to stick with for years.')
  ]
}
];

const exam = [
  x(1, 'F', 'concept', 'What mostly decides whether a purchase is an investment or a trade?', 'Your aim and holding period', ['The size of the company', 'The exchange it trades on', 'Whether the share pays any dividends'], 'The same share can be either, depending on why and how long you hold.'),
  xc(1, 'A', 'You plan to hold a fund for 30 years. How many months is that?', 'product', [30, 12], 'int', [42, 300, 3000], ok => `Multiply years by 12 months: 30 × 12 = ${ok} months.`),
  x(2, 'F', 'concept', 'Which describes long-term investing in the whole market?', 'Positive-sum, as businesses grow', ['A contest where one side must lose', 'A game of chance with no growth', 'A cost with no expected return'], 'Growing profits can raise the value for all shareholders.'),
  xc(2, 'A', 'A share rises from $60 to $63 and pays $1.80. What is the total return?', 'pctChange', [60, 64.8], 'pct1', [5, 3, 108], ok => `Gain is $3 + $1.80 = $4.80; 4.80 ÷ 60 = ${ok}.`),
  xc(3, 'A', 'You make a round trip of 2,000 shares with a $0.02 spread. What does it cost?', 'product', [2000, 0.02], 'usd', [400, 2002, 4], ok => `One spread per share: 2,000 × $0.02 = ${ok}.`),
  x(3, 'N', 'reasoning', 'Why do frequent traders pay more in costs than index investors?', 'They pay spreads on many round trips', ['Index funds have no costs of any kind', 'Traders pay a special exchange tax', 'Brokers charge active traders double'], 'Each round trip pays a spread, and traders make many.'),
  xc(4, 'A', 'You trade 8 hours a week for 52 weeks. How many hours is that?', 'product', [8, 52], 'int', [60, 520, 4160], ok => `Multiply weekly hours by weeks: 8 × 52 = ${ok} hours.`),
  x(4, 'A', 'scenario', 'You can only check the market in the evening. Which style suits you least?', 'Day trading', ['Swing trading reviewed each evening', 'Long-term index investing', 'Monthly automatic investing'], 'Day trading needs attention during market hours.'),
  x(5, 'F', 'concept', 'What does revenge trading usually do to risk?', 'Raises it', ['Lowers it, since you trade more carefully', 'Removes it, once the loss is won back', 'Leaves it unchanged'], 'Bigger, hasty trades after a loss add risk at the worst time.'),
  xc(5, 'A', 'A trader puts 40% of a $15,000 account into one share, which falls 20%. What is the loss?', 'share', [6000, 20], 'usd', [3000, 6000, 600], ok => `The position is $6,000; 20% of that is ${ok}.`),
  x(6, 'F', 'concept', 'Which tool fits a 20-year investment decision best?', 'Business results and valuation', ['A five-minute chart', 'Today’s spread', 'This morning’s volume'], 'Over long periods, prices tend to follow business results.'),
  x(6, 'N', 'reasoning', 'Why do short-term moves depend more on mood than value?', 'Business value barely changes in days', ['Companies set their own share price each day', 'Earnings are only reported once a year', 'Chart patterns cause the price moves'], 'Over days, supply, demand and mood drive most price changes.'),
  xc(7, 'A', 'A claim turns $2,000 into $20,000 in a year. What return is that?', 'pctChange', [2000, 20000], 'pct1', [1000, 90, 10], ok => `Gain is $18,000; 18,000 ÷ 2,000 = ${ok}.`),
  x(7, 'N', 'scenario', 'A course seller shows only winning trades. What is the best response?', 'Ask for a full, checkable record', ['Buy the course now, since the wins look real', 'Assume any losses were small and rare', 'Copy the trades straight away'], 'Showing only selected wins hides the real record, including the losses.'),
  x(8, 'F', 'concept', 'What is a sensible size for a trading pot in this unit’s example?', 'No more than 5–10% of investments', ['At least half of all savings', 'The whole emergency fund', 'All retirement savings'], 'A small pot keeps trading losses from threatening goals.'),
  x(8, 'A', 'scenario', 'After a winning streak, you want to move core money into trading. What is this?', 'Leakage that breaks the plan', ['A fair reward for proven trading skill', 'Normal rebalancing toward a winning part', 'Dollar-cost averaging'], 'Scaling up after wins puts long-term money at trading risk.'),
  xc(10, 'A', 'Your trader half made 70 practice trades at an estimated $4 each. What would costs be?', 'product', [70, 4], 'usd', [74, 2800, 70], ok => `Multiply trades by the cost: 70 × $4 = ${ok}.`),
  x(10, 'N', 'reasoning', 'Why does one month of side-by-side practice prove little?', 'Short periods can favour either side by chance', ['Practice prices barely move in a month', 'Trading always wins in a month', 'Investing always wins in a month'], 'Random moves over a month can swamp any real difference.'),
  x(9, 'A', 'scenario', 'You carry a card balance at 25% and want to start trading. What usually fits?', 'Pay off the card first', ['Trade to earn more than 25% a year', 'Pay the minimum and trade the rest', 'Borrow more to trade a bigger size'], 'Clearing a 25% debt is a sure return that few trades can match, so it usually comes first.'),
  x(10, 'F', 'concept', 'In the practice test, what should the investor half do all month?', 'Hold a spread of shares, checking weekly', ['Trade every day on price moves', 'Stay in cash to measure the trader half', 'Copy the trader half to compare fairly'], 'The investor half shows what holding a diversified mix feels like.')
];

module.exports = {unit: 60, tier: 'compact', status: 'complete', title: 'Investing Versus Trading', lessons, exam, sources: SRC};
