/* Unit 52: Diversification and Asset Allocation (compact tier, plain-language standard). Portfolio block (51–60).
   Facts checked 2026-12-11 against sources already verified for earlier units:
   - Asset allocation divides investments among asset categories; diversification spreads money among and within
     categories; diversification can reduce risk but does not guarantee against loss; lifecycle (target-date) funds
     shift their mix as a target date nears (Investor.gov, Asset Allocation and Diversification; SEC, Beginners’
     Guide to Asset Allocation, Diversification, and Rebalancing).
   - Index funds hold the securities of an index, giving broad exposure in one purchase (Investor.gov, Index Funds
     bulletin; Mutual Funds; ETFs).
   - Higher potential return comes with higher risk (Investor.gov, Risk and return).
   Age-based allocation formulas are taught only as rules of thumb, not advice. Historical correlations are not
   quoted. All portfolios, companies and numbers are fictional. */
const {pick} = require('./sources');
const {q, x, c, xc, chk} = require('./compact');
const SRC = pick('alloc', 'guide', 'indexFunds', 'mf', 'etf', 'risk');

const lessons = [
{
  title: 'What Diversification Does', level: 'Foundational', minutes: 5,
  objectives: ['Define diversification.', 'Explain how it reduces risk.', 'State what it cannot do.'],
  intro: 'Diversification means spreading your money across many different investments, so that one bad result cannot do too much damage. It is one of the most widely recommended ideas in investing.',
  sections: [
    {h: 'Not all eggs in one basket', blocks: [
      {p: 'If you own one company and it fails, you can lose everything. If you own fifty companies in different industries and one fails, the loss is a small part of the whole. Different holdings rise and fall at different times, so their ups and downs partly cancel out. That makes the portfolio’s path smoother than most single holdings. The SEC’s investor guides describe diversification as spreading money both among and within asset categories.'},
      {table: {head: ['Portfolio', 'Holdings', 'One company falls 50%', 'Effect on portfolio'], rows: [['Concentrated', '1 share', '−50%', '−50%'], ['Some spread', '10 equal shares', '−50%', '−5%'], ['Wide spread', '50 equal shares', '−50%', '−1%']]}}
    ]},
    {h: 'What it can’t do', blocks: [
      {p: 'Diversification can reduce risk, but it does not guarantee a profit or protect against loss. When the whole market falls, most shares fall together, and a diversified portfolio falls too. It also means you will never own only the single best performer. That trade-off is the point: you give up the chance of a huge win from one pick in exchange for avoiding a huge loss from one pick. In TradeQuest, compare a one-share practice portfolio with a spread-out one during a fictional market dip.'},
      chk('You own 20 equal holdings and one falls 40%. Roughly how much does the portfolio lose from it?', '2%', ['40%', '20%', '0.4%'], ['That is the holding’s own fall, not its effect.', 'That confuses the number of holdings with the loss.', 'That is five times too small.'], 'Each holding is 5% of the portfolio, so 5% × 40% = 2%.')
    ]}
  ],
  terms: [['Diversification', 'Spreading money across many different investments.'], ['Concentrated portfolio', 'One with most money in few holdings.'], ['Trade-off', 'Giving up one benefit to gain another.']],
  recap: ['Spreading money limits damage from one holding.', 'It can’t prevent losses in a broad fall.', 'You give up the single best pick to avoid the worst.'],
  sources: [SRC.alloc, SRC.guide],
  quiz: [
    q('F', 'concept', 'What does diversification mainly protect against?', 'Big losses from one holding', ['Every market fall, including broad crashes', 'Paying any fees', 'Owning funds'], 'Spreading money limits the damage from any single holding.'),
    q('F', 'concept', 'Does diversification guarantee a profit?', 'No', ['Yes, over any period of five years or more', 'Only with index funds', 'Only for bonds'], 'Investor guides state it does not guarantee against loss.'),
    c('A', 'You own 10 equal holdings and one falls 30%. Roughly how much does the portfolio lose from it?', 'product', [0.1, 30], 'num1', [30, 10, 0.3], ok => `Each holding is 10%, so 0.10 × 30 = ${ok} points.`),
    q('A', 'scenario', 'The whole market falls 20% and your diversified portfolio falls 18%. What fits?', 'Broad falls hit diversified portfolios too', ['Diversification failed', 'The portfolio was concentrated', 'Your fees caused it'], 'Most shares fall together in a broad decline.'),
    c('A', 'With 25 equal holdings, what weight is each one?', 'pctOf', [1, 25], 'pct1', [25, 0.4, 2.5], ok => `Divide one by the number of holdings: 1 ÷ 25 = ${ok}.`),
    q('A', 'scenario', 'A friend owns one share that tripled. Your diversified portfolio rose 9%. What is true?', 'You traded the big win for less risk', ['Your portfolio must be badly chosen and too spread out', 'Diversification always wins', 'One share is always better'], 'Spreading money gives up the chance of the single best result.'),
    q('N', 'reasoning', 'Why do different holdings partly cancel out?', 'They rise and fall at different times', ['They always move in exactly the same direction', 'Losses are not counted', 'Funds hide losses'], 'Moves that don’t line up smooth the overall path.'),
    q('N', 'reasoning', 'Why can’t diversification stop losses in a crash?', 'Most shares fall together then', ['Crashes skip diversified portfolios', 'Diversified funds are closed in crashes', 'Losses are refunded'], 'A broad fall affects almost everything at once.')
  ]
},
{
  title: 'Company Risk and Market Risk', level: 'Foundational', minutes: 5,
  objectives: ['Separate company risk from market risk.', 'Explain which one diversification reduces.', 'Spot both in examples.'],
  intro: 'Investment risk comes in two broad kinds. Company risk belongs to one business; market risk affects nearly everything. Diversification is very good at reducing the first, and much weaker against the second.',
  sections: [
    {h: 'Two kinds of risk', blocks: [
      {p: '**Company risk** (also called specific or unsystematic risk) comes from events at one firm: a failed product, a lawsuit, a weak manager. **Market risk** (also called systematic risk) comes from forces that affect most investments together: recessions, interest-rate changes, widespread fear. Holding many companies reduces company risk, because one firm’s bad luck is diluted. Market risk remains, because it hits all holdings at once.'},
      {table: {head: ['Event', 'Type of risk', 'Does spreading across shares help?'], rows: [['A factory fire at one firm', 'Company', 'Yes, a lot'], ['A product recall', 'Company', 'Yes, a lot'], ['A recession', 'Market', 'Only a little'], ['A sharp rise in interest rates', 'Market', 'Only a little']]}}
    ]},
    {h: 'Dealing with market risk', blocks: [
      {p: 'Because market risk can’t be diversified away within stocks, investors manage it in other ways: by holding different asset classes such as bonds and cash, by matching the mix to their horizon, and by keeping enough time to recover. TradeQuest’s simulated market has a market-wide factor that moves all fictional companies together, plus company news that moves one at a time, so you can see both kinds of risk on the charts.'},
      chk('A recession pushes most shares down. Which type of risk is this?', 'Market risk', ['Company risk', 'Fee risk', 'Specific risk for one firm'], ['Company risk affects one firm, not most.', 'Fees are a cost, not a source of falls here.', 'Specific risk is another name for company risk.'], 'Forces that move most investments together are market risk.')
    ]}
  ],
  terms: [['Company risk', 'Risk from events at a single firm.'], ['Market risk', 'Risk from forces that affect most investments.'], ['Systematic', 'Affecting the whole system or market.']],
  recap: ['Company risk belongs to one firm.', 'Market risk hits nearly everything.', 'Spreading across shares mainly cuts company risk.'],
  sources: [SRC.alloc, SRC.risk],
  quiz: [
    q('F', 'concept', 'Which event is company risk?', 'A product recall at one firm', ['A recession', 'A rise in interest rates', 'Widespread fear across every market at once'], 'It affects one business, not the whole market.'),
    q('F', 'concept', 'Which risk does spreading across many shares reduce most?', 'Company risk', ['Market risk', 'Every kind of risk equally and completely', 'Inflation risk'], 'One firm’s bad luck matters less when it is a small part.'),
    q('A', 'scenario', 'One of your 40 holdings loses a big lawsuit and drops 35%. What is the likely effect?', 'A small dent in the portfolio', ['A huge loss for the whole portfolio', 'No effect at all', 'Every holding falls 35%'], 'A single firm’s problem is diluted across many holdings.'),
    c('A', 'That holding was 2.5% of the portfolio and fell 35%. How many points did the portfolio lose?', 'product', [0.025, 35], 'num1', [35, 14, 8.8], ok => `Weight times move: 0.025 × 35 = ${ok} points.`),
    q('A', 'scenario', 'Interest rates jump and nearly all your shares fall. What can help with this risk?', 'Holding other asset classes', ['Buying more shares of the same kind', 'Picking a different broker', 'Ignoring it'], 'Market risk is managed with asset mix and time, not more shares.'),
    c('A', 'A share fell 12% on a day the market fell 9%. Roughly how much was company-specific?', 'diff', [-12, -9], 'num1', [21, 3, 1.3], ok => `Subtract the market move: −12 − (−9) = ${ok} points.`),
    q('N', 'reasoning', 'Why does market risk remain in a diversified stock portfolio?', 'It hits all holdings together', ['Diversification increases it', 'It only affects bonds', 'It disappears with 20 shares'], 'Forces like recessions move most shares at once.'),
    q('N', 'reasoning', 'Why does TradeQuest show both kinds of risk?', 'Its market has shared and company moves', ['It only has company news', 'It only moves all shares at once', 'Its prices never change'], 'A market factor plus company news shows both risks on the charts.')
  ]
},
{
  title: 'Diversifying Within Stocks', level: 'Applied', minutes: 5,
  objectives: ['Spread holdings across sectors.', 'Recognize hidden concentration.', 'Use sector weights.'],
  intro: 'Owning many shares is not enough if they all depend on the same thing. Real diversification within stocks means spreading across industries, company sizes and business types.',
  sections: [
    {h: 'Sectors matter', blocks: [
      {p: 'Companies in the same **sector** often react to the same news: a change in oil prices, a new regulation or a shift in consumer spending. Ten technology shares can behave almost like one large bet. Spreading across sectors such as healthcare, energy, consumer goods and finance makes it more likely that one area’s bad news is offset elsewhere. Company size can matter too, since smaller firms often swing more than larger ones.'},
      {table: {head: ['Portfolio', 'Shares', 'Sectors', 'Hidden risk'], rows: [['A', '10', '1 (all tech)', 'One sector’s news moves everything'], ['B', '10', '5', 'Spread across industries'], ['C', '3', '3', 'Few holdings, but varied']]}}
    ]},
    {h: 'Checking sector weights', blocks: [
      {p: 'Add up the weights of holdings in each sector. If one sector is more than half your stock money, your risk is concentrated even with many shares. Remember that a broad index fund already holds many sectors in one purchase. TradeQuest’s free Portfolio page has a sector-exposure chart that does this sum for you. Try building a practice portfolio with at least four sectors and watch how fictional sector news affects it.'},
      chk('Ten shares are all banks. What is the main weakness?', 'One sector’s news moves them all', ['Ten holdings are far too many to manage well', 'Banks can’t fall', 'There is no weakness'], ['Ten holdings is a manageable number.', 'Banks can and do fall.', 'Sector concentration is a real weakness.'], 'Shares in one sector tend to react to the same news.')
    ]}
  ],
  terms: [['Sector', 'A group of companies in a similar industry.'], ['Hidden concentration', 'Many holdings that depend on one thing.'], ['Sector weight', 'Share of the portfolio in one sector.']],
  recap: ['Spread across sectors, not just shares.', 'Add weights by sector to spot concentration.', 'Broad funds already span many sectors.'],
  sources: [SRC.alloc, SRC.indexFunds],
  quiz: [
    q('F', 'concept', 'Why do shares in one sector often move together?', 'They react to the same news', ['They share one ticker symbol and one owner', 'They have the same price', 'Exchanges link them'], 'Common drivers like regulation affect a whole industry.'),
    q('F', 'concept', 'What is hidden concentration?', 'Many holdings depending on one thing', ['Owning just one fund', 'Holding cash', 'A secret fee charged by your broker'], 'Ten similar shares can behave like one bet.'),
    c('A', 'Tech holdings are $4,000, $3,000 and $2,000 in an $18,000 portfolio. What is the tech weight?', 'pctOf', [9000, 18000], 'pct1', [9, 22.2, 200], ok => `Add the tech holdings, then divide by the total: 9,000 ÷ 18,000 = ${ok}.`),
    q('A', 'scenario', 'A new rule hits energy firms, and your portfolio is 70% energy. What fits?', 'Your sector concentration hurts', ['Your spread across many shares protects you fully', 'Rules never affect prices', 'Energy is always safe'], 'A large sector weight exposes you to that sector’s news.'),
    c('A', 'You hold 4 sectors evenly. What is each sector’s weight?', 'pctOf', [1, 4], 'pct1', [4, 40, 2.5], ok => `Divide one by the number of sectors: 1 ÷ 4 = ${ok}.`),
    q('A', 'scenario', 'Portfolio C holds 3 shares in 3 sectors; Portfolio A holds 10 shares in 1 sector. Which is more varied?', 'Portfolio C', ['Portfolio A, since it holds more shares', 'They are the same', 'Neither'], 'Sector spread can matter more than share count.'),
    q('N', 'reasoning', 'Why can smaller firms add extra swings?', 'They often move more than large ones', ['They never move at all', 'They always pay dividends', 'They are all in one sector'], 'Smaller companies tend to be more volatile.'),
    q('N', 'reasoning', 'Why does a broad index fund help sector spread?', 'It holds many sectors at once', ['It only holds one sector', 'It avoids all falls', 'It picks the best sector'], 'One purchase gives exposure across industries.')
  ]
},
{
  title: 'Diversifying Across Asset Classes', level: 'Applied', minutes: 6,
  objectives: ['Explain why mixing asset classes helps.', 'Calculate a mixed portfolio’s return.', 'Recognize when classes move together.'],
  intro: 'Spreading across shares cuts company risk. Spreading across asset classes such as stocks, bonds and cash helps with market risk, because these classes often, though not always, behave differently.',
  sections: [
    {h: 'Why mixing helps', blocks: [
      {p: 'Stocks, bonds and cash respond differently to the same events. In some stock-market falls, high-quality bonds have held their value or risen, cushioning the portfolio. Cash stays stable in dollars. A mix of classes usually swings less than an all-stock portfolio, though it also tends to grow more slowly over long periods. Investor guides call the choice of mix **asset allocation**, and note it is one of the most important decisions an investor makes.'},
      {table: {head: ['Year', 'Stocks', 'Bonds', '60/40 mix'], rows: [['Year 1', '+15%', '+3%', '+10.2%'], ['Year 2', '−20%', '+5%', '−10%'], ['Year 3', '+8%', '−2%', '+4%']]}}
    ]},
    {h: 'When classes move together', blocks: [
      {p: 'The cushion is not guaranteed. In some years, such as when interest rates rise quickly, stocks and bonds can fall at the same time. That is why the mix should match your horizon and risk capacity, not rest on an assumption that one class will always rescue another. The table above is fictional; it shows the arithmetic, not a forecast. TradeQuest’s practice portfolio uses fictional shares and cash, so you can practise the stock-and-cash part of a mix.'},
      chk('A portfolio is 60% stocks and 40% bonds. Stocks fall 20% and bonds rise 5%. What is the portfolio’s change?', '−10%', ['−15%', '−20%', '−7.5%'], ['That adds the two moves without weights.', 'That is the stock fall alone.', 'That averages the moves equally.'], 'Weight each: 0.6 × (−20) + 0.4 × 5 = −12 + 2 = −10%.')
    ]}
  ],
  terms: [['Asset allocation', 'How a portfolio is split among asset classes.'], ['Cushion', 'A holding that falls less when others fall.'], ['60/40 portfolio', '60% stocks and 40% bonds.']],
  recap: ['Asset classes often behave differently.', 'Mixing them usually smooths swings.', 'Classes can fall together; no cushion is guaranteed.'],
  sources: [SRC.alloc, SRC.guide],
  quiz: [
    q('F', 'concept', 'Deciding how much goes into stocks, bonds and cash is called what?', 'Asset allocation', ['Stock picking', 'Market timing by the day of the week', 'Fee planning'], 'It decides the mix of stocks, bonds, cash and others.'),
    q('F', 'concept', 'A stock-and-bond mix usually swings how, compared with all stocks?', 'Less', ['More, because it holds two classes', 'The same', 'Not at all'], 'Bonds and cash usually swing less than stocks.'),
    c('A', 'A 70/30 portfolio: stocks rise 10%, bonds rise 2%. What is the portfolio’s return?', 'weighted', [[[70, 10], [30, 2]]], 'pct1', [12, 6, 10], ok => `Weight each: 0.70 × 10 + 0.30 × 2 = ${ok}.`),
    c('A', 'A 50/50 portfolio: stocks fall 16%, bonds rise 4%. What is the portfolio’s change?', 'weighted', [[[50, -16], [50, 4]]], 'pct1', [-12, -20, -16], ok => `Weight each: 0.50 × (−16) + 0.50 × 4 = ${ok}.`),
    q('A', 'scenario', 'Rates rise fast, and both your stocks and bonds fall. What does this show?', 'Classes can fall together', ['Bonds are broken', 'Your mix was all cash', 'The cushion is guaranteed in future'], 'Some conditions hit several classes at once.'),
    q('A', 'scenario', 'An all-stock portfolio grew more over 30 years than a 60/40 mix. What is the trade-off?', 'More growth came with bigger swings', ['The 60/40 mix was badly chosen and should never be used', 'Stocks have no risk', 'Bonds always grow more'], 'Higher expected growth usually comes with higher risk.'),
    q('N', 'reasoning', 'Why shouldn’t you assume bonds will always rescue stocks?', 'They sometimes fall together', ['Bonds never pay interest', 'Bonds always rise more', 'Stocks never fall'], 'No relationship between classes is guaranteed.'),
    q('N', 'reasoning', 'Why does mixing classes usually lower growth over long periods?', 'Calmer assets tend to earn less', ['Mixing adds large fees', 'Bonds always lose', 'Cash shrinks to zero'], 'Lower-risk holdings usually offer lower expected returns.')
  ]
},
{
  title: 'Common Allocation Approaches', level: 'Applied', minutes: 6,
  objectives: ['Describe rules of thumb for allocation.', 'Explain target-date funds.', 'Treat rules as starting points.'],
  intro: 'There is no single correct mix, but a few common approaches give beginners a starting point. Treat each as a rule of thumb to think with, not personal advice.',
  sections: [
    {h: 'Rules of thumb', blocks: [
      {p: 'One old rule says hold roughly your age in bonds, so a 30-year-old would hold about 30% bonds and 70% stocks. Variations use 110 or 120 minus your age for stocks. These rules capture one sensible idea: as your horizon shortens, you may want less risk. But they ignore your goals, your other savings and your risk tolerance. Use them to start thinking, then adjust for your own situation.'},
      {table: {head: ['Approach', 'Example for age 30', 'Idea'], rows: [['Age in bonds', '70% stocks, 30% bonds', 'Less risk as you age'], ['110 minus age', '80% stocks, 20% bonds', 'A little more growth'], ['Target-date fund', 'Mix set by the fund', 'Shifts automatically over time']]}}
    ]},
    {h: 'Target-date funds', blocks: [
      {p: 'A **target-date fund** (also called a lifecycle fund) holds a mix of stocks and bonds and gradually becomes more conservative as a chosen year, such as a retirement date, gets closer. This shifting path is called the glide path. Investor guides note that funds with the same target year can hold quite different mixes and charge different fees, so it pays to read how each one works. They are a convenient option, not a guarantee.'},
      chk('Using the “110 minus age” rule, what stock weight would a 40-year-old hold?', '70%', ['40%', '60%', '150%'], ['That is the age, not the stock weight.', 'That uses 100 minus age.', 'That adds the age instead of subtracting.'], 'Subtract age from 110: 110 − 40 = 70% stocks.')
    ]}
  ],
  terms: [['Rule of thumb', 'A simple guide, not a precise answer.'], ['Target-date fund', 'A fund that gets more conservative as a target year nears.'], ['Glide path', 'How a target-date fund’s mix changes over time.']],
  recap: ['Age-based rules are starting points.', 'Target-date funds shift their mix over time.', 'Adjust any rule for your own situation.'],
  sources: [SRC.guide, SRC.alloc, SRC.mf],
  quiz: [
    q('F', 'concept', 'What does a target-date fund do as its year approaches?', 'Becomes more conservative', ['Holds more and more stocks each year', 'Closes to investors', 'Pays a guaranteed sum'], 'It shifts toward lower-risk holdings over time.'),
    q('F', 'concept', 'What is a glide path?', 'How a fund’s mix changes over time', ['A fee schedule', 'A chart pattern used by traders', 'A tax rule'], 'It describes the planned shift in mix as the target year nears.'),
    c('A', 'Using “age in bonds,” what bond weight would a 45-year-old hold?', 'pctOf', [45, 100], 'pct1', [55, 4.5, 145], ok => `The rule sets bonds equal to age: 45 ÷ 100 = ${ok}.`),
    c('A', 'Using “120 minus age,” what stock weight would a 35-year-old hold?', 'diff', [120, 35], 'num1', [155, 65, 35], ok => `Subtract age from 120: 120 − 35 = ${ok}% stocks.`),
    q('A', 'scenario', 'Two 2060 target-date funds hold different mixes and fees. What fits?', 'Read how each one works', ['They must be identical inside', 'Pick whichever has the higher fee', 'Target-date funds are banned'], 'Funds with the same year can differ a lot.'),
    q('A', 'scenario', 'A 30-year-old needs most of their money for a home in two years. What about the age rule?', 'Adjust for the short goal', ['Follow the rule exactly whatever the goal', 'Hold 100% stocks', 'Ignore the goal'], 'Rules of thumb ignore specific goals and horizons.'),
    q('N', 'reasoning', 'Why are age-based rules only starting points?', 'They ignore goals and other savings', ['They are illegal', 'They always pick bonds', 'They predict returns'], 'A rule built on age alone misses much of your situation.'),
    q('N', 'reasoning', 'Why is a target-date fund convenient?', 'It adjusts the mix for you', ['It guarantees your retirement income', 'It has no fees', 'It never falls'], 'The fund handles the gradual shift automatically.')
  ]
},
{
  title: 'Too Much Overlap', level: 'Applied', minutes: 5,
  objectives: ['Explain fund overlap.', 'Spot over-diversification.', 'Keep a portfolio simple.'],
  intro: 'It is possible to own many funds and still not be well diversified, or to own so many holdings that the portfolio becomes hard to follow. Overlap and clutter are common beginner mistakes.',
  sections: [
    {h: 'Fund overlap', blocks: [
      {p: 'Two different funds can hold many of the same companies. A broad market index fund and a large-company fund, for example, may share most of their top holdings. Owning both adds little variety but can add costs. This is **overlap**. Check each fund’s largest holdings, which funds publish, before adding another. If the same names keep appearing, the new fund may not add much.'},
      {table: {head: ['Fund', 'Top holdings', 'Overlap'], rows: [['Broad market index', 'Firms A, B, C, D, E', ''], ['Large-company fund', 'Firms A, B, C, F, G', '3 of 5 shared'], ['Bond fund', 'Government and company bonds', 'None']]}}
    ]},
    {h: 'Simplicity has value', blocks: [
      {p: 'Beyond a certain point, adding holdings barely lowers risk but makes the portfolio harder to track, review and rebalance. Some people call this **over-diversification** or “diworsification.” A few broad, low-cost funds can give wide diversification with little effort. For individual shares, a modest number across several sectors is easier to research and follow than dozens you never review. In TradeQuest, try keeping your practice portfolio small enough to review weekly.'},
      chk('Two funds share 3 of their top 5 holdings. What does this suggest?', 'They overlap a lot', ['They are fully independent and well spread', 'One of them must hold bonds', 'They have the same fee'], ['Sharing most top holdings means overlap.', 'The table shows they both hold shares.', 'Overlap says nothing about fees.'], 'Shared top holdings mean the second fund adds less variety.')
    ]}
  ],
  terms: [['Overlap', 'Different funds holding the same companies.'], ['Over-diversification', 'Adding holdings that add complexity but little benefit.'], ['Top holdings', 'A fund’s largest positions, which it publishes.']],
  recap: ['Different funds can hold the same firms.', 'More holdings past a point add clutter, not safety.', 'A few broad funds can diversify widely.'],
  sources: [SRC.mf, SRC.etf, SRC.indexFunds],
  quiz: [
    q('F', 'concept', 'Your two funds hold many of the same firms. What is this called?', 'Fund overlap', ['Rebalancing between the two funds', 'Dollar-cost averaging', 'Asset allocation'], 'Overlap means two funds share many holdings, so the second adds little variety.'),
    q('F', 'concept', 'What is over-diversification?', 'Holdings that add clutter, not safety', ['Having too few holdings to spread risk', 'Holding only cash', 'Holding one fund'], 'Beyond a point, more holdings add little benefit.'),
    c('A', 'Two funds share 6 of their top 10 holdings. What share overlaps?', 'pctOf', [6, 10], 'pct1', [6, 40, 16.7], ok => `Divide shared holdings by the total: 6 ÷ 10 = ${ok}.`),
    q('A', 'scenario', 'You own five funds that all track large U.S. companies. What fits?', 'Heavy overlap, little added variety', ['Excellent diversification across many asset classes', 'No overlap at all', 'Five times less risk'], 'Similar funds tend to hold the same firms.'),
    c('A', 'Each of three similar funds charges 0.40% on $5,000. What is the total yearly cost?', 'feeCost', [15000, 0.4], 'usd', [20, 600, 1200], ok => `Take 0.40% of the $15,000 total: 15,000 × 0.004 = ${ok}.`),
    q('A', 'scenario', 'You hold 45 shares and haven’t reviewed most of them in a year. What fits?', 'The portfolio may be too cluttered', ['You are perfectly diversified and need no review', 'You need more shares', 'Reviews don’t matter'], 'Holdings you never check add complexity without care.'),
    q('N', 'reasoning', 'Why check a fund’s top holdings before buying it?', 'To see if it adds variety', ['To learn its future price', 'To avoid all fees', 'It is required by law'], 'Published holdings reveal overlap with what you own.'),
    q('N', 'reasoning', 'Why can a few broad funds be enough?', 'Each already holds many firms', ['Broad funds never fall', 'More funds are illegal', 'Broad funds have no costs'], 'One broad fund can spread money across hundreds of companies.')
  ]
},
{
  title: 'Diversification Has Limits', level: 'Applied', minutes: 5,
  objectives: ['Restate diversification’s limits.', 'Explain why correlations can rise.', 'Set realistic expectations.'],
  intro: 'Diversification is powerful but not magic. It works best for everyday company risk and less well in severe market stress, when many investments can fall at the same time.',
  sections: [
    {h: 'When everything falls', blocks: [
      {p: 'In calm markets, different holdings move fairly independently. In a panic, many investors sell at once, and assets that usually move differently can fall together. This is sometimes described as correlations rising in a crisis. A diversified portfolio still usually falls less than a concentrated one, but it can still fall a lot. Investor guides are clear that diversification does not ensure a profit or guarantee against loss.'},
      {table: {head: ['Situation', 'What diversification does'], rows: [['One firm has bad news', 'Limits the damage a lot'], ['One sector slumps', 'Limits the damage if spread across sectors'], ['Whole market panic', 'Helps less; most things fall'], ['Rates jump sharply', 'Stocks and bonds may both fall']]}}
    ]},
    {h: 'Realistic expectations', blocks: [
      {p: 'Expect a diversified portfolio to fall in bad years. What it is designed to avoid is a permanent wipe-out from one bad pick. Keeping cash for near-term needs, matching the mix to your horizon and avoiding borrowed money all help you get through the falls that diversification can’t prevent. TradeQuest’s fictional market includes market-wide events, so a practice portfolio will show this limit clearly.'},
      chk('In a market panic, a well-diversified portfolio falls 22%. What does this show?', 'Diversification has limits in panics', ['The portfolio was clearly concentrated in one share', 'Diversification never works', 'The fall must be an error'], ['A diversified portfolio can still fall in panics.', 'It still limits damage from single holdings.', 'Large broad falls are real.'], 'In broad panics, many holdings fall together.')
    ]}
  ],
  terms: [['Correlation', 'How closely two investments move together.'], ['Market stress', 'A period of panic or sharp falls.'], ['Wipe-out', 'A loss so large it can’t be recovered.']],
  recap: ['Diversification works best for single-firm risk.', 'In panics, many assets fall together.', 'Expect falls; avoid permanent wipe-outs.'],
  sources: [SRC.guide, SRC.risk],
  quiz: [
    q('F', 'concept', 'Two shares nearly always rise and fall together. What does that show?', 'High correlation', ['That they are both well-diversified funds', 'Low fees', 'Equal prices'], 'High correlation means they tend to move in the same direction.'),
    q('F', 'concept', 'What is diversification mainly designed to avoid?', 'A wipe-out from one bad pick', ['Any fall at all in any year, however small', 'Paying taxes', 'Owning funds'], 'It limits the damage any single holding can do.'),
    c('A', 'A diversified portfolio fell 22% while a one-share portfolio fell 60%. How many points less did it fall?', 'diff', [60, 22], 'num1', [82, 2.7, 22], ok => `Subtract the smaller fall from the larger: 60 − 22 = ${ok} points.`),
    q('A', 'scenario', 'In a panic, your stocks and bonds both drop. What fits?', 'Correlations can rise in stress', ['Your bonds were mislabelled as shares', 'Diversification is useless', 'Nothing fell'], 'Assets that usually differ can fall together in panics.'),
    c('A', 'A $40,000 diversified portfolio falls 22%. How much value is lost?', 'share', [40000, 22], 'usd', [880, 18000, 31200], ok => `Take 22% of $40,000: 40,000 × 0.22 = ${ok}.`),
    q('A', 'scenario', 'You need money for rent next month and it is all in shares. What would help?', 'Keep near-term money in cash', ['Add more shares for even greater diversification', 'Borrow to buy more', 'Ignore the rent'], 'Near-term needs shouldn’t depend on market prices.'),
    q('N', 'reasoning', 'Why can many assets fall together in a panic?', 'Many investors sell at once', ['Exchanges link all prices', 'Funds are closed then', 'Prices are fixed'], 'Broad selling pushes many prices down together.'),
    q('N', 'reasoning', 'Why does avoiding borrowed money help in falls?', 'You can’t be forced to sell', ['Borrowing lowers prices', 'Loans prevent falls', 'Interest is refunded'], 'Without debt, a fall doesn’t trigger forced selling.')
  ]
},
{
  title: 'Diversifying With Funds', level: 'Applied', minutes: 5,
  objectives: ['Explain how funds diversify.', 'Compare a fund with a few shares.', 'Check what a fund holds.'],
  intro: 'For most beginners, funds are the simplest way to diversify. One purchase of a broad fund can spread money across hundreds of companies, or across stocks and bonds together.',
  sections: [
    {h: 'Many holdings in one purchase', blocks: [
      {p: 'A mutual fund or ETF pools money from many investors and buys a basket of investments. A broad stock **index fund** can hold hundreds or thousands of companies across every sector. A balanced fund can hold both stocks and bonds. Buying those holdings one by one would take far more money and effort. Investor.gov notes that funds offer diversification and professional management, along with fees and other costs to check.'},
      {table: {head: ['Option', 'Holdings', 'Effort', 'Company risk'], rows: [['3 single shares', '3', 'High (research each)', 'High'], ['Sector fund', 'Dozens, one sector', 'Low', 'Medium; sector risk stays'], ['Broad index fund', 'Hundreds, many sectors', 'Low', 'Low']]}}
    ]},
    {h: 'Know what you own', blocks: [
      {p: 'Not every fund is broad. A sector fund or a fund with only a few holdings can be concentrated. Read the fund’s summary to see what it holds, how many holdings it has and what it costs. A fund also carries the risks of what it holds: a stock fund falls when stocks fall. In TradeQuest, practice trades use fictional single shares, so you can feel how hard it is to diversify by hand and why funds are popular.'},
      chk('Which option usually has the least company risk?', 'A broad index fund', ['Three single shares picked after careful research', 'A sector fund', 'One share'], ['Three shares leave each firm’s news very important.', 'A sector fund still carries sector risk.', 'One share carries the most company risk.'], 'Holding hundreds of firms across sectors dilutes company risk the most.')
    ]}
  ],
  terms: [['Basket', 'A group of investments held together.'], ['Sector fund', 'A fund focused on one industry.'], ['Balanced fund', 'A fund holding both stocks and bonds.']],
  recap: ['Funds give many holdings in one purchase.', 'Not all funds are broad.', 'Funds carry the risks of what they hold.'],
  sources: [SRC.mf, SRC.etf, SRC.indexFunds],
  quiz: [
    q('F', 'concept', 'What does a balanced fund hold?', 'Both stocks and bonds', ['Only one sector of shares', 'Only cash', 'Only gold'], 'It combines stocks and bonds, two asset classes, in one fund.'),
    q('F', 'concept', 'Which fund can still be concentrated?', 'A sector fund', ['A broad index fund holding thousands of firms', 'A balanced fund', 'A total-market fund'], 'It focuses on one industry, keeping sector risk.'),
    c('A', 'A fund holds 500 companies equally. What weight is each?', 'pctOf', [1, 500], 'pct2', [5, 0.5, 2], ok => `Divide one by the number of holdings: 1 ÷ 500 = ${ok}.`),
    q('A', 'scenario', 'Your stock index fund fell 18% in a market drop. What fits?', 'Funds carry their holdings’ risk', ['The fund must have been mismanaged badly', 'Index funds can’t fall', 'Fees caused it'], 'A stock fund falls when its stocks fall.'),
    c('A', 'Buying 1 share each of 40 firms at about $60 each would cost how much?', 'product', [40, 60], 'usd', [100, 240, 24000], ok => `Multiply shares by price: 40 × $60 = ${ok}.`),
    q('A', 'scenario', 'A fund called “Global Growth” holds only 12 tech firms. What fits?', 'It is more concentrated than its name suggests', ['It is broadly diversified', 'It holds bonds', 'Names show holdings'], 'A fund’s name may not match its holdings, so read the list.'),
    q('N', 'reasoning', 'Why are funds popular with beginners?', 'They spread money with little effort', ['They guarantee returns', 'They have no costs', 'They avoid all falls'], 'One purchase gives broad exposure without picking each holding.'),
    q('N', 'reasoning', 'Why read a fund’s summary before buying?', 'To see holdings and costs', ['To learn its future price', 'To avoid market risk', 'It sets your goals'], 'The summary shows what you would actually own and pay.')
  ]
},
{
  title: 'Working Out a Portfolio’s Mix', level: 'Applied', minutes: 6,
  objectives: ['Calculate asset-class weights.', 'Combine holdings into a total mix.', 'Estimate a portfolio’s return from weights.'],
  intro: 'Once you hold several funds and shares, it helps to work out your overall mix. The arithmetic is simple: add values by asset class, then divide by the total.',
  sections: [
    {h: 'Adding up by class', blocks: [
      {p: 'List each holding with its value and asset class. A balanced fund counts partly as stocks and partly as bonds, based on what it holds. Add the stock parts, the bond parts and the cash, then divide each by the total. The result is your actual allocation, which you can compare with your target. Do this at each review, because price moves change it over time.'},
      {table: {head: ['Holding', 'Value', 'Stocks', 'Bonds', 'Cash'], rows: [['Stock index fund', '$6,000', '$6,000', '', ''], ['Balanced fund (60/40)', '$3,000', '$1,800', '$1,200', ''], ['Cash', '$1,000', '', '', '$1,000'], ['Total $10,000', '', '78%', '12%', '10%']]}}
    ]},
    {h: 'Expected return from weights', blocks: [
      {p: 'If you assume a return for each class, the portfolio’s expected return is the weighted average. For example, with 78% stocks at an assumed 7%, 12% bonds at 4% and 10% cash at 2%, the portfolio’s assumed return is about 6.1%. These inputs are your own assumptions, not promises from anyone, and actual returns will differ, sometimes a lot. The value of the exercise is seeing how the mix drives results.'},
      chk('In the table, the balanced fund is $3,000 at 60/40. How much of it counts as stocks?', '$1,800', ['$3,000', '$1,200', '$600'], ['Only part of a balanced fund is stocks.', 'That is the bond part.', 'That is the gap between the two parts.'], 'Take 60% of $3,000: 3,000 × 0.60 = $1,800.')
    ]}
  ],
  terms: [['Actual allocation', 'Your real mix, worked out from current values.'], ['Target allocation', 'The mix your plan aims for.'], ['Expected return', 'A weighted average of assumed returns, not a promise.']],
  recap: ['Add values by class, then divide by the total.', 'Split balanced funds by what they hold.', 'Weighted returns rest on assumptions.'],
  sources: [SRC.guide, SRC.alloc],
  quiz: [
    q('F', 'concept', 'How do you find your actual allocation?', 'Add values by class, divide by total', ['Count how many funds you own in total', 'Read yesterday’s news', 'Use your target mix'], 'Current values by class give your real mix.'),
    q('F', 'concept', 'An expected return from assumed inputs is what?', 'An estimate, not a promise', ['A guaranteed yearly return', 'A fee', 'A tax rate'], 'Actual returns can differ greatly from assumptions.'),
    c('A', 'A $5,000 balanced fund is 40% bonds. How much counts as bonds?', 'share', [5000, 40], 'usd', [200, 3000, 12500], ok => `Take 40% of $5,000: 5,000 × 0.40 = ${ok}.`),
    c('A', 'Stocks $9,000, bonds $4,500, cash $1,500. What is the stock weight?', 'pctOf', [9000, 15000], 'pct1', [9, 40, 66.7], ok => `Divide stocks by the total: 9,000 ÷ 15,000 = ${ok}.`),
    c('A', 'Assume 80% stocks at 7% and 20% bonds at 4%. What is the expected return?', 'weighted', [[[80, 7], [20, 4]]], 'pct1', [11, 5.5, 5.6], ok => `Weight each: 0.80 × 7 + 0.20 × 4 = ${ok}.`),
    q('A', 'scenario', 'Your target is 70% stocks; your actual is 78%. What fits?', 'Note the drift for your review', ['Ignore it, since targets never matter at all', 'Sell everything', 'Change the target to 78%'], 'Comparing actual with target shows drift to address.'),
    q('N', 'reasoning', 'Why must a balanced fund be split when adding up?', 'It holds more than one class', ['It holds only cash', 'It has no value', 'Funds can’t be counted'], 'Its value is partly stocks and partly bonds.'),
    q('N', 'reasoning', 'Why recalculate your mix at each review?', 'Prices change the weights', ['Fees change the classes', 'The target moves itself', 'Funds swap classes daily'], 'Different returns shift each class’s share over time.')
  ]
},
{
  title: 'Diversifying Your Practice Portfolio', level: 'Applied', minutes: 5,
  objectives: ['Build a varied practice portfolio.', 'Use the sector chart to check spread.', 'Compare results with a concentrated version.'],
  intro: 'TradeQuest is a safe place to see diversification in action. You can build portfolios with fictional shares and watch how spread and concentration behave through simulated news.',
  sections: [
    {h: 'A simple experiment', blocks: [
      {p: 'Plan two practice portfolios on paper: one with a single share, and one spread across at least five fictional companies in four or more sectors, plus some cash. Put one of them into your practice account and track the other by hand in your journal. Each week, note both portfolios’ changes. Watch what happens when one company has bad news, and what happens when a market-wide event moves everything. Use the free Portfolio page’s sector chart to check your spread.'},
      {table: {head: ['Week', 'One-share portfolio', 'Spread portfolio', 'What happened'], rows: [['1', '+6%', '+2%', 'Calm market'], ['2', '−18%', '−3%', 'Bad news at the one company'], ['3', '−5%', '−4%', 'Market-wide fall']]}}
    ]},
    {h: 'What to look for', blocks: [
      {p: 'Expect the spread portfolio to swing less on company news, and to fall with everything else on market-wide news. Expect the single share to win some weeks and lose badly in others. Because the market is simulated, your results show patterns, not proof about real markets. Note what you felt during the bad weeks too: how you react to losses is part of choosing a mix you can actually hold.'},
      chk('In week 2, the one company had bad news. Why did the spread portfolio fall only 3%?', 'The company was a small part of it', ['The spread portfolio held only cash that week', 'The news was fake', 'Spread portfolios never fall'], ['It held shares in several firms.', 'The news affected the company shown.', 'It fell 3%, so it can fall.'], 'One company’s news is diluted when it is a small weight.')
    ]}
  ],
  terms: [['Experiment', 'A planned test comparing two approaches.'], ['Spread portfolio', 'One that holds many firms across sectors.'], ['Practice journal', 'Your record of choices, results and feelings.']],
  recap: ['Compare a concentrated and a spread portfolio.', 'Watch company news versus market news.', 'Note your feelings in bad weeks.'],
  sources: [SRC.alloc, SRC.risk],
  quiz: [
    q('F', 'concept', 'Which free TradeQuest chart helps check your spread across industries?', 'The sector-exposure chart', ['The candlestick chart for each share', 'The XP bar', 'The lesson list'], 'It shows how much of the portfolio sits in each sector.'),
    q('F', 'concept', 'Why are practice results not proof about real markets?', 'The market is simulated', ['Real markets have no risk', 'Practice money is real money', 'Charts are hidden'], 'Simulated prices show patterns, not real-world evidence.'),
    c('A', 'The spread portfolio went +2%, −3%, −4% over three weeks. What is the simple sum?', 'sum', [2, -3, -4], 'num1', [9, -9, 1], ok => `Add the weekly changes: 2 − 3 − 4 = ${ok} points.`),
    c('A', 'The one-share portfolio went from $10,000 to $8,100. What is the change?', 'pctChange', [10000, 8100], 'pct1', [-1.9, 23.5, -81], ok => `Change divided by the start: (8,100 − 10,000) ÷ 10,000 = ${ok}.`),
    q('A', 'scenario', 'A market-wide event hits and both portfolios fall about 4%. What fits?', 'Market risk hits both', ['The spread portfolio has stopped working completely', 'The single share is safer', 'Nothing happened'], 'Broad events move concentrated and spread portfolios alike.'),
    q('A', 'scenario', 'You felt panicky when the one-share portfolio fell 18%. What does this tell you?', 'A concentrated mix may not suit you', ['You should borrow and buy even more of it', 'Feelings don’t matter', 'You should hold only that share'], 'How you react to losses helps you choose a mix you can hold.'),
    q('N', 'reasoning', 'Why track the second portfolio in your journal?', 'To compare both under the same news', ['To double your XP', 'To change prices', 'It is required'], 'Tracking both shows how spread changes results.'),
    q('N', 'reasoning', 'Why note feelings during bad weeks?', 'Reactions affect which mix you can hold', ['Feelings set prices', 'It earns badges', 'It removes risk'], 'A mix you abandon in a fall doesn’t help you.')
  ]
}
];

