/* Unit 16: Index Funds and Market Benchmarks (compact tier).
   Facts checked 2026-12-10:
   - An index fund is a mutual fund or ETF that seeks to track the returns of a market index; some hold every security
     in the index and others a sample; they may not track perfectly (tracking error); not all index funds cost less than
     actively managed funds (Investor.gov index funds bulletin).
   - Funds tracking custom-built ("smart beta") indexes typically have higher expenses than traditional index funds
     (Investor.gov).
   - Index descriptions (S&P 500 of about 500 large U.S. companies; the 30-stock, price-weighted Dow Jones Industrial
     Average) are widely published and stable; constituents change over time.
   Index levels, weights and returns in examples are fictional. */
const {pick} = require('./sources');
const {q, x, c, xc, chk} = require('./compact');
const SRC = pick('indexFunds', 'smartBeta', 'etf', 'mf', 'fundFees', 'alloc', 'guide', 'risk', 'compound');

const lessons = [
{
  title: 'What a Market Index Is', level: 'Foundational', minutes: 8,
  objectives: ['Define a market index.', 'Explain what an index level and its change show.', 'Know that you cannot invest in an index directly.'],
  intro: 'When the news says “the market rose 1% today,” it is usually describing an index. Indexes turn the movements of hundreds or thousands of securities into one number that investors can follow, compare and even copy.',
  sections: [
    {h: 'A measuring stick for markets', blocks: [
      {p: 'A **market index** tracks the value of a chosen group of securities, such as large U.S. companies or investment-grade bonds, using a set of published rules. The rules say which securities are included, how much weight each gets and when the list is updated. The index is reported as a **level**, a number such as 5,000, which by itself means little; what matters is how much it changes. If an index moves from 5,000 to 5,100, the group of securities rose about 2% on average, as the index measures it.'},
      {p: 'Indexes serve three main purposes: they summarize how a market is doing, they act as **benchmarks** for judging investments, and they are the basis for **index funds** that try to match their returns.'}
    ]},
    {h: 'An index is not an investment', blocks: [
      {p: 'An index is a calculation, not a product, so you cannot buy it directly. To get its return you buy a fund that tracks it, and you pay that fund’s costs. Most quoted index returns are **price returns**, which leave out dividends; **total return** versions add dividends back in and are the fairer comparison for long-term investors.'},
      {calc: {title: 'Worked example: reading an index change (fictional)', given: ['An index closes at 4,800 one year and 5,280 the next.'], steps: ['Change: 5,280 − 4,800 = 480 points.', 'Percent: 480 ÷ 4,800 = 10%.'], result: 'The index rose 10%. The points alone would not tell you that.'}},
      chk('Can you invest directly in a stock market index?', 'No, only through a fund', ['Yes, at any bank', 'Yes, through the SEC', 'Only on weekends'], ['Banks may sell funds, but no one sells the index itself.', 'The SEC regulates markets; it does not sell investments.', 'Timing does not change what an index is.'], 'An index is a calculation; funds that track it are how investors get its return.')
    ]}
  ],
  terms: [['Market index', 'A rule-based measure of the value of a group of securities.'], ['Index level', 'The index’s current value, used to measure changes.'], ['Benchmark', 'An index used to judge an investment’s results.']],
  recap: ['An index summarizes a group of securities by set rules.', 'Percent changes matter, not index points.', 'You invest in an index through a fund that tracks it.'],
  sources: [SRC.indexFunds],
  quiz: [
    q('F', 'concept', 'In investing, what does a market index track?', 'A group of securities', ['One company only', 'Interest on a loan', 'A bank’s deposits'], 'An index measures the value of a chosen group using set rules.'),
    q('F', 'concept', 'Which version of an index return includes dividends?', 'Total return', ['Price return', 'Index level', 'Point change'], 'Total return versions add dividends back in.'),
    c('A', 'An index rises from 3,200 to 3,360. What is the percent change?', 'pctChange', [3200, 3360], 'pct1', [160, 4.8, 16], ok => `Divide the 160-point gain by 3,200: 160 ÷ 3,200 = ${ok}.`),
    c('A', 'An index falls from 18,000 to 17,100. What is the percent change?', 'pctChange', [18000, 17100], 'pct1', [-900, -9, -0.5], ok => `Divide the change by the start: (17,100 − 18,000) ÷ 18,000 = ${ok}.`),
    q('A', 'scenario', 'One index rose 300 points and another 30 points. Which rose more in percent?', 'It depends on their levels', ['The 300-point one', 'The 30-point one', 'They rose equally'], 'Points mean different things at different index levels; compare percents.'),
    q('A', 'scenario', 'Ana wants the return of a broad stock index. What does she buy?', 'A fund tracking it', ['The index itself', 'A share of the publisher', 'A bond'], 'Index funds are the way to own an index’s return.'),
    q('N', 'reasoning', 'Why can price-return indexes understate long-run results?', 'They leave out dividends', ['They double count gains', 'They include fees', 'They are delayed'], 'Dividends are a large part of stock returns over time.'),
    q('N', 'reasoning', 'Why do indexes need published rules?', 'So anyone can follow them', ['To set stock prices', 'To avoid taxes', 'To guarantee gains'], 'Clear rules make the index consistent and possible for funds to copy.')
  ]
},
{
  title: 'Well-Known Indexes', level: 'Foundational', minutes: 8,
  objectives: ['Describe major U.S. stock indexes.', 'Name other kinds of indexes.', 'Explain why index choice changes the picture.'],
  intro: 'Different indexes measure different slices of the market. Knowing what the best-known ones contain helps you understand headlines and choose the right benchmark for an investment.',
  sections: [
    {h: 'Major U.S. stock indexes', blocks: [
      {p: 'The **S&P 500** tracks about 500 large U.S. companies and is weighted by market value; it is the most common benchmark for large U.S. stocks. The **Dow Jones Industrial Average** follows just 30 large companies and is weighted by share price, an older method. The **Nasdaq Composite** includes most stocks listed on the Nasdaq exchange and leans toward technology. **Total market** indexes cover nearly all U.S. listed stocks, large and small, while **small-cap** indexes focus on smaller companies.'},
      {table: {head: ['Index', 'What it covers', 'Weighting'], rows: [['S&P 500', 'About 500 large U.S. companies', 'Market value'], ['Dow Jones Industrial Average', '30 large U.S. companies', 'Share price'], ['Nasdaq Composite', 'Most Nasdaq-listed stocks', 'Market value'], ['Total U.S. market', 'Nearly all U.S. listed stocks', 'Market value']]}}
    ]},
    {h: 'Beyond U.S. stocks', blocks: [
      {p: 'There are indexes for international and emerging-market stocks, for investment-grade and high-yield bonds, for real estate, commodities and individual sectors. Because each covers a different slice, indexes can move very differently on the same day. A headline that “the Dow fell” may hide that small companies or bonds rose. Choosing an index is therefore choosing which part of the market you are looking at.'},
      chk('Which index follows only 30 large U.S. companies?', 'The Dow Jones Industrial Average', ['The S&P 500', 'A total market index', 'A bond index'], ['The S&P 500 holds about 500 companies.', 'Total market indexes hold thousands of stocks.', 'A bond index holds bonds, not 30 companies.'], 'The Dow is a 30-stock, price-weighted index of large U.S. companies.')
    ]}
  ],
  terms: [['S&P 500', 'An index of about 500 large U.S. companies.'], ['Dow Jones Industrial Average', 'A price-weighted index of 30 large U.S. companies.'], ['Total market index', 'An index covering nearly all listed stocks in a market.']],
  recap: ['The S&P 500 is the main large-cap U.S. benchmark.', 'The Dow has 30 stocks and is price-weighted.', 'Each index covers a different slice of the market.'],
  sources: [SRC.indexFunds, SRC.etf],
  quiz: [
    q('F', 'concept', 'Roughly how many companies does the S&P 500 track?', 'About 500', ['About 30', 'About 5,000', 'Exactly 100'], 'The S&P 500 follows about 500 large U.S. companies.'),
    q('F', 'concept', 'How is the Dow Jones Industrial Average weighted?', 'By share price', ['By market value', 'Equally', 'By dividends'], 'The Dow uses an older price-weighted method.'),
    q('F', 'concept', 'Which index leans toward technology companies?', 'Nasdaq Composite', ['A bond index', 'A REIT index', 'A Treasury index'], 'The Nasdaq Composite includes many technology-heavy listings.'),
    q('A', 'scenario', 'A small-company fund should be judged against which kind of index?', 'A small-cap index', ['The Dow', 'A bond index', 'A gold index'], 'A fair benchmark holds similar kinds of securities.'),
    q('A', 'scenario', 'The Dow fell 1% but a small-cap index rose 0.5% today. What does this show?', 'Indexes measure different slices', ['The index data must be wrong', 'Markets closed early that day', 'Small caps were banned from trading'], 'Different groups of stocks can move in different directions.'),
    q('A', 'scenario', 'Kim wants a benchmark for her investment-grade bond fund. Which fits?', 'A bond index', ['The S&P 500', 'The Dow', 'A crypto index'], 'Bond funds should be compared with bond indexes.'),
    q('N', 'reasoning', 'Why is “the market” in headlines ambiguous?', 'Many indexes exist', ['Only one index exists', 'Indexes never move', 'Headlines are delayed'], 'Each index measures a different slice, so “the market” needs defining.'),
    q('N', 'reasoning', 'Why do total market and S&P 500 returns usually move closely?', 'Large firms dominate both', ['They hold the same 30 stocks', 'They are price-weighted', 'They hold bonds'], 'Big companies make up most of the market value in both indexes.')
  ]
},
{
  title: 'How Indexes Are Weighted', level: 'Analytical', minutes: 9,
  objectives: ['Compare market-cap, price and equal weighting.', 'Calculate a weighted index return.', 'Explain concentration in cap-weighted indexes.'],
  intro: 'Two indexes holding the same stocks can produce different returns if they weight those stocks differently. Weighting decides how much each company’s move counts, and it shapes the risks an index fund carries.',
  sections: [
    {h: 'Three weighting methods', blocks: [
      {p: 'In a **market-cap-weighted** index, each company counts in proportion to its total market value, so the largest firms have the biggest influence. Most major indexes use this method, often adjusted for shares available to the public. In a **price-weighted** index like the Dow, higher-priced shares count more, regardless of company size. In an **equal-weighted** index, every company counts the same, which gives smaller firms more influence and requires regular rebalancing.'},
      {calc: {title: 'Worked example: a cap-weighted return (fictional)', given: ['Company A is 60% of the index and rises 10%. Company B is 30% and falls 5%. Company C is 10% and rises 2%.'], steps: ['A: 0.60 × 10% = 6.0%.', 'B: 0.30 × −5% = −1.5%.', 'C: 0.10 × 2% = 0.2%.', 'Total: 6.0 − 1.5 + 0.2 = 4.7%.'], result: 'The index rose 4.7%, driven mostly by its largest company.'}}
    ]},
    {h: 'Concentration', blocks: [
      {p: 'Because cap weighting follows market value, a few very large companies can make up a big share of an index. When those companies do well, the index does well, and when they fall, they drag it down. An equal-weighted version of the same index spreads the influence evenly but trades more and usually costs more to track. No method is always better; each gives a different mix of exposure.'},
      chk('In a market-cap-weighted index, which company moves the index most?', 'The largest by value', ['The highest share price', 'The newest member', 'The smallest company'], ['Share price matters in a price-weighted index, not a cap-weighted one.', 'Joining recently does not add weight.', 'Small companies have small weights.'], 'Cap weighting gives the most influence to the companies with the greatest market value.')
    ]}
  ],
  terms: [['Market-cap weighting', 'Weighting by each company’s total market value.'], ['Price weighting', 'Weighting by share price.'], ['Equal weighting', 'Giving every holding the same weight.']],
  recap: ['Cap weighting: big companies count most.', 'Price weighting: high-priced shares count most.', 'Equal weighting spreads influence but trades more.'],
  sources: [SRC.indexFunds, SRC.smartBeta],
  quiz: [
    q('F', 'concept', 'Which weighting do most major stock indexes use?', 'Market-cap weighting', ['Price weighting', 'Alphabetical weighting', 'Random weighting'], 'Most major indexes weight by market value.'),
    q('F', 'concept', 'In an equal-weighted index, how much does each company count?', 'The same', ['By its price', 'By its size', 'By its age'], 'Every holding gets an equal weight, whatever its size or price.'),
    c('A', 'An index is 70% Stock X (+8%) and 30% Stock Y (−2%). What is the index return?', 'weighted', [[[70, 8], [30, -2]]], 'pct1', [6, 3, 10], ok => `0.70 × 8% + 0.30 × −2% = 5.6% − 0.6% = ${ok}.`),
    c('A', 'An equal-weighted index of four stocks returns +12%, +4%, −6% and +2%. What is its return?', 'weighted', [[[1, 12], [1, 4], [1, -6], [1, 2]]], 'pct1', [12, 3.5, 6], ok => `Average the four returns: (12 + 4 − 6 + 2) ÷ 4 = ${ok}.`),
    q('A', 'scenario', 'A $500 stock and a $50 stock are in a price-weighted index. Which moves the index more for a 1% change?', 'The $500 stock', ['The $50 stock', 'They count equally', 'Neither counts'], 'Price weighting gives higher-priced shares more influence.'),
    q('A', 'scenario', 'The five largest firms make up 25% of a cap-weighted index and all fall 10%. About how much does that subtract?', 'About 2.5 points', ['About 10 points', 'About 25 points', 'Nothing'], '25% of the index falling 10% subtracts about 0.25 × 10 = 2.5 points.'),
    q('N', 'reasoning', 'Why does an equal-weighted index trade more?', 'It must rebalance', ['It holds bonds', 'It has fewer stocks', 'It ignores prices'], 'Prices drift weights apart, so the index trades to restore equal weights.'),
    q('N', 'reasoning', 'Why can cap weighting create concentration?', 'Big firms dominate weights', ['Small firms dominate', 'Weights are equal', 'Prices are fixed'], 'A handful of very large companies can make up a big share of the index.')
  ]
},
{
  title: 'Benchmarks: Judging Performance', level: 'Analytical', minutes: 9,
  objectives: ['Choose an appropriate benchmark.', 'Calculate relative performance.', 'Avoid common benchmarking mistakes.'],
  intro: 'A 12% return sounds great until you learn that similar investments returned 20%. Benchmarks give returns context. Comparing an investment with the right index shows whether its manager, or your own choices, actually added value.',
  sections: [
    {h: 'Choosing the right benchmark', blocks: [
      {p: 'A good **benchmark** holds the same kinds of securities as the investment being judged: a large U.S. stock fund against a large U.S. stock index, a bond fund against a bond index of similar quality and duration. Comparing a bond fund with a stock index, or a small-cap fund with the S&P 500, can make results look better or worse than they really are. Fund prospectuses and fact sheets name the benchmark the fund uses.'},
      {p: '**Relative return** is the investment’s return minus the benchmark’s return. A fund returning 8% when its benchmark returned 9% underperformed by 1 percentage point, even though it made money. Use the same period, and compare total returns after fees.'}
    ]},
    {h: 'Looking over longer periods', blocks: [
      {p: 'One year can be luck. Compare over several periods, such as 3, 5 and 10 years, and look at how often an investment beats its benchmark, not just once. Also compare risk: a fund that beat its index by taking far more risk may not have added real value.'},
      {table: {head: ['Fund (fictional)', 'Fund return', 'Benchmark return', 'Relative'], rows: [['Large-cap fund, 1 year', '14.0%', '12.5%', '+1.5 points'], ['Same fund, 5 years (yearly avg.)', '8.2%', '9.0%', '−0.8 points'], ['Bond fund, 1 year', '3.1%', '3.4%', '−0.3 points']]}},
      chk('A small-cap fund returned 15% while the S&P 500 returned 10%. What is the problem with this comparison?', 'Wrong benchmark', ['Nothing at all', 'The years differ', 'Fees are included'], ['A small-cap fund should be compared with small-cap stocks.', 'Same-year comparisons are fine; the index type is the issue.', 'Including fees in the fund return is correct.'], 'Small-company stocks need a small-cap benchmark, not a large-cap index.')
    ]}
  ],
  terms: [['Relative return', 'An investment’s return minus its benchmark’s return.'], ['Underperform', 'Return less than the benchmark.'], ['Outperform', 'Return more than the benchmark.']],
  recap: ['Use a benchmark holding similar securities.', 'Relative return = investment − benchmark.', 'Judge over several periods and consider risk.'],
  sources: [SRC.indexFunds, SRC.mf],
  quiz: [
    q('F', 'concept', 'How is relative return calculated?', 'Fund minus benchmark', ['Benchmark minus fees', 'Fund times benchmark', 'Fund plus inflation'], 'Subtract the benchmark’s return from the investment’s return.'),
    q('F', 'concept', 'Which is a fair benchmark for a large U.S. stock fund?', 'A large U.S. stock index', ['A gold index', 'A bond index', 'A crypto index'], 'The benchmark should hold similar securities.'),
    c('A', 'A fund returned 7.4% and its benchmark 8.9%. What is the relative return in points?', 'diff', [7.4, 8.9], 'num1', [1.5, 16.3, 8.9], ok => `Subtract the benchmark: 7.4 − 8.9 = ${ok} points.`),
    c('A', 'A fund returned 11.2% and its benchmark 10.6%. What is the relative return in points?', 'diff', [11.2, 10.6], 'num1', [-0.6, 21.8, 10.6], ok => `Subtract the benchmark: 11.2 − 10.6 = ${ok} points.`),
    q('A', 'data', 'A fund beat its index in 1 of the last 10 years. What does this suggest?', 'It usually trails', ['It is a star', 'It always wins', 'Nothing at all'], 'Winning once in ten years points to frequent underperformance.'),
    q('A', 'scenario', 'A fund beat its index by 2 points but took far more risk. What should Leo consider?', 'Risk taken', ['Only the 2 points', 'The fund’s logo', 'The ticker'], 'Extra return from extra risk may not be real skill.'),
    q('N', 'reasoning', 'Why can one year of beating a benchmark mislead?', 'It may be luck', ['One year is the legal test', 'Benchmarks change every day', 'Fees vanish after a year'], 'Short periods can reflect chance rather than skill.'),
    q('N', 'reasoning', 'Why compare after-fee returns with benchmarks?', 'Investors keep after-fee returns', ['Indexes pay the same fees', 'Fees are refunded each year', 'Taxes on funds are always zero'], 'What matters to investors is what remains after costs.')
  ]
},
{
  title: 'How Index Funds Work', level: 'Foundational', minutes: 9,
  objectives: ['Explain how index funds track an index.', 'Define tracking error and tracking difference.', 'Describe replication and sampling.'],
  intro: 'An index fund’s job sounds simple: match the index. Doing it well takes careful work, because the fund has costs, cash flows and trading to handle. Knowing how tracking works helps you judge whether a fund does its job.',
  sections: [
    {h: 'Copying an index', blocks: [
      {p: 'An **index fund** is a mutual fund or ETF that seeks to track the returns of a market index. Some funds use **full replication**, holding every security in the index at its weight. Others use **sampling**, holding a representative subset, which is common for indexes with thousands of bonds or small stocks. When the index adds or drops a company, the fund trades to follow.'},
      {p: 'Because it follows rules rather than forecasts, an index fund is called **passively managed**. It does not try to avoid falling stocks or pick winners; it owns what the index owns.'}
    ]},
    {h: 'Tracking', blocks: [
      {p: 'A fund rarely matches its index exactly. Fees, trading costs, cash held for redemptions and sampling create gaps. **Tracking difference** is the fund’s return minus the index’s return over a period, usually slightly negative and close to the expense ratio. **Tracking error** measures how much that gap varies from period to period. A good index fund has a small, steady tracking difference and low tracking error.'},
      {calc: {title: 'Worked example: tracking difference (fictional)', given: ['Index total return: 10.00%. Fund return after costs: 9.93%.'], steps: ['Tracking difference: 9.93 − 10.00 = −0.07 points.'], result: 'The fund lagged by 0.07 points, about its expense ratio, so it tracked well.'}},
      chk('Why does an index fund usually trail its index slightly?', 'It has costs', ['It picks bad stocks', 'Indexes pay dividends twice', 'Laws require it'], ['Index funds do not pick stocks; they follow the index.', 'Dividends are counted once in a total return index.', 'No law requires a fund to trail.'], 'Fees and trading costs come out of the fund but not the index, creating a small gap.')
    ]}
  ],
  terms: [['Passive management', 'Following an index’s rules instead of picking investments.'], ['Tracking difference', 'Fund return minus index return over a period.'], ['Sampling', 'Holding a representative subset of an index’s securities.']],
  recap: ['Index funds replicate or sample an index.', 'Costs cause a small negative tracking difference.', 'Good funds track closely and steadily.'],
  sources: [SRC.indexFunds, SRC.etf],
  quiz: [
    q('F', 'concept', 'Holding every security in the index at its weight is called what?', 'Full replication', ['Sampling', 'Active picking', 'Market timing'], 'Full replication owns every security in the entire index at its weight.'),
    q('F', 'concept', 'What is tracking difference?', 'Fund return minus index return', ['The fee minus the tax owed', 'The share price minus its NAV', 'The bid price minus the ask price'], 'It measures how far the fund’s return differed from the index.'),
    c('A', 'An index returned 6.20% and the fund 6.05%. What is the tracking difference in points?', 'diff', [6.05, 6.2], 'pct2', [0.15, 12.25, -1.5], ok => `Subtract the index return from the fund return: 6.05 − 6.20 = ${ok}.`),
    c('A', 'A $60,000 index fund holding has a 0.03% expense ratio. What is the yearly cost?', 'feeCost', [60000, 0.03], 'usd', [1800, 180, 3], ok => `Multiply the balance by the ratio: 0.03% × 60,000 = ${ok} a year.`),
    q('A', 'scenario', 'A bond index holds 10,000 bonds. How might a fund track it practically?', 'By sampling', ['By buying one bond', 'By holding cash', 'By picking stocks'], 'Sampling holds a representative subset when owning every bond is impractical.'),
    q('A', 'scenario', 'Fund A lags its index by 0.05 points yearly; Fund B by 0.60. Which tracks better?', 'Fund A', ['Fund B', 'They are equal', 'Neither tracks'], 'A smaller gap between fund and index returns means closer tracking.'),
    q('N', 'reasoning', 'Why is an index fund called passive?', 'It follows rules, not forecasts', ['It never makes any trades', 'It holds only cash at all times', 'It avoids all market risk entirely'], 'It owns what the index owns instead of making predictions.'),
    q('N', 'reasoning', 'Why does low tracking error matter?', 'Results stay predictable', ['It raises returns above the index', 'It removes market risk', 'It lowers taxes to zero'], 'Investors can count on getting close to the index’s return.')
  ]
},
{
  title: 'The Case for Passive Investing', level: 'Analytical', minutes: 9,
  objectives: ['Explain the arguments for index investing.', 'Quantify the cost advantage.', 'Describe why matching the market can beat most attempts to beat it.'],
  intro: 'Index investing accepts the market’s return instead of trying to beat it. That sounds modest, yet over long periods it has often left investors ahead of many who tried harder and paid more. The reasons are simple arithmetic and costs.',
  sections: [
    {h: 'The arithmetic', blocks: [
      {p: 'Before costs, the average dollar invested in a market earns the market’s return, because together all investors own the market. After costs, the average actively managed dollar must earn less than the market, because active management costs more. This does not mean no one beats the market, but it means beating it consistently, after fees, is hard, and picking the future winners in advance is harder still.'},
      {calc: {title: 'Worked example: the cost gap over 20 years (fictional)', given: ['$25,000 invested; market return 7% a year. Index fund cost 0.05%; active fund cost 1.00%, earning the market before fees.'], steps: ['Index fund: 25,000 × 1.0695^20 ≈ $95,842.', 'Active fund: 25,000 × 1.06^20 ≈ $80,178.'], result: 'Matching the market cheaply leaves about $15,660 more.'}}
    ]},
    {h: 'Other advantages', blocks: [
      {p: 'Broad index funds offer wide **diversification**, low **turnover** and, in taxable accounts, often fewer taxable distributions. They are transparent: you know what you own. They also remove the pressure to choose and monitor managers. The trade-off is that you will never beat the market with a broad index fund, and you will fall with it in downturns.'},
      chk('Why must the average actively managed dollar trail the market after costs?', 'Active costs are higher', ['Markets ban stock picking', 'Index funds pay bonuses', 'Indexes avoid losses'], ['Stock picking is legal and common.', 'Index funds do not pay investors bonuses.', 'Indexes fall when markets fall.'], 'All investors together earn the market before costs; higher active costs leave the average active dollar behind.')
    ]}
  ],
  terms: [['Passive investing', 'Owning an index to earn the market’s return.'], ['Cost drag', 'The return lost to fees and trading costs.'], ['Transparency', 'Knowing exactly what a fund holds.']],
  recap: ['Before costs, investors as a group earn the market.', 'After costs, the average active dollar trails.', 'Index funds are diversified, cheap and transparent.'],
  sources: [SRC.indexFunds, SRC.fundFees],
  quiz: [
    q('F', 'concept', 'What return does a broad index fund aim to deliver?', 'The market’s return', ['Double the market', 'A fixed 10%', 'No losses'], 'It seeks to match its index, minus small costs.'),
    q('F', 'concept', 'Which is a common advantage of broad index funds?', 'Low costs', ['Guaranteed gains', 'FDIC insurance', 'Beating every fund'], 'Passive management usually keeps costs down.'),
    c('A', '$25,000 grows 20 years at 6.95% after a low fee. About what is it worth?', 'fv', [25000, 0.0695, 20], 'usd', [59750, 80178, 34750], ok => `Compounding at 6.95%: 25,000 × 1.0695^20 ≈ ${ok}.`),
    c('A', '$25,000 grows 20 years at 6.00% after a high fee. About what is it worth?', 'fv', [25000, 0.06, 20], 'usd', [55000, 95826, 30000], ok => `Compounding at 6%: 25,000 × 1.06^20 ≈ ${ok}.`),
    q('A', 'scenario', 'Sam wants to stop researching managers and match the market. What fits?', 'A broad index fund', ['A hot sector fund', 'A single stock', 'A leveraged fund'], 'A broad index fund delivers market returns without manager picking.'),
    q('A', 'scenario', 'Markets fall 20%. What happens to a broad stock index fund?', 'It falls about 20%', ['It rises', 'It is protected', 'It closes'], 'Index funds follow their markets down as well as up.'),
    q('N', 'reasoning', 'Why is picking future winning managers hard?', 'Past winners often fade', ['Managers are secret', 'Returns are fixed', 'Funds are illegal'], 'Strong past results often fail to repeat.'),
    q('N', 'reasoning', 'What do index investors give up?', 'Any chance to beat the market', ['All of their diversification', 'Every dividend they would earn', 'The benefit of low costs'], 'Matching the market means never beating it with that holding.')
  ]
},
{
  title: 'Limits and Risks of Index Funds', level: 'Analytical', minutes: 8,
  objectives: ['Identify the main risks of index funds.', 'Recognize that index funds can differ in cost.', 'Explain concentration and tracking risks.'],
  intro: 'Index funds are popular for good reasons, but they are not risk-free or all alike. Understanding their limits keeps expectations realistic and helps you avoid paying too much for a product that sounds cheap.',
  sections: [
    {h: 'What index funds do not protect against', blocks: [
      {p: 'An index fund carries the risks of whatever its index holds. A stock index fund will fall in a bear market, and a narrow index, such as one sector or country, can fall much more. Index funds cannot sell weak holdings early or move to cash; they stay invested by design. Cap-weighted funds can become concentrated in a few very large companies. Funds may also show tracking error, especially in thinly traded markets.'},
      {table: {head: ['Risk', 'What it means'], rows: [['Market risk', 'The fund falls when its market falls'], ['Concentration', 'A few large holdings can dominate'], ['Narrow focus', 'Sector or country funds swing more'], ['Tracking error', 'The fund may not match its index exactly'], ['Cost', 'Not every index fund is cheap']]}}
    ]},
    {h: 'Not all index funds are equal', blocks: [
      {p: 'Not all index funds have lower costs than actively managed funds. Two funds tracking the same index can charge very different fees, and some charge sales loads. Some “index” funds follow narrow or custom indexes that behave very differently from the broad market. Always check what index a fund tracks, its expense ratio and its record of tracking that index.'},
      chk('Two funds track the same index; one charges 0.04% and the other 0.75%. What should an investor expect?', 'Similar holdings, different net returns', ['Identical net returns', 'The costlier one beats the index', 'Different stocks entirely'], ['Different fees mean different results after costs.', 'Paying more does not make an index fund beat its index.', 'Same index means the same securities.'], 'Same index, same holdings: the higher fee simply leaves investors with less.')
    ]}
  ],
  terms: [['Bear market', 'A broad, sustained decline in market prices.'], ['Narrow index', 'An index covering one sector, theme or country.'], ['Tracking error', 'Variation in how closely a fund follows its index.']],
  recap: ['Index funds carry their market’s risk.', 'Narrow and concentrated indexes swing more.', 'Check costs; not every index fund is cheap.'],
  sources: [SRC.indexFunds, SRC.risk],
  quiz: [
    q('F', 'concept', 'What happens to a stock index fund in a bear market?', 'It falls', ['It rises', 'It moves to cash', 'It is insured'], 'Index funds stay invested and fall with their market.'),
    q('F', 'concept', 'Are all index funds cheaper than all active funds?', 'No', ['Yes, by law', 'Yes, always', 'Only ETFs'], 'Some index funds charge high fees; costs must be checked.'),
    c('A', 'A $40,000 holding pays 0.75% versus 0.04% for the same index. How much more is paid yearly?', 'feeCost', [40000, 0.71], 'usd', [300, 16, 2840], ok => `The gap is 0.71%: 0.71% × 40,000 = ${ok} a year.`),
    q('A', 'scenario', 'A single-country index fund falls 30% while a global index falls 10%. Why?', 'Narrow focus', ['Higher diversification', 'Lower fees', 'Bond holdings'], 'Concentrating in one country adds risk that a global index spreads out.'),
    q('A', 'scenario', 'Ten companies are 35% of an index Mia owns. What risk should she notice?', 'Concentration', ['No risk', 'Currency only', 'Too many bonds'], 'A few large holdings can drive most of the fund’s moves.'),
    q('A', 'scenario', 'An index fund lags its index by 1.5 points a year. What should Raj check?', 'Costs and tracking', ['The fund’s logo', 'The ticker length', 'The exchange name'], 'A large lag points to high costs or poor tracking.'),
    q('N', 'reasoning', 'Why can’t an index fund avoid a falling stock?', 'It must hold the index', ['It has no cash', 'Regulators forbid sales', 'Stocks never fall'], 'Its rules require holding what the index holds.'),
    q('N', 'reasoning', 'Why read the name of the index a fund tracks?', 'Indexes differ widely', ['All indexes are alike', 'Names set prices', 'It lowers fees'], 'Broad, narrow and custom indexes carry very different risks.')
  ]
},
{
  title: 'Smart Beta and Other Non-Traditional Indexes', level: 'Analytical', minutes: 8,
  objectives: ['Describe non-traditional or “smart beta” indexes.', 'Compare them with traditional index funds.', 'Evaluate thematic funds critically.'],
  intro: 'Not every index simply weights companies by size. A growing number of funds track custom indexes built around factors, themes or rules. They can look like index funds but behave, and cost, more like active strategies.',
  sections: [
    {h: 'Custom-built indexes', blocks: [
      {p: '**Non-traditional** or **smart beta** indexes select or weight securities by rules other than market value, such as low volatility, high dividends, value, momentum or equal weighting. **Thematic** funds follow indexes built around trends such as clean energy or artificial intelligence. Because their rules make deliberate bets, their returns can differ greatly from the broad market, for better or worse.'},
      {p: 'Funds tracking these indexes typically have higher expenses than traditional index funds. Some indexes are new, with back-tested histories showing how the rules would have performed in the past, which may not hold up in real time.'}
    ]},
    {h: 'Questions to ask', blocks: [
      {table: {head: ['Question', 'Why it matters'], rows: [['What rules build the index?', 'They decide what you own'], ['How much does it cost?', 'Often more than broad index funds'], ['Is the history real or back-tested?', 'Back-tests can be optimistic'], ['How concentrated is it?', 'Themes can hold few, similar stocks'], ['How does it fit my portfolio?', 'It may duplicate what I own']]}},
      {p: 'These funds can have a place, but they are a choice to deviate from the market. Many investors keep them small, if they use them at all, around a broad, low-cost core.'},
      chk('A new thematic fund shows a strong 10-year record based on back-tested data. What is the main caution?', 'The record is hypothetical', ['It is FDIC insured', 'It cannot lose money', 'Its fees are zero'], ['Funds are not FDIC insured.', 'Any stock fund can lose money.', 'Non-traditional funds often cost more, not nothing.'], 'Back-tested results show how rules would have done, not real results investors earned.')
    ]}
  ],
  terms: [['Smart beta', 'Indexes using rules other than market value to select or weight holdings.'], ['Thematic fund', 'A fund built around a trend or theme.'], ['Back-test', 'Applying rules to past data to show hypothetical results.']],
  recap: ['Smart beta and thematic indexes make deliberate bets.', 'They usually cost more than traditional index funds.', 'Back-tested histories are hypothetical.'],
  sources: [SRC.smartBeta, SRC.indexFunds],
  quiz: [
    q('F', 'concept', 'What sets a smart beta index apart?', 'Rules beyond market value', ['It holds no stocks', 'It is FDIC insured', 'It never changes'], 'It uses factors or other rules to select or weight holdings.'),
    q('F', 'concept', 'How do costs of non-traditional index funds usually compare?', 'Typically higher', ['Always zero', 'Always lower', 'Set by law'], 'Funds tracking custom indexes typically cost more than traditional index funds.'),
    c('A', 'A thematic fund charges 0.68% and a broad index fund 0.03%. On $10,000, what is the yearly difference?', 'feeCost', [10000, 0.65], 'usd', [6500, 3, 68], ok => `The gap is 0.65%: 0.65% × 10,000 = ${ok} a year.`),
    q('A', 'scenario', 'A low-volatility fund lags the market in a strong rally. Is that surprising?', 'No, it is by design', ['Yes, it is fraud', 'Yes, it is impossible', 'Only for bonds'], 'Rules that favor calmer stocks can trail in strong rallies.'),
    q('A', 'scenario', 'An AI-themed fund holds 25 similar tech stocks. What risk stands out?', 'Concentration', ['Too much diversification', 'Bond risk', 'No risk'], 'A few similar stocks in one theme can fall sharply together.'),
    q('A', 'scenario', 'Lee adds a dividend fund to a total market fund. What should he check?', 'Overlap and fit', ['The logo color', 'The ticker length', 'The launch party'], 'The new fund may duplicate much of what he already owns.'),
    q('N', 'reasoning', 'Why can back-tested results be optimistic?', 'Rules can be fit to the past', ['They include future data', 'They are audited by the SEC', 'They are guaranteed'], 'Rules chosen because they worked in the past may not work going forward.'),
    q('N', 'reasoning', 'Why do many investors keep thematic funds small?', 'They are concentrated bets', ['They are illegal', 'They never move', 'They pay fixed interest'], 'Narrow bets can swing widely, so a small slice limits harm.')
  ]
},
{
  title: 'Choosing an Index Fund', level: 'Analytical', minutes: 8,
  objectives: ['Compare index funds on the factors that matter.', 'Read tracking and cost data.', 'Pick between ETF and mutual fund versions.'],
  intro: 'Once you decide to use index funds, the choices can still be overwhelming. A short list of factors narrows them quickly: which index, how much it costs, how well it tracks and how it fits the way you invest.',
  sections: [
    {h: 'What to compare', blocks: [
      {list: ['**The index**: broad or narrow, U.S. or global, stocks or bonds.', '**Expense ratio**: lower is better for the same index.', '**Tracking difference**: how closely the fund has matched its index after costs.', '**Structure**: ETF or mutual fund, minimums and automatic investing.', '**Size and trading**: for ETFs, spreads and trading volume.']},
      {p: 'Start with the index, because it decides what you own. Then compare funds tracking that same or a very similar index on cost and tracking. Small fee differences add up over decades, as earlier units showed.'}
    ]},
    {h: 'A worked comparison', blocks: [
      {table: {head: ['Fund (fictional)', 'Index', 'Expense ratio', '5-yr tracking difference'], rows: [['Fund A (ETF)', 'Total U.S. market', '0.03%', '−0.04 points a year'], ['Fund B (mutual fund)', 'Total U.S. market', '0.04%', '−0.05 points a year'], ['Fund C (ETF)', 'Total U.S. market', '0.50%', '−0.55 points a year']]}},
      {p: 'Funds A and B are close; the choice depends on whether the investor prefers an ETF or automatic mutual fund purchases. Fund C tracks the same index but costs far more and lags more, so it adds nothing for its extra fee.'},
      chk('Which should usually be decided first when picking an index fund?', 'Which index to track', ['The fund’s logo', 'The ticker letters', 'The launch date'], ['A logo says nothing about holdings.', 'Ticker letters are just labels.', 'Age alone does not determine quality.'], 'The index determines what you own, so it comes before cost or structure.')
    ]}
  ],
  terms: [['Fund comparison', 'Weighing funds on index, cost, tracking and structure.'], ['Expense ratio', 'A fund’s yearly cost as a percent of assets.'], ['Trading volume', 'How much of an ETF trades, affecting spreads.']],
  recap: ['Choose the index first.', 'Then compare cost and tracking among similar funds.', 'Pick ETF or mutual fund by how you invest.'],
  sources: [SRC.indexFunds, SRC.fundFees, SRC.etf],
  quiz: [
    q('F', 'concept', 'For funds tracking the same index, which expense ratio is usually better?', 'The lower one', ['The higher one', 'Any ratio', 'The newest one'], 'Same holdings, so lower costs leave more for investors.'),
    q('F', 'concept', 'Which factor shows how well a fund matched its index?', 'Tracking difference', ['Its logo', 'Its ticker', 'Its age'], 'Tracking difference shows the gap between fund and index returns.'),
    c('A', 'Fund C lags its index by 0.55 points a year; Fund A by 0.04. On $50,000, about how much more does C lag yearly?', 'feeCost', [50000, 0.51], 'usd', [25500, 20, 275], ok => `The gap is 0.51 points: 0.51% × 50,000 = ${ok} a year.`),
    q('A', 'scenario', 'Zoe invests $200 automatically every payday. Which version might be easiest?', 'The mutual fund', ['The ETF always', 'Neither one', 'A single stock'], 'Mutual funds take exact dollar amounts automatically with ease.'),
    q('A', 'scenario', 'An ETF trades little and shows wide spreads. What cost does that add?', 'Trading cost', ['Lower fees', 'A dividend', 'FDIC coverage'], 'Wide spreads raise the cost of buying and selling.'),
    q('A', 'scenario', 'Two funds track different indexes: total market and one sector. Why compare fees last?', 'Holdings differ first', ['Fees never matter', 'Sectors are free', 'Indexes are identical'], 'Different indexes give different exposures, so fit comes before cost.'),
    q('N', 'reasoning', 'Why does a high-fee fund tracking the same index add nothing?', 'Same holdings, less return', ['It holds better stocks', 'It beats the index', 'It is insured'], 'It owns the same securities but leaves investors with less after costs.'),
    q('N', 'reasoning', 'Why check tracking as well as the expense ratio?', 'Other costs affect tracking', ['Ratios are always wrong', 'Tracking sets taxes', 'It is required by law'], 'Trading costs and sampling can widen the gap beyond the stated fee.')
  ]
},
{
  title: 'Building a Simple Index Portfolio', level: 'Analytical', minutes: 9,
  objectives: ['Build a diversified portfolio from a few index funds.', 'Set and maintain target weights.', 'Calculate portfolio amounts and drift.'],
  intro: 'A handful of broad index funds can create a well-diversified portfolio. The work is mostly in choosing a sensible mix, investing regularly and occasionally rebalancing, which suits long-term investors who prefer simplicity.',
  sections: [
    {h: 'A few funds, many holdings', blocks: [
      {p: 'A common simple approach uses three broad index funds: a total U.S. stock market fund, an international stock fund and a broad bond fund. Together they can hold thousands of companies and bonds. The **target weights** depend on goals and time horizon: a young saver might hold mostly stocks, while someone nearing a goal might hold more bonds. A single target-date index fund is another way to get a similar mix in one fund.'},
      {calc: {title: 'Worked example: dividing $12,000 (fictional targets)', given: ['Targets: 50% U.S. stocks, 30% international stocks, 20% bonds.'], steps: ['U.S. stocks: 50% × 12,000 = $6,000.', 'International: 30% × 12,000 = $3,600.', 'Bonds: 20% × 12,000 = $2,400.'], result: 'Three funds give broad diversification with simple target weights.'}}
    ]},
    {h: 'Keeping it on track', blocks: [
      {p: 'As markets move, weights **drift**. If stocks surge, the stock share grows beyond its target and the portfolio becomes riskier than planned. **Rebalancing** brings it back, either by directing new money to the underweight fund or by selling some of the overweight one. Many investors check once or twice a year or when a weight is several points off target. Keep costs low and avoid frequent changes.'},
      chk('Stocks were 80% of a portfolio and are now 88% after a rally. What does rebalancing do?', 'Moves back toward 80%', ['Buys more stocks', 'Sells all bonds', 'Ignores the change'], ['Buying more stocks would push the weight further from target.', 'Selling bonds would raise the stock share even more.', 'Ignoring drift leaves the portfolio riskier than planned.'], 'Rebalancing shifts money from stocks to bonds to restore the 80% target.')
    ]}
  ],
  terms: [['Target weight', 'The planned share of a portfolio in each holding.'], ['Drift', 'Weights moving away from targets as prices change.'], ['Three-fund portfolio', 'A simple mix of U.S. stock, international stock and bond index funds.']],
  recap: ['A few broad index funds can diversify widely.', 'Set target weights by goal and horizon.', 'Rebalance occasionally to control drift.'],
  sources: [SRC.alloc, SRC.guide, SRC.indexFunds],
  quiz: [
    q('F', 'concept', 'What is portfolio drift?', 'Weights moving off target', ['A new fund launch', 'A tax refund', 'A fee increase'], 'Price changes push weights away from their targets.'),
    q('F', 'concept', 'What does a three-fund portfolio usually hold?', 'U.S., international and bond funds', ['Three single stocks from one sector', 'Three bank savings accounts', 'Three gold coins kept in a safe'], 'It combines broad U.S. stocks, international stocks and bonds.'),
    c('A', 'A $20,000 portfolio targets 60% U.S. stocks. How much goes into U.S. stocks?', 'share', [20000, 60], 'usd', [6000, 1200, 2000], ok => `Multiply the total by the target: 60% × 20,000 = ${ok}.`),
    c('A', 'A portfolio holds $45,000 in stocks and $15,000 in bonds. What is the stock weight?', 'pctOf', [45000, 60000], 'pct1', [33.3, 25, 300], ok => `Divide stocks by the total: 45,000 ÷ 60,000 = ${ok}.`),
    c('A', 'A $50,000 portfolio targets 70% stocks but holds $39,000 in stocks. How much stock to sell to rebalance?', 'diff', [39000, 35000], 'usd', [35000, 15000, 11000], ok => `Target stocks are 70% × 50,000 = $35,000; selling ${ok} restores the target.`),
    q('A', 'scenario', 'Dev wants one fund instead of three, with a mix that adjusts as he ages. What fits?', 'A target-date index fund', ['A single sector fund', 'A money market fund', 'A crypto fund'], 'Target-date funds hold a diversified mix that shifts over time.'),
    q('N', 'reasoning', 'Why rebalance instead of letting winners run forever?', 'Risk grows past the plan', ['Winners always fall', 'Rebalancing is required by law', 'It doubles returns'], 'Drift can leave a portfolio much riskier than intended.'),
    q('N', 'reasoning', 'Why direct new money to the underweight fund?', 'It rebalances without selling', ['It avoids all market risk', 'It raises the funds’ yearly fees', 'It ends the portfolio’s diversification'], 'Adding to the lagging fund restores weights without triggering sales.')
  ]
}
];