const exam = [
  x(1, 'F', 'concept', 'Which statement about diversification is true?', 'It doesn’t guarantee against loss', ['It always guarantees a profit in every year', 'It removes market risk', 'It only works with bonds'], 'Investor guides say it can reduce risk but not prevent loss.'),
  xc(1, 'A', 'You own 20 equal holdings and one falls 50%. Roughly how many points does the portfolio lose?', 'product', [0.05, 50], 'num1', [50, 20, 0.5], ok => `Each holding is 5%: 0.05 × 50 = ${ok} points.`),
  x(2, 'F', 'concept', 'Which is market risk?', 'A recession hitting most shares', ['A lawsuit against one firm', 'A product recall', 'A factory fire at one plant'], 'Market risk affects most investments together.'),
  x(2, 'N', 'reasoning', 'Why can’t more shares remove market risk?', 'It hits all shares together', ['Shares cancel it fully', 'It only affects cash', 'It vanishes at 30 shares'], 'Forces like recessions move nearly all shares.'),
  xc(3, 'A', 'Bank shares total $6,000 in a $15,000 portfolio. What is the bank sector weight?', 'pctOf', [6000, 15000], 'pct1', [6, 60, 250], ok => `Divide the sector total by the portfolio: 6,000 ÷ 15,000 = ${ok}.`),
  x(3, 'A', 'scenario', 'You own 12 shares, all airlines. What is the main risk?', 'One sector’s news hits them all', ['Too many holdings to follow sensibly', 'No risk at all', 'Market risk is removed'], 'Same-sector shares react to the same news.'),
  xc(4, 'A', 'A 60/40 portfolio: stocks rise 12%, bonds fall 2%. What is the portfolio’s return?', 'weighted', [[[60, 12], [40, -2]]], 'pct1', [10, 5, 7.2], ok => `Weight each: 0.60 × 12 + 0.40 × (−2) = ${ok}.`),
  x(4, 'N', 'reasoning', 'Why mix asset classes as well as shares?', 'It helps with market risk', ['It removes company risk fully', 'It raises returns every year', 'It avoids all fees'], 'Different classes often respond differently to the same events.'),
  xc(5, 'A', 'Using “110 minus age,” what stock weight would a 25-year-old hold?', 'diff', [110, 25], 'num1', [135, 75, 25], ok => `Subtract age from 110: 110 − 25 = ${ok}% stocks.`),
  x(5, 'F', 'concept', 'What is a target-date fund?', 'A fund that grows more cautious over time', ['A fund that pays a fixed amount on its target date', 'A savings account', 'A sector fund'], 'It shifts toward lower-risk holdings as its year nears.'),
  x(6, 'A', 'scenario', 'Your two index funds share most of their top holdings. What fits?', 'They overlap heavily', ['They are perfectly independent of each other', 'One holds bonds', 'They have no costs'], 'Shared holdings mean the second fund adds little variety.'),
  xc(6, 'A', 'Two funds share 7 of their top 10 holdings. What share overlaps?', 'pctOf', [7, 10], 'pct1', [7, 30, 14.3], ok => `Divide shared holdings by the total: 7 ÷ 10 = ${ok}.`),
  x(7, 'A', 'scenario', 'In a panic, a diversified portfolio still falls 25%. What fits?', 'Many assets can fall together', ['It was not diversified at all, so it failed', 'The fall is an error', 'Diversification never helps'], 'Correlations can rise in market stress, so many assets fall.'),
  xc(7, 'A', 'A $25,000 portfolio falls 25%. What is it worth after the fall?', 'product', [25000, 0.75], 'usd', [6250, 24975, 31250], ok => `Keep 75% of the value: 25,000 × 0.75 = ${ok}.`),
  x(8, 'F', 'concept', 'Which option usually spreads company risk the most?', 'A broad index fund', ['A single sector fund with dozens of firms', 'Two single shares', 'One share'], 'Hundreds of firms across sectors dilute company risk.'),
  x(8, 'N', 'reasoning', 'Why does a stock fund fall when stocks fall?', 'It carries its holdings’ risk', ['Its fees rise', 'It holds only cash', 'Funds are closed'], 'A fund’s value comes from what it holds.'),
  xc(9, 'A', 'A $4,000 balanced fund is 70% stocks. How much counts as stocks?', 'share', [4000, 70], 'usd', [1200, 280, 5714], ok => `Take 70% of $4,000: 4,000 × 0.70 = ${ok}.`),
  x(9, 'F', 'concept', 'What is a target allocation?', 'The mix your plan aims for', ['Your current mix after this month’s price moves', 'A fund’s fee', 'A tax rate'], 'It is the planned mix you compare your actual mix with.'),
  x(10, 'A', 'scenario', 'Bad news hits one company; your spread portfolio dips 2%. Why so little?', 'The company is a small weight', ['The news was fake', 'Spread portfolios never fall', 'Cash rose'], 'Small weights limit one company’s effect.'),
  x(10, 'N', 'reasoning', 'Why does your reaction to losses matter when choosing a mix?', 'You need a mix you can hold', ['Reactions set prices', 'It earns badges', 'It removes risk'], 'A mix abandoned in a fall locks in losses.')
];

module.exports = {unit: 51, tier: 'compact', status: 'complete', title: 'Diversification and Asset Allocation', lessons, exam, sources: SRC};