const exam = [
  x(1, 'F', 'concept', 'What is a market index level used for?', 'Measuring changes', ['Setting stock prices', 'Paying dividends', 'Taxing gains'], 'The level matters through its changes over time.'),
  xc(1, 'A', 'An index rises from 2,500 to 2,650. What is the percent change?', 'pctChange', [2500, 2650], 'pct1', [150, 15, 5.7], ok => `Divide the 150-point gain by 2,500: 150 ÷ 2,500 = ${ok}.`),
  x(2, 'F', 'concept', 'Which index is the most common benchmark for large U.S. stocks?', 'The S&P 500', ['A gold index', 'A bond index', 'A crypto index'], 'The S&P 500 is widely used to judge large U.S. stock investments.'),
  x(2, 'N', 'reasoning', 'Why can the Dow and a small-cap index move differently?', 'They hold different stocks', ['They are the same', 'They are bonds', 'They are delayed'], 'Each index measures a different group of companies.'),
  xc(3, 'A', 'An index is 80% Stock A (+5%) and 20% Stock B (+15%). What is the index return?', 'weighted', [[[80, 5], [20, 15]]], 'pct1', [10, 20, 4], ok => `0.80 × 5% + 0.20 × 15% = 4% + 3% = ${ok}.`),
  x(3, 'F', 'concept', 'In a price-weighted index, which shares count most?', 'Highest-priced shares', ['Largest companies', 'Newest companies', 'All equally'], 'Price weighting gives higher-priced shares more influence.'),
  xc(4, 'A', 'A fund returned 9.1% and its benchmark 10.3%. What is the relative return in points?', 'diff', [9.1, 10.3], 'num1', [1.2, 19.4, 10.3], ok => `Subtract the benchmark: 9.1 − 10.3 = ${ok} points.`),
  x(4, 'A', 'scenario', 'A bond fund is compared with the S&P 500. What is wrong?', 'Mismatched benchmark', ['Nothing', 'The period', 'The fees'], 'A bond fund needs a bond index as its benchmark.'),
  x(5, 'F', 'concept', 'Holding a representative subset of an index is called what?', 'Sampling', ['Full replication', 'Market timing', 'Stock picking'], 'Sampling is used when owning every security is impractical.'),
  x(5, 'N', 'reasoning', 'Why is a small negative tracking difference normal?', 'Fund costs', ['Index fees', 'Fraud', 'Taxes on indexes'], 'Fees and trading costs reduce the fund’s return but not the index’s.'),
  xc(6, 'A', '$15,000 grows 25 years at 6.96% after a low fee. About what is it worth?', 'fv', [15000, 0.0696, 25], 'usd', [41100, 64381, 26100], ok => `Compounding at 6.96%: 15,000 × 1.0696^25 ≈ ${ok}.`),
  x(6, 'N', 'reasoning', 'Why does the average active dollar trail the market after costs?', 'Higher costs', ['Lower risk', 'Better stocks', 'Tax breaks'], 'Before costs investors as a group earn the market; higher active costs leave them behind.'),
  x(7, 'F', 'concept', 'Which risk does a stock index fund keep?', 'Market risk', ['No risk', 'Only bond risk', 'Only fraud risk'], 'Index funds fall when their market falls.'),
  x(7, 'A', 'scenario', 'An index fund charges a sales load and 0.90% a year. What should an investor conclude?', 'Not all index funds are cheap', ['It must beat the index it tracks', 'It is insured by the government', 'Sales loads are illegal for funds'], 'Costs vary widely even among index funds.'),
  x(8, 'F', 'concept', 'What are back-tested results?', 'Hypothetical past results', ['Audited real returns', 'Guaranteed future gains', 'Tax records'], 'Back-tests apply rules to past data; no one actually earned them.'),
  x(8, 'A', 'scenario', 'A momentum fund costs 0.45% versus 0.03% for a broad index fund. What is it really?', 'A deliberate bet', ['A broad market copy', 'A savings account', 'A bond'], 'Factor rules make it deviate from the market, at a higher cost.'),
  x(9, 'A', 'scenario', 'Funds A and B track the same index at 0.03% and 0.04%. What likely decides the choice?', 'Structure and convenience', ['Huge cost gap', 'Different holdings', 'Different risk'], 'With nearly equal costs, ETF or mutual fund convenience matters most.'),
  x(9, 'N', 'reasoning', 'Why choose the index before comparing fees?', 'The index sets holdings', ['Fees never matter', 'All indexes match', 'Tickers decide'], 'What you own comes first; cost matters among similar funds.'),
  xc(10, 'A', 'A $30,000 portfolio targets 25% bonds. How much goes into bonds?', 'share', [30000, 25], 'usd', [750, 25000, 3000], ok => `Multiply the total by the target: 25% × 30,000 = ${ok}.`),
  x(10, 'F', 'concept', 'What does rebalancing restore?', 'Target weights', ['Past prices', 'Lost dividends', 'Old fees'], 'Rebalancing moves the portfolio back to its planned mix.')
];

module.exports = {unit: 15, tier: 'compact', status: 'complete', title: 'Index Funds and Market Benchmarks', lessons, exam, sources: SRC};
